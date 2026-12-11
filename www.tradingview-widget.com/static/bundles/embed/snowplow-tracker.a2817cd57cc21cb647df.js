"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [66399], {
        89627(e, t, n) {
            n.d(t, {
                TVLocalStorage: () => s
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
            }, o.prototype.clear = function() {
                this.isAvailable ? this.localStorage.clear() : this.localStorage = {}, this._updateLength()
            };
            const s = new o;
            window.TVLocalStorage = s
        },
        759898(e, t, n) {
            n.d(t, {
                CookieSettings: () => i,
                cookieSettingsChangeEvent: () => c,
                cookieSettingsReady: () => u,
                getCookieSetting: () => T
            });
            var i = function(e) {
                    return e.Analytics = "analytics", e.Advertising = "advertising", e
                }({}),
                o = n(508956),
                s = n(227406),
                r = n(89627),
                a = n(858497),
                l = n(166090);
            const c = "cookie_settings_changed",
                u = (0, s.createDeferredPromise)(),
                g = window.location.hostname.split("."),
                h = (0, a.isLocal)() ? "" : "." + g.slice(1, g.length).join("."),
                d = "cookieBanner",
                f = (0, a.isProd)() ? "cookiePrivacyPreferenceBannerProduction" : "cookiePrivacyPreferenceBannerLocal",
                p = "accepted",
                m = "notApplicable",
                b = "reject",
                w = "cookiesSettings",
                S = "localCookiesSettings",
                v = "cookiePrivacyPreferenceBanner",
                _ = {
                    [i.Analytics]: !1,
                    [i.Advertising]: !1
                };

            function y() {
                return r.TVLocalStorage.removeItem(d)
            }! function() {
                const e = l.get((0, a.isProd)() ? w : S),
                    t = r.TVLocalStorage.getItem(v),
                    n = r.TVLocalStorage.getItem(w);
                if (e) {
                    t && n && (L(), r.TVLocalStorage.removeItem(w)), k(d) && y();
                    try {
                        const t = JSON.parse(e);
                        _[i.Analytics] = t ? .[i.Analytics] || !1, _[i.Advertising] = t ? .[i.Advertising] || !1
                    } catch {}
                } else if (k(d) && (I(i.Analytics, !0), I(i.Advertising, !0), A(p), y()), t && n) {
                    const e = JSON.parse(n);
                    A(t), I(i.Analytics, e ? .[i.Analytics]), I(i.Advertising, e ? .[i.Advertising]), L(), r.TVLocalStorage.removeItem(w)
                }
            }();
            (0, a.isProd)();

            function k(e) {
                return [p, m, b].includes(r.TVLocalStorage.getItem(e) ? ? "")
            }

            function A(e) {
                l.set(f, e, 3653, "/", h)
            }

            function I(e, t) {
                _[e] = t, l.set((0, a.isProd)() ? w : S, JSON.stringify(_), 3653, "/", h), o.emit(c, e, t)
            }

            function T(e) {
                return _[e]
            }

            function L() {
                return r.TVLocalStorage.removeItem(v)
            }
        },
        349919(e, t, n) {
            function i() {
                return /TVDesktop/i.test(navigator.userAgent)
            }

            function o() {
                const e = navigator.userAgent.match(/TVDesktop\/([^\s]+)/);
                return e && e[1]
            }

            function s() {
                return window.TVD
            }
            n.d(t, {
                desktopAppVersion: () => o,
                getTVD: () => s,
                isDesktopApp: () => i
            })
        },
        858497(e, t, n) {
            n.d(t, {
                environment: () => o,
                isDebug: () => a,
                isLocal: () => s,
                isProd: () => r
            });
            const i = new Set(["battle", "staging", "test", "local"]);

            function o() {
                const e = globalThis.environment;
                return function(e) {
                    i.has(e) || console.warn("Invalid environment " + e)
                }(e), e
            }

            function s() {
                return "local" === o()
            }

            function r() {
                return "battle" === o()
            }

            function a() {
                return !r()
            }
        },
        153855(e, t, n) {
            n.d(t, {
                isFeatureEnabled: () => h,
                onFeaturesStateChanged: () => l
            });
            var i = n(722938),
                o = n(525634),
                s = n(694177),
                r = n(89627);
            const a = new i.Delegate,
                l = () => a,
                c = "forcefeaturetoggle.";
            const u = new class {
                enableFeature(e) {
                    r.TVLocalStorage.setItem(c + e, "true"), a.fire(e)
                }
                disableFeature(e) {
                    r.TVLocalStorage.setItem(c + e, "false"), a.fire(e)
                }
                resetFeature(e) {
                    r.TVLocalStorage.removeItem(c + e), a.fire(e)
                }
                onFeaturesStateChanged() {
                    return a
                }
            };

            function g(e, t) {
                return (!e[t] || -1 !== e[t]) && (!!("true" === r.TVLocalStorage.getItem(c + t) || window.is_authenticated && "true" === window.user ? .settings ? .[c + t]) || !("false" === r.TVLocalStorage.getItem(c + t) || window.is_authenticated && "false" === window.user ? .settings ? .[c + t]) && (!!e[t] && (1 === e[t] || (0, s.shouldAffectUser)(t, e[t]))))
            }
            window.TradingView = window.TradingView || {}, window.TradingView.FeatureToggle = u;
            const h = (d = window.featureToggleState || {}, (0, o.onWidget)() || Promise.all([n.e(7477), n.e(51676), n.e(13993)]).then(n.bind(n, 851676)).then(e => {
                e.pushStreamMultiplexer.on("featuretoggle", e => {
                    const t = g(d, e.name);
                    d[e.name] = e.state, t !== g(d, e.name) && a.fire(e.name)
                })
            }), g.bind(null, d));
            var d;
            window.TradingView.isFeatureEnabled = h
        },
        508956(e, t, n) {
            n.d(t, {
                emit: () => u,
                emitOnce: () => g,
                on: () => l,
                subscribe: () => c,
                unsubscribe: () => a
            });
            var i = n(722938);
            const o = {},
                s = [],
                r = {};

            function a(e, t, n) {
                o[e].unsubscribe(n, t)
            }

            function l(e, t, n) {
                c(e, t, n)
            }

            function c(e, t, n, s) {
                o.hasOwnProperty(e) || (o[e] = new i.Delegate), r[e] ? t.call(n) : o[e].subscribe(n, t, s)
            }

            function u(e, ...t) {
                const n = [e].concat(t);
                s.forEach(e => {
                    e.apply(null, n)
                }), o.hasOwnProperty(e) && o[e].fire.apply(o[e], t)
            }

            function g(e) {
                r[e] && console.warn(`Something went wrong: emitOnce called multiple times with same event (${e})`), r[e] = !0, u.apply(null, arguments)
            }
        },
        897222(e, t, n) {
            n.d(t, {
                isMobile: () => a,
                isOnMobileAppPage: () => s,
                isPlatformMobile: () => l,
                urlWithMobileAppParams: () => r
            });
            var i = n(166090);
            if (/^(79795|94389)$/.test(n.j)) var o = n(756067);

            function s(e, t = !1) {
                const {
                    searchParams: n
                } = new URL(String(location));
                let o = "true" === n.get("mobileapp_new"),
                    s = "true" === n.get("mobileapp");
                if (!t) {
                    const e = i.get("tv_app") || "";
                    o || = ["android", "android_nps"].includes(e), s || = "ios" === e
                }
                return !("new" !== e && "any" !== e || !o) || !("new" === e || !s)
            }

            function r(e, t = !1) {
                if (s("new", t)) {
                    const t = new URL(e, location.href);
                    t.searchParams.set("mobileapp_new", "true"), e = t.toString()
                }
                if (s("old", t)) {
                    const t = new URL(e, location.href);
                    t.searchParams.set("mobileapp", "true"), e = t.toString()
                }
                return e
            }

            function a() {
                const e = window.matchMedia("(min-width: 602px) and (min-height: 445px)").matches;
                return o.isAnyMobile && !e
            }

            function l() {
                return !s("any") && a()
            }
        },
        525634(e, t, n) {
            n.d(t, {
                checkPageType: () => s,
                onGoPro: () => r,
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
                    let s;
                    for (let e = i.length - 1; e >= 0; e--)
                        if (s = new RegExp(i[e]), s.test(o)) return !0;
                    return !1
                }(e, t)), i.get(n) ? ? !1
            }

            function s(e) {
                return new URLSearchParams(window.location.search).get("page_type") === e
            }

            function r() {
                return "/pricing/" === window.location.pathname
            }
        },
        913608(e, t, n) {
            n.d(t, {
                getAnonymousTrackerInstance: () => A,
                getTrackerInstance: () => y,
                getUnboundTrackerInstance: () => k
            });
            var i = n(76295),
                o = n(252895);
            let s = !1;
            class r {
                trackPageView() {
                    (0, o.trackPageView)(void 0, [this._collectorId])
                }
                setUserId(e) {
                    const t = !e || (0, i.isSymphonyEmbed)() ? null : `${e}`;
                    (0, o.setUserId)(t, [this._collectorId])
                }
                trackSelfDesc(e, t, n = []) {
                    s || (0, o.trackSelfDescribingEvent)({
                        event: {
                            schema: e,
                            data: t
                        },
                        context: n.length > 0 ? n : void 0
                    }, [this._collectorId])
                }
                trackPageActivityTime(e) {
                    const {
                        disableTracking: t,
                        flushTrackingResult: n
                    } = this._startActivityWatcher(e), i = () => {
                        this.trackSelfDesc("iglu:com.tradingview/page_unload/jsonschema/1-0-0", {
                            active_seconds: n()
                        })
                    }, o = () => {
                        "hidden" === document.visibilityState && i()
                    };
                    document.addEventListener("visibilitychange", o);
                    return () => {
                        i(), t(), document.removeEventListener("visibilitychange", o)
                    }
                }
                _setDiscardBrace(e) {
                    (0, o.discardBrace)(e, [this._collectorId])
                }
                _startActivityWatcher(e) {
                    let t = 0;
                    return (0, o.enableActivityTrackingCallback)({
                        minimumVisitLength: e.minimumVisitLength,
                        heartbeatDelay: e.heartbeatDelay,
                        callback: () => {
                            t++
                        }
                    }, [this._collectorId]), {
                        disableTracking: o.disableActivityTracking,
                        flushTrackingResult: () => {
                            const n = t * e.heartbeatDelay;
                            return t = 0, n
                        }
                    }
                }
                constructor(e) {
                    (0, o.newTracker)(e.collectorId, e.url, e.params), this._collectorId = e.collectorId, this._setDiscardBrace(!0)
                }
            }
            var a = n(508956),
                l = n(349919),
                c = n(897222),
                u = n(759898),
                g = n(552173),
                h = function(e) {
                    return e.Web = "web", e.Mobile = "mob", e.Desktop = "pc", e
                }({}),
                d = function(e) {
                    return e.Android = "_android", e.IOS = "_ios", e.Desktop = "_desktop", e
                }({}),
                f = n(153855);
            let p, m = !1;

            function b() {
                return m || (m = !0, p = function() {
                    const e = (0, g.getInitDataField)("snowplowSettings");
                    if (!e || !e.params || !e.enabled) return;
                    let t = h.Web,
                        n = "";
                    (0, l.isDesktopApp)() && (t = h.Desktop, n = d.Desktop), (0, c.isOnMobileAppPage)("old") ? (t = h.Mobile, n = d.IOS) : (0, c.isOnMobileAppPage)("new") && (t = h.Mobile, n = d.Android);
                    const i = !(0, c.isOnMobileAppPage)("any") && !(0, u.getCookieSetting)(u.CookieSettings.Analytics) && {
                            withSessionTracking: !0
                        },
                        o = {
                            collectorId: e.collectorId,
                            url: e.url,
                            params: {
                                appId: e.params.appId + n,
                                platform: t,
                                discoverRootDomain: !0,
                                contexts: {
                                    webPage: !0
                                },
                                eventMethod: "get",
                                maxLocalStorageQueueSize: 30,
                                anonymousTracking: i,
                                sessionCookieTimeout: (0, u.getCookieSetting)(u.CookieSettings.Analytics) ? 1800 : 7776e3
                            }
                        };
                    return (0, f.isFeatureEnabled)("snowplow_beacon_feature") && (o.params.eventMethod = "post", o.params.keepalive = !0, o.params.postPath = e.params.postPath), o
                }(), a.subscribe(u.cookieSettingsChangeEvent, (e, t) => {
                    e === u.CookieSettings.Analytics && (t ? (0, o.disableAnonymousTracking)() : (0, o.enableAnonymousTracking)({
                        options: {
                            withSessionTracking: !0
                        }
                    }))
                }, null)), p
            }
            let w = null,
                S = !1,
                v = null;

            function _() {
                if (null === w) {
                    const e = b();
                    void 0 !== e && (w = new r(e))
                }
                return w
            }

            function y() {
                const e = _();
                return null === e || S || (S = !0, e.setUserId(window.user.id), window.loginStateChange.subscribe(e, () => {
                    e.setUserId(window.user.id)
                })), e
            }

            function k() {
                return _()
            }

            function A() {
                if (null !== v) return v;
                const e = b();
                return void 0 === e ? null : (v = new r({ ...e,
                    userId: void 0,
                    collectorId: "tv_anonymous"
                }), v.setUserId(void 0), v)
            }
        },
        694177(e, t, n) {
            n.d(t, {
                shouldAffectUser: () => l
            });
            var i = n(100595),
                o = n.n(i),
                s = n(89627);
            const r = "featuretoggle_seed";

            function a(e) {
                try {
                    const t = o()(e + function() {
                            if (window.user && window.user.id) return window.user.id;
                            const e = s.TVLocalStorage.getItem(r);
                            if (null !== e) return e;
                            const t = Math.floor(1e6 * Math.random());
                            return s.TVLocalStorage.setItem(r, `${t}`), t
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
        76295(e, t, n) {
            function i() {
                return Boolean(window.TradingView ? .isSymphony)
            }
            n.d(t, {
                isSymphonyEmbed: () => i
            })
        },
        166090(e, t, n) {
            function i(e, t, n, i, o) {
                let s = "";
                if (i = i ? "; path=" + i : "", o = o ? "; domain=" + o : "", n) {
                    const e = new Date;
                    e.setTime(e.getTime() + 24 * n * 60 * 60 * 1e3), s = "; expires=" + e.toUTCString()
                } else s = "";
                document.cookie = e + "=" + t + s + o + i
            }

            function o(e) {
                const t = e + "=",
                    n = document.cookie.split(";");
                for (let e = 0; e < n.length; e++) {
                    let i = n[e];
                    for (;
                        " " === i.charAt(0);) i = i.substring(1, i.length);
                    if (0 === i.indexOf(t)) return i.substring(t.length, i.length)
                }
                return null
            }
            n.d(t, {
                get: () => o,
                set: () => i
            })
        },
        227406(e, t, n) {
            function i() {
                let e, t;
                return {
                    promise: new Promise((n, i) => {
                        e = n, t = i
                    }),
                    reject: t,
                    resolve: e
                }
            }
            n.d(t, {
                createDeferredPromise: () => i
            })
        },
        722938(e, t, n) {
            n.d(t, {
                Delegate: () => f
            });
            var i = n(48580),
                o = n(70968);
            const s = (0, i.getLogger)("Common.Delegate");
            let r = 0;

            function a(e) {
                return !e.skip
            }

            function l(e) {
                return !e.skip && !e.singleShot
            }

            function c(e) {
                return !e.singleShot
            }

            function u() {}

            function g(e) {
                e.skip = !0, e.object = null, e.member = u
            }

            function h(e) {
                const t = e.prev,
                    n = e.next;
                null !== t && (t.next = n, e.prev = null), null !== n && (n.prev = t)
            }

            function d(e, t) {
                g(t), h(t), e.dead++, t.singleShot && e.singleShots--
            }
            class f {
                subscribe(e, t, n) {
                    const i = {
                            object: e,
                            member: t,
                            singleShot: !!n,
                            skip: !1,
                            seq: r++,
                            prev: null,
                            next: null
                        },
                        s = this._arrayStore;
                    if (null !== s) return s.listeners.push(i), n && s.singleShots++, void b(s.byObject, i);
                    i.prev = this._tail, null === this._tail ? this._head = i : this._tail.next = i, this._tail = i, this._count++, n && this._singleShots++, this._count > o.LIST_MAX_SIZE && this._toArrayStore()
                }
                unsubscribe(e, t) {
                    const n = this._arrayStore;
                    if (null !== n) {
                        const i = n.byObject.get(e);
                        if (void 0 === i) return;
                        for (let o = 0; o < i.length; ++o) {
                            const s = i[o];
                            if (s.member === t) return 1 === i.length ? n.byObject.delete(e) : i.splice(o, 1), d(n, s), void this._afterRemove(n)
                        }
                        return
                    }
                    for (let n = this._head; null !== n; n = n.next)
                        if (n.object === e && n.member === t) return g(n), void this._unlink(n)
                }
                unsubscribeAll(e) {
                    const t = this._arrayStore;
                    if (null !== t) {
                        const n = t.byObject.get(e);
                        if (void 0 === n) return;
                        t.byObject.delete(e);
                        for (let e = 0; e < n.length; ++e) d(t, n[e]);
                        return void this._afterRemove(t)
                    }
                    for (let t = this._head; null !== t;) {
                        const n = t.next;
                        t.object === e && (g(t), this._unlink(t)), t = n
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
                        for (let n = 0; n < e.length; ++n) b(t.byObject, e[n]), e[n].singleShot && t.singleShots++;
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
                                            w(e.byObject, i), h(i);
                                            break
                                        }
                                    } else {
                                        const n = new Set;
                                        for (let e = 0; e < t.length; ++e) {
                                            const i = t[e];
                                            i.singleShot && !i.skip && (n.add(i.object), h(i))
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
                                for (let t = 0; t < e.length; ++t) e[t].singleShot && g(e[t])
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
                            for (let i = e; null !== i && i.seq <= t; i = i.next) i.skip || m(i, n)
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
                    t.skip || m(t, n)
                }
            }

            function m(e, t) {
                try {
                    e.member.apply(e.object || null, t)
                } catch (e) {
                    s.logError(`${e&&(e.stack||e.message)}`)
                }
            }

            function b(e, t) {
                const n = e.get(t.object);
                void 0 === n ? e.set(t.object, [t]) : n.push(t)
            }

            function w(e, t) {
                const n = e.get(t.object);
                if (void 0 === n) return;
                const i = n.indexOf(t); - 1 !== i && (1 === n.length ? e.delete(t.object) : n.splice(i, 1))
            }
        },
        70968(e, t, n) {
            n.d(t, {
                ARRAY_MAX_SIZE: () => o,
                LIST_MAX_SIZE: () => i
            });
            const i = 32,
                o = 32
        }
    }
]);