import {
    C as e,
    E as t,
    S as n,
    a as r,
    b as i,
    c as a,
    d as o,
    f as s,
    g as c,
    h as l,
    i as u,
    l as d,
    m as f,
    o as p,
    p as m,
    s as h,
    u as g,
    v as ee,
    x as _,
    y as v
} from "./chunks/e7Q9ztlwHu.js";
import {
    i as y,
    n as b,
    r as x,
    t as S
} from "./chunks/OhW8_k1G0W.js";
import {
    a as te,
    d as ne,
    f as re,
    i as ie,
    l as C,
    m as ae,
    p as oe,
    u as w
} from "./chunks/2IhSjX7V3F.js";
var se = Object.defineProperty,
    ce = (e, t) => {
        let n = {};
        for (var r in e) se(n, r, {
            get: e[r],
            enumerable: !0
        });
        return t || se(n, Symbol.toStringTag, {
            value: `Module`
        }), n
    },
    le = class {#
        e = new Map;#
        t = new Map;#
        n = 1;
        hj(e) {
            let t = this.#e.get(e);
            return t || (t = `cid_${this.#n++}`, this.#e.set(e, t), this.#t.set(t, e)), t
        }
        vk(e) {
            let t = this.#t.get(e);
            return t || (t = Symbol(e), this.#t.set(e, t), this.#e.set(t, e)), t
        }
        Dk(e) {
            let t = this.#e.get(e);
            t && (this.#e.delete(e), this.#t.delete(t))
        }
        Zj(e) {
            let t = this.#t.get(e);
            t && (this.#t.delete(e), this.#e.delete(t))
        }
    },
    ue = class {#
        e;#
        t;#
        n;#
        r;#
        i;#
        a = null;#
        o = null;#
        s = !1;
        constructor(e) {
            this.#e = e.ak, this.#t = e.Uj, this.#n = e.yk ? ? 5e3, this.#r = e.Jk ? ? 5e3, this.#i = e.Pj, this.#i.addEventListener(`message`, this.#c), this.#i.start ? .(), this.#l()
        }#
        c = e => {
            e.data ? .t === `pong` && this.#d()
        };#
        l() {
            this.#u()
        }#
        u() {
            this.#s || (this.#o = setTimeout(() => {
                this.#e(), this.#a = setTimeout(() => {
                    this.#t()
                }, this.#r)
            }, this.#n))
        }#
        d() {
            this.#a && clearTimeout(this.#a), this.#o && clearTimeout(this.#o), this.#u()
        }
        Ej() {
            this.#s = !0, this.#a && clearTimeout(this.#a), this.#o && clearTimeout(this.#o), this.#i.removeEventListener(`message`, this.#c)
        }
    },
    de = class {#
        e;#
        t;#
        n = null;#
        r = null;#
        i;#
        a;#
        o = 0;#
        s = 0;#
        c = !1;
        get Wj() {
            return this.#c
        }
        get Kj() {
            return this.#n
        }
        Ij() {
            return this.#n ? .isConnected ? ? !1
        }
        constructor(e) {
            this.#e = e.Jj, this.#t = e.Tj, this.#i = e.Ak ? ? 3, this.#a = e.Ck ? ? 6e4, this.#l()
        }#
        l() {
            this.#u();
            let e = document.createElement(`iframe`);
            e.src = this.#e, e.style.position = `absolute`, e.style.left = `-9999px`, e.style.top = `-9999px`, e.style.width = `0`, e.style.height = `0`, e.style.border = `none`, e.style.opacity = `0`, e.style.pointerEvents = `none`, e.setAttribute(`aria-hidden`, `true`), e.setAttribute(`tabindex`, `-1`), document.body.append(e), this.#n = e, this.#r = null
        }#
        u() {
            this.#n && = (this.#n.remove(), null), this.#r && = (this.#r.close(), null)
        }
        Sj() {
            this.#s = Date.now(), this.#o = 0, this.#c = !1
        }
        oj() {
            Date.now() - this.#s < this.#a ? this.#o++ : this.#o = 1, this.#o >= this.#i ? (this.#c = !0, this.#u(), this.#t(`permanentFailure`)) : this.Yj()
        }
        Yj() {
            this.#u(), this.#l(), this.#t(`iframeRecreated`)
        }
        dk(e) {
            this.#r && this.#r.close(), this.#r = e
        }
    };

function fe(e, t) {
    if (!e) throw Error(`Assertion failed${t?`: ${t}`:``}`)
}

function pe(e, t) {
    let n = [],
        r = null,
        i = () => {
            if (n.length > 0) {
                for (let t of n) e(t);
                n = []
            }
        },
        a = () => {
            r || = setInterval(i, t.intervalMs)
        };
    return e => {
        n.push(e), a()
    }
}

function me(e, t) {
    let n = new URL(e);
    return n.searchParams.set(`page_url`, t), n
}
var he = class {#
    e;#
    t;#
    n = !1;#
    r;#
    i;#
    a = null;#
    o = null;#
    s = 1;#
    c = new Map;#
    l = new Map;#
    u = new Map;#
    d = !1;#
    f;#
    p;#
    m;#
    h = e => requestAnimationFrame(e);
    constructor(e) {
        e.batchingDuration && (this.#h = pe(requestAnimationFrame, {
            intervalMs: e.batchingDuration
        })), this.#e = e, this.#i = new le;
        let t = me(e.iframeUrl, e.pageUrl);
        this.#m = t.origin, this.#t = t.toString()
    }
    fj() {
        this.#n || (this.#n = !0, this.#r = new de({
            Jj: this.#t,
            Tj: this.#y.bind(this)
        }), this.#g())
    }
    configuration() {
        return this.#e.configuration
    }
    async resolveSymbol(...e) {
        return this.#x(`resolveSymbol`, e)
    }
    async getLogo(...e) {
        return this.#x(`getLogo`, e)
    }
    async getBars(...e) {
        return this.#x(`getBars`, e)
    }
    async subscribeBars(...e) {
        return this.#x(`subscribeBars`, e)
    }
    async getQuote(...e) {
        return this.#x(`getQuote`, e)
    }
    async getSymbolScreener(...e) {
        return this.#x(`getSymbolScreener`, e)
    }
    async getMarketScreener(...e) {
        return this.#x(`getMarketScreener`, e)
    }
    async getEconomicData(...e) {
        return this.#x(`getEconomicData`, e)
    }
    async getMarketMovers(...e) {
        return this.#x(`getMarketMovers`, e)
    }
    async getPermissions() {
        return this.#x(`getPermissions`, [])
    }
    async getTechnicalRating(...e) {
        return this.#x(`getTechnicalRating`, e)
    }
    async fetchRestApi(...e) {
        return this.#x(`fetchRestApi`, e)
    }
    async getNews(...e) {
        return this.#x(`getNews`, e)
    }
    consumerRemoved(...e) {
        this.#S(`consumerRemoved`, e);
        let t = this.#i.hj(e[0]),
            n = this.#u.get(t);
        if (n) {
            for (let e of n) {
                let t = this.#l.get(e);
                if (t) {
                    for (let e of t) e.onmessage = null, e.close();
                    this.#l.delete(e)
                }
            }
            this.#u.delete(t)
        }
        this.#i.Zj(t)
    }
    Kk() {
        return this.#l.size
    }
    prefetch(...e) {
        this.fj(), this.#S(`prefetch`, e)
    }#
    g() {
        this.#f = new Promise(e => {
            this.#p = e
        });
        let e = this.#r.Kj;
        fe(e !== null, `Iframe not created`);
        let t = e.contentWindow;
        fe(t !== null, `Iframe window not available`);
        let n = e => {
            if (e.source === t && e.origin === this.#m && e.data ? .t === `ready`) {
                window.removeEventListener(`message`, n);
                let e = new MessageChannel;
                this.#o = e.port1, this.#r.dk(e.port1), this.#o.addEventListener(`message`, this.#b), this.#o.start ? .(), t.postMessage({
                    t: `hs-ack`,
                    ok: !0
                }, this.#m, [e.port2]), this.#a ? .Ej(), this.#a = new ue({
                    ak: this.#_.bind(this),
                    Uj: this.#v.bind(this),
                    Pj: this.#o
                }), this.#r.Sj(), this.#p()
            }
        };
        window.addEventListener(`message`, n), setTimeout(() => {
            window.removeEventListener(`message`, n), this.#o || this.#r.oj()
        }, 3e4)
    }#
    _() {
        this.#o && this.#o.postMessage({
            t: `ping`
        })
    }#
    v() {
        this.#r.oj(), this.#r.Wj ? (this.#d = !0, this.#e.onPermanentFailure ? .()) : (this.#e.onIframeRecreated ? .(), this.#o = null, this.#g())
    }#
    y(e) {
        e === `permanentFailure` && (this.#d = !0, this.#e.onPermanentFailure ? .()), e === `iframeRecreated` && this.#e.onIframeRecreated ? .()
    }#
    b = e => {
        let t = e.data;
        if (t.t !== `pong` && t.t === `dfres`) {
            let {
                rid: e,
                p: n
            } = t, r = this.#c.get(e);
            if (!r) return;
            this.#c.delete(e), n.s === `ok` ? r.resolve(n.d) : r.reject(Error(n.m))
        }
    };
    async# x(e, t) {
        if (this.fj(), this.#d) throw Error(`WDG-048`);
        this.#r.Ij() || this.#v(), await this.#f;
        let n = _e(t, this.#i),
            r = this.#C(),
            [i, a] = ge(e, t),
            o = [],
            s = i.map(e => {
                let {
                    port1: t,
                    port2: n
                } = new MessageChannel;
                return typeof e == `function` && (t.onmessage = t => this.#h(() => e(t.data))), o.push(t), n
            });
        return new Promise((i, c) => {
            this.#c.set(r, {
                resolve: i,
                reject: c
            });
            let l = s.length > 0;
            if (l) {
                this.#l.set(r, o);
                let e = t.find(e => typeof e == `symbol`);
                if (e !== void 0) {
                    let t = this.#i.hj(e),
                        n = this.#u.get(t);
                    n || (n = new Set, this.#u.set(t, n)), n.add(r)
                }
            }
            let u = {
                t: `dfrq`,
                p: l ? {
                    rid: r,
                    m: e,
                    a: n,
                    cp: a
                } : {
                    rid: r,
                    m: e,
                    a: n
                }
            };
            this.#o ? .postMessage(u, s)
        })
    }#
    S(e, t) {
        let n = {
            t: `dfc`,
            p: {
                m: e,
                a: _e(t, this.#i)
            }
        };
        this.#o ? .postMessage(n)
    }#
    C() {
        return String(this.#s++)
    }
};

function ge(e, t) {
    let n = t.map((e, t) => typeof e == `function` ? t : null).filter(e => e !== null);
    return [t.filter(e => typeof e == `function`), n]
}

function _e(e, t) {
    return e.map(e => typeof e == `function` ? null : typeof e == `symbol` ? t.hj(e) : e).filter(e => e !== null)
}
const ve = {
        disableFallbackForUnsupportedRequests: !0,
        disableFallbackOnRequestError: !0,
        supportsSymbolScreener: !0,
        supportsMarketScreener: !0,
        supportsPrefetchHints: !0,
        supportsEconomicData: !0,
        supportsMarketMoversData: !0,
        supportsTechnicalRating: !0,
        supportsRestApi: !0,
        supportsNews: !0
    },
    ye = /^\/(?:[^/]+\/)*iframe\/[a-z]{2}(?:_[A-Z]{2})?\/[a-z0-9-]+($|\.html$)/,
    be = /^\/embed-widget\/[a-z0-9-]+(?:\/[\w-]+)?$/,
    xe = /^(localhost|127\.0\.0\.1)$|(^|\.)(tradingview(-widget)?\.com|xstaging(-widget)?\.tv)$/;

function Se() {
    let {
        hostname: e,
        pathname: t
    } = window.location, n = t.replace(/\/$/, ``);
    if (!ye.test(n) && !be.test(n) || !xe.test(e)) return !1;
    try {
        return window.top !== window.self
    } catch {
        return !0
    }
}
const Ce = /(^|\.)x[a-z]+-widget\.tv$/;

function we(e) {
    let t = {};
    for (let n of e.attributes) t[n.name] = n.value;
    return t
}

function T() {
    if (window.TradingViewCustomWidgetSettings) return window.TradingViewCustomWidgetSettings;
    let e = document.querySelector(`tv-custom-settings`);
    return e ? we(e) : {}
}
const E = new class {#
        e = [];#
        t = new Set;#
        n = !1;#
        r = !1;#
        i = !1;#
        a = !1;#
        o;#
        s;#
        c = 0;
        jj(e) {
            this.#a = !0, this.#u();
            let t = this.#c,
                n = e => {
                    t === this.#c && this.#d(e)
                };
            e.then(n, () => n([]))
        }
        bk(e) {
            this.#o = e
        }
        tj() {
            let e = this.#a ? void 0 : this.#o;
            this.#o = void 0, e && this.jj(e())
        }
        Mj() {
            return this.#l(), !this.#r && !this.#i
        }
        Xb(e) {
            return this.#l(), this.#e.includes(e)
        }
        fk(e) {
            return this.#t.add(e), () => this.#t.delete(e)
        }
        Fk(e) {}
        Ek() {}#
        l() {
            this.tj(), this.#u()
        }#
        u() {
            this.#n || (this.#n = !0, this.#s = setTimeout(() => {
                this.#r || (this.#i = !0, this.#f())
            }, 2e3))
        }#
        d(e) {
            this.#r || (clearTimeout(this.#s), this.#e = e, this.#r = !0, this.#f())
        }#
        f() {
            for (let e of this.#t) e()
        }
    },
    Te = T();

function Ee(e) {
    try {
        let t = new URL(e);
        return t.protocol === `http:` || t.protocol === `https:`
    } catch {
        return !1
    }
}

function De(e) {
    try {
        let t = new URL(
            import.meta.url);
        if (!Ce.test(t.hostname)) return;
        let n = /\/(?:w|storybook)\//.exec(t.pathname);
        if (!n) return;
        let r = t.pathname.slice(0, n.index);
        return `${t.origin}${r}/datafeed/${e}.html`
    } catch {
        return
    }
}

function Oe() {
    try {
        if (!Ce.test(new URL(
                import.meta.url).hostname)) return;
        let e = new URL(location.href).searchParams.get(`dfurl`);
        if (e === null || !Ee(e)) return;
        let {
            hostname: t
        } = new URL(e);
        return Ce.test(t) || t === `localhost` ? e : void 0
    } catch {
        return
    }
}

function ke() {
    let e = Oe();
    if (e !== void 0) return e;
    let t = Te.token || `tv`;
    return De(t) || `https://widgets.tradingview-widget.com/datafeed/${t}.html`
}
const Ae = new he({
        iframeUrl: ke(),
        pageUrl: window.location.href,
        configuration: ve
    }),
    je = Te.df ? ? Ae;
Te.df ? .getPermissions && Se() && E.jj(Te.df.getPermissions()), E.bk(() => Ae.getPermissions());

function Me() {
    je === Ae && Ae.fj(), E.tj()
}
const D = (e => {
    class t extends e {#
        e;
        createEventListener(e, t, n, r) {
            (!this.#e || this.#e.signal.aborted) && (this.#e = new AbortController), e.addEventListener(t, n, { ...r,
                signal: this.#e.signal
            })
        }
        cleanupEvents() {
            this.#e ? .abort()
        }
    }
    return t
})(class {});

function Ne(e) {
    try {
        return new URL(e)
    } catch {
        return
    }
}

function Pe() {
    if (!Se()) return window.location;
    let e = Ne(T()[`page-url`]);
    if (e && /^https?:$/.test(e.protocol)) return e;
    let t = window.location.ancestorOrigins,
        n = Ne(t ? .[t.length - 1] || document.referrer) ? .hostname;
    return n ? {
        hostname: n
    } : window.location
}

function Fe(e, t) {
    try {
        let n = new URL(e);
        for (let e in t) n.searchParams.set(e, t[e]);
        return n.toString()
    } catch {
        return e
    }
}

function Ie(e, t) {
    return Fe(e, {
        utm_source: Pe().hostname,
        utm_medium: `widget_new`,
        utm_campaign: t.replace(`tv-`, ``)
    })
}

function O(e, t) {
    return Ie('https://www.tradingview.com' + e, t)
}

