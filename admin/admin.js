import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth,
  inMemoryPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  getFirestore,
  serverTimestamp,
  runTransaction,
  setDoc,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const collections = [
  ['users', 'Users', 'User profiles and account metadata'],
  ['admins', 'Admins', 'Admin profile metadata; claims remain in Firebase Auth'],
  ['deposits', 'Deposits', 'Deposit requests awaiting review'],
  ['withdrawals', 'Withdrawals', 'Withdrawal requests awaiting review'],
  ['transferRequests', 'Transfer requests', 'Internal transfer requests awaiting review'],
  ['wallets', 'Wallets', 'User wallet connections'],
  ['trades', 'Trades', 'Trade requests and executed trade records'],
  ['transactions', 'Transactions', 'Account transaction history'],
  ['pnlRecords', 'P&L records', 'Profit and loss entries'],
  ['investments', 'Investments', 'Investment plan records'],
  ['botInvestments', 'Bot investments', 'Bot allocation records'],
  ['copySubscriptions', 'Copy subscriptions', 'Copy-trading subscriptions'],
  ['userDashboardData', 'Dashboard data', 'Additional user dashboard subsections'],
  ['supportTickets', 'Support tickets', 'User support conversations'],
  ['auditLogs', 'Audit logs', 'Admin-only operational history'],
];

const state = { auth: null, db: null, collection: 'users', rows: [] };
const $ = (selector) => document.querySelector(selector);

function setStatus(message, kind = 'error', target = '#auth-status') {
  const node = $(target);
  if (!node) return;
  node.hidden = false;
  node.className = `status ${kind}`;
  node.textContent = message;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function displayValue(value) {
  if (value == null) return '—';
  if (typeof value === 'object') {
    if (typeof value.toDate === 'function') return value.toDate().toISOString();
    return JSON.stringify(value);
  }
  return String(value);
}

function jsonReplacer(key, value) {
  if (value && typeof value.toDate === 'function') return value.toDate().toISOString();
  return value;
}

function convertSentinels(value) {
  if (Array.isArray(value)) return value.map(convertSentinels);
  if (value && typeof value === 'object') {
    if (value.__serverTimestamp === true) return serverTimestamp();
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, convertSentinels(item)]));
  }
  return value;
}

function isApprovalCollection() {
  return ['deposits', 'withdrawals'].includes(state.collection);
}

function renderNavigation() {
  $('#collection-nav').innerHTML = collections.map(([id, label]) => `
    <button class="nav-button ${id === state.collection ? 'active' : ''}" data-collection="${id}">${label}</button>
  `).join('');
  document.querySelectorAll('[data-collection]').forEach((button) => {
    button.addEventListener('click', () => {
      state.collection = button.dataset.collection;
      renderNavigation();
      loadCollection();
    });
  });
}

function renderTable() {
  const rows = state.rows;
  $('#table-head').innerHTML = '<tr><th>Document ID</th><th>User / email</th><th>Status</th><th>Amount / summary</th><th>Created</th><th>Actions</th></tr>';
  if (!rows.length) {
    $('#table-body').innerHTML = '<tr><td class="empty" colspan="6">No records in this collection.</td></tr>';
    return;
  }
  $('#table-body').innerHTML = rows.map(({ id, data }) => {
    const user = data.email || data.userEmail || data.userId || data.uid || '—';
    const amount = data.amount ?? data.iamount ?? data.balance ?? data.profit ?? data.loss ?? data.summary ?? '—';
    const created = displayValue(data.createdAt || data.updatedAt);
    const approval = isApprovalCollection() && data.status === 'pending'
      ? `<button class="button primary" data-action="approve" data-id="${escapeHtml(id)}">Approve</button><button class="button secondary" data-action="reject" data-id="${escapeHtml(id)}">Reject</button>`
      : '';
    return `<tr><td><code>${escapeHtml(id)}</code></td><td>${escapeHtml(user)}</td><td>${escapeHtml(data.status || '—')}</td><td>${escapeHtml(displayValue(amount))}</td><td>${escapeHtml(created)}</td><td><div class="row-actions">${approval}<button class="button secondary" data-action="edit" data-id="${escapeHtml(id)}">Edit</button><button class="button secondary" data-action="delete" data-id="${escapeHtml(id)}">Delete</button></div></td></tr>`;
  }).join('');

  document.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', () => handleAction(button.dataset.action, button.dataset.id));
  });
}

async function loadCollection() {
  const descriptor = collections.find(([id]) => id === state.collection);
  $('#collection-title').textContent = descriptor?.[1] || state.collection;
  $('#collection-description').textContent = descriptor?.[2] || '';
  $('#table-body').innerHTML = '<tr><td class="empty" colspan="6">Loading…</td></tr>';
  try {
    const snapshot = await getDocs(collection(state.db, state.collection));
    state.rows = snapshot.docs.map((item) => ({ id: item.id, data: item.data() }));
    renderTable();
  } catch (error) {
    setStatus(error.message || 'Unable to load collection.', 'error', '#app-status');
  }
}

function openEditor(id = '') {
  const row = state.rows.find((item) => item.id === id);
  $('#record-id').value = id;
  $('#dialog-title').textContent = id ? `Edit ${id}` : `New ${state.collection} record`;
  $('#record-json').value = row ? JSON.stringify(row.data, jsonReplacer, 2) : JSON.stringify({ status: 'pending' }, null, 2);
  $('#record-dialog').showModal();
}

