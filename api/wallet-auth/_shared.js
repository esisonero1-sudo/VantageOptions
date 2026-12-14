const admin = require('firebase-admin');
const crypto = require('crypto');
const { verifyMessage, isAddress } = require('viem');

function getAdminApp() {
  if (admin.apps.length) return admin.app();
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON || process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured.');
  const serviceAccount = JSON.parse(raw);
  if (serviceAccount.private_key) serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
  return admin.initializeApp({ credential: admin.credential.cert(serviceAccount), projectId: serviceAccount.project_id || process.env.FIREBASE_PROJECT_ID });
}

function normalizeAddress(value) {
  const address = String(value || '').trim();
  if (!isAddress(address)) throw new Error('A valid EVM wallet address is required.');
  return address.toLowerCase();
}

function nonceId() { return crypto.randomBytes(24).toString('base64url'); }
function walletUid(address) { return `wallet_${crypto.createHash('sha256').update(address).digest('hex').slice(0, 40)}`; }

async function readJson(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body); } catch { throw new Error('Invalid JSON request.'); }
}

async function verifyWalletMessage({ address, message, signature }) {
  const db = admin.firestore(getAdminApp());
  const lines = String(message || '').split('\n');
  const nonceLine = lines.find((line) => line.startsWith('Nonce: '));
  const addressLine = lines.find((line) => line.startsWith('Address: '));
  if (!nonceLine || !addressLine) throw new Error('Wallet proof message format is invalid.');
  const nonce = nonceLine.slice(7).trim();
  const messageAddress = normalizeAddress(addressLine.slice(9));
  const normalized = normalizeAddress(address);
  if (messageAddress !== normalized) throw new Error('Wallet proof address mismatch.');
  const nonceRef = db.collection('walletAuthNonces').doc(nonce);
  const nonceSnapshot = await nonceRef.get();
  if (!nonceSnapshot.exists) throw new Error('Wallet proof nonce is invalid or expired.');
  const nonceData = nonceSnapshot.data();
  if (nonceData.used || nonceData.address !== normalized || nonceData.message !== message || nonceData.expiresAt.toDate() < new Date()) throw new Error('Wallet proof nonce is invalid, expired, or already used.');
  const valid = await verifyMessage({ address: normalized, message, signature });
  if (!valid) throw new Error('The wallet signature could not be verified.');
  await nonceRef.update({ used: true, usedAt: admin.firestore.FieldValue.serverTimestamp() });
  return { db, address: normalized, chainId: nonceData.chainId || null };
}

module.exports = { admin, getAdminApp, normalizeAddress, nonceId, walletUid, readJson, verifyWalletMessage };
