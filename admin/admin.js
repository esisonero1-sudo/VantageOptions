import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth,
  inMemoryPersistence,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  serverTimestamp,
  runTransaction,
  Timestamp,
  where,
  writeBatch,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const collections = [
  ['users', 'Users', 'User profiles and account metadata'],
  ['admins', 'Admins', 'Admin profile metadata; claims remain in Firebase Auth'],
  ['deposits', 'Deposits', 'Deposit requests awaiting review'],
  ['withdrawals', 'Withdrawals', 'Withdrawal requests awaiting review'],
  ['paymentMethods', 'Payment methods', 'Deposit instructions shown to users'],
  ['transferRequests', 'Transfer requests', 'Internal transfer requests awaiting review'],
  ['wallets', 'Wallets', 'User wallet connections'],
  ['walletConnectionRequests', 'Connect wallet requests', 'Connector choices and user-provided reasons for admin review'],
  ['walletSnapshots', 'Wallet data snapshots', 'Server-fetched read-only balances and activity; never credentials'],
  ['simulatedTestData', 'Simulated test data', 'Admin-only synthetic records; never real wallet secrets'],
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

const state = { auth: null, db: null, config: null, collection: 'users', rows: [] };
let authReady;
const $ = (selector) => document.querySelector(selector);

function setStatus(message, kind = 'error', target = '#auth-status') {
  const node = $(target);
  if (!node) return;
  node.hidden = false;
  node.className = `status ${kind}`;
  node.textContent = message;
}

function setDialogStatus(message, kind = 'error', target = '#balance-status') {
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

function isApprovalCollection() {
  return ['deposits', 'withdrawals', 'transferRequests'].includes(state.collection);
}

function validateManualRecord(data) {
  if (!data || Array.isArray(data) || typeof data !== 'object') throw new Error('A record must contain valid fields.');
  const numericFields = ['amount', 'iamount', 'balance', 'profit', 'loss', 'quantity', 'price'];
  for (const field of numericFields) {
    if (field in data && (!Number.isFinite(Number(data[field])) || Number(data[field]) < 0)) {
      throw new Error(`${field} must be a non-negative number.`);
    }
  }
  if (['deposits', 'withdrawals', 'transferRequests'].includes(state.collection) && data.status && data.status !== 'pending') {
    throw new Error('Use the dedicated approval or rejection action to change a request status.');
  }
  if (state.collection === 'pnlRecords' && (!data.userId || !data.tradeId)) {
    throw new Error('P&L records must include both userId and tradeId.');
  }
  if (state.collection === 'paymentMethods' && !String(data.title || '').trim()) {
    throw new Error('Enter a display name for this payment method.');
  }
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
  const needle = ($('#record-search')?.value || '').trim().toLowerCase();
  const rows = needle ? state.rows.filter(({ id, data }) => JSON.stringify({ id, ...data }).toLowerCase().includes(needle)) : state.rows;
  $('#table-head').innerHTML = '<tr><th>Document ID</th><th>User / email</th><th>Status</th><th>Amount / summary</th><th>Created</th><th>Actions</th></tr>';
  if (!rows.length) {
    $('#table-body').innerHTML = `<tr><td class="empty" colspan="6">${needle ? 'No matching records.' : 'No records in this collection.'}</td></tr>`;
    return;
  }
  $('#table-body').innerHTML = rows.map(({ id, data }) => {
    const user = data.email || data.userEmail || data.userId || data.uid || '—';
    const amount = data.amount ?? data.iamount ?? data.balance ?? data.profit ?? data.loss ?? data.summary ?? (state.collection === 'walletConnectionRequests' ? `${data.connector || 'Wallet'}: ${data.reason || ''}` : '—');
    const created = displayValue(data.createdAt || data.updatedAt);
    const approval = isApprovalCollection() && data.status === 'pending'
      ? `<button class="button primary" data-action="approve" data-id="${escapeHtml(id)}">Approve</button><button class="button secondary" data-action="reject" data-id="${escapeHtml(id)}">Reject</button>`
      : '';
    const bonus = state.collection === 'users' ? `<button class="button secondary" data-action="bonus" data-id="${escapeHtml(id)}">Add bonus</button><button class="button primary" data-action="balance" data-id="${escapeHtml(id)}">Adjust balance</button>` : '';
    const pnl = state.collection === 'trades' && data.status === 'open' ? `<button class="button secondary" data-action="pnl" data-id="${escapeHtml(id)}">Post P&L</button>` : '';
    return `<tr><td><code>${escapeHtml(id)}</code></td><td>${escapeHtml(user)}</td><td>${escapeHtml(data.status || '—')}</td><td>${escapeHtml(displayValue(amount))}</td><td>${escapeHtml(created)}</td><td><div class="row-actions">${approval}${bonus}${pnl}<button class="button secondary" data-action="edit" data-id="${escapeHtml(id)}">Edit</button><button class="button secondary" data-action="delete" data-id="${escapeHtml(id)}">Delete</button></div></td></tr>`;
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

const recordTemplates = {
  users: { uid: '', email: '', displayName: '', phone: '', country: '', balance: 0, status: 'active' },
  admins: { email: '', active: true, role: 'admin' },
  deposits: { userId: '', userEmail: '', amount: 0, currency: 'USD', method: '', walletAddress: '', note: '', proofOfPaymentUrl: '', status: 'pending' },
  withdrawals: { userId: '', userEmail: '', amount: 0, currency: 'USD', method: '', walletAddress: '', note: '', status: 'pending' },
  paymentMethods: { title: '', method: '', active: true, sortOrder: 0, instructions: '', walletAddress: '', network: '', token: '', accountName: '', bankName: '', accountNumber: '', routingNumber: '', reference: '', details: {} },
  transferRequests: { userId: '', recipientUserId: '', amount: 0, currency: 'USD', note: '', status: 'pending' },
  wallets: { userId: '', label: '', providerType: '', address: '', chainId: '', network: '', status: 'connected' },
  walletConnectionRequests: { connector: 'MetaMask', reason: '', userId: '', userEmail: '', status: 'pending' },
  walletSnapshots: { userId: '', address: '', network: '', summary: '' },
  simulatedTestData: { label: '', type: '', amount: 0, status: 'test' },
  trades: { userId: '', symbol: '', side: '', amount: 0, quantity: 0, entryPrice: 0, status: 'open' },
  transactions: { userId: '', type: '', amount: 0, currency: 'USD', status: 'posted', note: '' },
  pnlRecords: { userId: '', tradeId: '', profit: 0, loss: 0, note: '' },
  investments: { userId: '', plan: '', amount: 0, status: 'active' },
  botInvestments: { userId: '', botName: '', amount: 0, status: 'active' },
  copySubscriptions: { userId: '', traderId: '', amount: 0, status: 'active' },
  userDashboardData: { userId: '', section: '', title: '', summary: '' },
  supportTickets: { userId: '', userEmail: '', subject: '', message: '', status: 'open' },
  auditLogs: { action: '', collection: '', recordId: '', adminId: '' },
};

function fieldLabel(path) {
  const last = path[path.length - 1];
  const key = typeof last === 'number' ? `${path[path.length - 2] || 'Item'} ${last + 1}` : last;
  return String(key).replace(/([a-z])([A-Z])/g, '$1 $2').replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function flattenFields(value, path = [], output = []) {
  if (value && typeof value.toDate === 'function') { output.push({ path, value, type: 'date' }); return output; }
  if (Array.isArray(value)) {
    if (value.every((item) => item == null || ['string', 'number', 'boolean'].includes(typeof item))) {
      output.push({ path, value, type: 'array', itemType: value.some((item) => item != null) ? typeof value.find((item) => item != null) : 'string' });
    } else value.forEach((item, index) => flattenFields(item, [...path, index], output));
    return output;
  }
  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, item]) => flattenFields(item, [...path, key], output));
    return output;
  }
  const type = typeof value === 'boolean' ? 'boolean' : typeof value === 'number' ? 'number' : 'string';
  output.push({ path, value, type });
  return output;
}

function renderRecordForm(data) {
  const fields = flattenFields(data);
  $('#record-fields').innerHTML = fields.map(({ path, value, type, itemType }) => {
    const encodedPath = escapeHtml(JSON.stringify(path));
    const label = escapeHtml(fieldLabel(path));
    const fieldId = `record-field-${Math.random().toString(36).slice(2)}`;
    if (type === 'boolean') return `<div class="record-field check-field"><label for="${fieldId}">${label}</label><input id="${fieldId}" type="checkbox" data-field-path="${encodedPath}" data-field-type="boolean" ${value ? 'checked' : ''}></div>`;
    if (type === 'date') {
      const date = value?.toDate ? value.toDate() : new Date(value);
      const local = Number.isNaN(date.getTime()) ? '' : new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
      return `<div class="record-field"><label for="${fieldId}">${label}</label><input id="${fieldId}" type="datetime-local" value="${escapeHtml(local)}" data-field-path="${encodedPath}" data-field-type="date"></div>`;
    }
    if (type === 'array' || ['note', 'message', 'reason', 'instructions', 'summary', 'description'].includes(String(path.at(-1)).toLowerCase())) {
      const text = type === 'array' ? (value || []).join('\n') : String(value ?? '');
      return `<div class="record-field"><label for="${fieldId}">${label}${type === 'array' ? ' (one item per line)' : ''}</label><textarea id="${fieldId}" rows="${type === 'array' ? 3 : 4}" data-field-path="${encodedPath}" data-field-type="${type}" ${type === 'array' ? `data-item-type="${escapeHtml(itemType)}"` : ''}>${escapeHtml(text)}</textarea></div>`;
    }
    const key = String(path.at(-1)).toLowerCase();
    const choices = key === 'status'
      ? ['pending', 'approved', 'rejected', 'active', 'inactive', 'open', 'closed', 'posted', 'connected', 'disconnected', 'completed', 'failed']
      : key === 'connector' ? ['MetaMask', 'Trust Wallet']
        : key === 'currency' ? ['USD', 'USDT', 'BTC', 'ETH']
          : key === 'side' ? ['buy', 'sell', 'long', 'short'] : null;
    if (choices) {
      const options = [...new Set([String(value ?? ''), ...choices].filter(Boolean))];
      return `<div class="record-field"><label for="${fieldId}">${label}</label><select id="${fieldId}" data-field-path="${encodedPath}" data-field-type="string">${options.map((option) => `<option value="${escapeHtml(option)}" ${option === value ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}</select></div>`;
    }
    const numeric = type === 'number' ? 'number' : 'text';
    return `<div class="record-field"><label for="${fieldId}">${label}</label><input id="${fieldId}" type="${numeric}" ${type === 'number' ? 'step="any"' : 'autocomplete="off"'} value="${escapeHtml(value ?? '')}" data-field-path="${encodedPath}" data-field-type="${type}"></div>`;
  }).join('');
}

function setFieldPath(target, path, value) {
  let cursor = target;
  path.forEach((key, index) => {
    if (index === path.length - 1) { cursor[key] = value; return; }
    const nextIsIndex = typeof path[index + 1] === 'number';
    if (cursor[key] == null) cursor[key] = nextIsIndex ? [] : {};
    cursor = cursor[key];
  });
}

function readRecordForm() {
  const result = {};
  $('#record-fields').querySelectorAll('[data-field-path]').forEach((control) => {
    const path = JSON.parse(control.dataset.fieldPath);
    const type = control.dataset.fieldType;
    let value;
    if (type === 'boolean') value = control.checked;
    else if (type === 'number') value = control.value.trim() === '' ? null : Number(control.value);
    else if (type === 'date') value = control.value ? Timestamp.fromDate(new Date(control.value)) : null;
    else if (type === 'array') value = control.value.split('\n').map((item) => item.trim()).filter(Boolean).map((item) => control.dataset.itemType === 'number' ? Number(item) : control.dataset.itemType === 'boolean' ? item === 'true' : item);
    else value = control.value;
    setFieldPath(result, path, value);
  });
  return result;
}

function openEditor(id = '') {
  const row = state.rows.find((item) => item.id === id);
  $('#record-id').value = id;
  $('#dialog-title').textContent = id ? `Edit ${id}` : `New ${state.collection} record`;
  const sample = state.rows[0]?.data || {};
  const template = recordTemplates[state.collection] || {};
  const data = row ? row.data : { ...template, ...Object.fromEntries(Object.entries(sample).filter(([key]) => !(key in template))) };
  renderRecordForm(data);
  $('#extra-field-name').value = '';
  $('#record-dialog').showModal();
}

async function saveRecord(event) {
  event.preventDefault();
  const id = $('#record-id').value.trim();
  let data;
  try {
    data = readRecordForm();
    validateManualRecord(data);
  } catch (error) {
    setStatus(error.message || 'The record is invalid. Check the form fields, numeric values, timestamps, and required user/trade IDs.', 'error', '#app-status');
    return;
  }
  const button = $('#save-record');
  button.disabled = true;
  try {
    const recordRef = id ? doc(state.db, state.collection, id) : doc(collection(state.db, state.collection));
    const auditRef = doc(collection(state.db, 'auditLogs'));
    const previousSnapshot = id ? await getDoc(recordRef) : null;
    const batch = writeBatch(state.db);
    batch.set(recordRef, data);
    batch.set(auditRef, {
      action: id ? 'manual_update' : 'manual_create', collection: state.collection,
      recordId: recordRef.id, adminId: state.auth.currentUser.uid,
      changedFields: Object.keys(data),
      before: previousSnapshot?.exists() ? previousSnapshot.data() : null,
      after: data, createdAt: serverTimestamp(),
    });
    await batch.commit();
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
  if (action === 'bonus') return openBonusEditor(id);
  if (action === 'balance') return openBalanceEditor(id);
  if (action === 'pnl') return openPnlEditor(id);
  if (action === 'delete') {
    if (!window.confirm(`Delete ${state.collection}/${id} from Firebase?`)) return;
    try {
      const batch = writeBatch(state.db);
      batch.delete(doc(state.db, state.collection, id));
      batch.set(doc(collection(state.db, 'auditLogs')), {
        action: 'manual_delete', collection: state.collection, recordId: id,
        adminId: state.auth.currentUser.uid, deletedRecord: row.data, createdAt: serverTimestamp(),
      });
      await batch.commit();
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
  if (state.collection === 'transferRequests') return settleTransferAtomically(id, nextStatus);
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
    const balanceBefore = userData.balance == null || userData.balance === '' ? 0 : Number(userData.balance);
    if (!Number.isFinite(balanceBefore)) throw new Error('The user balance is invalid; approval was not posted.');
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

function openBonusEditor(userId) {
  $('#bonus-form').reset();
  $('#bonus-user-id').value = userId;
  $('#bonus-dialog').showModal();
}

function openBalanceEditor(userId) {
  $('#balance-form').reset();
  $('#balance-user-id').value = userId;
  $('#balance-dialog').showModal();
}

function openPnlEditor(tradeId) {
  const trade = state.rows.find((item) => item.id === tradeId)?.data || {};
  $('#pnl-form').reset();
  $('#pnl-trade-id').value = tradeId;
  $('#pnl-user-id').value = trade.userId || '';
  $('#pnl-dialog').showModal();
}

async function postBonus(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const amount = Number(form.elements.amount.value);
  const userId = form.elements.userId.value;
  if (!Number.isFinite(amount) || amount <= 0 || !userId) return setStatus('Bonus amount and user ID are required.', 'error', '#app-status');
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const userRef = doc(state.db, 'users', userId);
    const transactionRef = doc(collection(state.db, 'transactions'));
    const auditRef = doc(collection(state.db, 'auditLogs'));
    await runTransaction(state.db, async (transaction) => {
      const userSnapshot = await transaction.get(userRef);
      if (!userSnapshot.exists()) throw new Error('User profile does not exist.');
      const before = userSnapshot.data().balance == null || userSnapshot.data().balance === '' ? 0 : Number(userSnapshot.data().balance);
      if (!Number.isFinite(before)) throw new Error('User balance is missing or invalid.');
      const after = before + amount;
      const now = serverTimestamp();
      transaction.update(userRef, { balance: after, updatedAt: now });
      transaction.set(transactionRef, { userId, type: 'bonus', amount, balanceBefore: before, balanceAfter: after, note: form.elements.note.value.trim() || null, status: 'posted', createdBy: state.auth.currentUser.uid, createdAt: now });
      transaction.set(auditRef, { action: 'bonus_posted', collection: 'users', recordId: userId, userId, amount, balanceBefore: before, balanceAfter: after, adminId: state.auth.currentUser.uid, createdAt: now });
    });
    $('#bonus-dialog').close();
    setStatus('Bonus posted with an atomic balance, ledger, and audit update.', 'success', '#app-status');
    await loadCollection();
  } catch (error) { setStatus(error.message || 'Unable to post bonus.', 'error', '#app-status'); }
  finally { button.disabled = false; }
}

async function postBalanceAdjustment(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const originalLabel = button.textContent;
  $('#balance-status').hidden = true;
  const userId = form.elements.userId.value.trim();
  const amount = Number(form.elements.amount.value);
  const direction = form.elements.direction.value;
  const reason = form.elements.reason.value.trim();
  if (!userId || !Number.isFinite(amount) || amount <= 0 || !['credit', 'debit'].includes(direction) || !reason) {
    setDialogStatus('User, a positive amount, an adjustment direction, and a reason are required.');
    return;
  }
  button.disabled = true;
  button.textContent = 'Applying…';
  try {
    const userRef = doc(state.db, 'users', userId);
    const transactionRef = doc(collection(state.db, 'transactions'));
    const auditRef = doc(collection(state.db, 'auditLogs'));
    await runTransaction(state.db, async (transaction) => {
      const userSnapshot = await transaction.get(userRef);
      if (!userSnapshot.exists()) throw new Error('User profile does not exist.');
      const rawBalance = userSnapshot.data().balance;
      const before = direction === 'credit' && (rawBalance == null || rawBalance === '') ? 0 : Number(rawBalance);
      if (!Number.isFinite(before)) throw new Error('User balance is missing or invalid.');
      const signedAmount = direction === 'debit' ? -amount : amount;
      const after = before + signedAmount;
      if (after < 0) throw new Error('The debit would make the user balance negative.');
      const now = serverTimestamp();
      transaction.update(userRef, { balance: after, updatedAt: now });
      transaction.set(transactionRef, { userId, type: 'admin_balance_adjustment', direction, amount: signedAmount, balanceBefore: before, balanceAfter: after, reason, status: 'posted', createdBy: state.auth.currentUser.uid, createdAt: now });
      transaction.set(auditRef, { action: 'balance_adjusted', collection: 'users', recordId: userId, userId, direction, amount: signedAmount, balanceBefore: before, balanceAfter: after, reason, adminId: state.auth.currentUser.uid, createdAt: now });
    });
    $('#balance-dialog').close();
    setStatus('Balance adjustment posted with an atomic ledger and audit update.', 'success', '#app-status');
    await loadCollection();
  } catch (error) {
    setDialogStatus(error.message || 'Unable to adjust balance. Check that the latest Firestore rules are deployed.');
  } finally {
    button.disabled = false;
    button.textContent = originalLabel;
  }
}

async function postPnl(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const tradeId = form.elements.tradeId.value;
  const userId = form.elements.userId.value;
  const profit = Number(form.elements.profit.value || 0);
  const loss = Number(form.elements.loss.value || 0);
  if (!tradeId || !userId || profit < 0 || loss < 0 || (profit === 0 && loss === 0)) return setStatus('Trade, user, and a positive profit or loss value are required.', 'error', '#app-status');
  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const tradeRef = doc(state.db, 'trades', tradeId);
    const pnlRef = doc(collection(state.db, 'pnlRecords'));
    const auditRef = doc(collection(state.db, 'auditLogs'));
    await runTransaction(state.db, async (transaction) => {
      const tradeSnapshot = await transaction.get(tradeRef);
      if (!tradeSnapshot.exists()) throw new Error('The trade no longer exists.');
      if (tradeSnapshot.data().status !== 'open') throw new Error('P&L can only be posted to an open trade.');
      const now = serverTimestamp();
      transaction.set(pnlRef, { userId, tradeId, profit, loss, status: 'posted', note: form.elements.note.value.trim() || null, createdBy: state.auth.currentUser.uid, createdAt: now });
      transaction.update(tradeRef, { realizedProfit: profit, realizedLoss: loss, pnlRecordId: pnlRef.id, pnlStatus: 'posted', updatedAt: now });
      transaction.set(auditRef, { action: 'trade_pnl_posted', collection: 'trades', recordId: tradeId, userId, profit, loss, pnlRecordId: pnlRef.id, adminId: state.auth.currentUser.uid, createdAt: now });
    });
    $('#pnl-dialog').close();
    setStatus('Trade-linked P&L posted and audited.', 'success', '#app-status');
    await loadCollection();
  } catch (error) { setStatus(error.message || 'Unable to post P&L.', 'error', '#app-status'); }
  finally { button.disabled = false; }
}

async function settleTransferAtomically(id, nextStatus) {
  const requestRef = doc(state.db, 'transferRequests', id);
  const initialSnapshot = await getDoc(requestRef);
  if (!initialSnapshot.exists()) throw new Error('The transfer request no longer exists.');
  const initial = initialSnapshot.data();
  const recipientValue = String(initial.recipientUserId || initial.recipient || '').trim();
  if (!recipientValue) throw new Error('The transfer has no recipient.');
  let recipientId = initial.recipientUserId || recipientValue;
  if (!initial.recipientUserId && recipientValue.includes('@')) {
    const matches = await getDocs(query(collection(state.db, 'users'), where('email', '==', recipientValue)));
    if (matches.empty) throw new Error('No user was found for the recipient email.');
    recipientId = matches.docs[0].id;
  }
  const senderId = initial.userId;
  if (!senderId || senderId === recipientId) throw new Error('The transfer sender and recipient must be different users.');
  const senderRef = doc(state.db, 'users', senderId);
  const recipientRef = doc(state.db, 'users', recipientId);
  const debitRef = doc(collection(state.db, 'transactions'));
  const creditRef = doc(collection(state.db, 'transactions'));
  const auditRef = doc(collection(state.db, 'auditLogs'));
  await runTransaction(state.db, async (transaction) => {
    const requestSnapshot = await transaction.get(requestRef);
    const senderSnapshot = await transaction.get(senderRef);
    const recipientSnapshot = await transaction.get(recipientRef);
    if (!requestSnapshot.exists() || requestSnapshot.data().status !== 'pending') throw new Error('This transfer has already been reviewed.');
    if (!senderSnapshot.exists() || !recipientSnapshot.exists()) throw new Error('Sender or recipient profile does not exist.');
    const now = serverTimestamp();
    if (nextStatus === 'rejected') {
      transaction.update(requestRef, { status: 'rejected', reviewedBy: state.auth.currentUser.uid, reviewedAt: now });
      transaction.set(auditRef, { action: 'transfer_rejected', collection: 'transferRequests', recordId: id, userId: senderId, recipientId, adminId: state.auth.currentUser.uid, createdAt: now });
      return;
    }
    const amount = Number(initial.amount);
    const before = Number(senderSnapshot.data().balance);
    const recipientBefore = Number(recipientSnapshot.data().balance);
    if (!Number.isFinite(amount) || amount <= 0) throw new Error('Transfer amount must be positive.');
    if (!Number.isFinite(before) || !Number.isFinite(recipientBefore)) throw new Error('Sender or recipient balance is invalid.');
    if (before < amount) throw new Error('Transfer rejected: sender balance is insufficient.');
    const after = before - amount;
    const recipientAfter = recipientBefore + amount;
    transaction.update(senderRef, { balance: after, updatedAt: now });
    transaction.update(recipientRef, { balance: recipientAfter, updatedAt: now });
    transaction.update(requestRef, { status: 'approved', reviewedBy: state.auth.currentUser.uid, reviewedAt: now, recipientUserId: recipientId });
    transaction.set(debitRef, { userId: senderId, type: 'transfer_debit', amount: -amount, balanceBefore: before, balanceAfter: after, relatedRequestId: id, status: 'posted', createdBy: state.auth.currentUser.uid, createdAt: now });
    transaction.set(creditRef, { userId: recipientId, type: 'transfer_credit', amount, balanceBefore: recipientBefore, balanceAfter: recipientAfter, relatedRequestId: id, status: 'posted', createdBy: state.auth.currentUser.uid, createdAt: now });
    transaction.set(auditRef, { action: 'transfer_approved', collection: 'transferRequests', recordId: id, userId: senderId, recipientId, amount, adminId: state.auth.currentUser.uid, createdAt: now });
  });
}

async function loadConfig() {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const config = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(config.error || 'Firebase configuration is unavailable.');
  return config;
}

async function syncAuthUsers() {
  if (!state.auth?.currentUser) throw new Error('The admin session is not ready.');
  const token = await state.auth.currentUser.getIdToken(true);
  const response = await fetch('/api/admin/sync-users', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || 'Unable to synchronize Firebase Auth users.');
  return result;
}

function firebaseErrorMessage(error) {
  const code = error?.code || '';
  if (code === 'auth/invalid-credential' || code === 'auth/invalid-login-credentials' || code === 'auth/wrong-password') return 'Firebase rejected this email/password. Confirm that the admin account exists under Authentication → Users in project vantageoptions-c3da4, then reset its password if needed.';
  if (code === 'auth/user-not-found') return 'No Firebase Auth account exists for this email in project vantageoptions-c3da4. Create the admin account in Firebase Authentication → Users first.';
  if (code === 'auth/invalid-email') return 'Enter the exact email address of the Firebase Auth admin account.';
  if (code === 'auth/operation-not-allowed') return 'Email/password sign-in is disabled. Enable it in Firebase Console → Authentication → Sign-in method.';
  if (code === 'auth/too-many-requests') return 'Too many sign-in attempts. Wait a few minutes and try again.';
  if (code === 'auth/network-request-failed') return 'Firebase could not be reached. Check the connection and try again.';
  return error?.message || 'Unable to sign in to Firebase.';
}

function withTimeout(promise, milliseconds, message) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = window.setTimeout(() => reject(new Error(message)), milliseconds);
  });
  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timer));
}

async function initialize() {
  const config = await loadConfig();
  state.config = config;
  const app = initializeApp(config);
  state.auth = getAuth(app);
  await setPersistence(state.auth, inMemoryPersistence);
  state.db = getFirestore(app);

  onAuthStateChanged(state.auth, async (user) => {
    try {
      if (!user) {
        $('#login-screen').hidden = false;
        $('#admin-app').hidden = true;
        return;
      }
      setStatus('Checking Firebase admin authorization…', 'success');
      const token = await withTimeout(
        user.getIdTokenResult(true),
        15000,
        'Firebase authorization timed out. Check the Firebase Auth domain and network connection, then try again.',
      );
      const adminProfile = await getDoc(doc(state.db, 'admins', user.uid));
      const hasAdminClaim = token.claims.admin === true;
      const hasActiveAdminProfile = adminProfile.exists() && adminProfile.data().active !== false;
      if (!hasAdminClaim && !hasActiveAdminProfile) {
        await signOut(state.auth);
        setStatus(`The signed-in account ${user.email || user.uid} is authenticated, but no active admins/${user.uid} document was found in Firebase project ${config.projectId}.`);
        return;
      }
      $('#login-screen').hidden = true;
      $('#admin-app').hidden = false;
      $('#admin-email').textContent = user.email || user.uid;
      renderNavigation();
      setStatus('Admin authorization confirmed. Syncing Firebase Auth users…', 'success', '#app-status');
      try {
        const result = await withTimeout(syncAuthUsers(), 30000, 'Firebase Auth user synchronization timed out.');
        setStatus(`Admin authorization confirmed. Synced ${result.synced} Firebase Auth user${result.synced === 1 ? '' : 's'} into the users collection.`, 'success', '#app-status');
      } catch (error) {
        setStatus(`Auth user sync could not complete: ${error.message}`, 'error', '#app-status');
      }
      await withTimeout(
        loadCollection(),
        15000,
        'Admin authorization succeeded, but Firestore did not respond. Deploy the latest Firestore rules and try again.',
      );
    } catch (error) {
      $('#login-screen').hidden = false;
      $('#admin-app').hidden = true;
      setStatus(firebaseErrorMessage(error));
    }
  });
}

authReady = initialize().catch((error) => {
  setStatus(firebaseErrorMessage(error));
  return null;
});

$('#login-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  button.disabled = true;
  setStatus('Connecting to Firebase…', 'success');
  try {
    await withTimeout(authReady, 15000, 'Firebase initialization timed out. Check the Firebase configuration and network connection.');
    if (!state.auth) throw new Error('Firebase Auth is not ready. Refresh the page and try again.');
    await withTimeout(
      signInWithEmailAndPassword(state.auth, form.email.value.trim(), form.password.value),
      15000,
      'Firebase sign-in timed out. Confirm the Firebase Auth domain is authorized and try again.',
    );
  } catch (error) {
    setStatus(firebaseErrorMessage(error));
  } finally {
    button.disabled = false;
  }
});

$('#reset-password').addEventListener('click', async () => {
  const email = $('#email').value.trim();
  if (!email) {
    setStatus('Enter the Firebase admin email first, then choose Reset password.');
    $('#email').focus();
    return;
  }
  const button = $('#reset-password');
  button.disabled = true;
  try {
    await withTimeout(authReady, 15000, 'Firebase initialization timed out.');
    await withTimeout(sendPasswordResetEmail(state.auth, email), 15000, 'Password reset request timed out.');
    setStatus(`Password reset instructions were sent to ${email}. Check that inbox and spam folder.`, 'success');
  } catch (error) {
    setStatus(firebaseErrorMessage(error));
  } finally {
    button.disabled = false;
  }
});

$('#sign-out').addEventListener('click', () => signOut(state.auth));
$('#record-search').addEventListener('input', () => renderTable());
$('#sync-users').addEventListener('click', async () => {
  const button = $('#sync-users');
  button.disabled = true;
  try {
    const result = await withTimeout(syncAuthUsers(), 30000, 'Firebase Auth user synchronization timed out.');
    setStatus(`Synced ${result.synced} Firebase Auth user${result.synced === 1 ? '' : 's'} into the users collection.`, 'success', '#app-status');
    if (state.collection === 'users') await loadCollection();
  } catch (error) {
    setStatus(error.message || 'Unable to synchronize Firebase Auth users.', 'error', '#app-status');
  } finally {
    button.disabled = false;
  }
});
$('#new-record').addEventListener('click', () => openEditor());
$('#record-form').addEventListener('submit', saveRecord);
$('#add-record-field').addEventListener('click', () => {
  const name = $('#extra-field-name').value.trim();
  if (!name || !/^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)*$/.test(name)) {
    setStatus('Enter a field name using letters, numbers, and underscores. Use dots for nested fields.', 'error', '#app-status');
    return;
  }
  const path = name.split('.');
  const encodedPath = JSON.stringify(path);
  if ([...$('#record-fields').querySelectorAll('[data-field-path]')].some((field) => field.dataset.fieldPath === encodedPath)) {
    setStatus('That field is already in the form.', 'error', '#app-status');
    return;
  }
  const type = $('#extra-field-type').value;
  const id = `custom-field-${Math.random().toString(36).slice(2)}`;
  const group = document.createElement('div');
  group.className = `record-field ${type === 'boolean' ? 'check-field' : ''}`;
  const label = document.createElement('label'); label.htmlFor = id; label.textContent = fieldLabel(path);
  let control;
  if (type === 'boolean') { control = document.createElement('input'); control.type = 'checkbox'; }
  else if (type === 'array') { control = document.createElement('textarea'); control.rows = 3; }
  else { control = document.createElement('input'); control.type = type === 'number' ? 'number' : 'text'; if (type === 'number') control.step = 'any'; }
  control.id = id; control.dataset.fieldPath = encodedPath; control.dataset.fieldType = type;
  group.append(label, control);
  $('#record-fields').append(group);
  $('#extra-field-name').value = '';
});
$('#bonus-form').addEventListener('submit', postBonus);
$('#balance-form').addEventListener('submit', postBalanceAdjustment);
$('#pnl-form').addEventListener('submit', postPnl);
