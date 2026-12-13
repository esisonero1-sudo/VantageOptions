# Separate admin console setup

The admin console lives under `/admin` and is designed to be deployed as a separate Vercel project.

## Create the admin Vercel project

1. Create a second Vercel project from the same GitHub repository.
2. Set **Root Directory** to `admin`.
3. Use the default deployment settings; the `admin/api/firebase-config.js` file supplies the Firebase public configuration and `admin/api/admin/sync-users.js` provides the protected Auth-user synchronization endpoint.
4. Add the same Firebase web environment variables used by the user app:

```env
FIREBASE_API_KEY=PASTE_THE_COMPLETE_FIREBASE_WEB_API_KEY
FIREBASE_AUTH_DOMAIN=vantageoptions-c3da4.firebaseapp.com
FIREBASE_PROJECT_ID=vantageoptions-c3da4
FIREBASE_STORAGE_BUCKET=vantageoptions-c3da4.firebasestorage.app
FIREBASE_MESSAGING_SENDER_ID=277677042514
FIREBASE_APP_ID=1:277677042514:web:a489b039771c9f9056288b
FIREBASE_MEASUREMENT_ID=G-LLBF14LMKF
```

5. Add the separate admin Vercel hostname to Firebase Authentication → Settings → Authorized domains.
6. The admin URL will be the Vercel domain generated for this second project. It cannot be known until Vercel creates the project; the route inside this repository is `/admin/`.

## Synchronize Firebase Auth users into Firestore

After authorization, the admin console calls `/api/admin/sync-users` and also provides a **Sync Auth users** button. The endpoint verifies the Firebase ID token and the `admin: true` custom claim server-side, lists Firebase Authentication users with the Firebase Admin SDK, and upserts matching profile documents at `users/{uid}`. Add this server-only Vercel variable to the deployment serving the admin console:

```env
FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account","project_id":"vantageoptions-c3da4","private_key_id":"...","private_key":"-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n","client_email":"firebase-adminsdk-...@vantageoptions-c3da4.iam.gserviceaccount.com","client_id":"...","auth_uri":"https://accounts.google.com/o/oauth2/auth","token_uri":"https://oauth2.googleapis.com/token","auth_provider_x509_cert_url":"https://www.googleapis.com/oauth2/v1/certs","client_x509_cert_url":"..."}
```

Paste the complete downloaded service-account JSON as the value, preserving escaped `\n` characters if Vercel displays it in one line. Never prefix this variable with `NEXT_PUBLIC_` or `VITE_`, never expose it in browser JavaScript, and never commit it to Git. The endpoint is also present under `admin/api/admin/sync-users.js` for a standalone Vercel project rooted at `admin`.

## Create an admin account correctly

Firebase Authentication verifies the email and password. Admin authorization is then checked against an active `admins/{uid}` Firestore document matching the authenticated Firebase UID. A custom `admin: true` claim remains supported as an optional trusted override, but a document in the ordinary `users` collection is not an admin record.

Example using the Firebase Admin SDK in a trusted environment:

```js
const { initializeApp, cert } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');

initializeApp({ credential: cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON)) });
await getAuth().setCustomUserClaims('AUTH_USER_UID', { admin: true });
```

Replace `AUTH_USER_UID` with the UID shown in Firebase Authentication. After setting the claim, sign out and sign back in so the browser receives a fresh ID token.

Optionally create an admin profile document:

```text
admins/{uid}
  email: admin@example.com
  displayName: Platform Admin
  active: true
  createdAt: serverTimestamp()
```

The `admins` document is the admin authorization record. Its document ID must equal the Firebase Auth UID, and `active: false` disables access. Only a trusted server or an already authorized admin claim can create or modify admin records.

## User documents

After a normal user registers, create a profile document at:

```text
users/{uid}
  uid: {same Firebase Auth UID}
  email: user@example.com
  displayName: User name
  status: active
  createdAt: serverTimestamp()
```

The user UID must match Firebase Authentication. Never use email as the document ID for authorization.

## Admin console capabilities

The current admin interface supports Firebase-backed CRUD for:

- users and admin metadata
- deposits and withdrawals
- internal transfer requests
- trades
- transactions
- profit/loss records
- investments
- bot investments
- copy subscriptions
- user dashboard data
- support tickets
- audit logs

Pending deposits, withdrawals, and internal transfers have dedicated Approve and Reject actions. Approved transfers move both account balances and create paired ledger records atomically. User rows have an audited Add bonus action, and open trade rows have an audited Post P&L action that creates a linked `pnlRecords/{id}` document. Every manual create, edit, and delete is written with before/after data to `auditLogs` in the same batch.

The JSON editor supports typed timestamps. Use `{"__serverTimestamp": true}` for the current trusted server time or `{"__timestamp": "2026-01-15T12:00:00Z"}` for an explicitly backdated Firestore Timestamp. Backdating is restricted to admins and should only be used for correcting an authorized historical record.

## Data model guidance

Use `userId` equal to the Firebase Auth UID on every user-owned record. Financial records should include `status`, `createdAt`, `updatedAt`, and an admin review field where applicable:

```js
{
  userId: 'firebase-auth-uid',
  amount: 250,
  status: 'pending',
  createdAt: serverTimestamp()
}
```

Do not let a browser directly edit account balances, approved statuses, profit, loss, or ledger totals. The admin console can edit them only after the admin custom claim is active. For production financial integrity, the next hardening step is moving balance-changing operations into trusted server-side Cloud Functions/Cloud Run transactions with an audit log.

## Security rule deployment

From the repository root:

```bash
firebase use vantageoptions-c3da4
firebase deploy --only firestore:rules,storage
```

The admin console does not use localStorage, sessionStorage, IndexedDB, or persistent Firebase Auth state. Refreshing the admin page requires a new sign-in.
