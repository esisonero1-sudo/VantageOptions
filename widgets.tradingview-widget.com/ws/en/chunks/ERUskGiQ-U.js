import {
    E as e,
    o as t,
    r as n
} from "./e7Q9ztlwHu.js";
import {
    n as r,
    t as i
} from "./OhW8_k1G0W.js";
import {
    o as a
} from "./2IhSjX7V3F.js";
import {
    a as o,
    c as s,
    d as c,
    f as l,
    g as u,
    h as d,
    i as f,
    l as p,
    m,
    n as h,
    o as g,
    p as _,
    s as v,
    t as y,
    u as b
} from "./O1QcjolMHV.js";
const x = {
        lineColor: f.E,
        topColor: h.E,
        bottomColor: y.E,
        lineWidth: 2
    },
    S = {
        lineColor: f.r,
        topColor: h.r,
        bottomColor: y.r,
        lineWidth: 2
    },
    C = { ...x,
        lineColor: f.z,
        topColor: h.z,
        bottomColor: y.z
    },
    w = { ...S,
        lineColor: f.n,
        topColor: h.n,
        bottomColor: y.n
    };
let T = class extends d {
    dataChanged() {}
    dataUpdated() {}
    static# e = this.styles = [...d.styles, e ``];#
    t = new n(this, {
        props: [_, l, c, m, s, v, g, p, o],
        callback: () => this.yb()
    });
    yb() {
        this.Kb({ ...this.#r(),
            ...this.#n()
        })
    }
    createMainSeries(e) {
        return e.addSeries(a, this.seriesOptions)
    }
    seriesType() {
        return `Area`
    }
    isBarData() {
        return !1
    }
    refreshOptions() {
        this.Kb({ ...this.#r(),
            ...this.#n()
        })
    }#
    n() {
        let e = this.#t.value;
        return e ? u({
            lineColor: e.get(this.up ? `--tv-widget-positive-line-color` : `--tv-widget-negative-line-color`) ? ? e.get(this.up ? `--tv-widget-positive-color` : `--tv-widget-negative-color`),
            lineWidth: b(e.get(o)),
            topColor: e.get(this.up ? l : v),
            bottomColor: e.get(this.up ? c : g)
        }) : {}
    }#
    r() {
        return this.up ? this.Jb === `dark` ? C : x : this.Jb === `dark` ? w : S
    }
};
T = i([r(`lwc-area-chart`), t(`rectangle`)], T);
export {
    T as AreaChartElement
};