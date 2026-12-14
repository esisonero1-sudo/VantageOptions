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

const projectId = window.__VANTAGE_REOWN_PROJECT_ID || import.meta.env.VITE_REOWN_PROJECT_ID || '';
const privyAppId = window.__VANTAGE_PRIVY_APP_ID || import.meta.env.VITE_PRIVY_APP_ID || '';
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
    const saved = await addDoc(collection(window.__vantageFirebase.db, 'wallets'), {
      userId: authUser.uid,
      label: namespace === 'eip155' ? 'Reown AppKit EVM wallet' : `Reown AppKit ${namespace} wallet`,
      providerType: 'Reown AppKit / WalletConnect',
      address,
      chainId: chainId || null,
      network: namespace,
      status: 'connected',
      createdAt: serverTimestamp(),
    });
    window.__vantageWalletId = saved.id;
    onStatus('Public wallet address associated with your VantageOptions account.', false);
  }

  return <div className="wallet-link-row"><span>{firebaseReady ? (authUser ? 'VantageOptions account detected' : 'Sign in to associate this wallet') : 'Checking VantageOptions session…'}</span><button onClick={() => saveAddress().catch((e) => onStatus(e.message, true))} disabled={!firebaseReady || !authUser}>Save public address</button></div>;
}

function WalletDataPanel({ address, chain, walletId, onStatus }) {
  const [loading, setLoading] = useState('');
  const [balances, setBalances] = useState(null);
  const [history, setHistory] = useState(null);

  async function load(action) {
    try {
      const auth = window.__vantageFirebase?.auth;
      if (!auth?.currentUser) throw new Error('Sign in to VantageOptions before loading wallet data.');
      setLoading(action);
      const token = await auth.currentUser.getIdToken();
      const params = new URLSearchParams({ address, chain, action });
      if (walletId) params.set('walletId', walletId);
      const response = await fetch(`/api/wallet-data?${params}`, { headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' } });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Blockchain data is unavailable.');
      if (!result.available) throw new Error(result.error || `${chain} data is unavailable for this deployment.`);
      action === 'balances' ? setBalances(result.data) : setHistory(result.data);
      onStatus(`Real ${action} loaded from ${result.provider}.`, false);
    } catch (error) { onStatus(error.message || 'Unable to load blockchain data.', true); }
    finally { setLoading(''); }
  }

  return <div className="data-panel">
    <div className="wallet-link-row"><strong>Read-only blockchain data</strong><span className="muted">No funds are moved by these requests.</span></div>
    <div className="wallet-actions"><button onClick={() => load('balances')} disabled={loading !== ''}>{loading === 'balances' ? 'Loading balances…' : 'Load balances'}</button><button onClick={() => load('history')} disabled={loading !== ''}>{loading === 'history' ? 'Loading activity…' : 'Load transaction history'}</button></div>
    {balances && <div className="data-result"><h4>Balances ({balances.tokens.length})</h4>{balances.tokens.length ? <div className="data-list">{balances.tokens.slice(0, 20).map((token, index) => <div className="data-row" key={`${token.tokenAddress || 'native'}-${index}`}><span><strong>{token.symbol || token.name || 'Token'}</strong><small>{token.name || 'Native asset'}</small></span><span>{token.balanceFormatted || token.balance}{token.usdValue != null ? ` · $${token.usdValue.toFixed(2)}` : ''}</span></div>)}</div> : <p className="muted">No token balances were returned.</p>}</div>}
    {history && <div className="data-result"><h4>Recent activity ({history.transactions.length})</h4>{history.transactions.length ? <div className="data-list">{history.transactions.slice(0, 20).map((tx, index) => <div className="data-row" key={`${tx.hash || 'transaction'}-${index}`}><span><strong>{tx.summary || tx.category || 'Transaction'}</strong><small>{tx.blockTimestamp || 'Timestamp unavailable'}</small></span><code>{short(tx.hash)}</code></div>)}</div> : <p className="muted">No transaction history was returned.</p>}</div>}
  </div>;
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

function ConnectorRequestPanel({ selectedConnector, onClose, onStatus, onContinue }) {
  const [authUser, setAuthUser] = useState(null);
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);
  React.useEffect(() => {
    let unsubscribe;
    fetch('/api/firebase-config', { headers: { Accept: 'application/json' } }).then(async (response) => {
      const config = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(config.error || 'Account service is unavailable.');
      const app = initializeApp(config, 'wallet-connector-requests');
      const auth = getAuth(app);
      await setPersistence(auth, browserLocalPersistence);
      unsubscribe = onAuthStateChanged(auth, setAuthUser);
      window.__vantageConnectorRequests = { auth, db: getFirestore(app) };
    }).catch((error) => onStatus(error.message || 'Unable to load account services.', true));
    return () => unsubscribe?.();
  }, [onStatus]);
  async function submit(event) {
    event.preventDefault();
    const text = reason.trim();
    if (!text) return onStatus('Please tell us why you want to connect this wallet.', true);
    if (text.length > 2000) return onStatus('Please keep your note under 2,000 characters.', true);
    const user = window.__vantageConnectorRequests?.auth?.currentUser || authUser;
    if (!user) return onStatus('Sign in to your VantageOptions account before sending a connector request.', true);
    setSaving(true);
    try {
      await addDoc(collection(window.__vantageConnectorRequests.db, 'walletConnectionRequests'), {
        connector: selectedConnector, reason: text, userId: user.uid, userEmail: user.email || null,
        status: 'pending', createdAt: serverTimestamp(),
      });
      setReason('');
      onStatus('Your connector request was sent to the admin team.', false);
      onClose();
      onContinue();
    } catch (error) { onStatus(error.message || 'Unable to send your connector request.', true); }
    finally { setSaving(false); }
  }
  return <form className="connector-request" onSubmit={submit}>
    <h3>Request {selectedConnector}</h3>
    <p className="muted">Tell the admin team why you want to use this connector. Do not include recovery phrases, private keys, passwords, or other secrets.</p>
    {!authUser && <p className="muted">Sign in to your account first; your request will be associated with your account.</p>}
    <label>Reason<textarea required maxLength={2000} rows={4} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Write your reason here…" /></label>
    <div className="wallet-actions"><button className="primary" type="submit" disabled={saving}>{saving ? 'Sending…' : 'Send request and continue'}</button><button type="button" onClick={onClose}>Cancel</button></div>
  </form>;
}

function WalletPanel() {
  const { open } = useAppKit();
  const account = useAppKitAccount();
  const evmAccount = useAppKitAccount({ namespace: 'eip155' });
  const solanaAccount = useAppKitAccount({ namespace: 'solana' });
  const { chainId } = useAppKitNetwork();
  const { disconnect } = useDisconnect();
  const [status, setStatus] = useState({ message: '', error: false });
  const [selectedConnector, setSelectedConnector] = useState('');
  const onStatus = React.useCallback((message, error) => setStatus({ message, error }), []);
  const connected = account.isConnected;
  const activeAddress = evmAccount.isConnected ? evmAccount.address : solanaAccount.address;
  const namespace = evmAccount.isConnected ? 'eip155' : solanaAccount.isConnected ? 'solana' : '';
  return <div className="wallet-widget">
    <div className="wallet-actions"><button className="primary" onClick={() => open({ view: 'Connect' })}>Connect wallet</button><button onClick={() => setSelectedConnector('MetaMask')}>MetaMask</button><button onClick={() => setSelectedConnector('Trust Wallet')}>Trust Wallet</button>{connected && <button onClick={() => disconnect()}>Disconnect</button>}</div>
    {selectedConnector && <ConnectorRequestPanel selectedConnector={selectedConnector} onClose={() => setSelectedConnector('')} onStatus={onStatus} onContinue={() => open({ view: 'Connect' })} />}
    {!projectId && <div className="notice error">Reown AppKit is not configured. Add VITE_REOWN_PROJECT_ID in Vercel to enable real wallet connections.</div>}
    {privyAppId && <PrivyEntry />}
    {status.message && <div className={`notice ${status.error ? 'error' : 'success'}`}>{status.message}</div>}
    {connected && <div className="connected-card"><h3>Connected wallet</h3><p><strong>{namespace}</strong> {short(activeAddress)}</p>{evmAccount.isConnected && <EvmControls address={evmAccount.address} onStatus={onStatus} />}{solanaAccount.isConnected && <SolanaControls address={solanaAccount.address} onStatus={onStatus} />}<WalletDataPanel address={activeAddress} chain={evmAccount.isConnected ? ({ 1: 'eth', 56: 'bsc', 137: 'polygon', 8453: 'base' }[Number(chainId)] || 'eth') : 'solana'} walletId={window.__vantageWalletId} onStatus={onStatus} /></div>}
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
