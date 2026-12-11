import {
    E as e,
    _ as t,
    b as n,
    h as r,
    r as i,
    s as a,
    t as o,
    u as s,
    x as c
} from "./e7Q9ztlwHu.js";
import {
    i as l,
    t as u
} from "./OhW8_k1G0W.js";
import {
    c as d,
    d as f,
    s as p,
    t as m
} from "./2IhSjX7V3F.js";
import {
    a as h,
    c as ee,
    i as te,
    l as ne,
    n as g,
    o as _,
    s as v,
    u as y
} from "../tv-mini-chart.js";

function b(e) {
    let t = Object.entries(e).filter(([, e]) => e !== void 0);
    return Object.fromEntries(t)
}

function x(e) {
    return e.value !== void 0
}
var S = class {
    constructor(e, {
        target: t,
        config: n,
        callback: r,
        skipInitial: i
    }) {
        this.t = new Set, this.o = !1, this.i = !1, this.h = e, t !== null && this.t.add(t ? ? e), this.l = n, this.o = i ? ? this.o, this.callback = r, window.ResizeObserver ? (this.u = new ResizeObserver(e => {
            this.handleChanges(e), this.h.requestUpdate()
        }), e.addController(this)) : console.warn(`WDG-031`)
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
        !this.o && this.i && this.handleChanges([]), this.i = !1
    }
    observe(e) {
        this.t.add(e), this.u.observe(e, this.l), this.i = !0, this.h.requestUpdate()
    }
    unobserve(e) {
        this.t.delete(e), this.u.unobserve(e)
    }
    disconnect() {
        this.u.disconnect()
    }
    target(e) {
        return C(this, e)
    }
};
const C = s(class extends y {
    constructor() {
        super(...arguments), this.observing = !1
    }
    render(e, t) {}
    update(e, [t, n]) {
        this.controller = t, this.part = e, this.observe = n, !1 === n ? (t.unobserve(e.element), this.observing = !1) : !1 === this.observing && (t.observe(e.element), this.observing = !0)
    }
    disconnected() {
        this.controller ? .unobserve(this.part.element), this.observing = !1
    }
    reconnected() {
        !1 !== this.observe && !1 === this.observing && (this.controller ? .observe(this.part.element), this.observing = !0)
    }
});

function w(e = 0) {
    return function(t, n, r) {
        let i = r.value,
            a = null;
        return r.value = function(...t) {
            a !== null && globalThis.clearTimeout(a), a = window.setTimeout(() => {
                i.apply(this, t), a = null
            }, e)
        }, r
    }
}
let T = Promise.resolve();
const E = () => document.hidden || new Promise(requestAnimationFrame),
    D = () => T = T.then(E).then(t),
    O = {
        layout: {
            background: {
                type: m.Solid,
                color: `transparent`
            },
            attributionLogo: !1
        },
        autoSize: !0,
        grid: {
            vertLines: {
                visible: !1
            },
            horzLines: {
                visible: !1
            }
        },
        rightPriceScale: {
            scaleMargins: {
                top: .1,
                bottom: .05
            }
        },
        timeScale: {
            minBarSpacing: .01,
            enableConflation: !0
        },
        localization: {
            locale: h
        }
    },
    k = `--tv-widget-font-family`,
    A = `--tv-widget-scales-font-color`,
    j = `tv-chart-bg`,
    M = `${j}-pane`;