function Le(e, t, n) {
    let [r, i] = e.split(`:`);
    return Fe(O(`/symbols/${r}-${i}/${n?`${n}/`:``}`, t), {
        exchange: r
    })
}
var Re = class extends CustomEvent {
    constructor(e) {
        super(`tv-link-open`, {
            bubbles: !0,
            composed: !0,
            cancelable: !0,
            detail: e
        })
    }
};
const ze = `link-open-request`;
var Be = class extends CustomEvent {
    constructor(e) {
        super(ze, {
            bubbles: !0,
            composed: !0,
            detail: { ...e,
                context: {}
            }
        })
    }
};
const Ve = `link-register`;
var He = class extends CustomEvent {
    constructor(e) {
        super(Ve, {
            bubbles: !0,
            composed: !0,
            detail: { ...e,
                context: {}
            }
        })
    }
};
const Ue = `symbol-url`;
var We = class extends D {#
    e;#
    t;#
    n;#
    r;
    constructor(e, t) {
        super(), this.#e = e, this.#t = t.gk, this.#n = t.uj, this.#e.addController(this)
    }
    hostConnected() {
        this.createEventListener(this.#e, Ve, this.#s), this.createEventListener(this.#e, ze, this.#c);
        let e = T();
        (this.#e.getAttribute(Ue) || e[Ue]) && this.#f()
    }
    hostDisconnected() {
        this.cleanupEvents()
    }#
    i(e, t) {
        if (e === `symbol`) {
            let e = this.#o(t, `symbol`);
            if (e) return Le(e, this.#t, this.#n ? .(this.#e))
        }
        return O(e.startsWith(`/`) ? e : `/`, this.#t)
    }#
    a(e, t) {
        let n = this.#e.getAttribute(Ue) || T()[Ue];
        if (n && e === `symbol` && this.#r) {
            let e = this.#o(t, `symbol`);
            if (e) {
                let t = this.#r(e, n);
                if (t) return t
            }
        }
        return this.#i(e, t)
    }#
    o(e, t) {
        let n = e[t];
        if (n && typeof n.value == `string`) return n.value
    }#
    s = e => {
        if (!(e instanceof He)) return;
        let t = e.detail,
            n = this.#i(t.Tb, t.context);
        t.ck(n), e.stopPropagation()
    };#
    c = e => {
        if (!(e instanceof Be)) return;
        e.stopPropagation();
        let t = e.detail,
            n = this.#a(t.Tb, t.context);
        this.#l(n, t.context, t.Tb)
    };#
    l(e, t, n) {
        let r = {
                symbol: this.#o(t, `symbol`),
                interval: this.#o(t, `interval`),
                widget: this.#t
            },
            i = new Re({
                context: r,
                href: e
            });
        if (this.#e.dispatchEvent(i), !i.defaultPrevented) {
            if (n === `symbol` && this.#u(r.symbol)) return;
            this.#d(e)
        }
    }#
    u(e) {
        let t = this.#e.getAttribute(`linking-source`);
        if (!t || !e) return !1;
        let n = document.querySelectorAll(`[linking-target="${CSS.escape(t)}"]`);
        if (n.length === 0) return !1;
        for (let t of n) t.setAttribute(`symbol`, e);
        return !0
    }#
    d(e) {
        window.open(e, `_blank`, `noopener,noreferrer`)
    }#
    f() {
        import (`./chunks/OD0XmgWBFp.js`).then(e => {
            this.#r = e.buildLargeChartLink
        }).catch(() => {})
    }
};

function Ge(e, t) {
    return function(n) {
        return class extends n {#
            e;
            constructor(...n) {
                super(...n), this.#e = new We(this, {
                    gk: e,
                    uj: t
                }), this.addController(this.#e)
            }
        }
    }
}
var Ke = class {
    constructor(e, {
        target: t,
        config: n,
        callback: r,
        skipInitial: i
    }) {
        this.t = new Set, this.o = !1, this.i = !1, this.h = e, t !== null && this.t.add(t ? ? e), this.l = n, this.o = i ? ? this.o, this.callback = r, window.MutationObserver ? (this.u = new MutationObserver(e => {
            this.handleChanges(e), this.h.requestUpdate()
        }), e.addController(this)) : console.warn(`WDG-056`)
    }
    handleChanges(e) {
        this.value = this.callback ? .(e, this.u)
    }
    hostConnected() {
        for (let e of this.t) this.observe(e)
    }
    hostDisconnected() {
        this.disconnect()
    }
    async hostUpdated() {
        let e = this.u.takeRecords();
        (e.length || !this.o && this.i) && this.handleChanges(e), this.i = !1
    }
    observe(e) {
        this.t.add(e), this.u.observe(e, this.l), this.i = !0, this.h.requestUpdate()
    }
    disconnect() {
        this.u.disconnect()
    }
};

function qe(e) {
    let t = globalThis.getComputedStyle(e);
    return [t.colorScheme === `dark` ? `dark` : `light`, t.direction === `rtl` ? `rtl` : `ltr`]
}
var Je = class {#
        e;#
        t;#
        n;#
        r = null;#
        i = `light`;#
        a = `ltr`;#
        o;
        constructor(e, t, n = 300) {
            this.#e = e, this.#t = t, this.#o = n, this.#n = globalThis.matchMedia(`(prefers-color-scheme: dark)`)
        }
        start() {
            [this.#i, this.#a] = qe(this.#e), this.#t(this.#i, this.#a), this.#e.updateComplete.then(this.#u), this.#n.addEventListener(`change`, this.#u), document.addEventListener(`visibilitychange`, this.#l), this.#s()
        }
        stop() {
            this.#c(), this.#n.removeEventListener(`change`, this.#u), document.removeEventListener(`visibilitychange`, this.#l)
        }#
        s = () => {
            this.#r === null && (this.#r = window.setInterval(this.#u, this.#o))
        };#
        c = () => {
            this.#r !== null && (window.clearInterval(this.#r), this.#r = null)
        };#
        l = () => {
            document.hidden ? this.#c() : (this.#u(), this.#r === null && this.#s())
        };#
        u = () => {
            let [e, t] = qe(this.#e);
            (e !== this.#i || t !== this.#a) && (this.#i = e, this.#a = t, this.#t(e, t))
        }
    },
    Ye = t `:host>*{--yc:#f9f9f9;--c:#f2f2f2;--h:#ebebeb;--g:#dbdbdb;--xc:#c9c9c9;--ka:#b8b8b8;--dc:#a8a8a8;--i:#9c9c9c;--p:#8c8c8c;--zc:gray;--q:#707070;--j:#636363;--la:#575757;--u:#4a4a4a;--l:#3d3d3d;--b:#2e2e2e;--k:#1f1f1f;--e:#0f0f0f;--Ac:#000;--f:#fff;--m:#000;--d:var(--a) #fff;--ub:var(--d, #000);--vc:#e3effd;--tc:#bbd9fb;--uc:#90bff9;--t:#5b9cf6;--S:#3179f5;--r:#2962ff;--T:#1e53e5;--U:#1848cc;--wc:#142e61;--Hc:#f77c80;--gb:#f7525f;--v:#f23645;--hb:#cc2f3c;--ib:#b22833;--Fc:#ffb74d;--db:#ffa726;--lc:#ff9800;--mc:#fb8c00;--eb:#f57c00;--Dc:#42bda8;--bb:#22ab94;--Eb:#089981;--cb:#06806b;--Ec:#056656;--Ib:#ab47bc}@supports (color:light-dark(red,red)){:host>*{--ub:light-dark(#000, #fff)}}@supports not (color:light-dark(tan,tan)){:is(:host>*) *{--d:var(--a) #fff;--ub:var(--d, #000)}}`,
    Xe = t `:host>*{--rb:var(--tv-widget-accent-color, var(--r));--Bc:var(--tv-widget-focus-outline-color, var(--r));--d:var(--a) var(--t);--H:var(--tv-widget-link-color, var(--d, var(--r)));--s:var(--a) var(--f);--O:var(--tv-widget-text-color, var(--s, var(--m)));--y:var(--a) var(--g);--Rb:var(--tv-widget-text-secondary-color, var(--y, var(--e)));--Ga:var(--a) var(--p);--kb:var(--tv-widget-text-tertiary-color, var(--Ga, var(--q)));--Pa:var(--a) var(--g);--fb:var(--tv-widget-price-text-color, var(--Pa, var(--e)));--Qa:var(--a) var(--m);--Q:var(--tv-widget-background-color, var(--Qa, var(--f)));--Ra:var(--a) var(--m);--Hb:var(--tv-widget-popup-background-color, var(--Ra, var(--f)));--Sa:var(--a) var(--c);--ob:var(--tv-widget-tooltip-background-color, var(--Sa, var(--b)));--Ta:var(--a) var(--b);--pb:var(--tv-widget-tooltip-text-color, var(--Ta, var(--c)));--Ua:var(--a) var(--e);--R:var(--tv-widget-hover-background-color, var(--Ua, var(--c)));--ma:var(--a) var(--bb);--K:var(--tv-widget-positive-color, var(--ma, var(--cb)));--na:var(--a) var(--gb);--J:var(--tv-widget-negative-color, var(--na, var(--hb)));--Ic:var(--tv-widget-market-status-open-color, var(--Eb));--oa:var(--a) var(--i);--Yb:var(--tv-widget-market-status-closed-color, var(--oa, var(--j)));--pa:var(--a) var(--db);--Zb:var(--tv-widget-market-status-pre-color, var(--pa, var(--eb)));--Kc:var(--tv-widget-market-status-post-color, var(--r));--Jc:var(--tv-widget-market-status-overnight-color, var(--Ib));--vb:var(--tv-widget-data-status-delayed-color, var(--lc));--wb:var(--tv-widget-data-status-eod-color, var(--Ib));--qa:var(--a) var(--v);--Kb:var(--tv-widget-rating-gauge-negative-color, var(--qa, #991f29));--ra:var(--a) var(--ib);--Lb:var(--tv-widget-rating-gauge-negative-soft-color, var(--ra, var(--v)));--Gc:var(--tv-widget-rating-gauge-mid-color, var(--dc));--sa:var(--a) var(--T);--Nb:var(--tv-widget-rating-gauge-positive-soft-color, var(--sa, var(--S)));--ta:var(--a) var(--t);--Mb:var(--tv-widget-rating-gauge-positive-color, var(--ta, var(--U)));--ua:var(--a) var(--b);--Ob:var(--tv-widget-rating-gauge-track-color, var(--ua, var(--g)));--va:var(--a) var(--c);--Xa:var(--tv-widget-loader-color, var(--va, var(--b)));--wa:var(--a) var(--k);--F:var(--tv-widget-attribution-border-color, var(--wa, var(--h)));--xa:var(--a) var(--j);--Qb:var(--tv-widget-scrollbar-color, var(--xa, var(--i)));--ya:var(--a) var(--k);--sb:var(--tv-widget-border-color, var(--ya, var(--h)));--za:var(--a) var(--i);--Sb:var(--tv-widget-selected-border-color, var(--za, var(--b)));--Aa:var(--a) var(--p);--Cb:var(--tv-widget-legend-text-color, var(--Aa, var(--q)));--Ba:var(--a) var(--f);--V:var(--tv-widget-button-bold-color, var(--Ba, var(--e)));--Ca:var(--a) var(--c);--X:var(--tv-widget-button-bold-color-hover, var(--Ca, var(--b)));--Da:var(--a) var(--g);--W:var(--tv-widget-button-bold-color-active, var(--Da, var(--u)));--Ea:var(--a) var(--e);--Y:var(--tv-widget-button-bold-text-color, var(--Ea, var(--f)));--Fa:var(--a) var(--b);--da:var(--tv-widget-button-neutral-color, var(--Fa, var(--c)));--Ha:var(--a) var(--l);--fa:var(--tv-widget-button-neutral-color-hover, var(--Ha, var(--h)));--Ia:var(--a) var(--u);--ea:var(--tv-widget-button-neutral-color-active, var(--Ia, var(--g)));--Ja:var(--a) var(--f);--ga:var(--tv-widget-button-neutral-text-color, var(--Ja, var(--e)));--tb:var(--tv-widget-button-quiet-color, #0000);--Ka:var(--a) var(--b);--ia:var(--tv-widget-button-quiet-color-hover, var(--Ka, var(--c)));--La:var(--a) var(--l);--ha:var(--tv-widget-button-quiet-color-active, var(--La, var(--h)));--Ma:var(--a) var(--f);--ja:var(--tv-widget-button-quiet-text-color, var(--Ma, var(--e)));--Na:var(--a) var(--l);--ba:var(--tv-widget-button-disabled-color, var(--Na, var(--h)));--Oa:var(--a) var(--la);--ca:var(--tv-widget-button-disabled-text-color, var(--Oa, var(--ka)))}@supports (color:light-dark(red,red)){:host>*{--H:var(--tv-widget-link-color, light-dark(var(--r), var(--t)));--O:var(--tv-widget-text-color, light-dark(var(--m), var(--f)));--Rb:var(--tv-widget-text-secondary-color, light-dark(var(--e), var(--g)));--kb:var(--tv-widget-text-tertiary-color, light-dark(var(--q), var(--p)));--fb:var(--tv-widget-price-text-color, light-dark(var(--e), var(--g)));--Q:var(--tv-widget-background-color, light-dark(var(--f), var(--m)));--Hb:var(--tv-widget-popup-background-color, light-dark(var(--f), var(--m)));--ob:var(--tv-widget-tooltip-background-color, light-dark(var(--b), var(--c)));--pb:var(--tv-widget-tooltip-text-color, light-dark(var(--c), var(--b)));--R:var(--tv-widget-hover-background-color, light-dark(var(--c), var(--e)));--K:var(--tv-widget-positive-color, light-dark(var(--cb), var(--bb)));--J:var(--tv-widget-negative-color, light-dark(var(--hb), var(--gb)));--Yb:var(--tv-widget-market-status-closed-color, light-dark(var(--j), var(--i)));--Zb:var(--tv-widget-market-status-pre-color, light-dark(var(--eb), var(--db)));--Kb:var(--tv-widget-rating-gauge-negative-color, light-dark(#991f29, var(--v)));--Lb:var(--tv-widget-rating-gauge-negative-soft-color, light-dark(var(--v), var(--ib)));--Nb:var(--tv-widget-rating-gauge-positive-soft-color, light-dark(var(--S), var(--T)));--Mb:var(--tv-widget-rating-gauge-positive-color, light-dark(var(--U), var(--t)));--Ob:var(--tv-widget-rating-gauge-track-color, light-dark(var(--g), var(--b)));--Xa:var(--tv-widget-loader-color, light-dark(var(--b), var(--c)));--F:var(--tv-widget-attribution-border-color, light-dark(var(--h), var(--k)));--Qb:var(--tv-widget-scrollbar-color, light-dark(var(--i), var(--j)));--sb:var(--tv-widget-border-color, light-dark(var(--h), var(--k)));--Sb:var(--tv-widget-selected-border-color, light-dark(var(--b), var(--i)));--Cb:var(--tv-widget-legend-text-color, light-dark(var(--q), var(--p)));--V:var(--tv-widget-button-bold-color, light-dark(var(--e), var(--f)));--X:var(--tv-widget-button-bold-color-hover, light-dark(var(--b), var(--c)));--W:var(--tv-widget-button-bold-color-active, light-dark(var(--u), var(--g)));--Y:var(--tv-widget-button-bold-text-color, light-dark(var(--f), var(--e)));--da:var(--tv-widget-button-neutral-color, light-dark(var(--c), var(--b)));--fa:var(--tv-widget-button-neutral-color-hover, light-dark(var(--h), var(--l)));--ea:var(--tv-widget-button-neutral-color-active, light-dark(var(--g), var(--u)));--ga:var(--tv-widget-button-neutral-text-color, light-dark(var(--e), var(--f)));--ia:var(--tv-widget-button-quiet-color-hover, light-dark(var(--c), var(--b)));--ha:var(--tv-widget-button-quiet-color-active, light-dark(var(--h), var(--l)));--ja:var(--tv-widget-button-quiet-text-color, light-dark(var(--e), var(--f)));--ba:var(--tv-widget-button-disabled-color, light-dark(var(--h), var(--l)));--ca:var(--tv-widget-button-disabled-text-color, light-dark(var(--ka), var(--la)))}}@supports not (color:light-dark(tan,tan)){:is(:host>*) *{--d:var(--a) var(--t);--H:var(--tv-widget-link-color, var(--d, var(--r)));--s:var(--a) var(--f);--O:var(--tv-widget-text-color, var(--s, var(--m)));--y:var(--a) var(--g);--Rb:var(--tv-widget-text-secondary-color, var(--y, var(--e)));--Ga:var(--a) var(--p);--kb:var(--tv-widget-text-tertiary-color, var(--Ga, var(--q)));--Pa:var(--a) var(--g);--fb:var(--tv-widget-price-text-color, var(--Pa, var(--e)));--Qa:var(--a) var(--m);--Q:var(--tv-widget-background-color, var(--Qa, var(--f)));--Ra:var(--a) var(--m);--Hb:var(--tv-widget-popup-background-color, var(--Ra, var(--f)));--Sa:var(--a) var(--c);--ob:var(--tv-widget-tooltip-background-color, var(--Sa, var(--b)));--Ta:var(--a) var(--b);--pb:var(--tv-widget-tooltip-text-color, var(--Ta, var(--c)));--Ua:var(--a) var(--e);--R:var(--tv-widget-hover-background-color, var(--Ua, var(--c)));--ma:var(--a) var(--bb);--K:var(--tv-widget-positive-color, var(--ma, var(--cb)));--na:var(--a) var(--gb);--J:var(--tv-widget-negative-color, var(--na, var(--hb)));--oa:var(--a) var(--i);--Yb:var(--tv-widget-market-status-closed-color, var(--oa, var(--j)));--pa:var(--a) var(--db);--Zb:var(--tv-widget-market-status-pre-color, var(--pa, var(--eb)));--qa:var(--a) var(--v);--Kb:var(--tv-widget-rating-gauge-negative-color, var(--qa, #991f29));--ra:var(--a) var(--ib);--Lb:var(--tv-widget-rating-gauge-negative-soft-color, var(--ra, var(--v)));--sa:var(--a) var(--T);--Nb:var(--tv-widget-rating-gauge-positive-soft-color, var(--sa, var(--S)));--ta:var(--a) var(--t);--Mb:var(--tv-widget-rating-gauge-positive-color, var(--ta, var(--U)));--ua:var(--a) var(--b);--Ob:var(--tv-widget-rating-gauge-track-color, var(--ua, var(--g)));--va:var(--a) var(--c);--Xa:var(--tv-widget-loader-color, var(--va, var(--b)));--wa:var(--a) var(--k);--F:var(--tv-widget-attribution-border-color, var(--wa, var(--h)));--xa:var(--a) var(--j);--Qb:var(--tv-widget-scrollbar-color, var(--xa, var(--i)));--ya:var(--a) var(--k);--sb:var(--tv-widget-border-color, var(--ya, var(--h)));--za:var(--a) var(--i);--Sb:var(--tv-widget-selected-border-color, var(--za, var(--b)));--Aa:var(--a) var(--p);--Cb:var(--tv-widget-legend-text-color, var(--Aa, var(--q)));--Ba:var(--a) var(--f);--V:var(--tv-widget-button-bold-color, var(--Ba, var(--e)));--Ca:var(--a) var(--c);--X:var(--tv-widget-button-bold-color-hover, var(--Ca, var(--b)));--Da:var(--a) var(--g);--W:var(--tv-widget-button-bold-color-active, var(--Da, var(--u)));--Ea:var(--a) var(--e);--Y:var(--tv-widget-button-bold-text-color, var(--Ea, var(--f)));--Fa:var(--a) var(--b);--da:var(--tv-widget-button-neutral-color, var(--Fa, var(--c)));--Ha:var(--a) var(--l);--fa:var(--tv-widget-button-neutral-color-hover, var(--Ha, var(--h)));--Ia:var(--a) var(--u);--ea:var(--tv-widget-button-neutral-color-active, var(--Ia, var(--g)));--Ja:var(--a) var(--f);--ga:var(--tv-widget-button-neutral-text-color, var(--Ja, var(--e)));--Ka:var(--a) var(--b);--ia:var(--tv-widget-button-quiet-color-hover, var(--Ka, var(--c)));--La:var(--a) var(--l);--ha:var(--tv-widget-button-quiet-color-active, var(--La, var(--h)));--Ma:var(--a) var(--f);--ja:var(--tv-widget-button-quiet-text-color, var(--Ma, var(--e)));--Na:var(--a) var(--l);--ba:var(--tv-widget-button-disabled-color, var(--Na, var(--h)));--Oa:var(--a) var(--la);--ca:var(--tv-widget-button-disabled-text-color, var(--Oa, var(--ka)))}}`,
    Ze = t `:host{display:block;box-sizing:border-box;block-size:100%;inline-size:100%;min-inline-size:0;min-block-size:0;align-self:stretch;justify-self:stretch}`,
    Qe = t `:host>*{font-family:var(
		--tv-widget-font-family,-apple-system,BlinkMacSystemFont,"Trebuchet MS",Roboto,Ubuntu,sans-serif
	);-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}:host([theme=light]){--a:initial;color-scheme:light}:host([theme=dark]){--a:;color-scheme:dark}:host([transparent]){--tv-widget-background-color:#0000}`;
const $e = [`light`, `dark`],
    et = [`theme`, `transparent`],
    tt = {
        theme: {
            type: `string-option`,
            options: $e,
            default: `light`
        },
        transparent: {
            type: `boolean`,
            default: !1
        }
    };
var nt = class {#
    e;#
    t = {
        theme: tt.theme.default,
        transparent: tt.transparent.default
    };#
    n = `ltr`;#
    r;#
    i = {};#
    a = new Map;#
    o = new Map;#
    s = new Set;#
    c = new Map;#
    l = null;#
    u = 300;#
    d;
    constructor(e, t) {
        this.#e = e, this.#d = t || !1, e.addEventListener(m, this.#f), e.addEventListener(f, this.#T), this.#r = new Je(this.#e, (e, t) => {
            this.#i.theme !== e && (this.#i.theme = e, this.#g(`theme`), this.#y(e)), t !== this.#n && (this.#n = t, this.#m())
        }), new Ke(e, {
            config: {
                attributes: !0,
                attributeFilter: [`theme`, `transparent`]
            },
            callback: e => {
                for (let t of e)
                    if (t.type === `attributes`) {
                        let e = t.attributeName;
                        e && et.includes(e) && this.#g(e)
                    }
            }
        })
    }
    hostConnected() {
        document.addEventListener(`visibilitychange`, this.#w), this.#r.start(), this.#_(), this.#v()
    }
    hostDisconnected() {
        this.#r.stop(), document.removeEventListener(`visibilitychange`, this.#w), this.#C(), this.#o.clear(), this.#s.clear(), this.#c.clear(), this.#a.clear()
    }#
    f = e => {
        let {
            callback: t,
            id: n,
            registerRemoveSignal: r
        } = e.detail;
        this.#a.set(n, t), t(this.#p()), r(() => {
            this.#a.delete(n)
        }), e.stopImmediatePropagation()
    };#
    p() {
        return { ...this.#t,
            dir: this.#n
        }
    }#
    m() {
        let e = this.#p();
        for (let t of this.#a.values()) t(e)
    }#
    h(e) {
        let t = this.#e.getAttribute(e),
            n = tt[e];
        if (!n) throw Error(`Internal Error - s7we: ${e}`);
        let r = this.#i[e] ? ? n.default;
        if (t === null) return r;
        let i = t.toLowerCase();
        if (n.type === `boolean`) return i.length === 0 || i.toLowerCase() !== `false`;
        if (n.type === `string-option`) return n.options.includes(i) ? i : r;
        throw Error(`Internal Error - p8ew: ${n.type}`)
    }#
    g(e, t) {
        let n = this.#t[e],
            r = this.#h(e);
        (n !== r || t) && (this.#t[e] = r, this.#m())
    }#
    _() {
        this.#g(`theme`, !0), this.#g(`transparent`, !0)
    }#
    v() {
        let e = Qe.styleSheet,
            t = Ze.styleSheet,
            n = Ye.styleSheet,
            r = Xe.styleSheet;
        e && c(this.#e) && (this.#e.addStyles(e), this.#e.addStyles(n), this.#e.addStyles(r), !this.#d && t && this.#e.addStyles(t))
    }#
    y(e) {
        this.#e.style.setProperty(`--a`, e === `light` ? `initial` : ` `)
    }#
    b(e, t) {
        let n = e.getPropertyValue(t);
        return n === `` ? void 0 : n
    }#
    x(e) {
        let t = new Map,
            n = window.getComputedStyle(this.#e);
        for (let r of e) t.set(r, this.#b(n, r));
        return t
    }#
    S = () => {
        this.#l ? ? = window.setInterval(this.#E, this.#u)
    };#
    C = () => {
        this.#l != null && (window.clearInterval(this.#l), this.#l = null)
    };#
    w = () => {
        document.hidden ? this.#C() : (this.#E(), this.#s.size > 0 && this.#S())
    };#
    T = e => {
        let {
            id: t,
            props: n,
            callback: r,
            registerRemoveSignal: i
        } = e.detail;
        this.#o.set(t, {
            props: n,
            callback: r
        });
        for (let e of n) this.#s.add(e);
        this.#c.size === 0 && this.#s.size > 0 && (this.#c = this.#x(this.#s)), r(this.#x(n), [...n]), i(() => {
            this.#o.delete(t);
            let e = new Set;
            for (let {
                    props: t
                } of this.#o.values())
                for (let n of t) e.add(n);
            this.#s = e, this.#s.size === 0 && (this.#c.clear(), this.#C())
        }), e.stopImmediatePropagation(), this.#s.size > 0 && this.#l == null && !document.hidden && this.#S()
    };#
    E = () => {
        if (this.#s.size === 0) return;
        let e = this.#x(this.#s),
            t = [];
        for (let n of this.#s) this.#c.get(n) !== e.get(n) && t.push(n);
        if (t.length === 0) return;
        let n = new Set(t);
        for (let {
                props: t,
                callback: r
            } of this.#o.values()) {
            let i = t.filter(e => n.has(e));
            if (i.length === 0) continue;
            let a = new Map;
            for (let n of t) a.set(n, e.get(n));
            r(a, i)
        }
        this.#c = e
    }
};

function rt(e) {
    return function(t) {
        return class extends t {#
            e;
            constructor(...t) {
                super(...t), this.#e = new nt(this, e), this.addController(this.#e)
            }
        }
    }
}
const k = [];
for (let e = 0; e < 256; ++e) k.push((e + 256).toString(16).slice(1));

function it(e, t = 0) {
    return (k[e[t + 0]] + k[e[t + 1]] + k[e[t + 2]] + k[e[t + 3]] + `-` + k[e[t + 4]] + k[e[t + 5]] + `-` + k[e[t + 6]] + k[e[t + 7]] + `-` + k[e[t + 8]] + k[e[t + 9]] + `-` + k[e[t + 10]] + k[e[t + 11]] + k[e[t + 12]] + k[e[t + 13]] + k[e[t + 14]] + k[e[t + 15]]).toLowerCase()
}
const at = new Uint8Array(16);

function ot() {
    return crypto.getRandomValues(at)
}

function st(e, t, n) {
    return !t && !e && crypto.randomUUID ? crypto.randomUUID() : ct(e, t, n)
}

function ct(e, t, n) {
    e || = {};
    let r = e.random ? ? e.rng ? .() ? ? ot();
    if (r.length < 16) throw Error(`WDG-040`);
    if (r[6] = r[6] & 15 | 64, r[8] = r[8] & 63 | 128, t) {
        if (n || = 0, n < 0 || n + 16 > t.length) throw RangeError(`UUID byte range ${n}:${n+15} is out of buffer bounds`);
        for (let e = 0; e < 16; ++e) t[n + e] = r[e];
        return t
    }
    return it(r)
}
const lt = {
        e: `ue`,
        aid: `tradingview`,
        p: `web`,
        tv: `1.0.0-lite`
    },
    ut = `snowplowanalytics.snowplow`,
    A = (e, t, n = `1-0-0`) => `iglu:com.${e}/${t}/jsonschema/${n}`;

function dt() {
    let e = st();
    return {
        schema: A(ut, `contexts`),
        data: [{
            schema: A(ut, `web_page`),
            data: {
                id: e
            }
        }]
    }
}

function ft(e, t) {
    let n = Pe();
    return {
        schema: A(ut, `unstruct_event`),
        data: {
            schema: A(`tradingview`, e),
            data: {
                host: n.hostname,
                path: n.pathname,
                ...t
            }
        }
    }
}

function pt() {
    let e = window.location.href;
    return /^https:\/\/(beta|beta0)\.tradingview\.com/.test(e) || /^https:\/\/([\w-]+)\.xstaging(-widget)?\.tv/.test(e) || e.includes(`localhost`) ? `https://snowplow-collector-sandbox.xstaging.tv` : `https://snowplow-pixel.tradingview.com`
}

function mt(e, t = {}) {
    let n = window.location.href,
        r = Date.now().toString(),
        i = Date.now().toString(),
        a = btoa(JSON.stringify(dt())),
        o = btoa(JSON.stringify(e)),
        s = st(),
        {
            scrollWidth: c,
            scrollHeight: l
        } = document.documentElement;
    return { ...lt,
        dtm: r,
        stm: i,
        ue_px: o,
        cx: a,
        url: n,
        eid: s,
        tna: `tv_cf`,
        lang: navigator.language,
        cs: `UTF-8`,
        res: `${window.screen.width}x${window.screen.height}`,
        vp: `${window.innerWidth}x${window.innerHeight}`,
        cd: screen.colorDepth.toString(),
        ds: `${c}x${l}`,
        ...t
    }
}

function ht(e) {
    return {
        schema: A(ut, `payload_data`, `1-0-4`),
        data: e
    }
}

function gt(e, t) {
    let n = pt();
    n && fetch(new window.URL(`com.tradingview/track`, n), {
        method: `POST`,
        body: JSON.stringify(ht([mt(e, t)])),
        headers: {
            "Content-Type": `application/json`,
            "SP-Anonymous": `*`
        },
        credentials: `omit`
    }).catch(() => {})
}

function _t(e, t = {}) {
    ee() || Math.random() > .1 || gt(ft(`widgets_without_websocket`, {
        widget_id: e,
        event_name: `page_view`
    }), t)
}

function vt(e, t, n) {
    ee() || t.length === 0 || Math.random() > .005 || gt(ft(`widget_load_meta_info`, {
        widget_id: e,
        event_name: `widget_load_meta_info`,
        symbols: JSON.stringify(t),
        customer: n
    }))
}

function yt(e, t) {
    return t.reduceRight((e, t) => t(e), e)
}

function bt() {
    let e, t;
    return {
        promise: new Promise((n, r) => {
            e = n, t = r
        }),
        resolve: e,
        reject: t
    }
}
const xt = () => w(`loading-controller`);
var St = class extends D {#
    e;#
    t = new Map;#
    n = new Map;#
    r = new Set;#
    i = new Set;#
    a;#
    o = xt();#
    s = `started`;#
    c;#
    l;#
    u;#
    d;#
    f;#
    p = () => {};#
    m = () => {};#
    h = Promise.resolve();#
    g;#
    _ = null;
    constructor(e, t, n, r = !1, i = `normal`, a = !1, o, s) {
        super(), this.#e = e, this.#l = t, this.#a = r, this.#u = n, this.#d = o, this.#f = s, this.#g = a, this.#v(!0), this.#c = i, this.#e.addController(this)
    }
    hostConnected() {
        this.createEventListener(this.#e, oe, this.#y)
    }
    hostDisconnected() {
        this.#s = `cancelled`, this.#m(), this.cleanupEvents(), this.#t = new Map, this.#i.clear(), this.#_ ? .(this.#o, this.#s, this.#c)
    }
    getStatus() {
        let e = this.#i.size,
            t = this.#t.size,
            n = this.#n.size;
        return {
            total: e,
            completed: e - t - n,
            active: t,
            allDone: [...this.#t.values()].filter(e => e.priority === `normal`).length === 0,
            currentErrors: this.#r.size,
            donePromise: this.#h,
            handledActive: n
        }
    }#
    v(e) {
        let {
            promise: t,
            resolve: n,
            reject: r
        } = bt();
        this.#h = t, this.#p = n, this.#m = r, e && this.#u && this.#h.then(() => this.#u ? .(this.#e, this.getStatus())).catch(e => {
            e !== void 0 && console.warn(`uncaught error (resetDonePromise):`, e)
        })
    }#
    y = e => {
        if (e instanceof ae) {
            if (e.detail.requestId === this.#o || e.detail.status === `completed` && !this.#t.has(e.detail.requestId) && !this.#n.has(e.detail.requestId)) return;
            e.stopPropagation(), e.detail.registerUpdateSignal((e, t, n) => {
                this.#b({
                    requestId: e,
                    status: t,
                    priority: n || `normal`
                })
            }), this.#b(e.detail)
        }
    };#
    b(e) {
        let {
            status: t,
            requestId: n,
            priority: r,
            handled: i
        } = e;
        t === `started` ? (i ? this.#n.set(n, {
            status: t,
            requestId: n,
            priority: r
        }) : this.#t.set(n, {
            status: t,
            requestId: n,
            priority: r
        }), this.#i.add(n)) : (this.#t.delete(n), this.#n.delete(n)), this.#x(n, t === `error`), this.#S()
    }#
    x(e, t) {
        if (!t) {
            this.#r.delete(e) && this.#d ? .(this.#e, this.#r.size > 0);
            return
        }
        let n = this.#r.has(e);
        this.#r.add(e), n || this.#d ? .(this.#e, this.#r.size > 0)
    }#
    S() {
        let e = this.getStatus(),
            t = e.allDone && this.#s === `completed`;
        this.#s === void 0 && (this.#s = `started`), this.#s === `started` && e.allDone && (this.#s = `completed`, this.#p()), !e.allDone && this.#s === `completed` && (this.#s = `started`, this.#v(!this.#g)), this.#C(t), this.#w()
    }#
    C(e) {
        if (!this.#a || !this.#s) return;
        let t = this.#f ? .(this.#e) ? ? !1,
            n = new ae({
                requestId: this.#o,
                status: this.#s,
                priority: this.#c,
                registerUpdateSignal: e => {
                    this.#_ = e
                },
                ignoreWarning: e,
                handled: t
            });
        C(this.#e, n, this.#o)
    }#
    w() {
        this.#e.requestUpdate(this.#l, {})
    }
};
const j = `loading-error`;
var Ct = class extends CustomEvent {
    constructor(e) {
        super(j, {
            bubbles: !0,
            composed: !0,
            detail: e
        })
    }
};

function wt(e) {
    return e.startsWith(`empty-data: `)
}

function Tt(e) {
    return wt(e.reason)
}

function Et(e) {
    return e.reason.slice(12)
}

function Dt(e) {
    return e ? wt(e) || e === `invalid symbol` || e === `no_such_symbol` ? `no-data` : e.includes(`unsupported resolution:`) ? `unsupported-interval` : `error` : `error`
}
var Ot = class extends CustomEvent {
        constructor() {
            super(`tv-widget-ready`, {
                bubbles: !0,
                composed: !0
            })
        }
    },
    kt = class extends CustomEvent {
        constructor(e) {
            super(`tv-widget-error`, {
                bubbles: !0,
                composed: !0,
                detail: e
            })
        }
    };

function At(e, t) {
    if (Array.isArray(e))
        for (let n of e) typeof n == `string` && n && t.add(n)
}

function jt(e) {
    let t = e;
    if (t.Hj) return t.Hj();
    let n = new Set;
    if (At(t.symbols, n), Array.isArray(t.symbolSectors))
        for (let e of t.symbolSectors) At(e ? .symbols, n);
    return n.size === 0 && typeof t.symbol == `string` && n.add(t.symbol), [...n]
}

function Mt(e) {
    return {
        addController: t => e.addController(t),
        removeController: t => e.removeController(t),
        requestUpdate: () => {},
        get updateComplete() {
            return e.updateComplete
        },
        addEventListener: e.addEventListener.bind(e),
        removeEventListener: e.removeEventListener.bind(e),
        dispatchEvent: e.dispatchEvent.bind(e)
    }
}
var Nt = class extends D {#
    e;#
    t;#
    n = new Map;#
    r = new Set;#
    i = !1;#
    a;
    constructor(e, t) {
        super(), this.#e = e, this.#t = t, this.#o(), e.addController(this)
    }
    hostConnected() {
        this.#a || this.#o(), this.createEventListener(this.#e, j, this.#s)
    }
    hostDisconnected() {
        this.cleanupEvents(), this.#a && = (this.#e.removeController(this.#a), void 0), this.#n.clear(), this.#r.clear()
    }#
    o() {
        this.#a = new St(Mt(this.#e), `widgetLifecycle`, () => void this.#l(), !1, `normal`, !1)
    }#
    s = e => {
        if (!(e instanceof Ct)) return;
        let {
            consumerId: t,
            reason: n,
            dataType: r,
            priority: i,
            handled: a,
            displayed: o,
            partial: s,
            context: c,
            registerRemoveSignal: l
        } = e.detail;
        if (i === `optional` || a && !o || s && !this.#c(c, l)) return;
        let u = Dt(n),
            d = this.#n.get(u);
        d || (d = new Set, this.#n.set(u, d));
        let f = d.size === 0;
        d.add(t), l(() => {
            d.delete(t), d.size === 0 && this.#n.delete(u)
        }), f && this.#e.dispatchEvent(new kt({
            type: u,
            reason: n,
            dataType: r
        }))
    };#
    c(e, t) {
        let n = e.symbol ? .value;
        if (typeof n != `string`) return !1;
        this.#r.add(n), t(() => {
            this.#r.delete(n)
        });
        let r = this.#e.symbols;
        return !Array.isArray(r) || r.length === 0 ? !1 : r.every(e => typeof e == `string` && this.#r.has(e))
    }
    async# l() {
        if (!(this.#i || this.#n.size > 0)) {
            if (this.#i = !0, await this.#e.updateComplete, this.#n.size > 0 || !this.#e.isConnected) {
                this.#i = !1;
                return
            }
            if (this.#e.dispatchEvent(new Ot), this.#t) try {
                vt(this.#t, jt(this.#e), T().token ? ? null)
            } catch {}
        }
    }
};

function Pt(e) {
    return function(t) {
        return class extends t {
            constructor(...t) {
                super(...t), new Nt(this, e)
            }
        }
    }
}
const Ft = Symbol(`widget`);

function It() {
    return function(e) {
        return class extends e {
            constructor(...e) {
                super(...e), Object.defineProperty(this, Ft, {
                    value: !0,
                    enumerable: !1,
                    writable: !1,
                    configurable: !1
                })
            }
        }
    }
}
const Lt = e => e ? ? v,
    {
        I: Rt
    } = n,
    zt = e => e,
    Bt = e => e === null || typeof e != `object` && typeof e != `function`,
    Vt = e => e.strings === void 0,
    Ht = () => document.createComment(``),
    M = (e, t, n) => {

        let r = e._$AA.parentNode,
            i = t === void 0 ? e._$AB : t._$AA;
        if (n === void 0) {
            let t = r.insertBefore(Ht(), i),
                a = r.insertBefore(Ht(), i);
            n = new Rt(t, a, e, e.options)
        } else {
            let t = n._$AB.nextSibling,
                a = n._$AM,
                o = a !== e;
            if (o) {
                let t;
                n._$AQ ? .(e), n._$AM = e, n._$AP !== void 0 && (t = e._$AU) !== a._$AU && n._$AP(t)
            }
            if (t !== i || o) {
                let e = n._$AA;
                for (; e !== t;) {
                    let t = zt(e).nextSibling;
                    zt(r).insertBefore(e, i), e = t
                }
            }
        }
        return n
    },
    N = (e, t, n = e) => (e._$AI(t, n), e),
    Ut = {},
    Wt = (e, t = Ut) => e._$AH = t,
    Gt = e => e._$AH,
    Kt = e => {
        e._$AR(), e._$AA.remove()
    },
    P = (e, t) => {

        let n = e._$AN;
        if (n === void 0) return !1;
        for (let e of n) e._$AO ? .(t, !1), P(e, t);
        return !0
    },
    qt = e => {
        let t, n;
        do {
            if ((t = e._$AM) === void 0) break;
            n = t._$AN, n.delete(e), e = t
        } while (n ? .size === 0)
    },
    Jt = e => {
        for (let t; t = e._$AM; e = t) {
            let n = t._$AN;
            if (n === void 0) t._$AN = n = new Set;
            else if (n.has(e)) break;
            n.add(e), Zt(t)
        }
    };

function Yt(e) {
    this._$AN === void 0 ? this._$AM = e : (qt(this), this._$AM = e, Jt(this))
}

function Xt(e, t = !1, n = 0) {
    let r = this._$AH,
        i = this._$AN;
    if (i !== void 0 && i.size !== 0)
        if (t)
            if (Array.isArray(r))
                for (let e = n; e < r.length; e++) P(r[e], !1), qt(r[e]);
            else r != null && (P(r, !1), qt(r));
    else P(this, e)
}
const Zt = e => {
    e.type == s.CHILD && (e._$AP ? ? = Xt, e._$AQ ? ? = Yt)
};
var Qt = class extends o {
    constructor() {
        super(...arguments), this._$AN = void 0
    }
    _$AT(e, t, n) {
        super._$AT(e, t, n), Jt(this), this.isConnected = e._$AU
    }
    _$AO(e, t = !0) {
        e !== this.isConnected && (this.isConnected = e, e ? this.reconnected ? .() : this.disconnected ? .()), t && (P(this, e), qt(this))
    }
    setValue(e) {
        if (Vt(this._$Ct)) this._$Ct._$AI(e, this);
        else {
            let t = [...this._$Ct._$AH];
            t[this._$Ci] = e, this._$Ct._$AI(t, this, 0)
        }
    }
    disconnected() {}
    reconnected() {}
};
const $t = () => new en;
var en = class {};
const tn = new WeakMap,
    nn = g(class extends Qt {
        render(e) {
            return v
        }
        update(e, [t]) {
            let n = t !== this.G;
            return n && this.rt(void 0), (n || this.lt !== this.ct) && (this.G = t, this.ht = e.options ? .host, this.rt(this.ct = e.element)), v
        }
        rt(e) {
            if (this.G !== void 0)
                if (this.isConnected || (e = void 0), typeof this.G == `function`) {
                    let t = this.ht ? ? globalThis,
                        n = tn.get(t);
                    n === void 0 && (n = new WeakMap, tn.set(t, n)), n.get(this.G) !== void 0 && this.G.call(this.ht, void 0), n.set(this.G, e), e !== void 0 && this.G.call(this.ht, e)
                } else this.G.value = e
        }
        get lt() {
            return typeof this.G == `function` ? tn.get(this.ht ? ? globalThis) ? .get(this.G) : this.G ? .value
        }
        disconnected() {
            this.lt === this.ct && this.rt(void 0)
        }
        reconnected() {
            this.rt(this.ct)
        }
    }),
    rn = new WeakMap;

function an(e, t) {
    let n = new Event(`tv-popover-attach`, {
        bubbles: !0,
        composed: !0
    });
    return rn.set(n, t), e.dispatchEvent(n), rn.delete(n), t.isConnected
}

function on(e, t = e.currentTarget) {
    let n = rn.get(e);
    n && (rn.delete(e), e.stopPropagation(), t.append(n))
}
const sn = 'ltr',
    cn = /\{(linkStart|linkEnd|trademarkStart|trademarkEnd)\}/g;

function ln(e, t = ``) {
    let n = [],
        r = `text`,
        i = 0,
        a = e => {
            if (!e) return;
            let i = n.at(-1),
                a = r === `trademark` && i ? .kind === `link` ? ` ${e}` : e;
            n.push({
                kind: r,
                text: a.replaceAll(`{symbolName}`, () => t)
            })
        };
    for (let t of e.matchAll(cn)) a(e.slice(i, t.index)), r = t[1] === `linkStart` ? `link` : t[1] === `trademarkStart` ? `trademark` : `text`, i = t.index + t[0].length;
    return a(e.slice(i)), n
}

function un(e, t, n, r) {
    return _ `<span dir=${sn} >${ln(e,r).map(e=>e.kind===`link`?dn(e.text,t,n):e.text)}</span >`
}

function dn(e, t, n, r) {
    return fn(e, O(t, n), r)
}

function fn(e, t, n) {
    return _ `<a href=${t} rel="noopener nofollow" target="_blank" tabindex=${n?-1:0} ?aria-hidden=${n} >${e}</a >`
}
var pn = class {#
        e;#
        t = null;
        constructor(e) {
            this.#e = e, e.addController(this)
        }
        hostConnected() {
            this.#t = E.fk(() => {
                this.#e.requestUpdate()
            })
        }
        hostDisconnected() {
            this.#t ? .(), this.#t = null
        }
    },
    mn = t `:host{display:flex;flex-direction:column;align-items:center;gap:4px}:host([auto-height]){block-size:100%}.border{flex-grow:1;padding:var(--P);border:1px solid var(--F);inline-size:calc(100% - var(--P)*2 - 2px);border-radius:4px;background-color:var(--Q);position:relative;overflow:hidden;--P:var(--bc, 8px)}:host([borderless]) .border{--P:0px;--F:#0000}:host([auto-height]) .border{overflow-y:hidden;overflow-block:hidden}:host([auto-shrink]){max-block-size:100%}:host([auto-shrink]) .border{display:flex;flex-direction:column}.bottom-link{font-feature-settings:"tnum" on,"lnum" on;font-size:12px;font-weight:400;line-height:16px;--d:var(--a) var(--p);color:var(--d,var(--q));flex-grow:0;flex-shrink:0;text-align:center;transition:opacity .2s}@supports (color:light-dark(red,red)){.bottom-link{color:light-dark(var(--q),var(--p))}}.bottom-link a{color:var(--H);-webkit-text-decoration:none;text-decoration:none}`;
const hn = dn('Track all markets on TradingView', `/`, ``);
let F = class extends l {
    static# e = this.styles = mn;
    constructor() {
        super(), this.noLink = Se(), this.padding = 8, this.requestedWhiteLabel = !1, this.renderedLink = hn, this.linkOpacity = +!!window.is_test, this.lj = $t(), this.#t = e => {
            this.renderedLink = e || hn, this.linkOpacity = 1
        }, new pn(this)
    }#
    t;#
    n;
    connectedCallback() {
        if (super.connectedCallback(), this.link) {
            let e = this.getRootNode().host;
            this.#n = this.link(e, this.#t)
        } else this.#t()
    }
    disconnectedCallback() {
        super.disconnectedCallback(), this.#n ? .()
    }
    render() {
        if (E.Xb(`block`)) return _ `<style> :host { visibility: hidden !important; }</style>`;
        let e = E.Mj(),
            t = !!this.requestedWhiteLabel && (e || E.Xb(`white-label`)),
            n = t || Se() || !!this.noLink && (e || E.Xb(`hide-attribution-link`));
        return _ `<div class="border" ${nn(this.lj)} style="--bc:${this.padding}px" ><slot></slot>${t?v:_`<slot name="branding"></slot>`}</div> ${n?v:_`<div class="bottom-link" dir=${sn} style="opacity:${this.linkOpacity}" > ${this.renderedLink}</div>`}`
    }
};
S([y({
    type: Boolean,
    reflect: !0,
    attribute: `no-link`
})], F.prototype, `noLink`, void 0), S([y({
    type: Boolean,
    reflect: !0,
    attribute: `auto-height`
})], F.prototype, `autoHeight`, void 0), S([y({
    type: Boolean,
    reflect: !0,
    attribute: `auto-shrink`
})], F.prototype, `autoShrink`, void 0), S([y({
    type: Object
})], F.prototype, `link`, void 0), S([y({
    type: Number
})], F.prototype, `padding`, void 0), S([y({
    type: Boolean,
    attribute: `requested-white-label`
})], F.prototype, `requestedWhiteLabel`, void 0), S([x()], F.prototype, `renderedLink`, void 0), S([x()], F.prototype, `linkOpacity`, void 0), F = S([b(`tv-attribution-boundary`)], F);
const gn = !!T()[`white-label`];

function _n(e) {
    return function(t) {
        return class extends t {
            constructor(...e) {
                super(...e)
            }
            render() {
                let t = super.render(),
                    n = gn || this.hasAttribute(`white-label`),
                    r = this.yj ? .();
                return _ `<tv-attribution-boundary ${v} @tv-popover-attach=${on} ?auto-height=${r?.qk??e?.autoHeight??!0} ?auto-shrink=${e?.autoShrink??!1} ?borderless=${e?.borderless} ?no-link=${e?.noLink} ?requested-white-label=${n} padding=${Lt(r?.Vj??e?.padding)} .link=${e?.link} >${t} <div slot="branding"> ${e?.Aj||v}</div></tv-attribution-boundary >`
            }
        }
    }
}

function vn(e, t, n) {
    return { ...n,
        Aj: t,
        link: e
    }
}

function yn(e) {
    return !!(e && e.ic && e.ic.borderless && e.ic.noLink)
}

function bn(e, t, n, r, i, a) {
    let o = a ? .Lk ? null : t.replace(/^tv/, `wc`);
    if (a ? .tk || Me(), o) try {
        _t(o)
    } catch {}
    return yt(e, [b(t), It(), rt(a ? .Hk), n(a ? .sk ? ? {}), Pt(o), Ge(t, a ? .uj), yn(a) ? e => e : _n(vn(r(t), i(t), a ? .ic))])
}
window.addEventListener(`unhandledrejection`, e => {
    typeof e.reason == `string` && e.reason.startsWith(`[tv]`) && (e.preventDefault(), e.stopImmediatePropagation())
});
const xn = `data-request`;
var Sn = class extends CustomEvent {
    constructor(e, t, n, r, i, a, o = {}) {
        super(xn, {
            bubbles: !0,
            composed: !0,
            detail: {
                dataType: e,
                callback: n,
                context: o,
                consumerId: t,
                refresh: r,
                onError: i,
                registerRemovalSignal: a
            }
        })
    }
};
const Cn = `prefetch-hint`;
var wn = class extends CustomEvent {
    constructor(e, t) {
        super(Cn, {
            bubbles: !0,
            composed: !0,
            detail: {
                context: e,
                providers: {},
                dataTypes: t
            }
        })
    }
};
const Tn = `context-changed`;
var En = class extends CustomEvent {
    constructor(e) {
        super(Tn, {
            bubbles: !0,
            composed: !0,
            detail: e
        })
    }
};
const Dn = `context-adjust`;
var On = class extends CustomEvent {
    constructor(e) {
        super(Dn, {
            bubbles: !0,
            composed: !0,
            detail: e
        })
    }
};

function kn(e) {
    return e
}

function An(e) {
    return typeof e == `string` ? e : kn(e)
}

function jn(e, t) {
    return typeof e == `string` ? e : typeof e == `object` && e.key ? An(e.key) : t ? kn(t) : void 0
}
const Mn = [{
    dj: xn,
    cj: Sn
}, {
    dj: Ve,
    cj: He
}, {
    dj: ze,
    cj: Be
}];

function Nn(e) {
    return typeof e == `object`
}
const Pn = () => w(`context-provider`);
var Fn = class extends D {#
    e;#
    t;#
    n;#
    r = new Map;#
    i = null;#
    a = new Map;#
    o = !1;
    constructor(e, t) {
        super(), this.#t = t ? ? e, this.#e = e, this.#n = Pn(), this.#e.addController(this)
    }
    hostConnected() {
        for (let e of Mn) this.createEventListener(this.#t, e.dj, t => {
            this.#d(t, e.cj)
        });
        this.createEventListener(this.#t, Dn, this.#m), this.createEventListener(this.#t, Cn, this.#f);
        for (let [e, t] of this.#r) this.#r.set(e, {
            value: t.value,
            providerId: this.#n
        }), this.#u(e)
    }
    hostDisconnected() {
        this.#n = Pn(), this.cleanupEvents(), this.#i ? .(), this.#i = null
    }
    providerId() {
        return this.#n
    }
    read(e) {
        return this.#r.get(e) ? .value
    }
    set(e, t) {
        let n = jn(e);
        if (n === void 0) return !1;
        if (Nn(e) && e.derived) {
            let t = e.derived.source;
            this.#c(t).add({
                target: n,
                func: e.derived.derive
            }), queueMicrotask(() => {
                this.#r.has(t) && this.#l(t, this.#r.get(t) ? .value, n)
            })
        }
        return this.#o = !!(Nn(e) && e.skip), this.#s(n, t)
    }#
    s(e, t, n) {
        let r = this.#r.get(e),
            i = !0;
        if (r) {
            if (r.value === t) return !1;
            this.#n === r.providerId && (r.value = t, i = !1)
        }
        if (i && t !== void 0) {
            let n = {
                value: t,
                providerId: this.#n
            };
            this.#r.set(e, n)
        }
        return (r || t !== void 0) && (this.#l(e, t, n), this.#u(e)), !0
    }#
    c(e) {
        return this.#a.has(e) ? this.#a.get(e) : this.#a.set(e, new Set).get(e)
    }#
    l(e, t, n) {
        if (e === n) return;
        let r = this.#a.get(e);
        if (r)
            for (let i of r) this.#s(i.target, i.func(t), n || e)
    }#
    u(e) {
        if (!this.#t.isConnected || this.#o) return;
        let t = new En({
            key: e,
            providerId: this.#n,
            contextValue: this.#r.get(e),
            registerRemovalSignal: e => {
                this.#i = e
            }
        });
        C(this.#t, t)
    }#
    d(e, t) {
        if (!(e instanceof t) || this.#o) return;
        let n = e.detail;
        for (let [e, t] of this.#r) n.context[e] ? ? = t
    }#
    f = e => {
        if (!(e instanceof wn) || this.#o) return;
        let t = e.detail;
        for (let e of Object.keys(t.context)) {
            let n = e;
            this.#r.has(n) && (t.providers[e] ? ? = this.#n, t.providers[e] === this.#n && this.#p(t, n, t.context[e].value))
        }
    };#
    p(e, t, n, r) {
        if (t === r) return;
        let i = this.#a.get(t);
        if (i)
            for (let a of i) {
                if (e.context[a.target]) continue;
                let i = a.func(n);
                e.context[a.target] = {
                    value: i,
                    providerId: this.#n
                }, e.providers[a.target] ? ? = this.#n, this.#p(e, a.target, i, r || t)
            }
    }#
    m = e => {
        if (!(e instanceof On)) return;
        let {
            key: t,
            value: n,
            skipFirstProvider: r,
            changeAll: i
        } = e.detail;
        e.detail.skipFirstProvider = !1;
        let a = this.#r.has(t),
            o = this.#r.get(t) ? .value;
        a && o === n && r || (!i && a && e.stopPropagation(), a && this.#s(t, n) && this.#e.requestUpdate())
    }
};

function In() {
    return this.contextProviderController || = new Fn(this), this.contextProviderController
}

function Ln(e) {
    return (t, n) => {
        let r = jn(e, n);
        return n === void 0 ? (console.warn(`Don't use on classes`), t) : {
            get() {
                return r === void 0 ? null : In.call(this).read(r)
            },
            set(t) {
                if (r === void 0) return;
                let i = In.call(this).read(r);
                In.call(this).set(e || r, t) && this.requestUpdate(n, i)
            },
            enumerable: !1,
            configurable: !1
        }
    }
}
const Rn = Symbol(),
    zn = Symbol(),
    Bn = Object.freeze({
        db: `pending_`
    });

function Vn(e, t = ``, n) {
    let r = n ? ? Bn,
        i = r.db === `resolved_` ? r.Pb : t;
    e.then(e => (r = {
        db: `resolved_`,
        Pb: e
    }, i = e, e)).catch(() => {
        r = {
            db: `error_`
        }
    });
    let a = e => {
        r = {
            db: `resolved_`,
            Pb: e
        }, i = e
    };
    return new Proxy(e, {
        get(e, t) {
            if (t === Rn) return r;
            if (t === zn) return a;
            if (t === Symbol.toPrimitive) return () => i;
            let n = Reflect.get(e, t, e);
            return typeof n == `function` ? n.bind(e) : n
        }
    })
}

function Hn(e, t) {
    e[zn] ? .(t)
}

function Un(e) {
    return e[Rn] ? ? Bn
}

function Wn(e) {
    let t = [];
    for (let n of e) {
        let e = Un(n);
        if (e.db !== `resolved_`) return null;
        t.push(e.Pb)
    }
    return t
}
const Gn = () => w(`data-controller`);

function Kn(e) {
    let t = {};
    for (let n in e) t[n] = {
        providerId: w(`data-controller`),
        value: e[n]
    };
    return t
}

function qn(e) {
    return !!(typeof e == `object` && e && e.triggerResetSignal)
}
var Jn = class {#
    e;#
    t;#
    n;#
    r;#
    i = Gn();#
    a;#
    o;#
    s;#
    c;#
    l;#
    u;#
    d;#
    f = !1;#
    p = !1;#
    m = new Set;#
    h = !1;#
    g = null;#
    _ = !1;#
    v = new Set;#
    y;#
    b;#
    x;#
    S;#
    C;
    constructor(e, t, n, r = {}, i) {
        let {
            promise: a,
            resolve: o,
            reject: s
        } = bt();
        this.#C = r.loadingPlaceholder, this.#r = Vn(a, this.#C), this.#t = e, this.#e = t, this.#n = n, this.#a = r.emitLoadingEvents ? ? !0, this.#o = r.dontTriggerUpdates ? ? !1, this.#c = r.disableAutoRegister ? ? !1, this.#s = Kn(r.context ? ? {}), this.#l = r.priority ? ? `normal`, this.#u = o, this.#d = s, this.#b = i, this.#x = r.notifyRestart, this.#S = r.onError, this.#t.addController(this)
    }
    hostConnected() {
        this.#c || this.#O()
    }
    hostDisconnected() {
        this.#w()
    }
    triggerRequest() {
        this.#O()
    }
    remove() {
        this.hostDisconnected(), this.#t.removeController(this)
    }
    readValue() {
        return this.#r
    }
    changeInitialContext(e) {
        this.#s = Kn(e), this.#O()
    }
    stop() {
        this.#w()
    }#
    w() {
        this.#h = !0, this.#T(), this.#E(), this.#g ? .(this.#i, `cancelled`, this.#l), this.#_ && this.#M(`cancelled`)
    }#
    T() {
        for (let e of this.#m) e();
        this.#m.clear()
    }#
    E() {
        for (let e of this.#v) e();
        this.#v.clear()
    }#
    D() {
        if (!this.#f && !this.#p) return;
        this.#p && this.#x ? .(), this.#T(), this.#E(), this.#g ? .(this.#i, `cancelled`, this.#l), this.#i = Gn(), this.#f = !1, this.#p = !1, re(this.#r, 1).then(e => {
            qn(e) && e.triggerResetSignal()
        }, () => {});
        let {
            promise: e,
            resolve: t,
            reject: n
        } = bt();
        this.#u = t, this.#d = n, this.#A(Vn(e, this.#C))
    }#
    O() {
        this.#h = !1, this.#D(), this.#k(e => this.#P(e), (e, t) => this.#F(e, t)), this.#M(`started`)
    }#
    k(e, t) {
        let n = new Sn(this.#e, this.#i, e, () => this.#O(), t, e => {
            if (this.#h) {
                e();
                return
            }
            this.#m.add(e)
        }, this.#s);
        C(this.#t, n)
    }#
    A(e) {
        this.#r = e
    }#
    j() {
        this.#b && this.#b(this.#r), !this.#o && this.#t.requestUpdate(this.#n, this.#y)
    }#
    M(e) {
        if (!this.#a) return;
        this.#_ = e === `started`;
        let t = new ae({
            requestId: this.#i,
            status: e,
            priority: this.#l,
            registerUpdateSignal: e => {
                this.#g = e
            }
        });
        C(this.#t, t), e !== `error` && this.#E()
    }#
    N(e, t) {
        this.#S ? .(e), this.#M(`error`);
        let n = new Ct({
            consumerId: this.#i,
            registerRemoveSignal: e => {
                if (this.#h) {
                    e();
                    return
                }
                this.#v.add(e)
            },
            reason: e,
            dataType: this.#e,
            priority: this.#l,
            context: t
        });
        C(this.#t, n)
    }#
    P(e) {
        if (this.#f) {
            this.#A(Vn(Promise.resolve(e), e, {
                db: `resolved_`,
                Pb: e
            })), this.#j();
            return
        }
        this.#f = !0, Hn(this.#r, e), this.#u(e), this.#M(`completed`), this.#j(), this.#y = this.#r
    }#
    F(e, t) {
        this.#d(`[tv] ` + e), this.#p = !0, this.#t.requestUpdate(), this.#N(e, t)
    }
};

function Yn(e, t) {
    return Zn(e, t)
}

function Xn(e, t) {
    return Zn(e, t || {})
}

function Zn(e, t) {
    return (n, r) => ({
        get() {
            if (this.dataConsumers || = new Map, !this.dataConsumers.has(r)) {
                let n = new Jn(this, e, r, t);
                this.dataConsumers.set(r, n)
            }
            return this.dataConsumers.get(r).readValue()
        },
        set(e) {
            this.initial = e
        },
        enumerable: !1,
        configurable: !1
    })
}
var Qn = class {#
        e;#
        t = !1;
        constructor(e, t, n, r) {
            this.#e = new Jn(e, t, ``, { ...r,
                disableAutoRegister: !0,
                dontTriggerUpdates: !0
            }, n)
        }
        triggerRequest() {
            this.#e.triggerRequest(), this.#t = !0
        }
        remove() {
            this.#e.remove()
        }
        readValue() {
            return this.#e.readValue()
        }
        triggered() {
            return this.#t
        }
        updateContext(e) {
            this.#e.changeInitialContext(e)
        }
        stop() {
            this.#e.stop(), this.#t = !1
        }
    },
    $n = class {
        constructor(e) {

            this.G = e
        }
        disconnect() {
            this.G = void 0
        }
        reconnect(e) {
            this.G = e
        }
        deref() {
            return this.G
        }
    },
    er = class {
        constructor() {
            this.Y = void 0, this.Z = void 0
        }
        get() {
            return this.Y
        }
        pause() {
            this.Y ? ? = new Promise(e => this.Z = e)
        }
        resume() {
            this.Z ? .(), this.Y = this.Z = void 0
        }
    };
const tr = e => !Bt(e) && typeof e.then == `function`,
    nr = 1073741823,
    rr = g(class extends Qt {
        constructor() {
            super(...arguments), this._$Cwt = nr, this._$Cbt = [], this._$CK = new $n(this), this._$CX = new er
        }
        render(...e) {
            return e.find(e => !tr(e)) ? ? i
        }
        update(e, t) {
            let n = this._$Cbt,
                r = n.length;
            this._$Cbt = t;
            let a = this._$CK,
                o = this._$CX;
            this.isConnected || this.disconnected();
            for (let e = 0; e < t.length && !(e > this._$Cwt); e++) {
                let i = t[e];
                if (!tr(i)) return this._$Cwt = e, i;
                e < r && i === n[e] || (this._$Cwt = nr, r = 0, Promise.resolve(i).then(async e => {
                    for (; o.get();) await o.get();
                    let t = a.deref();
                    if (t !== void 0) {
                        let n = t._$Cbt.indexOf(i);
                        n > -1 && n < t._$Cwt && (t._$Cwt = n, t.setValue(e))
                    }
                }))
            }
            return i
        }
        disconnected() {
            this._$CK.disconnect(), this._$CX.pause()
        }
        reconnected() {
            this._$CK.reconnect(this), this._$CX.resume()
        }
    }),
    ir = Ln;

function ar(e, t, n) {
    return {
        source: e,
        derive: n
    }
}
const I = Xn;

function or(e, t) {
    return Yn(e, t)
}

function sr(e, t, n, r) {
    return new Qn(e, t, n, r)
}
async function cr(e, t, n, r) {
    let i = await e();
    return i.subscribe(t), i.resetSignal.addEventListener(`abort`, () => {
        n(cr(e, t, n))
    }), r && n(Promise.resolve(i.bars)), i.bars
}

function lr(e, t, n, r, i) {
    let a = sr(e, `barData`, () => {}, {
        emitLoadingEvents: !0,
        context: r,
        notifyRestart: i
    });

    function o() {
        return a.triggered() || a.triggerRequest(), a.readValue()
    }
    return [cr(o, t, n), e => {
        a.updateContext(e)
    }, () => {
        a.remove()
    }]
}
const ur = {
    BTCUSD: `Bitcoin`,
    DOGEUSD: `Dogecoin`,
    SHIBUSD: `Shiba Inu`,
    ETHUSD: `Ethereum`,
    CAKEUSD: `Pancakeswap`,
    UNIUSD: `Uniswap`,
    XRPUSD: `XRP`,
    SUSHIUSD: `Sushiswap`,
    LTCUSD: `Litecoin`,
    ADAUSD: `Cardano`,
    VETUSD: `Vechain`,
    BNBUSD: `Binance coin`,
    SOLUSD: `Solana`,
    USDTUSD: `Tether`,
    GALAUSD: `Project Galaxy`,
    MATICUSD: `Matic Network`,
    ATOMUSD: `Cosmos`,
    AVAXUSD: `Avalanche`,
    LINKUSD: `Chainlink`,
    DOTUSD: `Dot`,
    SANDUSD: `The Sandbox`,
    NEARUSD: `Near Protocol`,
    MANAUSD: `Decentraland`,
    XMRUSD: `Monero`,
    XLMUSD: `Lumen`,
    ALGORANDUSD: `Algorand`,
    APEUSD: `ApeCoin`
};

function dr(e, t) {
    let n = {
        gj: `${e.listed_exchange}-${e.name}`,
        bj: e.name,
        Q: '{linkStart}{symbolName} quote{linkEnd}{trademarkStart}by TradingView{trademarkEnd}'
    };
    switch (e.type) {
        case `forex`:
            return n.gj = e.name, n.Q = '{linkStart}{symbolName} rate{linkEnd}{trademarkStart}by TradingView{trademarkEnd}', e.base_currency_id && e.currency_id && (n.bj = [e.base_currency_id, e.currency_id].join(` `)), n;
        case `stock`:
            return n.Q = t ? '{linkStart}{symbolName} price{linkEnd}{trademarkStart}by TradingView{trademarkEnd}' : '{linkStart}{symbolName} stock price{linkEnd}{trademarkStart}by TradingView{trademarkEnd}', n;
        case `futures`:
        case `fund`:
            return n.Q = '{linkStart}{symbolName} price{linkEnd}{trademarkStart}by TradingView{trademarkEnd}', n;
        case `economic`:
            return n.Q = '{linkStart}{symbolName} value{linkEnd}{trademarkStart}by TradingView{trademarkEnd}', n;
        case `bond`:
            return n.Q = '{linkStart}{symbolName} bonds{linkEnd}{trademarkStart}by TradingView{trademarkEnd}', n
    }
    let r = ur[e.name];
    return r ? (n.bj = r, n.gj = e.name, n.Q = '{linkStart}{symbolName} price{linkEnd}{trademarkStart}by TradingView{trademarkEnd}') : (e.type === `spot` || e.typespecs ? .includes(`crypto`)) && (n.Q = '{linkStart}{symbolName} rate{linkEnd}{trademarkStart}by TradingView{trademarkEnd}'), n
}

function fr(e) {
    return function(t) {
        return function(n, r) {
            let i = sr(n, `symbolInfo`, async n => {
                let i = await n;
                if (i) {
                    let n = dr(i, e ? .Xj),
                        a = typeof e ? .rj == `function` ? e.rj(i) : e ? .rj,
                        o = a ? `${a}/` : ``;
                    r(un(e ? .Q ? .(i) ? ? n.Q, `/symbols/${n.gj}/${o}`, t, n.bj));
                    return
                }
                r()
            }, {
                emitLoadingEvents: !1,
                priority: `optional`,
                onError(e) {
                    r()
                }
            });
            return i.triggerRequest(), () => i.remove()
        }
    }
}
const pr = new Map;

function mr(e) {
    let t = e;
    if (typeof e == `string`) try {
        t = JSON.parse(e)
    } catch {
        return
    }
    if (!(typeof t != `object` || !t))
        for (let [e, n] of Object.entries(t)) typeof n == `string` && n !== `` && pr.set(e.toUpperCase(), n)
}

function hr(e) {
    if (pr.size === 0) return;
    let t = e.toUpperCase();
    return pr.get(t) ? ? pr.get(t.replace(`_EOD:`, `:`))
}

function gr(e) {
    return !!e.isCustomDatafeedElement()
}
const _r = [`slow-2g`, `2g`, `3g`];

function vr() {
    let e = navigator.connection;
    return !e || !(e.saveData === !0 || e.effectiveType && _r.includes(e.effectiveType))
}

function yr(e, t) {
    let n = {};
    for (let r of t) r in e && (n[r] = e[r]);
    return n
}

function br(e, t, n, r) {
    if (t.startsWith(`context`)) {
        let e = r.split(`/`)[1];
        return e ? yr(n, [e]) : n
    }
    let i = e[t];
    return i ? yr(n, i) : n
}
const xr = 5e3;
var Sr = class extends D {#
    e;#
    t;#
    n = new Map;#
    r = new Map;#
    i;#
    a = new Map;#
    o = new Set;#
    s = null;#
    c;#
    l = null;
    constructor(e, t, n) {
        super(), this.#e = e, this.#t = t, this.#i = n, this.#c = bt(), this.#c.promise.catch(() => {}), this.#e.addController(this)
    }
    hostConnected() {
        mr(T()[`symbol-titles`]), mr(this.#e.getAttribute(`symbol-titles`)), this.#w(), this.#d(), this.createEventListener(this.#e, xn, this.#m), this.createEventListener(this.#e, Tn, this.#g), this.createEventListener(this.#e, Cn, this.#_)
    }
    hostDisconnected() {
        this.cleanupEvents();
        for (let e of this.#n.keys()) this.#h(e);
        this.#n.clear(), this.#r.clear(), this.#a.clear(), this.#o.clear()
    }#
    u() {
        return this.#l || this.#t
    }#
    d() {}
    async# f(e) {
        let t = this.#n.get(e);
        if (t) {
            if (this.#s) try {
                await this.#c.promise
            } catch {
                this.#s = null
            }
            try {
                let n = Symbol();
                this.#a.set(e, n);
                let r = await this.#u().getData(t.dataType, t.context, t.callback, e);
                if (this.#a.get(e) !== n) {
                    this.#n.has(e) || this.#u().consumerRemoved(e);
                    return
                }
                t.callback(r)
            } catch (e) {
                let n = e instanceof Error ? e.message : typeof e == `string` ? e : `Error fetching data`;
                t.onError(n, t.context)
            }
        }
    }#
    p(e) {
        this.#n.get(e) ? .refresh()
    }#
    m = e => {
        if (e instanceof Sn) {
            e.stopPropagation();
            let {
                consumerId: t,
                context: n,
                registerRemovalSignal: r,
                ...i
            } = e.detail, a = !1;
            r(() => {
                a = !0, this.#h(t)
            }), queueMicrotask(async () => {
                if (a) return;
                let e = i.dataType.split(`/`)[0],
                    r = br(this.#i, e, n, i.dataType);
                this.#n.set(t, { ...i,
                    context: r
                });
                for (let e of Object.getOwnPropertyNames(r)) {
                    if (!r[e]) continue;
                    let {
                        providerId: n
                    } = r[e];
                    this.#r.has(n) || this.#r.set(n, new Set), this.#r.get(n) ? .add(t)
                }
                r.symbol ? .value !== `PLACE:HOLDER` && await this.#f(t)
            })
        }
    };#
    h(e) {
        let t = this.#n.get(e);
        if (t) {
            this.#y(e);
            for (let n of Object.getOwnPropertyNames(t.context)) t.context[n] && this.#r.get(t.context[n].providerId) ? .delete(e);
            this.#n.delete(e), this.#u().consumerRemoved(e)
        }
    }#
    g = e => {
        if (e instanceof En) {
            e.stopPropagation();
            let t = e.detail,
                n = t.key;
            t.registerRemovalSignal(() => this.#b(t.providerId));
            let r = this.#r.get(t.providerId);
            if (r)
                for (let e of r) {
                    let t = this.#n.get(e);
                    t && !t.context[n] || (this.#y(e), this.#p(e))
                }
        }
    };#
    _ = e => {
        e instanceof wn && (e.stopPropagation(), queueMicrotask(async () => {
            if (!vr()) return;
            if (this.#s) try {
                await this.#c.promise
            } catch {}
            let t = this.#u();
            if (!t.prefetch) return;
            let {
                context: n,
                providers: r,
                dataTypes: i
            } = e.detail;
            if (i) {
                for (let e of i) this.#v(t, e, n);
                return
            }
            let a = new Set,
                o = Object.keys(r);
            for (let e of o) {
                let i = this.#r.get(r[e]);
                if (i)
                    for (let e of i) {
                        if (a.has(e)) continue;
                        let i = this.#n.get(e);
                        if (!i) continue;
                        let s = null;
                        for (let e of o) {
                            let t = i.context[e];
                            !t || t.providerId !== r[e] || !n[e] || (s ? ? = { ...i.context
                            }, s[e] = n[e])
                        }
                        s && (a.add(e), this.#v(t, i.dataType, s))
                    }
            }
        }))
    };#
    v(e, t, n) {
        if (n.symbol ? .value !== `PLACE:HOLDER`) try {
            e.prefetch ? .(t, n)
        } catch {}
    }#
    y(e) {
        this.#a.delete(e)
    }#
    b(e) {
        let t = this.#r.get(e);
        if (t)
            for (let e of t) this.#n.get(e) ? .refresh();
        this.#r.delete(e)
    }#
    x(e) {
        let t = /^TV-[\w-]*-DATAFEED$/,
            n = e;
        for (; n && n !== document.body && n !== document.documentElement;) {
            if (n instanceof Element && t.test(n.tagName)) return n;
            n = n.parentElement ? ? (n.getRootNode() instanceof ShadowRoot ? n.getRootNode().host : null)
        }
        for (let e of document.body.children)
            if (t.test(e.tagName)) return e;
        return null
    }#
    S(e) {
        this.#l = null, this.#s = null, this.#c.reject(e)
    }
    async# C(e) {
        try {
            let t = e.tagName.toLowerCase(),
                n = new Promise((e, t) => {
                    setTimeout(() => {
                        t(Error(`Timeout: Custom datafeed did not provide a provider within ${xr}ms.`))
                    }, xr)
                }),
                r = (async () => {
                    if (await customElements.whenDefined(t), !gr(e)) throw Error(`Element '${t}' found, but '.getProvider()' method is missing.`);
                    let n = e.getProvider();
                    if (!n) throw Error(`'.getProvider()' on element '${t}' returned with null or undefined.`);
                    return n
                })(),
                i = await Promise.race([r, n]);
            if (i === this.#t) {
                this.#S();
                return
            }
            this.#l = i, this.#d(), console.log(`Custom datafeed provider loaded successfully from <${t}>.`), this.#c.resolve()
        } catch (t) {
            console.error(`Failed to load custom datafeed provider from <${e.tagName}>:`, t), this.#S(t)
        }
    }#
    w() {
        if (this.#s || this.#l) {
            this.#l && this.#c.resolve();
            return
        }
        let e = this.#x(this.#e);
        e ? (this.#s = e, this.#C(e)) : this.#c.reject()
    }
};

function Cr(e, t) {
    return n => (n.addInitializer(n => {
        new Sr(n, e, t)
    }), n)
}
var wr = class {#
    e;#
    t = [];#
    n = void 0;#
    r;
    constructor(e) {
        this.#e = e ? ? {}, this.#i(), this.#r = Date.now()
    }
    setScenarioProvider(e) {
        this.#n = e, this.#i()
    }
    patchOptions(e) {
        this.#e = { ...this.#e,
            ...e
        }, this.#i()
    }
    replaceOptions(e) {
        this.#e = { ...e
        }, this.#i(), this.resetTime()
    }#
    i() {
        this.#t = []
    }
    resetTime() {
        this.#r = Date.now()
    }
    async getData(e, t, n, r) {
        return this.getDataImpl(e, t, n, r)
    }
};
const L = 'en',
    R = `symbol`,
    z = `timeFrame`,
    B = `interval`,
    Tr = `screenerMarket`,
    Er = `screenerOptions`,
    Dr = `economicRegion`,
    Or = `economicMetric`,
    kr = `marketMoversExchange`,
    Ar = `marketMoversType`,
    jr = `screenerFields`,
    Mr = {
        symbolInfo: [R],
        logo: [R],
        quote: [R],
        quotes: [R, `quoteFields`],
        symbolScreener: [R, jr],
        marketScreener: [Tr, Er, jr],
        technicalRating: [R, B, `technicalIndicators`],
        barData: [R, z, B],
        staticBarData: [R, z, B],
        economic: [Dr, Or],
        marketMovers: [kr, Ar],
        restApi: [R, `restApiRequest`],
        news: [R, `newsMarket`, `newsType`],
        error: [],
        context: []
    },
    V = {
        quote: Ur,
        quotes: Wr,
        symbolInfo: Gr,
        logo: Kr,
        symbolScreener: zr,
        marketScreener: Vr,
        technicalRating: Br,
        barData: Jr,
        staticBarData: qr,
        error: Hr,
        context: Nr,
        economic: Fr,
        marketMovers: Pr,
        restApi: Ir,
        news: Rr
    };

function Nr() {
    throw Error(`WDG-041`)
}
async function Pr(e, t, n, r) {
    if (!e.configuration().supportsMarketMoversData || !e.getMarketMovers) throw Error(`unsupported-request: Datafeed does not support Market Movers data requests`);
    let {
        marketMoversExchange: i,
        marketMoversType: a
    } = t;
    return e.getMarketMovers(a.value, i.value, {}, n, r)
}
async function Fr(e, t, n) {
    if (!e.configuration().supportsEconomicData || !e.getEconomicData) throw Error(`unsupported-request: Datafeed does not support Economic data requests`);
    let {
        economicRegion: r,
        economicMetric: i
    } = t;
    return e.getEconomicData(i.value, r.value, n)
}
async function Ir(e, t, n) {
    if (!e.configuration().supportsRestApi || !e.fetchRestApi) throw Error(`unsupported-request: Datafeed does not support REST API data requests`);
    let r = t.restApiRequest.value,
        i = t.symbol ? .value,
        a = e => {
            if (!e.includes(`{symbol}`)) return e;
            if (!i) throw Error(`restApi: symbol placeholder used without a symbol`);
            return e.replace(`{symbol}`, i)
        },
        o = r.params && Object.fromEntries(Object.entries(r.params).map(([e, t]) => [e, typeof t == `string` ? a(t) : t.map(a)]));
    return e.fetchRestApi({ ...r,
        params: o
    }, n)
}

function Lr(e, t) {
    return e === `all` && t.split(/[-_]/)[0] === `es` ? `es` : `en`
}
async function Rr(e, t, n, r) {
    if (!e.configuration().supportsNews || !e.getNews) throw Error(`unsupported-request: Datafeed does not support news requests`);
    let i = t.symbol ? .value,
        a = t.newsMarket.value,
        o = t.newsType ? .value ? ? `top-stories`;
    return e.getNews({
        type: o,
        language: Lr(o, L),
        ...i ? {
            symbol: i
        } : a === `all` ? {} : {
            market: a
        }
    }, n, r)
}

function zr(e, t, n, r) {
    if (!e.configuration().supportsSymbolScreener || !e.getSymbolScreener) throw Error(`unsupported-request: Datafeed does not support Symbol Scanner data requests`);
    let {
        symbol: i,
        screenerFields: a
    } = t;
    return e.getSymbolScreener(i.value, a.value, n, r)
}
async function Br(e, t, n, r) {
    if (!e.configuration().supportsTechnicalRating || !e.getTechnicalRating) throw Error(`unsupported-request: Datafeed does not support Technical Rating data requests`);
    let {
        symbol: i,
        interval: a,
        technicalIndicators: o
    } = t;
    return e.getTechnicalRating(i.value, a.value, o.value, n, r)
}
async function Vr(e, t, n, r) {
    if (!e.configuration().supportsMarketScreener || !e.getMarketScreener) throw Error(`unsupported-request: Datafeed does not support Market Scanner data requests`);
    let {
        screenerMarket: i,
        screenerOptions: a,
        screenerFields: o
    } = t;
    return e.getMarketScreener(i.value, a.value, o.value, n, r)
}
async function Hr() {
    throw await new Promise(e => {
        setTimeout(() => {
            e()
        }, 200)
    }), Error(`data Error`)
}
async function Ur(e, t, n, r, i) {
    let a = await e.getQuote(t.symbol.value, i ? ? [], n, r);
    return a === void 0 ? {} : a
}
async function Wr(e, t, n, r) {
    let i = t.quoteFields.value,
        a, o = r ? e => {
            let t = !a || i.some(t => !Object.is(a[t], e[t]));
            a = e, t && r(e)
        } : void 0,
        s = await e.getQuote(t.symbol.value, i, n, o) ? ? {};
    return a ? ? = s, s
}
async function Gr(e, t, n, r, i, a) {
    let o = await e.resolveSymbol(t.symbol.value),
        s = hr(t.symbol.value),
        c = s ? { ...o,
            name: s,
            description: s
        } : o;
    return a ? a(c) : c
}
async function Kr(e, t, n, r, i) {
    return e.getLogo(t.symbol.value, i ? .[0] || `medium`)
}
async function qr(e, t, n) {
    return await e.getBars(t.symbol.value, t.interval.value, t.timeFrame.value, n)
}
async function Jr(e, t, n) {
    let r = await qr(e, t, n),
        i = new AbortController;
    return {
        bars: r,
        subscribe: t => {
            e.subscribeBars(n, t)
        },
        resetSignal: i.signal,
        triggerResetSignal: () => i.abort()
    }
}

function Yr(e, t) {
    return !0
}

function Xr(e) {
    return !!V[e]
}

function Zr(e) {
    return e.startsWith(`symbolInfo/`)
}

function Qr(e) {
    return e.startsWith(`logo/`)
}

function $r(e) {
    return e.startsWith(`quote/`)
}

function ei(e) {
    return e.startsWith(`context/`)
}
var ti = class {#
    e;#
    t;#
    n;
    constructor(e, t) {
        this.update = e => {
            let t = this.#e(e);
            (typeof t == `object` || t !== this.#n) && (this.#n = t, this.#t && this.#t(t))
        }, this.#e = e, this.#t = t
    }
    extract(e) {
        return this.#e(e)
    }
};
async function ni(e, t, n, r, i) {
    if (!Yr(n, t)) throw Error(`WDG-046`);
    if (Qr(t)) {
        let r = t.split(`/`)[1];
        return await V.logo(e, n, i, void 0, [r])
    }
    if (Zr(t)) {
        let a = t.split(`/`)[1],
            o = new ti(e => e[a], r),
            s = await V.symbolInfo(e, n, i, o.update, []);
        return o.extract(s)
    }
    if ($r(t)) {
        let a = t.split(`/`)[1],
            o = new ti(e => e[a], r),
            s = await V.quote(e, n, i, o.update, [a]);
        return o.extract(s)
    }
    if (ei(t)) return n[t.split(`/`)[1]] ? .value;
    if (!Xr(t)) throw Error(`WDG-047`);
    return V[t](e, n, i, r)
}

function ri(e, t) {
    return e.consumerRemoved(t)
}
const ii = {
    quote: [`getQuote`, [R]],
    symbolInfo: [`resolveSymbol`, [R]],
    logo: [`resolveSymbol`, [R]],
    barData: [`getBars`, [R, B, z]],
    staticBarData: [`getBars`, [R, B, z]],
    symbolScreener: [`getSymbolScreener`, [R, jr]],
    marketScreener: [`getMarketScreener`, [Tr, Er, jr]],
    marketMovers: [`getMarketMovers`, [Ar, kr]]
};

function ai(e, t, n) {
    if (!e.prefetch || !e.configuration().supportsPrefetchHints) return;
    if (!Yr(n, t)) throw Error(`WDG-046`);
    let [r, i] = t.split(`/`), a = ii[r];
    if (!a) return;
    let [o, s] = a, c = s.map(e => n[e].value);
    r === `quote` ? c.push(i ? [i] : []) : r === `marketMovers` && c.push({}), e.prefetch(o, c)
}
var oi = class extends wr {
    async getDataImpl(e, t, n, r) {
        return await new Promise(e => setTimeout(e, 0)), ni(je, e, t, n, r)
    }
    consumerRemoved(e) {
        ri(je, e)
    }
    prefetch(e, t) {
        ai(je, e, t)
    }
};
const si = e => Cr(new oi(e), Mr);

function ci(e, t) {
    let n = O(e, t);
    window.open(n, `_blank`, `noopener,noreferrer`)
}
var li = t `:host{--G:8px;--Va:7px;--w:calc(var(--width)*0.5);position:absolute;--d:var(--a) var(--k) !important;background-color:var(--d,#fff)!important;padding:0 var(--Va);display:flex;flex-direction:row;align-items:center;gap:5px;block-size:var(--height);overflow:hidden;transition:max-width .6s cubic-bezier(.4,.01,.22,1) 0s,background .3s cubic-bezier(.4,.01,.22,1) 0s;max-inline-size:var(--width);border-radius:var(--w);box-sizing:border-box;cursor:pointer;direction:ltr;--y:var(--a) #0006;box-shadow:0 2px 4px 0 var(--y,#0003);box-shadow:0 2px 4px 0 light-dark(#0003,#0006)}@supports (color:light-dark(red,red)){:host{background-color:light-dark(#fff,var(--k))!important}}a,a:visited{display:contents;--s:var(--a) var(--g);color:var(--s,var(--e));-webkit-text-decoration:none;text-decoration:none}@supports (color:light-dark(red,red)){a,a:visited{color:light-dark(var(--e),var(--g))}}:host(:hover),:host([data-show=true]){max-inline-size:calc(var(--Va)*2 + var(--width) + var(--pc))}:host(:focus){outline:auto;outline-width:2px;outline-color:var(--tv-blue-500);outline-offset:2px}:host(.snap){--G:0px}::slotted(svg){flex-shrink:0}:host(.bottom){inset-block-end:var(--qb)}:host(.end[flip]),:host(.start:not([flip])){inset-inline-start:var(--G)}:host(.end:not([flip])),:host(.start[flip]){inset-inline-end:var(--G)}:host(.top){inset-block-start:var(--qb)}:host(.snap.end[flip]),:host(.snap.start:not([flip])){border-start-start-radius:0;border-start-end-radius:var(--w);border-end-end-radius:var(--w);border-end-start-radius:0}:host(.snap.end:not([flip])),:host(.snap.start[flip]){border-start-start-radius:var(--w);border-start-end-radius:0;border-end-end-radius:0;border-end-start-radius:var(--w)}`;

function ui(e) {
    if (e.tagName.toLowerCase() === `tv-attribution-boundary`) return e;
    let t = e.parentElement;
    return t ? ui(t) : null
}
let di = class extends l {
    static# e = this.styles = li;
    constructor() {
        super(), new pn(this)
    }#
    t = new h(this, {});#
    n;#
    r = null;
    firstUpdated() {
        let e = ui(this) ? .lj.value;
        !e || typeof ResizeObserver > `u` || (this.#n = new ResizeObserver(() => this.#i()), this.#n.observe(e))
    }
    disconnectedCallback() {
        super.disconnectedCallback(), this.#n ? .disconnect(), this.#r !== null && (cancelAnimationFrame(this.#r), this.#r = null)
    }#
    i() {
        this.#r === null && (this.#r = requestAnimationFrame(() => {
            this.#r = null, this.style.display = `none`, this.offsetHeight, this.style.display = ``
        }))
    }
    willUpdate(e) {
        super.willUpdate(e), this.toggleAttribute(`flip`, this.#t.dir === `rtl`), this.variantStyles ? .styleSheet && this.addStyles(this.variantStyles.styleSheet)
    }
    render() {
        (E.Xb(`expand-logo`) || E.Xb(`large-trade-logo`)) && (this.dataset.show = `true`);
        let e = this.getAttribute(`tag`) ? ? ``;
        return dn(_ `<slot></slot>`, `/`, e, !0)
    }
};
S([y({
    attribute: !1
})], di.prototype, `variantStyles`, void 0), di = S([b(`tv-branding`)], di);
const fi = (e, t, n, r, i) => {
    let o = i ? .Mk ? ? `top`,
        s = i ? .xk ? ? `end`,
        c = i ? .Ik ? ? !1;
    return _ `<tv-branding tag=${r} .variantStyles=${n} style=${a({"--qb":(i?.ik??8)+`px`})} class=${d({[o]:!0,[s]:!0,snap:c})} role="link" aria-label=${'TradingView Homepage'} tabindex="0" @keydown=${e=>e.key===`Enter`&&ci(`/`,r)} >${i?.kb??v}${e}${t}</tv-branding >`
};
var pi = t `:host{--mb:10px;--lb:7px;--qc:17px;--rc:71px;--nb:4px;--ac:5px;--height:20px;--width:calc(var(--lb) + var(--qc) + var(--mb));--pc:calc(var(--ac) + var(--rc) + var(--nb));--Va:0px;--G:0px;--qb:0px;--Tb:1;--Ub:1;--Fb:0px;--Gb:0px;--Wa:unset;--hc:unset;--Bb:unset;--Cc:unset;display:block;overflow:visible;padding:0;border:none;border-radius:0;box-shadow:none;background:#0000!important}:host(.end[flip]),:host(.start:not([flip])){--Pb:opacity 0.2s ease 0.4s;--zb:opacity 0.2s ease 0s;--Bb:-4px}:host(.end:not([flip])),:host(.start[flip]){--Tb:-1;--Pb:opacity 0.1s ease 0s;--zb:opacity 0.1s ease 0.4s;--nb:1px;--ic:-5px;--Fb:1px}:host(.top){--Ub:-1;--Wa:-5px;--Gb:1px}:host(.bottom){--Wa:-3px}:host a{display:flex;flex-direction:row;align-items:start;gap:var(--ac);box-sizing:border-box;inline-size:100%;block-size:100%;padding-block:5px 0;transform:translate(var(--Fb),var(--Gb))}:host(.end[flip]) a,:host(.start:not([flip])) a{padding-inline:var(--lb) var(--mb)}:host(.end:not([flip])) a,:host(.start[flip]) a{padding-inline:var(--mb) var(--lb)}:host ::slotted(.text){min-inline-size:0;opacity:0;padding-inline-end:var(--nb);transition:var(--zb)}:host(:hover) ::slotted(.text),:host([data-show=true]) ::slotted(.text){opacity:1;transition:var(--Pb)}:host ::slotted(.lbl){--d:var(--a) var(--k);color:var(--d,#fff);position:absolute;z-index:-1;height:27px;right:var(--Bb);left:var(--ic);bottom:var(--hc);top:var(--Wa);transform:scale(var(--Tb),var(--Ub))}@supports (color:light-dark(red,red)){:host ::slotted(.lbl){color:light-dark(#fff,var(--k))}}`;
const mi = `http://www.w3.org/2000/svg`,
    hi = `currentColor`,
    gi = _ `<svg xmlns=${mi} width="17" height="9" fill=${hi}><path d="M7 9H4V3H0V0H7V9Z" /><path d="M13.4209 9H9.47363L13.0264 0H16.9736L13.4209 9Z" /><path d="M9.49902 0C10.3274 0 10.9989 0.671667 10.999 1.5C10.999 2.32843 10.3275 3 9.49902 3C8.6706 3 7.99902 2.32843 7.99902 1.5C7.99913 0.671667 8.67066 0 9.49902 0Z" /></svg>`,
    _i = _ `<svg xmlns=${mi} fill=${hi} class="text" width="71" height="12"><path d="M53.1 1.03c0 .57-.49 1.04-1.09 1.04-.58 0-1.07-.47-1.07-1.04S51.44 0 52.01 0c.6 0 1.08.46 1.08 1.03m-.19 8h-1.76V2.7h1.76zM26.47 2.07c.6 0 1.08-.47 1.08-1.04S27.07 0 26.47 0c-.58 0-1.07.46-1.07 1.03s.49 1.04 1.07 1.04m-.9 6.96h1.74v-6.5h-1.74zm-21.5 0H2.33V1.78H0V.03h6.4v1.75H4.06zm4.07 0-1.75.02V2.53h1.75v1.1c.2-.59.77-1.03 1.46-1.03h.02q.26-.02.55.06V4.3a2 2 0 0 0-.76-.12c-.8 0-1.27.59-1.27 1.57zm22.08 0h-1.75v-6.5h1.75v.58q.5-.71 1.69-.7c1.48 0 2.37 1.04 2.37 2.58v4.04h-1.74v-3.6c0-.85-.33-1.54-1.03-1.54-.78 0-1.3.54-1.3 1.68zm16.73 0 3.6-9h-2.03L46.2 6.3 43.58.03h-2.03l3.66 9zm21.3 0h-1.7l-1.18-3.74-1.16 3.74h-1.7l-2.08-6.5h1.83l1.19 4.09 1.26-4.1h1.31l1.28 4.1 1.17-4.1h1.84z" /><path fill-rule="evenodd" d="M13.32 9.06c.88 0 1.5-.45 1.79-.86v.83h1.79v-6.5h-1.8v.71a2.2 2.2 0 0 0-1.8-.85c-1.7 0-3 1.53-3 3.33s1.3 3.34 3 3.34m.37-1.6c-.97 0-1.61-.73-1.61-1.74 0-1 .64-1.73 1.6-1.73.98 0 1.62.72 1.62 1.73s-.64 1.74-1.61 1.74m8.99.74c-.3.41-.9.86-1.79.86-1.7 0-3-1.53-3-3.34s1.3-3.33 3-3.33c.88 0 1.5.45 1.8.85V.04h1.74v9h-1.75zm-3.03-2.48c0 1.01.64 1.74 1.61 1.74s1.61-.73 1.61-1.74c0-1-.64-1.73-1.6-1.73-.98 0-1.62.72-1.62 1.73m18.85 6c1.96 0 3.42-1 3.42-3.3v-5.9h-1.8v.72a2.1 2.1 0 0 0-1.78-.85c-1.68 0-3.02 1.43-3.02 3.23s1.34 3.3 3.02 3.3A2.2 2.2 0 0 0 40.1 8v.43c0 1.03-.6 1.75-1.64 1.75-.72 0-1.43-.24-2-.79l-.95 1.3c.72.7 1.86 1.03 2.97 1.03m.2-4.46a1.6 1.6 0 0 1-1.62-1.64c0-.98.75-1.63 1.63-1.63s1.62.65 1.62 1.63a1.6 1.6 0 0 1-1.62 1.64m21.61.34a3.5 3.5 0 0 1-2.96 1.43c-1.9 0-3.39-1.32-3.39-3.34a3.26 3.26 0 0 1 3.37-3.33c1.67 0 3.14 1.06 3.14 3.14v.1l-.02.56h-4.79c.1.86.86 1.27 1.7 1.27a1.9 1.9 0 0 0 1.65-.8zm-3.04-3.8c-.65 0-1.38.33-1.54 1.11h2.99c-.15-.76-.8-1.1-1.45-1.1" clip-rule="evenodd" /></svg>`,
    vi = _ `<div class="lbl"><svg xmlns=${mi} fill=${hi} height="23" width="118"><defs><filter id="f717" x="-4" y="0" width="122" height="28" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB" ><feDropShadow dx="0" dy="1" stdDeviation="2" flood-color="#000" flood-opacity="0.2" /></filter></defs><path d="M107 5.5a4 4 0 0 0-3.7-2.5H0v20h114z" filter="url(#f717)" /></svg></div>`,
    yi = e => function(t) {
        return fi(gi, _i, pi, t, { ...e,
            ik: 0,
            kb: vi
        })
    };

function bi(e) {
    if (typeof e == `function`) return e;
    if (typeof e == `object` && e && `fromAttribute` in e) return e.fromAttribute
}

function xi(e, t, n, r) {
    let i = t(e, n);
    return i == null && r !== void 0 ? r : i
}

function Si(e, t, n, r, i) {
    let a = Object.getOwnPropertyDescriptor(e, t);
    if (!a ? .set || a.configurable === !1) return;
    let o = a.set;
    Object.defineProperty(e, t, { ...a,
        set(e) {
            o.call(this, xi(e, n, r, i))
        }
    })
}

function Ci(e, t, n, r) {
    if (!e.set) return e;
    let i = e.set;
    return { ...e,
        set(e) {
            i.call(this, xi(e, t, n, r))
        }
    }
}

function wi(e) {
    return function(t) {
        class n extends t {
            constructor(...t) {
                super(...t);
                for (let [t, n] of Object.entries(e)) this[t] === void 0 && (this[t] = n.pc)
            }
        }
        for (let [n, r] of Object.entries(e)) {
            y(r.g)(t.prototype, n);
            let e = bi(r.g.converter);
            if (r.Gb !== void 0) {
                let i = ir(r.Gb)(t.prototype, n);
                if (i) {
                    let a = e ? Ci(i, e, r.g.type, r.pc) : i;
                    Object.defineProperty(t.prototype, n, a)
                }
                continue
            }
            e && Si(t.prototype, n, e, r.g.type, r.pc)
        }
        return n
    }
}
const Ti = e => async t => (await
    import (`./chunks/vAoHgP2v3b.js`)).customTvErrorState(e)(t);

function Ei(e) {
    let t = e.reason.match(/try:\s*\[([a-zA-Z0-9,\s]*)\]/);
    return t ? t[1].split(`,`).map(e => e.trim()).filter(e => e.length > 0) : []
}

function Di(e) {
    return Math.round(e.valueOf() / 1e3)
}

function Oi(e) {
    let t = new Date,
        n = new Date;
    switch (e) {
        case `ALL`:
            n.setFullYear(1900, 0, 1);
            break;
        case `LASTSESSION`:
            return Oi(`1D`);
        case `YTD`:
            n.setMonth(0, 1), n.setHours(0, 0, 0, 0);
            break;
        default:
            {
                let t = Ai(e);
                if (typeof t == `string`) throw TypeError(`Invalid timeframe format: ${e}`);
                let {
                    suffix: r,
                    numeric: i
                } = t;
                switch (r) {
                    case `M`:
                        n.setMonth(n.getMonth() - i);
                        break;
                    case `D`:
                        n.setDate(n.getDate() - i);
                        break
                }
                n.setHours(0, 0, 0, 0)
            }
    }
    return {
        from: Di(n),
        to: Di(t)
    }
}

function ki(e) {
    return typeof e == `string` ? Oi(e) : e.type === `time-range` ? {
        from: e.from,
        to: e.to
    } : Oi(e.value)
}

function Ai(e) {
    let t = e.match(/^(\d+)([YMD])$/);
    if (!t) return e;
    let [, n, r] = t;
    return {
        suffix: r,
        numeric: Number.parseInt(n, 10)
    }
}

function ji(e) {
    return ar(`timeFrame`, `interval`, t => {
        let n = ki(t),
            r = n.to - n.from,
            i = 3600 * 24;
        return r < 9 * i ? e : r < 33 * i ? `60` : r > 2 * 360 * i ? `1M` : r > 6 * 360 * i ? `3M` : `1D`
    })
}
ji(`1`);
const Mi = ji(`5`),
    Ni = {
        fromAttribute: e => {
            if (typeof e == `string`) {
                let t = e.split(`,`).map(e => e.trim()).filter(Boolean);
                return t.length > 0 ? t : void 0
            }
            return e
        },
        toAttribute: e => typeof e == `object` ? Array.isArray(e) ? e.join(`,`) : JSON.stringify(e) : e
    },
    Pi = {
        fromAttribute: e => {
            if (typeof e == `string`) {
                if (e.trim() === ``) return;
                try {
                    return JSON.parse(e)
                } catch {
                    return console.warn(`Failed to parse JSON string:`, e), e
                }
            }
            return e
        },
        toAttribute: e => typeof e == `object` ? JSON.stringify(e) : e
    },
    H = () => ({
        pc: !1,
        g: {
            type: Boolean
        }
    }),
    Fi = e => {
        if (typeof e != `string`) return e === null ? void 0 : e;
        let t = e.trim();
        return t === `` ? void 0 : t
    },
    Ii = e => ({
        g: {
            type: String,
            converter: Fi
        },
        Gb: e
    }),
    Li = e => {
        let t = Fi(e);
        return typeof t == `string` ? t.toUpperCase() : t
    },
    Ri = e => {
        let t = Fi(e);
        return typeof t == `string` ? t.toLowerCase() : t
    },
    zi = e => {
        let t = Fi(e);
        return typeof t == `string` ? t[0].toUpperCase() + t.slice(1).toLowerCase() : t
    },
    Bi = e => ({
        g: {
            type: String,
            converter: Li
        },
        Gb: e
    }),
    U = e => ({
        g: {
            type: String,
            converter: Ri
        },
        Gb: e
    }),
    Vi = e => ({
        g: {
            type: String,
            converter: zi
        },
        Gb: e
    }),
    Hi = () => ({
        g: {
            type: Array,
            converter: Ni
        }
    }),
    Ui = {
        symbol: Bi(R),
        symbols: Hi(),
        direction: U(),
        showTimeRange: H(),
        timeFrame: Bi(z),
        interval: Bi(B),
        hideChart: H(),
        hideCurrency: H(),
        hideMarketStatus: H(),
        market: Ii(Tr),
        exchange: Bi(),
        exchanges: Hi(),
        hideLegend: H(),
        showDailySummary: H(),
        hideTimeFrames: H(),
        symbolSectors: {
            g: {
                type: Array,
                converter: Pi
            }
        },
        region: U(Dr),
        metric: U(Or),
        metrics: Hi(),
        lineChartType: Vi(),
        showTimeScale: H(),
        layoutMode: U(),
        itemSize: U()
    };

function Wi(e, t) {
    return { ...e,
        ...t
    }
}

function Gi(e) {
    return Ui[e] !== void 0
}

function Ki(e) {
    return e.replaceAll(/([a-z])([A-Z])/g, `$1-$2`).toLowerCase()
}

function qi(e, t, n) {
    let r = {};
    for (let i in e) {
        let a = e[i],
            o = Gi(i) ? Ui[i] : t[i],
            s = o.g;
        s.attribute || = Ki(i), s.reflect = !0, n && n[i] && (o.Gb = n[i]), r[i] = {
            pc: a,
            ...o
        }
    }
    return r
}
const Ji = qi(Wi({
    symbol: `NASDAQ:AAPL`,
    showTimeRange: !1,
    timeFrame: `1D`,
    hideMarketStatus: !1,
    lineChartType: `Area`,
    showTimeScale: !1
}, {
    chartOnly: !1
}), {
    chartOnly: H()
});
var Yi = t `:host{display:block;position:relative;block-size:100%}:host([has-error]) ::slotted(*){visibility:hidden}.error-overlay{position:absolute;inset-block-start:0;inset-inline-start:0;inline-size:100%;block-size:100%;display:flex;align-items:center;justify-content:center}`;
let W = class extends l {
    constructor(...e) {
        super(...e), this.boundary = !1, this.alwaysHandle = !1, this.partial = !1, this.overlay = () => v, this.#t = new Map, this.#n = new Map, this.#i = e => {
            if (e instanceof Ct && (!e.detail.handled || this.alwaysHandle)) {
                let {
                    consumerId: t,
                    reason: n,
                    dataType: r,
                    context: i
                } = e.detail, a = () => {
                    this.#t.delete(t), this.#n.delete(t), this.requestUpdate()
                };
                this.#t.set(t, {
                    reason: n || ``,
                    dataType: r,
                    context: i
                }), this.#n.set(t, a), e.detail.registerRemoveSignal(a), e.detail.displayed = !0, this.partial && (e.detail.partial = !0), this.requestUpdate(), this.boundary && (e.detail.handled = !0)
            }
        }
    }
    static# e = this.styles = Yi;#
    t;#
    n;
    connectedCallback() {
        super.connectedCallback(), this.addEventListener(j, this.#i)
    }
    disconnectedCallback() {
        super.disconnectedCallback(), this.removeEventListener(j, this.#i), this.#t.clear(), this.#n.clear()
    }
    render() {
        let e = this.#t.size > 0;
        return this.toggleAttribute(`has-error`, e), this.#r(e), _ `<slot></slot> ${e?_`<div class="error-overlay"> ${rr(this.overlay([...this.#t.values()]),v)}</div>`:``}`
    }#
    r(e) {
        this.style.setProperty(`width`, e && this.size ? .width ? this.size.width + `px` : null), this.style.setProperty(`height`, e && this.size ? .height ? this.size.height + `px` : null)
    }#
    i;
    clearErrors() {
        for (let e of this.#n.values()) e();
        this.#t.clear(), this.#n.clear(), this.requestUpdate()
    }
};
S([y({
    type: Boolean
})], W.prototype, `boundary`, void 0), S([y({
    type: Boolean
})], W.prototype, `alwaysHandle`, void 0), S([y({
    type: Boolean
})], W.prototype, `partial`, void 0), S([y({
    type: Object
})], W.prototype, `size`, void 0), S([y({
    attribute: !1
})], W.prototype, `overlay`, void 0), W = S([b(`tv-error-boundary`)], W);
const Xi = `skeleton-register`,
    Zi = new WeakMap;

function Qi(e) {
    let t = new Event(Xi, {
        bubbles: !0,
        composed: !0
    });
    return Zi.set(t, e), t
}

function $i(e) {
    return Zi.get(e)
}
const ea = `skeleton-boundary-event`;
var ta = class extends CustomEvent {
    constructor(e) {
        super(ea, {
            bubbles: !0,
            composed: !0,
            detail: e
        })
    }
};
const na = () => w(`skeleton-boundary-controller`);
var ra = class extends D {#
        e;#
        t;#
        n;#
        r = na();#
        i = new Set;#
        a = new Set;#
        o = new Set;#
        s = !1;#
        c = !1;#
        l = !1;#
        u = !1;#
        d;#
        f;
        constructor(e, t = {}) {
            super(), this.#e = e, this.#t = e, this.#n = t, this.#d = t.isolate ? ? !1, this.#e.addController(this)
        }
        setIsolate(e) {
            this.#d = e
        }
        get isTopActive() {
            return this.#s
        }
        get isActive() {
            return this.#c
        }
        get hasActiveLoading() {
            return this.#a.size > 0
        }
        get activeLoadingCount() {
            return this.#a.size
        }
        get boundaryId() {
            return this.#r
        }
        get hasRevealedContent() {
            return this.#u
        }
        registerCallback(e, t) {
            let n = {
                callback: e,
                element: t
            };
            this.#o.add(n), (this.#s || this.hasActiveLoading) && e(!1)
        }
        updateState(e, t) {
            this.#y(), this.#p(e), this.#m(t), this.#w(!t)
        }
        registerChildBoundaries(e) {
            for (let t of e) this.#i.add(t)
        }
        forceReveal() {
            this.#y(), this.#p(!1), this.#w(!0)
        }
        forceHide() {
            this.#y(), this.#p(!0, !0), this.#w(!1)
        }
        dispose() {
            this.#y(), this.#o.clear(), this.#a.clear(), this.#p(!1), this.#t && this.hostDisconnected()
        }#
        p(e, t) {
            if (this.#s !== e) {
                if (e && !this.hasActiveLoading && !t) {
                    console.warn(`WDG-050`);
                    return
                }
                this.#s = e, this.#h(this.#n.topActiveProperty, e)
            }
        }#
        m(e) {
            this.#c = e, this.#h(this.#n.hasLoadingProperty, e)
        }#
        h(e, t) {
            e ? this.#e[e] = t : this.#e.requestUpdate()
        }#
        g(e) {
            return e instanceof ae
        }#
        _ = e => {
            if (!(e.target === this.#t || !this.#g(e))) {
                this.#d && e.stopPropagation();
                try {
                    let {
                        requestId: t,
                        status: n,
                        priority: r
                    } = e.detail;
                    if (r === `optional`) return;
                    n === `started` ? (this.#f && this.#y(), this.#a.add(t), e.detail.skeletonEncountered || (e.detail.skeletonEncountered = !0, setTimeout(() => this.#S(), 0))) : (this.#a.delete(t), this.#a.size === 0 && this.#s && this.#v())
                } catch (e) {
                    console.error(`WDG-051`, e)
                }
            }
        };#
        v() {
            this.#y(), this.#f = window.setTimeout(() => {
                this.#a.size === 0 && this.updateState(!1, !1), this.#f = void 0
            }, 50)
        }#
        y() {
            this.#f !== void 0 && (clearTimeout(this.#f), this.#f = void 0)
        }#
        b = e => {
            if (e.target === this.#t) return;
            let t = $i(e);
            if (t) try {
                let e = {
                    callback: t.callback,
                    element: t.element
                };
                this.#o.add(e), t.registered = !0, (this.#s || this.hasActiveLoading) && e.callback(!0)
            } catch (e) {
                console.error(`WDG-052`, e)
            }
        };#
        x = e => {
            if (e.target !== this.#t) try {
                e.detail.boundaries.push(this), this.#d && e.stopPropagation()
            } catch (e) {
                console.error(`WDG-053`, e)
            }
        };#
        S() {
            if (this.#t.isConnected && !(this.#l || !this.hasActiveLoading)) {
                this.#l = !0;
                try {
                    let e = new ta({
                        boundaries: [this]
                    });
                    this.#t.dispatchEvent(e);
                    let t = this.#d ? [this] : e.detail.boundaries,
                        n = Math.max(...t.map(e => e.activeLoadingCount)),
                        r = e => e.activeLoadingCount === n,
                        i = -1;
                    for (let e = t.length - 1; e >= 0; e--)
                        if (r(t[e]) && !t[e].hasRevealedContent) {
                            i = e;
                            break
                        }
                    if (i === -1 && (i = t.findIndex(r)), i === -1) return;
                    for (let e = 0; e < i; e++) t[e].updateState(!1, !0);
                    let a = t[i];
                    a.updateState(!0, !0), a.registerChildBoundaries(t.slice(0, i))
                } catch (e) {
                    console.error(`WDG-054`, e)
                } finally {
                    this.#l = !1
                }
            }
        }#
        C() {
            let e = [...this.#o].filter(e => e.element.isConnected);
            this.#o = new Set(e)
        }#
        w(e) {
            e && (this.#u = !0), this.#T(e);
            try {
                for (let t of this.#o) t.callback(!e);
                this.#C()
            } catch (e) {
                console.error(`Error notifying children:`, e)
            }
        }#
        T(e) {
            for (let t of this.#i) t.updateState(!1, !e);
            e && this.#i.clear()
        }
        hostConnected() {
            this.#n.autoRegister !== !1 && (this.createEventListener(this.#t, oe, this.#_), this.createEventListener(this.#t, Xi, this.#b), this.createEventListener(this.#t, ea, this.#x))
        }
        hostDisconnected() {
            this.cleanupEvents(), this.#o.clear(), this.#a.clear(), this.#i.clear(), this.#p(!1)
        }
    },
    ia = class {#
        e;#
        t = null;#
        n;#
        r;#
        i = null;#
        a = null;#
        o = {};#
        s = {
            queryStates: {}
        };#
        c = !1;
        get value() {
            return this.#c || = !0, this.#s
        }
        constructor(e, {
            queries: t,
            applyClasses: n = !0,
            target: r,
            applyTarget: i
        }) {
            this.#e = e, this.#n = t, this.#r = n, this.#i = r ? ? e, this.#a = i ? ? this.#i;
            for (let e of t) this.#o[e.name] = !1;
            typeof ResizeObserver > `u` ? console.warn(`WDG-032`) : (this.#t = new ResizeObserver(this.#l.bind(this)), e.addController(this))
        }
        hostConnected() {
            this.#t && this.#i && this.#t.observe(this.#i)
        }
        hostDisconnected() {
            this.#t && this.#t.disconnect()
        }#
        l(e) {
            if (e.length === 0) return;
            let {
                width: t,
                height: n
            } = e[e.length - 1].contentRect, r = this.#d(t, n), i = this.#u(r);
            this.#r && this.#a && this.#f(r), this.#s = {
                queryStates: r
            }, this.#o = { ...r
            }, i && this.#c && this.#e.requestUpdate()
        }#
        u(e) {
            for (let [t, n] of Object.entries(e))
                if (this.#o[t] !== n) return !0;
            return !1
        }#
        d(e, t) {
            let n = {},
                r = {
                    width: e,
                    height: t
                },
                i = e => {
                    let {
                        dim: t,
                        min: n,
                        max: i
                    } = e, a = r[t === `h` ? `height` : `width`];
                    return (n === void 0 || a >= n) && (i === void 0 || a <= i)
                };
            for (let e of this.#n) {
                let {
                    name: t,
                    rules: r
                } = e;
                n[t] = e.condition === `some` ? r.some(e => i(e)) : r.every(e => i(e))
            }
            return n
        }#
        f(e) {
            if (this.#a)
                for (let [t, n] of Object.entries(e)) this.#a.classList.toggle(t, !!n)
        }
        observe(e) {
            this.#t && (this.#i && this.#t.unobserve(this.#i), this.#i = e, this.#t.observe(e))
        }
        unobserve() {
            this.#t && this.#i && (this.#t.unobserve(this.#i), this.#i = null)
        }
    },
    aa = t `:host{position:relative;display:block;inline-size:100%;block-size:100%;pointer-events:none}.loader{--E:0.7s;--Za:calc(var(--E) + 3.45s);--Ya:cubic-bezier(0.22, 0.61, 0.36, 1);position:absolute;inset:0;margin:auto;inline-size:var(--z);block-size:var(--z);opacity:0;animation:loader-fade-in .35s ease var(--E) both}.instant{--E:0s}.xsmall{--z:16px;--C:5.5px;--A:13px;--D:3.5px;--B:6.25px}.small{--z:24px;--C:9px;--A:19px;--D:5px;--B:9.5px}.medium{--z:34px;--C:13px;--A:28.75px;--D:7px;--B:13.5px}.large{--z:64px;--C:24px;--A:53px;--D:12px;--B:26px}.neutral{--I:var(--Xa)}.accent{--I:var(--rb)}.inherit{--I:currentcolor}.orbit,.planet,.satellite{position:absolute;inset:0;margin:auto;border-radius:50%}.orbit{inline-size:var(--A);block-size:var(--A);box-sizing:border-box;border:1px solid var(--I);opacity:.1;transform:scale(0);animation:loader-orbit-birth 2s var(--Ya) var(--Za) forwards}.spin{position:absolute;inset:0;animation:loader-rotate 1.5s linear var(--Za) infinite}.satellite{inline-size:var(--D);block-size:var(--D);transform:translateY(0) scale(0);animation:loader-satellite-flyout 2s var(--Ya) var(--Za) forwards}.planet,.satellite{background:var(--I)}.planet{inline-size:var(--C);block-size:var(--C);transform:scale(0);animation:loader-planet-birth 1.2s var(--Ya) var(--E) both,loader-planet-breathe 1.5s ease-in-out calc(var(--E) + 1.2s) infinite}@media (prefers-reduced-motion:reduce){.loader{opacity:1;animation:none}.orbit,.planet{transform:scale(1);animation:none}.satellite{transform:translateY(var(--B)) scale(1)}.satellite,.spin{animation:none}}@media (forced-colors:active){.planet,.satellite{background:canvastext}.orbit{border-color:canvastext;opacity:1}}@keyframes loader-fade-in{0%{opacity:0}to{opacity:1}}@keyframes loader-planet-birth{0%{transform:scale(0)}to{transform:scale(1.12)}}@keyframes loader-planet-breathe{0%,to{transform:scale(1.12)}50%{transform:scale(1)}}@keyframes loader-orbit-birth{0%{transform:scale(0)}to{transform:scale(1)}}@keyframes loader-satellite-flyout{0%{transform:translateY(0) scale(0)}to{transform:translateY(var(--B)) scale(1)}}@keyframes loader-rotate{to{transform:rotate(1turn)}}`;
let G = class extends l {
    constructor(...e) {
        super(...e), this.size = `auto`, this.intent = `neutral`, this.instant = !1, this.#t = new ia(this, {
            applyClasses: !1,
            queries: [{
                name: `large`,
                rules: [{
                    dim: `w`,
                    min: 168
                }, {
                    dim: `h`,
                    min: 168
                }]
            }, {
                name: `small`,
                rules: [{
                    dim: `w`,
                    max: 84
                }, {
                    dim: `h`,
                    max: 84
                }],
                condition: `some`
            }, {
                name: `xsmall`,
                rules: [{
                    dim: `w`,
                    max: 60
                }, {
                    dim: `h`,
                    max: 60
                }],
                condition: `some`
            }]
        })
    }
    static# e = this.styles = aa;#
    t;
    render() {
        return _ `<div role="progressbar" class=${d({loader:!0,[this.size===`auto`?this.#n():this.size]:!0,[this.intent]:!0,instant:this.instant})} ><div class="orbit"></div><div class="spin"><div class="satellite"></div></div><div class="planet"></div></div>`
    }#
    n() {
        let {
            xsmall: e,
            small: t,
            large: n
        } = this.#t.value.queryStates;
        return e ? `xsmall` : t ? `small` : n ? `large` : `medium`
    }
};
S([y({
    type: String
})], G.prototype, `size`, void 0), S([y({
    type: String
})], G.prototype, `intent`, void 0), S([y({
    type: Boolean
})], G.prototype, `instant`, void 0), G = S([b(`tv-space-loader`)], G);
var oa = t `:host{position:relative}:host([loading]){display:contents}tv-space-loader{position:absolute;inset:0}:host([loading][contents-visibility=hidden]) ::slotted(*){opacity:0}:host([loading][contents-visibility=faded]:not([top-active])) ::slotted(*){opacity:.4}@keyframes skeleton-fade-in{0%{opacity:0}50%{opacity:0}to{opacity:1}}`;
let K = class extends l {
    constructor(...e) {
        super(...e), this.spinner = void 0, this.outline = !1, this.contentsVisibility = `visible`, this.#t = new ra(this, {
            topActiveProperty: `isTopActiveSkeleton`,
            hasLoadingProperty: `loading`
        }), this.isTopActiveSkeleton = !1, this.loading = !1, this.isolate = !1
    }
    static# e = this.styles = oa;#
    t;
    forceReveal() {
        this.loading = !1, this.isTopActiveSkeleton = !1, this.#t.forceReveal()
    }
    forceHide() {
        this.loading = !0, this.isTopActiveSkeleton = !0, this.#t.forceHide()
    }
    activeLoadingCount() {
        return this.#t.activeLoadingCount
    }
    boundaryId() {
        return this.#t.boundaryId
    }
    render() {
        let e = this.#n();
        return _ `<slot style=${a({"--L":this.outline?`none`:`unset`,"--Xb":this.outline?`transparent`:`unset`,"--Wb":this.outline?`1px`:`0px`})}></slot> ${this.loading&&e!==void 0&&this.isTopActiveSkeleton?_`<tv-space-loader size=${e}></tv-space-loader>`:v}`
    }
    willUpdate(e) {
        e.has(`isolate`) && this.#t.setIsolate(this.isolate), e.has(`force`) && (this.force === `reveal` && this.forceReveal(), this.force === `hide` && this.forceHide())
    }#
    n() {
        if (!(this.spinner === void 0 || this.spinner === `false`)) return [``, `true`, `auto`].includes(this.spinner) ? `auto` : this.spinner
    }
};
S([y({
    type: String
})], K.prototype, `spinner`, void 0), S([y({
    type: Boolean
})], K.prototype, `outline`, void 0), S([y({
    type: String,
    attribute: `contents-visibility`,
    reflect: !0
})], K.prototype, `contentsVisibility`, void 0), S([y({
    attribute: `top-active`,
    type: Boolean,
    reflect: !0
})], K.prototype, `isTopActiveSkeleton`, void 0), S([y({
    attribute: `loading`,
    type: Boolean,
    reflect: !0
})], K.prototype, `loading`, void 0), S([y({
    type: String
})], K.prototype, `force`, void 0), S([y({
    type: Boolean
})], K.prototype, `isolate`, void 0), K = S([b(`tv-skeleton`)], K);
var sa = class {#
    e;#
    t = null;#
    n = null;#
    r = !0;
    constructor(e) {
        this.#e = e
    }
    attached({
        series: e,
        chart: t
    }) {
        this.#t = e, this.#n = t, this.#r = this.#n.timeScale().options().visible, this.#i()
    }
    updateAllViews() {
        this.#i()
    }#
    i() {
        if (!this.#n || !this.#t || this.#n.panes().length === 0) return;
        let e = this.#t.options().visible,
            {
                height: t,
                width: n
            } = this.#n.paneSize(this.#t.getPane().paneIndex()),
            r = t >= this.#e.Zb && n >= this.#e.vh,
            i = r || !!this.#e.Nj,
            a = this.#n.timeScale().options().visible,
            o = t + (a ? 30 : 0);
        if (this.#r) {
            let e = o >= this.#e.Zb + 30 && r;
            if (this.#e.kj && e !== a) {
                this.#n.timeScale().applyOptions({
                    visible: e
                });
                return
            }
        }
        if (i !== e) {
            this.#t.applyOptions({
                visible: i
            });
            let e = {
                visible: i
            };
            this.#n.chartElement().dispatchEvent(new CustomEvent(ca, {
                detail: e,
                composed: !0,
                bubbles: !0
            }))
        }
    }
};
const ca = `lwc-series-visible`;
var la = class {#
        e;
        constructor(e) {
            this.#e = e
        }
        draw(e) {
            e.useMediaCoordinateSpace(e => {
                this.#e(e.mediaSize.width)
            })
        }
    },
    ua = class {#
        e;
        constructor(e) {
            this.#e = e
        }
        renderer() {
            return new la(this.#e)
        }
    },
    da = class {#
        e;#
        t;#
        n;#
        r;
        constructor(e) {
            this.#e = null, this.#t = null, this.#r = 0, this._widthCallback = e => {
                e !== this.#r && (this.#r = e, this._update())
            }, this._update = () => {
                if (!this.#e || !this.#t) return;
                let e = this.#t.timeScale();
                if (!this.#n.Oj) {
                    e.fitContent();
                    return
                }
                let t = this.#e.data();
                if (t.length === 0) return;
                let n = e.timeToIndex(t[0].time),
                    r = e.timeToIndex(t[t.length - 1].time);
                if (n === null || r === null || this.#t.panes().length === 0) return;
                let i = r - n,
                    a = this.#t.paneSize().width / i,
                    o = this.#n.sj / a,
                    s = n + .5,
                    c = r - .5 + o;
                e.setVisibleLogicalRange({
                    from: Math.min(s, c),
                    to: Math.max(s, c)
                })
            }, this.#n = e, this._paneViews = [new ua(this._widthCallback)]
        }
        attached({
            series: e,
            chart: t
        }) {
            this.#t = t, this.#e = e, this.#e.subscribeDataChanged(this._update), this.#t.timeScale().applyOptions({
                lockVisibleTimeRangeOnResize: !0,
                rightOffsetPixels: this.#n.sj
            }), this._update()
        }
        detached() {
            this.#e ? .unsubscribeDataChanged(this._update), this.#t ? .timeScale().unsubscribeSizeChange(this._update)
        }
        paneViews() {
            return this._paneViews
        }
    };

function fa(e) {
    return e.noData !== !0
}

function pa(e, t, n) {
    let r = e.dataByIndex(1e4, te.NearestLeft);
    if (!r) return;
    let i = t.timeScale().timeToIndex(r.time);
    if (!i || i < 1) return;
    let a = e.lastValueData(!0);
    if (!fa(a) || t.panes().length === 0) return;
    let {
        height: o,
        width: s
    } = t.paneSize();
    if (!(s < n.pj.vh || o < n.pj.Zb)) return {
        x: t.timeScale().timeToCoordinate(r.time),
        y: e.priceToCoordinate(a.price),
        color: a.color
    }
}
var ma = class {#
        e;
        constructor(e) {
            this.#e = e
        }
        draw(e) {
            e.useMediaCoordinateSpace(e => {
                if (!this.#e || this.#e.x === null || this.#e.y === null) return;
                let t = e.context;
                t.fillStyle = this.#e.color, t.beginPath(), t.arc(this.#e.x, this.#e.y, 3, 0, 2 * Math.PI), t.fill()
            })
        }
    },
    ha = class {#
        e = void 0;
        update(e) {
            this.#e = e
        }
        zOrder() {
            return `top`
        }
        renderer() {
            return new ma(this.#e)
        }
    },
    ga = class {
        constructor(e) {
            this._series = null, this._chart = null, this._paneViews = [new ha], this._updateData = () => {
                this._update(), this._requestUpdate ? .()
            }, this._options = e
        }
        attached({
            series: e,
            requestUpdate: t,
            chart: n
        }) {
            this._requestUpdate = t, this._chart = n, this._series = e, this._series.subscribeDataChanged(this._updateData), this._update()
        }
        detached() {
            this._series ? .unsubscribeDataChanged(this._updateData)
        }
        updateAllViews() {
            this._update()
        }
        paneViews() {
            return this._paneViews
        }
        _update() {
            !this._series || !this._chart || this._paneViews[0].update(pa(this._series, this._chart, this._options))
        }
    },
    _a = class {#
        e;
        constructor(e) {
            this.#e = e
        }
        attached({
            series: e
        }) {
            e.priceScale().applyOptions({
                scaleMargins: {
                    top: 0,
                    bottom: 0
                }
            })
        }
        autoscaleInfo() {
            let e = this.#e.Rj;
            return {
                margins: {
                    above: e.hk,
                    below: e.zj
                },
                priceRange: null
            }
        }
    };
const va = {
    Area: () =>
        import (`./chunks/ERUskGiQ-U.js`),
    Baseline: () =>
        import (`./chunks/Kp31ALb-SC.js`),
    Line: () =>
        import (`./chunks/lq0FHEkokM.js`),
    Candlestick: () =>
        import (`./chunks/ERUskGiQ-U.js`)
};

function ya(e) {
    return e === `Candlestick` ? `Area` : e
}
const ba = new Map,
    xa = new Set;

function Sa(e) {
    let t = va[e];
    if (!t) return Promise.resolve();
    let n = ya(e),
        r = ba.get(n);
    return r || (r = t().then(() => {
        xa.add(n)
    }), ba.set(n, r)), r
}

function Ca(e) {
    return xa.has(ya(e))
}
const wa = {
    lineWidth: 2
};
let q = class extends l {
    constructor(...e) {
        super(...e), this.type = `Area`, this.noAutoFit = !1, this.seriesPlugins = [], this.useQuoteColor = !1, this.useSmartTickmarks = !1, this.emitLastEvent = !1, this._readyType = null
    }#
    e() {
        let e = ya(this.type);
        if (this._readyType !== e) {
            if (Ca(e)) {
                this._readyType = e;
                return
            }
            ne(this, Sa(e).then(() => {
                ya(this.type) === e && (this._readyType = e)
            }), `chart-series-load`)
        }
    }
    willUpdate() {
        this.#e()
    }
    render() {
        switch (this._readyType) {
            case `Line`:
                return _ `<lwc-line-chart ?no-auto-fit=${this.noAutoFit} .useQuoteColor=${this.useQuoteColor} .useSmartTickmarks=${this.useSmartTickmarks} .seriesPlugins=${this.seriesPlugins} .emitLastEvent=${this.emitLastEvent} .options=${this.options} .seriesOptions=${{...wa,...this.seriesOptions}} ></lwc-line-chart>`;
            case `Baseline`:
                return _ `<lwc-baseline-chart ?no-auto-fit=${this.noAutoFit} .useQuoteColor=${this.useQuoteColor} .useSmartTickmarks=${this.useSmartTickmarks} .emitLastEvent=${this.emitLastEvent} .seriesPlugins=${this.seriesPlugins} .options=${this.options} .seriesOptions=${{...wa,...this.seriesOptions}} ></lwc-baseline-chart>`;
            case `Candlestick`:
                return v;
            case `Area`:
                return _ `<lwc-area-chart ?no-auto-fit=${this.noAutoFit} .useQuoteColor=${this.useQuoteColor} .useSmartTickmarks=${this.useSmartTickmarks} .emitLastEvent=${this.emitLastEvent} .seriesPlugins=${this.seriesPlugins} .options=${this.options} .seriesOptions=${this.seriesOptions} ></lwc-area-chart>`;
            default:
                return v
        }
    }
};
S([y()], q.prototype, `type`, void 0), S([y({
    type: Object
})], q.prototype, `seriesOptions`, void 0), S([y({
    type: Object
})], q.prototype, `options`, void 0), S([y({
    type: Boolean,
    attribute: `no-auto-fit`
})], q.prototype, `noAutoFit`, void 0), S([y({
    attribute: !1
})], q.prototype, `seriesPlugins`, void 0), S([y({
    type: Boolean,
    attribute: `use-quote-color`
})], q.prototype, `useQuoteColor`, void 0), S([y({
    type: Boolean,
    attribute: `use-smart-tickmarks`
})], q.prototype, `useSmartTickmarks`, void 0), S([y({
    type: Boolean,
    attribute: `emit-last-event`
})], q.prototype, `emitLastEvent`, void 0), S([x()], q.prototype, `_readyType`, void 0), q = S([b(`lwc-switchable-chart`), p(`rectangle`)], q);
var Ta = ce({
    chartOnlySeriesPluginFactories: () => Oa,
    seriesOptions: () => ka,
    seriesPluginFactories: () => Da
});
const Ea = [() => new _a({
        Rj: {
            hk: 3,
            zj: 3
        }
    }), () => new da({
        sj: 2,
        Oj: !0
    }), () => new ga({
        pj: {
            Zb: 40,
            vh: 40
        }
    })],
    Da = [...Ea, () => new sa({
        Zb: 20,
        vh: 40,
        kj: !0
    })],
    Oa = [...Ea, () => new sa({
        Zb: 20,
        vh: 40,
        kj: !0,
        Nj: !0
    })],
    ka = {
        lastPriceAnimation: ie.Disabled,
        priceLineVisible: !1
    };

function Aa(e) {
    return e && typeof e == `object` && !Array.isArray(e)
}

function ja(e, ...t) {
    if (t.length === 0) return e;
    let n = t.shift();
    if (Aa(e) && Aa(n))
        for (let t in n) Aa(n[t]) ? (e[t] || Object.assign(e, {
            [t]: {}
        }), ja(e[t], n[t])) : Object.assign(e, {
            [t]: n[t]
        });
    return ja(e, ...t)
}

function Ma(e) {
    let [t, n, r] = e.split(`-`);
    return {
        name: e,
        rules: [{
            dim: n,
            [t === `blw` ? `max` : `min`]: Number.parseInt(r, 10)
        }]
    }
}

function Na(e) {
    e.stopPropagation(), e.target.dispatchEvent(new Be({
        Tb: `symbol`
    }))
}
const Pa = {
    RECTANGLE: `rectangle`,
    CIRCLE: `circle`,
    INTERNAL: `internal`
};
var Fa = t `[data-skeleton]{position:relative!important;visibility:hidden;inline-size:var(--N);block-size:var(--M);--d:var(--a) var(--b);--n:var(--d, var(--c));--jb:skeleton-fade-in 1s ease-in 0s forwards, skeleton-pulse 1s ease-in-out 1s infinite alternate !important}@supports (color:light-dark(red,red)){[data-skeleton]{--n:light-dark(var(--c), var(--b))}}@supports not (color:light-dark(tan,tan)){[data-skeleton] *{--d:var(--a) var(--b);--n:var(--d, var(--c))}}[data-skeleton]:after{content:"";visibility:visible;position:absolute;inset-block-start:0;inset-inline-start:0;inline-size:var(--N,100%);block-size:var(--M,100%);background-color:var(--Xb,var(--n));opacity:1;animation:var(--L,var(--jb));border-radius:var(--Vb);clip-path:none;border-width:var(--Wb,0);border-style:solid;border-color:var(--n)}[data-skeleton=custom]:after{clip-path:var(--oc)}@media (prefers-reduced-motion:reduce){[data-skeleton]{--L:none}}@keyframes skeleton-pulse{0%{opacity:1}to{opacity:.4}}@keyframes skeleton-fade-in{0%{opacity:0}to{opacity:1}}`;
const Ia = new CSSStyleSheet;
Ia.replaceSync(Fa.toString());

function La(e, t) {
    if (typeof e == `object` && t in e) return e[t]
}

function Ra(e) {
    return e.updateComplete !== void 0
}
const J = g(class e extends o {
        static# e = new WeakMap;
        static# t = new WeakMap;#
        n;#
        r = Pa.RECTANGLE;#
        i = !1;#
        a = void 0;#
        o = !0;#
        s;
        constructor(e) {
            if (super(e), e.type !== s.ELEMENT) throw Error(`WDG-049`)
        }
        render(...e) {
            return i
        }
        update(e, [t, n]) {
            return this.#n ? this.#r = this.#c(t, this.#n) : (this.#n = e.element, this.#s = e.options ? .host, this.#r = this.#c(t, this.#n), this.#u()), this.#i = n !== void 0, this.#a = n, this.#l(), this.#h(), this.render(t, n)
        }#
        c(e, t) {
            return e || (t && r(t) ? t.mj() ? ? Pa.RECTANGLE : Pa.RECTANGLE)
        }#
        l(e) {
            if (this.#i) {
                this.#o = !this.#a;
                return
            }
            typeof e == `boolean` && (this.#o = e), this.#h()
        }#
        u() {
            if (!this.#n || !this.#s) return;
            if (!e.#e.get(this.#n)) {
                e.#e.set(this.#n, this), this.#s.addController(this);
                let t = this.#m();
                t !== `internal` && this.#d(Ia), t === `internal` && r(this.#n) && !this.#n.Lj && this.#f(this.#n.Gj())
            }
            let t = e.#t.get(this.#n);
            t || (t = new Set, e.#t.set(this.#n, t)), t.add(this)
        }#
        d(e) {
            this.#n && c(this.#s) && this.#s.addStyles(e)
        }
        async# f(e) {
            this.#n && (await (Ra(this.#n) ? this.#n.updateComplete : new Promise(e => setTimeout(e, 0))), c(this.#n) && this.#n.addStyles(e))
        }#
        p() {
            if (!this.#n) throw Error(`No element for skeleton`);
            let e = {
                    element: this.#n,
                    callback: e => this.#y(e),
                    registered: !1
                },
                t = Qi(e);
            setTimeout(() => {
                this.#n.dispatchEvent(t), e.registered || e.callback(!1)
            }, 0)
        }#
        m() {
            return typeof this.#r == `string` ? this.#r : this.#r.shape
        }#
        h() {
            if (!this.#n) return;
            let e = !this.#o,
                t = this.#m();
            if (t === `internal`) {
                this.#g(`data-skeleton`, !1), this.#g(`data-skeleton-internal`, !e);
                return
            }
            this.#g(`data-skeleton`, !e, t), this.#_(`--M`, this.#v(`height`), `px`, e), this.#_(`--N`, this.#v(`width`), `px`, e);
            let n = this.#v(`borderRadius`) ? ? (t === Pa.CIRCLE ? `100%` : `4px`);
            this.#_(`--Vb`, n, ``, e), this.#_(`--oc`, this.#v(`clipPath`), ``, e)
        }#
        g(e, t, n = ``) {
            t ? this.#n.setAttribute(e, n) : this.#n.removeAttribute(e)
        }#
        _(e, t, n = ``, r) {
            !r && t !== void 0 ? this.#n.style.setProperty(e, `${t}${n}`) : this.#n.style.removeProperty(e)
        }#
        v(e) {
            if (typeof this.#r == `object`) return La(this.#r, e)
        }#
        y(e) {
            this.#l(e)
        }
        hostConnected() {
            this.#i || this.#p()
        }
        hostDisconnected() {
            if (this.#n) {
                let t = e.#t.get(this.#n);
                t ? .delete(this), t ? .size === 0 && (e.#t.delete(this.#n), e.#e.delete(this.#n))
            }
        }
    }),
    za = g(class extends Qt {#
        e = null;#
        t = !1;#
        n = null;#
        r;
        constructor(e) {
            if (super(e), e.type !== s.ELEMENT) throw Error(`WDG-034`)
        }
        render(e) {
            return i
        }
        update(e, [t]) {
            return this.b = e.element, this.b.addEventListener(`mouseenter`, this.#o), this.b.addEventListener(`mouseleave`, this.#l), this.#r = typeof t == `string` ? {
                Rb: t
            } : t, this.#r.Rb && !this.#r.Dj ? (this.b.setAttribute(`aria-haspopup`, `dialog`), this.b.setAttribute(`aria-expanded`, `false`), this.b.setAttribute(`aria-controls`, `popover-content`)) : (this.b.removeAttribute(`aria-haspopup`), this.b.removeAttribute(`aria-expanded`), this.b.removeAttribute(`aria-controls`)), this.#r.Rb && this.#a(), this.render(this.#r)
        }#
        i() {
            let e = this.#r;
            this.#e ? .remove();
            let t = document.createElement(`tv-popover`);
            if (this.#e = t, t.offset = 5, e.xj) {
                e.xj.append(t);
                return
            }
            if (e.nk === `normal`) {
                this.b.append(t);
                return
            }
            an(this.b, t) || this.b.append(t)
        }#
        a() {
            let e = this.#r,
                t = this.#n ? ? document.createElement(`div`);
            this.#n = t, t.className = `tooltip-content`, e.mk ? t.innerHTML = e.Rb : t.textContent = e.Rb
        }
        disconnected() {
            this.b.removeEventListener(`mouseenter`, this.#o), this.b.removeEventListener(`mouseleave`, this.#l), this.#n ? .remove(), this.#e ? .remove()
        }#
        o = () => {
            if (!this.#r.Rb || this.#r.Gk ? .(this.b) === !1) return;
            this.#i();
            let e = this.#e;
            if (e)
                if (this.#t = !0, e.cancelHide) e.cancelHide(), this.Qb = window.setTimeout(() => {
                    this.#c()
                }, 500);
                else {
                    let e = Date.now();
                    this.#s(e + 500)
                }
        };
        async# s(e) {
            if (await
                import (`./chunks/darryXRO7k.js`), !this.#t) return;
            let t = e - Date.now();
            if (t <= 0) {
                this.#c();
                return
            }
            this.Qb = window.setTimeout(() => {
                this.#c()
            }, t)
        }#
        c = e => {
            let t = this.#e;
            !t || !this.#n || typeof t.show != `function` || (t.append(this.#n), t.show(this.b, e), !this.#r.Dj && (this.b.setAttribute(`aria-expanded`, `true`), t.whenHidden(() => {
                this.b.setAttribute(`aria-expanded`, `false`)
            })))
        };#
        l = () => {
            this.#t = !1;
            let e = this.#e;
            e && (this.Qb && = (clearTimeout(this.Qb), void 0), e.hideWithDelay ? .())
        }
    });
var Ba = t `:host{display:flex;flex-direction:column;max-inline-size:fit-content}.row{display:flex;flex-direction:row;align-items:center}.caps{font-feature-settings:"tnum" on,"lnum" on;font-size:11px;font-weight:400;line-height:16px;letter-spacing:.4px;text-transform:uppercase}.icon{block-size:var(--Ab);inline-size:var(--Ab)}.pre{color:var(--tv-widget-market-status-pre-color,var(--mc))}.post{color:var(--tv-widget-market-status-post-color,var(--r))}.open{color:var(--tv-widget-market-status-open-color,var(--Eb))}.closed,.holiday{--d:var(--a) var(--i);color:var(
		--tv-widget-market-status-closed-color,var(--d,var(--j))
	)}@supports (color:light-dark(red,red)){.closed,.holiday{color:var(
		--tv-widget-market-status-closed-color,light-dark(var(--j),var(--i))
	)}}`;
const Va = {
        w: 18,
        h: 18,
        vb: `0 0 18 18`
    },
    Ha = e `<path d="M4 9c0-1.1.9-2 2-2h6a2 2 0 1 1 0 4H6a2 2 0 0 1-2-2Z" fill="currentColor"/>`;
var Ua = (e, t) => u(Ha, Va, e, t);
const Wa = {
        w: 18,
        h: 18,
        vb: `0 0 18 18`
    },
    Ga = e `<circle cx="9" cy="9" r="4" fill="currentColor"/>`;
var Ka = (e, t) => u(Ga, Wa, e, t);
const qa = {
        w: 18,
        h: 18,
        vb: `0 0 18 18`
    },
    Ja = e `<path d="m7.8 13.53.74-3.73-2.86 2.5a1.23 1.23 0 1 1-1.2-2.08L8.07 9l-3.6-1.22a1.23 1.23 0 1 1 1.2-2.09L8.54 8.2 7.8 4.47a1.23 1.23 0 1 1 2.42 0l-.75 3.74 2.86-2.52a1.23 1.23 0 1 1 1.2 2.09L9.93 9l3.6 1.22a1.23 1.23 0 1 1-1.2 2.09L9.46 9.79l.75 3.74a1.23 1.23 0 1 1-2.42 0Z" fill="currentColor"/>`;
var Ya = (e, t) => u(Ja, qa, e, t);
const Xa = {
        w: 18,
        h: 18,
        vb: `0 0 18 18`
    },
    Za = e `<path d="M12.57 5.5h-.07a3.5 3.5 0 1 0 .07 7A4.98 4.98 0 0 1 4 9a5 5 0 0 1 8.57-3.5Z" fill="currentColor"/>`;
var Qa = (e, t) => u(Za, Xa, e, t);
const $a = {
        w: 18,
        h: 18,
        vb: `0 0 18 18`
    },
    eo = e `<path d="m10.45 5.82.91-1.94 1.16.54-.9 1.94-1.17-.54Zm-4.97-1.4.9 1.94 1.17-.54-.9-1.94-1.17.54Zm6.74 7.36A3.47 3.47 0 0 0 9 6.98a3.48 3.48 0 0 0-3.22 4.8 6.97 6.97 0 0 1 6.44 0ZM4.18 9.83 2.1 9.28l.33-1.24 2.07.55-.33 1.24Zm11.38-1.8-2.07.56.33 1.24 2.07-.55-.33-1.24Z" fill="currentColor"/>`,
    to = {
        market: {
            kb: 'Open',
            f: 'Market open',
            c: Ka,
            Cb: `open`
        },
        pre_market: {
            kb: 'Pre-market',
            f: 'Pre-market',
            c: (e, t) => u(eo, $a, e, t),
            Cb: `pre`
        },
        post_market: {
            kb: 'Post-market',
            f: 'Post-market',
            c: Qa,
            Cb: `post`
        },
        night: {
            kb: 'Overnight',
            f: 'Overnight',
            c: Qa,
            Cb: `overnight`
        },
        out_of_session: {
            kb: 'Closed',
            f: 'Market closed',
            c: Ua,
            Cb: `closed`
        },
        holiday: {
            kb: 'Holiday',
            f: 'Holiday',
            c: Ya,
            Cb: `holiday`
        }
    };

function no(e) {
    let t = to[!e || e === `night` ? `out_of_session` : e];
    return [t.f, t.Cb, t.c]
}
const ro = no();
let Y = class extends l {
    constructor(...e) {
        super(...e), this.hideText = !1, this.hideOpen = !1, this.iconSize = 18
    }
    static# e = this.styles = Ba;#
    t({
        text: e,
        icon: t,
        className: n
    }) {
        return _ `<div class=${d({[n]:!0,row:!0,caps:!0})} ${za(e)} > ${t({icon:!0})} <span class="status">${this.hideText?``:e}</span></div>`
    }#
    n() {
        this.style.setProperty(`--Ab`, `${this.iconSize}px`)
    }
    render() {
        this.#n();
        let e = Un(this._current_session);
        if (e.db !== `resolved_`) return this.#t({
            text: ro[0],
            className: ro[1],
            icon: ro[2]
        });
        let t = e.Pb,
            [n, r, i] = no(t);
        return this.hideOpen && t === `market` ? v : this.#t({
            text: n,
            icon: i,
            className: r
        })
    }
};
S([I(`quote/current_session`)], Y.prototype, `_current_session`, void 0), S([y({
    type: Boolean,
    attribute: `hide-text`
})], Y.prototype, `hideText`, void 0), S([y({
    type: Boolean,
    attribute: `hide-open`
})], Y.prototype, `hideOpen`, void 0), S([y({
    type: Number,
    attribute: `icon-size`
})], Y.prototype, `iconSize`, void 0), Y = S([b(`tv-market-status-text`), p({
    shape: `rectangle`
})], Y);

function io(e, t, n) {
    if (t >= n) return !0;
    let r = n - t;
    return Math.abs(e) >= 10 ** r
}

function ao(e, t, n, r) {
    return (n && e > 0 ? `+` : ``) + new Intl.NumberFormat(L, {
        notation: r ? `compact` : void 0,
        maximumFractionDigits: t,
        minimumFractionDigits: t,
        useGrouping: !0
    }).format(e)
}

function oo(e, t, n) {
    let r = io(e, t, 7);
    return r && e >= 1e3 && t < 2 && (t = 2), ao(e, t, n, r)
}

function so(e, t, n) {
    let r = e.change ? ? 0,
        i = e.changePercent ? ? 0,
        a = Math.log10(t.pricescale || 100);
    return {
        price: oo(e.price ? ? 0, a),
        currency: !n && t.currency_code || ``,
        change: oo(r, a),
        changePercent: `${ao(i,2,!0)}%`,
        changePositive: r >= 0,
        name: t.name,
        decimals: a
    }
}

function co(e) {
    return ``.padEnd(e, `-`)
}
var lo = t `:host{display:contents}@media not (prefers-reduced-motion){::highlight(inc),:host(.inc){color:var(--K)}::highlight(dec),:host(.dec){color:var(--J)}}`;

function uo() {
    return typeof window.Highlight == `function` && !!CSS.highlights
}

function fo(e, t) {
    if (e.length !== t.length) return 0;
    for (let n = 0; n < e.length; n++)
        if (e.codePointAt(n) !== t.codePointAt(n)) return n;
    return -1
}

function po(e) {
    let t = e.replace(/[^0-9.-]+/g, ``);
    if (!t) return null;
    let n = +t;
    return Number.isFinite(n) ? n : null
}

function mo(e) {
    return /\d/.test(e)
}

function ho(e, t, n) {
    if (t >= n) return [];
    let r = new Range;
    return r.setStart(e, t), r.setEnd(e, n), [r]
}
const go = [`inc`, `dec`],
    _o = [new Map, new Map];

function X(e, t, n) {
    if (!uo()) return;
    let r = e === `up` ? 0 : 1,
        i = _o[r];
    n && n.length > 0 ? i.set(t, n) : i.delete(t);
    let a = [];
    for (let e of i.values()) a.push(...e);
    a.length > 0 ? CSS.highlights.set(go[r], new Highlight(...a)) : CSS.highlights.delete(go[r])
}
let vo = class extends l {
    static# e = this.styles = lo;#
    t = ``;#
    n = null;#
    r = null;#
    i = null;#
    a = null;#
    o = null;#
    s = null;
    connectedCallback() {
        super.connectedCallback(), this.#l(), this.#s = new MutationObserver(() => {
            this.#l()
        }), this.#s.observe(this, {
            subtree: !0,
            characterData: !0
        })
    }
    disconnectedCallback() {
        super.disconnectedCallback(), this.#s ? .disconnect(), this.#s = null, this.#f(), X(`up`, this), X(`down`, this)
    }#
    c = null;#
    l() {
        let e = this.getAttribute(`key`);
        e !== this.#c && (this.#c = e, this.#t = ``);
        let t = this.#d;
        if (!t) return;
        let n = t.textContent || ``,
            r = this.#t;
        if (!mo(n) || n === r) {
            this.#t = n, this.#r = null, this.#i = null;
            return
        }
        let i = fo(r, n);
        this.#r = i >= 0 ? i : null;
        let a = po(n),
            o = `up`;
        this.#n !== null && a !== null && (a < this.#n ? o = `down` : a > this.#n && (o = `up`)), this.#i = o, this.#t = n, this.#n = a, r && this.#u()
    }#
    u() {
        if (this.#f(), X(`up`, this), X(`down`, this), this.classList.remove(`inc`, `dec`), !uo() || this.#r == null) return;
        let e = this.#d;
        if (!e) return;
        let t = this.#r,
            n = e.data.length;
        if (t >= n) return;
        let r = ho(e, t, n),
            i = this.#i ? ? `up`;
        X(i, this, r);
        let a = i === `up` ? `inc` : `dec`;
        this.classList.add(a), this.#o = window.setTimeout(() => {
            this.classList.remove(`inc`, `dec`)
        }, 500), this.#a = window.setTimeout(() => {
            X(i, this)
        }, 3e3)
    }
    get# d() {
        for (let e of this.childNodes)
            if (e.nodeType === Node.TEXT_NODE) return e;
        return this.firstChild || this.append(document.createTextNode(``)), this.firstChild
    }#
    f() {
        this.#o != null && (clearTimeout(this.#o), this.#o = null), this.#a != null && (clearTimeout(this.#a), this.#a = null)
    }
    render() {
        return _ `<slot></slot>`
    }
};
vo = S([b(`tv-price-change-highlight`)], vo);
var yo = t `:host{color:var(--fb);flex-wrap:wrap;inline-size:fit-content}.horizontal,:host{display:flex;flex-direction:row;gap:6px;align-items:baseline}.stack{display:flex;flex-direction:column;align-self:start}.change{direction:ltr;transform:translateY(var(--cc))}.change,.price[data-size=small]{font-feature-settings:"tnum" on,"lnum" on;font-size:16px;font-weight:500;line-height:24px}.price[data-size=medium]{font-feature-settings:"tnum" on,"lnum" on;font-size:28px;font-weight:600;line-height:36px}.status-currency[data-size=small]{font-feature-settings:"tnum" on,"lnum" on;font-size:11px;font-weight:400;line-height:16px;letter-spacing:.4px;text-transform:uppercase}.status-currency[data-size=medium]{font-feature-settings:"tnum" on,"lnum" on;font-size:12px;font-weight:600;line-height:16px;letter-spacing:.4px;text-transform:uppercase}`;

