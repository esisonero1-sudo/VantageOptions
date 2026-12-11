"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [62412], {
        76475(e, t, o) {
            o.d(t, {
                fetch: () => r
            });
            var n = o(48580);
            o(675041);
            const s = (0, n.getLogger)("Fetch");

            function r(e, t, o = {}) {
                {
                    const {
                        logOnErrorStatus: n = !0,
                        logBodyOnError: r = !1
                    } = o;
                    t = t || {},
                        function(e) {
                            return new URL(e, document.baseURI).origin === location.origin
                        }(e) && (t.headers ? t.headers instanceof Headers || (t.headers = new Headers(t.headers)) : t.headers = new Headers, window.locale && t.headers.set("X-Language", window.locale), t.headers.set("X-Requested-With", "XMLHttpRequest")), void 0 === t.credentials && (t.credentials = "same-origin");
                    const i = window.fetch(e, t);
                    return i.then(o => {
                        if (!o.ok && n) {
                            let n = "";
                            t.method && (n += `${t.method.toUpperCase()} `), n += e, n += `. Status ${o.status}`, o.statusText && (n += `. ${o.statusText}`), o.headers.via && (n += `. Via: ${o.headers.via}`), r && "string" == typeof t.body && (n += `. Body: ${t.body.slice(0,1024)}`), s.logError(n)
                        }
                        return o
                    }, o => {
                        if (o && "AbortError" === o.name) return;
                        let n = "";
                        t.method && (n += `${t.method.toUpperCase()} `), n += e, navigator.onLine ? n += `. ${String(o)}` : n += ". User is offline.", s.logError(n)
                    }), i
                }
            }
        },
        89627(e, t, o) {
            o.d(t, {
                TVLocalStorage: () => r
            });
            const n = (0, o(48580).getLogger)("TVLocalStorage");
            var s = function() {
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
            s.prototype._report = function() {
                if (this.isAvailable) {
                    const e = 10,
                        t = [];
                    for (let e = 0; e < this.localStorage.length; e++) {
                        const o = this.key(e);
                        t.push({
                            key: o,
                            length: String(this.getItem(o)).length
                        })
                    }
                    t.sort((e, t) => t.length - e.length);
                    const o = t.slice(0, e);
                    t.sort((e, t) => t.key.length - e.key.length);
                    const s = t.slice(0, e);
                    n.logNormal(`Total amount of keys in Local Storage: ${this.length}`), n.logNormal(`Top ${e} keys with longest values: ${JSON.stringify(o)}`), n.logNormal(`Top ${e} longest key names: ${JSON.stringify(s)}`);
                    try {
                        navigator.storage.estimate().then(e => {
                            n.logNormal(`Storage estimate: ${JSON.stringify(e)}`)
                        })
                    } catch (e) {}
                }
            }, s.prototype.length = 0, s.prototype.isAvailable = !1, s.prototype.localStorage = {
                "tvlocalstorage.available": "false"
            }, s.prototype._updateLength = function() {
                if (this.isAvailable) this.length = this.localStorage.length;
                else {
                    var e, t = 0;
                    for (e in this.localStorage) this.localStorage.hasOwnProperty(e) && t++;
                    this.length = t
                }
            }, s.prototype.key = function(e) {
                return this.isAvailable ? this.localStorage.key(e) : Object.keys(this.localStorage)[e]
            }, s.prototype.getItem = function(e) {
                return this.isAvailable ? this.localStorage.getItem(e) : void 0 === this.localStorage[e] ? null : this.localStorage[e]
            }, s.prototype.setItem = function(e, t) {
                this.isAvailable ? this.localStorage.setItem(e, t) : this.localStorage[e] = t, this._updateLength()
            }, s.prototype.removeItem = function(e) {
                this.isAvailable ? this.localStorage.removeItem(e) : delete this.localStorage[e], this._updateLength()
            }, s.prototype.clear = function() {
                this.isAvailable ? this.localStorage.clear() : this.localStorage = {}, this._updateLength()
            };
            const r = new s;
            window.TVLocalStorage = r
        },
        93738(e, t, o) {
            o.r(t), o.d(t, {
                t: () => n
            });
            const n = o.i18next
        },
        778026(e, t, o) {
            var n = o(955243),
                s = o(917265),
                r = o(914929),
                i = o(780909),
                a = o(139429),
                l = o(592055),
                c = o(228856),
                d = o(233227);
            const u = {
                open: c.DialogEvent.Open,
                close: c.DialogEvent.Close,
                "fullscreen-on": c.DialogEvent.FullscreenOn,
                "fullscreen-off": c.DialogEvent.FullscreenOff
            };
            var h = o(897222),
                p = o(762304),
                g = o(377199);
            (0, s.initModalScrollLockHandler)(window, () => (0, n.setFixedBodyState)(!0), () => (0, n.setFixedBodyState)(!1)), (0, r.initDialogLifecycleHandler)(window, function() {
                const e = new Map;
                return t => {
                    const {
                        dialogId: o,
                        phase: n
                    } = t;
                    let s = e.get(o);
                    void 0 === s && (s = new d.DialogEventDispatcher, "open" === n && e.set(o, s)), s.dispatch(u[n]), "close" === n && e.delete(o)
                }
            }()), (0, i.setMobileAppPageFlag)((0, h.isOnMobileAppPage)("any")), (0, a.setAdvancedEmojiInTitlesFlag)((0, p.isFeaturesetEnabled)("advanced_emoji_in_titles")), new g.FeatureToggleWatchedValue("disable_glass", !1).subscribe(l.setGlassDisabledFlag, {
                callWithLast: !0
            })
        },
        296851(e, t, o) {
            o.d(t, {
                ensureGtagBootstrap: () => i,
                gtag: () => a
            });
            var n = o(949198);
            let s = !1,
                r = !1;

            function i(e) {
                e && (s || ((0, n.appendScript)((e => `https://www.googletagmanager.com/gtag/js?id=${e}`)(e)), s = !0), Array.isArray(window.dataLayer) || (window.dataLayer = []), r || (window.gtag = function() {
                    window.dataLayer ? .push(arguments)
                }, a("js", new Date), r = !0))
            }

            function a(...e) {
                window.gtag ? .apply(null, e)
            }
        },
        228856(e, t, o) {
            o.d(t, {
                DialogEvent: () => n
            });
            var n = function(e) {
                return e.Open = "dialog-open", e.Close = "dialog-close", e.FullscreenOn = "dialog-fullscreen-on", e.FullscreenOff = "dialog-fullscreen-off", e
            }({})
        },
        233227(e, t, o) {
            o.d(t, {
                DialogEvent: () => n.DialogEvent,
                DialogEventDispatcher: () => a
            });
            var n = o(228856),
                s = o(48580),
                r = o(102352);
            const i = (0, s.getLogger)("DialogEventDispatcher");
            class a {
                dispatch(e) {
                    if (e === n.DialogEvent.Open) {
                        if (null !== this._openSessionId) return void i.logError("Multiple calls to open dialog");
                        this._openSessionId = (0, r.randomHash)()
                    }
                    null !== this._openSessionId ? (window.dispatchEvent(new CustomEvent(e, {
                        bubbles: !0,
                        detail: {
                            dialogSessionId: this._openSessionId
                        }
                    })), e === n.DialogEvent.Close && (this._openSessionId = null)) : i.logError("Empty open dialog session id")
                }
                constructor() {
                    this._openSessionId = null
                }
            }
        },
        227868(e, t, o) {
            o.d(t, {
                getEnvValue: () => s,
                requireEnvValue: () => r
            });
            const n = globalThis;

            function s(e) {
                return n[e]
            }

            function r(e) {
                const t = n[e];
                if (null == t) throw new Error(`The environment did not deliver "${String(e)}" to this page`);
                return t
            }
        },
        377199(e, t, o) {
            o.d(t, {
                FeatureToggleWatchedValue: () => r
            });
            var n = o(461165),
                s = o(153855);
            class r extends n.WatchedValue {
                destroy() {
                    (0, s.onFeaturesStateChanged)().unsubscribeAll(this), super.destroy()
                }
                constructor(e, t) {
                    super(function(e) {
                        return (0, s.isFeatureEnabled)(e)
                    }(e)), (0, s.onFeaturesStateChanged)().subscribe(this, t => {
                        e === t && this.setValue((0, s.isFeatureEnabled)(e))
                    })
                }
            }
        },
        153855(e, t, o) {
            o.d(t, {
                isFeatureEnabled: () => h,
                onFeaturesStateChanged: () => l
            });
            var n = o(722938),
                s = o(525634),
                r = o(694177),
                i = o(89627);
            const a = new n.Delegate,
                l = () => a,
                c = "forcefeaturetoggle.";
            const d = new class {
                enableFeature(e) {
                    i.TVLocalStorage.setItem(c + e, "true"), a.fire(e)
                }
                disableFeature(e) {
                    i.TVLocalStorage.setItem(c + e, "false"), a.fire(e)
                }
                resetFeature(e) {
                    i.TVLocalStorage.removeItem(c + e), a.fire(e)
                }
                onFeaturesStateChanged() {
                    return a
                }
            };

            function u(e, t) {
                return (!e[t] || -1 !== e[t]) && (!!("true" === i.TVLocalStorage.getItem(c + t) || window.is_authenticated && "true" === window.user ? .settings ? .[c + t]) || !("false" === i.TVLocalStorage.getItem(c + t) || window.is_authenticated && "false" === window.user ? .settings ? .[c + t]) && (!!e[t] && (1 === e[t] || (0, r.shouldAffectUser)(t, e[t]))))
            }
            window.TradingView = window.TradingView || {}, window.TradingView.FeatureToggle = d;
            const h = (p = window.featureToggleState || {}, (0, s.onWidget)() || Promise.all([o.e(7477), o.e(51676), o.e(13993)]).then(o.bind(o, 851676)).then(e => {
                e.pushStreamMultiplexer.on("featuretoggle", e => {
                    const t = u(p, e.name);
                    p[e.name] = e.state, t !== u(p, e.name) && a.fire(e.name)
                })
            }), u.bind(null, p));
            var p;
            window.TradingView.isFeatureEnabled = h
        },
        552173(e, t, o) {
            o.d(t, {
                getInitDataField: () => i
            });
            var n = o(826408);
            const s = (0, o(48580).getLogger)("Common.InitData"),
                r = window.initData || {};

            function i(e) {
                return r[e]
            }! function() {
                const e = document.querySelectorAll('script[type="application/prs.init-data+json"]');
                for (let t = 0; t < e.length; t++) {
                    const o = e[t];
                    try {
                        const e = JSON.parse((0, n.ensureNotNull)(o.textContent));
                        Object.assign(r, e)
                    } catch (e) {
                        s.logWarn(`Failed to parse initData element. ${e}`)
                    } finally {
                        (0, n.ensureNotNull)(o.parentNode).removeChild(o)
                    }
                }
            }()
        },
        863683(e, t, o) {
            o.d(t, {
                flushDelegate: () => n
            });
            const n = new(o(722938).Delegate)
        },
        960048(e, t, o) {
            o.d(t, {
                TVXWindowEvents: () => i
            });
            var n = o(48580),
                s = o(89627);
            const r = (0, n.getLogger)("XWindowEvents");
            var i;
            ! function(e) {
                const t = "tvxwevents.",
                    o = {};
                let n;
                window.BroadcastChannel ? (n = new BroadcastChannel("tvxwevents"), n.addEventListener("message", function(e) {
                    const {
                        data: {
                            event: t,
                            value: n
                        }
                    } = e;
                    o[t] && o[t].forEach(e => {
                        e(n)
                    })
                }), function() {
                    const e = [],
                        o = performance.now();
                    for (let o = 0; o < s.TVLocalStorage.length; o++) {
                        const n = s.TVLocalStorage.key(o);
                        n.startsWith(t) && e.push(n)
                    }
                    const n = s.TVLocalStorage.length;
                    for (const t of e) s.TVLocalStorage.removeItem(t);
                    const i = performance.now() - o;
                    r.logNormal(`Total keys amount in local storage on operation start: ${n}`), r.logNormal(`Keys amount in local storage to be deleted: ${e.length}`), r.logNormal(`Keys to be deleted from local storage: ${JSON.stringify(e)}`), r.logNormal(`Removing keys from local storage took ${i} ms`)
                }()) : window.addEventListener("storage", function(e) {
                    const {
                        newValue: n,
                        key: r
                    } = e;
                    if (null === n || !r || !r.startsWith(t)) return;
                    const i = r.substring(11);
                    o[i] && o[i].forEach(t => {
                        t(e.newValue)
                    });
                    s.TVLocalStorage.removeItem(r)
                }), e.on = function(e, t) {
                    o[e] || (o[e] = []), o[e].push(t)
                }, e.off = function(e, t) {
                    if (!o[e]) return;
                    const n = o[e].indexOf(t); - 1 !== n && (1 === o[e].length ? delete o[e] : o[e].splice(n, 1))
                }, e.emit = function(e, o = Date.now()) {
                    try {
                        n ? n.postMessage({
                            event: e,
                            value: o
                        }) : s.TVLocalStorage.setItem(t + e, o.toString())
                    } catch (e) {
                        r.logError(e.message)
                    }
                }
            }(i || (i = {}))
        },
        736055(e, t, o) {
            function n(e) {
                return e instanceof Error ? e.message : String(e)
            }
            o.d(t, {
                describeError: () => n
            })
        },
        380503(e, t, o) {
            o.d(t, {
                createWallInterceptor: () => i
            });
            var n = o(48580),
                s = o(736055);
            const r = (0, n.getLogger)("Walls");

            function i(e) {
                const t = new Set;
                let o = [],
                    n = [];
                return {
                    hide: e => {
                        t.add(e)
                    },
                    subscribe: e => {
                        const t = {
                            listener: e
                        };
                        return o = [...o, t], () => {
                            o = o.filter(e => e !== t)
                        }
                    },
                    intercept: e => {
                        const t = {
                            handle: e
                        };
                        return n = [...n, t], () => {
                            n = n.filter(e => e !== t)
                        }
                    },
                    tryIntercept: i => {
                        if (!t.has(i)) return (t => {
                            for (const {
                                    handle: o
                                } of n) try {
                                if (o(t)) return !0
                            } catch (o) {
                                r.logError(`${e}: interceptor handler failed for "${t}": ${(0,s.describeError)(o)}`)
                            }
                            return !1
                        })(i);
                        for (const {
                                listener: t
                            } of o) try {
                            t(i)
                        } catch (t) {
                            r.logError(`${e}: interceptor listener failed for "${i}": ${(0,s.describeError)(t)}`)
                        }
                        return !0
                    }
                }
            }
        },
        147469(e, t, o) {
            o.d(t, {
                SIGN_IN_UNAVAILABLE_SERVICE: () => n
            });
            const n = (0, o(881594).createServiceDescriptor)("SignInUnavailableService")
        },
        188153(e, t, o) {
            o.d(t, {
                STORY_POSTERS: () => n
            });
            const n = [{
                name: "neon",
                poster: o.p + "neon.6dd15936f9ab44123e69.webp"
            }, {
                name: "mars",
                poster: o.p + "mars.cb6a371fa782366343be.webp"
            }, {
                name: "snow",
                poster: o.p + "snow.8f5ec9cd84a752f46b68.webp"
            }]
        },
        715461(e, t, o) {
            o.d(t, {
                isShowPromoVideo: () => i
            });
            var n = o(809436);
            const s = n["media-mf-tablet-landscape"],
                r = n["media-mf-tablet-vertical"];

            function i() {
                const e = window.matchMedia(s).matches,
                    t = window.matchMedia(r).matches,
                    o = window.innerWidth,
                    n = window.innerHeight;
                return !!e || !!t && n >= o
            }
        },
        4115(e, t, o) {
            o.d(t, {
                oneTapSignModalDelegate: () => n
            });
            const n = new(o(722938).Delegate)
        },
        208753(e, t, o) {
            o.d(t, {
                pickStoryIndex: () => r
            });
            var n = o(89627);
            const s = "signin-promo-story";

            function r(e) {
                const t = function() {
                        try {
                            const e = n.TVLocalStorage.getItem(s);
                            if (null === e) return null;
                            const t = JSON.parse(e);
                            return "object" == typeof t && null !== t && "string" == typeof t.name && "number" == typeof t.timestamp ? t : null
                        } catch {
                            return null
                        }
                    }(),
                    o = null !== t ? e.indexOf(t.name) : -1;
                if (null !== t && -1 !== o && Date.now() - t.timestamp < 864e5) return o;
                const r = function(e, t) {
                    if (e <= 1 || t < 0) return Math.floor(Math.random() * e);
                    return (t + 1 + Math.floor(Math.random() * (e - 1))) % e
                }(e.length, o);
                return n.TVLocalStorage.setItem(s, JSON.stringify({
                    name: e[r],
                    timestamp: Date.now()
                })), r
            }
        },
        106098(e, t, o) {
            o.d(t, {
                STORY_NAMES: () => n
            });
            const n = ["neon", "mars", "snow"]
        },
        861568(e, t, o) {
            o.d(t, {
                currentOffers: () => a,
                ensureOffers: () => l,
                setInitialOffers: () => i
            });
            var n = o(308860);
            let s = {},
                r = null;

            function i(e) {
                s = e
            }

            function a() {
                return s
            }
            async function l() {
                const {
                    loadAvailableOffers: e
                } = (0, n.getSupportDeps)();
                return null === e ? s : (r ? ? = e().then(e => (s = e, r = null, e)), r)
            }
        },
        741503(e, t, o) {
            o.d(t, {
                hasHelpForChat: () => i,
                isMobileAppHelpCenterPage: () => a,
                openHelpForChat: () => l
            });
            var n = o(897222),
                s = o(308860),
                r = o(528888);

            function i() {
                return ((0, s.getSupportDeps)().hasAiSupport ? .() ? ? !1) && !a()
            }

            function a() {
                return (0, n.isOnMobileAppPage)("any") && (0, r.isSupportPath)(window.location.pathname)
            }

            function l(e, t) {
                if (!i()) return !1;
                const {
                    askAiSupport: o,
                    openAiSupport: n
                } = (0, s.getSupportDeps)();
                return (t ? .trim() ? o ? .(e, t) : n ? .(e)) ? ? !1
            }
        },
        439402(e, t, o) {
            function n(e) {
                return /^[0-9]{11}$/.test(String(e))
            }
            o.d(t, {
                isHelpCenterId: () => n
            })
        },
        457903(e, t, o) {
            o.d(t, {
                SECTION_PATHS: () => s,
                SUPPORT_ROOT: () => n,
                isSupportSection: () => r
            });
            const n = "/support",
                s = JSON.parse('{"root":"/","knowledge-base":"/knowledge-base/","tickets":"/tickets/","open-ticket":"/tickets/open-ticket/","shortcuts":"/shortcuts/","whats-new":"/whats-new/","chat-assistant":"/chat-assistant/","getting-started":"/getting-started/"}');

            function r(e) {
                return Object.prototype.hasOwnProperty.call(s, e)
            }
        },
        181281(e, t, o) {
            function n(e) {
                e.preventDefault()
            }
            o.d(t, {
                preventDefault: () => n,
                preventDefaultForContextMenu: () => r
            });
            const s = ["input:not([type])", 'input[type="text"]', 'input[type="email"]', 'input[type="password"]', 'input[type="search"]', 'input[type="number"]', 'input[type="url"]', "textarea", "a[href]", '*[contenteditable="true"]', "[data-allow-context-menu]"];

            function r(e) {
                const t = e.target;
                t && !t.closest(s.join(", ")) && e.preventDefault()
            }
        },
        259283(e, t, o) {
            o.d(t, {
                getTooltipData: () => s,
                setTooltipData: () => r
            });
            const n = new WeakMap;

            function s(e, t) {
                const o = n.get(e);
                return o instanceof Function ? o(t) : o && o[t]
            }

            function r(e, t, o) {
                if (o instanceof Function) return void n.set(e, o);
                const s = n.get(e),
                    r = void 0 === s || s instanceof Function ? {} : s;
                r[t] = o, n.set(e, r)
            }
        },
        989878(e, t, o) {
            o.d(t, {
                getDataFromTarget: () => A,
                getTooltip: () => C,
                hideTooltip: () => K,
                setStyle: () => F,
                showTooltip: () => $
            });
            var n = o(826408),
                s = o(680958),
                r = o(965735),
                i = o(181281),
                a = o(708718),
                l = o(756067);
            const c = {
                    default: "",
                    white: "theme-white",
                    chart: "theme-chart",
                    news: "theme-news",
                    "round-shadow": "theme-round-shadow"
                },
                d = Object.keys(c);
            var u = o(259283),
                h = o(805712);
            const p = "common-tooltip--hidden-Hp4KzOJw",
                g = "common-tooltip--horizontal-Hp4KzOJw",
                f = "common-tooltip--farther-Hp4KzOJw",
                m = "common-tooltip--vertical-Hp4KzOJw",
                y = "common-tooltip--direction_normal-Hp4KzOJw",
                w = "common-tooltip__body-Hp4KzOJw",
                v = "common-tooltip__button-container-Hp4KzOJw",
                b = "common-tooltip__body--no-buttons-Hp4KzOJw",
                _ = "common-tooltip--direction_reversed-Hp4KzOJw",
                S = "common-tooltip__ear-holder-Hp4KzOJw",
                E = "common-tooltip__ear-holder--below-Hp4KzOJw",
                L = "common-tooltip__ear-holder--above-Hp4KzOJw",
                k = "common-tooltip__ear-holder--before-Hp4KzOJw",
                T = "common-tooltip__ear-holder--after-Hp4KzOJw",
                x = "common-tooltip__body--with-hotkey-Hp4KzOJw",
                O = "common-tooltip__body--width_wide-Hp4KzOJw",
                M = "common-tooltip__body--width_narrow-Hp4KzOJw",
                D = "common-tooltip__body--no-padding-Hp4KzOJw",
                N = "common-tooltip__hotkey-block--divider-Hp4KzOJw",
                H = "common-tooltip__hotkey-button-Hp4KzOJw",
                I = "common-tooltip__plus-sign-Hp4KzOJw";

            function A(e) {
                const t = function(e) {
                        const t = e.hasAttribute("data-tooltip") ? e.getAttribute("data-tooltip") : e.getAttribute("title");
                        return t && ((0, u.setTooltipData)(e, "text", t), e.removeAttribute("title")), (0, u.getTooltipData)(e, "text") || ""
                    }(e),
                    o = e.getBoundingClientRect(),
                    n = {
                        h: o.height,
                        w: o.width,
                        x: o.left,
                        y: o.top
                    },
                    s = e.getAttribute("data-color-theme") || "",
                    r = e.classList.contains("common-tooltip-html"),
                    i = parseInt(e.getAttribute("data-tooltip-delay") || ""),
                    a = parseInt(e.getAttribute("data-tooltip-debounce") || "");
                let l = {
                    type: "none"
                };
                return t && (l = {
                    type: r ? "html" : "text",
                    data: t
                }), {
                    above: e.classList.contains("common-tooltip-above"),
                    below: e.classList.contains("common-tooltip-below"),
                    otl: e.classList.contains("common-tooltip-otl"),
                    otr: e.classList.contains("common-tooltip-otr"),
                    vertical: e.classList.contains("common-tooltip-vertical"),
                    hotkey: e.getAttribute("data-tooltip-hotkey"),
                    narrow: e.classList.contains("common-tooltip-narrow"),
                    wide: e.classList.contains("common-tooltip-wide"),
                    colorTheme: s,
                    tooltipDelay: i,
                    tooltipDebounce: a,
                    rect: n,
                    content: l,
                    target: e
                }
            }

            function C(e) {
                const t = (0, n.ensureNotNull)(W).cloneNode(!0),
                    o = U(t),
                    {
                        content: s
                    } = e;
                switch (s.type) {
                    case "element":
                        o.innerHTML = "", o.appendChild(s.data);
                        break;
                    case "html":
                        o.innerHTML = s.data;
                        break;
                    case "text":
                        if (e.hotkey) {
                            const e = (0, n.ensureNotNull)(B).cloneNode(!0);
                            e.innerText = s.data, o.appendChild(e)
                        } else o.innerText = s.data
                }
                if (e.hotkey) {
                    const t = "none" !== s.type,
                        r = (0, n.ensureNotNull)(z).cloneNode(!0),
                        i = (0, h.hotKeyDeserialize)(e.hotkey),
                        a = i.keys.map(e => `<span class="${H}">${e}</span>`);
                    r.innerHTML = function(e, t) {
                        const o = /{\d}|{hotkey_\d}/gi;
                        return e.replace(o, e => {
                            const o = Number(e.match(/\d/));
                            return t[o]
                        })
                    }(i.text, a).replace(/\s\+\s/g, `<span class="${I}">+</span>`), o.classList.add(x), t && r.classList.add(N), o.appendChild(r)
                }
                return t.addEventListener("contextmenu", i.preventDefault), t
            }

            function F(e, t) {
                const o = t.rect;
                if (!o) return;
                ! function(e, t) {
                    const o = d.includes(t) ? c[t] : "";
                    e.classList.remove(...d.map(e => c[e]).filter(e => !!e)), o && !e.classList.contains(o) && e.classList.add(o)
                }(e, t.colorTheme || "default");
                const n = U(e),
                    s = e.querySelector(`.${v}`);
                t.addClass && e.classList.add(t.addClass), t.addBodyClass && n.classList.add(t.addBodyClass), n.classList.toggle(O, Boolean(t.wide)), n.classList.toggle(D, Boolean(t.noPadding)), n.classList.toggle(M, Boolean(t.narrow)), n.classList.toggle(b, !0), n.style.left = V(0), n.style.width = V(n.clientWidth + (Boolean(t.noPadding) ? 0 : 2));
                const i = document.body.clientWidth,
                    u = l.mobiletouch || l.touch || l.isAnyMobile,
                    h = l.isIOS || l.isAndroid || u && l.isMac ? window.innerHeight : document.body.clientHeight,
                    p = t.vertical,
                    w = t.extendMargin || p && o.w < 20 || !p && o.h < 20;
                e.classList.toggle(f, w), e.classList.toggle(m, p), e.classList.toggle(g, !p);
                const x = function(e) {
                        return e.querySelector(`.${S}`)
                    }(e),
                    N = e.offsetHeight;
                if (p) {
                    const l = 10,
                        c = h - 10,
                        d = 12,
                        u = l + d,
                        p = c - d,
                        g = (0, a.clamp)(o.y + o.h / 2, u, p) - N / 2,
                        f = g + N;
                    e.style.left = V(o.x + o.w), e.style.top = V(g), g < l ? n.style.top = s.style.top = V(l - g) : f > c && (n.style.top = s.style.top = V(c - f));
                    const {
                        right: m
                    } = (e.querySelector(":last-child") || n).getBoundingClientRect(), w = m + 10 > i;
                    e.classList.toggle(_, w), e.classList.toggle(y, !w);
                    let v = w ? "after" : "before";
                    (0, r.isRtl)() ? (v = t.otr ? "after" : v, v = t.otl ? "before" : v) : (v = t.otr ? "before" : v, v = t.otl ? "after" : v), x.classList.toggle(k, "before" === v), x.classList.toggle(T, "after" === v), "after" === v && (e.style.left = "auto", e.style.right = V(i - o.x))
                } else {
                    const r = o.x - (n.offsetWidth - o.w) / 2,
                        a = i - e.offsetWidth - 20 <= 0 ? (i - e.offsetWidth) / 2 : 10,
                        l = i - a - e.offsetWidth,
                        c = Math.max(a, Math.min(r, l));
                    e.style.left = V(c);
                    const d = l < r;
                    e.classList.toggle(_, d), e.classList.toggle(y, !d);
                    const u = function(e, t, o, n) {
                        if (e.above) return G(t, n) ? "above" : "below";
                        if (e.below) return function(e, t, o) {
                            return o.y + o.h + t + 10 < e
                        }(t, o, n) ? "below" : "above";
                        return G(o, n) ? "above" : "below"
                    }(t, h, N, o);
                    "above" === u ? e.style.bottom = V(h - o.y) : e.style.top = V(o.y + o.h),
                        x.classList.add("above" === u ? L : E);
                    const {
                        left: p
                    } = n.getBoundingClientRect();
                    let g = Math.trunc(o.x + o.w / 2 - (p + n.clientWidth / 2));
                    e.style.left = V(c + g), e.style.width = V(n.clientWidth + s.clientWidth), g = d ? Math.max(0, g) : Math.min(0, g), s.style.left = V(-g), n.style.left = V(-g)
                }
            }

            function $(e) {
                e.classList.toggle(p, !1)
            }

            function K(e) {
                e.classList.toggle(p, !0)
            }

            function V(e) {
                return `${Math.floor(e)}px`
            }
            const R = `\n\t<div id="common-tooltip-wrapper" class="${"common-tooltip-Hp4KzOJw"}">\n\t\t<div class="${S}" >\n\t\t\t<div class="${w} js-tooltip-body"></div>\n\t\t</div>\n\t\t<div class="${v}"></div>\n\t</div>\n`,
                J = `\n\t<div class="${"common-tooltip__hotkey-block-Hp4KzOJw"}"></div>\n`,
                P = `\n\t<div class="${"common-tooltip__hotkey-text-Hp4KzOJw"}"></div>\n`,
                W = (0, s.parseHtmlElement)(R),
                z = (0, s.parseHtmlElement)(J),
                B = (0, s.parseHtmlElement)(P);

            function U(e) {
                return e.querySelector(`.${w}`)
            }

            function G(e, t) {
                return 10 + e < t.y
            }
        },
        506695(e, t, o) {
            o.d(t, {
                empty: () => i,
                setTooltip: () => a
            });
            const n = "tooltip-root-element";
            let s;

            function r() {
                const e = document.getElementById(n);
                e ? s = e : (s = document.createElement("div"), s.id = n, document.body.appendChild(s))
            }

            function i() {
                s && (s.innerHTML = "")
            }

            function a(e) {
                i(), s || r(), s.appendChild(e)
            }
            "interactive" === document.readyState ? r() : document.addEventListener("DOMContentLoaded", r)
        },
        892862(e, t, o) {
            o.d(t, {
                clearSchedule: () => i,
                scheduleHide: () => l,
                scheduleRemove: () => a,
                scheduleRender: () => c
            });
            let n = 0,
                s = 0,
                r = 0;

            function i() {
                clearTimeout(n), clearTimeout(s), clearTimeout(r)
            }

            function a(e, t) {
                r = setTimeout(e, t)
            }

            function l(e, t) {
                s = setTimeout(e, t)
            }

            function c(e, t) {
                n = setTimeout(e, t)
            }
        },
        949198(e, t, o) {
            o.d(t, {
                appendScript: () => s
            });
            var n = o(986770);

            function s(e) {
                const t = document.createElement("script");
                t.async = !0, t.src = e;
                const o = (0, n.getCspNonce)();
                return o && t.setAttribute("nonce", o), document.head.appendChild(t), t
            }
        },
        986770(e, t, o) {
            function n() {
                return function(e) {
                    if (null !== e) return e.getAttribute("nonce") || e.nonce
                }(document.querySelector("script[nonce]"))
            }
            o.d(t, {
                getCspNonce: () => n
            })
        },
        102352(e, t, o) {
            o.d(t, {
                guid: () => s,
                randomHash: () => r,
                randomHashN: () => i
            });
            const n = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

            function s() {
                return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, e => {
                    const t = 16 * Math.random() | 0;
                    return ("x" === e ? t : 3 & t | 8).toString(16)
                })
            }

            function r() {
                return i(12)
            }

            function i(e) {
                let t = "";
                for (let o = 0; o < e; ++o) {
                    const e = Math.floor(62 * Math.random());
                    t += n[e]
                }
                return t
            }
        },
        99652(e, t, o) {
            function n(e) {
                return e.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&")
            }
            o.d(t, {
                regExpEscape: () => n
            })
        },
        881594(e, t, o) {
            function n(e) {
                return e
            }
            o.d(t, {
                createServiceDescriptor: () => n
            })
        },
        368392(e, t, o) {
            o.d(t, {
                formatNumber: () => i,
                parseNumber: () => l
            });
            var n = o(712745),
                s = o(663046),
                r = o(965735);

            function i(e, t, o, s, r) {
                if (!Number.isFinite(e)) return `${e}`;
                const i = -1 === Math.sign(e) ? "-" : "";
                e = Math.abs(e);
                let a = void 0 === o ? e.toString() : e.toFixed(o);
                if (a.includes("e")) {
                    if (!s) return `${i}${a.replace(".",t.decimalSign)}`; {
                        const o = new n.Big(e);
                        if (a = o.lt(1) ? o.toFixed() : o.toString(), a.includes("e")) return `${i}${a.replace(".",t.decimalSign)}`
                    }
                }
                const l = a.split("."),
                    c = l[0];
                let d = l[1];
                const u = function(e, t) {
                    let o = e.length;
                    const n = [];
                    for (; o > 0;) n.unshift(e.slice(Math.max(o - 3, 0), o)), o -= 3;
                    return n.join(t)
                }(c, t.groupingSeparator);
                return void 0 !== o && (d = 0 === o ? void 0 : e.toFixed(o).slice(-o)), void 0 !== r && void 0 !== d && (d = function(e, t) {
                    let o = e.length - 1;
                    for (let n = o; n >= t && "0" === e[n]; n -= 1) o -= 1;
                    return e.slice(0, o + 1)
                }(d, r)), d ? `${i}${u}${t.decimalSign}${d}` : `${i}${u}`
            }
            const a = (0, s.default)(e => {
                const t = e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
                return new RegExp(t, "gm")
            });

            function l(e, t) {
                if (/^(NaN|[+|-]?Infinity)$/.test(e)) return parseFloat(e);
                e = (0, r.stripLTRMarks)(e);
                const o = a(t.groupingSeparator);
                return o && (e = e.replace(o, "")), e = e.replace(t.decimalSign, "."), /^(\+|-)?\d+(\.\d+|\.)?(e(\+|-)?\d+)?$/.test(e) ? parseFloat(e) : NaN
            }
        },
        282653(e, t, o) {
            o.d(t, {
                getNumberFormat: () => u
            });
            let n = null;
            var s = o(653990);

            function r(e, t) {
                return {
                    groupingSeparator: e,
                    decimalSign: t
                }
            }
            const i = r(",", "."),
                a = r(".", ","),
                l = r(" ", ","),
                c = r("", "."),
                d = new Map([
                    ["en", i],
                    ["th", i],
                    ["ja", i],
                    ["ko", i],
                    ["zh", i],
                    ["zh_TW", i],
                    ["ar", i],
                    ["he_IL", i],
                    ["ms_MY", i],
                    ["vi", i],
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
                return e ? c : (t = d.get((0, s.getLanguage)()) || c, n ? n(t) : t);
                var t
            }
        },
        653990(e, t, o) {
            o.d(t, {
                getLanguage: () => r,
                mapLanguageCode: () => c,
                registerLanguageCodeMapper: () => l,
                registerLanguageGetter: () => s,
                tryGetLanguage: () => i
            });
            let n = null;

            function s(e) {
                n = e
            }

            function r() {
                if (!n) throw new Error("Language getter not registered. Call registerLanguageGetter() first.");
                return n()
            }

            function i() {
                return n ? n() : void 0
            }
            let a = e => e;

            function l(e) {
                a = e
            }

            function c(e) {
                return a(e)
            }
        },
        53229(e, t, o) {
            o.d(t, {
                ActionGroup: () => s
            });
            class n {
                destroy() {
                    this._group && (this._group.remove(this), this._group = null)
                }
                constructor(e, t) {
                    this._group = e;
                    const {
                        hotkey: o,
                        handler: n,
                        desc: s,
                        isDisabled: r,
                        element: i = null,
                        isRepeatAccepted: a = !1
                    } = t;
                    this.hotkey = o, this.handler = n, this.desc = s, this.element = i, this.isRepeatAccepted = a, this.isDisabled = r ? "function" == typeof r ? r : () => !0 : () => !1
                }
            }
            class s {
                add(e) {
                    let t = this._actions.get(e.hotkey);
                    t || (t = [], this._actions.set(e.hotkey, t));
                    const o = new n(this, e);
                    return t.push(o), o
                }
                remove(e) {
                    const t = this._actions.get(e.hotkey);
                    if (!t) return;
                    const o = t.findIndex(t => t === e);
                    o >= 0 && (1 === t.length ? this._actions.delete(e.hotkey) : t.splice(o, 1))
                }
                handleHotkey(e, t) {
                    const o = this._actions.get(e);
                    if (!o) return !1;
                    for (const n of o)
                        if ((!n.element || t.target && n.element.contains(t.target)) && !n.isDisabled(t)) return t.repeat && !n.isRepeatAccepted || (n.handler(t), this._callMatchedHotkeyHandler(e)), t.preventDefault(), !0;
                    return !1
                }
                promote() {
                    this._manager.promoteGroup(this)
                }
                destroy() {
                    for (const [, e] of this._actions)
                        for (const t of e) t.destroy();
                    this._actions.clear(), this._manager.unregisterGroup(this)
                }
                static setMatchedHotkeyHandler(e) {
                    s._matchedHotkeyHandler = e
                }
                _callMatchedHotkeyHandler(e) {
                    s._matchedHotkeyHandler && s._matchedHotkeyHandler(e)
                }
                constructor(e, t) {
                    this._actions = new Map, this._manager = e, this.order = t ? .order ? ? 0, this.modal = !(!t || !t.modal), this.alwaysEnabled = !(!t || !t.alwaysEnabled), t && (this.desc = t.desc), t && t.isDisabled ? "function" == typeof t.isDisabled ? this.isDisabled = t.isDisabled : this.isDisabled = () => !0 : this.isDisabled = () => !1,
                        this._manager.registerGroup(this)
                }
            }
        },
        297056(e, t, o) {
            o.d(t, {
                ActionManager: () => l
            });
            var n = o(461165),
                s = o(375349),
                r = o(292788);
            class i {
                altOrOptionCode() {
                    return "AltLeft" === this.code || "AltRight" === this.code
                }
                controlOrMetaCode() {
                    return s.isMacKeyboard ? "MetaLeft" === this.code || "MetaRight" === this.code || "OSLeft" === this.code || "OSRight" === this.code : "ControlLeft" === this.code || "ControlRight" === this.code
                }
                constructor(e, t) {
                    this.modifiers = e, this.code = t
                }
            }
            class a extends n.WatchedValue {
                setValue(e, t) {
                    const o = this.value();
                    (t || void 0 === o || o.code !== e.code || o.modifiers !== e.modifiers) && super.setValue(e)
                }
            }
            class l {
                listen(e) {
                    e.addEventListener("keydown", this._keyDownListener), e.addEventListener("keyup", this._keyUpListener), e.addEventListener("blur", this._blurEvent), e.addEventListener("mousemove", this._mouseEvent)
                }
                unlisten(e) {
                    e.removeEventListener("keydown", this._keyDownListener), e.removeEventListener("keyup", this._keyUpListener), e.removeEventListener("blur", this._blurEvent), e.removeEventListener("mousemove", this._mouseEvent)
                }
                registerGroup(e) {
                    this._groups.push(e), this.sortGroups()
                }
                unregisterGroup(e) {
                    for (let t = this._groups.length; t--;) this._groups[t] === e && this._groups.splice(t, 1)
                }
                promoteGroup(e) {
                    const t = this._getModalOrderEpoch(),
                        o = c(e, t);
                    let n = this._groups.findIndex(e => c(e, t) === o),
                        s = 0;
                    for (; n < this._groups.length && c(this._groups[n], t) === o;) {
                        const r = this._groups[n];
                        r === e ? s = 1 : c(r, t) === o && (this._groups[n - s] = r), n++
                    }
                    this._groups[n - s] = e
                }
                setShortcutsEnabled(e, t) {
                    this._shortcutsEnabled = e, this._alwaysEnabledGroupsActive = e || !0 === t ? .keepAlwaysEnabled
                }
                areShortcutsEnabled() {
                    return this._shortcutsEnabled
                }
                pressedKeys() {
                    return this._pressedKeys.readonly()
                }
                keyboardPressedKeysState() {
                    return this._keyboardPressedKeysState.readonly()
                }
                sortGroups() {
                    const e = this._getModalOrderEpoch();
                    this._groups.sort((t, o) => c(o, e) - c(t, e))
                }
                _getMinOrder() {
                    return this._groups.reduce((e, t) => Math.min(e, t.order), 0)
                }
                _getModalOrderEpoch() {
                    return -2 * (Math.abs(this._getMinOrder()) - 1)
                }
                constructor() {
                    this._groups = [], this._shortcutsEnabled = !0, this._alwaysEnabledGroupsActive = !0, this._pressedKeys = new n.WatchedValue(0), this._keyboardPressedKeysState = new a(new i(0)), this._keyDownListener = e => {
                        if (e.defaultPrevented) return;
                        const t = (0, s.hashFromEvent)(e);
                        if (this._pressedKeys.setValue(t), this._keyboardPressedKeysState.setValue(new i((0, s.modifiersFromEvent)(e), e.code)), (this._shortcutsEnabled || this._alwaysEnabledGroupsActive) && !(0, r.isNativeUIInteraction)(t, e.target))
                            for (let o = this._groups.length; o-- > 0;) {
                                const n = this._groups[o];
                                if (!n.isDisabled())
                                    if (this._shortcutsEnabled || n.alwaysEnabled) {
                                        if (n.handleHotkey(t, e)) return;
                                        if (n.modal) return
                                    } else if (n.modal) return
                            }
                    }, this._keyUpListener = e => {
                        const t = (0, s.hashFromEvent)(e);
                        this._pressedKeys.setValue(t), this._keyboardPressedKeysState.setValue(new i((0, s.modifiersFromEvent)(e), ""))
                    }, this._blurEvent = () => {
                        this._pressedKeys.setValue(0), this._keyboardPressedKeysState.setValue(new i(0, ""))
                    }, this._mouseEvent = e => {
                        const t = (0, s.modifiersFromEvent)(e),
                            o = (this._pressedKeys.value() ? ? 0) & s.Hardcode.KeyCode;
                        this._pressedKeys.setValue(t | o)
                    }
                }
            }

            function c(e, t) {
                return e.order + (e.modal ? t : 0)
            }
        },
        292788(e, t, o) {
            o.d(t, {
                isNativeUIInteraction: () => r,
                isTextEditingField: () => s
            });
            var n = o(375349);

            function s(e) {
                if ("INPUT" === e.tagName) {
                    const t = e.type;
                    return "text" === t || "email" === t || "number" === t || "password" === t || "search" === t || "tel" === t || "url" === t
                }
                return "TEXTAREA" === e.tagName || e.isContentEditable
            }

            function r(e, t) {
                if (!t) return !1;
                const o = 255 & e;
                if (27 === o || o >>> 4 == 7) return !1;
                switch (e ^ o) {
                    case n.Modifiers.Alt:
                        return (38 === o || 40 === o) && "SELECT" === t.tagName || s(t);
                    case n.Modifiers.Alt + n.Modifiers.Shift:
                        return s(t);
                    case n.Modifiers.Mod:
                        if (67 === o || !n.isMacKeyboard && 45 === o) {
                            const e = t.ownerDocument && t.ownerDocument.getSelection();
                            if (e && !e.isCollapsed) return !0
                        }
                        return s(t);
                    case n.Modifiers.Mod + n.Modifiers.Shift:
                        return o >= 33 && o <= 40 && s(t);
                    case n.Modifiers.Shift:
                    case 0:
                        return 9 === o ? !(!t.ownerDocument || t === t.ownerDocument.body || t === t.ownerDocument.documentElement) : (! function(e) {
                            if ("BUTTON" === e.tagName) return !0;
                            if ("INPUT" === e.tagName) {
                                const t = e.type;
                                if ("submit" === t || "button" === t || "reset" === t || "checkbox" === t || "radio" === t) return !0
                            }
                            return !1
                        }(t) || 13 === o || 32 === o || 9 === o) && ("form" in t || t.isContentEditable)
                }
                return !1
            }
        },
        914929(e, t, o) {
            o.d(t, {
                announceDialogLifecycle: () => r,
                initDialogLifecycleHandler: () => s
            });
            const n = "uikit-dialog-lifecycle";

            function s(e, t) {
                e.addEventListener(n, e => t(e.detail))
            }

            function r(e, t, o) {
                e.dispatchEvent(new CustomEvent(n, {
                    detail: {
                        dialogId: t,
                        phase: o
                    }
                }))
            }
        },
        780909(e, t, o) {
            o.d(t, {
                isMobileAppPage: () => r,
                setMobileAppPageFlag: () => s
            });
            let n = !1;

            function s(e) {
                n = e
            }

            function r() {
                return n
            }
        },
        917265(e, t, o) {
            o.d(t, {
                initModalScrollLockHandler: () => r,
                releaseModalScrollLock: () => a,
                requestModalScrollLock: () => i
            });
            const n = "modal-scroll-lock-request",
                s = "modal-scroll-lock-release";

            function r(e, t, o) {
                e.addEventListener(n, () => t()), e.addEventListener(s, () => o())
            }

            function i(e) {
                e.dispatchEvent(new CustomEvent(n))
            }

            function a(e) {
                e.dispatchEvent(new CustomEvent(s))
            }
        },
        435920(e, t, o) {
            o.d(t, {
                FOCUS_TRAP_DATA_ATTRIBUTE: () => n
            });
            const n = "data-focus-trap"
        },
        448907(e, t, o) {
            o.d(t, {
                getFirstDescendant: () => r,
                getLastDescendant: () => i,
                getPreviousNonParent: () => a,
                getSelectorTreeWalker: () => s
            });
            var n = o(342126);
            const s = (e = document.documentElement, t) => document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, (e => t => {
                if (1 !== t.nodeType) return NodeFilter.FILTER_SKIP;
                const o = t;
                return (0, n.isInertRoot)(o) ? NodeFilter.FILTER_REJECT : (0, n.isVisibilityVisible)(o) && o.matches(e) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            })(t));

            function r(e) {
                return e.currentNode = e.root, e.nextNode()
            }

            function i(e) {
                for (e.currentNode = e.root; null !== e.lastChild(););
                return e.currentNode === e.root ? null : e.currentNode
            }

            function a(e) {
                const t = e.currentNode;
                let o = e.previousNode();
                for (; o && o.contains(t);) o = e.previousNode();
                return o
            }
        }
    }
]);