var N = class extends r {
    constructor(...e) {
        super(...e), this.#t = {}, this.#i = !1, this.#a = ee(), this.#o = `light`, this.#s = new i(this, {
            props: [k, A],
            callback: () => this.#f()
        }), this.lk = new a(this, {
            callback: e => {
                this.#o = e.theme, this.#f(), this.yb ? .(e.theme)
            }
        }), this.#c = 0, this.kk = new S(this, {
            callback: e => e.length === 0 ? null : (this.vj(), e[0].contentRect)
        })
    }
    static# e = this.styles = e `
		:host {
			display: block;
			height: 100%;
		}

		.chart {
			display: block;
			block-size: 100%;
			inline-size: 100%;

			/*
				position relative and z-index so that we create a new stacking context
				which won't make parts of the chart appear above elements like the tv-branding
			*/
			position: relative;
			z-index: 0;
		}

		.chart table {
			background-color: var(--tv-chart-bg-color);
		}

		.chart table tr:first-child td:nth-child(2) {
			background-color: var(--tv-chart-pane-bg-color);
		}
	`;#
    t;#
    n;#
    r;#
    i;#
    a;#
    o;
    get Jb() {
        return this.#o
    }#
    s;#
    c;
    qj(e) {}
    connectedCallback() {
        super.connectedCallback(), this.#l()
    }#
    l() {
        let e = this.Fj();
        this.#r = e.ready, this.ek(this.#r)
    }#
    u() {
        this.#a.value ? .querySelector(`table`) ? .setAttribute(`part`, j), this.#a.value ? .querySelector(`table tr:first-child td:nth-child(2)`) ? .setAttribute(`part`, M), o(this, [j, M])
    }
    async ek(e) {
        let t = ++this.#c;
        try {
            if (await e, t !== this.#c || !this.isConnected || this.#n) return;
            let n = D();
            if (f(this, n, `chart`), await n, t !== this.#c || !this.isConnected) return;
            let r = this.#p();
            this.#n = p(this.#a.value ? ? `chart`, r), this.#u(), this.#n.timeScale().subscribeSizeChange(this.vj.bind(this)), await this.jk(this.#n)
        } catch (e) {
            this.qj(e)
        }
    }#
    d() {
        let e = this.#s.value ? .get(k),
            t = this.#s.value ? .get(A);
        return {
            layout: b({
                fontFamily: e,
                textColor: t ? ? (this.Jb === `dark` ? `#DBDBDB` : `#0F0F0F`)
            })
        }
    }#
    f() {
        this.ij(this.#d())
    }#
    p() {
        let e = this.options ? ? {};
        return g({}, O, this.#t, e, this.#d())
    }
    disconnectedCallback() {
        this.#m(), super.disconnectedCallback()
    }#
    m() {
        this.#c++, this.#n && = (this.#n.remove(), void 0)
    }
    _reconnectElement() {
        this.#m(), this.#l()
    }
    ej() {
        return this.#n
    }
    ij(e) {
        if (!this.#n) {
            this.#t = g(this.#t, e);
            return
        }
        try {
            let t = g({}, this.#n.options(), e, this.#d());
            this.#n.applyOptions(t)
        } catch (e) {
            this.qj(e)
        }
    }
    updated(e) {
        super.updated(e), e.has(`options`) && this.#n && this.ij(this.options || {})
    }
    firstUpdated(e) {
        this.#i = !0
    }
    render() {
        return this.#i ? n : c `<div class="chart" ${ne(this.#a)}></div>`
    }
};
u([l({
    type: Object
})], N.prototype, `options`, void 0), u([w(10)], N.prototype, `_reconnectElement`, null);

function P(e) {
    return {
        time: e.time,
        value: e.close
    }
}

function F(e) {
    return { ...e,
        time: e.time
    }
}

function I(e) {
    return e.map(P)
}

function L(e) {
    return e.map(F)
}
var R = class extends N {
    constructor(...e) {
        super(...e), this.seriesPlugins = [], this.noAutoFit = !1, this.useQuoteColor = !1, this.useSmartTickmarks = !1, this.emitLastEvent = !1, this.#t = void 0, this.#n = null, this.#o = !0, this.#m = !1, this.#y = null, this.#b = null, this.#x = v(this, `context/timeFrame`, async e => {
            this.#b = await e, this.#v()
        }), this.#S = null, this.#C = v(this, `quote/ch`, async e => {
            let t = this.#S == null,
                n = !t && this.#S >= 0;
            this.#S = await e;
            let r = this.#S == null,
                i = !r && this.#S >= 0;
            (t !== r || n !== i) && this.refreshOptions()
        })
    }
    static# e = this.styles = [N.styles, e ``];#
    t;#
    n;#
    r;#
    i;
    Fj() {
        return this.#i = this.Qj(), this.#c(), this.useSmartTickmarks && this.#s(), {
            ready: this.#i
        }
    }#
    a;#
    o;
    get up() {
        return this.useQuoteColor && this.#S != null && typeof this.#b == `string` && [`1D`, `LASTSESSION`].includes(this.#b) ? this.#S >= 0 : this.#o
    }#
    s() {
        this.ij({
            timeScale: {
                tickMarkFormatter: (e, t) => {
                    let n = t === d.DayOfMonth && this.#y && this.#y > 32,
                        r = (t === d.Time || t === d.TimeWithSeconds) && this.#y && this.#y > 3;
                    return n || r ? `` : null
                }
            }
        })
    }#
    c() {
        (this.useSmartTickmarks || this.useQuoteColor) && this.#l(), this.useQuoteColor && this.#u()
    }#
    l() {
        this.#x.triggered() || this.#x.triggerRequest()
    }#
    u() {
        this.#C.triggered() || this.#C.triggerRequest()
    }
    zk() {
        return this.#r
    }#
    d(e) {
        this.emitLastEvent && this.dispatchEvent(new CustomEvent(z, {
            detail: e,
            composed: !0
        }))
    }#
    f(e) {
        this.dataChanged(e), this.#w(), !(e.length < 0) && (this.#a = x(e[0]) ? e[0].value : e[0].close, this.#h(e[e.length - 1]), this.#d(e[e.length - 1]))
    }#
    p(e) {
        this.dataUpdated(e), this.#w(), this.#h(e), this.#d(e)
    }#
    m;#
    h(e) {
        let t = this.up,
            n = x(e) ? e.value : e.close;
        this.#o = !this.#a || this.#a <= n, !(this.#m && this.up === t) && (this.#m = !0, this.refreshOptions())
    }#
    g(e) {
        return this.isBarData() ? L(e) : I(e)
    }#
    _(e) {
        return this.isBarData() ? F(e) : P(e)
    }#
    v() {
        if (!this.#b) {
            this.#y = null;
            return
        }
        let e = te(this.#b),
            t = (e.to - e.from) / (3600 * 24);
        this.#y = t
    }#
    y;#
    b;#
    x;#
    S;#
    C;
    disconnectedCallback() {
        super.disconnectedCallback(), this.#n ? .(), this.#n = null, this.#x.remove(), this.#C.remove(), this.#r = void 0
    }
    _reconnectElement() {
        this.#r = void 0, super._reconnectElement()
    }
    async Qj() {
        this.#n ? .();
        let [e, , t] = _(this, e => {
            if (this.#r) {
                let t = this.#_(e);
                this.#r.update(t), this.#p(t)
            }
        }, async e => {
            this.#t = e;
            let t = await this.#t;
            if (this.#r && await D(), this.#r) {
                let e = this.#g(t);
                this.#r.setData(e), this.#f(e)
            }
        }, {}, () => this._reconnectElement());
        this.#t = e, this.#n = t, await this.#t
    }
    async jk(e) {
        this.#r = this.createMainSeries(e), this.#m = !1;
        let t = await this.#t;
        if (t && t.length > 0) {
            let e = this.#g(t);
            this.#r.setData(e), this.#f(e)
        } else this.#w();
        this.#T(this.#r), requestAnimationFrame(() => {
            this.#w()
        })
    }
    updated(e) {
        super.updated(e), e.has(`seriesOptions`) && this.#r && this.ej() && this.#r.applyOptions(this.seriesOptions || {}), (e.has(`useSmartTickmarks`) || e.has(`useQuoteColor`)) && this.#c()
    }#
    w() {
        this.noAutoFit || this.ej() ? .timeScale().fitContent()
    }#
    T(e) {
        if (this.seriesPlugins)
            for (let t of this.seriesPlugins) e.attachPrimitive(t())
    }
    Kb(e) {
        !this.#r || !this.ej() || this.#r.applyOptions(e)
    }
    vj() {
        this.#w()
    }
};
u([l({
    type: Object
})], R.prototype, `seriesOptions`, void 0), u([l({
    attribute: !1
})], R.prototype, `seriesPlugins`, void 0), u([l({
    type: Boolean,
    attribute: `no-auto-fit`
})], R.prototype, `noAutoFit`, void 0), u([l({
    type: Boolean,
    attribute: `use-quote-color`
})], R.prototype, `useQuoteColor`, void 0), u([l({
    type: Boolean,
    attribute: `use-smart-tickmarks`
})], R.prototype, `useSmartTickmarks`, void 0), u([l({
    type: Boolean,
    attribute: `emit-last-event`
})], R.prototype, `emitLastEvent`, void 0);
const z = `tv-chart-last-update`,
    B = `--tv-widget-positive-color`,
    V = `--tv-widget-positive-area-top-color`,
    re = `--tv-widget-positive-area-bottom-color`,
    H = `--tv-widget-positive-line-color`,
    U = `--tv-widget-negative-color`,
    W = `--tv-widget-negative-area-top-color`,
    G = `--tv-widget-negative-area-bottom-color`,
    K = `--tv-widget-negative-line-color`,
    q = `--tv-widget-chart-line-width`;

function J(e) {
    let t = Number(e ? .trim());
    if (Number.isInteger(t) && t >= 1 && t <= 4) return t
}
const Y = (e, t) => `rgba(${e},${t})`,
    X = `6, 128, 107`,
    Z = `34, 171, 148`,
    Q = `204, 47, 60`,
    $ = `247, 82, 95`,
    ie = {
        E: Y(X, 1),
        r: Y(Q, 1),
        z: Y(Z, 1),
        n: Y($, 1)
    },
    ae = {
        E: Y(X, .1),
        r: Y(Q, .1),
        z: Y(Z, .2),
        n: Y($, .2)
    },
    oe = {
        E: Y(X, 0),
        r: Y(Q, 0),
        z: Y(Z, 0),
        n: Y($, 0)
    },
    se = {
        E: Y(X, .05),
        r: Y(Q, .1),
        z: Y(Z, .05),
        n: Y($, .1)
    };
export {
    q as a, U as c, re as d, V as f, b as g, R as h, ie as i, K as l, H as m, ae as n, G as o, B as p, se as r, W as s, oe as t, J as u
};