function bo(e) {
    return e === `delayed_streaming` ? `D` : e === `endofday` ? `E` : `R`
}

function xo(e) {
    return e === `delayed_streaming` ? `var(--vb)` : e === `endofday` ? `var(--wb)` : `transparent`
}

function So(e, t) {
    return e === `endofday` ? 'End of Day' : e === `delayed_streaming` ? t.delay && t.delay > 0 ? `Quotes are delayed by ${Math.round(t.delay/60)} minutes` : 'Delayed quotes' : 'Real-time data'
}

function Co(e) {
    let t = e.delay && e.delay > 0 || e.data_status === `delayed_streaming`,
        n = e.data_status === `endofday` || e.delay === -1;
    return t ? `delayed_streaming` : n ? `endofday` : `streaming`
}
const wo = [`lp`, `ch`, `chp`];
let Z = class extends l {
    constructor(...e) {
        super(...e), this.hideCurrency = !1, this.showStatus = !1, this.size = `medium`
    }
    static# e = this.styles = yo;
    template({
        price: e,
        dataStatus: t,
        currency: n,
        changeText: r,
        statusColor: i,
        changePositive: o,
        name: s,
        dataStatusTooltip: c
    }) {
        return _ `<div class="horizontal"><div class="price" data-size=${this.size}><tv-price-change-highlight key=${s} >${e}</tv-price-change-highlight ></div> ${this.hideCurrency&&!this.showStatus?v:_`<div class=${d({"status-currency":!0,stack:this.size===`medium`})} data-size=${this.size} ><div class="status" style=${a({color:i})} ?hidden=${!this.showStatus} ${za(c)} > ${t}</div><div class="currency">${n}</div></div>`}</div><div class="change" style=${a({color:`var(${o?`--K`:`--J`})`})} > ${r}</div>`
    }#
    t() {
        return this.template({
            price: co(5),
            dataStatus: co(1),
            currency: co(3),
            changeText: co(12),
            changePositive: !0,
            statusColor: ``,
            name: ``,
            dataStatusTooltip: ``
        })
    }
    render() {
        let e = Wn([this._quote, this._symbolInfo]);
        if (!e) return this.#t();
        let [{
            lp: t,
            ch: n,
            chp: r
        }, i] = e, a = so({
            price: t,
            change: n,
            changePercent: r
        }, i, this.hideCurrency), o = Co(i);
        return this.template({
            price: a.price,
            dataStatus: bo(o),
            currency: a.currency,
            changeText: this.size === `small` ? a.changePercent : `${a.change} (${a.changePercent})`,
            changePositive: a.changePositive,
            statusColor: xo(o),
            name: a.name,
            dataStatusTooltip: So(o, i)
        })
    }
};
S([y({
    type: Boolean,
    attribute: `hide-currency`
})], Z.prototype, `hideCurrency`, void 0), S([y({
    type: Boolean,
    attribute: `show-status`
})], Z.prototype, `showStatus`, void 0), S([or(`quotes`, {
    context: {
        quoteFields: wo
    }
})], Z.prototype, `_quote`, void 0), S([I(`symbolInfo`)], Z.prototype, `_symbolInfo`, void 0), S([y({
    type: String
})], Z.prototype, `size`, void 0), Z = S([b(`tv-price-with-change`), p({
    shape: `rectangle`
})], Z);

