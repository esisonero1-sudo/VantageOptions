import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth, browserLocalPersistence, onAuthStateChanged, setPersistence,
  signInWithEmailAndPassword,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  addDoc, collection, getDocs, getFirestore, query, serverTimestamp, where,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const page = document.body.dataset.fundsPage;
const collectionName = page === 'withdrawal' ? 'withdrawals' : 'deposits';
const form = document.querySelector('[data-request-form]');
const loginForm = document.querySelector('[data-login-form]');
const statusNode = document.querySelector('[data-status]');
const historyNode = document.querySelector('[data-history]');
let auth;
let db;
let currentUser;

function setStatus(message, error = false) {
  statusNode.hidden = false;
  statusNode.textContent = message;
  statusNode.className = `status ${error ? 'error' : 'success'}`;
}

function escapeHtml(value) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}

async function loadConfig() {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const config = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(config.error || 'Firebase configuration is unavailable.');
  return config;
}

async function loadHistory() {
  if (!currentUser) return;
  const snapshot = await getDocs(query(collection(db, collectionName), where('userId', '==', currentUser.uid)));
  const rows = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  rows.sort((a, b) => String(b.createdAt?.toMillis?.() || '').localeCompare(String(a.createdAt?.toMillis?.() || '')));
  historyNode.innerHTML = rows.length ? rows.map((row) => `<li><span>${escapeHtml(row.amount)} ${escapeHtml(row.currency || 'USD')} · ${escapeHtml(row.method || 'request')}</span><strong>${escapeHtml(row.status || 'pending')}</strong></li>`).join('') : '<li class="muted">No requests submitted yet.</li>';
}

function updateAuthView() {
  const signedIn = Boolean(currentUser);
  document.querySelector('[data-auth-required]').hidden = signedIn;
  form.hidden = !signedIn;
  if (signedIn) document.querySelector('[data-account-email]').textContent = currentUser.email || currentUser.uid;
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = loginForm.querySelector('button');
  button.disabled = true;
  try {
    await signInWithEmailAndPassword(auth, loginForm.email.value.trim(), loginForm.password.value);
    setStatus('Signed in. You can now submit your request.');
  } catch (error) {
    setStatus(error.code === 'auth/invalid-credential' ? 'The email or password is incorrect.' : error.message, true);
  } finally {
    button.disabled = false;
  }
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!currentUser) return setStatus('Sign in before submitting a request.', true);
  const elements = form.elements;
  const amount = Number(elements.amount.value);
  if (!Number.isFinite(amount) || amount <= 0) return setStatus('Enter a positive amount.', true);
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const record = {
      userId: currentUser.uid,
      userEmail: currentUser.email || null,
      amount,
      currency: elements.currency.value,
      method: elements.method.value,
      walletAddress: elements.walletAddress.value.trim() || null,
      note: elements.note.value.trim() || null,
      status: 'pending',
      createdAt: serverTimestamp(),
    };
    await addDoc(collection(db, collectionName), record);
    form.reset();
    setStatus(`Your ${page} request was submitted for admin review.`);
    await loadHistory();
  } catch (error) {
    setStatus(error.message || 'Unable to submit the request.', true);
  } finally {
    button.disabled = false;
  }
});

try {
  const app = initializeApp(await loadConfig());
  auth = getAuth(app);
  await setPersistence(auth, browserLocalPersistence);
  db = getFirestore(app);
  onAuthStateChanged(auth, async (user) => {
    currentUser = user;
    updateAuthView();
    if (user) await loadHistory();
  });
} catch (error) {
  setStatus(error.message || 'Unable to initialize Firebase.', true);
}
