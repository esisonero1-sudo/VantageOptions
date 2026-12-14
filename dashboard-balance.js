import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { browserLocalPersistence, getAuth, onAuthStateChanged, setPersistence } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { doc, getDoc, getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const balanceNode = document.querySelector('#balanceAmount');
if (balanceNode) {
  const formatMoney = (value) => `$${Number(value || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const setBalance = (value) => { document.querySelectorAll('[data-account-balance]').forEach((node) => { node.textContent = formatMoney(value); }); };
  const setLastUpdated = (value) => {
    const node = [...document.querySelectorAll('p')].find((item) => item.textContent.includes('Last updated:'));
    if (node && value) node.textContent = `Last updated: ${value.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}`;
  };
  try {
    const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
    const config = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(config.error || 'Unable to load account data.');
    const app = initializeApp(config);
    const auth = getAuth(app);
    await setPersistence(auth, browserLocalPersistence);
    const db = getFirestore(app);
    onAuthStateChanged(auth, async (user) => {
      if (!user) return;
      try {
        const snapshot = await getDoc(doc(db, 'users', user.uid));
        if (!snapshot.exists()) return;
        const profile = snapshot.data();
        setBalance(profile.balance);
        const updated = profile.updatedAt?.toDate?.() || null;
        setLastUpdated(updated);
      } catch (error) {
        console.warn('Account balance could not be refreshed.', error);
      }
    });
  } catch (error) {
    console.warn('Account balance could not be initialized.', error);
  }
}
