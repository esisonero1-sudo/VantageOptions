"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [44794], {
        187499(e, t, r) {
            r.d(t, {
                default: () => n
            });
            const n = {
                wrapper: "wrapper-hct2yJvK",
                animated: "animated-hct2yJvK",
                pulsation: "pulsation-hct2yJvK"
            }
        },
        181281(e, t, r) {
            function n(e) {
                e.preventDefault()
            }
            r.d(t, {
                preventDefault: () => n
            })
        },
        826408(e, t, r) {
            function n(e, t) {
                if (!e) throw new Error("Assertion failed" + (t ? `: ${t}` : ""))
            }

            function i(e, t) {
                if (void 0 === e) throw new Error(`${t??"Value"} is undefined`);
                return e
            }

            function o(e, t) {
                if (null === e) throw new Error(`${t??"Value"} is null`);
                return e
            }
            r.d(t, {
                assert: () => n,
                ensureDefined: () => i,
                ensureNotNull: () => o
            })
        },
        708718(e, t, r) {
            function n(e, t, r) {
                return Math.min(Math.max(e, t), r)
            }

            function i(e) {
                return e > 0 ? Math.floor(e) : Math.ceil(e)
            }

            function o(e) {
                return e % 2 == 0
            }
            r.d(t, {
                clamp: () => n,
                isEven: () => o,
                toInt: () => i
            })
        },
        680958(e, t, r) {
            r.d(t, {
                parseHtmlElement: () => i
            });
            const n = new WeakMap;

            function i(e, t) {
                const r = function(e, t) {
                        let r, i;
                        return r = null == t ? document.documentElement : 9 === t.nodeType ? t.documentElement : t, n && (i = n.get(r)), i || (i = r.ownerDocument.createRange(), i.selectNodeContents(r), n && n.set(r, i)), i.createContextualFragment(e)
                    }(e, t),
                    i = r.firstElementChild;
                return null !== i && r.removeChild(i), i
            }
        },
        452938(e, t, r) {
            r.d(t, {
                decodeHTMLEntities: () => l,
                htmlEscape: () => u
            });
            const n = /[<"'&>]/g,
                i = e => `&#${e.charCodeAt(0)};`,
                o = {
                    "&lt;": "<",
                    "&gt;": ">",
                    "&quot;": '"',
                    "&apos;": "'",
                    "&amp;": "&",
                    "&#60;": "<",
                    "&#62;": ">",
                    "&#34;": '"',
                    "&#39;": "'",
                    "&#039;": "'",
                    "&#38;": "&"
                },
                a = Object.assign({}, ...Object.entries(o).map(([e, t]) => ({
                    [t]: e
                }))),
                s = new RegExp(Object.keys(o).join("|"), "g");
            new RegExp(Object.keys(a).join("|"), "g");

            function l(e) {
                return e.replace(s, e => o[e] || e)
            }

            function u(e) {
                return e.replace(n, i)
            }
        },
        402536(e, t, r) {
            r.d(t, {
                PercentageFormatter: () => o
            });
            var n = r(965735),
                i = r(489823);
            class o extends i.PriceFormatter {
                state() {
                    return { ...super.state(),
                        percent: !0
                    }
                }
                parse(e, t) {
                    return e = e.replace("%", ""), super.parse(e, t)
                }
                format(e, t = {}) {
                    const {
                        useRtlFormat: r = !0
                    } = t, i = super.format(e, { ...t,
                        useRtlFormat: !1
                    }) + "%";
                    return r ? (0, n.forceLTRStr)(i) : i
                }
                static serialize(e) {
                    return e.state()
                }
                static deserialize(e) {
                    return new o(e)
                }
                constructor(e = {}) {
                    void 0 !== e.decimalPlaces && (e.priceScale = Math.pow(10, e.decimalPlaces)), super(e), this.type = "percentage"
                }
            }
        },
        671522(e, t, r) {
            r.d(t, {
                prepareCurrencyValue: () => i
            });
            var n = r(93738);

            function i(e) {
                let t = [];
                const r = e.currency_code ? o(e.currency_code) : o(e.value_unit_id || "", e.value_unit_info),
                    n = e.unit_info ? .name || e.unit_id;
                switch (e.measure) {
                    case "price":
                    case "unit":
                        t = [r, n];
                        break;
                    default:
                        t = [r]
                }
                return t.filter(Boolean).join(" / ")
            }

            function o(e, t) {
                switch (e) {
                    case "PCT":
                    case "PCTPAR":
                        return "%";
                    case "PCTGDP":
                        return n.t(null, {
                            context: "_max_len_9"
                        }, r(558412));
                    case "DEGC":
                        return "℃";
                    default:
                        return t ? .name || e
                }
            }
        },
        653990(e, t, r) {
            r.d(t, {
                getLanguage: () => o,
                mapLanguageCode: () => u,
                registerLanguageCodeMapper: () => l,
                registerLanguageGetter: () => i,
                tryGetLanguage: () => a
            });
            let n = null;

            function i(e) {
                n = e
            }

            function o() {
                if (!n) throw new Error("Language getter not registered. Call registerLanguageGetter() first.");
                return n()
            }

            function a() {
                return n ? n() : void 0
            }
            let s = e => e;

            function l(e) {
                s = e
            }

            function u(e) {
                return s(e)
            }
        },
        731730(e, t, r) {
            r.d(t, {
                PLACE_HOLDER: () => a,
                VolumeFormatter: () => u
            });
            var n = r(93738),
                i = r(478243),
                o = r(184267);
            const a = "---",
                s = [{
                    value: 3,
                    letter: "K"
                }, {
                    value: 6,
                    letter: "M"
                }, {
                    value: 9,
                    letter: "B"
                }, {
                    value: 12,
                    letter: "T"
                }];

            function l(e, t) {
                const r = e - t;
                return s.find(e => e.value >= r) ? ? s[s.length - 1]
            }
            class u {
                state() {
                    const {
                        ignoreLocaleNumberFormat: e,
                        ...t
                    } = this._options;
                    return t
                }
                format(e, t) {
                    if (!(0, i.isNumber)(e)) return a;
                    if (Math.abs(e) >= 1e100) return n.t(null, {
                        context: "volume-formatter"
                    }, r(57062));
                    let o = "";
                    Math.abs(e) < 1 && (e = +e.toFixed(this._precision)), e < 0 ? o = "−" : e > 0 && t ? .signPositive && (o = "+"), e = Math.abs(e);
                    const s = !!(t ? .ignoreLocaleNumberFormat ? ? this._options.ignoreLocaleNumberFormat);
                    if (this._noDimension) return `${o}${this._formatNumber(e,s,this._formatter)}`;
                    let u, c, m = Math.floor(Math.log10(e)) + 1;
                    if (m <= this._significantDigits && (e = +e.toFixed(this._precision), m = Math.floor(Math.log10(e)) + 1), m <= this._significantDigits) u = this._formatNumber(e, s, this._formatter);
                    else {
                        let t = l(m, this._significantDigits);
                        const r = Math.pow(10, t.value);
                        e = +(e / r).toFixed(this._dimensionPrecision) * r, t = l(Math.floor(Math.log10(e)) + 1, this._significantDigits), u = this._formatNumber(e / Math.pow(10, t.value), s, this._dimensionFormatter), c = t.letter
                    }
                    return c ? `${o}${u}${this._spaceBeforeDimension}${c}` : `${o}${u}`
                }
                parse(e, t) {
                    if (e === a) return {
                        error: "not a number",
                        res: !1,
                        value: NaN
                    };
                    const r = {
                            K: 1e3,
                            M: 1e6,
                            B: 1e9,
                            T: 1e12
                        },
                        n = (e = e.replace("−", "-")).slice(-1);
                    if (r.hasOwnProperty(n)) {
                        const o = this._formatter.parse(e.slice(0, -1).trim(), t),
                            a = o.res ? o.value : NaN;
                        return (0, i.isNumber)(a) ? {
                            res: !0,
                            value: a * r[n]
                        } : {
                            error: "not a number",
                            res: !1,
                            value: NaN
                        }
                    } {
                        const r = this._formatter.parse(e.trim(), t);
                        let n = r.res ? r.value : NaN;
                        return -0 === n && (n = 0), (0, i.isNumber)(n) ? {
                            res: !0,
                            value: n
                        } : {
                            error: "not a number",
                            res: !1,
                            value: NaN
                        }
                    }
                }
                static serialize(e) {
                    return e.state()
                }
                static deserialize(e) {
                    return new u(e)
                }
                _formatNumber(e, t, r) {
                    if (this._fractionalValues && 0 !== e) {
                        const t = 14 - Math.ceil(Math.log10(e)),
                            r = Math.pow(10, t);
                        e = Math.round(e * r) / r
                    }
                    return r.format(e, {
                        ignoreLocaleNumberFormat: t
                    })
                }
                constructor(e = {}) {
                    this.type = "volume";
                    const {
                        precision: t = 0,
                        minPrecision: r = 0,
                        dimensionPrecision: n = 2,
                        dimensionMinPrecision: i = 0,
                        significantDigits: a = 3,
                        ignoreLocaleNumberFormat: s,
                        noExponentialForm: l,
                        removeSpaceBeforeDimension: u,
                        noDimension: c = !1
                    } = e;
                    this._noDimension = c, this._precision = t, this._formatter = new o.NumericFormatter({
                        ignoreLocaleNumberFormat: s,
                        precision: this._precision,
                        minPrecision: r,
                        noExponentialForm: l
                    }), this._dimensionPrecision = n, this._dimensionFormatter = new o.NumericFormatter({
                        ignoreLocaleNumberFormat: s,
                        precision: this._dimensionPrecision,
                        minPrecision: i,
                        noExponentialForm: l
                    }), this._significantDigits = a, this._fractionalValues = void 0 !== t && t > 0, this._spaceBeforeDimension = u ? "" : " ", this._options = e
                }
            }
        },
        292788(e, t, r) {
            r.d(t, {
                isNativeUIInteraction: () => o
            });
            var n = r(375349);

            function i(e) {
                if ("INPUT" === e.tagName) {
                    const t = e.type;
                    return "text" === t || "email" === t || "number" === t || "password" === t || "search" === t || "tel" === t || "url" === t
                }
                return "TEXTAREA" === e.tagName || e.isContentEditable
            }

            function o(e, t) {
                if (!t) return !1;
                const r = 255 & e;
                if (27 === r || r >>> 4 == 7) return !1;
                switch (e ^ r) {
                    case n.Modifiers.Alt:
                        return (38 === r || 40 === r) && "SELECT" === t.tagName || i(t);
                    case n.Modifiers.Alt + n.Modifiers.Shift:
                        return i(t);
                    case n.Modifiers.Mod:
                        if (67 === r || !n.isMacKeyboard && 45 === r) {
                            const e = t.ownerDocument && t.ownerDocument.getSelection();
                            if (e && !e.isCollapsed) return !0
                        }
                        return i(t);
                    case n.Modifiers.Mod + n.Modifiers.Shift:
                        return r >= 33 && r <= 40 && i(t);
                    case n.Modifiers.Shift:
                    case 0:
                        return 9 === r ? !(!t.ownerDocument || t === t.ownerDocument.body || t === t.ownerDocument.documentElement) : (! function(e) {
                            if ("BUTTON" === e.tagName) return !0;
                            if ("INPUT" === e.tagName) {
                                const t = e.type;
                                if ("submit" === t || "button" === t || "reset" === t || "checkbox" === t || "radio" === t) return !0
                            }
                            return !1
                        }(t) || 13 === r || 32 === r || 9 === r) && ("form" in t || t.isContentEditable)
                }
                return !1
            }
        },
        756067(e, t, r) {
            r.d(t, {
                isAndroid: () => l,
                isAnyMobile: () => d,
                isIOS: () => c,
                isIPad: () => f,
                isMac: () => s,
                mobiletouch: () => o,
                touch: () => a
            });
            const n = "undefined" != typeof window && "undefined" != typeof navigator,
                i = n && "ontouchstart" in window,
                o = n && i && "onorientationchange" in window,
                a = n && (i || !!navigator.maxTouchPoints),
                s = (n && window.chrome && window.chrome.runtime, n && window.navigator.userAgent.toLowerCase().indexOf("firefox"), n && /\sEdge\/\d\d\b/.test(navigator.userAgent), n && Boolean(navigator.vendor) && navigator.vendor.indexOf("Apple") > -1 && -1 === navigator.userAgent.indexOf("CriOS") && navigator.userAgent.indexOf("FxiOS"), n && /mac/i.test(navigator.platform)),
                l = (n && /Win32|Win64/i.test(navigator.platform), n && /Linux/i.test(navigator.platform), n && /Android/i.test(navigator.userAgent)),
                u = n && /BlackBerry/i.test(navigator.userAgent),
                c = n && /iPhone|iPad|iPod/.test(navigator.platform),
                m = n && /Opera Mini/i.test(navigator.userAgent),
                f = n && ("MacIntel" === navigator.platform && navigator.maxTouchPoints > 1 || /iPad/.test(navigator.platform)),
                d = l || u || c || m
        },
        691266(e, t, r) {
            r.d(t, {
                CircleLogoLifeCycle: () => i,
                CircleLogoSize: () => n
            });
            var n = function(e) {
                    return e.XXCeptionallySmallDoNotUse_BRV1023 = "xxceptionallysmalldonotusebrv1023", e.XXXXSmall = "xxxxsmall", e.XXXSmall = "xxxsmall", e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e.XXXLarge = "xxxlarge", e
                }({}),
                i = function(e) {
                    return e[e.Pre = 0] = "Pre", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e
                }({})
        },
        743694(e, t, r) {
            r.d(t, {
                getStyleClasses: () => l,
                isCircleLogoWithUrlProps: () => u
            });
            var n = r(914487),
                i = r.n(n),
                o = r(689755),
                a = r(691266),
                s = r(799895);

            function l(e, t = a.CircleLogoLifeCycle.Complete, r) {
                return i()(s.default.logo, s.default[e], r, t === a.CircleLogoLifeCycle.Pre || t === a.CircleLogoLifeCycle.Loading ? i()(o.skeletonTheme.wrapper, s.default.skeleton) : s.default.letter, t === a.CircleLogoLifeCycle.Loading && o.skeletonTheme.animated)
            }

            function u(e) {
                return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
            }
        },
        289237(e, t, r) {
            r.d(t, {
                color: () => n
            });
            const n = {
                black70: "#4A4A4A",
                black80: "#535353"
            }
        },
        689755(e, t, r) {
            r.d(t, {
                skeletonTheme: () => n
            });
            const n = r(187499).default
        },
        592055(e, t, r) {
            r.d(t, {
                disableGlassOnPage: () => i
            });
            let n = !1;

            function i() {
                n = !0
            }
        },
        62390(e, t, r) {
            r.d(t, {
                convertStrToTimeFrame: () => i,
                convertTimeFrameToStr: () => n
            });

            function n(e, t = !1) {
                if ("period-back" === e.type) {
                    let r = e.value;
                    return t && "YTD" !== r && "D" === r.slice(-1) && (r = r.slice(0, -1)), r
                }
                return "r," + e.from + ":" + e.to
            }

            function i(e) {
                const t = /r,(\d+):(\d+)/.exec(e);
                return null !== t ? {
                    from: Number(t[1]),
                    to: Number(t[2]),
                    type: "time-range"
                } : {
                    value: e,
                    type: "period-back"
                }
            }
        }
    }
]);