const To = (e, t, n) => {
        let r = new Map;
        for (let i = t; i <= n; i++) r.set(e[i], i);
        return r
    },
    Eo = g(class extends o {
        constructor(e) {
            if (super(e), e.type !== s.CHILD) throw Error(`WDG-035`)
        }
        dt(e, t, n) {
            let r;
            n === void 0 ? n = t : t !== void 0 && (r = t);
            let i = [],
                a = [],
                o = 0;
            for (let t of e) i[o] = r ? r(t, o) : o, a[o] = n(t, o), o++;
            return {
                values: a,
                keys: i
            }
        }
        render(e, t, n) {
            return this.dt(e, t, n).values
        }
        update(e, [t, n, r]) {
            let a = Gt(e),
                {
                    values: o,
                    keys: s
                } = this.dt(t, n, r);
            if (!Array.isArray(a)) return this.ut = s, o;
            let c = this.ut ? ? = [],
                l = [],
                u, d, f = 0,
                p = a.length - 1,
                m = 0,
                h = o.length - 1;
            for (; f <= p && m <= h;)
                if (a[f] === null) f++;
                else if (a[p] === null) p--;
            else if (c[f] === s[m]) l[m] = N(a[f], o[m]), f++, m++;
            else if (c[p] === s[h]) l[h] = N(a[p], o[h]), p--, h--;
            else if (c[f] === s[h]) l[h] = N(a[f], o[h]), M(e, l[h + 1], a[f]), f++, h--;
            else if (c[p] === s[m]) l[m] = N(a[p], o[m]), M(e, a[f], a[p]), p--, m++;
            else if (u === void 0 && (u = To(s, m, h), d = To(c, f, p)), u.has(c[f]))
                if (u.has(c[p])) {
                    let t = d.get(s[m]),
                        n = t === void 0 ? null : a[t];
                    if (n === null) {
                        let t = M(e, a[f]);
                        N(t, o[m]), l[m] = t
                    } else l[m] = N(n, o[m]), M(e, a[f], n), a[t] = null;
                    m++
                } else Kt(a[p]), p--;
            else Kt(a[f]), f++;
            for (; m <= h;) {
                let t = M(e, l[h + 1]);
                N(t, o[m]), l[m++] = t
            }
            for (; f <= p;) {
                let e = a[f++];
                e !== null && Kt(e)
            }
            return this.ut = s, Wt(e, l), i
        }
    });
