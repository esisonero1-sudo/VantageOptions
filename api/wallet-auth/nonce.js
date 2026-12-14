const { admin, getAdminApp, normalizeAddress, nonceId, readJson } = require('./_shared');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  try {
    const body = await readJson(req);
    const address = normalizeAddress(body.address);
    const chainId = String(body.chainId || '');
    if (!chainId || !/^0x[0-9a-f]+$/i.test(chainId)) throw new Error('A valid EVM chain ID is required.');
    const nonce = nonceId();
    const message = [
      'VantageOptions wallet authentication',
      '',
      `Address: ${address}`,
      `Chain ID: ${chainId}`,
      `Nonce: ${nonce}`,
      'This signature proves control of the wallet. It does not authorize a transaction or withdrawal.',
    ].join('\n');
    const db = admin.firestore(getAdminApp());
    await db.collection('walletAuthNonces').doc(nonce).set({ address, chainId, message, used: false, expiresAt: new Date(Date.now() + 5 * 60 * 1000), createdAt: admin.firestore.FieldValue.serverTimestamp() });
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ message });
  } catch (error) { return res.status(400).json({ error: error.message || 'Unable to create wallet authentication challenge.' }); }
};
