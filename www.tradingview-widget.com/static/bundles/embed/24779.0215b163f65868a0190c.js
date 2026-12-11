(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [24779], {
        500225() {},
        905731(e, t, n) {
            n(835936).setClasses(), n(784887), n(803718), n(95226);
            var i = n(741734).whenDocumentReady,
                o = n(583934).handleTVLinksClick;
            i(() => {
                o()
            })
        },
        76475(e, t, n) {
            "use strict";
            n.d(t, {
                fetch: () => r
            });
            var i = n(48580);
            n(675041);
            const o = (0, i.getLogger)("Fetch");

            function r(e, t, n = {}) {
                {
                    const {
                        logOnErrorStatus: i = !0,
                        logBodyOnError: r = !1
                    } = n;
                    t = t || {},
                        function(e) {
                            return new URL(e, document.baseURI).origin === location.origin
                        }(e) && (t.headers ? t.headers instanceof Headers || (t.headers = new Headers(t.headers)) : t.headers = new Headers, window.locale && t.headers.set("X-Language", window.locale), t.headers.set("X-Requested-With", "XMLHttpRequest")), void 0 === t.credentials && (t.credentials = "same-origin");
                    const s = window.fetch(e, t);
                    return s.then(n => {
                        if (!n.ok && i) {
                            let i = "";
                            t.method && (i += `${t.method.toUpperCase()} `), i += e, i += `. Status ${n.status}`, n.statusText && (i += `. ${n.statusText}`), n.headers.via && (i += `. Via: ${n.headers.via}`), r && "string" == typeof t.body && (i += `. Body: ${t.body.slice(0,1024)}`), o.logError(i)
                        }
                        return n
                    }, n => {
                        if (n && "AbortError" === n.name) return;
                        let i = "";
                        t.method && (i += `${t.method.toUpperCase()} `), i += e, navigator.onLine ? i += `. ${String(n)}` : i += ". User is offline.", o.logError(i)
                    }), s
                }
            }
        },
        89627(e, t, n) {
            "use strict";
            n.d(t, {
                TVLocalStorage: () => r
            });
            const i = (0, n(48580).getLogger)("TVLocalStorage");
            var o = function() {
                try {
                    this.isAvailable = !0, this.localStorage = window.localStorage, this.localStorage.setItem("tvlocalstorage.available", "true")
                } catch (e) {
                    delete this.isAvailable, delete this.localStorage
                }
                this._updateLength();
                try {
                    this._report()
                } catch (e) {}
            };
            o.prototype._report = function() {
                    if (this.isAvailable) {
                        const e = 10,
                            t = [];
                        for (let e = 0; e < this.localStorage.length; e++) {
                            const n = this.key(e);
                            t.push({
                                key: n,
                                length: String(this.getItem(n)).length
                            })
                        }
                        t.sort((e, t) => t.length - e.length);
                        const n = t.slice(0, e);
                        t.sort((e, t) => t.key.length - e.key.length);
                        const o = t.slice(0, e);
                        i.logNormal(`Total amount of keys in Local Storage: ${this.length}`), i.logNormal(`Top ${e} keys with longest values: ${JSON.stringify(n)}`), i.logNormal(`Top ${e} longest key names: ${JSON.stringify(o)}`);
                        try {
                            navigator.storage.estimate().then(e => {
                                i.logNormal(`Storage estimate: ${JSON.stringify(e)}`)
                            })
                        } catch (e) {}
                    }
                }, o.prototype.length = 0, o.prototype.isAvailable = !1, o.prototype.localStorage = {
                    "tvlocalstorage.available": "false"
                }, o.prototype._updateLength = function() {
                    if (this.isAvailable) this.length = this.localStorage.length;
                    else {
                        var e, t = 0;
                        for (e in this.localStorage) this.localStorage.hasOwnProperty(e) && t++;
                        this.length = t
                    }
                }, o.prototype.key = function(e) {
                    return this.isAvailable ? this.localStorage.key(e) : Object.keys(this.localStorage)[e]
                }, o.prototype.getItem = function(e) {
                    return this.isAvailable ? this.localStorage.getItem(e) : void 0 === this.localStorage[e] ? null : this.localStorage[e]
                }, o.prototype.setItem = function(e, t) {
                    this.isAvailable ? this.localStorage.setItem(e, t) : this.localStorage[e] = t, this._updateLength()
                }, o.prototype.removeItem = function(e) {
                    this.isAvailable ? this.localStorage.removeItem(e) : delete this.localStorage[e], this._updateLength()
                },
                o.prototype.clear = function() {
                    this.isAvailable ? this.localStorage.clear() : this.localStorage = {}, this._updateLength()
                };
            const r = new o;
            window.TVLocalStorage = r
        },
        93738(e, t, n) {
            "use strict";
            n.d(t, {
                t: () => i
            });
            const i = n.i18next
        },
        95226(e, t, n) {
            "use strict";
            n.r(t), (0, n(592055).disableGlassOnPage)()
        },
        339523(e, t, n) {
            "use strict";

            function i(e, t) {
                const n = t || window.locale || "en";
                let i = e[n] ? e[n] : e.en;
                return i = "tradingview.com" === i ? "www.tradingview.com" : i, i ? document.location.protocol + "//" + i : ""
            }
            n.d(t, {
                determineBaseUrl: () => i
            })
        },
        227868(e, t, n) {
            "use strict";
            n.d(t, {
                getEnvValue: () => o
            });
            const i = globalThis;

            function o(e) {
                return i[e]
            }
        },
        153855(e, t, n) {
            "use strict";
            n.d(t, {
                isFeatureEnabled: () => u
            });
            var i = n(722938),
                o = n(525634),
                r = n(694177),
                s = n(89627);
            const a = new i.Delegate,
                l = "forcefeaturetoggle.";
            const c = new class {
                enableFeature(e) {
                    s.TVLocalStorage.setItem(l + e, "true"), a.fire(e)
                }
                disableFeature(e) {
                    s.TVLocalStorage.setItem(l + e, "false"), a.fire(e)
                }
                resetFeature(e) {
                    s.TVLocalStorage.removeItem(l + e), a.fire(e)
                }
                onFeaturesStateChanged() {
                    return a
                }
            };

            function d(e, t) {
                return (!e[t] || -1 !== e[t]) && (!!("true" === s.TVLocalStorage.getItem(l + t) || window.is_authenticated && "true" === window.user ? .settings ? .[l + t]) || !("false" === s.TVLocalStorage.getItem(l + t) || window.is_authenticated && "false" === window.user ? .settings ? .[l + t]) && (!!e[t] && (1 === e[t] || (0, r.shouldAffectUser)(t, e[t]))))
            }
            window.TradingView = window.TradingView || {}, window.TradingView.FeatureToggle = c;
            const u = (g = window.featureToggleState || {}, (0, o.onWidget)() || Promise.all([n.e(7477), n.e(51676), n.e(13993)]).then(n.bind(n, 851676)).then(e => {
                e.pushStreamMultiplexer.on("featuretoggle", e => {
                    const t = d(g, e.name);
                    g[e.name] = e.state, t !== d(g, e.name) && a.fire(e.name)
                })
            }), d.bind(null, g));
            var g;
            window.TradingView.isFeatureEnabled = u
        },
        350618(e, t, n) {
            "use strict";
            n.d(t, {
                SymbolSubpath: () => i
            });
            var i = function(e) {
                return e.Empty = "", e.TechnicalsPath = "technicals/", e.FinancialsOverviewPath = "financials-overview/", e.TimelinePath = "history-timeline/", e.NewsPath = "news/", e.DocumentsPath = "documents/", e.OptionsPath = "options/", e.ProfilePath = "profile/", e.HoldingsPath = "holdings/", e
            }({})
        },
        552173(e, t, n) {
            "use strict";
            n.d(t, {
                getInitDataField: () => s
            });
            var i = n(826408);
            const o = (0, n(48580).getLogger)("Common.InitData"),
                r = window.initData || {};

            function s(e) {
                return r[e]
            }! function() {
                const e = document.querySelectorAll('script[type="application/prs.init-data+json"]');
                for (let t = 0; t < e.length; t++) {
                    const n = e[t];
                    try {
                        const e = JSON.parse((0, i.ensureNotNull)(n.textContent));
                        Object.assign(r, e)
                    } catch (e) {
                        o.logWarn(`Failed to parse initData element. ${e}`)
                    } finally {
                        (0, i.ensureNotNull)(n.parentNode).removeChild(n)
                    }
                }
            }()
        },
        525634(e, t, n) {
            "use strict";
            n.d(t, {
                onWidget: () => o
            });
            const i = new Map;

            function o() {
                const e = window.location.pathname,
                    t = window.location.host,
                    n = `${t}${e}`;
                return i.has(n) || i.set(n, function(e, t) {
                    const n = ["^widget-docs"];
                    for (const e of n)
                        if (new RegExp(e).test(t)) return !0;
                    const i = ["^widgetembed/?$", "^cmewidgetembed/?$", "^([0-9a-zA-Z-]+)/widgetembed/?$", "^([0-9a-zA-Z-]+)/widgetstatic/?$", "^([0-9a-zA-Z-]+)?/?mediumwidgetembed/?$", "^telegram/chart/?$", "^embed/([0-9a-zA-Z]{8})/?$", "^widgetpopup/?$", "^extension/?$", "^idea-popup/?$", "^hotlistswidgetembed/?$", "^([0-9a-zA-Z-]+)/hotlistswidgetembed/?$", "^marketoverviewwidgetembed/?$", "^([0-9a-zA-Z-]+)/marketoverviewwidgetembed/?$", "^eventswidgetembed/?$", "^tickerswidgetembed/?$", "^forexcrossrateswidgetembed/?$", "^forexheatmapwidgetembed/?$", "^marketquoteswidgetembed/?$", "^screenerwidget/?$", "^cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/marketquoteswidgetembed/?$", "^technical-analysis-widget-embed/$", "^singlequotewidgetembed/?$", "^([0-9a-zA-Z-]+)/singlequotewidgetembed/?$", "^embed-widget/([0-9a-zA-Z-]+)/(([0-9a-zA-Z-]+)/)?$", "^widget-docs/([0-9a-zA-Z-]+)/([0-9a-zA-Z-/]+)?$"],
                        o = e.replace(/^\//, "");
                    let r;
                    for (let e = i.length - 1; e >= 0; e--)
                        if (r = new RegExp(i[e]), r.test(o)) return !0;
                    return !1
                }(e, t)), i.get(n) ? ? !1
            }
        },
        694177(e, t, n) {
            "use strict";
            n.d(t, {
                shouldAffectUser: () => l
            });
            var i = n(100595),
                o = n.n(i),
                r = n(89627);
            const s = "featuretoggle_seed";

            function a(e) {
                try {
                    const t = o()(e + function() {
                            if (window.user && window.user.id) return window.user.id;
                            const e = r.TVLocalStorage.getItem(s);
                            if (null !== e) return e;
                            const t = Math.floor(1e6 * Math.random());
                            return r.TVLocalStorage.setItem(s, `${t}`), t
                        }()),
                        n = new DataView(t);
                    return n.getUint32(0, !0) / 4294967296
                } catch (e) {
                    return .5
                }
            }

            function l(e, t) {
                return a(e) <= t
            }
        },
        814937(e, t, n) {
            "use strict";

            function i(e) {
                const t = new URL(e, document.baseURI);
                return r(t) && o(t)
            }
            n.d(t, {
                isInternalHost: () => s,
                isSafeUrl: () => i
            });
            const o = e => !e.username,
                r = e => "http:" === e.protocol || "https:" === e.protocol;

            function s(e, t = window.location.hostname) {
                const n = "." === t.slice(-1) ? 3 : 2,
                    i = t.toLowerCase().split(".").slice(-n),
                    o = e.toLowerCase().split(".").slice(-i.length);
                return i.join(".") === o.join(".")
            }
        },
        879081(e, t, n) {
            "use strict";
            n.d(t, {
                createCopyrightLabel: () => a
            });
            var i = n(914487),
                o = n.n(i),
                r = n(843499),
                s = n(741088);

            function a({
                sheriffOptions: e,
                ...t
            }) {
                const [n, i] = (0, r.copyrightLabel)(t), a = e && e.includes(s.KnownAction.Expand), l = e && e.includes(s.KnownAction.LargeTradeLogo);
                return n.className = o()(n.className, (a || l) && i.expandedWithTransition), n
            }
        },
        394640(e, t, n) {
            "use strict";

            function i(e, t) {
                return e && e.utm_campaign && (e.utm_campaign += `-${t}`), e
            }
            async function o(e, t, i, o) {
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
                    return e(t, i)
                }
                if ("new" === o) {
                    const {
                        getTradingViewCopyrightData: e
                    } = await Promise.all([n.e(76422), n.e(76040)]).then(n.bind(n, 438996));
                    return e(t, i)
                }
                if ("with_border" === o) {
                    const {
                        getTradingViewCopyrightData: e
                    } = await Promise.all([n.e(94679), n.e(16813)]).then(n.bind(n, 235166));
                    return e(t, i)
                }
                if ("large_trade" === o) {
                    const {
                        getTradingViewCopyrightData: e
                    } = await Promise.all([n.e(96904), n.e(79041)]).then(n.bind(n, 291500));
                    return e(t, i)
                } {
                    const {
                        getTradingViewCopyrightData: e
                    } = await Promise.all([n.e(89166), n.e(97509)]).then(n.bind(n, 949862));
                    return e(t, i)
                }
            }
            n.d(t, {
                addUtmCampaignSource: () => i,
                getCustomerCopyrightData: () => o
            })
        },
        741088(e, t, n) {
            "use strict";
            n.d(t, {
                KnownAction: () => i
            });
            var i = function(e) {
                return e.Expand = "expand-logo", e.LargeTradeLogo = "large-trade-logo", e
            }({})
        },
        255151(e, t, n) {
            "use strict";
            n.d(t, {
                filterUtmInfo: () => r
            });
            var i = n(452938);
            const o = ["utm_source", "utm_medium", "utm_campaign"];

            function r(e) {
                const t = {};
                return o.forEach(n => {
                    const o = e[n];
                    "string" == typeof o && "" !== o && (t[n] = (0, i.htmlEscape)(o))
                }), t
            }
        },
        640951(e, t, n) {
            "use strict";
            n.d(t, {
                createEmbedWidgetWrapper: () => d
            });
            var i = n(826408),
                o = n(976176),
                r = n(879081),
                s = n(394640),
                a = n(200919),
                l = n(741088);
            async function c(e, t, n, c, d = {}) {
                const u = await (0, o.getWidgetSheriffActions)(),
                    g = u.includes(l.KnownAction.LargeTradeLogo),
                    h = function(e) {
                        return [a.WidgetId.CryptoCoinsHeatmap, a.WidgetId.ForexCrossRates, a.WidgetId.MarketOverview, a.WidgetId.SymbolOverview, a.WidgetId.MarketQuotes, a.WidgetId.StockHeatmap, a.WidgetId.Screener, a.WidgetId.ForexHeatMap, a.WidgetId.CryptoMktScreener, a.WidgetId.EconomicCalendar, a.WidgetId.Hotlists].includes(e)
                    }(t),
                    m = g && h ? "large_trade" : void 0,
                    p = await (0, s.getCustomerCopyrightData)(d.customer, d.locale, (0, s.addUtmCampaignSource)({ ...c
                    }, "logo"), m),
                    f = m ? ? d.copyrightOptions ? .mode ? ? "small_old";
                (0, i.ensureNotNull)(e).appendChild((0, r.createCopyrightLabel)({
                    sheriffOptions: u,
                    snapToEdge: n,
                    ...d.copyrightOptions,
                    ...p,
                    mode: f
                }))
            }

            function d(e, t, n, o = {}) {
                if (null === e.parentElement) return console.warn("Can not wrap 'elWidgetContainer' because it has no parentElement"), e;
                let r = null,
                    s = document.querySelector(".js-embed-widget-body");
                const a = null !== s;
                if (a) {
                    s = (0, i.ensureNotNull)(s), r = (0, i.ensureNotNull)(s.parentElement);
                    let e = document.querySelector(".js-embed-widget-head");
                    null === e && (e = document.createElement("div"), e.classList.add("tv-embed-widget-wrapper__header"), e.classList.add("js-embed-widget-head"), r.insertBefore(e, s))
                } else r = document.createElement("div"), r.classList.add("tv-embed-widget-wrapper"), r.innerHTML = '<div class="tv-embed-widget-wrapper__header js-embed-widget-head"></div><div class="tv-embed-widget-wrapper__body js-embed-widget-body"></div>', s = r.querySelector(".js-embed-widget-body");
                if (o.overflowAuto && s.classList.add("tv-embed-widget-wrapper__body--overflow_auto"), o.showBorderOnTransparent && s.classList.add("tv-embed-widget-wrapper__body--border-on-transparent"), !o.isWhiteLabel) {
                    c(s, t, !document.documentElement.classList.contains("is-transparent") || Boolean(o.showBorderOnTransparent), n, o)
                }
                return a || (e.parentElement.insertBefore(r, e), s.appendChild(e)), e
            }
        },
        584590(e, t, n) {
            "use strict";
            n.d(t, {
                createEmbedWidgetWrapper: () => i.createEmbedWidgetWrapper
            });
            n(500225);
            var i = n(640951)
        },
        722938(e, t, n) {
            "use strict";
            n.d(t, {
                Delegate: () => m
            });
            var i = n(48580),
                o = n(70968);
            const r = (0, i.getLogger)("Common.Delegate");
            let s = 0;

            function a(e) {
                return !e.skip
            }

            function l(e) {
                return !e.skip && !e.singleShot
            }

            function c(e) {
                return !e.singleShot
            }

            function d() {}

            function u(e) {
                e.skip = !0, e.object = null, e.member = d
            }

            function g(e) {
                const t = e.prev,
                    n = e.next;
                null !== t && (t.next = n, e.prev = null), null !== n && (n.prev = t)
            }

            function h(e, t) {
                u(t), g(t), e.dead++, t.singleShot && e.singleShots--
            }
            class m {
                subscribe(e, t, n) {
                    const i = {
                            object: e,
                            member: t,
                            singleShot: !!n,
                            skip: !1,
                            seq: s++,
                            prev: null,
                            next: null
                        },
                        r = this._arrayStore;
                    if (null !== r) return r.listeners.push(i), n && r.singleShots++, void w(r.byObject, i);
                    i.prev = this._tail, null === this._tail ? this._head = i : this._tail.next = i, this._tail = i, this._count++, n && this._singleShots++, this._count > o.LIST_MAX_SIZE && this._toArrayStore()
                }
                unsubscribe(e, t) {
                    const n = this._arrayStore;
                    if (null !== n) {
                        const i = n.byObject.get(e);
                        if (void 0 === i) return;
                        for (let o = 0; o < i.length; ++o) {
                            const r = i[o];
                            if (r.member === t) return 1 === i.length ? n.byObject.delete(e) : i.splice(o, 1), h(n, r), void this._afterRemove(n)
                        }
                        return
                    }
                    for (let n = this._head; null !== n; n = n.next)
                        if (n.object === e && n.member === t) return u(n), void this._unlink(n)
                }
                unsubscribeAll(e) {
                    const t = this._arrayStore;
                    if (null !== t) {
                        const n = t.byObject.get(e);
                        if (void 0 === n) return;
                        t.byObject.delete(e);
                        for (let e = 0; e < n.length; ++e) h(t, n[e]);
                        return void this._afterRemove(t)
                    }
                    for (let t = this._head; null !== t;) {
                        const n = t.next;
                        t.object === e && (u(t), this._unlink(t)), t = n
                    }
                }
                destroy() {
                    this._resetList(), this._arrayStore = null
                }
                _listenersCount() {
                    const e = this._arrayStore;
                    return null === e ? this._count : e.listeners.length - e.dead
                }
                _unlink(e) {
                    null === e.prev ? this._head = e.next : e.prev.next = e.next, null === e.next ? this._tail = e.prev : e.next.prev = e.prev, this._count--, e.singleShot && this._singleShots--
                }
                _toArrayStore() {
                    const e = [];
                    for (let t = this._head; null !== t; t = t.next) e.push(t);
                    this._arrayStore = function(e) {
                        const t = {
                            listeners: e,
                            dead: 0,
                            singleShots: 0,
                            byObject: new Map
                        };
                        for (let n = 0; n < e.length; ++n) w(t.byObject, e[n]), e[n].singleShot && t.singleShots++;
                        return t
                    }(e), this._resetList()
                }
                _afterRemove(e) {
                    if (e.dead > e.listeners.length - e.dead) {
                        const t = e.listeners.filter(a);
                        if (t.length < o.LIST_MAX_SIZE >> 2) return void this._toList(t);
                        e.listeners = t, e.dead = 0
                    }
                }
                _toList(e) {
                    this._arrayStore = null, this._resetList();
                    for (let t = 0; t < e.length; ++t) {
                        const n = e[t];
                        n.prev = this._tail, n.next = null, null === this._tail ? this._head = n : this._tail.next = n, this._tail = n, this._count++, n.singleShot && this._singleShots++
                    }
                }
                _resetList() {
                    this._head = null, this._tail = null, this._count = 0, this._singleShots = 0
                }
                _fireImpl(...e) {
                    const t = this._arrayStore;
                    if (null !== t) {
                        const n = t.listeners;
                        return t.singleShots > 0 ? (function(e) {
                                const t = e.listeners;
                                if (1 === e.singleShots)
                                    for (let n = 0; n < t.length; ++n) {
                                        const i = t[n];
                                        if (i.singleShot && !i.skip) {
                                            b(e.byObject, i), g(i);
                                            break
                                        }
                                    } else {
                                        const n = new Set;
                                        for (let e = 0; e < t.length; ++e) {
                                            const i = t[e];
                                            i.singleShot && !i.skip && (n.add(i.object), g(i))
                                        }
                                        for (const t of n) {
                                            const n = e.byObject.get(t);
                                            if (void 0 !== n) {
                                                const i = n.filter(c);
                                                0 === i.length ? e.byObject.delete(t) : e.byObject.set(t, i)
                                            }
                                        }
                                    }
                                e.listeners = t.filter(l), e.dead = 0, e.singleShots = 0
                            }(t), t.listeners.length < o.LIST_MAX_SIZE >> 2 && this._toList(t.listeners), p(n, n.length, e), void
                            function(e) {
                                for (let t = 0; t < e.length; ++t) e[t].singleShot && u(e[t])
                            }(n)) : void p(n, n.length, e)
                    }
                    const n = this._tail;
                    if (null !== n) {
                        if (this._singleShots > 0) {
                            const t = [];
                            for (let e = this._head; null !== e;) {
                                const n = e.next;
                                t.push(e), e.singleShot && this._unlink(e), e = n
                            }
                            return void p(t, t.length, e)
                        }! function(e, t, n) {
                            for (let i = e; null !== i && i.seq <= t; i = i.next) i.skip || f(i, n)
                        }(this._head, n.seq, e)
                    }
                }
                constructor() {
                    this.fire = this._fireImpl.bind(this), this._head = null, this._tail = null, this._count = 0, this._singleShots = 0, this._arrayStore = null
                }
            }

            function p(e, t, n) {
                for (let i = 0; i < t; ++i) {
                    const t = e[i];
                    t.skip || f(t, n)
                }
            }

            function f(e, t) {
                try {
                    e.member.apply(e.object || null, t)
                } catch (e) {
                    r.logError(`${e&&(e.stack||e.message)}`)
                }
            }

            function w(e, t) {
                const n = e.get(t.object);
                void 0 === n ? e.set(t.object, [t]) : n.push(t)
            }

            function b(e, t) {
                const n = e.get(t.object);
                if (void 0 === n) return;
                const i = n.indexOf(t); - 1 !== i && (1 === n.length ? e.delete(t.object) : n.splice(i, 1))
            }
        },
        170119(e, t, n) {
            "use strict";
            n.d(t, {
                withUtmParametersReplaced: () => r
            });
            const i = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

            function o(e) {
                const t = Math.min(e.length, e.indexOf("#") >>> 0),
                    n = Math.min(t, e.indexOf("?") >>> 0);
                return [e.slice(0, n), e.slice(n, t), e.slice(t)]
            }

            function r(e, t) {
                const n = o(String(e ? ? "")),
                    r = new URLSearchParams(n[1]);
                for (const e of i) t ? .[e] ? r.set(e, t[e]) : r.delete(e);
                const s = r.toString();
                return n[1] = s && "?" + s, n.join("")
            }
        },
        368392(e, t, n) {
            "use strict";
            n.d(t, {
                formatNumber: () => s,
                parseNumber: () => l
            });
            var i = n(712745),
                o = n(663046),
                r = n(965735);

            function s(e, t, n, o, r) {
                if (!Number.isFinite(e)) return `${e}`;
                const s = -1 === Math.sign(e) ? "-" : "";
                e = Math.abs(e);
                let a = void 0 === n ? e.toString() : e.toFixed(n);
                if (a.includes("e")) {
                    if (!o) return `${s}${a.replace(".",t.decimalSign)}`; {
                        const n = new i.Big(e);
                        if (a = n.lt(1) ? n.toFixed() : n.toString(), a.includes("e")) return `${s}${a.replace(".",t.decimalSign)}`
                    }
                }
                const l = a.split("."),
                    c = l[0];
                let d = l[1];
                const u = function(e, t) {
                    let n = e.length;
                    const i = [];
                    for (; n > 0;) i.unshift(e.slice(Math.max(n - 3, 0), n)), n -= 3;
                    return i.join(t)
                }(c, t.groupingSeparator);
                return void 0 !== n && (d = 0 === n ? void 0 : e.toFixed(n).slice(-n)), void 0 !== r && void 0 !== d && (d = function(e, t) {
                    let n = e.length - 1;
                    for (let i = n; i >= t && "0" === e[i]; i -= 1) n -= 1;
                    return e.slice(0, n + 1)
                }(d, r)), d ? `${s}${u}${t.decimalSign}${d}` : `${s}${u}`
            }
            const a = (0, o.default)(e => {
                const t = e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
                return new RegExp(t, "gm")
            });

            function l(e, t) {
                if (/^(NaN|[+|-]?Infinity)$/.test(e)) return parseFloat(e);
                e = (0, r.stripLTRMarks)(e);
                const n = a(t.groupingSeparator);
                return n && (e = e.replace(n, "")), e = e.replace(t.decimalSign, "."), /^(\+|-)?\d+(\.\d+|\.)?(e(\+|-)?\d+)?$/.test(e) ? parseFloat(e) : NaN
            }
        },
        282653(e, t, n) {
            "use strict";
            n.d(t, {
                getNumberFormat: () => u
            });
            let i = null;
            var o = n(653990);

            function r(e, t) {
                return {
                    groupingSeparator: e,
                    decimalSign: t
                }
            }
            const s = r(",", "."),
                a = r(".", ","),
                l = r(" ", ","),
                c = r("", "."),
                d = new Map([
                    ["en", s],
                    ["th", s],
                    ["ja", s],
                    ["ko", s],
                    ["zh", s],
                    ["zh_TW", s],
                    ["ar", s],
                    ["he_IL", s],
                    ["ms_MY", s],
                    ["vi", s],
                    ["de", a],
                    ["es", a],
                    ["it", a],
                    ["tr", a],
                    ["pt", a],
                    ["id_ID", a],
                    ["fr", l],
                    ["pl", l],
                    ["ru", l]
                ]);

            function u(e) {
                return e ? c : (t = d.get((0, o.getLanguage)()) || c, i ? i(t) : t);
                var t
            }
        },
        937604(e, t, n) {
            "use strict";
            n.d(t, {
                SEPARATOR_PREFIX: () => i
            });
            const i = "###"
        },
        631548(e, t, n) {
            "use strict";

            function i(e, t, n = {}) {
                return Object.assign({}, e, function(e, t, n = {}) {
                    const i = Object.assign({}, t);
                    for (const o of Object.keys(t)) {
                        const r = n[o] || o;
                        r in e && (i[o] = [e[r], t[o]].join(" "))
                    }
                    return i
                }(e, t, n))
            }
            n.d(t, {
                mergeThemes: () => i
            })
        },
        608996(e, t, n) {
            "use strict";
            n.d(t, {
                hasCryptoTypespec: () => i
            });

            function i(e) {
                return void 0 !== e && e.includes("crypto")
            }
        },
        784887(e, t, n) {
            "use strict";
            n.r(t);
            var i = n(653990),
                o = n(420279);
            (0, i.registerLanguageGetter)(() => window.language || ""), (0, i.registerLanguageCodeMapper)(o.getIsoLanguageCodeFromLanguage)
        }
    }
]);