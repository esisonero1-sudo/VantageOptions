const e = globalThis,
    t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && `adoptedStyleSheets` in Document.prototype && `replace` in CSSStyleSheet.prototype,
    n = Symbol(),
    r = new WeakMap;
var i = class {
    constructor(e, t, r) {
        if (this._$cssResult$ = !0, r !== n) throw Error(`WDG-006`);
        this.cssText = e, this.t = t
    }
    get styleSheet() {
        let e = this.o,
            n = this.t;
        if (t && e === void 0) {
            let t = n !== void 0 && n.length === 1;
            t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet).replaceSync(this.cssText), t && r.set(n, e))
        }
        return e
    }
    toString() {
        return this.cssText
    }
};
const a = e => new i(typeof e == `string` ? e : e + ``, void 0, n),
    o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + (e => {
        if (!0 === e._$cssResult$) return e.cssText;
        if (typeof e == `number`) return e;
        throw Error(`WDG-007` + e + `. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)
    })(n) + e[r + 1], e[0]), e, n),
    s = (n, r) => {
        if (t) n.adoptedStyleSheets = r.map(e => e instanceof CSSStyleSheet ? e : e.styleSheet);
        else
            for (let t of r) {
                let r = document.createElement(`style`),
                    i = e.litNonce;
                i !== void 0 && r.setAttribute(`nonce`, i), r.textContent = t.cssText, n.appendChild(r)
            }
    },
    c = t ? e => e : e => e instanceof CSSStyleSheet ? (e => {
        let t = ``;
        for (let n of e.cssRules) t += n.cssText;
        return a(t)
    })(e) : e,
    {
        is: l,
        defineProperty: u,
        getOwnPropertyDescriptor: d,
        getOwnPropertyNames: ee,
        getOwnPropertySymbols: te,
        getPrototypeOf: ne
    } = Object,
    f = globalThis,
    re = f.trustedTypes,
    ie = re ? re.emptyScript : ``,
    ae = f.reactiveElementPolyfillSupport,
    p = (e, t) => e,
    m = {
        toAttribute(e, t) {

            switch (t) {
                case Boolean:
                    e = e ? ie : null;
                    break;
                case Object:
                case Array:
                    e = e == null ? e : JSON.stringify(e)
            }
            return e
        },
        fromAttribute(e, t) {
            let n = e;
            switch (t) {
                case Boolean:
                    n = e !== null;
                    break;
                case Number:
                    n = e === null ? null : Number(e);
                    break;
                case Object:
                case Array:
                    try {
                        n = JSON.parse(e)
                    } catch {
                        n = null
                    }
            }
            return n
        }
    },
    h = (e, t) => !l(e, t),
    g = {
        attribute: !0,
        type: String,
        converter: m,
        reflect: !1,
        useDefault: !1,
        hasChanged: h
    };
Symbol.metadata ? ? = Symbol(`metadata`), f.litPropertyMetadata ? ? = new WeakMap;
var _ = class extends HTMLElement {
    static addInitializer(e) {
        this._$Ei(), (this.l ? ? = []).push(e)
    }
    static get observedAttributes() {
        return this.finalize(), this._$Eh && [...this._$Eh.keys()]
    }
    static createProperty(e, t = g) {
        if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
            let n = Symbol(),
                r = this.getPropertyDescriptor(e, n, t);
            r !== void 0 && u(this.prototype, e, r)
        }
    }
    static getPropertyDescriptor(e, t, n) {
        let {
            get: r,
            set: i
        } = d(this.prototype, e) ? ? {
            get() {
                return this[t]
            },
            set(e) {
                this[t] = e
            }
        };
        return {
            get: r,
            set(t) {
                let a = r ? .call(this);
                i ? .call(this, t), this.requestUpdate(e, a, n)
            },
            configurable: !0,
            enumerable: !0
        }
    }
    static getPropertyOptions(e) {
        return this.elementProperties.get(e) ? ? g
    }
    static _$Ei() {
        if (this.hasOwnProperty(p(`elementProperties`))) return;
        let e = ne(this);
        e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties)
    }
    static finalize() {
        if (this.hasOwnProperty(p(`finalized`))) return;
        if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(p(`properties`))) {
            let e = this.properties,
                t = [...ee(e), ...te(e)];
            for (let n of t) this.createProperty(n, e[n])
        }
        let e = this[Symbol.metadata];
        if (e !== null) {
            let t = litPropertyMetadata.get(e);
            if (t !== void 0)
                for (let [e, n] of t) this.elementProperties.set(e, n)
        }
        this._$Eh = new Map;
        for (let [e, t] of this.elementProperties) {
            let n = this._$Eu(e, t);
            n !== void 0 && this._$Eh.set(n, e)
        }
        this.elementStyles = this.finalizeStyles(this.styles)
    }
    static finalizeStyles(e) {
        let t = [];
        if (Array.isArray(e)) {
            let n = new Set(e.flat(1 / 0).reverse());
            for (let e of n) t.unshift(c(e))
        } else e !== void 0 && t.push(c(e));
        return t
    }
    static _$Eu(e, t) {
        let n = t.attribute;
        return !1 === n ? void 0 : typeof n == `string` ? n : typeof e == `string` ? e.toLowerCase() : void 0
    }
    constructor() {
        super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev()
    }
    _$Ev() {
        this._$ES = new Promise(e => this.enableUpdating = e), this._$AL = new Map, this.wj(), this.requestUpdate(), this.constructor.l ? .forEach(e => e(this))
    }
    addController(e) {
        (this._$EO ? ? = new Set).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected ? .()
    }
    removeController(e) {
        this._$EO ? .delete(e)
    }
    wj() {
        let e = new Map,
            t = this.constructor.elementProperties;
        for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
        e.size > 0 && (this._$Ep = e)
    }
    createRenderRoot() {
        let e = this.shadowRoot ? ? this.attachShadow(this.constructor.shadowRootOptions);
        return s(e, this.constructor.elementStyles), e
    }
    connectedCallback() {
        this.renderRoot ? ? = this.createRenderRoot(), this.enableUpdating(!0), this._$EO ? .forEach(e => e.hostConnected ? .())
    }
    enableUpdating(e) {}
    disconnectedCallback() {
        this._$EO ? .forEach(e => e.hostDisconnected ? .())
    }
    attributeChangedCallback(e, t, n) {
        this._$AK(e, n)
    }
    _$ET(e, t) {
        let n = this.constructor.elementProperties.get(e),
            r = this.constructor._$Eu(e, n);
        if (r !== void 0 && !0 === n.reflect) {
            let i = (n.converter ? .toAttribute === void 0 ? m : n.converter).toAttribute(t, n.type);
            this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null
        }
    }
    _$AK(e, t) {
        let n = this.constructor,
            r = n._$Eh.get(e);
        if (r !== void 0 && this._$Em !== r) {
            let e = n.getPropertyOptions(r),
                i = typeof e.converter == `function` ? {
                    fromAttribute: e.converter
                } : e.converter ? .fromAttribute === void 0 ? m : e.converter;
            this._$Em = r;
            let a = i.fromAttribute(t, e.type);
            this[r] = a ? ? this._$Ej ? .get(r) ? ? a, this._$Em = null
        }
    }
    requestUpdate(e, t, n, r = !1, i) {
        if (e !== void 0) {
            let a = this.constructor;
            if (!1 === r && (i = this[e]), n ? ? = a.getPropertyOptions(e), !((n.hasChanged ? ? h)(i, t) || n.useDefault && n.reflect && i === this._$Ej ? .get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
            this.C(e, t, n)
        }!1 === this.isUpdatePending && (this._$ES = this._$EP())
    }
    C(e, t, {
        useDefault: n,
        reflect: r,
        wrapped: i
    }, a) {
        n && !(this._$Ej ? ? = new Map).has(e) && (this._$Ej.set(e, a ? ? t ? ? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ? ? = new Set).add(e))
    }
    async _$EP() {
        this.isUpdatePending = !0;
        try {
            await this._$ES
        } catch (e) {
            Promise.reject(e)
        }
        let e = this.scheduleUpdate();
        return e != null && await e, !this.isUpdatePending
    }
    scheduleUpdate() {
        return this.performUpdate()
    }
    performUpdate() {
        if (!this.isUpdatePending) return;
        if (!this.hasUpdated) {
            if (this.renderRoot ? ? = this.createRenderRoot(), this._$Ep) {
                for (let [e, t] of this._$Ep) this[e] = t;
                this._$Ep = void 0
            }
            let e = this.constructor.elementProperties;
            if (e.size > 0)
                for (let [t, n] of e) {
                    let {
                        wrapped: e
                    } = n, r = this[t];
                    !0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r)
                }
        }
        let e = !1,
            t = this._$AL;
        try {
            e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO ? .forEach(e => e.hostUpdate ? .()), this.update(t)) : this._$EM()
        } catch (t) {
            throw e = !1, this._$EM(), t
        }
        e && this._$AE(t)
    }
    willUpdate(e) {}
    _$AE(e) {
        this._$EO ? .forEach(e => e.hostUpdated ? .()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e)
    }
    _$EM() {
        this._$AL = new Map, this.isUpdatePending = !1
    }
    get updateComplete() {
        return this.getUpdateComplete()
    }
    getUpdateComplete() {
        return this._$ES
    }
    shouldUpdate(e) {
        return !0
    }
    update(e) {
        this._$Eq && = this._$Eq.forEach(e => this._$ET(e, this[e])), this._$EM()
    }
    updated(e) {}
    firstUpdated(e) {}
};
_.elementStyles = [], _.shadowRootOptions = {
    mode: `open`
}, _[p(`elementProperties`)] = new Map, _[p(`finalized`)] = new Map, ae ? .({
    ReactiveElement: _
}), (f.reactiveElementVersions ? ? = []).push(`2.1.2`);

const v = globalThis,
    y = e => e,
    b = v.trustedTypes,
    x = b ? b.createPolicy(`lit-html`, {
        createHTML: e => e
    }) : void 0,
    S = `$lit$`,
    C = `lit$${Math.random().toFixed(9).slice(2)}$`,
    w = `?` + C,
    oe = `<${w}>`,
    T = document,
    E = () => T.createComment(``),
    D = e => e === null || typeof e != `object` && typeof e != `function`,
    O = Array.isArray,
    se = e => O(e) || typeof e ? .[Symbol.iterator] == `function`,
    k = `[ 	
\f\r]`,
    A = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,
    ce = /-->/g,
    le = />/g,
    j = RegExp(`>|${k}(?:([^\\s"'>=/]+)(${k}*=${k}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, `g`),
    ue = /'/g,
    de = /"/g,
    fe = /^(?:script|style|textarea|title)$/i,
    pe = e => (t, ...n) => ({
        _$litType$: e,
        strings: t,
        values: n
    }),
    me = pe(1),
    he = pe(2),
    M = Symbol.for(`lit-noChange`),
    N = Symbol.for(`lit-nothing`),
    P = new WeakMap,
    F = T.createTreeWalker(T, 129);

function I(e, t) {
    if (!O(e) || !e.hasOwnProperty(`raw`)) throw Error(`WDG-008`);
    return x === void 0 ? t : x.createHTML(t)
}
const L = (e, t) => {
    let n = e.length - 1,
        r = [],
        i, a = t === 2 ? `<svg>` : t === 3 ? `<math>` : ``,
        o = A;
    for (let t = 0; t < n; t++) {
        let n = e[t],
            s, c, l = -1,
            u = 0;
        for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === A ? c[1] === `!--` ? o = ce : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = j) : (fe.test(c[2]) && (i = RegExp(`</` + c[2], `g`)), o = j) : o = le : o === j ? c[0] === `>` ? (o = i ? ? A, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? j : c[3] === `"` ? de : ue) : o === de || o === ue ? o = j : o === ce || o === le ? o = A : (o = j, i = void 0);
        let d = o === j && e[t + 1].startsWith(`/>`) ? ` ` : ``;
        a += o === A ? n + oe : l >= 0 ? (r.push(s), n.slice(0, l) + S + n.slice(l) + C + d) : n + C + (l === -2 ? t : d)
    }
    return [I(e, a + (e[n] || `<?>`) + (t === 2 ? `</svg>` : t === 3 ? `</math>` : ``)), r]
};
var R = class e {
    constructor({
        strings: t,
        _$litType$: n
    }, r) {
        let i;
        this.parts = [];
        let a = 0,
            o = 0,
            s = t.length - 1,
            c = this.parts,
            [l, u] = L(t, n);
        if (this.el = e.createElement(l, r), F.currentNode = this.el.content, n === 2 || n === 3) {
            let e = this.el.content.firstChild;
            e.replaceWith(...e.childNodes)
        }
        for (;
            (i = F.nextNode()) !== null && c.length < s;) {
            if (i.nodeType === 1) {
                if (i.hasAttributes())
                    for (let e of i.getAttributeNames())
                        if (e.endsWith(S)) {
                            let t = u[o++],
                                n = i.getAttribute(e).split(C),
                                r = /([.?@])?(.*)/.exec(t);
                            c.push({
                                type: 1,
                                index: a,
                                name: r[2],
                                strings: n,
                                ctor: r[1] === `.` ? ge : r[1] === `?` ? _e : r[1] === `@` ? ve : H
                            }), i.removeAttribute(e)
                        } else e.startsWith(C) && (c.push({
                            type: 6,
                            index: a
                        }), i.removeAttribute(e));
                if (fe.test(i.tagName)) {
                    let e = i.textContent.split(C),
                        t = e.length - 1;
                    if (t > 0) {
                        i.textContent = b ? b.emptyScript : ``;
                        for (let n = 0; n < t; n++) i.append(e[n], E()), F.nextNode(), c.push({
                            type: 2,
                            index: ++a
                        });
                        i.append(e[t], E())
                    }
                }
            } else if (i.nodeType === 8)
                if (i.data === w) c.push({
                    type: 2,
                    index: a
                });
                else {
                    let e = -1;
                    for (;
                        (e = i.data.indexOf(C, e + 1)) !== -1;) c.push({
                        type: 7,
                        index: a
                    }), e += C.length - 1
                }
            a++
        }
    }
    static createElement(e, t) {
        let n = T.createElement(`template`);
        return n.innerHTML = e, n
    }
};

function z(e, t, n = e, r) {
    if (t === M) return t;
    let i = r === void 0 ? n._$Cl : n._$Co ? .[r],
        a = D(t) ? void 0 : t._$litDirective$;
    return i ? .constructor !== a && (i ? ._$AO ? .(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ? ? = [])[r] = i), i !== void 0 && (t = z(e, i._$AS(e, t.values), i, r)), t
}
var B = class {
        constructor(e, t) {
            this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t
        }
        get parentNode() {
            return this._$AM.parentNode
        }
        get _$AU() {
            return this._$AM._$AU
        }
        u(e) {
            let {
                el: {
                    content: t
                },
                parts: n
            } = this._$AD, r = (e ? .creationScope ? ? T).importNode(t, !0);
            F.currentNode = r;
            let i = F.nextNode(),
                a = 0,
                o = 0,
                s = n[0];
            for (; s !== void 0;) {
                if (a === s.index) {
                    let t;
                    s.type === 2 ? t = new V(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ye(i, this, e)), this._$AV.push(t), s = n[++o]
                }
                a !== s ? .index && (i = F.nextNode(), a++)
            }
            return F.currentNode = T, r
        }
        p(e) {
            let t = 0;
            for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++
        }
    },
    V = class e {
        get _$AU() {
            return this._$AM ? ._$AU ? ? this._$Cv
        }
        constructor(e, t, n, r) {
            this.type = 2, this._$AH = N, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r ? .isConnected ? ? !0
        }
        get parentNode() {
            let e = this._$AA.parentNode,
                t = this._$AM;
            return t !== void 0 && e ? .nodeType === 11 && (e = t.parentNode), e
        }
        get startNode() {
            return this._$AA
        }
        get endNode() {
            return this._$AB
        }
        _$AI(e, t = this) {
            e = z(this, e, t), D(e) ? e === N || e == null || e === `` ? (this._$AH !== N && this._$AR(), this._$AH = N) : e !== this._$AH && e !== M && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? se(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e)
        }
        O(e) {
            return this._$AA.parentNode.insertBefore(e, this._$AB)
        }
        T(e) {
            this._$AH !== e && (this._$AR(), this._$AH = this.O(e))
        }
        _(e) {
            this._$AH !== N && D(this._$AH) ? this._$AA.nextSibling.data = e : this.T(T.createTextNode(e)), this._$AH = e
        }
        $(e) {
            let {
                values: t,
                _$litType$: n
            } = e, r = typeof n == `number` ? this._$AC(e) : (n.el === void 0 && (n.el = R.createElement(I(n.h, n.h[0]), this.options)), n);
            if (this._$AH ? ._$AD === r) this._$AH.p(t);
            else {
                let e = new B(r, this),
                    n = e.u(this.options);
                e.p(t), this.T(n), this._$AH = e
            }
        }
        _$AC(e) {
            let t = P.get(e.strings);
            return t === void 0 && P.set(e.strings, t = new R(e)), t
        }
        k(t) {
            O(this._$AH) || (this._$AH = [], this._$AR());
            let n = this._$AH,
                r, i = 0;
            for (let a of t) i === n.length ? n.push(r = new e(this.O(E()), this.O(E()), this, this.options)) : r = n[i], r._$AI(a), i++;
            i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i)
        }
        _$AR(e = this._$AA.nextSibling, t) {
            for (this._$AP ? .(!1, !0, t); e !== this._$AB;) {
                let t = y(e).nextSibling;
                y(e).remove(), e = t
            }
        }
        setConnected(e) {
            this._$AM === void 0 && (this._$Cv = e, this._$AP ? .(e))
        }
    },
    H = class {
        get tagName() {
            return this.element.tagName
        }
        get _$AU() {
            return this._$AM._$AU
        }
        constructor(e, t, n, r, i) {
            this.type = 1, this._$AH = N, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== `` || n[1] !== `` ? (this._$AH = Array(n.length - 1).fill(new String), this.strings = n) : this._$AH = N
        }
        _$AI(e, t = this, n, r) {
            let i = this.strings,
                a = !1;
            if (i === void 0) e = z(this, e, t, 0), a = !D(e) || e !== this._$AH && e !== M, a && (this._$AH = e);
            else {
                let r = e,
                    o, s;
                for (e = i[0], o = 0; o < i.length - 1; o++) s = z(this, r[n + o], t, o), s === M && (s = this._$AH[o]), a || = !D(s) || s !== this._$AH[o], s === N ? e = N : e !== N && (e += (s ? ? ``) + i[o + 1]), this._$AH[o] = s
            }
            a && !r && this.j(e)
        }
        j(e) {
            e === N ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ? ? ``)
        }
    },
    ge = class extends H {
        constructor() {
            super(...arguments), this.type = 3
        }
        j(e) {
            this.element[this.name] = e === N ? void 0 : e
        }
    },
    _e = class extends H {
        constructor() {
            super(...arguments), this.type = 4
        }
        j(e) {
            this.element.toggleAttribute(this.name, !!e && e !== N)
        }
    },
    ve = class extends H {
        constructor(e, t, n, r, i) {
            super(e, t, n, r, i), this.type = 5
        }
        _$AI(e, t = this) {
            if ((e = z(this, e, t, 0) ? ? N) === M) return;
            let n = this._$AH,
                r = e === N && n !== N || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive,
                i = e !== N && (n === N || r);
            r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e
        }
        handleEvent(e) {
            typeof this._$AH == `function` ? this._$AH.call(this.options ? .host ? ? this.element, e) : this._$AH.handleEvent(e)
        }
    },
    ye = class {
        constructor(e, t, n) {
            this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n
        }
        get _$AU() {
            return this._$AM._$AU
        }
        _$AI(e) {
            z(this, e)
        }
    };
const be = {
        M: S,
        P: C,
        A: w,
        C: 1,
        L,
        R: B,
        D: se,
        V: z,
        I: V,
        H,
        N: _e,
        U: ve,
        B: ge,
        F: ye
    },
    xe = v.litHtmlPolyfillSupport;
xe ? .(R, V), (v.litHtmlVersions ? ? = []).push(`3.3.3`);
const Se = (e, t, n) => {
        let r = n ? .renderBefore ? ? t,
            i = r._$litPart$;
        if (i === void 0) {
            let e = n ? .renderBefore ? ? null;
            r._$litPart$ = i = new V(t.insertBefore(E(), e), e, void 0, n ? ? {})
        }
        return i._$AI(e), i
    },
    U = globalThis

;
var W = class extends _ {
    constructor() {
        super(...arguments), this.renderOptions = {
            host: this
        }, this._$Do = void 0
    }
    createRenderRoot() {
        let e = super.createRenderRoot();
        return this.renderOptions.renderBefore ? ? = e.firstChild, e
    }
    update(e) {
        let t = this.render();
        this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Se(t, this.renderRoot, this.renderOptions)
    }
    connectedCallback() {
        super.connectedCallback(), this._$Do ? .setConnected(!0)
    }
    disconnectedCallback() {
        super.disconnectedCallback(), this._$Do ? .setConnected(!1)
    }
    render() {
        return M
    }
};
W._$litElement$ = !0, W.finalized = !0, U.litElementHydrateSupport ? .({
    LitElement: W
});
const Ce = U.litElementPolyfillSupport;
Ce ? .({
    LitElement: W
}), (U.litElementVersions ? ? = []).push(`4.2.2`);

function we() {
    return window.is_test || !1
}
let G = -1;

function K() {
    let e = performance.now();
    return G < 0 && (G = e, setTimeout(() => G = -1)), e - G > 30
}
async function Te() {
    await (globalThis.scheduler ? .yield ? .() ? ? new Promise(e => {
        let {
            port1: t,
            port2: n
        } = new MessageChannel;
        t.onmessage = e, n.postMessage(0)
    })), G = -1, K()
}
K();
const q = new WeakMap;

function Ee(e) {
    return e
}

function De(e) {
    return e.isBaseElement || !1
}
var Oe = class extends W {
    constructor(...e) {
        super(...e), this.isBaseElement = !0
    }
    static# e = this.shadowRootOptions = { ...W.shadowRootOptions,
        mode: `closed`
    };
    createRenderRoot() {
        if (!q.has(this)) {
            let e = super.createRenderRoot();
            q.set(this, e)
        }
        return null
    }
    _testRoot() {
        return null
    }
    scheduleUpdate() {
        return K() ? Te().then(() => super.scheduleUpdate()) : super.scheduleUpdate()
    }
    update(e) {
        let t = this.render();
        this.hasUpdated || (this.renderOptions.isConnected = this.isConnected);
        let n = q.get(this);
        _.prototype.update.call(this, e), Ee(this).__childPart = Se(t, n, this.renderOptions)
    }
    addStyles(e) {
        let t = q.get(this);
        t instanceof ShadowRoot && !t.adoptedStyleSheets.includes(e) && (t.adoptedStyleSheets = [...t.adoptedStyleSheets, e])
    }
};
const ke = `css-vars-observer-register`;
var Ae = class extends CustomEvent {
    constructor(e) {
        super(ke, {
            bubbles: !0,
            composed: !0,
            detail: e
        })
    }
};
const je = `theme-observer-register`;
var Me = class extends CustomEvent {
    constructor(e) {
        super(je, {
            bubbles: !0,
            composed: !0,
            detail: e
        })
    }
};

const J = {
        ATTRIBUTE: 1,
        CHILD: 2,
        PROPERTY: 3,
        BOOLEAN_ATTRIBUTE: 4,
        EVENT: 5,
        ELEMENT: 6
    },
    Y = e => (...t) => ({
        _$litDirective$: e,
        values: t
    });
var X = class {
    constructor(e) {}
    get _$AU() {
        return this._$AM._$AU
    }
    _$AT(e, t, n) {
        this._$Ct = e, this._$AM = t, this._$Ci = n
    }
    _$AS(e, t) {
        return this.update(e, t)
    }
    update(e, t) {
        return this.render(...t)
    }
};
const Z = Y(class extends X {
        constructor(e) {
            if (super(e), e.type !== J.ATTRIBUTE || e.name !== `class` || e.strings ? .length > 2) throw Error(`WDG-055`)
        }
        render(e) {
            return ` ` + Object.keys(e).filter(t => e[t]).join(` `) + ` `
        }
        update(e, [t]) {
            if (this.st === void 0) {
                this.st = new Set, e.strings !== void 0 && (this.nt = new Set(e.strings.join(` `).split(/\s/).filter(e => e !== ``)));
                for (let e in t) t[e] && !this.nt ? .has(e) && this.st.add(e);
                return this.render(t)
            }
            let n = e.element.classList;
            for (let e of this.st) e in t || (n.remove(e), this.st.delete(e));
            for (let e in t) {
                let r = !!t[e];
                r === this.st.has(e) || this.nt ? .has(e) || (r ? (n.add(e), this.st.add(e)) : (n.remove(e), this.st.delete(e)))
            }
            return M
        }
    }),
    Ne = Y(class extends X {
        constructor(e) {

            if (super(e), e.type !== J.ATTRIBUTE || e.name !== `style` || e.strings ? .length > 2) throw Error(`WDG-038`)
        }
        render(e) {
            return Object.keys(e).reduce((t, n) => {
                let r = e[n];
                return r == null ? t : t + `${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`
            }, ``)
        }
        update(e, [t]) {
            let {
                style: n
            } = e.element;
            if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
            for (let e of this.ft) t[e] ? ? (this.ft.delete(e), e.includes(`-`) ? n.removeProperty(e) : n[e] = null);
            for (let e in t) {
                let r = t[e];
                if (r != null) {
                    this.ft.add(e);
                    let t = typeof r == `string` && r.endsWith(` !important`);
                    e.includes(`-`) || t ? n.setProperty(e, t ? r.slice(0, -11) : r, t ? `important` : ``) : n[e] = r
                }
            }
            return M
        }
    });
var Pe = class {#
        e;#
        t = null;#
        n;#
        r = Symbol();#
        i = null;#
        a = !1;
        get value() {
            return this.#a || = !0, this.#t
        }
        get dir() {
            return this.value ? .dir ? ? `ltr`
        }
        constructor(e, t) {
            this.#e = e, this.#n = t, e.addController(this)
        }
        hostConnected() {
            this.#e.dispatchEvent(new Me({
                callback: e => {
                    this.#o(e)
                },
                registerRemoveSignal: e => {
                    this.#i = e
                },
                id: this.#r
            }))
        }
        hostDisconnected() {
            this.#i ? .()
        }#
        o = e => {
            this.#t = e, this.#n.callback ? .(this.#t), this.#a && this.#e.requestUpdate()
        }
    },
    Fe = o `:host([data-skeleton-internal]) [skeleton]{position:relative!important;visibility:hidden;inline-size:var(--N);block-size:var(--M);--d:var(--a) var(--b);--n:var(--d, var(--c));--jb:skeleton-fade-in 1s ease-in 0s forwards, skeleton-pulse 1s ease-in-out 1s infinite alternate !important}@supports (color:light-dark(red,red)){:host([data-skeleton-internal]) [skeleton]{--n:light-dark(var(--c), var(--b))}}@supports not (color:light-dark(tan,tan)){:is(:host([data-skeleton-internal]) [skeleton]) *{--d:var(--a) var(--b);--n:var(--d, var(--c))}}:host([data-skeleton-internal]) [skeleton]:after{content:"";visibility:visible;position:absolute;inset-block-start:0;inset-inline-start:0;inline-size:var(--N,100%);block-size:var(--M,100%);background-color:var(--Xb,var(--n));opacity:1;animation:var(--L,var(--jb));border-radius:var(--Vb);clip-path:none;border-width:var(--Wb,0);border-style:solid;border-color:var(--n)}@media (prefers-reduced-motion:reduce){:host([data-skeleton-internal]) [skeleton]{--L:none}}@keyframes skeleton-pulse{0%{opacity:1}to{opacity:.4}}@keyframes skeleton-fade-in{0%{opacity:0}to{opacity:1}}`;
