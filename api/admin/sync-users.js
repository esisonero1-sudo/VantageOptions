const admin = require('firebase-admin');

function getAdminApp() {
  if (admin.apps.length) return admin.app();
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON || process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured.');
  let serviceAccount;
  try {
    serviceAccount = JSON.parse(raw);
  } catch {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.');
  }
  if (serviceAccount.private_key) serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
  return admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: serviceAccount.project_id || process.env.FIREBASE_PROJECT_ID,
  });
}

async function requireAdmin(req, app) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) throw new Error('Missing Firebase ID token.');
  const token = await admin.auth(app).verifyIdToken(header.slice(7), true);
  if (token.admin === true) return token;
  const adminProfile = await admin.firestore(app).collection('admins').doc(token.uid).get();
  if (!adminProfile.exists || adminProfile.data().active === false) throw new Error('Admin authorization required: no active admins/{uid} profile was found.');
  return token;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const app = getAdminApp();
    const adminToken = await requireAdmin(req, app);
    const db = admin.firestore(app);
    const batchLimit = 400;
    let nextPageToken;
    let synced = 0;
    let pageCount = 0;

    do {
      const page = await admin.auth(app).listUsers(1000, nextPageToken);
      for (let index = 0; index < page.users.length; index += batchLimit) {
        const chunk = page.users.slice(index, index + batchLimit);
        const batch = db.batch();
        const existingProfiles = await Promise.all(chunk.map((user) => db.collection('users').doc(user.uid).get()));
        chunk.forEach((user, userIndex) => {
          const ref = db.collection('users').doc(user.uid);
          const profile = {
            uid: user.uid,
            email: user.email || null,
            displayName: user.displayName || null,
            phoneNumber: user.phoneNumber || null,
            status: user.disabled ? 'disabled' : 'active',
            authProvider: user.providerData?.map((provider) => provider.providerId) || [],
            authCreatedAt: user.metadata?.creationTime ? new Date(user.metadata.creationTime) : null,
            lastAuthSignInAt: user.metadata?.lastSignInTime ? new Date(user.metadata.lastSignInTime) : null,
            lastAuthSyncAt: admin.firestore.FieldValue.serverTimestamp(),
          };
          if (!existingProfiles[userIndex].exists || !Object.prototype.hasOwnProperty.call(existingProfiles[userIndex].data() || {}, 'balance')) {
            profile.balance = 0;
          }
          batch.set(ref, profile, { merge: true });
        });
        await batch.commit();
        synced += chunk.length;
      }
      nextPageToken = page.pageToken;
      pageCount += 1;
    } while (nextPageToken);

    res.status(200).json({ ok: true, synced, pages: pageCount, adminUid: adminToken.uid });
  } catch (error) {
    const message = error?.message || 'Unable to synchronize Firebase users.';
    const status = /authorization|required|token|credential/i.test(message) ? 403 : 500;
    res.status(status).json({ error: message });
  }
};
