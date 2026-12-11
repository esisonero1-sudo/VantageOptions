"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [89823], {
        867585(e, i, r) {
            function t(e, i, r, t) {
                let n = 0;
                if (e > 0 && i > 0) {
                    let i = e;
                    for (r && t && (i /= t); i > 1;) i /= 10, n++
                }
                return n
            }
            r.d(i, {
                calculateDecimal: () => t
            })
        },
        489823(e, i, r) {
            r.d(i, {
                PriceFormatter: () => E
            });
            var t = r(478243),
                n = r(867585),
                o = r(712745),
                a = r.n(o),
                s = r(639081),
                c = r(368392),
                l = r(282653),
                m = r(93738),
                u = r(826408),
                h = r(965735);
            var p = r(708718);

            function g(e) {
                return e ? (0, o.Big)(e.minMove).div(e.priceScale).toNumber() : NaN
            }

            function v(e) {
                const {
                    minTick: i,
                    price: r,
                    variableMinTickData: n,
                    shouldCheckForEquality: o
                } = e, a = (0, t.isNumber)(i) ? f(i) : i;
                return void 0 === n ? a : function(e, i, r = !1) {
                    for (let t = 0; t < i.length; t++) {
                        if (e < i[t].price) return i[t].minTick;
                        if (r && e === i[t].price) return i[t].minTick
                    }
                    return i[i.length - 1].minTick
                }(r, n, o)
            }

            function f(e) {
                const i = function(e) {
                        return (new(a())(e).toFixed().split(".")[1] || "").length
                    }(e),
                    r = Math.pow(10, i);
                return {
                    priceScale: r,
                    minMove: (0, o.Big)(e).mul(r).toNumber()
                }
            }

            function M(e, i) {
                const r = [{
                    minTick: (0, t.isNumber)(e) ? f(e) : e,
                    price: 1 / 0,
                    maxIndex: 1 / 0
                }];
                try {
                    const e = i.split(" ").map((e, i) => (0, p.isEven)(i) ? function(e) {
                        const i = Number(e);
                        if (Number.isFinite(i)) return f(i); {
                            const i = e.split("/");
                            if (i.length < 2 || i.length > 3) throw new Error(`Unexpected mintick: ${e}`);
                            const r = Number(i[1]),
                                t = Number(i[0]);
                            if (!Number.isFinite(r) || !Number.isFinite(t)) throw new Error(`Unexpected mintick: ${e}`);
                            const n = 3 === i.length ? Number(i[2]) : void 0;
                            if (void 0 !== n && !Number.isFinite(n)) throw new Error(`Unexpected mintick: ${e}`);
                            const o = {
                                priceScale: r,
                                minMove: t
                            };
                            return void 0 !== n && (o.minMove2 = n), o
                        }
                    }(e) : function(e) {
                        const i = Number(e);
                        if (Number.isNaN(i)) throw new Error(`Unexpected price limit: ${e}`);
                        return i
                    }(e));
                    if ((0, p.isEven)(e.length)) throw new Error("Theme must not be event number of elements");
                    const r = [];
                    for (let i = 0; i < e.length; i += 2) {
                        const t = e[i + 1] ? ? 1 / 0,
                            n = r[r.length - 1] ? .price ? ? 0,
                            a = r[r.length - 1] ? .maxIndex ? ? 0,
                            s = t === 1 / 0 ? 1 / 0 : new o.Big(t).minus(n).div(g(e[i])).plus(a).toNumber();
                        r.push({
                            minTick: e[i],
                            price: t,
                            maxIndex: s
                        })
                    }
                    return r
                } catch {
                    return r
                }
            }

            function _(e, i, r) {
                const t = (0, u.ensureNotNull)(v({
                        price: r,
                        minTick: null,
                        variableMinTickData: i,
                        shouldCheckForEquality: !0
                    })),
                    {
                        priceScale: o,
                        minMove: a,
                        minMove2: s
                    } = t;
                return {
                    priceScale: o,
                    minMove: a,
                    fractionalLength: (0, n.calculateDecimal)(o, a, e, s)
                }
            }
            class d {
                formatImpl(e, i = {}) {
                    const {
                        signPositive: r,
                        signNegative: t = !0,
                        tailSize: n,
                        cutFractionalByPrecision: o = !1,
                        useRtlFormat: a = !0,
                        variableMinTickDataPrice: s,
                        ignoreLocaleNumberFormat: c,
                        noExponentialForm: l,
                        removeAllEndingZeros: m
                    } = i;
                    let u = "";
                    e < 0 ? u = !1 === t ? "" : "−" : e && !0 === r && (u = "+");
                    const p = this._formatUnsigned(Math.abs(e), {
                            tailSize: n,
                            cutFractionalByPrecision: o,
                            variableMinTickDataPrice: s,
                            ignoreLocaleNumberFormat: c,
                            noExponentialForm: l,
                            removeAllEndingZeros: m
                        }),
                        g = "0" === p ? p : u + p;
                    return a ? (0, h.forceLTRStr)(g) : g
                }
                parse(e, i) {
                    return "+" === (e = (e = (0, h.stripLTRMarks)(e)).replace("−", "-"))[0] && (e = e.substring(1)), this._parseUnsigned(e, i)
                }
                _removeEndingZeros(e, i) {
                    for (let r = 0; r < i && "0" === e[e.length - 1]; r++) e = e.substring(0, e.length - 1);
                    return e
                }
                constructor(e) {
                    this._formatterErrors = {
                        custom: m.t(null, void 0, r(61618)),
                        fraction: m.t(null, void 0, r(968815)),
                        secondFraction: m.t(null, void 0, r(850298))
                    };
                    const {
                        priceScale: i,
                        minMove: t,
                        minMove2: n,
                        ignoreMinMove: o,
                        variableMinTick: a,
                        fractionalLength: s
                    } = e;
                    this._priceScale = i, this._minMove = t, this._minMove2 = n, this._ignoreMinMove = o, this._fractionalLength = s, this._variableMinTickData = void 0 === a ? void 0 : M({
                        priceScale: i,
                        minMove: t,
                        minMove2: n
                    }, a)
                }
            }
            class b extends d {
                hasForexAdditionalPrecision() {
                    return 10 === this._minMove2
                }
                _parseUnsigned(e, i) {
                    return this._parseAsDecimal(e, i)
                }
                _formatUnsigned(e, i) {
                    const {
                        tailSize: r,
                        cutFractionalByPrecision: t = !1,
                        variableMinTickDataPrice: n,
                        ignoreLocaleNumberFormat: o,
                        noExponentialForm: a,
                        removeAllEndingZeros: s = !1
                    } = i, c = {
                        price: Math.abs(e),
                        priceScale: this._priceScale,
                        minMove: this._minMove,
                        fractionalLength: this._fractionalLength,
                        tailSize: r,
                        cutFractionalByPrecision: t,
                        ignoreLocaleNumberFormat: o,
                        noExponentialForm: a,
                        removeAllEndingZeros: s
                    };
                    return void 0 !== this._variableMinTickData && (Object.assign(c, _(!1, this._variableMinTickData, n ? ? c.price)), this._ignoreMinMove && (c.minMove = 1)), this._formatAsDecimal(c)
                }
                _formatAsDecimal(e) {
                    const {
                        price: i,
                        priceScale: r,
                        minMove: t,
                        fractionalLength: n = 0,
                        tailSize: a = 0,
                        cutFractionalByPrecision: m,
                        ignoreLocaleNumberFormat: u = this._ignoreLocaleNumberFormat,
                        noExponentialForm: h = this._noExponentialForm,
                        removeAllEndingZeros: p
                    } = e, g = (0, l.getNumberFormat)(u);
                    if (i >= 1e21 && !h) return i.toString().replace(".", g.decimalSign);
                    const v = Math.pow(10, a) * r / (m ? 1 : t),
                        f = 1 / v;
                    let M;
                    if (v > 1) M = Math.floor(i);
                    else {
                        const e = Math.round(i / f) * f;
                        M = 0 === Math.round((i - e) / f) ? e : e + f
                    }
                    let _ = "";
                    if (v > 1) {
                        let e = m ? new o.Big(i).mul(v).round(void 0, 0).minus(new o.Big(M).mul(v)).toNumber() : parseFloat((Math.round(i * v) - M * v).toFixed(n));
                        e >= v && (e -= v, M += 1), e = m ? new o.Big(e).round(n, 0).toNumber() : Math.round(parseFloat(e.toFixed(n)) * t);
                        const r = (0, s.numberToStringWithLeadingZero)(e, n + a);
                        if (!h && i < 1 && n >= 10 && r.startsWith("0000")) {
                            let e = 4;
                            for (let i = e; i < r.length && "0" === r[i]; i++) e++;
                            const i = this._removeEndingZeros(r.slice(e), n);
                            return "" === i ? "0" : `0${g.decimalSign}${i}e-${e}`
                        }
                        const c = this._removeEndingZeros(r, p ? r.length : a);
                        _ = c ? g.decimalSign + c : c
                    }
                    const d = (0, c.formatNumber)(M, g, void 0, h);
                    return d.includes("e") ? d : d + _
                }
                _parseAsDecimal(e, i = {}) {
                    const {
                        ignoreLocaleNumberFormat: r
                    } = i, t = (0, l.getNumberFormat)(this._ignoreLocaleNumberFormat || r), n = (0, c.parseNumber)(e, t);
                    return Number.isFinite(n) ? {
                        value: n,
                        res: !0,
                        suggest: this.formatImpl(n)
                    } : {
                        error: this._formatterErrors.custom,
                        res: !1
                    }
                }
                constructor(e) {
                    super(e);
                    const {
                        ignoreLocaleNumberFormat: i,
                        noExponentialForm: r
                    } = e;
                    this._ignoreLocaleNumberFormat = i, this._noExponentialForm = r
                }
            }
            const F = "'",
                N = new RegExp(/^(-?)[0-9]+$/);
            class S extends d {
                hasForexAdditionalPrecision() {
                    return !1
                }
                _parseUnsigned(e) {
                    return this._minMove2 ? this._parseAsDoubleFractional(e) : this._parseAsSingleFractional(e)
                }
                _formatUnsigned(e, i) {
                    const {
                        tailSize: r,
                        variableMinTickDataPrice: t
                    } = i, n = {
                        price: Math.abs(e),
                        priceScale: this._priceScale,
                        minMove: this._minMove,
                        minMove2: this._minMove2,
                        fractionalLength: (0, u.ensureDefined)(this._fractionalLength),
                        tailSize: r
                    };
                    return void 0 !== this._variableMinTickData && Object.assign(n, _(!0, this._variableMinTickData, t ? ? n.price)),
                        this._formatAsFractional(n)
                }
                _parseAsSingleFractional(e) {
                    let i = N.exec(e);
                    if (i) {
                        const i = parseFloat(e);
                        return {
                            value: i,
                            res: !0,
                            suggest: this.formatImpl(i)
                        }
                    }
                    if (i = new RegExp("^(-?)([0-9]+)\\'([0-9]+)$").exec(e), i) {
                        const e = !!i[1],
                            r = parseInt(i[2]),
                            t = this._priceScale,
                            n = this._patchFractPart(parseInt(i[3]), 1, t);
                        if (n >= t || n < 0) return {
                            error: this._formatterErrors.fraction,
                            res: !1
                        };
                        let o = r + n / t;
                        return e && (o = -o), {
                            value: o,
                            res: !0,
                            suggest: this.formatImpl(o)
                        }
                    }
                    return {
                        error: this._formatterErrors.custom,
                        res: !1
                    }
                }
                _parseAsDoubleFractional(e) {
                    let i = N.exec(e);
                    if (i) {
                        const i = parseFloat(e);
                        return {
                            value: i,
                            res: !0,
                            suggest: this.formatImpl(i)
                        }
                    }
                    if (i = new RegExp("^(-?)([0-9]+)\\'([0-9]+)\\'([0-9]+)$").exec(e), i) {
                        const e = !!i[1],
                            r = parseInt(i[2]),
                            t = void 0 !== this._minMove2 && null !== this._minMove2 ? this._minMove2 : NaN,
                            n = this._priceScale / t,
                            o = this._minMove2,
                            a = this._patchFractPart(parseInt(i[3]), 1, n),
                            s = this._patchFractPart(parseInt(i[4]), 2, o);
                        if (a >= n || a < 0) return {
                            error: this._formatterErrors.fraction,
                            res: !1
                        };
                        if (null != o && s >= o || s < 0) return {
                            error: this._formatterErrors.secondFraction,
                            res: !1
                        };
                        let c = null != o ? r + a / n + s / (n * o) : NaN;
                        return e && (c = -c), {
                            value: c,
                            res: !0,
                            suggest: this.formatImpl(c)
                        }
                    }
                    return {
                        error: this._formatterErrors.custom,
                        res: !1
                    }
                }
                _patchFractPart(e, i, r) {
                    const t = {
                            0: 0,
                            5: 1
                        },
                        n = {
                            0: 0,
                            2: 1,
                            5: 2,
                            7: 3
                        },
                        o = {
                            0: 0,
                            1: 1,
                            2: 2,
                            3: 3,
                            5: 4,
                            6: 5,
                            7: 6,
                            8: 7
                        };
                    return 2 === r ? void 0 === t[e] ? -1 : t[e] : 4 === r ? void 0 === n[e] ? -1 : n[e] : 8 === r && 2 === i ? void 0 === o[e] ? -1 : o[e] : e
                }
                _formatAsFractional(e) {
                    const {
                        price: i,
                        tailSize: r,
                        priceScale: t,
                        minMove: n,
                        minMove2: o,
                        fractionalLength: a
                    } = e, c = t / n;
                    let l = Math.floor(i),
                        m = r ? Math.floor(i * c) - l * c : Math.round(i * c) - l * c;
                    m === c && (m = 0, l += 1);
                    let u = "";
                    if (r) {
                        let e = (i - l - m / c) * c;
                        e = Math.round(e * Math.pow(10, r)), u = (0, s.numberToStringWithLeadingZero)(e, r), u = this._removeEndingZeros(u, r)
                    }
                    if (!a) throw new Error("_fractionalLength is not calculated");
                    let h = "";
                    if (o) {
                        const e = m % o;
                        m = (m - e) / o;
                        const i = (0, s.numberToStringWithLeadingZero)(m, a),
                            r = this._getFractPart(e, 2, o);
                        h = i + F + r
                    } else m = this._getFractPart(m, 1, t), h = (0, s.numberToStringWithLeadingZero)(m * n, a);
                    return l.toString() + F + h + u
                }
                _getFractPart(e, i, r) {
                    const t = [0, 5],
                        n = [0, 2, 5, 7],
                        o = [0, 1, 2, 3, 5, 6, 7, 8];
                    return 2 === r ? void 0 === t[e] ? -1 : t[e] : 4 === r ? void 0 === n[e] ? -1 : n[e] : 8 === r && 2 === i ? void 0 === o[e] ? -1 : o[e] : e
                }
            }
            class E {
                isFractional() {
                    return !!this._fractional
                }
                state() {
                    return {
                        minMove: this._minMove,
                        minMove2: this._minMove2,
                        priceScale: this._priceScale,
                        variableMinTick: this._variableMinTick,
                        ignoreMinMove: this._ignoreMinMove,
                        fractional: this._fractional,
                        noExponentialForm: this._noExponentialForm
                    }
                }
                formatChange(e, i, r) {
                    return this._implementation.formatImpl(e - i, { ...r,
                        variableMinTickDataPrice: Math.min(Math.abs(e), Math.abs(i))
                    })
                }
                format(e, i) {
                    return this._implementation.formatImpl(e, i)
                }
                parse(e, i) {
                    return this._implementation.parse(e, i)
                }
                hasForexAdditionalPrecision() {
                    return this._implementation.hasForexAdditionalPrecision()
                }
                static serialize(e) {
                    return e.state()
                }
                static deserialize(e) {
                    return new E(e)
                }
                constructor(e = {}) {
                    this.type = "price";
                    const {
                        minMove2: i,
                        fractional: r,
                        variableMinTick: o,
                        ignoreMinMove: a,
                        ignoreLocaleNumberFormat: s
                    } = e, c = (0, t.isNumber)(e.priceScale) && (0, t.isInteger)(e.priceScale) ? e.priceScale : 100;
                    if (c < 0) throw new TypeError("invalid base");
                    const l = !e.minMove || a ? 1 : e.minMove,
                        m = (0, n.calculateDecimal)(c, l, r, i),
                        u = { ...e,
                            minMove: l,
                            priceScale: c,
                            fractionalLength: m
                        };
                    this._priceScale = c, this._minMove = l, this._minMove2 = i, this._fractional = r, this._variableMinTick = o, this._ignoreMinMove = a, this._fractionalLength = m, this._ignoreLocaleNumberFormat = s, this._noExponentialForm = e.noExponentialForm, this._implementation = r ? new S(u) : new b(u)
                }
            }
        }
    }
]);