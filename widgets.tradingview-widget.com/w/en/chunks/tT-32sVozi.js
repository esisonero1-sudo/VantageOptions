import {
    n as e,
    t
} from "./Xk960qjZTY.js";
import {
    t as n
} from "./9fdhbebCfg.js";
var r = class {#
        e = new Map;#
        t;#
        n;#
        r = !1;
        constructor(e) {
            this.#n = e
        }
        Ra(e, t) {
            this.#e.set(e, t), this.#t || (document.addEventListener(`visibilitychange`, this.#o), this.#i())
        }
        xa(e, t, n) {
            return n && this.Ra(e, async () => {
                let r = await t();
                this.Ia(e) && n(r)
            }), t()
        }
        Ia(e) {
            return this.#e.has(e)
        }
        eb(e) {
            this.#e.delete(e) && !this.#e.size && this.b()
        }
        b() {
            this.#e.clear(), this.#t && (clearInterval(this.#t), this.#t = void 0, document.removeEventListener(`visibilitychange`, this.#o)), this.#r = !1
        }#
        i() {
            clearInterval(this.#t), this.#t = setInterval(this.#a, this.#n())
        }#
        a = () => {
            if (this.#r = document.hidden, !this.#r)
                for (let e of this.#e.values()) e().catch(() => {})
        };#
        o = () => {
            this.#r && !document.hidden && (this.#i(), this.#a())
        }
    },
    i = class {#
        e = new Map;
        _getOrLoadPack(e) {
            let t = this.#e.get(e);
            return t || (t = this.loadPack(e), this.#e.set(e, t)), t
        }
        async resolveSymbol(e) {
            return (await this._getOrLoadPack(e)).symbolInfo
        }
        async getLogo(e, t) {
            return (await this._getOrLoadPack(e)).logos[t]
        }
        async getBars(e, t, n, r) {
            let i = await this._getOrLoadPack(e),
                a = i.bars.historical[t];
            if (!a) throw Error(r ? `permission denied` : `unsupported resolution: ${e}, ${t};try: [${i.bars.intervals.join(`,`)}]`);
            let {
                bars: o
            } = a, {
                barDataFormat: s
            } = i.metainfo;
            return s.length === 2 ? o.map(([e, t]) => ({
                time: e,
                open: t,
                high: t,
                low: t,
                close: t,
                volume: NaN
            })) : s.length === 6 ? o.map(([e, t, n, r, i, a]) => ({
                time: e,
                open: t,
                high: n,
                low: r,
                close: i,
                volume: a
            })) : []
        }
        async getQuote(e) {
            return (await this._getOrLoadPack(e)).quoteSnapshot
        }
        async getSymbolScreener(e) {
            return (await this._getOrLoadPack(e)).scannerSnapshot
        }
    };
const a = [`gdp`, `gdg`, `intr`, `iryy`, `ur`];
var o = class extends i {
    constructor(e) {
        super(), this.id = `economic`, this.baseUrl = `https://widgets.tradingview-widget.com/data/economic/`, this.intervals = [`1M`, `12M`], e && (this.baseUrl = e)
    }
    capture(e) {
        return e.split(`:`)[0].toUpperCase() === `ECONOMICS`
    }
    async loadPack(e) {
        let t = e.split(`:`)[1],
            n = t.slice(0, 2),
            r = t.slice(2).toLowerCase();
        if (!a.includes(r)) throw Error(`permission denied`);
        let i = new URL(`countries/${n}/${r}.json`.toLowerCase(), this.baseUrl),
            o = await fetch(i);
        if (o.ok) return o.json();
        throw Error(`Unable to load country data`)
    }
};

function s(e) {
    return typeof e == `string` ? e : `=${JSON.stringify(e)}`
}

function c() {
    return Math.round(Math.random() * 1e4).toString(36)
}

function l(e) {
    let t = c(),
        n = 1;
    return () => [e, t, n++].join(`_`)
}
var u = class extends Error {
    constructor() {
        super(`destroyed`), this.name = `ChartSessionDestroyedError`
    }
};
const d = l(`cs`),
    f = l(`sds_sym`),
    ee = l(`sds`);
var p = class {#
    e;#
    t;#
    n;#
    r = void 0;#
    i;#
    a;#
    o = 0;#
    s = void 0;#
    c = !1;#
    l;#
    u;#
    d = new Map;#
    f = new Map;#
    p = new Map;#
    m = new Map;#
    h = new Set;#
    g = new Map;
    constructor(e, n, r) {
        this.#e = e, this.#t = s(n), this.#n = d(), this.#i = f(), this.#l = r ? .W ? ? !1, this.#a = this.#e.V(this.#x), this.#e.c(`chart_create_session`, [this.#n, r ? .jb || `widget`]), this.#e.c(`switch_timezone`, [this.#n, r ? .pb || `exchange`]), this.#e.c(`set_future_tickmarks_mode`, [this.#n, r ? .kb || `full_single_session`]), this.#u = t(), this.#u.promise.catch(() => {}), this.#e.c(`resolve_symbol`, [this.#n, this.#i, this.#t])
    }#
    _() {
        this.#a ? .(), this.#d.clear(), this.#g.clear(), this.#u.reject(new u)
    }
    b() {
        this.#e.c(`chart_delete_session`, [this.#n]), this.#_()
    }
    sa() {
        this.#c = !0, this.#_()
    }
    async db() {
        return this.#u.promise
    }
    bb(e, t) {
        let n = `${e}_${JSON.stringify(t)}`,
            r = this.#f.get(n);
        return this.#s !== void 0 && r !== this.#s
    }
    async ha(e, n, r) {
        if (this.#c) throw Error(`chart session closed`);
        let i = `${e}_${JSON.stringify(n)}`,
            a = this.#f.get(i);
        if (a && a === this.#s) {
            if (this.#y(a, r), this.#h.has(a)) return this.#v(a);
            let e = this.#d.get(a);
            if (e && this.#o) return e.promise
        }
        this.#s = `t_${++this.#o}`, this.#f.set(i, this.#s), this.#p.set(this.#s, []), this.#y(this.#s, r);
        let o = t();
        return this.#d.set(this.#s, o), this.#r === void 0 ? (this.#r = ee(), this.#e.c(`create_series`, [this.#n, this.#r, this.#s, this.#i, e, 300, n])) : this.#e.c(`modify_series`, [this.#n, this.#r, this.#s, this.#i, e, n]), o.promise
    }#
    v(e) {
        let t = this.#p.get(e),
            n = this.#m.get(e);
        if (!t || !n) return t;
        let [r, i] = n, a = t.findIndex(e => e.i >= r);
        if (a === -1) return [];
        let o = t.findLastIndex(e => e.i <= i);
        return o === -1 || o < a ? [] : t.slice(a, o + 1)
    }#
    y(e, t) {
        t && (this.#g.has(e) || this.#g.set(e, []), this.#g.get(e).push(t))
    }#
    b(e) {
        this.#u.reject(e);
        for (let [t, n] of this.#d) n.reject(e);
        this.#g.clear(), this.#c = !0
    }#
    x = t => {
        if (t.data[0] === this.#n && !this.#c) switch (t.name) {
            case `symbol_resolved`:
                {
                    if (t.data[1] !== this.#i) break;
                    let e = t.data[2];
                    if (this.#l && e.type === `bond`) {
                        this.#b(`permission denied`);
                        break
                    }
                    this.#u.resolve(e);
                    break
                }
            case `symbol_error`:
                t.data[1] === this.#i && this.#b(t.data[2]);
                break;
            case `timescale_update`:
            case `du`:
                for (let n in t.data[1]) {
                    let r = t.data[1][n],
                        i = r.s.map(e => ({
                            i: e.i,
                            time: m(e.v[0]),
                            open: m(e.v[1]),
                            high: m(e.v[2]),
                            low: m(e.v[3]),
                            close: m(e.v[4]),
                            volume: m(e.v[5] || NaN)
                        })),
                        a = r.t,
                        o = e(i, this.#p.get(a) ? ? []);
                    if (this.#p.set(a, o), this.#h.has(a)) {
                        let e = this.#g.get(a) || [];
                        for (let t of e)
                            for (let e of i) t(e)
                    }
                }
                break;
            case `series_completed`:
                {
                    let e = t.data[3],
                        n = this.#v(e);this.#h.add(e);
                    let r = this.#d.get(e);n && r && r.resolve(n || []),
                    setTimeout(() => {
                        this.#d.delete(e)
                    });
                    break
                }
            case `series_error`:
                {
                    let e = t.data[2];this.#d.get(e) ? .reject(t.data[3]),
                    this.#p.delete(e);
                    break
                }
            case `series_timeframe`:
                {
                    let e = t.data[2],
                        n = t.data;this.#m.set(e, [n[3], n[4], n[5], n[6]]);
                    break
                }
        }
    }
};

function m(e) {
    return e >= 1e100 ? NaN : e
}
let h = !1;

function g(e) {
    h = e
}

function te(...e) {
    h && console.log(...e)
}

function _(...e) {
    h && console.error(...e)
}
let ne = 0;

function re() {
    return `managed_cs_${ne++}`
}
var v = class {#
        e;#
        t;#
        n;#
        r;#
        i;#
        a;#
        o;
        constructor(e, t, n, r, i) {
            this.id = re(), this.ticker = e, this.#i = t, this.#r = i, this.underlyingChartSession = new p(this.#i, this.ticker, this.#r), this.#a = n, this.#e = r || `initializing`, this.#t = new Map, this.#c()
        }#
        s() {
            this.underlyingChartSession.b(), this.underlyingChartSession = new p(this.#i, this.ticker, this.#r)
        }#
        c() {
            this.#o = e => {
                for (let [t, n] of this.#t.entries())
                    if (n.I) try {
                        n.I(e)
                    } catch (e) {
                        _(`[ManagedChartSession ${this.id}] Error in updatesCallback on ticker ${this.ticker}:`, e)
                    }
            }
        }#
        l() {
            for (let e of this.#t.values())
                if (e.I) return !0;
            return !1
        }#
        u() {
            this.#e === `broken` || this.#e === `destroying` || this.#e === `destroyed` || (this.#t.size === 0 ? (this.#e = `orphaned`, this.#a.ja(this)) : this.#e = this.#l() ? `active_streaming` : `active_no_callbacks`)
        }
        async E(e, t, n, r, i) {
            if (this.#e === `broken` || this.#e === `destroying`) throw Error(`[ManagedChartSession ${this.id}] Session for ${this.ticker} is ${this.#e} and cannot process new requests.`);
            return this.#a.J(this), this.currentInterval = t, this.currentTimeframe = n, this.currentStreamKey = C(this.ticker, t, n), this.#t.set(e, {
                I: r
            }), this.#u(), this.#n = i.Xa(this.ticker, async () => {
                try {
                    this.underlyingChartSession.bb(t, n) && this.#s();
                    let e = this.#l() ? this.#o : void 0,
                        r = await this.underlyingChartSession.ha(t, n, e);
                    return this.#t.size > 0 && !this.#l() && (this.#e = `active_no_callbacks`), r
                } catch (e) {
                    throw _(`[ManagedChartSession ${this.id}] Error during getData for ${this.ticker} ${this.currentStreamKey}:`, e), this.U(), e
                }
            }), this.#n.then(() => {
                this.#t.has(e) && !this.#l() && this.#e !== `orphaned` && this.#e !== `broken` && (this.#e = `active_no_callbacks`)
            }).catch(() => {}), this.#n
        }
        async ca(e, t) {
            if (this.#e === `broken` || this.#e === `destroying`) throw Error(`[ManagedChartSession ${this.id}] Session for ${this.ticker} is ${this.#e}.`);
            if (!this.#n) throw _(`[ManagedChartSession ${this.id}] addConsumer called but no lastDataPromise for ${this.ticker}. This indicates a logic error.`), Error(`WDG-062`);
            this.#t.set(e, {
                I: t
            });
            let n = this.#l();
            return this.#u(), t && !n && this.#e, this.#n
        }
        na(e) {
            this.#t.delete(e) && this.#u()
        }
        async y() {
            for (;;) {
                let e = this.underlyingChartSession;
                try {
                    return await e.db()
                } catch (t) {
                    if (t instanceof u && e !== this.underlyingChartSession && this.#e !== `destroying` && this.#e !== `destroyed`) continue;
                    throw this.U(), t
                }
            }
        }
        U() {
            this.#e !== `broken` && this.#e !== `destroying` && this.#e !== `destroyed` && (this.#e = `broken`, this.#a.Da(this))
        }
        q() {
            return this.#e
        }
        w() {
            if (this.#e === `destroying` || this.#e === `destroyed` || (this.underlyingChartSession.sa(), this.underlyingChartSession = new p(this.#i, this.ticker, this.#r), this.currentInterval === void 0 || this.currentTimeframe === void 0 || this.#t.size === 0)) return;
            let e = this.#l() ? this.#o : void 0;
            this.#n = this.underlyingChartSession.ha(this.currentInterval, this.currentTimeframe, e), this.#n.catch(() => this.U())
        }
        b(e) {
            this.#e === `destroying` || this.#e === `destroyed` || (this.#e = `destroying`, this.#a.J(this), this.underlyingChartSession.b(), this.#t.clear(), this.#n = void 0, this.#e = `destroyed`, this.#a.Ea(this))
        }
    },
    y = class {#
        e;#
        t = 0;#
        n = [];#
        r = new Map;#
        i = new Map;
        constructor(e) {
            this.#e = e
        }
        async Xa(e, t) {
            this.#t >= this.#e && await new Promise(e => this.#n.push(e)), this.#t++, this.#r.get(e) && await new Promise(t => {
                let n = this.#i.get(e) ? ? [];
                n.push(t), this.#i.set(e, n)
            }), this.#r.set(e, !0);
            try {
                return await t()
            } finally {
                this.#t--, this.#r.delete(e), this.#n.length > 0 && this.#n.shift()();
                let t = this.#i.get(e);
                if (t && t.length > 0) {
                    let n = t.shift();
                    n && n(), t.length === 0 && this.#i.delete(e)
                }
            }
        }
    },
    b = class {#
        e = [];#
        t;#
        n;#
        r = [];#
        i = null;#
        a;#
        o = 0;
        constructor(e = 99, t = 1e4, n = null) {
            this.#t = e, this.#n = t, this.#a = n
        }
        async ba() {
            let e = Date.now();
            if (this.#e = this.#e.filter(t => e - t < this.#n), this.#e.length < this.#t && (this.#a === null || this.#o < this.#a)) {
                this.#e.push(e), this.#o++;
                return
            }
            await new Promise(e => {
                this.#r.push(e), this.#s()
            })
        }#
        s() {
            if (this.#i || this.#e.length === 0) return;
            let e = Date.now(),
                t = this.#e[0],
                n = Math.max(0, this.#n - (e - t));
            this.#i = setTimeout(() => {
                this.#i = null, this.G()
            }, n)
        }
        G() {
            let e = Date.now();
            for (this.#e = this.#e.filter(t => e - t < this.#n), this.#o > 0 && this.#o--; this.#e.length < this.#t && this.#r.length > 0 && (this.#a === null || this.#o < this.#a);) {
                this.#e.push(Date.now()), this.#o++;
                let e = this.#r.shift();
                e && e()
            }
            this.#r.length > 0 && this.#s()
        }
    },
    x = class {#
        e = new Map;
        ab(e, t, n) {
            this.ea(e), this.#e.set(e, setTimeout(() => {
                this.#e.delete(e), n()
            }, t))
        }
        ea(e) {
            let t = this.#e.get(e);
            t !== void 0 && (clearTimeout(t), this.#e.delete(e))
        }
        ua() {
            for (let e of this.#e.values()) clearTimeout(e);
            this.#e.clear()
        }
    },
    S = class {#
        e;#
        t;#
        n;#
        r;#
        i;#
        a;#
        o;#
        s = new Set;#
        c;
        constructor(e, t, n = 1e4, r = 99, i = 1e4, a = 10) {
            this.#e = e, this.#c = t, this.#o = n, this.#t = new b(r, i, 10), this.#n = new y(a), this.Z = new x, this.#r = new Map, this.#i = new Map, this.#a = new Map
        }
        async y(e) {
            if (this.#r.has(e)) return this.#r.get(e);
            let t = (async () => {
                let t;
                for (let n of this.#i.values())
                    if (n.ticker === e) {
                        t = n;
                        break
                    }
                if (!t) {
                    let n = this.#a.get(e);
                    n && n.length > 0 && (t = n[0])
                }
                let n = this.#u(e);
                if (n && (t = await n), t) return t.y();
                let {
                    resolve: r,
                    reject: i
                } = this.#l(e);
                await this.#t.ba();
                let a;
                try {
                    return a = new v(e, this.#e, this, `orphaned`, this.#c), this.ja(a), r(a), await a.y()
                } catch (e) {
                    throw a && a.q() !== `destroyed` && a.b(`WDG-063`), i(), e
                } finally {
                    this.#t.G()
                }
            })();
            return this.#r.set(e, t), t.catch(() => {
                this.#r.get(e) === t && this.#r.delete(e)
            }), t
        }
        async Ua(e, t, n, r, i) {
            let a = C(t, n, r);
            if (this.#i.has(a)) return this.#i.get(a).ca(e, i);
            let o = this.#a.get(t) || [],
                s = o.findIndex(e => e.currentInterval === n && JSON.stringify(e.currentTimeframe) === JSON.stringify(r) && e.q() === `orphaned`);
            if (s !== -1) {
                let c = o.splice(s, 1)[0];
                return o.length === 0 && this.#a.delete(t), this.#i.set(a, c), c.E(e, n, r, i, this.#n)
            }
            if (o.length > 0) {
                let s = o.shift();
                return o.length === 0 && this.#a.delete(t), this.#i.set(a, s), s.E(e, n, r, i, this.#n)
            }
            let c = this.#u(t, a);
            if (c) {
                let t = await c,
                    a = t.q();
                if (a === `orphaned`) return t.E(e, n, r, i, this.#n);
                if (a === `active_no_callbacks` || a === `active_streaming`) return t.ca(e, i)
            }
            let {
                resolve: l,
                reject: u
            } = this.#l(t);
            await this.#t.ba();
            let d;
            try {
                if (d = new v(t, this.#e, this, void 0, this.#c), this.#i.set(a, d), !this.#r.has(t)) {
                    let e = d.y();
                    this.#r.set(t, e), e.catch(() => {
                        this.#r.get(t) === e && this.#r.delete(t)
                    })
                }
                let o = d.E(e, n, r, i, this.#n);
                return l(d), this.#t.G(), o
            } catch (e) {
                throw this.#t.G(), d && (d.q() !== `broken` && d.q() !== `destroyed` && d.b(`WDG-064`), this.#i.delete(a)), u(), e
            }
        }
        L(e, t, n, r) {
            let i = C(t, n, r),
                a = this.#i.get(i);
            if (a) {
                a.na(e);
                return
            }
            let o = this.#a.get(t) || [];
            for (let t of o)
                if (t.currentStreamKey === i) {
                    t.na(e);
                    return
                }
        }
        ja(e) {
            if (e.q() !== `orphaned`) return;
            e.currentStreamKey && this.#i.delete(e.currentStreamKey);
            let t = this.#a.get(e.ticker) || [];
            t.some(t => t.id === e.id) || (t.push(e), this.#a.set(e.ticker, t)), this.Z.ab(`orphan_${e.id}`, this.#o, () => {
                this.Ca(e)
            })
        }
        Ca(e) {
            let t = this.#a.get(e.ticker);
            if (t) {
                let n = t.findIndex(t => t.id === e.id);
                n !== -1 && (t.splice(n, 1), t.length === 0 && this.#a.delete(e.ticker))
            }
            e.q() === `orphaned` && e.b(`Orphan timeout expired`)
        }
        J(e) {
            this.Z.ea(`orphan_${e.id}`)
        }
        Da(e) {
            this.J(e), e.currentStreamKey && this.#i.delete(e.currentStreamKey);
            let t = this.#a.get(e.ticker);
            if (t) {
                let n = t.findIndex(t => t.id === e.id);
                n !== -1 && (t.splice(n, 1), t.length === 0 && this.#a.delete(e.ticker))
            }
            e.q() !== `destroying` && e.q() !== `destroyed` && e.b(`Session reported as broken`)
        }
        Ea(e) {
            e.currentStreamKey && this.#i.get(e.currentStreamKey) ? .id === e.id && this.#i.delete(e.currentStreamKey);
            let t = this.#a.get(e.ticker);
            if (t) {
                let n = t.findIndex(t => t.id === e.id);
                n !== -1 && (t.splice(n, 1), t.length === 0 && this.#a.delete(e.ticker))
            }
        }
        w() {
            for (let e of this.#i.values()) e.w();
            for (let e of this.#a.values())
                for (let t of e) t.w()
        }
        b() {
            this.Z.ua();
            for (let e of this.#i.values()) e.b(`Manager shutting down`);
            this.#i.clear();
            for (let e of this.#a.values())
                for (let t of e) t.b(`Manager shutting down`);
            this.#a.clear(), this.#r.clear()
        }#
        l(e, n) {
            let {
                promise: r,
                resolve: i,
                reject: a
            } = t();
            r.finally(() => {
                this.#s.delete(o)
            });
            let o = {
                ticker: e,
                promise: r,
                streamKey: n
            };
            return this.#s.add(o), {
                resolve: i,
                reject: a
            }
        }#
        u(e, t) {
            let n = [...this.#s.values()].find(n => n.ticker === e && (!t || n.streamKey === void 0 || t === n.streamKey));
            return n ? (n && t && (n.streamKey = t), n.promise) : null
        }
    };

function C(e, t, n) {
    let r = typeof n == `object` ? JSON.stringify(n) : String(n);
    return `${e}_${String(t)}_${r}`
}
const ie = {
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
};

function ae(e) {
    return !!(typeof e == `object` && e.protocol && e.session_id)
}
var oe = class {#
    e;#
    t = new Set;
    constructor(e) {
        this.#e = e, this.#e.A(this.#n.bind(this))
    }
    c(e, t) {
        let n = JSON.stringify({
            m: e,
            p: t
        });
        this.#e.oa(n)
    }
    V(e) {
        return this.#t.add(e), () => this.#t.delete(e)
    }
    b() {
        this.#t.clear()
    }#
    n(e) {
        switch (e.type) {
            case `message`:
                this.#r(e.data);
                break;
            case `open`:
                break;
            case `close`:
            case `error`:
                this.#i({
                    name: `connection_closed`,
                    data: []
                });
                break
        }
    }#
    r(e) {
        let t;
        try {
            t = JSON.parse(e)
        } catch {
            return
        }
        if (ae(t)) {
            this.#i({
                name: `connection_metainfo`,
                data: [t]
            });
            return
        }!t.m || !Array.isArray(t.p) || this.#i({
            name: t.m,
            data: t.p
        })
    }#
    i(e) {
        for (let t of this.#t) t(e)
    }
};
const w = `currency-logoid`,
    se = [`logo`, w];

function T(e, t) {
    return `https://s3-symbol-logo.tradingview.com/${e}${t===`big`?`--big`:``}.svg`
}

function ce(e, t = `medium`) {
    if (!e.logo) return e[w] ? [T(e[w], t)] : [];
    let {
        style: n,
        logoid: r
    } = e.logo;
    if (n === `single`) return [T(r, t)];
    let i = e.logo.logoid2;
    return [r && T(r, t), i && T(i, t)].filter(Boolean)
}

function E(e, t) {
    return ce(e, t)
}

function le(e) {
    return e.full_name ? .includes(`_EOD:`) && (e.data_status = `endofday`), e
}
const D = `/public/news-flow/v2/news`,
    ue = {
        Qa: 5 * 6e4
    },
    O = {
        stocks: `stock`,
        crypto: `crypto`,
        forex: `forex`,
        indices: `index`,
        futures: `futures`
    };

function k(e, t) {
    let n = (e.type ? ? `top-stories`) === `top-stories`,
        r = [`lang:${e.language}`, `provider:tradingview`];
    n && r.push(`priority:top_stories`);
    let i = e.market && Object.hasOwn(O, e.market) ? O[e.market] : void 0;
    e.symbol ? r.push(`symbol:${e.symbol}`) : i && (r.push(`market:${i}`), i === `stock` && n && r.push(`tag:overview`));
    let a = new URL(t ? `${t}/tv-news-proxy${D}` : `https://news-mediator.tradingview.com${D}`);
    a.searchParams.set(`client`, `widget_embedded`), a.searchParams.set(`user_prostatus`, `non_pro`);
    for (let e of r.sort()) a.searchParams.append(`filter`, e);
    return a
}

function A(e) {
    return typeof e == `object` && !!e
}

function j(e) {
    return typeof e == `string` && e ? `https://s3-symbol-logo.tradingview.com/${e}.svg` : void 0
}

function M(e) {
    let t = A(e.logo) ? e.logo : void 0;
    return (t ? [j(t.logoid), t.style === `pair` && j(t.logoid2)] : [j(e.logoid) ? ? j(e[`base-currency-logoid`]), !e.logoid && j(e[`currency-logoid`])]).filter(e => !!e).slice(0, 2)
}

function N(e) {
    return Array.isArray(e) ? e.filter(e => A(e) && typeof e.symbol == `string`).map(e => ({
        symbol: e.symbol,
        logoUrls: M(e)
    })) : []
}

function P(e) {
    if (!A(e) || !Array.isArray(e.items)) return [];
    let t = [];
    for (let n of e.items) !A(n) || typeof n.title != `string` || typeof n.storyPath != `string` || !n.storyPath.startsWith(`/`) || typeof n.published != `number` || t.push({
        id: typeof n.id == `string` ? n.id : n.storyPath,
        headline: n.title,
        path: n.storyPath,
        published: n.published,
        symbols: N(n.relatedSymbols)
    });
    return t
}
const F = l(`qs`);
var I = class {#
    e;#
    t;#
    n;#
    r;#
    i = new Set;#
    a = new Set;#
    o = new Set;#
    s = new Set;#
    c = new Map;#
    l = new Map;#
    u = new Map;#
    d = new Map;#
    f = !1;#
    p = !0;#
    m = void 0;#
    h = new Set;
    constructor(e, t) {
        this.#e = e, this.#t = F(), this.#r = t ? .W ? ? !1, this.#n = this.#e.V(this.#x), this.#e.c(`quote_create_session`, [this.#t])
    }
    b() {
        this.#e.c(`quote_delete_session`, [this.#t]), this.#n ? .()
    }
    w() {
        this.#e.c(`quote_create_session`, [this.#t]), this.#s.size > 0 && this.#e.c(`quote_set_fields`, [this.#t, ...this.#g()]);
        let e = new Set([...this.#a, ...this.#o]);
        e.size > 0 && this.#e.c(`quote_add_symbols`, [this.#t, ...e.values()]);
        for (let e of this.#o) this.#a.add(e);
        this.#o.clear(), this.#f = !1, this.#p = !1
    }
    async Ba(e, n, r, i) {
        if (this.#i.has(e)) throw Error(`permission denied`);
        this.#y(e, r, i);
        let a = this.#s.size;
        for (let e of n) this.#s.add(e);
        let o = this.#s.size > a,
            s = a > 0 && o,
            c = this.#a.has(e) === !1;
        if (c && (this.#o.add(e), this.#u.set(e, {})), o && (this.#p = !0), !c && !o && this.#c.has(e)) return this.#u.get(e);
        this.#c.set(e, !1), this.#l.has(e) || this.#l.set(e, new Set);
        let l = t();
        return this.#l.get(e).add(l), !this.#f && (c || o) && (this.#f = !0, setTimeout(() => {
            this.#v()
        }, s ? 200 : 50)), l.promise
    }#
    g() {
        let e = new Set(this.#s);
        return this.#r && e.add(`type`), [...e]
    }#
    _(e) {
        this.#i.add(e);
        for (let t of this.#l.get(e) ? ? []) t.reject(Error(`permission denied`));
        this.#l.delete(e), this.#u.set(e, {}), this.#d.delete(e)
    }#
    v() {
        this.#f = !1, this.#p ? (this.#p = !1, this.#a.size > 0 && this.#e.c(`quote_remove_symbols`, [this.#t, ...this.#a.values()]), this.#e.c(`quote_set_fields`, [this.#t, ...this.#g()]), this.#e.c(`quote_add_symbols`, [this.#t, ...this.#a.values(), ...this.#o.values()])) : this.#e.c(`quote_add_symbols`, [this.#t, ...this.#o.values()]);
        for (let e of this.#o) this.#a.add(e);
        this.#o.clear()
    }#
    y(e, t, n) {
        n && (this.#d.has(e) || this.#d.set(e, new Map), this.#d.get(e).set(t, n))
    }
    fb(e, t) {
        this.#d.get(e) ? .delete(t), this.#h.add(e), this.#m && window.clearTimeout(this.#m), this.#m = window.setTimeout(() => this.#b(), 2e3)
    }#
    b() {
        let e = [...this.#h].filter(e => this.#a.has(e) && !this.#d.get(e) ? .size);
        if (this.#h.clear(), e.length !== 0) {
            for (let t of e) this.#a.delete(t), this.#d.delete(t);
            this.#e.c(`quote_remove_symbols`, [this.#t, ...e])
        }
    }#
    x = e => {
        if (e.data[0] === this.#t) switch (e.name) {
            case `quote_completed`:
                {
                    let t = e.data[1];
                    if (this.#i.has(t)) break;
                    let n = this.#u.get(t);this.#c.set(t, !0);
                    let r = this.#l.get(t);
                    if (r && n)
                        for (let e of r) e.resolve(n);
                    break
                }
            case `qsd`:
                {
                    let {
                        n: t,
                        s: n,
                        v: r
                    } = e.data[1];
                    if (this.#i.has(t)) break;
                    if (n !== `ok`) {
                        let n = this.#l.get(t);
                        if (n)
                            for (let t of n) t.reject(e.data[1].errmsg);
                        return
                    }
                    let i = { ...this.#u.get(t) || {},
                        ...r
                    };
                    if (this.#r && i.type === `bond`) {
                        this.#_(t);
                        return
                    }
                    if (this.#u.set(t, i), this.#c.get(t)) {
                        let e = this.#d.get(t);
                        if (e)
                            for (let t of e.values()) t(i)
                    }
                    break
                }
        }
    }
};

function L(e, t) {
    return Object.fromEntries(Object.entries(e).filter(([e]) => !t.includes(e)))
}
var R = class {#
        e = [];#
        t;#
        n;#
        r;#
        i;#
        a;
        constructor(e, n, r) {
            this.#r = e, this.#i = n, this.#a = r, this.#n = t()
        }
        ta(e) {
            return this.#e.push(e), this.#t && clearTimeout(this.#t), this.#t = setTimeout(this.#o, this.#r), this.#n.promise
        }#
        o = async () => {
            if (!this.#t && this.#e.length === 0) return;
            let e = [...this.#e];
            this.#e = [], this.#t && clearTimeout(this.#t), this.#t = void 0, e.length;
            try {
                let t = await this.#i(e);
                this.#n.resolve(t)
            } catch (e) {
                this.#n.reject(e)
            } finally {
                this.#a()
            }
        };
        da(e = `Batch cancelled`) {
            this.#t && (clearTimeout(this.#t), this.#t = void 0, this.#e = [], this.#n.reject(Error(e)), this.#a())
        }
    },
    z = class {#
        e = new Map;
        X(e, t, n) {
            let r = this.#e.get(e);
            return r || (r = new R(n.M, n.P, () => {
                this.#e.delete(e)
            }), this.#e.set(e, r)), r.ta(t)
        }
        ib(e, t = `Batch manually cancelled`) {
            let n = this.#e.get(e);
            return n ? (n.da(t), !0) : !1
        }
        b(e = `RequestAggregator destroyed`) {
            for (let [t, n] of this.#e.entries()) n.da(e);
            this.#e.clear()
        }
    },
    B = class {#
        e = new Map;#
        t = new Map;#
        n;#
        r;#
        i;
        constructor(e = () => !0, t = 59 * 1e3, n = 29 * 1e3) {
            this.#i = e, this.#n = t, this.#r = n
        }#
        a(e) {
            let t = this.#e.get(e);
            if (!t) return t = new Set, this.#e.set(e, t), t;
            let n = Date.now();
            for (let e of t) n >= e.Q && t.delete(e);
            return t
        }
        async# o(e, t, n = [], r, i) {
            try {
                let i = await t(),
                    a = r ? ? this.#n;
                return this.#a(e).add({
                    va: i,
                    ka: !1,
                    Q: Date.now() + a,
                    D: n
                }), i
            } catch (t) {
                let r = i ? ? this.#r;
                throw this.#a(e).add({
                    wa: t,
                    ka: !0,
                    Q: Date.now() + r,
                    D: n
                }), t
            }
        }
        async x(e, t, n = [], r) {
            if (r ? .forceRefresh ? ? !1) return this.#o(e, t, n, r ? .cacheLifeMs, r ? .errorCacheLifeMs);
            this.#e.has(e) || this.#e.set(e, new Set);
            for (let t of this.#e.get(e))
                if (this.#i(t.D, n) && Date.now() < t.Q) {
                    if (t.ka) throw t.wa;
                    return t.va
                }
            if (this.#t.has(e)) {
                for (let t of this.#t.get(e))
                    if (this.#i(t.D, n)) return t.Va
            }
            let i = (async () => {
                try {
                    return await this.#o(e, t, n, r ? .cacheLifeMs, r ? .errorCacheLifeMs)
                } finally {
                    this.#t.delete(e)
                }
            })();
            this.#t.has(e) || this.#t.set(e, new Set);
            let a = {
                Va: i,
                D: n
            };
            return this.#t.get(e).add(a), i
        }#
        s() {
            this.#e.clear(), this.#t.clear()
        }
        b() {
            this.#s()
        }
    };

function V(e, t) {
    return t.every(t => e.includes(t))
}

function H(e, t) {
    return Object.fromEntries(t.map((t, n) => [e[n], t]))
}

function U(e, t, n, r) {
    let i = new URL(`https://scanner.tradingview.com/${e}`);
    if (r || (t ? i.searchParams.set(`api_key`, `widget_user_token-${t}`) : i.searchParams.set(`api_key`, `widget_user_token`)), n)
        for (let [e, t] of Object.entries(n)) i.searchParams.set(e, t);
    return i
}
async function W(e, t = {}) {
    let n = await fetch(e, t);
    if (!n.ok) throw Error(`Unable to get scanner data`);
    return n.json()
}
var de = class {#
        e = new B(V);#
        t = new z;
        b() {
            this.#e.b()
        }
        async z(e, t, n) {
            return this.#t.X(`symbol-${e}`, [e, t, n], {
                M: 50,
                P: this.#n
            })
        }#
        n = async e => {
            if (e.length === 0) throw Error(`collection empty`);
            let [t, , n] = e[0], r = [...new Set(e.flatMap(e => e[1]))], i = U(`symbol`, n, {
                symbol: t,
                fields: r.join(`,`),
                no_404: `true`,
                "label-product": `right-details`
            });
            return this.#e.x(t, () => W(i), r)
        };
        async S(e, t, n) {
            let r = this.#a(e, t);
            return this.#t.X(`market-${r}`, [e, t, n], {
                M: 50,
                P: this.#r
            })
        }#
        r = async e => {
            if (e.length === 0) throw Error(`collection empty`);
            let [t, n] = e[0], r = [...new Set(e.flatMap(e => e[2]))], i = this.#a(t, n), a = U(`${t}/scan`, n.api_key, {
                "label-product": `heatmap-stock`
            }), o = { ...L(n, [`api_key`]),
                columns: r
            };
            return this.#e.x(i, async () => {
                let e = await W(a, {
                    method: `POST`,
                    body: JSON.stringify(o)
                });
                return {
                    totalCount: e.totalCount,
                    data: e.data.map(e => ({
                        s: e.s,
                        d: H(r, e.d)
                    }))
                }
            }, r)
        };
        async R(e, t, n) {
            let r = `${e}~${t}~${n.api_key}`;
            return this.#t.X(`movers-${r}`, [e, t, n], {
                M: 50,
                P: this.#i
            })
        }#
        i = async e => {
            if (e.length === 0) throw Error(`collection empty`);
            let [t, n, r] = e[0], i = `${n.toUpperCase()}_${t}`, a = U(`presets/${i}`, r.api_key, {
                "label-product": `right-hotlists`
            }, !0);
            return this.#e.x(i, async () => {
                let e = await W(a);
                return {
                    totalCount: e.totalCount,
                    data: e.symbols.map(t => ({
                        s: t.s,
                        d: H(e.fields, t.f)
                    }))
                }
            })
        };#
        a(e, t) {
            return [e, t.api_key, t.sort, t.range, t.filter, t.options, t.preset].map(e => JSON.stringify(e)).join(`~`)
        }
    },
    G = class {#
        e = new Map;#
        t;#
        n;
        constructor(e) {
            this.#n = e
        }
        register(e, t) {
            this.#e.set(e, t), this.#t || = setInterval(() => this.#r(), this.#n)
        }
        unregister(e) {
            this.#e.delete(e), this.#e.size === 0 && this.#t && (clearInterval(this.#t), this.#t = void 0)
        }
        destroy() {
            this.#e.clear(), this.#t && clearInterval(this.#t)
        }#
        r() {
            for (let e of this.#e.values()) e()
        }
    },
    fe = class {#
        e = new de;#
        t = new G(6e4);#
        n = new G(12e4);#
        r = new G(6e4);
        b() {
            this.#t.destroy(), this.#n.destroy(), this.#r.destroy(), this.#e.b()
        }
        async# i(e, t, n, r) {
            return n && r.register(e, async () => {
                n(await t())
            }), t()
        }
        z(e, t, n, r, i) {
            return this.#i(n, () => this.#e.z(e, t, r), i, this.#t)
        }
        S(e, t, n, r, i) {
            return this.#i(r, () => this.#e.S(e, t, n), i, this.#n)
        }
        R(e, t, n, r, i) {
            return this.#i(r, () => this.#e.R(e, t, n), i, this.#r)
        }
        L(e) {
            this.#t.unregister(e), this.#n.unregister(e), this.#r.unregister(e)
        }
    };
const pe = RegExp(`(?<![A-Za-z])D$`, ``);

function K(e) {
    return e.replace(pe, ``)
}

function me(e) {
    return typeof e == `string` ? K(e) : e.type === `period-back` ? K(e.value) : `r,${e.from}:${e.to}`
}

function he() {
    return {
        selfOrigin: String(globalThis.origin),
        ancestorOrigins: location.ancestorOrigins,
        referrer: document.referrer,
        userAgent: navigator.userAgent
    }
}
const q = /^[a-z][a-z\d+.-]*:\/\/[^/?#]+/i,
    ge = /:\/\/(?:localhost|127\.0\.0\.1|\[::1\]|appassets\.androidplatform\.net)(?::\d+)?$/;

function _e(e, t) {
    let n = e ? .[e.length - 1];
    if (!n && t) try {
        n = new URL(t).origin
    } catch {}
    return n && n !== `null` ? n : void 0
}

function J(e) {
    let t;
    try {
        t = new URL(e).origin
    } catch {
        return
    }
    return t !== `null` && q.test(t) ? t : q.exec(e) ? .[0].toLowerCase()
}

function ve(e = he()) {
    if (e.selfOrigin === `null`) return {
        kind: `refused`
    };
    let t = _e(e.ancestorOrigins, e.referrer),
        n = t && J(t);
    return n && !ge.test(n) ? {
        kind: `known`,
        origin: n
    } : /\bFirefox\//.test(e.userAgent) ? {
        kind: `refused`
    } : {
        kind: `unknown`
    }
}
const ye = /^[a-z\d-]+$/i;

function be(e, t) {
    if (e.kind === `known`) return e.origin;
    if (e.kind === `unknown` && t && ye.test(t)) return `https://${t.toLowerCase()}.wdg-token.invalid`
}
async function xe(e, t, n) {
    let r = t ? J(t) : void 0;
    if (!r) return [];
    let i = new URL(e);
    i.searchParams.set(`origin`, r);
    let a = new AbortController,
        o = setTimeout(() => a.abort(), n);
    try {
        let e = await fetch(i.toString(), {
            method: `GET`,
            credentials: `omit`,
            signal: a.signal
        });
        if (e.status === 204 || !e.ok) return [];
        let t = await e.json();
        return Array.isArray(t.actions) ? t.actions : []
    } catch {
        return []
    } finally {
        clearTimeout(o)
    }
}
const Se = [`Recommend.All`, `Recommend.MA`, `Recommend.Other`],
    Ce = {
        RSI: [`RSI`, `RSI[1]`],
        "Stoch.K": [`Stoch.K`, `Stoch.D`, `Stoch.K[1]`, `Stoch.D[1]`],
        CCI20: [`CCI20`, `CCI20[1]`],
        ADX: [`ADX`, `ADX+DI`, `ADX-DI`, `ADX+DI[1]`, `ADX-DI[1]`],
        AO: [`AO`, `AO[1]`, `AO[2]`],
        Mom: [`Mom`, `Mom[1]`],
        "MACD.macd": [`MACD.macd`, `MACD.signal`],
        "Stoch.RSI.K": [`Rec.Stoch.RSI`],
        "W.R": [`Rec.WR`],
        BBPower: [`Rec.BBPower`],
        UO: [`Rec.UO`],
        EMA10: [`EMA10`, `close`],
        SMA10: [`SMA10`, `close`],
        EMA20: [`EMA20`, `close`],
        SMA20: [`SMA20`, `close`],
        EMA30: [`EMA30`, `close`],
        SMA30: [`SMA30`, `close`],
        EMA50: [`EMA50`, `close`],
        SMA50: [`SMA50`, `close`],
        EMA100: [`EMA100`, `close`],
        SMA100: [`SMA100`, `close`],
        EMA200: [`EMA200`, `close`],
        SMA200: [`SMA200`, `close`],
        "Ichimoku.BLine": [`Rec.Ichimoku`],
        VWMA: [`Rec.VWMA`],
        HullMA9: [`Rec.HullMA9`]
    };

function we(e) {
    let t = new Set([`close`]);
    for (let n of e) {
        for (let e of Ce[n] ? ? [n]) t.add(e);
        t.add(n)
    }
    return Array.from(t)
}

function Te(e, t) {
    let n = [...Se, ...we(t)];
    return e === `1D` || !e ? n : n.map(t => `${t}|${e}`)
}

function Ee(e) {
    let t = e.indexOf(`|`);
    return t === -1 ? e : e.slice(0, t)
}
var De = class {#
    e;#
    t;#
    n;#
    r;#
    i = null;#
    a = new Set;#
    o = null;#
    s = Date.now();#
    c = 0;#
    l = !1;#
    u = [];
    constructor(e) {
        this.#e = e.url, this.#t = e.heartbeatInterval ? ? 3e4, this.#n = e.reconnectDelay ? ? 2e3, this.#r = e.maxReconnectAttempts ? ? 5
    }
    K() {
        return this.#i && (this.#i.readyState === WebSocket.OPEN || this.#i.readyState === WebSocket.CONNECTING) ? Promise.resolve() : (this.#l = !1, new Promise((e, t) => {
            let n = new WebSocket(this.#e);
            this.#i = n, n.onopen = () => {
                this.#c = 0, this.#f({
                    type: `open`
                }), this.#p(), this.#m(), e()
            }, n.onclose = e => {
                this.#h(), this.#i = null, this.#f({
                    type: `close`,
                    code: e.code,
                    reason: e.reason
                }), this.#l || this.#g()
            }, n.onerror = () => {
                let e = Error(`WebSocket error`);
                this.#f({
                    type: `error`,
                    error: e
                }), t(e)
            }, n.onmessage = e => {
                this.#_(e.data)
            }
        }))
    }
    ga() {
        this.#l = !0, this.#h(), this.#i && = (this.#i.close(), null)
    }#
    d() {
        this.#h();
        let e = this.#i;
        if (this.#i = null, e) {
            e.onopen = e.onclose = e.onerror = e.onmessage = null;
            try {
                e.close()
            } catch {}
        }
    }
    cb() {
        this.#l = !0, this.#d()
    }
    za() {
        this.#c = 0, this.#d(), this.#l = !1, this.K()
    }
    oa(e) {
        let t = Oe(e);
        this.#i && this.#i.readyState === WebSocket.OPEN ? this.#i.send(t) : this.#u.push(t)
    }
    A(e) {
        return this.#a.add(e), () => this.#a.delete(e)
    }
    sb() {
        dev: return this.#i
    }
    b() {
        this.ga(), this.#a.clear(), this.#h(), this.#u = []
    }#
    f(e) {
        for (let t of this.#a) t(e)
    }#
    p() {
        if (this.#i && this.#i.readyState === WebSocket.OPEN)
            for (; this.#u.length > 0;) this.#i.send(this.#u.shift())
    }#
    m() {
        this.#h(), this.#s = Date.now(), this.#o = setInterval(() => {
            Date.now() - this.#s > this.#t * 1.5 && (this.#f({
                type: `error`,
                error: Error(`Heartbeat timeout`)
            }), this.#h(), this.#i ? .close())
        }, this.#t)
    }#
    h() {
        this.#o !== null && (clearInterval(this.#o), this.#o = null)
    }#
    g() {
        this.#l || this.#c >= this.#r || (this.#c++, setTimeout(() => {
            this.K().catch(() => {})
        }, this.#n * 2 ** (this.#c - 1)))
    }#
    _(e) {
        if (typeof e != `string`) return;
        let t = ke(e);
        for (let e of t)
            if (e.startsWith(`~h~`)) {
                let t = Number(e.slice(3));
                this.#s = Date.now(), this.oa(`~h~` + t)
            } else this.#f({
                type: `message`,
                data: e
            })
    }
};

