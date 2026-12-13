# Firebase rules and Firebase-only data policy

The application treats Firebase as the source of truth. Browser auth uses Firebase Authentication, and user records and workflow records belong in Firestore. No application data is written to `localStorage`, `sessionStorage`, IndexedDB, or browser cookies by the application code.

## Deploy the rules

Install or use the Firebase CLI, authenticate with an account that has access to project `vantageoptions-c3da4`, and run:

```bash
firebase use vantageoptions-c3da4
firebase deploy --only firestore:rules,storage
```

The repository contains the same configuration in `firebase.json`, `firestore.rules`, and `storage.rules`.

## Required Firebase setup

1. Enable **Authentication → Sign-in method → Email/Password**.
2. Add the exact Vercel deployment hostname under **Authentication → Settings → Authorized domains**.
3. Deploy the rules before enabling the admin UI.
4. Create user profile documents at `users/{uid}` only after a user is created. The client may create its own profile, but it cannot assign itself an admin role.
5. Add the `admin: true` custom claim only from trusted server-side Admin SDK code. Never accept an `admin` field from the browser and never put the service-account JSON in the frontend.

## Firestore collections used by the rules

- `users/{uid}` — profile and account metadata.
- `trades/{tradeId}` — user-created pending trade requests; only admins can change or delete them.
- `deposits/{depositId}` — pending deposit requests; only admins can change or delete them.
- `withdrawals/{withdrawalId}` — pending withdrawal requests; only admins can change or delete them.
- `transferRequests/{transferId}` — pending internal transfer requests; submitting one does not change balances.
- `investments/{investmentId}` — pending investment requests; only admins can change or delete them.
- `botInvestments/{botInvestmentId}` — pending bot requests; only admins can change or delete them.
- `copySubscriptions/{subscriptionId}` — pending copy-trading requests; only admins can change or delete them.
- `supportTickets/{ticketId}` — user tickets; users can update their own message, while admins manage status and resolution.
- `wallets/{walletId}` — public wallet metadata connected by the account owner; users can manage only their own records and admins can review them.
- `auditLogs/{logId}` — admin-only audit records.

User-created request documents must include:

```js
{
  userId: currentUser.uid,
  status: 'pending',
  createdAt: serverTimestamp()
}
```

The rules require `createdAt` to equal `request.time`, which prevents clients from backdating requests. Financial fields such as balances, approvals, returns, and completed statuses are intentionally admin/server-only.

Wallet records contain metadata only, for example:

```js
{
  userId: currentUser.uid,
  label: 'MetaMask',
  providerType: 'EVM / EIP-1193',
  address: '0x... or a Solana public key',
  chainId: '0x1', // EVM records only
  status: 'connected',
  createdAt: serverTimestamp()
}
```

The wallet page supports injected EVM providers (MetaMask, Trust Wallet, Coinbase Wallet, Binance Web3 Wallet, and Exodus where their provider is available) and Phantom on Solana. WalletConnect QR and Bitcoin-specific providers are listed but remain disabled until their provider SDKs are configured. Never request or store seed phrases or private keys. A connected wallet is only a saved public address; it does not authorize withdrawals, change balances, or bypass admin approval.

## Admin claim

The admin panel accepts either an active `admins/{uid}` profile or the optional Firebase Auth custom claim. The `admins` profile is checked directly by the admin UI and Firestore rules; ordinary `users/{uid}` profiles do not grant admin access. A trusted server-side script may set the claim:

```js
await getAuth().setCustomUserClaims(uid, { admin: true });
```

After setting or changing a claim, the admin user must sign out and sign in again, or refresh the ID token, before the new claim appears in Firestore rules.

## No local persistence

`firebase-auth.js` and the dashboard workflow modules call `setPersistence(auth, browserLocalPersistence)`. Firebase restores the authenticated session across page navigation and refreshes without the application storing credentials or application data in browser storage. Admin console authentication remains in-memory by design.

The repository contains archived third-party captures and widgets that may use their own browser storage for themes, translation, chat, charts, or analytics. Those are not application data stores and are not used for auth, balances, trades, deposits, investments, or admin state. They should be removed or self-hosted later if a strict zero-storage browser policy must cover third-party embeds as well.
