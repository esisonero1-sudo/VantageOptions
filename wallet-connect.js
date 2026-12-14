import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { browserLocalPersistence, getAuth, onAuthStateChanged, setPersistence } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { addDoc, collection, getDocs, getFirestore, query, serverTimestamp, where } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const statusNode = document.querySelector('[data-wallet-status]');
const listNode = document.querySelector('[data-wallet-list]');
let db;
let currentUser;

function status(message, error = false) {
  statusNode.hidden = false;
  statusNode.textContent = message;
  statusNode.className = `status ${error ? 'error' : 'success'}`;
}

function escapeHtml(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

async function loadConfig() {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || 'Account service is unavailable.');
  return body;
}

function providerFor(label) {
  const providers = window.ethereum?.providers;
  if (Array.isArray(providers)) {
    const matchers = {
      'MetaMask': (p) => p.isMetaMask && !p.isBraveWallet,
      'Coinbase Wallet': (p) => p.isCoinbaseWallet,
      'Trust Wallet': (p) => p.isTrust,
      'Binance Web3 Wallet': (p) => p.isBinance,
      'Exodus': (p) => p.isExodus,
    };
    const match = providers.find(matchers[label] || (() => false));
    if (match) return match;
  }
  return window.ethereum;
}

async function saveWallet(wallet) {
  if (!currentUser) throw new Error('Sign in before connecting a wallet.');
  const existing = await getDocs(query(collection(db, 'wallets'), where('userId', '==', currentUser.uid)));
  if (existing.docs.some((item) => item.data().address === wallet.address && item.data().chainId === wallet.chainId)) {
    status('This wallet address is already connected to your account.');
    return;
  }
  await addDoc(collection(db, 'wallets'), {
    userId: currentUser.uid,
    label: wallet.label,
    providerType: wallet.providerType,
    address: wallet.address,
    chainId: wallet.chainId || null,
    network: wallet.network || null,
    status: 'connected',
    createdAt: serverTimestamp(),
  });
  status(`${wallet.label} connected. Only its public address and network metadata were saved.`);
  await loadWallets();
}

async function connectEvm(label) {
  const provider = providerFor(label);
  if (!provider?.request) throw new Error(`No ${label} provider detected. Install its extension or open this page in its wallet browser.`);
  const accounts = await provider.request({ method: 'eth_requestAccounts' });
  if (!accounts?.[0]) throw new Error('The wallet did not return a public account.');
  const chainId = await provider.request({ method: 'eth_chainId' });
  await saveWallet({ label, providerType: 'EVM / EIP-1193', address: accounts[0], chainId, network: `EVM network ${chainId}` });
}

async function connectPhantom() {
  const provider = window.phantom?.solana || window.solana;
  if (!provider?.isPhantom || typeof provider.connect !== 'function') throw new Error('Phantom was not detected. Install Phantom or open this page in its in-app browser.');
  const response = await provider.connect();
  const address = response?.publicKey?.toString();
  if (!address) throw new Error('Phantom did not return a public address.');
  await saveWallet({ label: 'Phantom', providerType: 'Solana', address, network: 'Solana' });
}

async function loadWallets() {
  if (!currentUser) return;
  const snapshot = await getDocs(query(collection(db, 'wallets'), where('userId', '==', currentUser.uid)));
  if (!snapshot.size) {
    listNode.innerHTML = '<p class="muted">No wallets connected yet.</p>';
    return;
  }
  listNode.innerHTML = snapshot.docs.map((item) => {
    const wallet = item.data();
    return `<div class="wallet-record"><div><strong>${escapeHtml(wallet.label || 'Wallet')}</strong><span class="muted">${escapeHtml(wallet.providerType || '')} · ${escapeHtml(wallet.network || wallet.chainId || 'network unavailable')}</span></div><code>${escapeHtml(wallet.address || '')}</code></div>`;
  }).join('');
}

document.querySelectorAll('[data-wallet]').forEach((button) => {
  button.addEventListener('click', async () => {
    if (!currentUser) return status('Sign in to VantageOptions before connecting a wallet.', true);
    button.disabled = true;
    try {
      if (button.dataset.wallet === 'Phantom') await connectPhantom();
      else if (['WalletConnect', 'Bitcoin wallet'].includes(button.dataset.wallet)) {
        status(`${button.dataset.wallet} is not enabled in this build. No wallet data was requested or stored.`, true);
      } else await connectEvm(button.dataset.wallet);
    } catch (error) {
      status(error.message || 'Unable to connect wallet.', true);
    } finally {
      button.disabled = false;
    }
  });
});

try {
  const app = initializeApp(await loadConfig());
  const auth = getAuth(app);
  await setPersistence(auth, browserLocalPersistence);
  db = getFirestore(app);
  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    document.querySelectorAll('[data-wallet]').forEach((button) => { button.disabled = !user; });
    if (!user) {
      status('Sign in to VantageOptions before connecting a wallet.', true);
      listNode.innerHTML = '<p class="muted">Sign in to view connected wallets.</p>';
      return;
    }
    await loadWallets();
  });
} catch (error) {
  status(error.message || 'Unable to initialize the wallet page.', true);
}
