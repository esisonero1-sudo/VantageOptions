import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, inMemoryPersistence, onAuthStateChanged, setPersistence } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { addDoc, collection, getDocs, getFirestore, query, serverTimestamp, where } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const statusNode = document.querySelector('[data-wallet-status]');
let db;
let currentUser;

function status(message, error = false) {
  statusNode.hidden = false;
  statusNode.textContent = message;
  statusNode.className = `status ${error ? 'error' : 'success'}`;
}

async function config() {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Firebase is not configured.');
  return body;
}

async function saveWallet(wallet) {
  if (!currentUser) throw new Error('Sign in before connecting a wallet.');
  const existing = await getDocs(query(collection(db, 'wallets'), where('userId', '==', currentUser.uid)));
  if (existing.docs.some((item) => item.data().address === wallet.address)) {
    status('This wallet is already connected to your Firebase account.');
    return;
  }
  await addDoc(collection(db, 'wallets'), {
    userId: currentUser.uid,
    ...wallet,
    status: 'connected',
    createdAt: serverTimestamp(),
  });
  status(`${wallet.label} connected. The connection record is stored in Firebase.`);
  await loadWallets();
}

async function connectEvm(label) {
  if (!window.ethereum) throw new Error(`No EVM wallet provider detected. Open this page inside ${label} or install its browser extension.`);
  const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
  if (!accounts?.[0]) throw new Error('The wallet did not return an account.');
  const chainId = await window.ethereum.request({ method: 'eth_chainId' });
  await saveWallet({ label, providerType: 'EVM / EIP-1193', address: accounts[0], chainId });
}

async function connectPhantom() {
  const provider = window.phantom?.solana || window.solana;
  if (!provider?.isPhantom) throw new Error('Phantom was not detected. Install Phantom or open this page in its in-app browser.');
  const response = await provider.connect();
  await saveWallet({ label: 'Phantom', providerType: 'Solana', address: response.publicKey.toString() });
}

async function loadWallets() {
  if (!currentUser) return;
  const snapshot = await getDocs(query(collection(db, 'wallets'), where('userId', '==', currentUser.uid)));
  const list = document.querySelector('[data-wallet-list]');
  if (!snapshot.size) {
    list.innerHTML = '<p class="muted">No wallets connected yet.</p>';
    return;
  }
  list.innerHTML = snapshot.docs.map((item) => {
    const wallet = item.data();
    return `<div class="wallet-record"><div><strong>${wallet.label || 'Wallet'}</strong><span class="muted">${wallet.providerType || ''}</span></div><code>${wallet.address || ''}</code></div>`;
  }).join('');
}

document.querySelectorAll('[data-wallet]').forEach((button) => {
  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      if (button.dataset.wallet === 'Phantom') await connectPhantom();
      else if (['WalletConnect', 'Bitcoin wallet'].includes(button.dataset.wallet)) {
        status(`${button.dataset.wallet} is listed for compatibility, but its provider SDK is not installed in this build. Use an EVM wallet extension or configure the provider SDK before accepting connections.`, true);
      } else await connectEvm(button.dataset.wallet);
    } catch (error) {
      status(error.message || 'Unable to connect wallet.', true);
    } finally {
      button.disabled = false;
    }
  });
});

try {
  const app = initializeApp(await config());
  const auth = getAuth(app);
  await setPersistence(auth, inMemoryPersistence);
  db = getFirestore(app);
  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    if (!user) {
      statusNode.hidden = false;
      status('Sign in to VantageOptions before connecting a wallet.', true);
      document.querySelectorAll('[data-wallet]').forEach((button) => { button.disabled = true; });
      return;
    }
    await loadWallets();
  });
} catch (error) {
  status(error.message || 'Unable to initialize Firebase.', true);
}