const Ie = new CSSStyleSheet;
Ie.replaceSync(Fe.toString());
const Q = Symbol(`skeletonOptions`);

function Le(e) {
    return function(t) {
        return class extends t {
            constructor(...t) {
                super(...t), this[Q] = e, this.Lj = !1
            }
            mj() {
                return this[Q]
            }
            Gj() {
                return Ie
            }
        }
    }
}

function Re(e) {
    return typeof e == `object` && !!e && Q in e && typeof e.mj == `function`
}

function ze(e, t, n = {}, r = {}) {
    return me `<svg class=${Z(n)} style=${Ne(r)} width=${t.w} height=${t.h} viewBox=${t.vb} xmlns="http://www.w3.org/2000/svg" > ${e}</svg>`
}
var Be = class {#
    e;#
    t;#
    n = Symbol();#
    r = null;#
    i = null;#
    a = !1;
    get value() {
        return this.#a || = !0, this.#i
    }
    constructor(e, t) {
        this.#e = e, this.#t = t, e.addController(this)
    }
    hostConnected() {
        this.#e.dispatchEvent(new Ae({
            id: this.#n,
            props: this.#t.props,
            callback: (e, t) => {
                this.#i = e, this.#t.callback ? .(e, t), this.#a && this.#e.requestUpdate()
            },
            registerRemoveSignal: e => {
                this.#r = e
            }
        }))
    }
    hostDisconnected() {
        this.#r ? .()
    }
};

function Ve(e, t) {
    let n = e;
    for (; n;) {
        let e = n.getRootNode();
        if (e instanceof ShadowRoot) {
            let r = e.host,
                i = r.tagName.toLowerCase();
            if ((i.startsWith(`tv-`) || i.startsWith(`lwc-`)) && t(r)) break;
            n = r
        } else n = null
    }
}

function $(e, t) {
    let n = (e.getAttribute(`exportparts`) || ``).split(`,`).map(e => e.trim()).filter(e => e.length > 0),
        r = new Set([...n, ...t]);
    e.setAttribute(`exportparts`, [...r].join(`, `))
}

function He(e, t) {
    t.length !== 0 && ($(e, t), Ve(e, e => ($(e, t), !1)))
}
export {
    he as C, o as E, be as S, m as T, Te as _, Re as a, M as b, Ne as c, X as d, J as f, De as g, Oe as h, ze as i, Z as l, ke as m, Ve as n, Le as o, je as p, Be as r, Pe as s, He as t, Y as u, we as v, h as w, me as x, N as y
};
/*! For license information please see chunks/e7Q9ztlwHu.js.LEGAL.txt */