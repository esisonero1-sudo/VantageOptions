import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { browserLocalPersistence, getAuth, onAuthStateChanged, setPersistence } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { doc, getDoc, getFirestore } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

function setIdentity(user, profile = {}) {
  const name = String(profile.displayName || user?.displayName || user?.email?.split('@')[0] || 'User').trim();
  const initial = name.charAt(0).toUpperCase() || 'U';
  const balance = Number(profile.balance);
  document.querySelectorAll('[data-user-name]').forEach((node) => { node.textContent = name; });
  document.querySelectorAll('[data-user-initial]').forEach((node) => { node.textContent = initial; });
  if (Number.isFinite(balance)) {
    const formattedBalance = `$${balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    document.querySelectorAll('[data-account-balance]').forEach((node) => { node.textContent = formattedBalance; });
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    if (node.nodeValue.trim() === 'User') node.nodeValue = node.nodeValue.replace('User', name);
    if (node.nodeValue.trim() === 'N') node.nodeValue = node.nodeValue.replace('N', initial);
  });
  window.vantageSetUser?.({ ...user, ...profile, displayName: name });
  window.dispatchEvent(new CustomEvent('firebase-auth-ready', { detail: { user, profile } }));
}

try {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const config = await response.json();
  if (!response.ok) throw new Error(config.error || 'Firebase configuration is unavailable.');
  const app = initializeApp(config);
  const auth = getAuth(app);
  await setPersistence(auth, browserLocalPersistence);
  const db = getFirestore(app);
  onAuthStateChanged(auth, async (user) => {
    if (!user) return;
    const profileSnapshot = await getDoc(doc(db, 'users', user.uid));
    setIdentity(user, profileSnapshot.exists() ? profileSnapshot.data() : {});
  });
} catch (error) {
  console.warn('Dashboard identity unavailable:', error.message);
}
