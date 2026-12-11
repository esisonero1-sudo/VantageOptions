import {
    T as e,
    w as t
} from "./e7Q9ztlwHu.js";

const n = e => (t, n) => {
        n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
            customElements.define(e, t)
        })
    },
    r = {
        attribute: !0,
        type: String,
        converter: e,
        reflect: !1,
        hasChanged: t
    },
    i = (e = r, t, n) => {

        let {
            kind: i,
            metadata: a
        } = n, o = globalThis.litPropertyMetadata.get(a);
        if (o === void 0 && globalThis.litPropertyMetadata.set(a, o = new Map), i === `setter` && ((e = Object.create(e)).wrapped = !0), o.set(n.name, e), i === `accessor`) {
            let {
                name: r
            } = n;
            return {
                set(n) {
                    let i = t.get.call(this);
                    t.set.call(this, n), this.requestUpdate(r, i, e, !0, n)
                },
                init(t) {
                    return t !== void 0 && this.C(r, void 0, e, t), t
                }
            }
        }
        if (i === `setter`) {
            let {
                name: r
            } = n;
            return function(n) {
                let i = this[r];
                t.call(this, n), this.requestUpdate(r, i, e, !0, n)
            }
        }
        throw Error(`WDG-009` + i)
    };

function a(e) {
    return (t, n) => typeof n == `object` ? i(e, t, n) : ((e, t, n) => {
        let r = t.hasOwnProperty(n);
        return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0
    })(e, t, n)
}

function o(e) {
    return a({ ...e,
        state: !0,
        attribute: !1
    })
}

function s(...e) {
    return t => e.reduceRight((e, t) => {
        let n = t(e);
        return n === void 0 ? e : n
    }, t)
}

function c(e) {
    return Object.seal(e), Object.seal(e.prototype), e
}

function l(e) {
    return s(c, customElements.get(e) ? () => {} : n(e))
}

function u(e, t, n, r) {
    var i = arguments.length,
        a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r,
        o;
    if (typeof Reflect == `object` && typeof Reflect.decorate == `function`) a = Reflect.decorate(e, t, n, r);
    else
        for (var s = e.length - 1; s >= 0; s--)(o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
    return i > 3 && a && Object.defineProperty(t, n, a), a
}
export {
    a as i, l as n, o as r, u as t
};
/*! For license information please see chunks/OhW8_k1G0W.js.LEGAL.txt */