var Do = class {#
        e;#
        t;#
        n = new Map;#
        r = new Map;
        constructor(e, t = {}) {
            this.#e = e, this.#t = t.Cj ? ? !0, e.addController(this)
        }
        get uk() {
            return [...this.#n.values()]
        }
        get wk() {
            return this.#n.size > 0
        }
        hostConnected() {
            this.#e.addEventListener(j, this.#i)
        }
        hostDisconnected() {
            this.#e.removeEventListener(j, this.#i), this.#n.clear(), this.#r.clear()
        }
        rk() {
            for (let e of this.#r.values()) e();
            this.#n.clear(), this.#r.clear(), this.#e.requestUpdate()
        }#
        i = e => {
            if (!(e instanceof Ct) || e.detail.handled) return;
            let {
                consumerId: t
            } = e.detail, n = () => {
                this.#n.delete(t), this.#r.delete(t), this.#e.requestUpdate()
            };
            this.#n.set(t, {
                reason: e.detail.reason || ``,
                dataType: e.detail.dataType,
                context: e.detail.context
            }), this.#r.set(t, n), e.detail.registerRemoveSignal(n), this.#t && (e.detail.handled = !0), this.#e.requestUpdate()
        }
    },
    Oo = t `:host{display:inline-flex;align-items:center;justify-content:center;aspect-ratio:1;min-width:var(--ab);max-width:var(--ab);max-height:var(--ab);line-height:var(--kc);font-size:var(--jc);--d:var(--a) var(--b);background-color:var(--d,var(--g));--s:var(--a) var(--j);color:var(--s,var(--f));border-radius:var(--Db,100%)}@supports (color:light-dark(red,red)){:host{background-color:light-dark(var(--g),var(--b));color:light-dark(var(--f),var(--j))}}:host img{height:100%;width:100%;border-radius:var(--Db,100%)}:host(.dual){position:relative;align-items:start;justify-content:start;border-radius:0;background-color:initial}:host(.dual)>img{width:var(--yb);height:var(--yb);border-radius:50%;position:absolute}:host(.dual)>img:first-of-type{left:0;bottom:0}:host(.dual)>img:last-of-type{right:0;top:0;clip-path:var(--fc)}`;
