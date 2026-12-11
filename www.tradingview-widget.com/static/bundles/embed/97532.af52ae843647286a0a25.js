(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [97532], {
        914487(t, e) {
            var n;
            ! function() {
                "use strict";
                var r = {}.hasOwnProperty;

                function o() {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var n = arguments[e];
                        if (n) {
                            var a = typeof n;
                            if ("string" === a || "number" === a) t.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var l = o.apply(null, n);
                                l && t.push(l)
                            } else if ("object" === a)
                                for (var s in n) r.call(n, s) && n[s] && t.push(s)
                        }
                    }
                    return t.join(" ")
                }
                t.exports ? (o.default = o, t.exports = o) : void 0 === (n = function() {
                    return o
                }.apply(e, [])) || (t.exports = n)
            }()
        },
        632399(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => r
            });
            const r = {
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
            }
        },
        799895(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => r
            });
            const r = {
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
            }
        },
        320403(t, e) {
            "use strict";
            var n, r = !("undefined" == typeof window || !window.document || !window.document.createElement);

            function o() {
                if (n) return n;
                if (!r || !window.document.body) return "indeterminate";
                var t = window.document.createElement("div");
                return t.appendChild(document.createTextNode("ABCD")), t.dir = "rtl", t.style.fontSize = "14px", t.style.width = "4px", t.style.height = "1px", t.style.position = "absolute", t.style.top = "-1000px", t.style.overflow = "scroll", document.body.appendChild(t), n = "reverse", t.scrollLeft > 0 ? n = "default" : (t.scrollLeft = 1, 0 === t.scrollLeft && (n = "negative")), document.body.removeChild(t), n
            }
        },
        196472(t, e, n) {
            "use strict";
            n.d(e, {
                createQuoteTicker: () => o
            });
            var r = n(34740);
            const o = (t, e, n) => new r.QuoteTicker(t, e, n)
        },
        762473(t, e, n) {
            "use strict";
            n.d(e, {
                getLogoUrlsHook: () => s
            });
            var r = n(478243),
                o = n(763736);
            const a = (0, o.getLogoUrlResolver)();

            function l(t, e = o.LogoSize.Medium) {
                return ("pair" === t.style ? [t.logoid, t.logoid2] : [t.logoid]).map(t => a.getSymbolLogoUrl(t, e)).filter(r.notNull)
            }

            function s(t, e) {
                let n = !1;
                return (r, o, a) => {
                    if (!n && (r.logo || a)) {
                        n = !0;
                        const o = r.logo ? l(r.logo, e) : [];
                        t(o)
                    }
                }
            }
        },
        843499(t, e, n) {
            "use strict";
            n.d(e, {
                copyrightLabel: () => u
            });
            var r, o = n(93738),
                a = n(914487),
                l = n.n(a),
                s = n(478243),
                i = n(631548),
                c = n(632399);

            function u({
                svgText: t,
                icon: e,
                theme: a,
                url: u,
                mode: d,
                verticalPosition: x = r.Vertical.Bottom,
                horizontalPosition: f = r.Horizontal.End,
                snapToEdge: m = !0,
                isExpanded: g = !1,
                className: p
            }) {
                let h;
                switch (d) {
                    case "new":
                    case "with_border":
                    case "large_trade":
                        h = (0,
                            s.clone)(a);
                        break;
                    default:
                        h = (0, i.mergeThemes)((0, s.clone)(c.default), a)
                }
                const y = document.createElement("span");
                let b;
                u && (b = document.createElement("a"), b.classList.add(...h.label__link.split(/\s/)), b.href = u, b.target = "_blank", b.rel = "noopener noreferrer", b.setAttribute("data-target-type", "copyright"), b.ariaLabel = o.t(null, void 0, n(517859)), y.append(b)), y.className = l()(h.label, f === r.Horizontal.Start && h.start, f === r.Horizontal.End && h.end, x === r.Vertical.Top && h.top, x === r.Vertical.Bottom && h.bottom, m && "large_trade" !== d && h.snap, "large_old" === d && h.large, (g || "large_trade" === d) && h.expanded, p, "js-copyright-label"), y.addEventListener("click", () => {
                    function t() {
                        y.classList.remove(h.expandedByClick), y.removeEventListener("mouseleave", t)
                    }
                    y.classList.contains(h.expandedWithTransition) || y.classList.contains(h.expanded) || (y.classList.contains(h.expandedByClick) ? u || t() : (y.classList.add(h.expandedByClick), y.addEventListener("mouseleave", t)))
                });
                const v = document.createElement("span");
                v.className = h.logoWrap, v.innerHTML = e;
                const w = document.createElement("span");
                return w.className = h.svgTextWrap, w.innerHTML = t, y.append(v, w), [y, h]
            }! function(t) {
                var e, n;
                (e = t.Vertical || (t.Vertical = {}))[e.Bottom = 0] = "Bottom", e[e.Top = 1] = "Top", (n = t.Horizontal || (t.Horizontal = {}))[n.Start = 0] = "Start", n[n.End = 1] = "End"
            }(r || (r = {}))
        },
        583934(t, e, n) {
            "use strict";
            n.d(e, {
                handleTVLinksClick: () => i
            });
            var r = n(25085),
                o = n(255151),
                a = n(814937),
                l = n(552173);
            const s = "iglu:com.tradingview/widget_tv_link_click/jsonschema/1-0-0";

            function i() {
                document.addEventListener("click", t => {
                    const e = t.target.closest(":link");
                    e ? .hostname && (0, a.isInternalHost)(e.hostname, "tradingview.com") && async function(t, e) {
                        const n = function() {
                            const t = (0, l.getInitDataField)("hashSettings");
                            if (Object.keys(t).length > 0) return (0, o.filterUtmInfo)(t);
                            const e = new URLSearchParams(location.href);
                            return {
                                utm_campaign: e.get("utm_campaign") || void 0,
                                utm_source: e.get("utm_source") || void 0
                            }
                        }();
                        (await (0, r.getUnboundTracker)()) ? .trackSelfDesc(s, {
                            widget_type: u(n),
                            domain: c(n),
                            link: t,
                            target_type: e
                        })
                    }(e.href, e.dataset.targetType || null)
                })
            }

            function c(t) {
                const e = location.ancestorOrigins ? .[0] || document.referrer;
                return t.utm_source || function(t) {
                    try {
                        return new URL(t).host
                    } catch (t) {
                        return ""
                    }
                }(e)
            }

            function u(t) {
                if (t.utm_campaign) return t.utm_campaign;
                const e = location.pathname;
                return e.includes("embed-widget") ? e.split("/")[2] : e
            }
        },
        822866(t, e, n) {
            "use strict";
            n.d(e, {
                trackWidgetLoadMetaInfo: () => o
            });
            var r = n(25085);
            async function o(t) {
                Math.random() > .005 || (await (0, r.getUnboundTracker)()) ? .trackSelfDesc("iglu:com.tradingview/widget_load_meta_info/jsonschema/1-0-0", t)
            }
        },
        286061(t, e, n) {
            "use strict";
            n.d(e, {
                extractWidgetSettingsFromInitData: () => o
            });
            var r = n(552173);

            function o() {
                return { ...(0, r.getInitDataField)("widgetDefaults"),
                    ...(0, r.getInitDataField)("hashSettings"),
                    ...(0, r.getInitDataField)("querySettings")
                }
            }
        },
        102352(t, e, n) {
            "use strict";
            n.d(e, {
                guid: () => o,
                randomHash: () => a
            });
            const r = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

            function o() {
                return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, t => {
                    const e = 16 * Math.random() | 0;
                    return ("x" === t ? e : 3 & e | 8).toString(16)
                })
            }

            function a() {
                return function(t) {
                    let e = "";
                    for (let n = 0; n < t; ++n) {
                        const t = Math.floor(62 * Math.random());
                        e += r[t]
                    }
                    return e
                }(12)
            }
        },
        478243(t, e, n) {
            "use strict";
            n.d(e, {
                clone: () => o,
                isArray: () => l,
                isInteger: () => s,
                isNumber: () => r,
                isObject: () => a,
                notNull: () => i
            });
            new Set(["__proto__", "prototype", "constructor"]);

            function r(t) {
                return "number" == typeof t && isFinite(t)
            }

            function o(t) {
                if (!t || "object" != typeof t) return t;
                let e;
                e = Array.isArray(t) ? [] : {};
                for (const n in t)
                    if (t.hasOwnProperty(n)) {
                        const r = t[n];
                        e[n] = r && "object" == typeof r ? o(r) : r
                    }
                return e
            }

            function a(t) {
                return "object" == typeof t && null !== t
            }
            const l = Array.isArray || function(t) {
                return "[object Array]" === Object.prototype.toString.call(t)
            };

            function s(t) {
                return "number" == typeof t && t % 1 == 0
            }

            function i(t) {
                return null !== t
            }
            Number.isNaN = Number.isNaN || function(t) {
                return t != t
            }
        },
        961774(t, e, n) {
            "use strict";
            n.d(e, {
                getCircleLogoAnyHtml: () => x
            });
            var r = n(691266),
                o = n(743694);
            n(799895);

            function a(t) {
                const e = (0, o.getStyleClasses)(t.size, r.CircleLogoLifeCycle.Complete, t.className);
                return (0, o.isCircleLogoWithUrlProps)(t) ? `<img class="${e}" crossorigin src="${t.logoUrl}" alt="">` : `<span class="${e}">${t.placeholderLetter||""}</span>`
            }
            var l = n(914487),
                s = n.n(l),
                i = n(689755);
            const c = {
                pair: "pair-xwGsSXR0",
                xxceptionallysmalldonotusebrv1023: "xxceptionallysmalldonotusebrv1023-xwGsSXR0",
                xxxxsmall: "xxxxsmall-xwGsSXR0",
                xxxsmall: "xxxsmall-xwGsSXR0",
                xxsmall: "xxsmall-xwGsSXR0",
                xsmall: "xsmall-xwGsSXR0",
                small: "small-xwGsSXR0",
                medium: "medium-xwGsSXR0",
                large: "large-xwGsSXR0",
                xlarge: "xlarge-xwGsSXR0",
                xxlarge: "xxlarge-xwGsSXR0",
                xxxlarge: "xxxlarge-xwGsSXR0",
                logo: "logo-xwGsSXR0",
                skeleton: "skeleton-xwGsSXR0",
                empty: "empty-xwGsSXR0"
            };

            function u(t) {
                const {
                    primaryLogoUrl: e,
                    secondaryLogoUrl: n,
                    size: r,
                    className: o
                } = t;
                return `<span class="${function(t,e){return s()(c.pair,c[t],e)}(r,o)}">\n\t\t\t${d({logoUrl:n,size:r})}\n\t\t\t${d({logoUrl:e,size:r})}\n\t\t</span>`
            }

            function d(t) {
                const {
                    logoUrl: e,
                    size: n
                } = t, o = function(t, e = r.CircleLogoLifeCycle.Complete, n = !0) {
                    return s()(c.logo, c[t], c.skeleton, i.skeletonTheme.wrapper, !n && c.empty, e === r.CircleLogoLifeCycle.Loading && s()(i.skeletonTheme.animated))
                }(n, r.CircleLogoLifeCycle.Complete, Boolean(e));
                return void 0 === e ? `<span class="${o}"></span>` : `<img class="${o}" crossorigin src="${e}" alt="" />`
            }

            function x(t) {
                const {
                    logoUrls: e,
                    ...n
                } = t;
                return 1 === e.length ? a({
                    logoUrl: e[0],
                    ...n
                }) : 2 === e.length ? u({
                    primaryLogoUrl: e[0],
                    secondaryLogoUrl: e[1],
                    ...n
                }) : a({
                    logoUrl: void 0,
                    ...n
                })
            }
        },
        803718(t, e, n) {
            "use strict";
            n.r(e), (0, n(965735).setDocumentDirGetter)(() => window.document.dir)
        },
        835936(t, e, n) {
            "use strict";
            n.d(e, {
                setClasses: () => o
            });
            var r = n(756067);
            r.mobiletouch, r.touch;

            function o() {
                document.documentElement.classList.add(r.touch ? "feature-touch" : "feature-no-touch", r.mobiletouch ? "feature-mobiletouch" : "feature-no-mobiletouch")
            }
        },
        269366(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => s
            });
            var r = n(713148);
            const o = function(t) {
                return this.__data__.set(t, "__lodash_hash_undefined__"), this
            };
            const a = function(t) {
                return this.__data__.has(t)
            };

            function l(t) {
                var e = -1,
                    n = null == t ? 0 : t.length;
                for (this.__data__ = new r.default; ++e < n;) this.add(t[e])
            }
            l.prototype.add = l.prototype.push = o, l.prototype.has = a;
            const s = l
        },
        224416(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => s
            });
            var r = n(688965);
            const o = function(t) {
                return t != t
            };
            const a = function(t, e, n) {
                for (var r = n - 1, o = t.length; ++r < o;)
                    if (t[r] === e) return r;
                return -1
            };
            const l = function(t, e, n) {
                return e == e ? a(t, e, n) : (0, r.default)(t, o, n)
            };
            const s = function(t, e) {
                return !!(null == t ? 0 : t.length) && l(t, e, 0) > -1
            }
        },
        825039(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => r
            });
            const r = function(t, e, n) {
                for (var r = -1, o = null == t ? 0 : t.length; ++r < o;)
                    if (n(e, t[r])) return !0;
                return !1
            }
        },
        688965(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => r
            });
            const r = function(t, e, n, r) {
                for (var o = t.length, a = n + (r ? 1 : -1); r ? a-- : ++a < o;)
                    if (e(t[a], a, t)) return a;
                return -1
            }
        },
        712801(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => r
            });
            const r = function(t, e) {
                return t.has(e)
            }
        },
        972017(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => r
            });
            const r = function(t) {
                var e = -1,
                    n = Array(t.size);
                return t.forEach(function(t) {
                    n[++e] = t
                }), n
            }
        },
        862388(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => r
            });
            const r = function() {}
        },
        352837(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => x
            });
            var r = n(269366),
                o = n(224416),
                a = n(825039),
                l = n(712801),
                s = n(414123),
                i = n(862388),
                c = n(972017);
            const u = s.default && 1 / (0, c.default)(new s.default([, -0]))[1] == 1 / 0 ? function(t) {
                return new s.default(t)
            } : i.default;
            const d = function(t, e, n) {
                var s = -1,
                    i = o.default,
                    d = t.length,
                    x = !0,
                    f = [],
                    m = f;
                if (n) x = !1, i = a.default;
                else if (d >= 200) {
                    var g = e ? null : u(t);
                    if (g) return (0, c.default)(g);
                    x = !1, i = l.default, m = new r.default
                } else m = e ? [] : f;
                t: for (; ++s < d;) {
                    var p = t[s],
                        h = e ? e(p) : p;
                    if (p = n || 0 !== p ? p : 0, x && h == h) {
                        for (var y = m.length; y--;)
                            if (m[y] === h) continue t;
                        e && m.push(h), f.push(p)
                    } else i(m, h, n) || (m !== f && m.push(h), f.push(p))
                }
                return f
            };
            const x = function(t) {
                return t && t.length ? d(t) : []
            }
        }
    }
]);