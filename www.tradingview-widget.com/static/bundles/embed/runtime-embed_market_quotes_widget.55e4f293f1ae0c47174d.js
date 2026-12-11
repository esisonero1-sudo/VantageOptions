(() => {
    "use strict";
    var e, t, r, n = {},
        a = {};

    function l(e) {
        var t = a[e];
        if (void 0 !== t) return t.exports;
        var r = a[e] = {
            exports: {}
        };
        return n[e].call(r.exports, r, r.exports, l), r.exports
    }
    l.m = n, l._plural = {
            ar: (e, t = 6, r = (0 == e ? 0 : 1 == e ? 1 : 2 == e ? 2 : e % 100 >= 3 && e % 100 <= 10 ? 3 : e % 100 >= 11 && e % 100 <= 99 ? 4 : 5)) => null == e ? 0 : +r,
            cs: (e, t = 3, r = (1 == e ? 0 : e >= 2 && e <= 4 ? 1 : 2)) => null == e ? 0 : +r,
            ru: (e, t = 3, r = (e % 10 == 1 && e % 100 != 11 ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2)) => null == e ? 0 : +r,
            ro: (e, t = 3, r = (1 == e ? 0 : e % 100 > 19 || e % 100 == 0 && 0 != e ? 2 : 1)) => null == e ? 0 : +r,
            pl: (e, t = 3, r = (1 == e ? 0 : e % 10 >= 2 && e % 10 <= 4 && (e % 100 < 10 || e % 100 >= 20) ? 1 : 2)) => null == e ? 0 : +r,
            pt: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            de: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            en: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            es: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            sv: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            it: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            tr: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            el: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            fr: (e, t = 2, r = e > 1) => null == e ? 0 : +r,
            fa: (e, t = 1, r = 0) => null == e ? 0 : +r,
            ja: (e, t = 1, r = 0) => null == e ? 0 : +r,
            ko: (e, t = 1, r = 0) => null == e ? 0 : +r,
            th: (e, t = 1, r = 0) => null == e ? 0 : +r,
            vi: (e, t = 1, r = 0) => null == e ? 0 : +r,
            zh: (e, t = 1, r = 0) => null == e ? 0 : +r,
            he_IL: (e, t = 4, r = (1 == e ? 0 : 2 == e ? 1 : e > 10 && e % 10 == 0 ? 2 : 3)) => null == e ? 0 : +r,
            ca_ES: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            nl_NL: (e, t = 2, r = 1 != e) => null == e ? 0 : +r,
            hu_HU: (e, t = 1, r = 0) => null == e ? 0 : +r,
            id_ID: (e, t = 1, r = 0) => null == e ? 0 : +r,
            ms_MY: (e, t = 1, r = 0) => null == e ? 0 : +r,
            zh_TW: (e, t = 1, r = 0) => null == e ? 0 : +r
        }, e = [], l.O = (t, r, n, a) => {
            if (!r) {
                var i = 1 / 0;
                for (d = 0; d < e.length; d++) {
                    for (var [r, n, a] = e[d], o = !0, u = 0; u < r.length; u++)(!1 & a || i >= a) && Object.keys(l.O).every(e => l.O[e](r[u])) ? r.splice(u--, 1) : (o = !1, a < i && (i = a));
                    if (o) {
                        e.splice(d--, 1);
                        var c = n();
                        void 0 !== c && (t = c)
                    }
                }
                return t
            }
            a = a || 0;
            for (var d = e.length; d > 0 && e[d - 1][2] > a; d--) e[d] = e[d - 1];
            e[d] = [r, n, a]
        }, l.n = e => {
            var t = e && e.__esModule ? () => e.default : () => e;
            return l.d(t, {
                a: t
            }), t
        }, l.d = (e, t) => {
            for (var r in t) l.o(t, r) && !l.o(e, r) && Object.defineProperty(e, r, {
                enumerable: !0,
                get: t[r]
            })
        }, l.f = {}, l.e = e => Promise.all(Object.keys(l.f).reduce((t, r) => (l.f[r](e, t), t), [])), l.u = e => 23567 === e ? "__LANG__." + e + ".3e552afbfcc421342d52.js" : ({
            7397: "period-formatter",
            13993: "pushstream-multiplexer",
            16813: "tradingview-copyright-with-border-data-impl",
            66399: "snowplow-tracker",
            71394: "cmoneycomtw-copyright-data-impl",
            76040: "tradingview-copyright-new-data-impl",
            79041: "tradingview-copyright-trade-with-data-impl",
            85038: "lentaru-copyright-data-impl",
            97509: "tradingview-copyright-data-impl"
        }[e] || e) + "." + {
            7397: "0121d60b4989b736f32d",
            13993: "c5e6ac71d80d1445a53c",
            16813: "526855bae81156aa9184",
            21165: "2279f51258f52e01cd33",
            51676: "d5e6e3e399d9a756f0eb",
            66399: "a2817cd57cc21cb647df",
            71394: "0e1319b5ca81f7888ae4",
            76040: "cef73d40f6ac5be29d17",
            79041: "c46a37e2469b464eaaa0",
            85038: "1f2eb65cecaad48b8ea0",
            97509: "9a4920c0a54b2cbedf35"
        }[e] + ".js", l.miniCssF = e => 76422 === e ? e + ".d01f1dd46a1d1676fb9d.css" : e + "." + {
            64286: "c17ab88c079fa242b861",
            82822: "6ce41a3759fd4d2ad4c5",
            89166: "ee41920526450899c2d5",
            94679: "a060aa0e16664851389f",
            96904: "644fb49f22568262d374"
        }[e] + ".css", l.g = function() {
            if ("object" == typeof globalThis) return globalThis;
            try {
                return this || new Function("return this")()
            } catch (e) {
                if ("object" == typeof window) return window
            }
        }(), l.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t), t = {},
        r = "tradingview:", l.l = (e, n, a, i) => {
            if (t[e]) t[e].push(n);
            else {
                var o, u;
                if (void 0 !== a)
                    for (var c = document.getElementsByTagName("script"), d = 0; d < c.length; d++) {
                        var s = c[d];
                        if (s.getAttribute("src") == e || s.getAttribute("data-webpack") == r + a) {
                            o = s;
                            break
                        }
                    }
                o || (u = !0, (o = document.createElement("script")).charset = "utf-8", l.nc && o.setAttribute("nonce", l.nc), o.setAttribute("data-webpack", r + a), o.src = e, 0 !== o.src.indexOf(window.location.origin + "/") && (o.crossOrigin = "anonymous")), t[e] = [n];
                var f = (r, n) => {
                        o.onerror = o.onload = null, clearTimeout(p);
                        var a = t[e];
                        if (delete t[e], o.parentNode && o.parentNode.removeChild(o), a && a.forEach(e => e(n)), r) return r(n)
                    },
                    p = setTimeout(f.bind(null, void 0, {
                        type: "timeout",
                        target: o
                    }), 12e4);
                o.onerror = f.bind(null, o.onerror), o.onload = f.bind(null, o.onload), u && document.head.appendChild(o)
            }
        }, l.r = e => {
            "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
                value: "Module"
            }), Object.defineProperty(e, "__esModule", {
                value: !0
            })
        }, l.j = 68691, (() => {
            var e;
            l.g.importScripts && (e = l.g.location + "");
            var t = l.g.document;
            if (!e && t && (t.currentScript && "SCRIPT" === t.currentScript.tagName.toUpperCase() && (e = t.currentScript.src), !e)) {
                var r = t.getElementsByTagName("script");
                if (r.length)
                    for (var n = r.length - 1; n > -1 && (!e || !/^http(s?):/.test(e));) e = r[n--].src
            }
            if (!e) throw new Error("Automatic publicPath is not supported in this browser");
            e = e.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/"), l.p = e
        })(), l.g.location && l.p.startsWith(l.g.location.origin) && (l.p = l.p.slice(l.g.location.origin.length)), (() => {
            const e = l.u;
            l.u = t => e(t).replace("__LANG__", l.g.language)
        })(), (() => {
            var e = l.e,
                t = Object.create(null);

            function r(t, n) {
                return e(t).catch(function() {
                    return new Promise(function(a) {
                        var l = function() {
                            self.removeEventListener("online", l, !1), !1 === navigator.onLine ? self.addEventListener("online", l, !1) : a(n < 2 ? r(t, n + 1) : e(t))
                        };
                        setTimeout(l, n * n * 1e3)
                    })
                })
            }
            l.e = function(e) {
                if (!t[e]) {
                    t[e] = r(e, 0);
                    var n = function() {
                        delete t[e]
                    };
                    t[e].then(n, n)
                }
                return t[e]
            }
        })(), (() => {
            if ("undefined" != typeof document) {
                var e = e => new Promise((t, r) => {
                        var n = l.miniCssF(e),
                            a = l.p + n;
                        if (((e, t) => {
                                for (var r = document.getElementsByTagName("link"), n = 0; n < r.length; n++) {
                                    var a = (i = r[n]).getAttribute("data-href") || i.getAttribute("href");
                                    if ("stylesheet" === i.rel && (a === e || a === t)) return i
                                }
                                var l = document.getElementsByTagName("style");
                                for (n = 0; n < l.length; n++) {
                                    var i;
                                    if ((a = (i = l[n]).getAttribute("data-href")) === e || a === t) return i
                                }
                            })(n, a)) return t();
                        ((e, t, r, n, a) => {
                            var l = document.createElement("link");
                            l.rel = "stylesheet", l.type = "text/css", l.onerror = l.onload = r => {
                                if (l.onerror = l.onload = null, "load" === r.type) n();
                                else {
                                    var i = r && ("load" === r.type ? "missing" : r.type),
                                        o = r && r.target && r.target.href || t,
                                        u = new Error("Loading CSS chunk " + e + " failed.\n(" + o + ")");
                                    u.code = "CSS_CHUNK_LOAD_FAILED", u.type = i, u.request = o, l.parentNode && l.parentNode.removeChild(l), a(u)
                                }
                            }, l.href = t, 0 !== l.href.indexOf(window.location.origin + "/") && (l.crossOrigin = "anonymous"), r ? r.parentNode.insertBefore(l, r.nextSibling) : document.head.appendChild(l)
                        })(e, a, null, t, r)
                    }),
                    t = {
                        68691: 0
                    };
                l.f.miniCss = (r, n) => {
                    t[r] ? n.push(t[r]) : 0 !== t[r] && {
                        64286: 1,
                        76422: 1,
                        82822: 1,
                        89166: 1,
                        94679: 1,
                        96904: 1
                    }[r] && n.push(t[r] = e(r).then(() => {
                        t[r] = 0
                    }, e => {
                        throw delete t[r], e
                    }))
                }
            }
        })(), l.i18next = (e, t = {}, r, n = l.g.language) => {
            if (null === e) {
                if (Array.isArray(r)) return r[void 0 === t.count ? 0 : l._plural[n](t.count)].replace(/{(\w+)}/g, (e, r) => void 0 !== (t.replace || t)[r] ? (t.replace || t)[r] : e);
                if ("object" == typeof r) return r[l.g.language] ? l.i18next(null, t, r[l.g.language]) : l.i18next(null, t, r.en, "en")
            } else if (r && e) {
                const n = `${e}${t.context?`_${t.context}`:""}`;
                if (r[n]) return l.i18next(null, t, r[n])
            }
            return "number" == typeof e ? e.toString() : "string" != typeof e ? "" : e
        }, (() => {
            var e = {
                68691: 0,
                71755: 0,
                69839: 0,
                23799: 0,
                43881: 0,
                9589: 0,
                96381: 0,
                62870: 0,
                94842: 0,
                8490: 0
            };
            l.f.j = (t, r) => {
                var n = l.o(e, t) ? e[t] : void 0;
                if (0 !== n)
                    if (n) r.push(n[2]);
                    else if (/^(6(2870|4286|8691|9839)|8(2822|490|9166)|9(4679|4842|589|6381|6904)|23799|43881|71755|76422)$/.test(t)) e[t] = 0;
                else {
                    var a = new Promise((r, a) => n = e[t] = [r, a]);
                    r.push(n[2] = a);
                    var i = l.p + l.u(t),
                        o = new Error;
                    l.l(i, r => {
                        if (l.o(e, t) && (0 !== (n = e[t]) && (e[t] = void 0), n)) {
                            var a = r && ("load" === r.type ? "missing" : r.type),
                                i = r && r.target && r.target.src;
                            o.message = "Loading chunk " + t + " failed.\n(" + a + ": " + i + ")", o.name = "ChunkLoadError", o.type = a, o.request = i, n[1](o)
                        }
                    }, "chunk-" + t, t)
                }
            }, l.O.j = t => 0 === e[t];
            var t = (t, r) => {
                    var n, a, [i, o, u] = r,
                        c = 0;
                    if (i.some(t => 0 !== e[t])) {
                        for (n in o) l.o(o, n) && (l.m[n] = o[n]);
                        if (u) var d = u(l)
                    }
                    for (t && t(r); c < i.length; c++) a = i[c], l.o(e, a) && e[a] && e[a][0](), e[a] = 0;
                    return l.O(d)
                },
                r = self.webpackChunktradingview = self.webpackChunktradingview || [];
            r.forEach(t.bind(null, 0)), r.push = t.bind(null, r.push.bind(r))
        })(), l.p = l.g && l.g.WEBPACK_PUBLIC_PATH || l.p
})();