let ko = !1;
const Ao = {
        18: [11, 16],
        20: [11, 16],
        24: [11, 16],
        28: [14, 16],
        36: [16, 16],
        48: [24, 32],
        56: [40, 40]
    },
    jo = {
        18: 12,
        20: 12,
        24: 16,
        28: 18,
        36: 24,
        48: 32,
        56: 38
    },
    Mo = {
        18: `M12 0H0v4a8 8 0 0 1 8 8h4V0Z`,
        20: `M12 0H0v6.254A8 8 0 0 1 5.746 12H12Z`,
        24: `M16 8A8 8 0 0 0 .3 6a10 10 0 0 1 9.7 9.7A8 8 0 0 0 16 8Z`,
        28: `M18 0H0v8.04A11 11 0 0 1 9.96 18H18V0Z`,
        36: `M24 0H0v10c8 0 14 6 14 14h10V0Z`,
        48: `M32 0H0v14a18 18 0 0 1 18 18h14V0Z`,
        56: `M38 0H0v16.02L1 16a21 21 0 0 1 20.98 22H38V0Z`
    };
let Q = class extends l {
    static# e = this.styles = Oo;
    constructor() {
        super(), this.size = 24, this.square = !1, new Do(this, {
            Cj: !0
        }), ko || (ko = !0, document.head.append(Object.assign(document.createElement(`link`), {
            rel: `preconnect`,
            href: `https://s3-symbol-logo.tradingview.com`
        })))
    }#
    t(e, t) {
        if (e[0]) {
            let t = e.length > 1,
                n = t ? this.size : jo[this.size];
            return this.classList.toggle(`dual`, t), _ `${Eo(e,e=>_`<img aria-hidden width=${n} src=${e} />`)}`
        }
        return _ `<div>${t?t[0].toUpperCase():``}</div>`
    }#
    n() {
        if (this.logoUrl !== void 0) return this.#t(this.logoUrl.slice(0, 2), this.symbolName ? ? ``);
        let e = Wn([this._logoUrls, this._symbolInfo]);
        if (!e) return _ `${v}`;
        let [t, n] = e, r = t ? ? [``], {
            name: i,
            type: a,
            typespecs: o,
            currency_id: s
        } = n, c = !!(a === `crypto` || o ? .includes(`crypto`)), l = s === `USD` && c;
        return this.#t(r.slice(0, l ? 1 : 2), i)
    }#
    r() {
        let e = [
            [`--ab`, `${this.size}px`],
            [`--jc`, `${Ao[this.size][0]}px`],
            [`--kc`, `${Ao[this.size][1]}px`],
            [`--Db`, this.square ? `${Math.round(this.size/8)}px` : `100%`],
            [`--yb`, `${jo[this.size]}px`],
            [`--fc`, `path("${Mo[this.size]}")`]
        ];
        for (let [t, n] of e) this.style.setProperty(t, n)
    }
    render() {
        return this.#r(), this.#n()
    }
};
S([y({
    type: Number
})], Q.prototype, `size`, void 0), S([y({
    type: Boolean
})], Q.prototype, `square`, void 0), S([y({
    attribute: !1
})], Q.prototype, `logoUrl`, void 0), S([y({
    type: String,
    attribute: `symbol-name`
})], Q.prototype, `symbolName`, void 0), S([I(`logo`)], Q.prototype, `_logoUrls`, void 0), S([I(`symbolInfo`)], Q.prototype, `_symbolInfo`, void 0), Q = S([b(`tv-symbol-logo`), p({
    shape: `circle`
})], Q);
var No = t `:host([data-hidden=true]){display:none}.status{font-feature-settings:"tnum" on,"lnum" on;font-size:12px;font-weight:600;line-height:16px;letter-spacing:.4px;text-transform:uppercase}.status[data-size=small]{font-size:10px;font-weight:600}`;

