const { cert, getApps, initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore, FieldValue } = require('firebase-admin/firestore');

function getAdminApp() {
  if (getApps().length) return getApps()[0];
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not configured in Vercel.');
  const serviceAccount = JSON.parse(raw);
  return initializeApp({ credential: cert(serviceAccount) });
}

async function listAllUsers(auth) {
  const users = [];
  let pageToken;
  do {
    const page = await auth.listUsers(1000, pageToken);
    users.push(...page.users);
    pageToken = page.pageToken;
  } while (pageToken);
  return users;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const authorization = req.headers.authorization || '';
    if (!authorization.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing Firebase ID token.' });

    const app = getAdminApp();
    const auth = getAuth(app);
    const db = getFirestore(app);
    const decoded = await auth.verifyIdToken(authorization.slice(7));
    if (decoded.admin !== true) return res.status(403).json({ error: 'Firebase admin authorization is required.' });

    const authUsers = await listAllUsers(auth);
    let created = 0;
    let updated = 0;
    for (const user of authUsers) {
      const profileRef = db.collection('users').doc(user.uid);
      const existing = await profileRef.get();
      const profile = {
        uid: user.uid,
        email: user.email || null,
        displayName: user.displayName || null,
        phone: user.phoneNumber || null,
        updatedAt: FieldValue.serverTimestamp(),
      };
      if (!existing.exists) {
        profile.status = user.disabled ? 'disabled' : 'active';
        profile.balance = 0;
        profile.createdAt = FieldValue.serverTimestamp();
        created += 1;
      } else {
        updated += 1;
      }
      await profileRef.set(profile, { merge: true });
    }

    return res.status(200).json({ ok: true, totalAuthUsers: authUsers.length, profilesCreated: created, profilesUpdated: updated });
  } catch (error) {
    console.error('admin user sync failed', error);
    return res.status(500).json({ error: error.message || 'Unable to synchronize Firebase Auth users.' });
  }
};
