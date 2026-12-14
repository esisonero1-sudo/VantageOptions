# VantageOptions wallet integration

The wallet page uses official Reown AppKit packages for external wallets and WalletConnect QR, plus an optional Privy React entry point for email-based embedded wallets. This first phase intentionally implements connection, public-address association, wallet authentication, network switching, and explicit message signing only. It does not fabricate or display balances, token holdings, or transaction history.

## Required Vercel variables

Add these variables to the **main user-facing Vercel project**:

```env
VITE_REOWN_PROJECT_ID=PASTE_PROJECT_ID_FROM_REOWN_DASHBOARD
VITE_PRIVY_APP_ID=PASTE_APP_ID_FROM_PRIVY_DASHBOARD
```

`VITE_REOWN_PROJECT_ID` and `VITE_PRIVY_APP_ID` are browser-facing identifiers, not secrets. Restrict their allowed origins in the Reown and Privy dashboards to the exact production Vercel domain. Rebuild and redeploy after adding or changing them because Vite embeds `VITE_` variables into the browser bundle. `vercel.json` runs `npm run build` without replacing the existing static-site output.

The existing Firebase web variables remain required, and wallet authentication also requires the existing server-only variable:

```env
FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}
```

Never add a service-account JSON, private key, seed phrase, RPC secret, or indexer secret to a `VITE_` variable or frontend file.

## Reown setup

1. Create a project at [Reown Dashboard](https://dashboard.reown.com).
2. Add the exact VantageOptions production origin to the project allowlist.
3. Copy the project ID into `VITE_REOWN_PROJECT_ID`.
4. The AppKit configuration includes Ethereum, BNB Smart Chain, Polygon, Base, Solana, and Bitcoin namespaces, and exposes WalletConnect QR plus compatible wallets such as MetaMask, Trust Wallet, Coinbase Wallet, OKX-compatible connectors, and others supplied by AppKit.

## Privy setup

1. Create a Privy app at [Privy Dashboard](https://dashboard.privy.io).
2. Enable email login and embedded wallet creation for the production origin.
3. Copy the public app ID into `VITE_PRIVY_APP_ID`.
4. Privy handles embedded-wallet recovery inside its supported provider flow. VantageOptions never receives, transmits, logs, or stores recovery phrases or private keys.

## Wallet authentication

For EVM wallets, **Authenticate with wallet signature** obtains a short-lived server nonce, asks the connected wallet to sign a clearly labeled proof message, verifies the signature server-side, consumes the nonce, and signs the user into Firebase with a custom token for the verified wallet identity. The message explicitly states that it does not authorize a transaction or withdrawal.

The wallet address can also be associated with an already signed-in Firebase email account through **Save public address**. Firestore stores only public wallet metadata under `wallets/{id}`. The existing rules require the record's `userId` to equal the authenticated Firebase UID.

Solana message signing is available through the connected AppKit provider. The EVM server challenge endpoint is intentionally separate because EVM signature verification and Solana signature verification use different cryptographic formats.

## Deployment and testing

Run locally after setting the variables in the shell:

```bash
npm install
VITE_REOWN_PROJECT_ID=... VITE_PRIVY_APP_ID=... npm run build
```

The Vercel build command is `npm run build`. Verify the deployed `/dashboard/connect-wallet.html` page in a real browser with a wallet extension or WalletConnect-capable mobile wallet:

- Connect and disconnect an external wallet.
- Open WalletConnect QR and approve from a mobile wallet.
- Switch among Ethereum, BNB Smart Chain, Polygon, and Base.
- Sign a harmless test message and verify that the wallet shows the exact message.
- Authenticate with the EVM wallet and confirm the Firebase session is established.
- Confirm Firestore contains only public address metadata.
- Confirm no request asks for a seed phrase or private key.

Transactions, sends, receives, balances, token holdings, and transaction history are not enabled in this phase. They require a separately selected blockchain data/RPC provider and additional transaction-specific review before implementation.
