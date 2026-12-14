const { admin, getAdminApp, readJson, verifyWalletMessage, walletUid } = require('./_shared');

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  try {
    const body = await readJson(req);
    const result = await verifyWalletMessage({ address: body.address, message: body.message, signature: body.signature });
    const uid = walletUid(result.address);
    const app = getAdminApp();
    await result.db.collection('users').doc(uid).set({ uid, walletAddress: result.address, authProvider: ['wallet'], status: 'active', updatedAt: admin.firestore.FieldValue.serverTimestamp() }, { merge: true });
    const token = await admin.auth(app).createCustomToken(uid, { wallet: true });
    res.setHeader('Cache-Control', 'no-store');
    return res.status(200).json({ token, uid, address: result.address, chainId: result.chainId });
  } catch (error) { return res.status(401).json({ error: error.message || 'Wallet authentication failed.' }); }
};