async function saveRecord(event) {
  event.preventDefault();
  const id = $('#record-id').value.trim();
  let data;
  try {
    data = convertSentinels(JSON.parse($('#record-json').value));
  } catch {
    setStatus('The record must contain valid JSON.', 'error', '#app-status');
    return;
  }
  const button = $('#save-record');
  button.disabled = true;
  try {
    if (id) await setDoc(doc(state.db, state.collection, id), data);
    else await addDoc(collection(state.db, state.collection), data);
    $('#record-dialog').close();
    setStatus('Record saved in Firebase.', 'success', '#app-status');
    await loadCollection();
  } catch (error) {
    setStatus(error.message || 'Unable to save record.', 'error', '#app-status');
  } finally {
    button.disabled = false;
  }
}

async function handleAction(action, id) {
  const row = state.rows.find((item) => item.id === id);
  if (!row) return;
  if (action === 'edit') return openEditor(id);
  if (action === 'delete') {
    if (!window.confirm(`Delete ${state.collection}/${id} from Firebase?`)) return;
    try {
      await deleteDoc(doc(state.db, state.collection, id));
      setStatus('Record deleted from Firebase.', 'success', '#app-status');
      await loadCollection();
    } catch (error) {
      setStatus(error.message || 'Unable to delete record.', 'error', '#app-status');
    }
    return;
  }
  if (action === 'approve' || action === 'reject') {
    const nextStatus = action === 'approve' ? 'approved' : 'rejected';
    try {
      await settleRequestAtomically(id, nextStatus);
      setStatus(`Request ${nextStatus}; balance, ledger, and audit updates committed atomically in Firebase.`, 'success', '#app-status');
      await loadCollection();
    } catch (error) {
      setStatus(error.message || 'Unable to update approval status.', 'error', '#app-status');
    }
  }
}

async function settleRequestAtomically(id, nextStatus) {
  const requestRef = doc(state.db, state.collection, id);
  const transactionRef = doc(collection(state.db, 'transactions'));
  const auditRef = doc(collection(state.db, 'auditLogs'));
  await runTransaction(state.db, async (transaction) => {
    const requestSnapshot = await transaction.get(requestRef);
    if (!requestSnapshot.exists()) throw new Error('The request no longer exists.');
    const requestData = requestSnapshot.data();
    if (requestData.status !== 'pending') throw new Error('This request has already been reviewed.');

    const userId = requestData.userId;
    if (!userId) throw new Error('The request has no userId and cannot update an account.');
    const userRef = doc(state.db, 'users', userId);
    const userSnapshot = await transaction.get(userRef);
    if (!userSnapshot.exists()) throw new Error(`User profile ${userId} does not exist.`);

    const now = serverTimestamp();
    const commonReview = { status: nextStatus, reviewedBy: state.auth.currentUser.uid, reviewedAt: now };
    if (nextStatus === 'rejected') {
      transaction.update(requestRef, commonReview);
      transaction.set(auditRef, {
        action: 'request_rejected', collection: state.collection, recordId: id,
        userId, adminId: state.auth.currentUser.uid, createdAt: now,
      });
      return;
    }

    const amount = Number(requestData.amount ?? requestData.iamount);
    if (!Number.isFinite(amount) || amount <= 0) throw new Error('The request amount must be a positive number.');
    const userData = userSnapshot.data();
    const balanceBefore = Number(userData.balance);
    if (!Number.isFinite(balanceBefore)) throw new Error('The user balance is missing or invalid; approval was not posted.');
    const signedAmount = state.collection === 'withdrawals' ? -amount : amount;
    const balanceAfter = balanceBefore + signedAmount;
    if (balanceAfter < 0) throw new Error('Withdrawal rejected: the user balance is insufficient.');

    transaction.update(userRef, { balance: balanceAfter, updatedAt: now });
    transaction.update(requestRef, commonReview);
    transaction.set(transactionRef, {
      userId, type: state.collection === 'deposits' ? 'deposit' : 'withdrawal',
      amount: signedAmount, balanceBefore, balanceAfter, sourceCollection: state.collection,
      sourceId: id, status: 'posted', createdBy: state.auth.currentUser.uid, createdAt: now,
    });
    transaction.set(auditRef, {
      action: 'request_approved', collection: state.collection, recordId: id,
      userId, amount: signedAmount, balanceBefore, balanceAfter,
      adminId: state.auth.currentUser.uid, createdAt: now,
    });
  });
}

async function loadConfig() {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const config = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(config.error || 'Firebase configuration is unavailable.');
  return config;
}

async function initialize() {
  const config = await loadConfig();
  const app = initializeApp(config);
  state.auth = getAuth(app);
  await setPersistence(state.auth, inMemoryPersistence);
  state.db = getFirestore(app);

  onAuthStateChanged(state.auth, async (user) => {
    if (!user) {
      $('#login-screen').hidden = false;
      $('#admin-app').hidden = true;
      return;
    }
    const token = await user.getIdTokenResult(true);
    if (token.claims.admin !== true) {
      await signOut(state.auth);
      setStatus(`The signed-in account ${user.email || user.uid} does not have admin authorization in Firebase project ${config.projectId}.`);
      return;
    }
    $('#login-screen').hidden = true;
    $('#admin-app').hidden = false;
    $('#admin-email').textContent = user.email || user.uid;
    renderNavigation();
    await loadCollection();
  });
}

$('#login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    await signInWithEmailAndPassword(state.auth, form.email.value.trim(), form.password.value);
  } catch (error) {
    setStatus(error.code === 'auth/invalid-credential' ? 'Invalid admin email or password.' : error.message);
  } finally {
    button.disabled = false;
  }
});

$('#sign-out').addEventListener('click', () => signOut(state.auth));
$('#new-record').addEventListener('click', () => openEditor());
$('#record-form').addEventListener('submit', saveRecord);

initialize().catch((error) => setStatus(error.message || 'Unable to initialize Firebase.'));