function Po(e) {
    return e === `delayed_streaming` ? `D` : e === `endofday` ? `E` : `R`
}

function Fo(e) {
    return e === `delayed_streaming` ? `var(--vb)` : e === `endofday` ? `var(--wb)` : `transparent`
}

function Io(e, t) {
    return e === `endofday` ? 'End of Day' : e === `delayed_streaming` ? t.delay && t.delay > 0 ? `Quotes are delayed by ${Math.round(t.delay/60)} minutes` : 'Delayed quotes' : 'Real-time data'
}

function Lo(e) {
    let t = e.delay && e.delay > 0 || e.data_status === `delayed_streaming`,
        n = e.data_status === `endofday` || e.delay === -1;
    return t ? `delayed_streaming` : n ? `endofday` : `streaming`
}
let Ro = class extends l {
    constructor(...e) {
        super(...e), this.size = `medium`, this.#t = !0
    }
    static# e = this.styles = No;#
    t;
    template({
        dataStatus: e,
        statusColor: t,
        dataStatusTooltip: n
    }) {
        return _ `<div class="status" data-size=${this.size} style=${a({color:t})} ${za(n)} > ${e}</div>`
    }
    render() {
        let e = Un(this._symbolInfo);
        if (e.db !== `resolved_`) return this.template({
            dataStatus: co(1),
            statusColor: `transparent`,
            dataStatusTooltip: ``
        });
        let t = e.Pb,
            n = Lo(t),
            r = (this.#t && n === `streaming`).toString();
        return this.dataset.hidden !== r && (this.dataset.hidden = r), this.template({
            dataStatus: Po(n),
            statusColor: Fo(n),
            dataStatusTooltip: Io(n, t)
        })
    }
};
S([y({
    type: String
})], Ro.prototype, `size`, void 0), S([I(`symbolInfo`)], Ro.prototype, `_symbolInfo`, void 0), Ro = S([b(`tv-symbol-status`), p({
    shape: `rectangle`
})], Ro);
var zo = t `.row{display:flex;flex-direction:row;align-items:center}.gap-4{gap:4px}.no-shrink{flex-shrink:0}.main{display:flex;flex-direction:column;gap:8px;overflow:hidden;color:var(--O)}.chart{display:block;inline-size:100%;block-size:calc(100% - var(--Jb, 0px))}.desc{text-overflow:ellipsis;overflow:hidden;white-space:nowrap;flex:0 1 auto;font-feature-settings:"tnum" on,"lnum" on;font-size:16px;font-weight:500;line-height:24px}.desc-link{background:none;border:none;padding:0;margin:0;font-family:inherit;color:inherit;text-align:start;cursor:pointer}.desc-link:hover{color:var(--H)}.desc-link:focus-visible{outline:2px solid var(--rb);outline-offset:-2px}.desc-wrap{display:flex;flex-direction:row;align-items:center;gap:4px;min-inline-size:0;flex:1}.range-desc{color:var(--kb);text-align:center;block-size:var(--Jb,0);font-feature-settings:"tnum" on,"lnum" on;font-size:12px;font-weight:400;line-height:16px}.desc,.range-desc{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}#container,#wrapper{block-size:100%}#wrapper{display:flex;flex-direction:column;justify-content:space-between;inline-size:100%;gap:14px;--xb:150px}#chart{justify-self:stretch;flex-grow:1;min-inline-size:0;min-block-size:0;block-size:100%}#info{flex-grow:0;display:flex;flex-direction:column;padding-block-start:var(--gc,4px)}:host([inline-info]) #info{flex-flow:row wrap;align-items:center;gap:4px 8px;max-inline-size:100%}#wrapper.blw-h-54 #info{flex-direction:row;align-items:center;padding-block-start:var(--gc,0)}#wrapper.blw-h-54 tv-price-with-change{flex-wrap:nowrap}#wrapper.blw-h-54 #chart{--xb:100px}:host([inline-info]) #info>*{flex-shrink:0}:host([inline-info]) #info>tv-price-with-change{inline-size:max-content}#container.blw-h-100:not(.blw-h-70) tv-price-with-change{flex-direction:column;gap:0;--cc:-2px}#wrapper>#chart:only-child{align-self:stretch}#container.blw-h-100 #wrapper{flex-direction:row;align-items:center;gap:30px}#container.blw-h-100.abv-w-250 #info{flex-grow:1}#container.blw-h-100.abv-w-250 #chart{max-inline-size:var(--xb)}#chart[data-stretch]{max-inline-size:none!important}#chart[data-show-time-range]{--Jb:16px}tv-symbol-status{align-self:start}`;
const Bo = {
    Area: () =>
        import (`./chunks/ERUskGiQ-U.js`),
    Baseline: () =>
        import (`./chunks/Kp31ALb-SC.js`),
    Line: () =>
        import (`./chunks/lq0FHEkokM.js`),
    Candlestick: () =>
        import (`./chunks/ERUskGiQ-U.js`)
};

function Vo(e) {
    Bo[e] ? .()
}

function Ho(e) {
    let t = e.hideLogo ? v : _ `<tv-symbol-logo size="24" ${J()}></tv-symbol-logo>`,
        n = e.showDescription ? e.description : e.name;
    return _ `<div id="info" class="gap-4 no-shrink"><div class="row gap-4">${t} ${_`<div class="desc-wrap"> ${e.linkName?_`<button class="desc desc-link" ${J()} @click=${Na} > ${n}</button>`:_`<div class="desc" ${J()}>${n}</div>`} <tv-symbol-status ${J()} size="small"></tv-symbol-status> ${e.hideMarketStatus?v:_`<tv-market-status-text ${J()} hide-text ?hide-open=${e.hideOpenMarketStatus} ></tv-market-status-text>`}</div>`}</div> ${_`<tv-price-with-change ?hide-currency=${e.hideCurrency} size="small" ${J()} ></tv-price-with-change>`}</div>`
}
const Uo = [`blw-h-54`].map(e => Ma(e)),
    Wo = [`blw-h-54`, `blw-h-70`, `blw-h-100`, `abv-w-250`, `blw-w-335`, `blw-w-375`].map(e => Ma(e));
let $ = class extends l {
    constructor(...e) {
        super(...e), this.showTimeRange = !1, this.showLastUpdate = !1, this.type = `Area`, this.hideChart = !1, this.hideCurrency = !1, this.hideMarketStatus = !1, this.hideOpenMarketStatus = !1, this.showTimeScale = !1, this.allowStretch = !1, this.showDescription = !1, this.linkName = !1, this.hideLogo = !1, this.hideInfo = !1, this.inlineInfo = !1, this._chartSeriesVisible = !0, this.#t = null, this.#r = null, this.#o = e => {
            this._chartSeriesVisible = e.detail.visible
        }, this._chartOptions = {
            handleScroll: !1,
            handleScale: !1,
            timeScale: {
                visible: this.showTimeScale,
                rightOffset: 0,
                borderVisible: !1,
                timeVisible: !0
            },
            crosshair: {
                mode: 2
            },
            rightPriceScale: {
                visible: !1
            }
        }, this.#c = !1, this._chartReady = !1, this.lastUpdate = void 0, this.#u = e => {
            this.lastUpdate = e.detail.time, e.stopPropagation()
        }
    }
    static# e = this.styles = zo;#
    t;#
    n(e) {
        if (!e && this.#t) {
            this.#t = null;
            return
        }
        this.#t = new ia(this, {
            target: e,
            queries: Wo
        })
    }#
    r;#
    i(e) {
        if (!e && this.#r) {
            this.#r = null;
            return
        }
        this.#r = new ia(this, {
            target: e,
            queries: Uo
        })
    }#
    a() {
        return this.hideInfo ? v : Ho({
            name: this._name,
            description: this._description,
            showDescription: this.showDescription,
            hideCurrency: this.hideCurrency,
            hideMarketStatus: this.hideMarketStatus,
            hideOpenMarketStatus: this.hideOpenMarketStatus,
            linkName: this.linkName,
            hideLogo: this.hideLogo
        })
    }#
    o;#
    s;#
    c;#
    l() {
        if (this.showLastUpdate) {
            if (!this.lastUpdate || typeof this.lastUpdate != `number`) return ``;
            let e = new Date(this.lastUpdate).toLocaleDateString(L, {
                month: `short`,
                day: `numeric`,
                year: `numeric`
            });
            return `Last update: ${e}`
        }
        let e = Wn([this._currentTimeFrame, this._current_session]);
        if (!e) return ``;
        let [t, n] = e;
        return Go(t, n)
    }#
    u;
    connectedCallback() {
        super.connectedCallback(), this.#d()
    }#
    d() {
        this.hideChart || this.#c || (this.#c = !0, Vo(this.type), ne(this, Promise.resolve().then(() => Ta).then(e => {
            this.#s = e, this._chartReady = !0
        }), `chart-load`))
    }
    willUpdate(e) {
        e.has(`hideChart`) && this.#d(), e.has(`showTimeScale`) && (this._chartOptions = ja(this._chartOptions, {
            timeScale: {
                visible: this.showTimeScale
            }
        }))
    }
    render() {
        let e = (this.showLastUpdate || this.showTimeRange) && !this.showTimeScale;
        return _ `<div id="container" ${nn(this.#n)}><div id="wrapper" class="main" ${nn(this.#i)} > ${this.#a()} ${this.hideChart?v:_`<div id="chart" ?data-stretch=${this.allowStretch||this.hideInfo} ?data-show-time-range=${e} ${J()} ><div class="chart" style="flex-grow: 1"> ${this._chartReady&&this.#s?_`<lwc-switchable-chart .type=${this.type} no-auto-fit use-smart-tickmarks use-quote-color .seriesPlugins=${this.hideInfo?this.#s.chartOnlySeriesPluginFactories:this.#s.seriesPluginFactories} .options=${this._chartOptions} .seriesOptions=${this.#s.seriesOptions} @lwc-series-visible=${this.#o} .emitLastEvent=${this.showLastUpdate} @tv-chart-last-update=${this.#u} ></lwc-switchable-chart>`:v}</div><div ${J()} class="range-desc"> ${e&&this._chartSeriesVisible?this.#l():``}</div></div>`}</div></div>`
    }
};
S([y({
    type: Boolean,
    attribute: `show-time-range`
})], $.prototype, `showTimeRange`, void 0), S([y({
    type: Boolean,
    attribute: `show-last-update`
})], $.prototype, `showLastUpdate`, void 0), S([y({
    type: String
})], $.prototype, `type`, void 0), S([y({
    type: Boolean,
    attribute: `hide-chart`
})], $.prototype, `hideChart`, void 0), S([y({
    type: Boolean,
    attribute: `hide-currency`
})], $.prototype, `hideCurrency`, void 0), S([y({
    type: Boolean,
    attribute: `hide-market-status`
})], $.prototype, `hideMarketStatus`, void 0), S([y({
    type: Boolean,
    attribute: `hide-open-market-status`
})], $.prototype, `hideOpenMarketStatus`, void 0), S([y({
    type: Boolean,
    attribute: `show-time-scale`
})], $.prototype, `showTimeScale`, void 0), S([y({
    type: Boolean,
    attribute: `allow-stretch`
})], $.prototype, `allowStretch`, void 0), S([y({
    type: Boolean,
    attribute: `show-description`
})], $.prototype, `showDescription`, void 0), S([y({
    type: Boolean,
    attribute: `link-name`
})], $.prototype, `linkName`, void 0), S([y({
    type: Boolean,
    attribute: `hide-logo`
})], $.prototype, `hideLogo`, void 0), S([y({
    type: Boolean,
    attribute: `hide-info`
})], $.prototype, `hideInfo`, void 0), S([y({
    type: Boolean,
    attribute: `inline-info`,
    reflect: !0
})], $.prototype, `inlineInfo`, void 0), S([I(`context/timeFrame`, {
    emitLoadingEvents: !1
})], $.prototype, `_currentTimeFrame`, void 0), S([I(`symbolInfo/name`, {
    loadingPlaceholder: ``.padEnd(5, `\xA0`)
})], $.prototype, `_name`, void 0), S([I(`symbolInfo/description`, {
    loadingPlaceholder: ``.padEnd(5, `\xA0`)
})], $.prototype, `_description`, void 0), S([I(`quote/current_session`)], $.prototype, `_current_session`, void 0), S([x()], $.prototype, `_chartSeriesVisible`, void 0), S([x()], $.prototype, `_chartOptions`, void 0), S([x()], $.prototype, `_chartReady`, void 0), S([x()], $.prototype, `lastUpdate`, void 0), $ = S([b(`tv-ticker-chart-item`)], $);

