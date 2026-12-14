const { cert, getApps, initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');
const { getAddress, isAddress } = require('viem');

const MORALIS_BASE = 'https://deep-index.moralis.io/api/v2.2';
const SUPPORTED_CHAINS = new Set(['eth', 'bsc', 'polygon', 'base', 'solana', 'bitcoin']);
const requestCounts = new Map();

function getAdminApp() {
  if (getApps().length) return getApps()[0];
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured in Vercel.');
  return initializeApp({ credential: cert(JSON.parse(raw)) });
}

function rateLimit(key) {
  const now = Date.now();
  const windowMs = 60_000;
  const entry = requestCounts.get(key) || { started: now, count: 0 };
  if (now - entry.started >= windowMs) {
    entry.started = now;
    entry.count = 0;
  }
  entry.count += 1;
  requestCounts.set(key, entry);
  return entry.count <= 30;
}

function normaliseAddress(address, chain) {
  const value = String(address || '').trim();
  if (!value || value.length > 128) throw new Error('A valid public wallet address is required.');
  if (['eth', 'bsc', 'polygon', 'base'].includes(chain)) {
    if (!isAddress(value)) throw new Error('The EVM wallet address is invalid.');
    return getAddress(value);
  }
  if (chain === 'solana' && !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(value)) throw new Error('The Solana wallet address is invalid.');
  if (chain === 'bitcoin' && !/^(bc1|[13])[a-zA-HJ-NP-Z0-9]{20,90}$/.test(value)) throw new Error('The Bitcoin wallet address is invalid.');
  return value;
}

function isAdmin(decoded, db) {
  return decoded.admin === true ? Promise.resolve(true) : db.collection('admins').doc(decoded.uid).get().then((snapshot) => snapshot.exists && snapshot.data().active !== false);
}

function moralisChain(chain) {
  return chain === 'solana' || chain === 'bitcoin' ? null : chain;
}

async function fetchMoralis(path, params) {
  const apiKey = process.env.MORALIS_API_KEY;
  if (!apiKey) {
    const error = new Error('Blockchain data is not configured. Add the server-only MORALIS_API_KEY variable in Vercel.');
    error.statusCode = 503;
    throw error;
  }
  const url = new URL(`${MORALIS_BASE}${path}`);
  Object.entries(params || {}).forEach(([key, value]) => value != null && url.searchParams.set(key, String(value)));
  const response = await fetch(url, { headers: { Accept: 'application/json', 'X-API-Key': apiKey } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.message || body.error || `Blockchain provider returned HTTP ${response.status}.`);
    error.statusCode = response.status === 429 ? 429 : 502;
    throw error;
  }
  return body;
}

function sanitiseBalance(body, chain) {
  return {
    chain,
    blockNumber: body.block_number || null,
    fetchedAt: new Date().toISOString(),
    tokens: Array.isArray(body.result) ? body.result.slice(0, 250).map((token) => ({
      tokenAddress: token.token_address || null,
      name: token.name || null,
      symbol: token.symbol || null,
      decimals: Number.isFinite(Number(token.decimals)) ? Number(token.decimals) : null,
      balance: String(token.balance ?? ''),
      balanceFormatted: token.balance_formatted || null,
      nativeToken: token.native_token === true,
      usdPrice: token.usd_price == null ? null : Number(token.usd_price),
      usdValue: token.usd_value == null ? null : Number(token.usd_value),
      possibleSpam: token.possible_spam === true,
      verifiedContract: token.verified_contract === true,
      logo: token.logo || null,
    })) : [],
  };
}

function sanitiseHistory(body, chain) {
  return {
    chain,
    fetchedAt: new Date().toISOString(),
    cursor: body.cursor || null,
    transactions: Array.isArray(body.result) ? body.result.slice(0, 100).map((tx) => ({
      hash: tx.hash || null,
      blockTimestamp: tx.block_timestamp || null,
      blockNumber: tx.block_number == null ? null : String(tx.block_number),
      category: tx.category || null,
      summary: tx.summary || null,
      fromAddress: tx.from_address || null,
      toAddress: tx.to_address || null,
      value: tx.value == null ? null : String(tx.value),
      valueFormatted: tx.value_formatted || null,
      transactionFee: tx.transaction_fee == null ? null : String(tx.transaction_fee),
      receiptStatus: tx.receipt_status == null ? null : String(tx.receipt_status),
      possibleSpam: tx.possible_spam === true,
      nativeTransfers: Array.isArray(tx.native_transfers) ? tx.native_transfers.slice(0, 20) : [],
      erc20Transfers: Array.isArray(tx.erc20_transfers) ? tx.erc20_transfers.slice(0, 20) : [],
    })) : [],
  };
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  const authorization = req.headers.authorization || '';
  if (!authorization.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing Firebase ID token.' });

  try {
    const app = getAdminApp();
    const auth = getAuth(app);
    const db = getFirestore(app);
    const decoded = await auth.verifyIdToken(authorization.slice(7));
    if (!rateLimit(`${decoded.uid}:${req.headers['x-forwarded-for'] || 'unknown'}`)) return res.status(429).json({ error: 'Too many wallet data requests. Try again shortly.' });

    const chain = String(req.query.chain || '').toLowerCase();
    const action = String(req.query.action || 'balances').toLowerCase();
    const walletId = String(req.query.walletId || '').trim();
    if (!SUPPORTED_CHAINS.has(chain)) return res.status(400).json({ error: 'Unsupported chain.', supportedChains: [...SUPPORTED_CHAINS] });
    if (!['balances', 'history'].includes(action)) return res.status(400).json({ error: 'Action must be balances or history.' });
    const address = normaliseAddress(req.query.address, chain);
    const admin = await isAdmin(decoded, db);

    let walletSnapshot = null;
    if (walletId) walletSnapshot = await db.collection('wallets').doc(walletId).get();
    if (!admin && (!walletSnapshot || !walletSnapshot.exists || walletSnapshot.data().userId !== decoded.uid)) {
      const matches = await db.collection('wallets').where('userId', '==', decoded.uid).where('address', '==', address).limit(1).get();
      if (matches.empty) return res.status(403).json({ error: 'This public wallet address is not associated with the signed-in account.' });
      walletSnapshot = matches.docs[0];
    }

    // Moralis documents these EVM endpoints. For Solana/Bitcoin, return a truthful unavailable state
    // until the project enables the corresponding provider product and adapter.
    const providerChain = moralisChain(chain);
    if (!providerChain) return res.status(200).json({ ok: false, available: false, chain, action, error: `Read-only ${chain} data is not enabled for this deployment yet.` });

    const body = action === 'balances'
      ? await fetchMoralis(`/wallets/${encodeURIComponent(address)}/tokens`, { chain: providerChain, exclude_spam: true, limit: 250 })
      : await fetchMoralis(`/wallets/${encodeURIComponent(address)}/history`, { chain: providerChain, limit: 100, order: 'DESC', include_internal_transactions: false });
    const data = action === 'balances' ? sanitiseBalance(body, chain) : sanitiseHistory(body, chain);

    if (walletSnapshot?.exists) {
      const walletRef = walletSnapshot.ref;
      await db.collection('walletSnapshots').doc(`${walletRef.id}_${chain}_${action}`).set({
        walletId: walletRef.id,
        userId: walletSnapshot.data().userId,
        address,
        provider: 'Moralis Data API',
        chain,
        action,
        data,
        fetchedAt: FieldValue.serverTimestamp(),
      }, { merge: true });
      await walletRef.set({ lastDataFetchAt: FieldValue.serverTimestamp(), dataProvider: 'Moralis Data API' }, { merge: true });
    }
    return res.status(200).json({ ok: true, available: true, address, chain, action, provider: 'Moralis Data API', data });
  } catch (error) {
    console.error('wallet data request failed', error);
    return res.status(error.statusCode || 500).json({ error: error.message || 'Unable to retrieve blockchain data.' });
  }
};
