import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider, useDisconnect, useSignMessage, useSwitchChain } from 'wagmi';
import { createAppKit, useAppKit, useAppKitAccount, useAppKitNetwork, useAppKitProvider } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { SolanaAdapter } from '@reown/appkit-adapter-solana';
import { BitcoinAdapter } from '@reown/appkit-adapter-bitcoin';
import { mainnet, bsc, polygon, base, solana, bitcoin } from '@reown/appkit/networks';
import { PrivyProvider, usePrivy, useWallets } from '@privy-io/react-auth';
import { initializeApp } from 'firebase/app';
import { browserLocalPersistence, getAuth, onAuthStateChanged, setPersistence, signInWithCustomToken } from 'firebase/auth';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';
import './styles.css';

const projectId = import.meta.env.VITE_REOWN_PROJECT_ID || '';
const privyAppId = import.meta.env.VITE_PRIVY_APP_ID || '';
const queryClient = new QueryClient();
const networks = [mainnet, bsc, polygon, base, solana, bitcoin];
const metadata = {
  name: 'VantageOptions',
  description: 'Secure wallet connection and signing for VantageOptions',
  url: window.location.origin,
  icons: [`${window.location.origin}/ventixoptions.live/front/img/vantage-logo.svg`],
};
const walletConfig = projectId ? (() => {
  const wagmiAdapter = new WagmiAdapter({ projectId, networks, ssr: false });
  const solanaAdapter = new SolanaAdapter();
  const bitcoinAdapter = new BitcoinAdapter({ projectId });
  const modal = createAppKit({ adapters: [wagmiAdapter, solanaAdapter, bitcoinAdapter], networks, projectId, metadata, defaultNetwork: mainnet, features: { analytics: false, email: false } });
  return { wagmiAdapter, modal };
})() : null;

function short(value) { return value ? `${value.slice(0, 8)}…${value.slice(-6)}` : ''; }

function FirebaseLink({ address, namespace, chainId, onStatus }) {
  const [authUser, setAuthUser] = useState(null);
  const [firebaseReady, setFirebaseReady] = useState(false);
  React.useEffect(() => {
    let unsubscribe;
    fetch('/api/firebase-config', { headers: { Accept: 'application/json' } }).then((response) => response.json().then(async (config) => {
      if (!response.ok) throw new Error(config.error || 'Firebase configuration is unavailable.');
      const app = initializeApp(config, 'wallet-integration');
      const auth = getAuth(app);
      await setPersistence(auth, browserLocalPersistence);
      unsubscribe = onAuthStateChanged(auth, (user) => { setAuthUser(user); setFirebaseReady(true); });
      window.__vantageFirebase = { auth, db: getFirestore(app) };
    })).catch((error) => onStatus(error.message, true));
    return () => unsubscribe?.();
  }, [onStatus]);

  async function saveAddress() {
    if (!authUser) throw new Error('Sign in to VantageOptions before saving a wallet connection.');
    await addDoc(collection(window.__vantageFirebase.db, 'wallets'), {
      userId: authUser.uid,
      label: namespace === 'eip155' ? 'Reown AppKit EVM wallet' : `Reown AppKit ${namespace} wallet`,
      providerType: 'Reown AppKit / WalletConnect',
      address,
      chainId: chainId || null,
      network: namespace,
      status: 'connected',
      createdAt: serverTimestamp(),
    });
    onStatus('Public wallet address associated with your VantageOptions account.', false);
  }

  return <div className="wallet-link-row"><span>{firebaseReady ? (authUser ? 'VantageOptions account detected' : 'Sign in to associate this wallet') : 'Checking VantageOptions session…'}</span><button onClick={() => saveAddress().catch((e) => onStatus(e.message, true))} disabled={!firebaseReady || !authUser}>Save public address</button></div>;
}

function EvmControls({ address, onStatus }) {
  const { chainId } = useAppKitNetwork();
  const { switchChain } = useSwitchChain();
  const { signMessageAsync } = useSignMessage();
  const [message, setMessage] = useState('');
  const [signature, setSignature] = useState('');
  async function sign() {
    const text = message.trim();
    if (!text) return onStatus('Enter a message to sign.', true);
    try {
      const result = await signMessageAsync({ message: text });
      setSignature(result);
      onStatus('Message signed. The signature was returned by your wallet and is not stored by this page.', false);
    } catch (error) { onStatus(error.message || 'Wallet declined the signature request.', true); }
  }
  async function authenticate() {
    try {
      if (!window.__vantageFirebase?.auth) throw new Error('Firebase is not ready. Try again in a moment.');
      const challengeResponse = await fetch('/api/wallet-auth/nonce', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ address, chainId: `0x${Number(chainId).toString(16)}` }) });
      const challenge = await challengeResponse.json();
      if (!challengeResponse.ok) throw new Error(challenge.error || 'Unable to create wallet authentication challenge.');
      const walletSignature = await signMessageAsync({ message: challenge.message });
      const verifyResponse = await fetch('/api/wallet-auth/verify', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ address, message: challenge.message, signature: walletSignature }) });
      const verified = await verifyResponse.json();
      if (!verifyResponse.ok) throw new Error(verified.error || 'Wallet authentication failed.');
      await signInWithCustomToken(window.__vantageFirebase.auth, verified.token);
      onStatus('Wallet authenticated with a verified signature. No private key or recovery phrase was requested or stored.', false);
    } catch (error) { onStatus(error.message || 'Wallet authentication was declined or failed.', true); }
  }
  return <>
    <div className="control-grid"><label>Network<select value={chainId || ''} onChange={(event) => switchChain?.({ chainId: Number(event.target.value) })}><option value="">Current network</option><option value="1">Ethereum</option><option value="56">BNB Smart Chain</option><option value="137">Polygon</option><option value="8453">Base</option></select></label></div>
    <div className="sign-box"><label>Sign a message (no transaction or funds moved)<textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Example: Verify my VantageOptions wallet connection" /></label><button onClick={sign}>Request wallet signature</button>{signature && <code>{short(signature)} (not saved)</code>}</div>
    <div className="wallet-link-row"><button onClick={authenticate}>Authenticate with wallet signature</button><span className="muted">Creates a Firebase wallet session after server verification.</span></div><FirebaseLink address={address} namespace="eip155" chainId={chainId} onStatus={onStatus} />
  </>;
}

