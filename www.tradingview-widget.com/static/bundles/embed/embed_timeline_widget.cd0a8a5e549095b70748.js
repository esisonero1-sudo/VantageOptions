(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [75503], {
        914487(e, t) {
            var n;
            ! function() {
                "use strict";
                var r = {}.hasOwnProperty;

                function o() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        if (n) {
                            var i = typeof n;
                            if ("string" === i || "number" === i) e.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var a = o.apply(null, n);
                                a && e.push(a)
                            } else if ("object" === i)
                                for (var s in n) r.call(n, s) && n[s] && e.push(s)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (o.default = o, e.exports = o) : void 0 === (n = function() {
                    return o
                }.apply(t, [])) || (e.exports = n)
            }()
        },
        320403(e, t) {
            "use strict";
            var n, r = !("undefined" == typeof window || !window.document || !window.document.createElement);

            function o() {
                if (n) return n;
                if (!r || !window.document.body) return "indeterminate";
                var e = window.document.createElement("div");
                return e.appendChild(document.createTextNode("ABCD")), e.dir = "rtl", e.style.fontSize = "14px", e.style.width = "4px", e.style.height = "1px", e.style.position = "absolute", e.style.top = "-1000px", e.style.overflow = "scroll", document.body.appendChild(e), n = "reverse", e.scrollLeft > 0 ? n = "default" : (e.scrollLeft = 1, 0 === e.scrollLeft && (n = "negative")), document.body.removeChild(e), n
            }
        },
        905731(e, t, n) {
            n(835936).setClasses(), n(784887), n(803718), n(95226);
            var r = n(741734).whenDocumentReady,
                o = n(583934).handleTVLinksClick;
            r(() => {
                o()
            })
        },
        76475(e, t, n) {
            "use strict";
            n.d(t, {
                fetch: () => i
            });
            var r = n(48580);
            n(675041);
            const o = (0, r.getLogger)("Fetch");

            function i(e, t, n = {}) {
                {
                    const {
                        logOnErrorStatus: r = !0,
                        logBodyOnError: i = !1
                    } = n;
                    t = t || {},
                        function(e) {
                            return new URL(e, document.baseURI).origin === location.origin
                        }(e) && (t.headers ? t.headers instanceof Headers || (t.headers = new Headers(t.headers)) : t.headers = new Headers, window.locale && t.headers.set("X-Language", window.locale), t.headers.set("X-Requested-With", "XMLHttpRequest")), void 0 === t.credentials && (t.credentials = "same-origin");
                    const a = window.fetch(e, t);
                    return a.then(n => {
                        if (!n.ok && r) {
                            let r = "";
                            t.method && (r += `${t.method.toUpperCase()} `), r += e, r += `. Status ${n.status}`, n.statusText && (r += `. ${n.statusText}`), n.headers.via && (r += `. Via: ${n.headers.via}`), i && "string" == typeof t.body && (r += `. Body: ${t.body.slice(0,1024)}`), o.logError(r)
                        }
                        return n
                    }, n => {
                        if (n && "AbortError" === n.name) return;
                        let r = "";
                        t.method && (r += `${t.method.toUpperCase()} `), r += e, navigator.onLine ? r += `. ${String(n)}` : r += ". User is offline.", o.logError(r)
                    }), a
                }
            }
        },
        95226(e, t, n) {
            "use strict";
            n.r(t), (0, n(592055).disableGlassOnPage)()
        },
        210299(e, t, n) {
            "use strict";
            var r = n(413274),
                o = n(779474),
                i = n(826408),
                a = function(e) {
                    return e.AdvancedChart = "advanced-chart", e.TechnicalAnalysis = "technical-analysis", e.MarketOverview = "market-overview", e.MarketQuotes = "market-quotes", e.Hotlists = "hotlists", e.EconomicCalendar = "events", e.Ticker = "tickers", e.TickerTape = "ticker-tape", e.SingleQuote = "single-quote", e.MiniSymbolOverview = "mini-symbol-overview", e.SymbolOverview = "symbol-overview", e.SymbolInfo = "symbol-info", e.ForexCrossRates = "forex-cross-rates", e.ForexHeatMap = "forex-heat-map", e.Screener = "screener", e.CryptoMktScreener = "crypto-mkt-screener", e.Financials = "financials", e.SymbolProfile = "symbol-profile", e.TimelineWidget = "timeline",
                        e.StockHeatmap = "stock-heatmap", e.CryptoCoinsHeatmap = "crypto-coins-heatmap", e.EtfHeatmap = "etf-heatmap", e
                }({}),
                s = function(e) {
                    return e.EconomicCalendar = "events", e.Screener = "forexscreener", e.CryptoMktScreener = "cryptomktscreener", e.SymbolProfile = "symbol-profile", e.TimelineWidget = "timeline", e.MiniSymbolOverview = "mini-symbol-overview", e
                }({});
            const l = n.i18next;
            var c = n(914487),
                u = n.n(c);
            const d = "card-exterior-pLKSoE9S",
                m = (0, o.forwardRef)(function(e, t) {
                    const {
                        children: n,
                        className: o,
                        onClick: i,
                        htmlAttrId: a,
                        dataAttributes: s,
                        dataQaId: l,
                        ...c
                    } = e;
                    return (0, r.jsx)("article", { ...c,
                        ...s,
                        id: a,
                        className: u()(d, o),
                        onClick: i,
                        ref: t,
                        "data-qa-id": l,
                        children: n
                    })
                });

            function f(e, t, n = "long") {
                const [r, o] = function(e) {
                    const t = Math.floor(e / 1e3),
                        n = Math.sign(t),
                        [r, o] = function(e) {
                            if (e < 90) return [1, "minute"];
                            if (e < 2700) return [Math.max(Math.floor(e / 60), 2), "minute"];
                            if (e < 5400) return [1, "hour"];
                            if (e < 79200) return [Math.max(Math.floor(e / 60 / 60), 2), "hour"];
                            if (e < 129600) return [1, "day"];
                            if (e < 216e4) return [Math.max(Math.floor(e / 86400), 2), "day"];
                            if (e < 3888e3) return [1, "month"];
                            if (e < 29808e3) return [Math.max(Math.floor(e / 2592e3), 2), "month"];
                            return e < 47088e3 ? [1, "year"] : [Math.max(Math.floor(e / 31536e3), 2), "year"]
                        }(Math.abs(t));
                    return [n * r, o]
                }(e);
                return new Intl.RelativeTimeFormat(t, {
                    numeric: "auto",
                    style: n
                }).format(r, o)
            }

            function h() {
                if (!window.customElements.get("relative-time")) {
                    class e extends HTMLElement {
                        static get observedAttributes() {
                            return ["event-time", "locale", "format-style", "time-zone"]
                        }
                        connectedCallback() {
                            this._isConnected = !0, this.classList.add("apply-common-tooltip"), this._updateAttributes(), this._connectionChanged()
                        }
                        disconnectedCallback() {
                            this._isConnected = !1, this._connectionChanged()
                        }
                        attributeChangedCallback(e, t, n) {
                            "event-time" === e && (this._eventTime = Date.parse(n)), "locale" === e && (this._locale = n), "time-zone" === e && (this._timeZone = n), "format-style" === e && (this._style = n), this._isConnected && (this._updateAttributes(), this.update(Date.now()))
                        }
                        update(e) {
                            const t = f(this._eventTime - e, this._locale, this._style);
                            this._date.innerText = t
                        }
                        _updateAttributes() {
                            const e = new Date(this._eventTime);
                            var t, n, r, o;
                            this.setAttribute("title", (t = e, o = this._locale, n = o ? `${o}-u-hc-h23` : void 0, r = this._timeZone, new Intl.DateTimeFormat(n, {
                                timeZone: r,
                                year: "numeric",
                                day: "numeric",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                                calendar: "gregory",
                                timeZoneName: "short"
                            }).format(t))), this._date.setAttribute("datetime", e.toUTCString())
                        }
                        _connectionChanged() {
                            this._isConnected ? (g.add(this), this.update(this._currentTime), w()) : g.delete(this)
                        }
                        constructor() {
                            super(), this._currentTime = 0, this._eventTime = 0, this._locale = void 0, this._timeZone = void 0, this._style = "long", this._isConnected = !1, this._date = document.createElement("time");
                            const e = this.getAttribute("ssr-time");
                            this._currentTime = e ? Date.parse(e) : Date.now();
                            this.attachShadow({
                                mode: "closed"
                            }).appendChild(this._date)
                        }
                    }
                    window.customElements.define("relative-time", e)
                }
            }
            const g = new Set;
            let p = 0,
                y = 0;

            function w() {
                0 === p && 0 === y && 0 !== g.size && (p = setTimeout(() => {
                    p = 0, y = requestAnimationFrame(() => {
                        y = 0, w(),
                            function() {
                                const e = Date.now();
                                for (const t of g) t.update(e)
                            }()
                    })
                }, 3e4))
            }

            function v(e) {
                const {
                    ssrTime: t,
                    eventTime: n,
                    localeIso: i,
                    formatStyle: a,
                    fallbackText: s,
                    isSSR: l,
                    className: c,
                    timeZone: u
                } = e, d = new Date(t || Date.now()), m = new Date(n), f = (0, o.useRef)(null);
                return l || (0, o.useLayoutEffect)(() => {
                    const e = f.current;
                    s && e && !e.textContent && (e.textContent = s)
                }), (0, o.useEffect)(() => {
                    const e = f.current;
                    Intl.RelativeTimeFormat && (e && e.remove(), h())
                }, []), (0, r.jsx)("relative-time", {
                    locale: i,
                    "ssr-time": t ? d.toUTCString() : void 0,
                    "event-time": m.toUTCString(),
                    "time-zone": u,
                    "format-style": a,
                    class: c,
                    children: (0, r.jsx)(x, {
                        startDate: d,
                        endDate: m,
                        localeIso: i,
                        style: a,
                        ref: f
                    })
                })
            }
            const x = o.forwardRef((e, t) => {
                const {
                    startDate: n,
                    endDate: i,
                    localeIso: a,
                    style: s
                } = e;
                if (Intl.RelativeTimeFormat) {
                    const e = (0, o.useMemo)(() => f(i.getTime() - n.getTime(), a, s), []);
                    return (0, r.jsx)("time", {
                        ref: t,
                        dateTime: i.toUTCString(),
                        suppressHydrationWarning: !0,
                        children: e
                    })
                }
                return (0, r.jsx)("time", {
                    ref: t,
                    dangerouslySetInnerHTML: {
                        __html: ""
                    },
                    suppressHydrationWarning: !0
                })
            });
            new Set(["__proto__", "prototype", "constructor"]);

            function b(e) {
                if (!e || "object" != typeof e) return e;
                let t;
                t = Array.isArray(e) ? [] : {};
                for (const n in e)
                    if (e.hasOwnProperty(n)) {
                        const r = e[n];
                        t[n] = r && "object" == typeof r ? b(r) : r
                    }
                return t
            }
            Array.isArray;

            function _(e) {
                return null !== e
            }

            function C(e, t) {
                if (! function(e) {
                        return "number" == typeof e && isFinite(e)
                    }(e)) return "n/a";
                if (! function(e) {
                        return "number" == typeof e && e % 1 == 0
                    }(t)) throw new TypeError("invalid length");
                if (t < 0 || t > 24) throw new TypeError("invalid length");
                if (0 === t) return e.toString();
                return ("00000000000000000000" + e.toString()).slice(-t)
            }
            Number.isNaN = Number.isNaN || function(e) {
                return e != e
            };
            const S = {
                    1: () => l(null, void 0, n(657374)),
                    2: () => l(null, void 0, n(617341)),
                    3: () => l(null, void 0, n(103305)),
                    4: () => l(null, void 0, n(526785)),
                    5: () => l(null, {
                        context: "short"
                    }, n(734750)),
                    6: () => l(null, void 0, n(87745)),
                    7: () => l(null, void 0, n(183959)),
                    8: () => l(null, void 0, n(93762)),
                    9: () => l(null, void 0, n(178469)),
                    10: () => l(null, void 0, n(728337)),
                    11: () => l(null, void 0, n(646545)),
                    12: () => l(null, void 0, n(769036))
                },
                L = {
                    1: () => l(null, void 0, n(89767)),
                    2: () => l(null, void 0, n(948923)),
                    3: () => l(null, void 0, n(367935)),
                    4: () => l(null, void 0, n(175507))
                },
                M = (e, t) => (t ? e.getMonth() : e.getUTCMonth()) + 1,
                k = (e, t) => t ? e.getDate() : e.getUTCDate(),
                T = (e, t) => t ? e.getFullYear() : e.getUTCFullYear(),
                E = (e, t) => L[((e, t) => Math.floor((M(e, t) - 1) / 3) + 1)(e, t)](),
                N = (e, t) => C(k(e, t), 2),
                j = (e, t) => S[M(e, t)](),
                U = (e, t) => C(M(e, t), 2),
                O = (e, t) => C(T(e, t) % 100, 2),
                I = (e, t) => C(T(e, t), 4),
                A = {
                    "qq 'yy": (e, t) => `${E(e,t)} '${O(e,t)}`,
                    "qq yy": (e, t) => `${E(e,t)} ${O(e,t)}`,
                    "qq yyyy": (e, t) => `${E(e,t)} ${I(e,t)}`,
                    "dd MMM 'yy": (e, t) => `${N(e,t)} ${j(e,t)} '${O(e,t)}`,
                    "dd MMM yy": (e, t) => `${N(e,t)} ${j(e,t)} ${O(e,t)}`,
                    "MMM 'yy": (e, t) => `${j(e,t)} '${O(e,t)}`,
                    "MMM yy": (e, t) => `${j(e,t)} ${O(e,t)}`,
                    "MMM dd, yyyy": (e, t) => `${j(e,t)} ${N(e,t)}, ${I(e,t)}`,
                    "MMM d, yyyy": (e, t) => `${j(e,t)} ${((e,t)=>C(k(e,t),0))(e,t)}, ${I(e,t)}`,
                    "MMM yyyy": (e, t) => `${j(e,t)} ${I(e,t)}`,
                    "MMM dd": (e, t) => `${j(e,t)} ${N(e,t)}`,
                    "dd MMM": (e, t) => `${N(e,t)} ${j(e,t)}`,
                    "yyyy-MM-dd": (e, t) => `${I(e,t)}-${U(e,t)}-${N(e,t)}`,
                    "yy-MM-dd": (e, t) => `${O(e,t)}-${U(e,t)}-${N(e,t)}`,
                    "yy/MM/dd": (e, t) => `${O(e,t)}/${U(e,t)}/${N(e,t)}`,
                    "yyyy/MM/dd": (e, t) => `${I(e,t)}/${U(e,t)}/${N(e,t)}`,
                    "dd-MM-yyyy": (e, t) => `${N(e,t)}-${U(e,t)}-${I(e,t)}`,
                    "dd-MM-yy": (e, t) => `${N(e,t)}-${U(e,t)}-${O(e,t)}`,
                    "dd/MM/yy": (e, t) => `${N(e,t)}/${U(e,t)}/${O(e,t)}`,
                    "dd/MM/yyyy": (e, t) => `${N(e,t)}/${U(e,t)}/${I(e,t)}`,
                    "MM/dd/yy": (e, t) => `${U(e,t)}/${N(e,t)}/${O(e,t)}`,
                    "MM/dd/yyyy": (e, t) => `${U(e,t)}/${N(e,t)}/${I(e,t)}`
                };
            const R = ["qq yy", "dd MMM yy", "MMM yy"],
                $ = (Object.keys(A).filter(e => !R.includes(e)), {
                    calendar: "gregory",
                    numberingSystem: "latn",
                    hour12: !1
                }),
                F = {
                    year: "numeric",
                    month: "short",
                    day: "numeric"
                },
                D = {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit"
                },
                V = {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                },
                P = "shortOffset",
                W = "short",
                G = {
                    year: 0,
                    month: 1,
                    day: 2,
                    hour: 3,
                    minute: 4,
                    second: 5
                };

            function H(e) {
                if (void 0 === e) return;
                const t = Math.floor(Math.min(Math.max(0, e), 3));
                return 0 === t ? void 0 : t
            }
            Object.keys(G);

            function B(e, t, n = "year", r = "day", o) {
                const i = function(e = "year", t = "day", n = {}) {
                        [e, t] = G[t] > G[e] ? [e, t] : [t, e];
                        const r = { ..."numeric" === n.dateStyle ? D : F,
                                ...V
                            },
                            o = { ...$,
                                hour12: "locale" === n.hourCycle ? void 0 : $.hour12,
                                fractionalSecondDigits: H(n.fractionalSecondDigits),
                                timeZone: n.timeZone,
                                weekday: n.weekday ? W : void 0,
                                timeZoneName: (i = n.timeZoneName, "string" == typeof i ? i : i ? P : void 0)
                            };
                        var i;
                        return Object.keys(r).forEach(n => {
                            G[n] >= G[e] && G[n] <= G[t] && (o[n] = r[n])
                        }), o
                    }(n, r, o),
                    a = new Intl.DateTimeFormat(t, i),
                    s = new Date(e);
                return a.format(s)
            }
            var z = n(653990);

            function q() {
                const e = (0, z.tryGetLanguage)();
                return e ? `${(0,z.mapLanguageCode)(e)}-u-hc-h23` : void 0
            }
            const X = (e, t) => B(Y(e), q(), "year", "minute", {
                hourCycle: "locale",
                timeZoneName: "short",
                timeZone: t ? "UTC" : void 0
            });

            function K(e) {
                return e instanceof Date ? e : new Date(e)
            }

            function Y(e) {
                return K(e).getTime()
            }
            class Z {
                format(e) {
                    return this._formatTime(e)
                }
                formatLocal(e) {
                    return this._formatTime(e, !0)
                }
                _formatTime(e, t = !1) {
                    let n = t ? e.getHours() : e.getUTCHours();
                    const r = t ? e.getMinutes() : e.getUTCMinutes(),
                        o = t ? e.getSeconds() : e.getUTCSeconds(),
                        i = t ? e.getMilliseconds() : e.getUTCMilliseconds();
                    let a = "";
                    this._isTwelveHoursFormat && (a = n >= 12 ? "PM" : "AM", n %= 12, n = n || 12);
                    let s = "",
                        l = !1;
                    for (let e = this._valuesAndDelimiters.length - 1; e >= 0; e--) {
                        const t = this._valuesAndDelimiters[e];
                        let c;
                        switch (t) {
                            case "%h":
                                c = C(n, 2);
                                break;
                            case "%m":
                                c = C(r, 2);
                                break;
                            case "%s+":
                                0 !== o ? c = C(o, 2) : (c = "", l = !0);
                                break;
                            case "%s":
                                c = C(o, 2);
                                break;
                            case "%ss":
                                c = C(i, 3);
                                break;
                            case "%ss+":
                                0 !== i ? c = C(i, 3) : (c = "", l = !0);
                                break;
                            case "%ampm":
                                c = a;
                                break;
                            default:
                                if (l) {
                                    l = !1;
                                    continue
                                }
                                c = t
                        }
                        s = c + s
                    }
                    return s
                }
                constructor(e) {
                    this._isTwelveHoursFormat = !1, this._valuesAndDelimiters = [];
                    const t = e || "%h:%m:%s",
                        n = new RegExp("%h|%m|%s\\+|%ss\\+|%ss|%ampm|%s", "g");
                    let r = n.exec(t),
                        o = 0;
                    for (; null !== r;) {
                        const e = r[0];
                        "%ampm" === e && (this._isTwelveHoursFormat = !0);
                        const i = t.substring(o, r.index);
                        "" !== i && this._valuesAndDelimiters.push(i), this._valuesAndDelimiters.push(e), o = r.index + e.length, r = n.exec(t)
                    }
                }
            }
            class J {
                format(e) {
                    return J._customFormatter ? J._customFormatter.format(e) : this._timeFormatterInstance.format(e)
                }
                formatLocal(e) {
                    return J._customFormatter ? J._customFormatter.formatLocal(e) : this._timeFormatterInstance.formatLocal(e)
                }
                static setCustomFormatter(e) {
                    J._customFormatter = e
                }
                constructor(e) {
                    this._timeFormatterInstance = new Z(e)
                }
            }
            J._customFormatter = null;

            function Q(e) {
                const t = new Date(e.eventTime);
                return (0, r.jsx)("time", {
                    dateTime: t.toUTCString(),
                    className: u()(e.title && "apply-common-tooltip", e.className),
                    title: e.title,
                    suppressHydrationWarning: !0,
                    children: e.children
                })
            }

            function ee(e) {
                const t = new Date,
                    n = new Date(e.eventTime),
                    o = n.getTime(),
                    i = t.getTime() - o,
                    a = t.getFullYear() !== n.getFullYear();
                return !a && i < 6912e5 ? (0, r.jsx)(v, {
                    className: e.className,
                    eventTime: e.eventTime,
                    ssrTime: e.ssrTime,
                    localeIso: te(),
                    fallbackText: ne(o),
                    isSSR: !1,
                    timeZone: e.useUTCTimezone ? "UTC" : void 0
                }) : (0, r.jsx)(Q, {
                    className: e.className,
                    eventTime: e.eventTime,
                    title: X(e.eventTime, e.useUTCTimezone),
                    children: function(e, t, n) {
                        if (t) return ((e, t) => B(Y(e), q(), "year", "day", {
                            timeZone: t ? "UTC" : void 0
                        }))(e, n);
                        return ((e, t) => B(Y(e), q(), "month", "day", {
                            timeZone: t ? "UTC" : void 0
                        }))(e, n)
                    }(o, a, e.useUTCTimezone)
                })
            }

            function te() {
                const e = (0, z.tryGetLanguage)();
                return e ? (0, z.mapLanguageCode)(e) : void 0
            }

            function ne(e) {
                const t = new Date(e);
                return `${new J("%h:%m").formatLocal(t)} · ${A["MMM dd"](t,!0)}`
            }

            function re(e) {
                return e.includes(":") ? e.split(":") : ["", e]
            }

            function oe(e) {
                return "logoUrl" in e
            }
            var ie = function(e) {
                    return e.XXCeptionallySmallDoNotUse_BRV1023 = "xxceptionallysmalldonotusebrv1023", e.XXXXSmall = "xxxxsmall", e.XXXSmall = "xxxsmall", e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e.XXXLarge = "xxxlarge", e
                }({}),
                ae = function(e) {
                    return e[e.Pre = 0] = "Pre", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e
                }({});
            const se = {
                    wrapper: "wrapper-hct2yJvK",
                    animated: "animated-hct2yJvK",
                    pulsation: "pulsation-hct2yJvK"
                },
                le = {
                    logo: "logo-VCNKubWq",
                    hidden: "hidden-VCNKubWq",
                    xxceptionallysmalldonotusebrv1023: "xxceptionallysmalldonotusebrv1023-VCNKubWq",
                    xxxxsmall: "xxxxsmall-VCNKubWq",
                    xxxsmall: "xxxsmall-VCNKubWq",
                    xxsmall: "xxsmall-VCNKubWq",
                    xsmall: "xsmall-VCNKubWq",
                    small: "small-VCNKubWq",
                    medium: "medium-VCNKubWq",
                    large: "large-VCNKubWq",
                    xlarge: "xlarge-VCNKubWq",
                    xxlarge: "xxlarge-VCNKubWq",
                    xxxlarge: "xxxlarge-VCNKubWq",
                    skeleton: "skeleton-VCNKubWq",
                    letter: "letter-VCNKubWq"
                };

            function ce(e) {
                const t = function(e) {
                        return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
                    }(e),
                    [n, i] = (0, o.useState)(ae.Pre),
                    a = (0, o.useRef)(null),
                    s = function(e, t = ae.Complete, n) {
                        return u()(le.logo, le[e], n, t === ae.Pre || t === ae.Loading ? u()(se.wrapper, le.skeleton) : le.letter, t === ae.Loading && se.animated)
                    }(e.size, n, e.className),
                    l = e.alt ? ? e.title ? ? "",
                    c = t ? l[0] : e.placeholderLetter;
                return (0, o.useEffect)(() => i(a.current ? .complete ? ? !t ? ae.Complete : ae.Loading), [t]), t && n !== ae.Error ? (0, r.jsx)("img", {
                    ref: a,
                    className: s,
                    crossOrigin: "",
                    src: e.logoUrl,
                    alt: l,
                    title: e.title,
                    loading: e.loading,
                    onLoad: () => i(ae.Complete),
                    onError: () => i(ae.Error),
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }) : (0, r.jsx)("span", {
                    className: s,
                    title: e.title,
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"],
                    children: c
                })
            }
            const ue = {
                stack: "stack-TnC9To13",
                "stack--xxxxsmall": "stack--xxxxsmall-TnC9To13",
                "stack--xxxsmall": "stack--xxxsmall-TnC9To13",
                "stack--xsmall": "stack--xsmall-TnC9To13"
            };

            function de(e) {
                const {
                    size: t = ie.XXXSmall,
                    reference: n,
                    showTooltip: o,
                    hideTooltip: i
                } = e, a = function(e) {
                    const t = [],
                        n = new Set,
                        r = e.slice();
                    for (; 0 !== r.length;) {
                        const e = r.shift();
                        if (!e) break;
                        const o = oe(e),
                            i = o ? e.logoUrl : e.symbol;
                        if (!n.has(i) && (n.add(i), o ? t.push(e) : t.push({
                                placeholderLetter: re(e.symbol)[1][0]
                            }), 4 === t.length)) break
                    }
                    return t
                }(e.logoUrlsOrSymbols);
                return (0, r.jsx)("ul", {
                    className: u()(ue.stack, ue[`stack--${t}`], e.className, "apply-common-tooltip"),
                    ref: n,
                    onMouseEnter: o,
                    onMouseLeave: i,
                    children: a.map((e, n) => (0, r.jsx)("li", {
                        children: (0, r.jsx)(ce, { ...e,
                            size: t,
                            loading: "lazy"
                        })
                    }, n))
                })
            }
            var me = n(170119);
            const fe = {
                preview: "preview-ky9wu9YA",
                fixedHeight: "fixedHeight-ky9wu9YA",
                ratio16by9: "ratio16by9-ky9wu9YA",
                ratio2by1: "ratio2by1-ky9wu9YA",
                "broken-image": "broken-image-ky9wu9YA",
                "preview-grid": "preview-grid-ky9wu9YA",
                picture: "picture-ky9wu9YA",
                image: "image-ky9wu9YA",
                "image-link": "image-link-ky9wu9YA",
                middle: "middle-ky9wu9YA",
                corner: "corner-ky9wu9YA",
                "corner-top-left": "corner-top-left-ky9wu9YA",
                "corner-top-right": "corner-top-right-ky9wu9YA",
                "corner-bottom-left": "corner-bottom-left-ky9wu9YA",
                "corner-bottom-right": "corner-bottom-right-ky9wu9YA"
            };
            var he = function(e) {
                return e.FixedHeight = "fixedHeight", e.Ratio16by9 = "ratio16by9", e.Ratio2by1 = "ratio2by1", e
            }({});

            function ge(e) {
                const {
                    resizeMode: t = "fixedHeight",
                    className: n,
                    children: o,
                    ...i
                } = e;
                return (0, r.jsx)("div", { ...i,
                    className: u()(fe.preview, fe[t], n),
                    children: o
                })
            }

            function pe(e) {
                const {
                    className: t,
                    sources: n,
                    fallbackSrc: i,
                    role: a = "presentation",
                    loading: s = "lazy",
                    alt: l,
                    ...c
                } = e, [d, m] = (0, o.useState)(!1);
                return (0, r.jsxs)("picture", {
                    className: u()(fe.picture, d && fe["broken-image"]),
                    children: [n ? .map((e, t) => (0, o.createElement)("source", { ...e,
                        key: t
                    })), (0, r.jsx)("img", { ...c,
                        alt: l,
                        src: i,
                        onError: () => m(!0),
                        role: a,
                        loading: s,
                        className: u()(fe.image, t)
                    })]
                })
            }
            var ye = n(552173),
                we = n(48580),
                ve = function(e) {
                    return e[e.Medium = 0] = "Medium", e[e.Large = 1] = "Large", e
                }({});
            const xe = (0, we.getLogger)("LogoUrlResolver");
            class be {
                getSymbolLogoUrl(e, t) {
                    if ("" === e) return xe.logWarn("logo id must be a non-empty string"), "";
                    switch (t) {
                        case ve.Medium:
                            return this._baseUrl + `${e}.svg`;
                        case ve.Large:
                            return this._baseUrl + `${e}--big.svg`
                    }
                }
                getCountryFlagUrl(e, t) {
                    return this.getSymbolLogoUrl("country/" + e, t)
                }
                getProviderLogoUrl(e, t) {
                    return this.getSymbolLogoUrl("provider/" + e, t)
                }
                getSourceLogoUrl(e, t) {
                    return this.getSymbolLogoUrl("source/" + e, t)
                }
                getBlockchainContractLogoUrl(e, t) {
                    return this.getSymbolLogoUrl("blockchain/" + e, t)
                }
                getCandlestickPatternLogoUrl(e, t = "light") {
                    return this.getSymbolLogoUrl(`candlepattern/${e}-${t}`, ve.Medium)
                }
                constructor(e) {
                    (0, i.assert)("" !== e, "S3 base url must be a non-empty string"), this._baseUrl = e
                }
            }
            let _e;

            function Ce() {
                if (!_e) {
                    const e = (0, ye.getInitDataField)("settings");
                    _e = new be(e ? .S3_LOGO_SERVICE_BASE_URL ? ? "")
                }
                return _e
            }
            const Se = Ce();

            function Le(e, t = ve.Medium) {
                const n = e.logoid,
                    r = e["base-currency-logoid"],
                    o = e["currency-logoid"],
                    i = n && Se.getSymbolLogoUrl(n, t);
                if (i) return [i];
                const a = r && Se.getSymbolLogoUrl(r, t),
                    s = o && Se.getSymbolLogoUrl(o, t);
                return a && s ? [a, s] : a ? [a] : s ? [s] : []
            }

            function Me(e, t = ve.Medium) {
                return ("pair" === e.style ? [e.logoid, e.logoid2] : [e.logoid]).map(e => Se.getSymbolLogoUrl(e, t)).filter(_)
            }

            function ke(e) {
                return 2 !== e.length ? e : function(e) {
                    return e.some(e => Te(e))
                }(e) && ! function(e) {
                    return e.some(e => e.includes("country") && !Te(e))
                }(e) ? e.filter(e => !Te(e)) : e
            }

            function Te(e) {
                return e.includes("country/US")
            }
            class Ee {
                getNewsLogoUrls(e) {
                    return (0, i.assert)("" !== e, "logo id must be a non-empty string"), [this._baseUrl + `logo/${e}--theme-light.svg`, this._baseUrl + `logo/${e}--theme-dark.svg`]
                }
                getNewsSquareLogoUrl(e) {
                    return (0, i.assert)("" !== e, "logo id must be a non-empty string"), this._baseUrl + `logo/${e}--shape-square.svg`
                }
                getNewsResizedImageUrl(e, t = "jpeg") {
                    return this.getNewsImageUrl(e, t, !0)
                }
                getNewsOriginalImageUrl(e, t = "jpeg") {
                    return this.getNewsImageUrl(e, t, !1)
                }
                getNewsImageUrl(e, t = "jpeg", n = !1) {
                    (0, i.assert)("" !== e, "image id must be a non-empty string");
                    const r = n ? "-resized" : "";
                    return `${this._baseUrl}image/${e}${r}.${t}`
                }
                constructor(e) {
                    (0, i.assert)("" !== e, "S3 base url must be a non-empty string"), this._baseUrl = e
                }
            }
            let Ne;
            const je = "previewWrapper-QSUHD8GF";

            function Ue(e) {
                const {
                    previewImage: t,
                    resizeMode: n = he.Ratio16by9,
                    className: o
                } = e, i = function() {
                    if (!Ne) {
                        const e = (0, ye.getInitDataField)("settings"),
                            t = e ? e.S3_NEWS_IMAGE_SERVICE_BASE_URL : "";
                        Ne = new Ee(t)
                    }
                    return Ne
                }(), a = [{
                    srcSet: i.getNewsResizedImageUrl(t.id, "webp"),
                    type: "images/webp"
                }];
                return (0, r.jsx)(ge, {
                    resizeMode: n,
                    className: u()(je, o),
                    "data-qa-id": "headline-preview-image",
                    children: (0, r.jsx)(pe, {
                        fallbackSrc: i.getNewsResizedImageUrl(t.id, "jpeg"),
                        sources: a,
                        alt: t.alt || ""
                    })
                })
            }
            const Oe = {
                card: "card-k9sfFZWR",
                cardWithImage: "cardWithImage-k9sfFZWR",
                container: "container-k9sfFZWR",
                header: "header-k9sfFZWR",
                title: "title-k9sfFZWR",
                article: "article-k9sfFZWR",
                preview: "preview-k9sfFZWR"
            };

            function Ie(e) {
                return {
                    logoUrl: e
                }
            }

            function Ae(e) {
                const {
                    newsItem: t,
                    ssrTime: n,
                    utmInfo: i
                } = e, a = t.previewImage, s = t.relatedSymbols ? function(e) {
                    const t = [];
                    for (const n of e) {
                        const e = n.logo ? Me(n.logo) : ke(Le(n));
                        e.length ? t.push(...e.map(Ie)) : t.push({
                            symbol: n.symbol
                        })
                    }
                    return t
                }(t.relatedSymbols.slice(0, 4)) : [], l = o.useMemo(() => (0, me.withUtmParametersReplaced)(t.link + t.storyPath, i || {}), [i, t.link, t.storyPath]), c = () => (0, r.jsx)(m, {
                    className: Oe.article,
                    children: (0, r.jsxs)("div", {
                        className: Oe.container,
                        children: [(0, r.jsxs)("div", {
                            className: Oe.header,
                            children: [0 !== s.length && (0, r.jsx)(r.Fragment, {
                                children: (0, r.jsx)(de, {
                                    className: Oe.logo,
                                    logoUrlsOrSymbols: s
                                })
                            }), (0, r.jsx)(ee, {
                                eventTime: 1e3 * t.published,
                                ssrTime: n && 1e3 * n,
                                isSSR: !1
                            })]
                        }), t.previewImage && (0, r.jsx)(Ue, {
                            previewImage: t.previewImage,
                            resizeMode: he.Ratio2by1,
                            className: Oe.preview
                        }), (0, r.jsx)("div", {
                            className: u()("apply-overflow-tooltip", "apply-overflow-tooltip--direction_both", Oe.title),
                            "data-overflow-tooltip-text": t.title,
                            children: t.title
                        })]
                    })
                });
                return l ? (0, r.jsx)("a", {
                    href: l,
                    target: "_blank",
                    className: u()(Oe.card, a && Oe.cardWithImage),
                    children: c()
                }) : (0, r.jsx)("div", {
                    className: u()(Oe.card, a && Oe.cardWithImage),
                    children: c()
                })
            }
            Promise.all([n.e(62870), n.e(86854), n.e(17978), n.e(96474)]).then(n.bind(n, 803386));
            const Re = "grid-B8q4E1bU",
                $e = "footer-B8q4E1bU",
                Fe = o.forwardRef((e, t) => {
                    const {
                        icon: n = "",
                        title: o,
                        ariaLabel: i,
                        ariaLabelledby: a,
                        ariaHidden: s,
                        ...l
                    } = e, c = !!(o || i || a);
                    return (0, r.jsx)("span", {
                        role: "img",
                        ...l,
                        ref: t,
                        "aria-label": i,
                        "aria-labelledby": a,
                        "aria-hidden": s || !c,
                        title: o,
                        dangerouslySetInnerHTML: {
                            __html: n
                        }
                    })
                });

            function De(e) {
                const {
                    reference: t,
                    ...n
                } = e;
                return { ...n,
                    ref: t
                }
            }

            function Ve(e) {
                const {
                    dataQaId: t,
                    ...n
                } = e;
                return (0, r.jsx)("a", {
                    "data-qa-id": t,
                    ...De(n)
                })
            }
            o.PureComponent;
            var Pe = function(e) {
                    return e.Primary = "primary", e.QuietPrimary = "quiet-primary", e.Secondary = "secondary", e.Ghost = "ghost", e
                }({}),
                We = function(e) {
                    return e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e
                }({}),
                Ge = function(e) {
                    return e.Brand = "brand", e.Blue = "blue", e.Gray = "gray", e.LightGray = "light-gray", e.Green = "green", e.Red = "red", e.Black = "black", e.Gradient = "gradient", e.BlackFriday = "black-friday", e.CyberMonday = "cyber-monday", e.Coupon = "coupon", e.Offer = "offer", e.Space = "space", e
                }({});
            const He = (0, o.createContext)({
                enableActiveStateStyles: !0
            });
            He.displayName = "CustomBehaviourContext";
            var Be = n(194648),
                ze = n.n(Be),
                qe = n(9351),
                Xe = n.n(qe);
            const Ke = {
                    brand: "brand-_C3FMGUx",
                    hovered: "hovered-_C3FMGUx",
                    background: "background-_C3FMGUx",
                    "states-without-bg": "states-without-bg-_C3FMGUx",
                    disableActiveStateStyles: "disableActiveStateStyles-_C3FMGUx",
                    dimmed: "dimmed-_C3FMGUx",
                    selected: "selected-_C3FMGUx",
                    activated: "activated-_C3FMGUx",
                    gray: "gray-_C3FMGUx",
                    "light-gray": "light-gray-_C3FMGUx",
                    xsmall: "xsmall-_C3FMGUx",
                    small: "small-_C3FMGUx",
                    medium: "medium-_C3FMGUx",
                    large: "large-_C3FMGUx",
                    textButton: "textButton-_C3FMGUx",
                    link: "link-_C3FMGUx",
                    content: "content-_C3FMGUx",
                    withStartIcon: "withStartIcon-_C3FMGUx",
                    "start-icon": "start-icon-_C3FMGUx",
                    withEndIcon: "withEndIcon-_C3FMGUx",
                    "end-icon": "end-icon-_C3FMGUx",
                    iconOnly: "iconOnly-_C3FMGUx",
                    caret: "caret-_C3FMGUx",
                    semibold18px: "semibold18px-_C3FMGUx",
                    semibold16px: "semibold16px-_C3FMGUx",
                    semibold14px: "semibold14px-_C3FMGUx",
                    regular12px: "regular12px-_C3FMGUx",
                    regular14px: "regular14px-_C3FMGUx",
                    regular16px: "regular16px-_C3FMGUx"
                },
                Ye = e => {
                    const t = (0, o.useContext)(He),
                        {
                            className: n,
                            isSelected: r,
                            isDimmed: i,
                            isHovered: a,
                            size: s = We.Medium,
                            color: l,
                            startIcon: c,
                            endIcon: d,
                            showCaret: m,
                            enableActiveStateStyles: f = t.enableActiveStateStyles,
                            typography: h,
                            iconOnly: g,
                            isLink: p = !1,
                            isActivated: y
                        } = e;
                    return u()(n, Ke.textButton, p && Ke.link, r && Ke.selected, i && Ke.dimmed, a && Ke.hovered, Ke[l], Ke[s], c && Ke.withStartIcon, g && Ke.iconOnly, (m || d) && Ke.withEndIcon, !f && Ke.disableActiveStateStyles, h && Ke[h], y && Ke.activated)
                },
                Ze = e => {
                    const t = e.size === We.XSmall ? ze() : Xe();
                    return (0, r.jsx)(Fe, { ...e.showCaret ? void 0 : e.endIconAriaAttrs,
                        className: u()(Ke["end-icon"], e.showCaret && Ke.caret),
                        icon: e.showCaret ? t : e.endIcon
                    })
                };

            function Je(e) {
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("span", {
                        className: u()(Ke.background, e.statesWithoutBg && Ke["states-without-bg"])
                    }), e.startIcon && (0, r.jsx)(Fe, { ...e.startIconAriaAttrs,
                        className: Ke["start-icon"],
                        icon: e.startIcon
                    }), (0, r.jsx)("span", {
                        className: Ke.content,
                        children: e.children
                    }), (e.endIcon || e.showCaret) && Ze(e)]
                })
            }

            function Qe(e) {
                const {
                    reference: t,
                    className: n,
                    isSelected: o,
                    isDimmed: i,
                    children: a,
                    startIcon: s,
                    startIconAriaAttrs: l,
                    showCaret: c,
                    color: u,
                    endIcon: d,
                    endIconAriaAttrs: m,
                    size: f,
                    typography: h,
                    iconOnly: g,
                    statesWithoutBg: p,
                    isActivated: y,
                    renderComponent: w = Ve,
                    dataQaId: v,
                    ariaLabel: x,
                    ...b
                } = e;
                return (0, r.jsx)(w, {
                    "aria-label": x,
                    ...b,
                    className: Ye({
                        className: n,
                        isSelected: o,
                        isDimmed: i,
                        startIcon: s,
                        showCaret: c,
                        endIcon: d,
                        color: u,
                        size: f,
                        typography: h,
                        iconOnly: g,
                        isLink: !0,
                        isActivated: y
                    }),
                    reference: (_ = t, C = [_], e => {
                        C.forEach(t => {
                            "function" == typeof t ? t(e) : null != t && (t.current = e)
                        })
                    }),
                    dataQaId: v,
                    children: (0, r.jsx)(Je, {
                        showCaret: c,
                        size: f,
                        startIcon: s,
                        startIconAriaAttrs: { ...l
                        },
                        endIcon: d,
                        endIconAriaAttrs: { ...m
                        },
                        statesWithoutBg: p,
                        children: a
                    })
                });
                var _, C
            }
            const et = "noBreak-eLOYnvAP";

            function tt(e) {
                if (void 0 === e.children) return (0, r.jsx)(r.Fragment, {
                    children: e.text
                });
                const [t, n] = function(e) {
                    const t = e.split(" "),
                        n = t.pop();
                    return [t.length ? t.join(" ") + " " : "", n]
                }(e.text);
                return (0, r.jsxs)(r.Fragment, {
                    children: [t, (0, r.jsxs)("span", {
                        className: u()(et, e.className),
                        children: [n, e.children]
                    })]
                })
            }
            var nt = n(352951),
                rt = n.n(nt);
            const ot = {
                arrowIcon: "arrowIcon-V0YI2HKh",
                title: "title-V0YI2HKh",
                button: "button-V0YI2HKh"
            };

            function it(e) {
                return (0, r.jsx)("div", {
                    className: ot.footer,
                    "data-id": "more-button",
                    children: (0, r.jsx)(Qe, {
                        href: e.url ? e.url : void 0,
                        color: Ge.Brand,
                        size: We.Medium,
                        className: ot.button,
                        target: "_blank",
                        children: (0, r.jsx)("span", {
                            className: ot.title,
                            children: (0, r.jsx)(tt, {
                                text: e.text,
                                children: (0, r.jsx)(Fe, {
                                    className: ot.arrowIcon,
                                    icon: rt()
                                })
                            })
                        })
                    })
                })
            }

            function at(e) {
                const {
                    news: t,
                    showSymbol: n,
                    utmInfo: i
                } = e, a = o.useMemo(() => (0, me.withUtmParametersReplaced)(t[0] ? .link + "/news/", i || {}), [i]);
                return (0, r.jsxs)("div", {
                    className: Re,
                    children: [t.map(t => (0, r.jsx)(Ae, {
                        newsItem: t,
                        showSymbol: n,
                        ssrTime: e.ssrTime,
                        utmInfo: e.utmInfo
                    }, t.id)), (0, r.jsx)("div", {
                        className: $e,
                        children: (0, r.jsx)(it, {
                            url: a,
                            text: "Keep reading"
                        })
                    })]
                })
            }
            const st = o.createContext({
                isGrouped: !1,
                cellState: {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                }
            });

            function lt(e) {
                return ut(e, dt)
            }

            function ct(e) {
                return ut(e, mt)
            }

            function ut(e, t) {
                const n = Object.entries(e).filter(t),
                    r = {};
                for (const [e, t] of n) r[e] = t;
                return r
            }

            function dt(e) {
                const [t, n] = e;
                return 0 === t.indexOf("data-") && "string" == typeof n
            }

            function mt(e) {
                return 0 === e[0].indexOf("aria-")
            }
            var ft = function(e) {
                return e[e.TopLeft = 1] = "TopLeft", e[e.TopRight = 2] = "TopRight", e[e.BottomRight = 4] = "BottomRight", e[e.BottomLeft = 8] = "BottomLeft", e[e.Left = 9] = "Left", e[e.Right = 6] = "Right", e[e.Top = 3] = "Top", e[e.Bottom = 12] = "Bottom", e[e.All = 15] = "All", e
            }({});
            const ht = {
                button: "button-mLEhCrVw",
                iconOnly: "iconOnly-mLEhCrVw",
                withStartSlot: "withStartSlot-mLEhCrVw",
                withEndSlot: "withEndSlot-mLEhCrVw",
                startSlotWrap: "startSlotWrap-mLEhCrVw",
                endSlotWrap: "endSlotWrap-mLEhCrVw",
                xsmall: "xsmall-mLEhCrVw",
                small: "small-mLEhCrVw",
                medium: "medium-mLEhCrVw",
                large: "large-mLEhCrVw",
                xlarge: "xlarge-mLEhCrVw",
                content: "content-mLEhCrVw",
                link: "link-mLEhCrVw",
                blue: "blue-mLEhCrVw",
                primary: "primary-mLEhCrVw",
                secondary: "secondary-mLEhCrVw",
                gray: "gray-mLEhCrVw",
                green: "green-mLEhCrVw",
                red: "red-mLEhCrVw",
                black: "black-mLEhCrVw",
                slot: "slot-mLEhCrVw",
                stretch: "stretch-mLEhCrVw",
                grouped: "grouped-mLEhCrVw",
                adjustPosition: "adjustPosition-mLEhCrVw",
                firstRow: "firstRow-mLEhCrVw",
                firstCol: "firstCol-mLEhCrVw",
                "no-corner-top-left": "no-corner-top-left-mLEhCrVw",
                "no-corner-top-right": "no-corner-top-right-mLEhCrVw",
                "no-corner-bottom-right": "no-corner-bottom-right-mLEhCrVw",
                "no-corner-bottom-left": "no-corner-bottom-left-mLEhCrVw",
                textWrap: "textWrap-mLEhCrVw",
                multilineContent: "multilineContent-mLEhCrVw",
                primaryText: "primaryText-mLEhCrVw",
                secondaryText: "secondaryText-mLEhCrVw"
            };
            const gt = "apply-overflow-tooltip apply-overflow-tooltip--check-children-recursively apply-overflow-tooltip--allow-text apply-common-tooltip";

            function pt(e) {
                const {
                    size: t = We.Medium,
                    variant: n = Pe.Primary,
                    color: r = Ge.Black,
                    stretch: o = !1,
                    startSlot: i,
                    endSlot: a,
                    iconOnly: s = !1,
                    className: l,
                    isGrouped: c,
                    cellState: d,
                    disablePositionAdjustment: m = !1,
                    primaryText: f,
                    secondaryText: h,
                    isAnchor: g = !1
                } = e, p = function(e) {
                    let t = 0;
                    return e.isTop && e.isLeft || (t += ft.TopLeft), e.isTop && e.isRight || (t += ft.TopRight), e.isBottom && e.isLeft || (t += ft.BottomLeft), e.isBottom && e.isRight || (t += ft.BottomRight), t
                }(d), y = function(e) {
                    let t = "";
                    return 0 !== e && (e & ft.TopLeft && (t = u()(t, ht["no-corner-top-left"])), e & ft.TopRight && (t = u()(t, ht["no-corner-top-right"])), e & ft.BottomRight && (t = u()(t, ht["no-corner-bottom-right"])), e & ft.BottomLeft && (t = u()(t, ht["no-corner-bottom-left"]))), t
                }(p), w = s && (i || a);
                return u()(l, ht.button, ht[t], ht[r], ht[n], o && ht.stretch, i && ht.withStartIcon, a && ht.withEndIcon, w && ht.iconOnly, y, c && ht.grouped, c && !m && ht.adjustPosition, c && d.isTop && ht.firstRow, c && d.isLeft && ht.firstCol, f && h && ht.multilineContent, g && ht.link, gt)
            }

            function yt(e) {
                return e.primaryText && e.secondaryText && (0, r.jsxs)("div", {
                    className: u()(ht.textWrap, gt),
                    children: [(0, r.jsxs)("span", {
                        className: ht.primaryText,
                        children: [" ", e.primaryText, " "]
                    }), "string" == typeof e.secondaryText ? (0, r.jsxs)("span", {
                        className: ht.secondaryText,
                        children: [" ", e.secondaryText, " "]
                    }) : (0, r.jsxs)("span", {
                        className: ht.secondaryText,
                        children: [(0, r.jsx)("span", {
                            children: e.secondaryText.firstLine
                        }), (0, r.jsx)("span", {
                            children: e.secondaryText.secondLine
                        })]
                    })]
                })
            }

            function wt(e) {
                const {
                    startSlot: t,
                    iconOnly: n,
                    children: o,
                    endSlot: i,
                    primaryText: a,
                    secondaryText: s
                } = e;
                if (t && i && n) return (0, r.jsx)("span", {
                    className: u()(ht.slot, ht.startSlotWrap),
                    children: t
                });
                const l = n && (t ? ? i),
                    c = !t && !i && !n && !o && a && s;
                return (0, r.jsxs)(r.Fragment, {
                    children: [t && (0, r.jsx)("span", {
                        className: u()(ht.slot, ht.startSlotWrap),
                        children: t
                    }), o && !l && (0, r.jsx)("span", {
                        className: ht.content,
                        children: o
                    }), i && (0, r.jsx)("span", {
                        className: u()(ht.slot, ht.endSlotWrap),
                        children: i
                    }), c && !l && yt(e)]
                })
            }

            function vt(e) {
                const {
                    className: t,
                    color: n,
                    variant: r,
                    size: o,
                    stretch: i,
                    iconOnly: a,
                    startSlot: s,
                    endSlot: l,
                    ...c
                } = e;
                return { ...c,
                    ...lt(e),
                    ...ct(e)
                }
            }

            function xt(e) {
                const {
                    reference: t
                } = e, {
                    isGrouped: n,
                    cellState: i,
                    disablePositionAdjustment: a
                } = (0, o.useContext)(st), s = pt({ ...e,
                    isGrouped: n,
                    cellState: i,
                    disablePositionAdjustment: a,
                    isAnchor: !0
                });
                return (0, r.jsx)("a", { ...vt(e),
                    className: s,
                    ref: t,
                    children: (0, r.jsx)(wt, { ...e
                    })
                })
            }
            var bt = n(403176),
                _t = n.n(bt);
            const Ct = "container-k9DM6srI",
                St = "content-k9DM6srI",
                Lt = "icon-k9DM6srI",
                Mt = "title-k9DM6srI",
                kt = "subtitle-k9DM6srI",
                Tt = "childrenContainer-k9DM6srI";

            function Et(e) {
                return (0, r.jsx)("div", {
                    className: Ct,
                    "data-name": e.dataName,
                    children: (0, r.jsxs)("div", {
                        className: St,
                        children: [(0, r.jsx)(Fe, {
                            className: Lt,
                            icon: _t()
                        }), (0, r.jsx)("p", {
                            className: Mt,
                            children: e.title
                        }), (0, r.jsx)("p", {
                            className: kt,
                            children: e.subtitle
                        }), e.children && (0, r.jsx)("div", {
                            className: Tt,
                            children: e.children
                        })]
                    })
                })
            }

            function Nt(e) {
                const {
                    symbolName: t
                } = e;
                return t ? (0, r.jsx)(Et, {
                    dataName: "no-news-state-cards",
                    subtitle: l(null, {
                        replace: {
                            symbolName: t
                        }
                    }, n(420888)),
                    title: l(null, void 0, n(146807))
                }) : (0, r.jsx)(Et, {
                    dataName: "empty-state-cards",
                    title: l(null, void 0, n(4939)),
                    subtitle: l(null, void 0, n(541742)),
                    children: (0, r.jsx)(xt, {
                        variant: Pe.Secondary,
                        size: We.Large,
                        href: ".",
                        color: Ge.Black,
                        "data-name": "reload-news-cards-button",
                        children: l(null, void 0, n(825807))
                    })
                })
            }

            function jt() {
                return { ...(0, ye.getInitDataField)("widgetDefaults"),
                    ...(0, ye.getInitDataField)("hashSettings"),
                    ...(0, ye.getInitDataField)("querySettings")
                }
            }
            const Ut = "container-J5n0MLA2",
                Ot = "innerContainer-J5n0MLA2",
                It = "header-J5n0MLA2",
                At = "title-J5n0MLA2",
                Rt = "icon-J5n0MLA2",
                $t = "link-J5n0MLA2";
            Promise.all([n.e(62870), n.e(86854), n.e(17978)]).then(n.bind(n, 156824));
            const Ft = Ce();

            function Dt(e) {
                const {
                    news: t,
                    symbolName: i,
                    symbolLogoId: a,
                    symbolPageUrl: s
                } = e, c = l(null, void 0, n(28527)), u = o.useRef(null), [d, m] = o.useState({});
                o.useEffect(() => {
                    m(jt())
                }, []);
                const f = o.useMemo(() => (0, me.withUtmParametersReplaced)(d.largeChartUrl || s, d), [d]);
                return (0, r.jsxs)("div", {
                    className: Ut,
                    ref: u,
                    children: [(0, r.jsx)("div", {
                        className: It,
                        children: i ? (0, r.jsxs)(r.Fragment, {
                            children: [(0, r.jsx)(ce, {
                                logoUrl: a ? Ft.getSymbolLogoUrl(a, ve.Medium) : void 0,
                                size: ie.Medium,
                                className: Rt
                            }), (0, r.jsxs)("h1", {
                                className: At,
                                children: [(0, r.jsx)("a", {
                                    className: $t,
                                    target: "_blank",
                                    href: f,
                                    children: i
                                }), c]
                            })]
                        }) : (0, r.jsx)("h1", {
                            className: At,
                            children: c
                        })
                    }), (0, r.jsx)("div", {
                        className: Ot,
                        children: 0 === t.length ? (0, r.jsx)(Nt, {
                            symbolName: i
                        }) : (0, r.jsx)("div", {
                            children: (0, r.jsx)(at, {
                                showSymbol: !i,
                                news: t,
                                utmInfo: d
                            })
                        })
                    })]
                })
            }
            var Vt = n(76475),
                Pt = function(e) {
                    return e.Expand = "expand-logo", e.LargeTradeLogo = "large-trade-logo", e
                }({});
            const Wt = new Set([Pt.Expand, Pt.LargeTradeLogo]),
                Gt = window.WIDGET_SHERIFF_HOST || "https://widget-sheriff.xstaging-widget.tv",
                Ht = (0, we.getLogger)("WidgetSheriff.Widget");
            let Bt = null;

            function zt() {
                return null === Bt && (Bt = async function() {
                    const e = function() {
                        if (document.location.ancestorOrigins && document.location.ancestorOrigins.length) return document.location.ancestorOrigins[document.location.ancestorOrigins.length - 1];
                        try {
                            return new URL(document.referrer).origin
                        } catch (e) {
                            return document.location.origin || null
                        }
                    }();
                    if (null === e) return Ht.logWarn("ancestorOrigin is undefined"), Promise.resolve([]);
                    const t = new URL("/sheriff/api/v1/rules/search", Gt);
                    t.searchParams.append("origin", e);
                    const n = await (0, Vt.fetch)(t.toJSON()).then(e => {
                        if (!e.ok) throw new Error("Guard request error occured");
                        return 204 === e.status ? Promise.resolve({
                            actions: []
                        }) : e.json()
                    }).catch(e => (Ht.logWarn(e.message),
                        Promise.resolve({
                            actions: []
                        })));
                    return n ? .actions ? ? []
                }()), Bt
            }
            var qt = n(631548);
            const Xt = {
                "css-value-copyright-transition-params": ".6s 0s cubic-bezier(.4, .01, .22, 1)",
                "css-value-copyright-transition-params-half-time": ".3s 0s cubic-bezier(.4, .01, .22, 1)",
                label: "label-rxNlaGOo",
                logoWrap: "logoWrap-rxNlaGOo",
                expandedWithTransition: "expandedWithTransition-rxNlaGOo",
                expandedByClick: "expandedByClick-rxNlaGOo",
                start: "start-rxNlaGOo",
                end: "end-rxNlaGOo",
                snap: "snap-rxNlaGOo",
                top: "top-rxNlaGOo",
                bottom: "bottom-rxNlaGOo",
                large: "large-rxNlaGOo",
                expanded: "expanded-rxNlaGOo",
                label__link: "label__link-rxNlaGOo"
            };
            var Kt;

            function Yt({
                sheriffOptions: e,
                ...t
            }) {
                const [r, o] = function({
                    svgText: e,
                    icon: t,
                    theme: r,
                    url: o,
                    mode: i,
                    verticalPosition: a = Kt.Vertical.Bottom,
                    horizontalPosition: s = Kt.Horizontal.End,
                    snapToEdge: c = !0,
                    isExpanded: d = !1,
                    className: m
                }) {
                    let f;
                    switch (i) {
                        case "new":
                        case "with_border":
                        case "large_trade":
                            f = b(r);
                            break;
                        default:
                            f = (0, qt.mergeThemes)(b(Xt), r)
                    }
                    const h = document.createElement("span");
                    let g;
                    o && (g = document.createElement("a"), g.classList.add(...f.label__link.split(/\s/)), g.href = o, g.target = "_blank", g.rel = "noopener noreferrer", g.setAttribute("data-target-type", "copyright"), g.ariaLabel = l(null, void 0, n(517859)), h.append(g)), h.className = u()(f.label, s === Kt.Horizontal.Start && f.start, s === Kt.Horizontal.End && f.end, a === Kt.Vertical.Top && f.top, a === Kt.Vertical.Bottom && f.bottom, c && "large_trade" !== i && f.snap, "large_old" === i && f.large, (d || "large_trade" === i) && f.expanded, m, "js-copyright-label"), h.addEventListener("click", () => {
                        function e() {
                            h.classList.remove(f.expandedByClick), h.removeEventListener("mouseleave", e)
                        }
                        h.classList.contains(f.expandedWithTransition) || h.classList.contains(f.expanded) || (h.classList.contains(f.expandedByClick) ? o || e() : (h.classList.add(f.expandedByClick), h.addEventListener("mouseleave", e)))
                    });
                    const p = document.createElement("span");
                    p.className = f.logoWrap, p.innerHTML = t;
                    const y = document.createElement("span");
                    return y.className = f.svgTextWrap, y.innerHTML = e, h.append(p, y), [h, f]
                }(t), i = e && e.includes(Pt.Expand), a = e && e.includes(Pt.LargeTradeLogo);
                return r.className = u()(r.className, (i || a) && o.expandedWithTransition), r
            }
            async function Zt(e, t, r, o, s = {}) {
                const l = await async function() {
                        return (await zt()).filter(e => Wt.has(e))
                    }(),
                    c = l.includes(Pt.LargeTradeLogo),
                    u = function(e) {
                        return [a.CryptoCoinsHeatmap, a.ForexCrossRates, a.MarketOverview, a.SymbolOverview, a.MarketQuotes, a.StockHeatmap, a.Screener, a.ForexHeatMap, a.CryptoMktScreener, a.EconomicCalendar, a.Hotlists].includes(e)
                    }(t),
                    d = c && u ? "large_trade" : void 0,
                    m = await async function(e, t, r, o) {
                        if ("lentaru" === e) {
                            const {
                                getLentaCopyrightData: e
                            } = await Promise.all([n.e(82822), n.e(85038)]).then(n.bind(n, 129598));
                            return e()
                        }
                        if ("cmoneycomtw" === e) {
                            const {
                                getCmoneycomtwCopyrightData: e
                            } = await Promise.all([n.e(89166), n.e(64286), n.e(71394)]).then(n.bind(n, 486506));
                            return e(t, r)
                        }
                        if ("new" === o) {
                            const {
                                getTradingViewCopyrightData: e
                            } = await Promise.all([n.e(76422), n.e(76040)]).then(n.bind(n, 438996));
                            return e(t, r)
                        }
                        if ("with_border" === o) {
                            const {
                                getTradingViewCopyrightData: e
                            } = await Promise.all([n.e(94679), n.e(16813)]).then(n.bind(n, 235166));
                            return e(t, r)
                        }
                        if ("large_trade" === o) {
                            const {
                                getTradingViewCopyrightData: e
                            } = await Promise.all([n.e(96904), n.e(79041)]).then(n.bind(n, 291500));
                            return e(t, r)
                        } {
                            const {
                                getTradingViewCopyrightData: e
                            } = await Promise.all([n.e(89166), n.e(97509)]).then(n.bind(n, 949862));
                            return e(t, r)
                        }
                    }(s.customer, s.locale, function(e, t) {
                        return e && e.utm_campaign && (e.utm_campaign += `-${t}`), e
                    }({ ...o
                    }, "logo"), d),
                    f = d ? ? s.copyrightOptions ? .mode ? ? "small_old";
                (0, i.ensureNotNull)(e).appendChild(Yt({
                    sheriffOptions: l,
                    snapToEdge: r,
                    ...s.copyrightOptions,
                    ...m,
                    mode: f
                }))
            }! function(e) {
                var t, n;
                (t = e.Vertical || (e.Vertical = {}))[t.Bottom = 0] = "Bottom", t[t.Top = 1] = "Top", (n = e.Horizontal || (e.Horizontal = {}))[n.Start = 0] = "Start", n[n.End = 1] = "End"
            }(Kt || (Kt = {}));
            var Jt = n(255151),
                Qt = n(25085);
            const en = {
                host: "_unknown",
                path: ""
            };

            function tn(e) {
                if (e) try {
                    const t = new URL(e);
                    return {
                        host: t.hostname || t.host || "_unknown",
                        path: t.pathname
                    }
                } catch {
                    return
                }
            }

            function nn() {
                return tn(function() {
                    const e = (0, ye.getInitDataField)("hashSettings") ? .["page-uri"];
                    if (e) return "https://" + e
                }()) || tn(document.referrer) || tn(location.ancestorOrigins ? .[0]) || en
            }
            var rn = n(214041),
                on = n(979682),
                an = n(965735);
            const sn = (0, o.createContext)({
                isOnMobileAppPage: () => !1,
                isRtl: !1,
                locale: "en",
                renderMode: "legacy"
            });
            var ln = n(897222);
            const cn = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function un(e) {
                const [t] = (0, o.useState)({
                    isOnMobileAppPage: e => (0, ln.isOnMobileAppPage)(cn[e]),
                    isRtl: (0, an.isRtl)(),
                    locale: window.locale,
                    renderMode: e.renderMode ? ? "legacy"
                });
                return (0, r.jsx)(sn.Provider, {
                    value: t,
                    children: e.children
                })
            }
            n(905731);
            !async function(e) {
                await new Promise(e => setTimeout(e, 0)), (await (0, Qt.getUnboundTracker)()) ? .trackSelfDesc("iglu:com.tradingview/widgets_without_websocket/jsonschema/1-0-0", { ...nn(),
                    widget_id: e,
                    event_name: "page_view"
                })
            }(s.TimelineWidget);
            const dn = (0, i.ensureNotNull)(document.querySelector(".js-timeline-widget-ssr-root")),
                mn = function(e) {
                    const t = (0, i.ensureDefined)(e.dataset.propsId);
                    return (0, ye.getInitDataField)(t)
                }(dn),
                fn = jt(),
                hn = (0, Jt.filterUtmInfo)(fn),
                {
                    whitelabel: gn
                } = fn;
            ! function(e, t, n, r = {}) {
                if (null === e.parentElement) return console.warn("Can not wrap 'elWidgetContainer' because it has no parentElement"), e;
                let o = null,
                    a = document.querySelector(".js-embed-widget-body");
                const s = null !== a;
                if (s) {
                    a = (0, i.ensureNotNull)(a), o = (0, i.ensureNotNull)(a.parentElement);
                    let e = document.querySelector(".js-embed-widget-head");
                    null === e && (e = document.createElement("div"), e.classList.add("tv-embed-widget-wrapper__header"), e.classList.add("js-embed-widget-head"), o.insertBefore(e, a))
                } else o = document.createElement("div"), o.classList.add("tv-embed-widget-wrapper"), o.innerHTML = '<div class="tv-embed-widget-wrapper__header js-embed-widget-head"></div><div class="tv-embed-widget-wrapper__body js-embed-widget-body"></div>', a = o.querySelector(".js-embed-widget-body");
                if (r.overflowAuto && a.classList.add("tv-embed-widget-wrapper__body--overflow_auto"), r.showBorderOnTransparent && a.classList.add("tv-embed-widget-wrapper__body--border-on-transparent"), !r.isWhiteLabel) {
                    Zt(a, t, !document.documentElement.classList.contains("is-transparent") || Boolean(r.showBorderOnTransparent), n, r)
                }
                s || (e.parentElement.insertBefore(o, e), a.appendChild(e))
            }(dn, a.TimelineWidget, hn, {
                isWhiteLabel: gn,
                copyrightOptions: {
                    verticalPosition: Kt.Vertical.Top,
                    mode: "small_old"
                }
            }),
            function(e, t, n = "legacy") {
                const o = (0, r.jsx)(un, {
                    renderMode: n,
                    children: e
                });
                if ("modern" === n) {
                    const e = (0, on.hydrateRoot)(t, o);
                    return {
                        render(t) {
                            e.render((0, r.jsx)(un, {
                                renderMode: n,
                                children: t
                            }))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                rn.hydrate(o, t)
            }((0, r.jsx)(Dt, { ...mn,
                displayMode: fn.displayMode
            }), dn)
        },
        552173(e, t, n) {
            "use strict";
            n.d(t, {
                getInitDataField: () => a
            });
            var r = n(826408);
            const o = (0, n(48580).getLogger)("Common.InitData"),
                i = window.initData || {};

            function a(e) {
                return i[e]
            }! function() {
                const e = document.querySelectorAll('script[type="application/prs.init-data+json"]');
                for (let t = 0; t < e.length; t++) {
                    const n = e[t];
                    try {
                        const e = JSON.parse((0, r.ensureNotNull)(n.textContent));
                        Object.assign(i, e)
                    } catch (e) {
                        o.logWarn(`Failed to parse initData element. ${e}`)
                    } finally {
                        (0, r.ensureNotNull)(n.parentNode).removeChild(n)
                    }
                }
            }()
        },
        897222(e, t, n) {
            "use strict";
            n.d(t, {
                isOnMobileAppPage: () => o
            });
            var r = n(166090);

            function o(e, t = !1) {
                const {
                    searchParams: n
                } = new URL(String(location));
                let o = "true" === n.get("mobileapp_new"),
                    i = "true" === n.get("mobileapp");
                if (!t) {
                    const e = r.get("tv_app") || "";
                    o || = ["android", "android_nps"].includes(e), i || = "ios" === e
                }
                return !("new" !== e && "any" !== e || !o) || !("new" === e || !i)
            }
        },
        675041(e, t, n) {
            "use strict";
            "undefined" != typeof window && new class {
                provide(e, t) {
                    this._test[e] = t
                }
                constructor(e, t) {
                    this._test = e[t] = {}
                }
            }(window, "qaGlobals")
        },
        25085(e, t, n) {
            "use strict";
            async function r() {
                const {
                    getUnboundTrackerInstance: e
                } = await Promise.all([n.e(21165), n.e(66399)]).then(n.bind(n, 913608));
                return e()
            }
            n.d(t, {
                getUnboundTracker: () => r
            })
        },
        814937(e, t, n) {
            "use strict";
            n.d(t, {
                isInternalHost: () => r
            });

            function r(e, t = window.location.hostname) {
                const n = "." === t.slice(-1) ? 3 : 2,
                    r = t.toLowerCase().split(".").slice(-n),
                    o = e.toLowerCase().split(".").slice(-r.length);
                return r.join(".") === o.join(".")
            }
        },
        583934(e, t, n) {
            "use strict";
            n.d(t, {
                handleTVLinksClick: () => l
            });
            var r = n(25085),
                o = n(255151),
                i = n(814937),
                a = n(552173);
            const s = "iglu:com.tradingview/widget_tv_link_click/jsonschema/1-0-0";

            function l() {
                document.addEventListener("click", e => {
                    const t = e.target.closest(":link");
                    t ? .hostname && (0, i.isInternalHost)(t.hostname, "tradingview.com") && async function(e, t) {
                        const n = function() {
                            const e = (0, a.getInitDataField)("hashSettings");
                            if (Object.keys(e).length > 0) return (0, o.filterUtmInfo)(e);
                            const t = new URLSearchParams(location.href);
                            return {
                                utm_campaign: t.get("utm_campaign") || void 0,
                                utm_source: t.get("utm_source") || void 0
                            }
                        }();
                        (await (0, r.getUnboundTracker)()) ? .trackSelfDesc(s, {
                            widget_type: u(n),
                            domain: c(n),
                            link: e,
                            target_type: t
                        })
                    }(t.href, t.dataset.targetType || null)
                })
            }

            function c(e) {
                const t = location.ancestorOrigins ? .[0] || document.referrer;
                return e.utm_source || function(e) {
                    try {
                        return new URL(e).host
                    } catch (e) {
                        return ""
                    }
                }(t)
            }

            function u(e) {
                if (e.utm_campaign) return e.utm_campaign;
                const t = location.pathname;
                return t.includes("embed-widget") ? t.split("/")[2] : t
            }
        },
        255151(e, t, n) {
            "use strict";
            n.d(t, {
                filterUtmInfo: () => i
            });
            var r = n(452938);
            const o = ["utm_source", "utm_medium", "utm_campaign"];

            function i(e) {
                const t = {};
                return o.forEach(n => {
                    const o = e[n];
                    "string" == typeof o && "" !== o && (t[n] = (0, r.htmlEscape)(o))
                }), t
            }
        },
        826408(e, t, n) {
            "use strict";

            function r(e, t) {
                if (!e) throw new Error("Assertion failed" + (t ? `: ${t}` : ""))
            }

            function o(e, t) {
                if (void 0 === e) throw new Error(`${t??"Value"} is undefined`);
                return e
            }

            function i(e, t) {
                if (null === e) throw new Error(`${t??"Value"} is null`);
                return e
            }
            n.d(t, {
                assert: () => r,
                ensureDefined: () => o,
                ensureNotNull: () => i
            })
        },
        166090(e, t, n) {
            "use strict";

            function r(e, t, n, r, o) {
                let i = "";
                if (r = r ? "; path=" + r : "", o = o ? "; domain=" + o : "", n) {
                    const e = new Date;
                    e.setTime(e.getTime() + 24 * n * 60 * 60 * 1e3), i = "; expires=" + e.toUTCString()
                } else i = "";
                document.cookie = e + "=" + t + i + o + r
            }

            function o(e) {
                const t = e + "=",
                    n = document.cookie.split(";");
                for (let e = 0; e < n.length; e++) {
                    let r = n[e];
                    for (;
                        " " === r.charAt(0);) r = r.substring(1, r.length);
                    if (0 === r.indexOf(t)) return r.substring(t.length, r.length)
                }
                return null
            }
            n.d(t, {
                get: () => o,
                set: () => r
            })
        },
        741734(e, t, n) {
            "use strict";

            function r(e, t = !1) {
                "loading" !== document.readyState ? t ? setTimeout(() => e(), 1) : e() : document.addEventListener("DOMContentLoaded", () => e())
            }
            n.d(t, {
                whenDocumentReady: () => r
            });
            new Promise(e => {
                r(e)
            })
        },
        965735(e, t, n) {
            "use strict";
            n.d(t, {
                isRtl: () => i,
                setDocumentDirGetter: () => o
            });
            n(320403);
            let r = () => null;

            function o(e) {
                r = e
            }
            const i = () => "rtl" === function() {
                const e = r();
                if (null === e) throw new Error("Document direction getter is not set, call setDocumentDirGetter to set it");
                return e
            }();
            new RegExp("‎|‏|‪|‫|‬", "g")
        },
        452938(e, t, n) {
            "use strict";
            n.d(t, {
                decodeHTMLEntities: () => l,
                htmlEscape: () => c
            });
            const r = /[<"'&>]/g,
                o = e => `&#${e.charCodeAt(0)};`,
                i = {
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
                a = Object.assign({}, ...Object.entries(i).map(([e, t]) => ({
                    [t]: e
                }))),
                s = new RegExp(Object.keys(i).join("|"), "g");
            new RegExp(Object.keys(a).join("|"), "g");

            function l(e) {
                return e.replace(s, e => i[e] || e)
            }

            function c(e) {
                return e.replace(r, o)
            }
        },
        170119(e, t, n) {
            "use strict";
            n.d(t, {
                withUtmParametersReplaced: () => i
            });
            const r = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

            function o(e) {
                const t = Math.min(e.length, e.indexOf("#") >>> 0),
                    n = Math.min(t, e.indexOf("?") >>> 0);
                return [e.slice(0, n), e.slice(n, t), e.slice(t)]
            }

            function i(e, t) {
                const n = o(String(e ? ? "")),
                    i = new URLSearchParams(n[1]);
                for (const e of r) t ? .[e] ? i.set(e, t[e]) : i.delete(e);
                const a = i.toString();
                return n[1] = a && "?" + a, n.join("")
            }
        },
        653990(e, t, n) {
            "use strict";
            n.d(t, {
                mapLanguageCode: () => l,
                registerLanguageCodeMapper: () => s,
                registerLanguageGetter: () => o,
                tryGetLanguage: () => i
            });
            let r = null;

            function o(e) {
                r = e
            }

            function i() {
                return r ? r() : void 0
            }
            let a = e => e;

            function s(e) {
                a = e
            }

            function l(e) {
                return a(e)
            }
        },
        420279(e, t, n) {
            "use strict";
            n.d(t, {
                getIsoLanguageCodeFromLanguage: () => o
            });
            const r = {
                ar_AE: "ar",
                br: "pt",
                de_DE: "de",
                ca_ES: "ca",
                he_IL: "he",
                id_ID: "id",
                in: "en",
                kr: "ko",
                ms_MY: "ms",
                sv_SE: "sv",
                th_TH: "th",
                uk: "en",
                vi_VN: "vi",
                zh_CN: "zh-Hans",
                zh_TW: "zh-Hant",
                zh: "zh-Hans",
                hu_HU: "hu-HU"
            };

            function o(e) {
                return r[e] || e
            }
        },
        48580(e, t, n) {
            "use strict";
            n.d(t, {
                getLogger: () => f,
                getRawLogHistory: () => d
            });
            let r = 0;
            const o = [];
            let i = null,
                a = null,
                s = null,
                l = null,
                c = 2,
                u = !1;

            function d(e, t) {
                let n = o.reduce((e, t) => e.concat(t), []);
                return n.sort((e, t) => e.id - t.id), void 0 !== t && (n = n.filter(e => e.subSystemId === t)), "number" == typeof e && (n = n.slice(-e)), n
            }

            function m(e, t, n, o, d) {
                if (t === a && o.id === s) return;
                const m = new Date;
                if (e <= 4 && function(e, t, n, o, i, a) {
                        "function" == typeof structuredClone && (t = structuredClone(t)), t = t.slice(0, a ? ? 1e3);
                        const s = {
                            id: r,
                            message: t,
                            subSystemId: o,
                            timestamp: Number(e)
                        };
                        r += 1, n.push(s), void 0 !== i && n.length > i && n.splice(0, 1)
                    }(m, t, n, o.id, o.maxCount, d), e <= c && (!o.highRate || u) && (!i || o.id.match(i))) {
                    const n = m.toISOString() + ":" + o.id + ":" + t;
                    switch (e) {
                        case 5:
                            console.debug(n);
                            break;
                        case 3:
                        case 4:
                            o.color ? console.log("%c" + n, "color: " + o.color) : console.log(n);
                            break;
                        case 2:
                            console.warn(n);
                            break;
                        case 1:
                            console.error(n)
                    }
                    a = t, s = o.id, null !== l && clearTimeout(l), l = setTimeout(() => {
                        a = null, s = null, l = null
                    }, 1e3)
                }
            }

            function f(e, t = {}) {
                const n = [];
                o.push(n);
                const r = Object.assign(t, {
                    id: e
                });

                function i(e) {
                    return (t, o) => m(e, String(t), n, r, o)
                }
                return {
                    logDebug: i(5),
                    logError: i(1),
                    logInfo: i(3),
                    logNormal: i(4),
                    logWarn: i(2)
                }
            }
        },
        756067(e, t, n) {
            "use strict";
            n.d(t, {
                isAndroid: () => l,
                isAnyMobile: () => f,
                isIOS: () => u,
                isIPad: () => m,
                isMac: () => s,
                mobiletouch: () => i,
                touch: () => a
            });
            const r = "undefined" != typeof window && "undefined" != typeof navigator,
                o = r && "ontouchstart" in window,
                i = r && o && "onorientationchange" in window,
                a = r && (o || !!navigator.maxTouchPoints),
                s = (r && window.chrome && window.chrome.runtime, r && window.navigator.userAgent.toLowerCase().indexOf("firefox"), r && /\sEdge\/\d\d\b/.test(navigator.userAgent), r && Boolean(navigator.vendor) && navigator.vendor.indexOf("Apple") > -1 && -1 === navigator.userAgent.indexOf("CriOS") && navigator.userAgent.indexOf("FxiOS"), r && /mac/i.test(navigator.platform)),
                l = (r && /Win32|Win64/i.test(navigator.platform), r && /Linux/i.test(navigator.platform), r && /Android/i.test(navigator.userAgent)),
                c = r && /BlackBerry/i.test(navigator.userAgent),
                u = r && /iPhone|iPad|iPod/.test(navigator.platform),
                d = r && /Opera Mini/i.test(navigator.userAgent),
                m = r && ("MacIntel" === navigator.platform && navigator.maxTouchPoints > 1 || /iPad/.test(navigator.platform)),
                f = l || c || u || d
        },
        631548(e, t, n) {
            "use strict";

            function r(e, t, n = {}) {
                return Object.assign({}, e, function(e, t, n = {}) {
                    const r = Object.assign({}, t);
                    for (const o of Object.keys(t)) {
                        const i = n[o] || o;
                        i in e && (r[o] = [e[i], t[o]].join(" "))
                    }
                    return r
                }(e, t, n))
            }
            n.d(t, {
                mergeThemes: () => r
            })
        },
        592055(e, t, n) {
            "use strict";
            n.d(t, {
                disableGlassOnPage: () => o
            });
            let r = !1;

            function o() {
                r = !0
            }
        },
        803718(e, t, n) {
            "use strict";
            n.r(t), (0, n(965735).setDocumentDirGetter)(() => window.document.dir)
        },
        835936(e, t, n) {
            "use strict";
            n.d(t, {
                setClasses: () => o
            });
            var r = n(756067);
            r.mobiletouch, r.touch;

            function o() {
                document.documentElement.classList.add(r.touch ? "feature-touch" : "feature-no-touch", r.mobiletouch ? "feature-mobiletouch" : "feature-no-mobiletouch")
            }
        },
        784887(e, t, n) {
            "use strict";
            n.r(t);
            var r = n(653990),
                o = n(420279);
            (0, r.registerLanguageGetter)(() => window.language || ""), (0, r.registerLanguageCodeMapper)(o.getIsoLanguageCodeFromLanguage)
        },
        979682(e, t, n) {
            "use strict";
            var r = n(214041);
            r.createRoot, t.hydrateRoot = r.hydrateRoot
        },
        214041(e, t, n) {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = n(591951)
        },
        278034(e, t, n) {
            "use strict";
            var r = n(779474),
                o = Symbol.for("react.element"),
                i = Symbol.for("react.fragment"),
                a = Object.prototype.hasOwnProperty,
                s = r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
                l = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function c(e, t, n) {
                var r, i = {},
                    c = null,
                    u = null;
                for (r in void 0 !== n && (c = "" + n), void 0 !== t.key && (c = "" + t.key), void 0 !== t.ref && (u = t.ref), t) a.call(t, r) && !l.hasOwnProperty(r) && (i[r] = t[r]);
                if (e && e.defaultProps)
                    for (r in t = e.defaultProps) void 0 === i[r] && (i[r] = t[r]);
                return {
                    $$typeof: o,
                    type: e,
                    key: c,
                    ref: u,
                    props: i,
                    _owner: s.current
                }
            }
            t.Fragment = i, t.jsx = c, t.jsxs = c
        },
        122749(e, t) {
            "use strict";
            var n = Symbol.for("react.element"),
                r = Symbol.for("react.portal"),
                o = Symbol.for("react.fragment"),
                i = Symbol.for("react.strict_mode"),
                a = Symbol.for("react.profiler"),
                s = Symbol.for("react.provider"),
                l = Symbol.for("react.context"),
                c = Symbol.for("react.forward_ref"),
                u = Symbol.for("react.suspense"),
                d = Symbol.for("react.memo"),
                m = Symbol.for("react.lazy"),
                f = Symbol.iterator;
            var h = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                g = Object.assign,
                p = {};

            function y(e, t, n) {
                this.props = e, this.context = t, this.refs = p, this.updater = n || h
            }

            function w() {}

            function v(e, t, n) {
                this.props = e, this.context = t, this.refs = p, this.updater = n || h
            }
            y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, y.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, w.prototype = y.prototype;
            var x = v.prototype = new w;
            x.constructor = v, g(x, y.prototype), x.isPureReactComponent = !0;
            var b = Array.isArray,
                _ = Object.prototype.hasOwnProperty,
                C = {
                    current: null
                },
                S = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function L(e, t, r) {
                var o, i = {},
                    a = null,
                    s = null;
                if (null != t)
                    for (o in void 0 !== t.ref && (s = t.ref), void 0 !== t.key && (a = "" + t.key), t) _.call(t, o) && !S.hasOwnProperty(o) && (i[o] = t[o]);
                var l = arguments.length - 2;
                if (1 === l) i.children = r;
                else if (1 < l) {
                    for (var c = Array(l), u = 0; u < l; u++) c[u] = arguments[u + 2];
                    i.children = c
                }
                if (e && e.defaultProps)
                    for (o in l = e.defaultProps) void 0 === i[o] && (i[o] = l[o]);
                return {
                    $$typeof: n,
                    type: e,
                    key: a,
                    ref: s,
                    props: i,
                    _owner: C.current
                }
            }

            function M(e) {
                return "object" == typeof e && null !== e && e.$$typeof === n
            }
            var k = /\/+/g;

            function T(e, t) {
                return "object" == typeof e && null !== e && null != e.key ? function(e) {
                    var t = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + e.replace(/[=:]/g, function(e) {
                        return t[e]
                    })
                }("" + e.key) : t.toString(36)
            }

            function E(e, t, o, i, a) {
                var s = typeof e;
                "undefined" !== s && "boolean" !== s || (e = null);
                var l = !1;
                if (null === e) l = !0;
                else switch (s) {
                    case "string":
                    case "number":
                        l = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case n:
                            case r:
                                l = !0
                        }
                }
                if (l) return a = a(l = e), e = "" === i ? "." + T(l, 0) : i, b(a) ? (o = "", null != e && (o = e.replace(k, "$&/") + "/"), E(a, t, o, "", function(e) {
                    return e
                })) : null != a && (M(a) && (a = function(e, t) {
                    return {
                        $$typeof: n,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(a, o + (!a.key || l && l.key === a.key ? "" : ("" + a.key).replace(k, "$&/") + "/") + e)), t.push(a)), 1;
                if (l = 0, i = "" === i ? "." : i + ":", b(e))
                    for (var c = 0; c < e.length; c++) {
                        var u = i + T(s = e[c], c);
                        l += E(s, t, o, u, a)
                    } else if (u = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = f && e[f] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof u)
                        for (e = u.call(e), c = 0; !(s = e.next()).done;) l += E(s = s.value, t, o, u = i + T(s, c++), a);
                    else if ("object" === s) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return l
            }

            function N(e, t, n) {
                if (null == e) return e;
                var r = [],
                    o = 0;
                return E(e, r, "", "", function(e) {
                    return t.call(n, e, o++)
                }), r
            }

            function j(e) {
                if (-1 === e._status) {
                    var t = e._result;
                    (t = t()).then(function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 1, e._result = t)
                    }, function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 2, e._result = t)
                    }), -1 === e._status && (e._status = 0, e._result = t)
                }
                if (1 === e._status) return e._result.default;
                throw e._result
            }
            var U = {
                    current: null
                },
                O = {
                    transition: null
                },
                I = {
                    ReactCurrentDispatcher: U,
                    ReactCurrentBatchConfig: O,
                    ReactCurrentOwner: C
                };
            t.Children = {
                map: N,
                forEach: function(e, t, n) {
                    N(e, function() {
                        t.apply(this, arguments)
                    }, n)
                },
                count: function(e) {
                    var t = 0;
                    return N(e, function() {
                        t++
                    }), t
                },
                toArray: function(e) {
                    return N(e, function(e) {
                        return e
                    }) || []
                },
                only: function(e) {
                    if (!M(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = y, t.Fragment = o, t.Profiler = a, t.PureComponent = v, t.StrictMode = i, t.Suspense = u, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = I, t.cloneElement = function(e, t, r) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var o = g({}, e.props),
                    i = e.key,
                    a = e.ref,
                    s = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (a = t.ref, s = C.current), void 0 !== t.key && (i = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
                    for (c in t) _.call(t, c) && !S.hasOwnProperty(c) && (o[c] = void 0 === t[c] && void 0 !== l ? l[c] : t[c])
                }
                var c = arguments.length - 2;
                if (1 === c) o.children = r;
                else if (1 < c) {
                    l = Array(c);
                    for (var u = 0; u < c; u++) l[u] = arguments[u + 2];
                    o.children = l
                }
                return {
                    $$typeof: n,
                    type: e.type,
                    key: i,
                    ref: a,
                    props: o,
                    _owner: s
                }
            }, t.createContext = function(e) {
                return (e = {
                    $$typeof: l,
                    _currentValue: e,
                    _currentValue2: e,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                    _defaultValue: null,
                    _globalName: null
                }).Provider = {
                    $$typeof: s,
                    _context: e
                }, e.Consumer = e
            }, t.createElement = L, t.createFactory = function(e) {
                var t = L.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: c,
                    render: e
                }
            }, t.isValidElement = M, t.lazy = function(e) {
                return {
                    $$typeof: m,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: j
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: d,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = O.transition;
                O.transition = {};
                try {
                    e()
                } finally {
                    O.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return U.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return U.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return U.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return U.current.useEffect(e, t)
            }, t.useId = function() {
                return U.current.useId()
            }, t.useImperativeHandle = function(e, t, n) {
                return U.current.useImperativeHandle(e, t, n)
            }, t.useInsertionEffect = function(e, t) {
                return U.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return U.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return U.current.useMemo(e, t)
            }, t.useReducer = function(e, t, n) {
                return U.current.useReducer(e, t, n)
            }, t.useRef = function(e) {
                return U.current.useRef(e)
            }, t.useState = function(e) {
                return U.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, n) {
                return U.current.useSyncExternalStore(e, t, n)
            }, t.useTransition = function() {
                return U.current.useTransition()
            }, t.version = "18.2.0"
        },
        779474(e, t, n) {
            "use strict";
            e.exports = n(122749)
        },
        413274(e, t, n) {
            "use strict";
            e.exports = n(278034)
        },
        403176(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="currentColor" fill-rule="evenodd" d="M14 12h80v29h15v60.5a9.5 9.5 0 0 1-8.15 9.4v.1H27.7A13.69 13.69 0 0 1 14 97.31V12zm77.75 95H27.7A9.69 9.69 0 0 1 18 97.31V16h72v85.5c0 2.05.65 3.95 1.75 5.5zm7.75 0a5.5 5.5 0 0 0 5.5-5.5V45H94v56.5a5.5 5.5 0 0 0 5.5 5.5zM81 69H27v-4h54v4zM27 87h33v-4H27v4zm54-54H61v-4h20v4zM61 51h20v-4H61v4zM35.17 40l-8.58-8.59 2.82-2.82L38 37.17l8.59-8.58 2.82 2.82L40.83 40l8.58 8.59-2.82 2.82L38 42.83l-8.59 8.58-2.82-2.82L35.17 40z"/></svg>'
        },
        9351(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M3.92 7.83 9 12.29l5.08-4.46-1-1.13L9 10.29l-4.09-3.6-.99 1.14Z"/></svg>'
        },
        352951(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M7.56 4.5a.75.75 0 1 0-1.12 1l1.12-1zM10.5 9l.56.5a.75.75 0 0 0 0-1l-.56.5zm-4.06 3.5a.75.75 0 0 0 1.12 1l-1.12-1zm0-7l3.5 4 1.12-1-3.5-4-1.12 1zm3.5 3l-3.5 4 1.12 1 3.5-4-1.12-1z"/></svg>'
        },
        194648(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m4.67 7.38.66-.76L9 9.84l3.67-3.22.66.76L9 11.16 4.67 7.38Z"/></svg>'
        }
    },
    e => {
        e.O(0, [83031, 97941, 71755, 69839, 5293, 43881, 9589, 95667, 16535, 74345, 26343, 6744, 17099, 91951], () => {
            return t = 210299, e(e.s = t);
            var t
        });
        e.O()
    }
]);