function Oe(e) {
    return `~m~${Ae(e)}~m~${e}`
}

function ke(e) {
    let t = [],
        n = 0;
    for (; n < e.length;)
        if (e.startsWith(`~m~`, n)) {
            n += 3;
            let r = e.indexOf(`~m~`, n);
            if (r === -1) break;
            let i = Number(e.slice(n, r));
            n = r + 3;
            let a = e.slice(n, n + i);
            t.push(a), n += i
        } else if (e.startsWith(`~h~`, n)) {
        let r = n + 3;
        for (; r < e.length && /\d/.test(e[r]);) ++r;
        t.push(e.slice(n, r)), n = r
    } else n++;
    return t
}

function Ae(e) {
    return e.length
}

function Y(e) {
    try {
        return new URL(e).origin
    } catch {
        return null
    }
}

function X() {
    return document.location.ancestorOrigins && document.location.ancestorOrigins.length > 0 ? document.location.ancestorOrigins[document.location.ancestorOrigins.length - 1] : Y(document.referrer) || document.location.origin || null
}

function Z(e) {
    return e.replace(/^https?:\/\//, ``)
}

function je(e, t, n) {
    let r = Y(n || ``),
        i = X() || r;
    if (!i) return e;
    let a = new URL(e);
    return a.searchParams.set(`api_key`, t || `tradingview`), a.searchParams.set(`ancestor-origin`, Z(i)), a.searchParams.set(`page-uri`, Z(n || i)), a.toString()
}
const Q = `blocked`,
    Me = /^https:\/\/[a-z0-9-]+\.tradingview\.com$/;
async function $(e, t, n = [404]) {
    let r = new AbortController,
        i = setTimeout(() => r.abort(), 5e3);
    try {
        let i = await fetch(e, {
            credentials: `omit`,
            signal: r.signal
        });
        if (n.includes(i.status)) return null;
        if (!i.ok) throw Error(`${t} request failed: ${i.status}`);
        let a = await i.text();
        return a ? JSON.parse(a) : null
    } finally {
        clearTimeout(i)
    }
}
var Ne = class {#
    e;#
    t;#
    n = new Set;#
    r = `connecting`;#
    i = new Map;#
    a;#
    o;#
    s = new Set;#
    c = new fe;#
    l;#
    u;#
    d = new Map;#
    f = [];#
    p = new Set;#
    m = new Map;#
    h = new B;#
    g = new r(() => ue.Qa);#
    _ = null;#
    v = !1;
    constructor(e) {
        g(e.log || !1), this.#o = e, this.#f.push(new o(e.economicUrl));
        let t = this.#o.eT ? ? this.#o.token;
        this.#e = new De({ ...e.websocket,
            url: e.rSU ? e.websocket.url : je(e.websocket.url, t, e.pageUrl)
        }), this.#t = new oe(this.#e), this.#t.V(this.#y.bind(this)), this.#a = e.requestTimeoutMs ? ? 3e4, this.#e.A(e => {
            (e.type === `close` || e.type === `error`) && (this.#r = `disconnected`, this.#j())
        }), this.#e.K().catch(() => {
            this.#r = `disconnected`
        }), this.#u = !t, this.#l = new S(this.#t, {
            W: this.#u
        })
    }
    destroy() {
        this.#e.ga(), this.#e.b ? .(), this.#t.b ? .(), this.#n.clear(), this.#i ? .clear ? .(), this.#h.b(), this.#g.b()
    }#
    y(e) {
        e.name === `connection_metainfo` && this.#C()
    }#
    b = null;#
    x() {
        return this.#b || = new I(this.#t, {
            W: this.#u
        }), this.#b
    }#
    S = !1;#
    C() {
        let e = this.#S;
        this.#S = !0, this.#r = `connected`, this.#M(), e && (this.#b ? .w(), this.#l.w()), this.#N(), setTimeout(() => {
            for (let e of this.#s) e();
            this.#s.clear()
        }, 0)
    }
    gb() {
        this.#r = `connecting`, this.#e.za()
    }
    hb() {
        this.#r = `disconnected`, this.#e.cb()
    }#
    w() {
        return this.#r === `connected` ? Promise.resolve() : new Promise((e, t) => {
            let n = setTimeout(() => {
                    t(Error(`disconnected`))
                }, this.#a),
                r = this.#e.A(e => {
                    (e.type === `close` || e.type === `error`) && (clearTimeout(n), r(), t(Error(`disconnected`)))
                });
            this.#s.add(() => {
                clearTimeout(n), r(), e()
            }), clearTimeout(n), r()
        })
    }#
    T(e, t, n, r, i, a) {
        return this.#v ? Promise.reject(Error(Q)) : new Promise((o, s) => {
            let c = {
                ya: e,
                qa: r,
                Wa: o,
                ma: s,
                r: setTimeout(() => {
                    this.#i.delete(t), s(Error(`disconnected`))
                }, i ? ? this.#a),
                fa: !1,
                La: a
            };
            n && (c.rb = n), this.#i.set(t, c), this.#E(c, t)
        })
    }#
    E(e, t) {
        this.#w().then(() => {
            e.ya().then(t => {
                let n = e.La ? .(t) ? ? t;
                clearTimeout(e.r), e.fa = !0, e.Wa(n)
            }).catch(n => {
                clearTimeout(e.r), e.ma(n), n instanceof Error && n.message.includes(`critical_error`) && this.#i.delete(t)
            })
        }).catch(n => {
            te(`timeout`), clearTimeout(e.r), this.#i.delete(t), e.ma(n)
        })
    }#
    D() {
        for (let [e, t] of this.#i) t.fa || this.#E(t, e)
    }#
    O(e) {
        if (!this.#o.nEC) return this.#f.find(t => t.capture(e))
    }
    configuration() {
        return ie
    }
    async resolveSymbol(e) {
        this.#A(e);
        let t = this.#O(e);
        return t ? t.resolveSymbol(e) : this.#T(async () => this.#l.y(e), Symbol(), void 0, void 0, void 0, le)
    }
    async getLogo(e, t) {
        let n = this.#O(e);
        return n ? n.getLogo(e, t) : E(await this.getQuote(e, se, Symbol()), t)
    }
    async getBars(e, t, n, r) {
        this.#A(e);
        let i = this.#O(e);
        if (i) {
            this.#p.add(r);
            let a = e.includes(`ECONOMICS:`);
            return i.getBars(e, t, n, a)
        }
        let a = () => this.#l.L(r, e, t, s),
            o = e => {
                this.#d.get(r) ? .Ma ? .(e)
            };
        this.#d.set(r, {
            r: setTimeout(() => {
                this.#d.delete(r), a()
            }, 1e4)
        });
        let s = me(n);
        return this.#T(() => this.#l.Ua(r, e, t, s, o), r, o, a)
    }
    async subscribeBars(e, t) {
        if (this.#p.has(e)) return;
        let n = this.#d.get(e);
        if (!n) throw Error(`WDG-065`);
        n.Ma = t, clearTimeout(n.r)
    }
    async getQuote(e, t, n, r) {
        this.#A(e);
        let i = this.#O(e);
        return i ? i.getQuote(e) : this.#T(() => this.#x().Ba(e, t, n, r), n, r, () => this.#x().fb(e, n))
    }
    getSymbolScreener(e, t, n, r) {
        if (this.#v) return Promise.reject(Error(Q));
        this.#A(e);
        let i = this.#O(e);
        if (i) return i.getSymbolScreener(e);
        if (!t.includes(`logo`)) return this.#c.z(e, t, n, this.#o.token, r);
        let a = e => {
            if (!e) return e;
            let {
                currency_logoid: t,
                ...n
            } = e;
            return { ...n,
                logo: E({
                    logo: n.logo,
                    "currency-logoid": t
                }, `medium`)
            }
        };
        return this.#c.z(e, [...t, `currency_logoid`], n, this.#o.token, r && (e => r(a(e)))).then(e => a(e))
    }
    getMarketScreener(e, t, n, r, i) {
        return this.#v ? Promise.reject(Error(Q)) : (this.#A(e), this.#c.S(e, { ...t,
            api_key: this.#o.token
        }, n, r, i))
    }
    async getEconomicData(e, t, n) {
        if (this.#v) throw Error(Q);
        let r = this.#o.economicUrl || `https://widgets.tradingview-widget.com/data/economic/`,
            i = new URL(`${t}/${e}.json`, r),
            a = i.href,
            o = this.#m.get(a);
        return o || (o = fetch(i).then(e => {
            if (!e.ok) throw Error(`Data unavailable`);
            return e.json()
        }).catch(e => {
            throw this.#m.delete(a), e
        }), this.#m.set(a, o)), o
    }
    async fetchRestApi(e, t) {
        if (this.#v) throw Error(Q);
        let n = new URL(e.path, e.origin ? ? `https://www.tradingview.com`);
        if (!Me.test(n.origin) || !n.pathname.startsWith(`/api/`)) throw Error(`Invalid REST API request`);
        for (let [t, r] of Object.entries(e.params ? ? {})) {
            if (typeof r == `string`) {
                n.searchParams.set(t, r);
                continue
            }
            n.searchParams.delete(t);
            for (let e of r) n.searchParams.append(t, e)
        }
        return this.#h.x(n.href, () => $(n, `rest-api`))
    }
    async getNews(e, t, n) {
        if (this.#v) throw Error(Q);
        let r = k(e, this.#o.newsProxyOrigin);
        return this.#g.xa(t, async () => {
            let e = await this.#h.x(r.href, async () => P(await $(r, `news`, [404, 422])));
            if (this.#v) throw Error(Q);
            return e
        }, n)
    }
    async getTechnicalRating(e, t, n, r, i) {
        if (this.#A(e), this.#O(e)) throw Error(`permission denied`);
        let a = Te(t, n),
            o = t === `1D` || !t,
            s = e => o ? e : `${e}|${t}`,
            c = e => {
                let t = t => {
                        let n = e[s(t)];
                        return typeof n == `number` ? n : 0
                    },
                    n = {};
                for (let t of a) {
                    let r = Ee(t);
                    if (r === `close` || r === `Recommend.All` || r === `Recommend.MA` || r === `Recommend.Other`) continue;
                    let i = e[t];
                    typeof i == `number` && (n[r] = i)
                }
                return {
                    close: t(`close`),
                    summary: {
                        all: t(`Recommend.All`),
                        moving_averages: t(`Recommend.MA`),
                        oscillators: t(`Recommend.Other`)
                    },
                    data: n
                }
            },
            l = e => e ? .[s(`Recommend.All`)] != null,
            u = i ? e => {
                l(e) && i(c(e))
            } : void 0,
            d = await this.#c.z(e, a, r, this.#o.token, u);
        if (!d) throw Error(`no_such_symbol`);
        if (!l(d)) throw Error(o ? `permission denied` : `unsupported resolution: ${e}, ${t};try: [1D]`);
        return c(d)
    }
    getMarketMovers(e, t, n, r, i) {
        return this.#v ? Promise.reject(Error(Q)) : (this.#A(t), this.#c.R(e, t, { ...n,
            api_key: this.#o.token
        }, r, i))
    }
    getPermissions() {
        if (!this.#_) {
            let e = this.#o.sheriffUrl;
            e ? this.#_ = xe(e, this.#o.sheriffOrigin ? ? this.#o.pageUrl, 4e3).then(e => (e.includes(`block`) && this.#k(), e)) : this.#_ = Promise.resolve([])
        }
        return this.#_
    }#
    k() {
        this.#v = !0;
        for (let [e, t] of this.#i) clearTimeout(t.r), t.qa ? .(), this.#i.delete(e);
        for (let [e, t] of this.#d) clearTimeout(t.r), this.#d.delete(e);
        this.#g.b()
    }
    prefetch(e, t) {
        let n = Symbol(`prefetch`);
        try {
            this[e].call(this, ...t, n).catch(() => {})
        } catch {}
        setTimeout(() => {
            this.consumerRemoved(n)
        }, 1e4)
    }
    consumerRemoved(e) {
        let t = this.#i.get(e);
        t && (t.qa ? .(), this.#i.delete(e)), this.#c.L(e), this.#g.eb(e), this.#p.delete(e)
    }#
    A(e) {
        n(!!e && e.length > 0, `empty symbol name`)
    }#
    j() {
        this.#r = `disconnected`
    }#
    M() {
        let e = this.#o.eT ? ? (this.#o.token ? `widget_user_token-${this.#o.token}` : `widget_user_token`);
        this.#t.c(`set_auth_token`, [e]), this.#t.c(`set_data_quality`, [this.#o.dataQuality || `low`]), this.#o.locale && this.#t.c(`set_locale`, [this.#o.locale.lang, this.#o.locale.country])
    }#
    N() {
        this.#r = `connected`, this.#D();
        for (let e of this.#n) e()
    }
};
export {
    ve as n, be as r, Ne as t
};