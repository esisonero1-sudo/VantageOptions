# Official wallet SDK sources used for the first integration phase

- Reown AppKit JavaScript installation: https://docs.reown.com/appkit/javascript/core/installation
  - Official packages include `@reown/appkit`, `@reown/appkit-adapter-wagmi`, `@reown/appkit-adapter-solana`, and `@reown/appkit-adapter-bitcoin`.
  - A Reown Dashboard project ID is required.
  - AppKit supports WalletConnect, injected/compatible wallets, and configured EVM/Solana/Bitcoin namespaces.
- Reown AppKit JavaScript options: https://docs.reown.com/appkit/javascript/core/options
  - Networks are configured through `@reown/appkit/networks`.
  - `featuredWalletIds`, `metadata`, and supported networks are AppKit configuration options.
- Reown AppKit React installation: https://docs.reown.com/appkit/react/core/installation
  - React setup uses `WagmiAdapter`, `createAppKit`, `WagmiProvider`, and `QueryClientProvider`.
- Reown AppKit React hooks: https://docs.reown.com/appkit/react/core/hooks
  - `useAppKit` exposes `open`/`close`.
  - `useAppKitAccount` exposes account state by namespace.
  - `useAppKitProvider` exposes EVM/Solana providers for signing.
- Privy React quickstart: https://docs.privy.io/basics/react/quickstart
  - Privy supports email OTP login, embedded wallet creation, and user-approved transaction/message actions.
  - Embedded wallets can be created for Ethereum and Solana users.
- Privy connect/create: https://docs.privy.io/wallets/connectors/usage/connect-or-create
  - `connectOrCreateWallet` can connect an external wallet or create an embedded EVM wallet after configured login.

These sources were reviewed only for the approved VantageOptions scope: wallet connection, wallet authentication, public-address association, network switching, and explicit signing. Balances, token holdings, history, seed phrases, and private keys are intentionally not implemented in this phase.
