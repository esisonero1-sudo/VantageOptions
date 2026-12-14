import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, browserLocalPersistence, onAuthStateChanged, setPersistence, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { addDoc, collection, getDocs, getFirestore, query, serverTimestamp, where } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import { getDownloadURL, getStorage, ref, uploadBytes } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js';

const page = document.body.dataset.fundsPage;
const collectionName = page === 'withdrawal' ? 'withdrawals' : 'deposits';
const form = document.querySelector('[data-request-form]');
const loginForm = document.querySelector('[data-login-form]');
const statusNode = document.querySelector('[data-status]');
const historyNode = document.querySelector('[data-history]');
const paymentMethodsNode = document.querySelector('[data-payment-methods]');
let auth;
let db;
let storage;
let currentUser;

function setStatus(message, error = false) {
  statusNode.hidden = false;
  statusNode.textContent = message;
  statusNode.className = `status ${error ? 'error' : 'success'}`;
}
function escapeHtml(value) { return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;'); }
async function loadConfig() {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const config = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(config.error || 'Account service is unavailable.');
  return config;
}
async function loadHistory() {
  if (!currentUser) return;
  const snapshot = await getDocs(query(collection(db, collectionName), where('userId', '==', currentUser.uid)));
  const rows = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
  rows.sort((a, b) => String(b.createdAt?.toMillis?.() || '').localeCompare(String(a.createdAt?.toMillis?.() || '')));
  historyNode.innerHTML = rows.length ? rows.map((row) => `<li><span>${escapeHtml(row.amount)} ${escapeHtml(row.currency || 'USD')} · ${escapeHtml(row.method || 'request')}${row.proofOfPaymentUrl ? ' · proof attached' : ''}</span><strong>${escapeHtml(row.status || 'pending')}</strong></li>`).join('') : '<li class="muted">No requests submitted yet.</li>';
}
function humanizeKey(value) { return String(value).replace(/([a-z])([A-Z])/g, '$1 $2').replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase()); }
function renderPaymentMethods(rows) {
  if (!paymentMethodsNode) return;
  const active = rows.filter((row) => row.active !== false).sort((a, b) => Number(a.sortOrder || 0) - Number(b.sortOrder || 0));
  if (!active.length) { paymentMethodsNode.innerHTML = '<p class="muted">Payment instructions will appear here when available.</p>'; return; }
  const methodSelect = form?.elements.method;
  if (methodSelect) {
    methodSelect.innerHTML = active.map((method, index) => {
      const label = method.title || method.name || method.method || 'Payment method';
      return `<option value="${escapeHtml(label)}" data-method-id="${escapeHtml(method.id)}">${escapeHtml(label)}</option>`;
    }).join('');
  }
  paymentMethodsNode.innerHTML = '<h2>Payment instructions</h2>' + active.map((method) => {
    const hidden = new Set(['id', 'active', 'sortOrder', 'createdAt', 'updatedAt', 'status', 'userId', 'userEmail', 'title', 'name', 'method', 'instructions']);
    const entries = Object.entries(method).filter(([key, value]) => !hidden.has(key) && value !== '' && value != null && typeof value !== 'object');
    if (method.details && typeof method.details === 'object' && !Array.isArray(method.details)) {
      entries.push(...Object.entries(method.details).filter(([, value]) => value !== '' && value != null && typeof value !== 'object'));
    }
    const instruction = method.instructions || 'Use the details below, then upload your payment confirmation.';
    return `<article class="method-card"><h3>${escapeHtml(method.title || method.name || method.method || 'Payment method')}</h3><p class="muted">${escapeHtml(instruction)}</p>${entries.map(([key, value]) => `<div class="method-detail"><span><strong>${escapeHtml(humanizeKey(key))}:</strong> ${escapeHtml(value)}</span><button type="button" class="copy-button" data-copy-value="${escapeHtml(value)}">Copy</button></div>`).join('')}</article>`;
  }).join('');
}
async function loadPaymentMethods() {
  if (!paymentMethodsNode) return;
  try {
    const snapshot = await getDocs(query(collection(db, 'paymentMethods'), where('active', '==', true)));
    renderPaymentMethods(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  } catch { paymentMethodsNode.innerHTML = '<p class="muted">Payment instructions are temporarily unavailable. Contact support before sending funds.</p>'; }
}
function updateAuthView() {
  const signedIn = Boolean(currentUser);
  document.querySelector('[data-auth-required]').hidden = signedIn;
  form.hidden = !signedIn;
  if (signedIn) document.querySelector('[data-account-email]').textContent = currentUser.email || currentUser.uid;
}
loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const button = loginForm.querySelector('button'); button.disabled = true;
  try { await signInWithEmailAndPassword(auth, loginForm.email.value.trim(), loginForm.password.value); setStatus('Signed in. You can now submit your request.'); }
  catch (error) { setStatus(error.code === 'auth/invalid-credential' ? 'The email or password is incorrect.' : error.message, true); }
  finally { button.disabled = false; }
});
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!currentUser) return setStatus('Sign in before submitting a request.', true);
  const elements = form.elements;
  const amount = Number(elements.amount.value);
  if (!Number.isFinite(amount) || amount <= 0) return setStatus('Enter a positive amount.', true);
  const proof = elements.proof?.files?.[0];
  if (page === 'deposit' && !proof) return setStatus('Upload proof of payment before submitting.', true);
  if (proof && proof.size > 10 * 1024 * 1024) return setStatus('The proof file must be smaller than 10 MB.', true);
  const button = form.querySelector('button[type="submit"]'); button.disabled = true;
  try {
    let proofUrl = null;
    if (proof) {
      const proofRef = ref(storage, `depositProofs/${currentUser.uid}/${crypto.randomUUID()}-${proof.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`);
      const uploaded = await uploadBytes(proofRef, proof, { contentType: proof.type });
      proofUrl = await getDownloadURL(uploaded.ref);
    }
    await addDoc(collection(db, collectionName), {
      userId: currentUser.uid, userEmail: currentUser.email || null, amount,
      currency: elements.currency.value, method: elements.method.value,
      walletAddress: elements.walletAddress.value.trim() || null, note: elements.note.value.trim() || null,
      proofOfPaymentUrl: proofUrl, proofOfPaymentName: proof?.name || null,
      status: 'pending', createdAt: serverTimestamp(),
    });
    form.reset(); setStatus(`Your ${page} request was submitted for admin review.`); await loadHistory();
  } catch (error) { setStatus(error.message || 'Unable to submit the request.', true); }
  finally { button.disabled = false; }
});
paymentMethodsNode?.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-copy-value]'); if (!button) return;
  try { await navigator.clipboard.writeText(button.dataset.copyValue); button.textContent = 'Copied'; setTimeout(() => { button.textContent = 'Copy'; }, 1500); }
  catch { setStatus('Copy failed. Select the payment detail manually.', true); }
});
try {
  const app = initializeApp(await loadConfig()); auth = getAuth(app); await setPersistence(auth, browserLocalPersistence);
  db = getFirestore(app); storage = getStorage(app); await loadPaymentMethods();
  onAuthStateChanged(auth, async (user) => { currentUser = user; updateAuthView(); if (user) await loadHistory(); });
} catch (error) { setStatus(error.message || 'Unable to initialize the account page.', true); }