function Go(e, t) {
    if (e === `ALL`) return 'All time';
    if (e === `YTD`) return 'Year to date';
    if (e === `LASTSESSION`) return t === `market` ? 'Today' : 'Last Session';
    let n = ki(e),
        r = n.to - n.from,
        i = Math.round(r / (3600 * 24));
    if (i <= 2) return 'Today';
    if (i >= 7 && i <= 8) return 'This week';
    if (i > 27 && i <= 32) return 'This month';
    if (i > 32 && i <= 363) {
        let e = Ko(Math.round(i / 30), `month`);
        return `Past ${e}`
    }
    if (i > 363 && i <= 367) return 'Previous year';
    let a = Ko(Math.round(i / 365), `year`);
    return `Past ${a}`
}

function Ko(e, t) {
    return new Intl.NumberFormat(L, {
        style: `unit`,
        unit: t,
        unitDisplay: `long`
    }).format(e)
}
var qo = t `tv-error-boundary:not([has-error]):hover{position:relative;cursor:pointer}tv-error-boundary:not([has-error]):hover:before{content:"";position:absolute;inset:-8px;background-color:var(--R);border-radius:2px}`;
let Jo = class extends l {
    constructor(...e) {
        super(...e), this.interval = `5`, this.#t = () => {
            let e = new Be({
                Tb: `symbol`
            });
            this.dispatchEvent(e)
        }, this.#n = Ti({
            lh: {
                Bj: 'Change time frame',
                nj: e => () => {
                    let t = Ei(e),
                        n = t.length > 0 ? t[0] : `6M`;
                    this.timeFrame = n === `1M` ? `ALL` : `6M`
                }
            }
        })
    }
    static# e = this.styles = qo;#
    t;#
    n;
    yj() {
        return {
            Vj: this.chartOnly ? 0 : 12
        }
    }
    render() {
        return _ `<tv-error-boundary .overlay=${this.#n}><tv-skeleton spinner="true"><tv-ticker-chart-item @click=${this.#t} ?show-time-range=${this.showTimeRange} ?hide-market-status=${this.hideMarketStatus} .type=${this.lineChartType} ?show-time-scale=${this.showTimeScale} ?hide-info=${this.chartOnly} hide-open-market-status ></tv-ticker-chart-item></tv-skeleton></tv-error-boundary>`
    }
};
S([ir({
    key: B,
    derived: Mi
})], Jo.prototype, `interval`, void 0), Jo = S([wi(Ji)], Jo), bn(Jo, `tv-mini-chart`, si, fr({
    Xj: !0
}), yi(), {
    ic: {
        padding: 12
    }
});
export {
    L as a, $t as c, Lt as d, Ft as f, O as g, Le as h, ki as i, nn as l, Tt as m, ja as n, lr as o, Et as p, ia as r, sr as s, Ma as t, Qt as u
};
/*! For license information please see tv-mini-chart.js.LEGAL.txt */