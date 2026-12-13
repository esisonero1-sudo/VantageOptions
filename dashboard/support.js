import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, browserLocalPersistence, onAuthStateChanged, setPersistence, signInWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { addDoc, collection, getDocs, getFirestore, query, serverTimestamp, where } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const statusNode = document.querySelector('[data-status]');
const loginForm = document.querySelector('[data-login-form]');
const ticketForm = document.querySelector('[data-ticket-form]');
const list = document.querySelector('[data-ticket-list]');
let auth; let db; let user;
const status = (message, error = false) => { statusNode.hidden = false; statusNode.textContent = message; statusNode.className = `status ${error ? 'error' : 'success'}`; };
const esc = (value) => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
async function config() { const response = await fetch('/api/firebase-config'); const body = await response.json().catch(() => ({})); if (!response.ok) throw new Error(body.error || 'Firebase configuration is unavailable.'); return body; }
async function refresh() { if (!user) return; const snap = await getDocs(query(collection(db, 'supportTickets'), where('userId', '==', user.uid))); list.innerHTML = snap.docs.length ? snap.docs.map((d) => `<li><strong>${esc(d.data().subject || 'Support request')}</strong><span>${esc(d.data().status || 'open')}</span></li>`).join('') : '<li class="muted">No support tickets yet.</li>'; }
function view() { const signedIn = Boolean(user); document.querySelector('[data-auth-required]').hidden = signedIn; ticketForm.hidden = !signedIn; }
loginForm.addEventListener('submit', async (event) => { event.preventDefault(); try { await signInWithEmailAndPassword(auth, loginForm.email.value.trim(), loginForm.password.value); status('Signed in.'); } catch (error) { status(error.message, true); } });
ticketForm.addEventListener('submit', async (event) => { event.preventDefault(); if (!user) return status('Sign in first.', true); const button = ticketForm.querySelector('button'); button.disabled = true; try { await addDoc(collection(db, 'supportTickets'), { userId: user.uid, userEmail: user.email || null, subject: ticketForm.subject.value.trim(), message: ticketForm.message.value.trim(), status: 'open', createdAt: serverTimestamp() }); ticketForm.reset(); status('Support ticket submitted.'); await refresh(); } catch (error) { status(error.message, true); } finally { button.disabled = false; } });
try { const app = initializeApp(await config()); auth = getAuth(app); await setPersistence(auth, browserLocalPersistence); db = getFirestore(app); onAuthStateChanged(auth, async (next) => { user = next; view(); if (user) await refresh(); }); } catch (error) { status(error.message, true); }
