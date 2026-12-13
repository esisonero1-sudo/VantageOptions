import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  createUserWithEmailAndPassword,
  getAuth,
  browserLocalPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  updateProfile,
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { doc, getFirestore, serverTimestamp, setDoc } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

const DASHBOARD_URL = '/dashboard.html';

const firebaseErrorMessages = {
  'auth/email-already-in-use': 'An account already exists for this email address.',
  'auth/invalid-credential': 'The email or password is incorrect.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase yet.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/weak-password': 'Choose a stronger password (at least 6 characters).',
};

function setStatus(message, isError = true) {
  const status = document.querySelector('[data-auth-status]');
  if (!status) return;
  status.hidden = false;
  status.textContent = message;
  status.classList.toggle('auth-status-error', isError);
  status.classList.toggle('auth-status-success', !isError);
}

function setBusy(form, busy, label) {
  const button = form?.querySelector('button[type="submit"]');
  if (!button) return;
  button.disabled = busy;
  if (busy) {
    button.dataset.originalLabel = button.textContent;
    button.textContent = label;
  } else if (button.dataset.originalLabel) {
    button.textContent = button.dataset.originalLabel;
  }
}

function friendlyError(error) {
  return firebaseErrorMessages[error?.code] || 'Authentication failed. Please try again.';
}

async function loadFirebaseAuth() {
  const response = await fetch('/api/firebase-config', { headers: { Accept: 'application/json' } });
  const config = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(config.error || 'Firebase configuration is unavailable.');
  const auth = getAuth(initializeApp(config));
  await setPersistence(auth, browserLocalPersistence);
  return auth;
}

function redirectIfAuthenticated(auth) {
  onAuthStateChanged(auth, (user) => {
    if (user && document.body.dataset.authPage === 'login') {
      window.location.replace(DASHBOARD_URL);
    }
  });
}

async function handleLogin(form, auth) {
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  setBusy(form, true, 'Signing in…');
  try {
    await signInWithEmailAndPassword(auth, email, password);
    window.location.replace(DASHBOARD_URL);
  } catch (error) {
    setStatus(friendlyError(error));
    setBusy(form, false);
  }
}

async function handleRegistration(form, auth) {
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  const confirmation = form.elements.password_confirmation?.value;
  if (password !== confirmation) {
    setStatus('Passwords do not match.');
    return;
  }

  setBusy(form, true, 'Creating account…');
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    const displayName = form.elements.name?.value.trim() || form.elements.username?.value.trim();
    if (displayName) await updateProfile(credential.user, { displayName });
    await setDoc(doc(getFirestore(auth.app), 'users', credential.user.uid), {
      uid: credential.user.uid,
      email: credential.user.email || email,
      displayName: displayName || null,
      status: 'active',
      balance: 0,
      createdAt: serverTimestamp(),
    });
    window.location.replace(DASHBOARD_URL);
  } catch (error) {
    setStatus(friendlyError(error));
    setBusy(form, false);
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  const form = document.querySelector('[data-auth-form]');
  if (!form) return;

  try {
    const auth = await loadFirebaseAuth();
    redirectIfAuthenticated(auth);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const action = document.body.dataset.authPage === 'register'
        ? handleRegistration(form, auth)
        : handleLogin(form, auth);
      action.catch((error) => {
        setStatus(error.message || 'Authentication failed.');
        setBusy(form, false);
      });
    });
  } catch (error) {
    setStatus(error.message || 'Firebase configuration is unavailable.');
  }
});