function SolanaControls({ address, onStatus }) {
  const { walletProvider } = useAppKitProvider('solana');
  const [signature, setSignature] = useState('');
  async function sign() {
    try {
      if (!walletProvider || !address) throw new Error('Connect a Solana wallet first.');
      const result = await walletProvider.signMessage(new TextEncoder().encode('Verify my VantageOptions wallet connection'));
      setSignature(String(result));
      onStatus('Solana message signed. The signature is not stored by this page.', false);
    } catch (error) { onStatus(error.message || 'Wallet declined the signature request.', true); }
  }
  return <><div className="sign-box"><p>Solana proof message: Verify my VantageOptions wallet connection</p><button onClick={sign}>Request Solana signature</button>{signature && <code>{short(signature)} (not saved)</code>}</div><FirebaseLink address={address} namespace="solana" onStatus={onStatus} /></>;
}

function WalletPanel() {
  const { open } = useAppKit();
  const account = useAppKitAccount();
  const evmAccount = useAppKitAccount({ namespace: 'eip155' });
  const solanaAccount = useAppKitAccount({ namespace: 'solana' });
  const { disconnect } = useDisconnect();
  const [status, setStatus] = useState({ message: '', error: false });
  const onStatus = (message, error) => setStatus({ message, error });
  const connected = account.isConnected;
  const activeAddress = evmAccount.isConnected ? evmAccount.address : solanaAccount.address;
  const namespace = evmAccount.isConnected ? 'eip155' : solanaAccount.isConnected ? 'solana' : '';
  return <div className="wallet-widget">
    <div className="wallet-actions"><button className="primary" onClick={() => open({ view: 'Connect' })}>Connect wallet</button>{connected && <button onClick={() => disconnect()}>Disconnect</button>}</div>
    {!projectId && <div className="notice error">Reown AppKit is not configured. Add VITE_REOWN_PROJECT_ID in Vercel to enable real wallet connections.</div>}
    {privyAppId && <PrivyEntry />}
    {status.message && <div className={`notice ${status.error ? 'error' : 'success'}`}>{status.message}</div>}
    {connected && <div className="connected-card"><h3>Connected wallet</h3><p><strong>{namespace}</strong> {short(activeAddress)}</p>{evmAccount.isConnected && <EvmControls address={evmAccount.address} onStatus={onStatus} />}{solanaAccount.isConnected && <SolanaControls address={solanaAccount.address} onStatus={onStatus} />}</div>}
    {!connected && <p className="muted">No wallet connected. The AppKit modal supports WalletConnect QR and compatible wallets. No balances or transaction history are shown in this phase.</p>}
  </div>;
}

function PrivyEntry() {
  const { login } = usePrivy();
  const { wallets } = useWallets();
  return <div className="embedded-card"><h3>Embedded wallet</h3><p className="muted">Use Privy email authentication to create or access an embedded wallet. Recovery is handled by Privy; this website never receives a seed phrase or private key.</p><button onClick={login}>Create or access with email</button>{wallets?.[0]?.address && <p>Embedded public address: <code>{short(wallets[0].address)}</code></p>}</div>;
}

function App() {
  const content = <WalletPanel />;
  if (!privyAppId) return content;
  return <PrivyProvider appId={privyAppId} config={{ loginMethods: ['email'], embeddedWallets: { ethereum: { createOnLogin: 'users-without-wallets' }, solana: { createOnLogin: 'users-without-wallets' } } }}>{content}</PrivyProvider>;
}

const root = document.getElementById('wallet-root');
if (!walletConfig) root.innerHTML = '<div class="wallet-widget"><div class="notice error">Wallet integration is not configured for this deployment.</div></div>';
else createRoot(root).render(<WagmiProvider config={walletConfig.wagmiAdapter.wagmiConfig}><QueryClientProvider client={queryClient}><App /></QueryClientProvider></WagmiProvider>);
