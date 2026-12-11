import {
    n as e,
    r as t,
    t as n
} from "./chunks/tT-32sVozi.js";
import {
    t as r
} from "./chunks/ppKEWdqRVC.js";
const i = /^[a-z0-9-]+\.(tradingview\.com|xstaging\.tv)$/i;

function a(e, t) {
    let n = `wss://${typeof e==`string`&&i.test(e)?e:`widgetdata.tradingview.com`}/socket.io/websocket`;
    return typeof t == `string` && t ? `${n}?from=${encodeURIComponent(t.slice(0,50))}` : n
}

function o(e, t) {
    let n = new URLSearchParams(window.location.search).get(e);
    return n === null ? t : n
}

function s() {
    try {
        return window.parent.location.origin
    } catch {}
    let e = window.location.ancestorOrigins;
    return e ? .length ? e[0] : document.referrer ? new URL(document.referrer).origin : null
}
const c = r(),
    l = c.token,
    u = t(e(), l),
    d = `TradingViewCustomWidgetSettings`;
window[d] || (window[d] = {}), window[d].df = new n({
    websocket: {
        url: a(c[`ws-host`], c[`ws-from`])
    },
    pageUrl: c[`page-url`] || s() || o(`page_url`),
    locale: {
        lang: `en`,
        country: `US`
    },
    token: l,
    sheriffUrl: u ? `https://widget-sheriff.tradingview-widget.com/sheriff/api/v1/rules/search` : void 0,
    sheriffOrigin: u,
    economicUrl: `https://widgets.tradingview-widget.com/data/economic/`,
    newsProxyOrigin: void 0
});