import{o as e}from"./wallet-chunk-CWbhGuaG.js";import{n as t,t as n}from"./wallet-chunk-BPjLJxdv.js";import{t as r}from"./wallet-chunk-Dz6NuuYm.js";import{t as i}from"./wallet-chunk-BU3VeFgC.js";import{t as a}from"./wallet-chunk-BXB02TvX.js";import{t as o}from"./wallet-chunk-Dvy8UnQl.js";import{t as s}from"./wallet-chunk-JgoGFyjy.js";import{t as c}from"./wallet-chunk-BqczwidF.js";import{s as l}from"./wallet-chunk-0mSFx_02.js";import{_ as u,a as d,b as f,g as p,h as m,n as h,s as g,t as _,v,y}from"./wallet-chunk-DmsIXjZV.js";import{t as b}from"./wallet-chunk-xn2wGD1n.js";import{l as x}from"./wallet-chunk-DH7kZs8m.js";import{t as S}from"./wallet-chunk-DgYRL7Qj.js";import{a as C,c as ee,d as te,f as w,g as T,h as E,i as D,o as O,p as k,r as A,s as j,t as M,u as N,y as P}from"./wallet-chunk-8KuAg9Rq.js";import{H as F}from"./wallet-chunk-CKpI1QfG.js";import{n as I}from"./wallet-chunk-BBbSrQgQ.js";import{d as L}from"./wallet-chunk-CBQnIkcq.js";var R=a(`info`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]),z=a(`qr-code`,[[`rect`,{width:`5`,height:`5`,x:`3`,y:`3`,rx:`1`,key:`1tu5fj`}],[`rect`,{width:`5`,height:`5`,x:`16`,y:`3`,rx:`1`,key:`1v8r4q`}],[`rect`,{width:`5`,height:`5`,x:`3`,y:`16`,rx:`1`,key:`1x03jg`}],[`path`,{d:`M21 16h-3a2 2 0 0 0-2 2v3`,key:`177gqh`}],[`path`,{d:`M21 21v.01`,key:`ents32`}],[`path`,{d:`M12 7v3a2 2 0 0 1-2 2H7`,key:`8crl2c`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M12 3h.01`,key:`n36tog`}],[`path`,{d:`M12 16v.01`,key:`133mhm`}],[`path`,{d:`M16 12h1`,key:`1slzba`}],[`path`,{d:`M21 12v.01`,key:`1lwtk9`}],[`path`,{d:`M12 21v-1`,key:`1880an`}]]),B=e(t(),1),V=n(),H=class extends B.Component{static getDerivedStateFromError(){return{hasError:!0}}componentDidCatch(e,t){this.props.onError(e)}componentDidUpdate(e){e.resetKey!==this.props.resetKey&&this.state.hasError&&this.setState({hasError:!1})}render(){return this.state.hasError?null:this.props.children}constructor(...e){super(...e),this.state={hasError:!1}}};function U(e,t){let n=Number(e);if(!Number.isFinite(n)||n===0)return e;let r=t==null?n:n/10**t;return r>=1e3?new Intl.NumberFormat(`en-US`,{maximumFractionDigits:2}).format(r):r>=1?new Intl.NumberFormat(`en-US`,{maximumFractionDigits:4}).format(r):r>=1e-4?new Intl.NumberFormat(`en-US`,{maximumFractionDigits:6}).format(r):new Intl.NumberFormat(`en-US`,{maximumSignificantDigits:4}).format(r)}function W({address:e,caip2:t,config:n}){for(let r of n.currencies){let n=r.chains.find((n=>n.caip2===t&&n.address.toLowerCase()===e.toLowerCase()));if(n)return{symbol:r.symbol.toUpperCase(),decimals:n.decimals}}return{symbol:e,decimals:void 0}}function G(e,t){let n=t[e];return n?.displayName??n?.display_name??e}function K(e,t){return e.chains.filter((e=>!0===e.can_be_relay_deposit_source)).map((e=>{let n=t.chains[e.caip2];return n?{caip2:e.caip2,displayName:n.displayName,iconUrl:n.iconUrl,vmType:n.vmType,currencyAddress:e.address,currencyDecimals:e.decimals}:null})).filter((e=>e!==null))}function q(e,t){if(!e.chains[t.destinationChain])return`Unsupported destination chain: "${t.destinationChain}". Check that the chain is in CAIP-2 format (e.g. "eip155:8453") and is supported for deposit addresses.`;let n=t.destinationCurrency.toLowerCase();return e.currencies.some((e=>e.chains.some((e=>e.caip2===t.destinationChain&&e.address.toLowerCase()===n))))?null:`Unsupported destination currency "${t.destinationCurrency}" on chain "${t.destinationChain}". Check that this token address is supported on the specified chain.`}var J=new Set([`ROUTE_UNAVAILABLE`,`UNEXPECTED_STATE`,`TIMEOUT_WAITING_FOR_NEXT_ORDER`,`TIMEOUT_ORDER_COMPLETION`,`DEPOSIT_FAILED`,`DEPOSIT_REFUNDED`,`USER_EXITED`,`AMOUNT_TOO_LOW`,`INSUFFICIENT_LIQUIDITY`,`UNSUPPORTED_CHAIN`,`UNSUPPORTED_CURRENCY`,`UNSUPPORTED_ROUTE`,`NO_SWAP_ROUTES_FOUND`,`NO_INTERNAL_SWAP_ROUTES_FOUND`,`NO_QUOTES`,`SANCTIONED_WALLET_ADDRESS`,`REFUND_WALLET_CREATION_FAILED`,`DEPOSIT_ADDRESSES_NOT_ENABLED`,`NOT_AUTHENTICATED`]);function Y(e){return J.has(e)}function X(e){return Y(e)?e:`UNKNOWN_ERROR`}var Z=({trackingUrl:e,onViewBlockExplorer:t,onClose:n})=>{let a=e&&t?()=>{t(),window.open(e,`_blank`,`noopener,noreferrer`)}:void 0;return(0,V.jsx)(b,{icon:r,iconVariant:`subtle`,title:`Transfer in progress`,subtitle:`Your deposit was received and the transfer is now processing.`,showClose:!0,onClose:n,secondaryCta:a?{label:`View on block explorer ↗`,onClick:a}:void 0,watermark:!1,children:(0,V.jsxs)(u,{children:[(0,V.jsxs)(d,{children:[(0,V.jsx)(p,{$status:`done`,children:(0,V.jsx)(i,{size:14,color:`var(--privy-color-icon-success)`,strokeWidth:2})}),(0,V.jsx)(h,{children:`Deposit received`})]}),(0,V.jsx)(g,{}),(0,V.jsxs)(d,{children:[(0,V.jsx)(p,{$status:`active`,children:(0,V.jsx)(ne,{})}),(0,V.jsx)(h,{children:`Bridging`})]}),(0,V.jsx)(g,{}),(0,V.jsxs)(d,{children:[(0,V.jsx)(p,{$status:`pending`}),(0,V.jsx)(h,{children:`Funds arrived`})]})]})})},ne=l.span`
  width: 0.75rem;
  height: 0.75rem;
  border: 2px solid var(--privy-color-foreground-3);
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  animation: spin 1s linear infinite;

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;function re({address:e,onClick:t}){let[n,r]=(0,B.useState)(!1);return(0,V.jsx)(V.Fragment,{children:n?(0,V.jsx)(ie,{onClick:()=>r(!1),style:{marginTop:`1.5rem`},children:(0,V.jsx)(S,{url:e,size:312,hideLogo:!0})}):(0,V.jsxs)(ae,{title:`Click to copy address`,onClick:t,style:{marginTop:`1.5rem`},children:[(0,V.jsxs)(oe,{children:[(0,V.jsx)(se,{children:`Deposit address`}),(0,V.jsx)(ce,{children:e})]}),(0,V.jsx)(le,{children:(0,V.jsx)(ue,{type:`button`,onClick:e=>{e.stopPropagation(),r(!0)},children:(0,V.jsx)(z,{size:16,color:`var(--privy-color-icon-muted)`})})})]})})}var ie=l.div`
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  overflow: hidden;
`,ae=l.div`
  display: flex;
  border-radius: var(--privy-border-radius-md);
  background: var(--privy-color-background-clicked);
  padding: 1rem;
  cursor: pointer;
  gap: 0.5rem;
`,oe=l.div`
  flex: 1;
  min-width: 0;
  text-align: left;
`,se=l.div`
  font-size: 0.75rem;
  color: var(--privy-color-icon-muted);
  line-height: 1rem;
  margin-bottom: 0.25rem;
`,ce=l.div`
  word-break: break-all;
  font-size: 0.875rem;
  font-family: ui-monospace, monospace;
  font-weight: 500;
  line-height: 1.375rem;
  color: var(--privy-color-foreground);
`,le=l.div`
  width: 1.5rem;
  flex-shrink: 0;
  display: flex;
  justify-content: center;
  padding-top: 0.25rem;
`,ue=l.button`
  && {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 1.5rem;
    height: 1.5rem;
    border: none;
    background: transparent;
    cursor: pointer;
    outline: none;
    box-shadow: none;
    border-radius: var(--privy-border-radius-xs);

    &:hover {
      background: var(--privy-color-background);
    }

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`,Q=e=>/^0x/i.test(e)||e.length>16;function de({quote:e,selectedCurrency:t,selectedChain:n,destinationSymbol:r,destinationChainName:i,destinationAsset:a}){let[l,u]=(0,B.useState)(!1),d=t.symbol.toUpperCase(),p=n.displayName,m=(0,B.useRef)(null);return(0,V.jsxs)(fe,{children:[(0,V.jsxs)(pe,{onClick:(0,B.useCallback)((()=>{let e=document.getElementById(`privy-modal-content`);e&&(m.current&&clearTimeout(m.current),e.style.transition=`none`,m.current=setTimeout((()=>{e.style.transition=``,m.current=null}),160)),u((e=>!e))}),[]),children:[(0,V.jsxs)(me,{children:[t.logoURI&&(0,V.jsx)(_,{src:t.logoURI,alt:d,style:{width:`2rem`,height:`2rem`}}),n.iconUrl&&(0,V.jsx)(he,{src:n.iconUrl,alt:p})]}),(0,V.jsxs)(ge,{children:[(0,V.jsx)(_e,{children:`You send`}),(0,V.jsxs)(ve,{children:[d,` on `,p]})]}),(0,V.jsx)(ye,{children:(0,V.jsx)(l?o:s,{size:16})})]}),(0,V.jsx)(Se,{$expanded:l,children:(0,V.jsx)(Ce,{children:(0,V.jsxs)(be,{children:[e.indicative_rate&&(0,V.jsxs)(f,{children:[(0,V.jsx)(y,{children:`Conversion rate`}),(0,V.jsxs)(v,{style:{display:`flex`,alignItems:`center`,gap:`0.25rem`},children:[F.formatConversionRate({rate:e.indicative_rate,sourceSymbol:d,destinationSymbol:r.toUpperCase()}),(0,V.jsx)(we,{content:`Estimated rate based on current market conditions. Final execution price may vary depending on transfer size and routing.`})]})]}),(0,V.jsxs)(f,{children:[(0,V.jsx)(y,{children:`Receive`}),(0,V.jsxs)(v,{children:[r&&!Q(r)?r.toUpperCase():Q(a)?L(a):a.toUpperCase(),i?` on ${i}`:``]})]}),e.slippage_bps!=null&&(0,V.jsxs)(f,{children:[(0,V.jsx)(y,{children:`Max slippage`}),(0,V.jsxs)(v,{children:[(e.slippage_bps/100).toFixed(1),`%`]})]}),e.refund_address&&(0,V.jsxs)(f,{children:[(0,V.jsx)(y,{children:`Refund address`}),(0,V.jsx)(v,{children:(0,V.jsx)(I,{value:e.refund_address,iconOnly:!0,iconSize:11,children:L(e.refund_address,4,4)})})]})]})})}),(0,V.jsxs)($,{children:[(0,V.jsx)(c,{size:16,color:`var(--privy-color-icon-muted)`,style:{flexShrink:0}}),(0,V.jsxs)(xe,{children:[`Only send `,(0,V.jsx)(`strong`,{children:d}),` on `,(0,V.jsx)(`strong`,{children:p}),`. Other assets may be lost.`]})]})]})}var fe=l.div`
  border-radius: var(--privy-border-radius-md);
  border: 1px solid var(--privy-color-foreground-4);
  overflow: hidden;
`,pe=l.button`
  && {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--privy-color-foreground);
    outline: none;
    box-shadow: none;

    &:focus,
    &:focus-visible {
      outline: none;
      box-shadow: none;
    }
  }
`,me=l.span`
  position: relative;
  width: 2rem;
  height: 2rem;
  flex-shrink: 0;
`,he=l(m)`
  && {
    position: absolute;
    top: -0.125rem;
    right: -0.25rem;
    width: 0.75rem;
    height: 0.75rem;
    box-sizing: content-box;
    border: 1.5px solid var(--privy-color-background);
    background-color: var(--privy-color-background);
  }
`,ge=l.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`,_e=l.span`
  font-size: 0.75rem;
  color: var(--privy-color-foreground-3);
  line-height: 1rem;
`,ve=l.span`
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.25rem;
`,ye=l.span`
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--privy-border-radius-full);
  background-color: var(--privy-color-background-clicked);
  color: var(--privy-color-foreground-3);
`,be=l.div`
  display: flex;
  flex-direction: column;
  padding: 0 1rem 0.75rem;

  & > * {
    padding: 0.5rem 0;
    border-bottom: 1px solid var(--privy-color-foreground-4);
  }

  & > *:last-child {
    border-bottom: none;
  }
`,$=l.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0.75rem 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: var(--privy-border-radius-sm);
  background: var(--privy-color-background-2);
`,xe=l.span`
  font-size: 0.8125rem;
  line-height: 1.25rem;
  color: var(--privy-color-icon-muted);
  text-align: left;
`,Se=l.div`
  display: grid;
  grid-template-rows: ${({$expanded:e})=>e?`1fr`:`0fr`};
  transition: grid-template-rows 150ms ease-out;
`,Ce=l.div`
  overflow: hidden;
`;function we({content:e}){let[t,n]=(0,B.useState)(!1),{refs:r,floatingStyles:i,context:a}=O({open:t,onOpenChange:n,placement:`top`,whileElementsMounted:P,middleware:[E(6),k(),T({padding:8})]}),o=ee(a,{move:!1,handleClose:A()}),s=j(a),{getReferenceProps:c,getFloatingProps:l}=N([o,s,D(a),C(a),te(a,{role:`tooltip`})]),{isMounted:u,styles:d}=w(a,{duration:150});return(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`button`,{ref:r.setReference,type:`button`,"aria-label":`More information about conversion rate`,style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,padding:0,border:`none`,background:`none`,color:`var(--privy-color-icon-muted)`,cursor:`pointer`},...c(),children:(0,V.jsx)(R,{size:14})}),u&&(0,V.jsx)(M,{root:document.getElementById(`privy-modal-content`)??void 0,children:(0,V.jsx)(Te,{ref:r.setFloating,style:{...i,...d},...l(),children:e})})]})}var Te=l.div`
  max-width: 13rem;
  padding: 0.5rem 0.625rem;
  border-radius: var(--privy-border-radius-sm, 0.375rem);
  background: var(--privy-color-foreground);
  color: var(--privy-color-background);
  font-size: 0.6875rem;
  line-height: 1rem;
  font-weight: 400;
  text-align: left;
  z-index: 10;
`,Ee=({quote:e,selectedCurrency:t,selectedChain:n,destinationSymbol:r,destinationChainName:a,destinationAsset:o,onBack:s,onClose:c})=>{let[l,u]=(0,B.useState)(!1),d=t?.symbol?.toUpperCase()??`funds`,f=n?.displayName??``,p=async()=>{l||(await navigator.clipboard.writeText(e.deposit_address),u(!0),setTimeout((()=>u(!1)),2e3))};return(0,V.jsxs)(b,{title:`Send ${d}${f?` on ${f}`:``}`,subtitle:`Send funds to the address below. Conversion and routing handled by Relay.`,showBack:!0,onBack:s,showClose:!0,onClose:c,watermark:!1,children:[(0,V.jsx)(de,{quote:e,selectedCurrency:t,selectedChain:n,destinationSymbol:r,destinationChainName:a,destinationAsset:o}),(0,V.jsx)(re,{address:e.deposit_address,onClick:p}),(0,V.jsx)(x,{style:{marginTop:`1rem`,marginBottom:`0.5rem`,...l?{backgroundColor:`var(--privy-color-icon-success)`,borderColor:`var(--privy-color-icon-success)`}:{}},onClick:p,children:l?(0,V.jsxs)(V.Fragment,{children:[`Copied `,(0,V.jsx)(i,{size:16,style:{marginLeft:`0.25rem`}})]}):`Copy address`}),(0,V.jsx)(De,{children:`Routing and bridging are handled by Relay. Privy does not control execution timing, liquidity, or transaction outcomes.`})]})},De=l.p`
  && {
    margin: 0.5rem 0 0;
    font-size: 0.6875rem;
    line-height: 1.125rem;
    color: var(--privy-color-icon-muted);
    text-align: center;
  }
`;export{K as a,Z as c,U as i,H as l,G as n,W as o,Ee as r,X as s,q as t,z as u};