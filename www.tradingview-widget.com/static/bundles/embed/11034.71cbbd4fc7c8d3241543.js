(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [11034], {
        172751(e, t, n) {
            "use strict";
            (0, n(835936).setClasses)()
        },
        190538(e, t, n) {
            "use strict";
            var o = n(960048),
                i = n(117746),
                r = n(76475),
                s = n(102352),
                a = n(525634),
                c = n(858497),
                E = n(89627),
                _ = n(48580);
            const d = (0, _.getLogger)("Common.Evercookie");
            n(53051);
            const u = new window.evercookie({
                    domain: (0, c.isProd)() ? ".tradingview.com" : location.hostname,
                    lso: !1
                }),
                l = (0, _.getLogger)("Common.Evercookie");
            window.TradingView = window.TradingView || {};
            const S = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
            class T {
                _isEcNotAvailable() {
                    return (0, a.onWidget)() || !window.user
                }
                _getLocalEcUid() {
                    return new Promise(e => {
                        u.get(this._cookieName, t => {
                            e(t)
                        })
                    })
                }
                _getEcUids() {
                    return new Promise((e, t) => {
                        let n;
                        this._getLocalEcUid().then(e => (n = e, function(e) {
                            return new Promise((t, n) => {
                                const o = new FormData;
                                e && o.append("local_ecuid", e), (0, r.fetch)("/accounts/get-ecuid/", {
                                    body: o,
                                    credentials: "include",
                                    method: "POST"
                                }).then(e => {
                                    if (e.ok) return e.json().catch(e => {
                                        d.logWarn(`Error in reponse.json() of /accounts/get-ecuid/. User: ${window.user.username} (${window.user.id})\nActual error: ${e}`)
                                    });
                                    throw new Error("Unable to get remote ecuids. Response was not OK")
                                }).then(e => {
                                    t(e)
                                }).catch(e => {
                                    n(e)
                                })
                            })
                        }(e))).then(t => {
                            if (void 0 === t) throw new Error(`getRemoteEcUids() returned no response. User: ${window.user.username} (${window.user.id})`);
                            e({
                                localEcUid: n,
                                remoteEcUids: t.ecuids
                            })
                        }).catch(e => {
                            t(e)
                        })
                    })
                }
                constructor() {
                    this._cookieName = "tv_ecuid", this._env = null, this.check = () => {
                        if (this._isEcNotAvailable() || E.TVLocalStorage.getItem("_tv_ec_ignore_username") === window.user.username) return;
                        const e = window.user.id;
                        this._getEcUids().catch(e => {
                            l.logWarn(`Error thrown inside getEcUids(). Leave evercookie data untouched. User: ${window.user.username} (${window.user.id})\nActual error: ${e}`)
                        }).then(t => {
                            if (void 0 === t) return void l.logWarn(`getEcUids() returned no data. Leave evercookie data untouched. User: ${window.user.username} (${window.user.id})`);
                            let o = t.localEcUid;
                            const i = t.remoteEcUids;
                            o && S.test(o) || (o = (0, s.guid)(), u.set(this._cookieName, o));
                            const a = t => {
                                t.subscription_canceled && Promise.all([n.e(49380), n.e(97941), n.e(3785), n.e(63619), n.e(9187), n.e(85183), n.e(91951), n.e(48027)]).then(n.bind(n, 743097)).then(e => e.createTrialCanceledDialog()), e === window.user.id && t.is_suspicious ? E.TVLocalStorage.setItem("is_suspicious", "1") : E.TVLocalStorage.removeItem("is_suspicious")
                            };
                            i && 0 !== i.length && -1 !== i.indexOf(o) || e !== window.user.id || function(e) {
                                const t = new FormData;
                                return t.append("ecuid", e), (0, r.fetch)("/accounts/set-ecuid/", {
                                    body: t,
                                    credentials: "include",
                                    method: "POST"
                                }).then(e => {
                                    if (e.ok) return e.json().catch(e => {
                                        d.logWarn(`Error in reponse.json() of /accounts/set-ecuid/. User: ${window.user.username} (${window.user.id})\nActual error: ${e}`)
                                    });
                                    throw new Error("Unable to set remote ecuids. Response was not OK")
                                })
                            }(o).then(a)
                        }).catch(e => {
                            l.logError(e.message + ` User: ${window.user.username} (${window.user.id})`)
                        })
                    }, this._isEcNotAvailable() || (this._env = (0, c.environment)(), (0,
                        c.isDebug)() && (this._cookieName += "_" + this._env))
                }
            }
            var A = n(857533),
                R = n(13359),
                I = n(897222),
                g = n(176584),
                O = n(178674),
                w = n(236390),
                N = n(350538),
                C = n(88811),
                L = n(307607),
                m = n(705579);

            function f() {
                const e = window.user.pro_plan;
                return e && e !== N.ProPlans.Free ? e : void 0
            }
            var h = n(86854),
                p = n(375349);
            var D = n(552173),
                P = n(508956),
                v = n(156824),
                U = n(741734);

            function M(e, t = "x") {
                let n = !1;
                return "x" !== t && "both" !== t || (n = n || e.offsetWidth < e.scrollWidth), "y" !== t && "both" !== t || (n = n || e.offsetHeight < e.scrollHeight), n
            }

            function b(e, t = "x") {
                for (const n of Array.from(e.children))
                    if (n instanceof HTMLElement && (M(n, t) || b(n, t))) return !0;
                return !1
            }

            function y(e) {
                let t = "x";
                return e.matches(".apply-overflow-tooltip--direction_both") ? t = "both" : e.matches(".apply-overflow-tooltip--direction_y") && (t = "y"), t
            }

            function V(e) {
                const t = e.getAttribute("data-overflow-tooltip-html");
                if (t) return {
                    type: "html",
                    data: t
                };
                const n = e.getAttribute("data-overflow-tooltip-text");
                if (n) return {
                    type: "text",
                    data: n
                };
                if (e.matches ? .(".apply-overflow-tooltip--allow-text")) {
                    return {
                        type: "text",
                        data: e.textContent || ""
                    }
                }
                const o = Array.from(e.childNodes).reduce((e, t) => (t.nodeType === Node.TEXT_NODE && e.push(t.textContent || ""), e), []).join("").trim();
                return o ? {
                    type: "text",
                    data: o
                } : {
                    type: "none"
                }
            }

            function H(e, t) {
                let n = !1;
                const o = e.children;
                for (let e = 0; e < o.length; e++) {
                    const i = o[e];
                    if (i instanceof HTMLElement && M(i, t)) {
                        n = !0;
                        break
                    }
                }
                return n
            }

            function F(e) {
                const t = e.target;
                if (t instanceof HTMLElement && (t.matches(".apply-overflow-tooltip-focus") || t.querySelector(".apply-overflow-tooltip-focus"))) {
                    const e = t.matches(".apply-overflow-tooltip") ? t : t.querySelector(".apply-overflow-tooltip"),
                        n = y(e);
                    if (e.matches(".apply-overflow-tooltip--check-children-recursively")) {
                        if (!b(e, n)) return
                    } else if (e.matches(".apply-overflow-tooltip--check-children")) {
                        if (!H(e, n)) return
                    } else if (!M(e, n)) return;
                    (0, v.showOnElement)(t, {
                        content: V(e)
                    });
                    const o = () => {
                        (0, v.hide)(), t.removeEventListener("blur", o), t.removeEventListener("active-descendant-blur", o)
                    };
                    t.addEventListener("blur", o), t.addEventListener("active-descendant-blur", o)
                }
            }(0, U.whenDocumentReady)(() => {
                document.addEventListener("mouseenter", e => {
                    const t = e.target;
                    if (t instanceof HTMLElement && t.matches(".apply-overflow-tooltip")) {
                        const e = y(t);
                        if (t.matches(".apply-overflow-tooltip--check-children-recursively")) {
                            if (!b(t, e)) return
                        } else if (t.matches(".apply-overflow-tooltip--check-children")) {
                            if (!H(t, e)) return
                        } else if (!M(t, e)) return;
                        (0, v.showOnElement)(t, {
                            content: V(t)
                        });
                        const n = () => {
                            (0, v.hide)(), ["mouseleave", "mousedown"].forEach(e => t.removeEventListener(e, n))
                        };
                        ["mouseleave", "mousedown"].forEach(e => t.addEventListener(e, n))
                    }
                }, !0), document.addEventListener("focus", F, !0), document.addEventListener("active-descendant-focus", F, !0)
            });
            var k = n(722938),
                G = n(441035),
                B = n(407584);

            function $(e) {
                let t, n = !1;
                return () => (n || (n = !0, t = e()), t)
            }
            var W = n(435920),
                Y = n(342126),
                K = n(448907);
            const X = (e = document.documentElement) => (0, K.getSelectorTreeWalker)(e, Y.FOCUSABLE_SELECTOR);
            const x = `[${W.FOCUS_TRAP_DATA_ATTRIBUTE}="true"]`;
            class j {
                destroy() {
                    document.documentElement.removeEventListener("focus", this._handleFocus, {
                            capture: !0
                        }),
                        document.documentElement.removeEventListener("keydown", this._handleKeyDown, {
                            capture: !0
                        }), document.documentElement.removeEventListener("mousedown", this._handleMouseDown, {
                            capture: !0
                        })
                }
                _findDeepestFocusTrapElement(e) {
                    const t = e.querySelectorAll(x);
                    let n = null,
                        o = -1;
                    return t.forEach(t => {
                        const i = this._calculateParentCount(t, e);
                        i > o && (o = i, n = t)
                    }), n
                }
                _calculateParentCount(e, t) {
                    let n = 0,
                        o = e.parentElement;
                    for (; o && o !== t;) "true" === o.getAttribute(W.FOCUS_TRAP_DATA_ATTRIBUTE) && n++, o = o.parentElement;
                    return n
                }
                constructor() {
                    this._handleMouseDown = () => {
                        this._forwardTab = void 0
                    }, this._handleKeyDown = e => {
                        this._forwardTab = void 0, [9, p.Modifiers.Shift + 9].includes((0, p.hashFromEvent)(e)) && (this._forwardTab = !e.shiftKey)
                    }, this._handleFocus = e => {
                        const t = e.target;
                        if (void 0 === this._forwardTab || !(t instanceof HTMLElement)) return;
                        const n = this._findDeepestFocusTrapElement(document.documentElement);
                        if (!(n instanceof HTMLElement) || !n || n.contains(t)) return;
                        e.preventDefault(), e.stopPropagation(), t.blur();
                        const o = n.compareDocumentPosition(t);
                        if (o & Node.DOCUMENT_POSITION_PRECEDING || o & Node.DOCUMENT_POSITION_FOLLOWING) {
                            const e = this._forwardTab ? z(n) : z(n, !0);
                            e instanceof HTMLElement && e.focus()
                        }
                    }, document.documentElement.addEventListener("focus", this._handleFocus, {
                        capture: !0
                    }), document.documentElement.addEventListener("keydown", this._handleKeyDown, {
                        capture: !0
                    }), document.documentElement.addEventListener("mousedown", this._handleMouseDown, {
                        capture: !0
                    })
                }
            }
            const q = $(() => new j);

            function z(e, t) {
                return t ? function(e) {
                    const t = X(e);
                    return (0, K.getLastDescendant)(t)
                }(e) : function(e) {
                    const t = X(e);
                    return (0, K.getFirstDescendant)(t)
                }(e)
            }
            const Z = $(() => {
                q()
            });
            var J = n(823034);
            const Q = [/^\/chart\//, /^\/share-your-love\//, /^\/pine\//];
            const ee = {
                switchAccount: e => {
                    n.e(88305).then(n.bind(n, 153658)).then(t => t.switchAccount(e))
                },
                hasPendingSwitch: n(745356).hasPendingAccountSwitch
            };
            var te = n(799935),
                ne = n(534230),
                oe = n(333005),
                ie = n(975534),
                re = n(478079),
                se = n(149959),
                ae = n(53229);
            (0, h.registerWindow)(window), ae.ActionGroup.setMatchedHotkeyHandler(e => {
                (0, i.trackEvent)("Keyboard Shortcuts", (0, p.humanReadableHash)(e))
            });
            n(778026);
            let ce, Ee;

            function _e() {
                if ((0, D.getInitDataField)("lfs")) {
                    const e = document.getElementsByClassName("js-admin-warning")[0];
                    document.body.removeChild(e)
                }
                Q.some(e => e.test(window.location.pathname)) || window.location.reload()
            }

            function de(e) {
                window.user = (0, B.deepExtend)({}, e), window.TradingView.changeLoginState(!0)
            }

            function ue(e) {
                {
                    const e = document.documentElement;
                    e.classList.toggle("is-authenticated", window.is_authenticated), e.classList.toggle("is-not-authenticated", !window.is_authenticated)
                }
                G.sync(window.user.settings), window.is_authenticated ? (e && !1 !== window.user.profile_data_filled || void 0 === Ee || Ee.check(), e || (Promise.all([n.e(71237), n.e(11951), n.e(91951), n.e(64632)]).then(n.bind(n, 71986)).then(e => e.offerButtonLoginStateChangeInit()), (0, a.onGoPro)() && window.location.reload()), !1 === window.user.profile_data_filled && ((0, a.checkPageType)("mobile") || (0, I.isOnMobileAppPage)("any") || window.location.pathname.startsWith("/privacy-policy") || window.location.pathname.startsWith("/policies") || (0,
                    U.whenDocumentReady)(() => {
                    (0, A.showSignModal)({
                        mode: "create-account",
                        onUnmountEvent: () => {
                            window.user.social_registration ? (n.e(42402).then(n.bind(n, 485236)).then(({
                                registrationEvent: e
                            }) => {
                                e("Social")
                            }), (0, ne.trackGTagAdsEvent)(ne.GTagEvent.RegistrationCompleted), (0, oe.trackTwitterEvent)(oe.TwitterEvent.RegistrationCompleted), delete window.user.social_registration) : o.TVXWindowEvents.emit("loginStateChange", JSON.stringify({
                                is_authenticated: window.is_authenticated,
                                user: window.user
                            }))
                        }
                    })
                }, !0), (0, ie.trackCmEvent)(ie.CmEvent.RegistrationCompleted), (0, i.trackEvent)("Conversion", "First login"), delete window.user.profile_data_filled), re.availableOffers.runOrUpdate(() => {
                    window.TradingView.setTrialAvailiable((0, se.isTrialAvailableForUser)(window.user, window.is_authenticated))
                })) : re.availableOffers.runOrUpdate(e => {
                    Object.keys(e).forEach(t => {
                        const n = t;
                        e[n].available_for_anons || delete e[n]
                    }), window.user = {
                        username: "Guest",
                        available_offers: e
                    }, E.TVLocalStorage.removeItem("trial_availiable")
                })
            }
            ce = window.loginStateChange ? window.loginStateChange : window.loginStateChange = new k.Delegate, ce.subscribe(null, ue), (0, h.createGroup)({
                    desc: "Support"
                }).add({
                    desc: "Open",
                    hotkey: p.Modifiers.Mod + 191,
                    handler: () => (0, w.showSupportDialog)({
                        initialState: "shortcuts"
                    })
                }),
                function() {
                    const e = () => ({
                        pro_plan: f(),
                        subscription_state: (0, C.isPaidPro)(window.user) ? m.SubscriptionState.IsPro : void 0
                    });
                    (0, O.waitServiceRegistered)(L.SUPPORT_TICKET_DATA_COLLECTORS).then(t => {
                        t.register(e)
                    })
                }(), (0, O.registerService)(g.SUPPORT_SOLUTION_OPENER_SERVICE, {
                    openSolution: e => {
                        (0, w.showSupportDialog)(e)
                    }
                }), o.TVXWindowEvents.on("loginStateChange", e => {
                    const t = JSON.parse(e);
                    window.user = t.user, window.is_authenticated = !!t.is_authenticated, ce.fire()
                }), o.TVXWindowEvents.on("signOut", () => {
                    _e()
                }), (() => {
                    const e = "user-obj-changed",
                        t = {};
                    window.crossTabSyncUserAttr = t => {
                        const n = {};
                        t instanceof Array ? t.forEach(e => {
                            n[e] = window.user[e]
                        }) : n[t] = window.user[t], o.TVXWindowEvents.emit(e, JSON.stringify(n))
                    }, o.TVXWindowEvents.on(e, e => {
                        const n = JSON.parse(e);
                        let o;
                        for (o in n)
                            if (n.hasOwnProperty(o)) {
                                window.user[o] = n[o];
                                (t[o] || []).forEach(e => {
                                    e.fire(n[o])
                                })
                            }
                    })
                })(), window.TradingView.changeLoginState = e => {
                    window.is_authenticated = !!e, o.TVXWindowEvents.emit("loginStateChange", JSON.stringify({
                        is_authenticated: window.is_authenticated,
                        user: window.user
                    })), window.is_authenticated && P.emit(R.GLOBAL_EVENT_SIGN_IN_SUCCESS), ce.fire()
                }, window.loginUser = de, window.addEventListener("storage", e => {
                    "login_user" === e.key && null !== e.newValue && de(JSON.parse(e.newValue))
                }), window.TradingView.signOut = () => {
                    const e = { ...window.user
                    };
                    (0, r.fetch)("/accounts/logout/", {
                        method: "POST",
                        headers: {
                            accept: "html"
                        },
                        credentials: "same-origin"
                    }).then(() => {
                        window.TradingView.changeLoginState(!1), o.TVXWindowEvents.emit("signOut"), _e()
                    }).catch(() => {
                        window.user = e, window.TradingView.changeLoginState(!0)
                    })
                }, Ee = new T, window.loginRequiredDelegate = new k.Delegate, window.runOrSignIn = (e, t) => {
                    t || (t = {});
                    const n = [];
                    t.paidAccountCheck && n.push(() => (0, te.paidAccountCheck)({
                            successButtonText: t.paidAccountSuccessButtonText,
                            switchAccountService: ee
                        })),
                        window.is_authenticated ? n.reduce((e, t) => e.then(t), Promise.resolve()).then(e).catch(() => {}) : (0, A.showSignModal)({
                            source: t.source,
                            sourceMeta: t.sourceMeta,
                            feature: t.feature,
                            mode: t.mode,
                            signinSuccess: e,
                            startTrial: t.startTrial,
                            onMountEvent: t.onMountEvent,
                            onUnmountEvent: t.onUnmountEvent,
                            username: t.username,
                            dontCloseOnEsc: t.dontCloseOnEsc
                        })
                }, window.is_authenticated && o.TVXWindowEvents.on("user-status-declared", e => {
                    window.user.declared_status = e
                }), window.onLoginStateChange = ue, window.TradingView.setTrialAvailiable = e => {
                    E.TVLocalStorage.setItem("trial_availiable", e ? "1" : "0")
                }, Z(), (0, J.initMouseClickAutoBlurHandler)()
        },
        767016(e, t, n) {
            "use strict";
            var o = n(857533),
                i = n(600170),
                r = n(958179);
            window.TVDialogs = {
                showSignInDialog: e => (0, o.showSignModal)(e),
                showGoProDialog: e => {
                    (0, i.openWall)(r.PAYWALL_KIND, e)
                }
            }
        },
        286915() {
            "use strict";

            function e(e) {
                if (e instanceof Error) return e.stack || e.message;
                try {
                    return e.outerHTML.slice(0, 1024)
                } catch {}
                try {
                    if (void 0 !== e) return JSON.stringify(e).slice(0, 1024)
                } catch {}
                return String(e)
            }

            function t(e) {
                if (!e) return null;
                try {
                    return new URL(e)
                } catch {
                    return null
                }
            }
            window.__tv_js_errors || (window.__tv_js_errors = []), window.addEventListener("error", t => {
                const n = (new Date).toISOString();
                window.__tv_js_errors.push(`${n} ${t.message||"JS error"}. ${t.filename||"<unknown url>"}, line ${t.lineno}, col ${t.colno}.\nError: ${e(t.error)}`)
            }, !1), window.addEventListener("unhandledrejection", t => {
                const n = (new Date).toISOString();
                window.__tv_js_errors.push(`${n} Unhandled rejection.\nReason: ${e(t.reason)}`)
            }, !1), document.addEventListener("securitypolicyviolation", n => {
                if (function(e, n) {
                        const o = t(e),
                            i = t(n);
                        return !(!o || !i) && "https:" === o.protocol && "https:" === i.protocol && "securepubads.g.doubleclick.net" === o.hostname && /^adservice\.google\.[a-z.]+$/i.test(i.hostname)
                    }(n.sourceFile, n.blockedURI)) return;
                const o = (new Date).toISOString(),
                    i = "report" === n.disposition ? "CSP report-only" : "CSP violation";
                window.__tv_js_errors.push(`${o} ${i}: ${n.violatedDirective||n.effectiveDirective}. ${n.sourceFile||"<unknown url>"}, line ${n.lineNumber}, col ${n.columnNumber}.\nBlocked URI: ${n.blockedURI}\nSample: ${n.sample}\nTarget: ${e(n.target)}`)
            }, !1)
        },
        683008(e, t, n) {
            "use strict";
            var o = n(48580),
                i = n(89627);
            const r = globalThis;

            function s(e, t) {
                r[e] = t
            }
            const a = "tv.logger.loglevel",
                c = "tv.logger.logHighRate",
                E = (0, o.getLogger)("logger");

            function _() {
                try {
                    i.TVLocalStorage.setItem(c, String((0, o.isHighRateEnabled)())), i.TVLocalStorage.setItem(a, String((0, o.getLogLevel)()))
                } catch (e) {
                    E.logWarn(`Cannot save logger state (level: ${(0,o.getLogLevel)()}, high-rate: ${(0,o.isHighRateEnabled)()}) to localStorage: ${e.message}`)
                }
            }
            s("lget", o.getLogHistory), s("lon", (e, t) => {
                    E.logNormal("Debug logging enabled"), (0, o.loggingOn)(e, t), _()
                }), s("loff", () => {
                    E.logInfo("Debug logging disabled"), (0, o.loggingOff)(), _()
                }), s("llevel", e => {
                    E.logInfo("Changed logging level"), (0, o.setLogLevel)(e), _()
                }),
                function() {
                    const e = "true" === i.TVLocalStorage.getItem(c);
                    (0, o.setHighRateStatus)(e);
                    let t = parseInt(i.TVLocalStorage.getItem(a) || "");
                    Number.isNaN(t) && (t = o.LOGLEVEL.WARNING), (0, o.setLogLevel)(t),
                        E.logNormal(`Init with settings - level: ${(0,o.getLogLevel)()}, high-rate: ${(0,o.isHighRateEnabled)()}`)
                }(), E.logNormal(`Sync logger and perf times, now is ${performance.now()}`)
        },
        192469() {
            window.TradingView = window.TradingView || {}
        },
        648915(e, t, n) {
            "use strict";
            n.d(t, {
                adConsentParams: () => i,
                adwordsAnalyticsEnabled: () => a,
                createImage: () => r,
                marketingAnalyticsEnabled: () => s
            });
            var o = n(153855);

            function i(e) {
                const t = e ? "granted" : "denied";
                return {
                    ad_storage: t,
                    ad_user_data: t,
                    ad_personalization: t
                }
            }

            function r(e) {
                const t = document.createElement("img");
                return t.src = e, t
            }

            function s() {
                return (0, o.isFeatureEnabled)("marketing-analytics")
            }

            function a() {
                return (0, o.isFeatureEnabled)("adwords-analytics")
            }
        },
        975534(e, t, n) {
            "use strict";
            n.d(t, {
                CmEvent: () => o,
                trackCmEvent: () => E
            });
            var o = function(e) {
                    return e.PageView = "pageView", e.AboutVisit = "aboutVisit", e.RegistrationCompleted = "registrationCompleted", e.TrialSignUp = "trialSignUp", e.PaidPlanAcquired = "paidPlanAcquired", e
                }({}),
                i = n(648915);
            var r = n(759898);
            const s = {
                [o.PageView]: {
                    type: "wcount",
                    cat: "visit"
                },
                [o.AboutVisit]: {
                    type: "wcount",
                    cat: "tradi00"
                },
                [o.RegistrationCompleted]: {
                    type: "wcount",
                    cat: "tradi000"
                },
                [o.TrialSignUp]: {
                    type: "wcount",
                    cat: "tradi001"
                },
                [o.PaidPlanAcquired]: {
                    type: "wsales",
                    cat: "tradi0"
                }
            };

            function a() {
                return function(e = "_sp_") {
                    const t = new RegExp(e + "id\\.[a-f0-9]+=([^;]+);?"),
                        n = document.cookie.match(t);
                    return n && n[1] ? n[1].split(".")[0] : ""
                }()
            }

            function c(e, t) {
                return e && null != t.transactionId ? t.transactionId : `${Date.now()}${Math.floor(1e9*Math.random())}`
            }

            function E(e, t = {}) {
                r.cookieSettingsReady.promise.then(() => {
                    (0, r.getCookieSetting)(r.CookieSettings.Advertising) && (0, i.createImage)(function(e, t = {}) {
                        const {
                            type: n,
                            cat: o
                        } = s[e], i = "wsales" === n, r = i ? function(e) {
                            let t = "qty=1;";
                            return null != e.value && (t += `cost=${e.value};`), t
                        }(t) : "";
                        return `https://ad.doubleclick.net/ddm/activity/src=13919399;type=${n};cat=${o};${r}${[`u27=${a()}`,`u28=${window.user.id}`,"dc_lat=","dc_rdid=","tag_for_child_directed_treatment=","tfua=","npa="].join(";")};ord=${c(i,t)}?`
                    }(e, t))
                })
            }
        },
        534230(e, t, n) {
            "use strict";
            n.d(t, {
                GTagEvent: () => o,
                trackGTagAdsEvent: () => I
            });
            var o = function(e) {
                    return e.PageView = "kwnRCP6AwqsBEOTvvuED", e.TrialSignUp = "6_gCCOyejsACEK3sq6gB", e.RegistrationCompleted = "JzYhCIOr578CEK3sq6gB", e.PaidPlanAcquired = "ca8iCNrG578CEK3sq6gB", e
                }({}),
                i = n(508956),
                r = n(759898),
                s = n(897222),
                a = n(349919),
                c = n(76295),
                E = n(756067),
                _ = n(552173),
                d = n(648915),
                u = n(296851);
            let l = !1,
                S = !1;

            function T(e) {
                (0, u.gtag)("set", {
                    restricted_data_processing: e
                })
            }

            function A() {
                return (0, s.isOnMobileAppPage)("any") || E.isIOS || (0, c.isSymphonyEmbed)() || (0, a.isDesktopApp)()
            }

            function R(e) {
                return !(!e || A()) && ((0, u.ensureGtagBootstrap)(e), S || ((0, u.gtag)("consent", "default", (0, d.adConsentParams)((0, r.getCookieSetting)(r.CookieSettings.Advertising))), T(!(0, r.getCookieSetting)(r.CookieSettings.Advertising)), i.subscribe(r.cookieSettingsChangeEvent, (e, t) => {
                    e === r.CookieSettings.Advertising && ((0, u.gtag)("consent", "update", (0, d.adConsentParams)(t)), T(!t))
                }, null), S = !0), !0)
            }

            function I(e, t = {}) {
                if (function() {
                        if (l || !(0, d.adwordsAnalyticsEnabled)() || A()) return;
                        const e = (0,
                            _.getInitDataField)("gadwId");
                        e && R(e) && (l = !0, (0, u.gtag)("config", e))
                    }(), !l) return;
                const n = (0, _.getInitDataField)("gadwId");
                (0, u.gtag)("event", "conversion", {
                    send_to: `${n}/${e}`,
                    user_id: window.user.id,
                    ...t
                })
            }
        },
        333005(e, t, n) {
            "use strict";
            n.d(t, {
                TwitterEvent: () => o,
                trackTwitterEvent: () => s
            });
            var o = function(e) {
                    return e.SiteVisit = "o2eg2", e.TrialSignUp = "o1wjo", e.RegistrationCompleted = "o1wjq", e.PaidPlanAcquired = "o1wjr", e
                }({}),
                i = n(648915),
                r = n(759898);

            function s(e) {
                r.cookieSettingsReady.promise.then(() => {
                    (0, i.marketingAnalyticsEnabled)() && (0, r.getCookieSetting)(r.CookieSettings.Advertising) && (e => [`https://analytics.twitter.com/i/adsct?txn_id=${e}&p_id=Twitter&tw_sale_amount=0&tw_order_quantity=0`, `https://t.co/i/adsct?txn_id=${e}&p_id=Twitter&tw_sale_amount=0&tw_order_quantity=0"`])(e).map(i.createImage)
                })
            }
        },
        759898(e, t, n) {
            "use strict";
            n.d(t, {
                CookieSettings: () => o,
                cookieSettingsChangeEvent: () => E,
                cookieSettingsReady: () => _,
                getCookieSetting: () => f
            });
            var o = function(e) {
                    return e.Analytics = "analytics", e.Advertising = "advertising", e
                }({}),
                i = n(508956),
                r = n(227406),
                s = n(89627),
                a = n(858497),
                c = n(166090);
            const E = "cookie_settings_changed",
                _ = (0, r.createDeferredPromise)(),
                d = window.location.hostname.split("."),
                u = (0, a.isLocal)() ? "" : "." + d.slice(1, d.length).join("."),
                l = "cookieBanner",
                S = (0, a.isProd)() ? "cookiePrivacyPreferenceBannerProduction" : "cookiePrivacyPreferenceBannerLocal",
                T = "accepted",
                A = "notApplicable",
                R = "reject",
                I = "cookiesSettings",
                g = "localCookiesSettings",
                O = "cookiePrivacyPreferenceBanner",
                w = {
                    [o.Analytics]: !1,
                    [o.Advertising]: !1
                };

            function N() {
                return s.TVLocalStorage.removeItem(l)
            }! function() {
                const e = c.get((0, a.isProd)() ? I : g),
                    t = s.TVLocalStorage.getItem(O),
                    n = s.TVLocalStorage.getItem(I);
                if (e) {
                    t && n && (h(), s.TVLocalStorage.removeItem(I)), C(l) && N();
                    try {
                        const t = JSON.parse(e);
                        w[o.Analytics] = t ? .[o.Analytics] || !1, w[o.Advertising] = t ? .[o.Advertising] || !1
                    } catch {}
                } else if (C(l) && (m(o.Analytics, !0), m(o.Advertising, !0), L(T), N()), t && n) {
                    const e = JSON.parse(n);
                    L(t), m(o.Analytics, e ? .[o.Analytics]), m(o.Advertising, e ? .[o.Advertising]), h(), s.TVLocalStorage.removeItem(I)
                }
            }();
            (0, a.isProd)();

            function C(e) {
                return [T, A, R].includes(s.TVLocalStorage.getItem(e) ? ? "")
            }

            function L(e) {
                c.set(S, e, 3653, "/", u)
            }

            function m(e, t) {
                w[e] = t, c.set((0, a.isProd)() ? I : g, JSON.stringify(w), 3653, "/", u), i.emit(E, e, t)
            }

            function f(e) {
                return w[e]
            }

            function h() {
                return s.TVLocalStorage.removeItem(O)
            }
        },
        858497(e, t, n) {
            "use strict";
            n.d(t, {
                environment: () => i,
                isDebug: () => a,
                isLocal: () => r,
                isProd: () => s
            });
            const o = new Set(["battle", "staging", "test", "local"]);

            function i() {
                const e = globalThis.environment;
                return function(e) {
                    o.has(e) || console.warn("Invalid environment " + e)
                }(e), e
            }

            function r() {
                return "local" === i()
            }

            function s() {
                return "battle" === i()
            }

            function a() {
                return !s()
            }
        },
        525634(e, t, n) {
            "use strict";
            n.d(t, {
                checkPageType: () => r,
                onGoPro: () => s,
                onWidget: () => i
            });
            const o = new Map;

            function i() {
                const e = window.location.pathname,
                    t = window.location.host,
                    n = `${t}${e}`;
                return o.has(n) || o.set(n, function(e, t) {
                    const n = ["^widget-docs"];
                    for (const e of n)
                        if (new RegExp(e).test(t)) return !0;
                    const o = ["^widgetembed/?$", "^cmewidgetembed/?$", "^([0-9a-zA-Z-]+)/widgetembed/?$", "^([0-9a-zA-Z-]+)/widgetstatic/?$", "^([0-9a-zA-Z-]+)?/?mediumwidgetembed/?$", "^telegram/chart/?$", "^embed/([0-9a-zA-Z]{8})/?$", "^widgetpopup/?$", "^extension/?$", "^idea-popup/?$", "^hotlistswidgetembed/?$", "^([0-9a-zA-Z-]+)/hotlistswidgetembed/?$", "^marketoverviewwidgetembed/?$", "^([0-9a-zA-Z-]+)/marketoverviewwidgetembed/?$", "^eventswidgetembed/?$", "^tickerswidgetembed/?$", "^forexcrossrateswidgetembed/?$", "^forexheatmapwidgetembed/?$", "^marketquoteswidgetembed/?$", "^screenerwidget/?$", "^cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/cryptomktscreenerwidget/?$", "^([0-9a-zA-Z-]+)/marketquoteswidgetembed/?$", "^technical-analysis-widget-embed/$", "^singlequotewidgetembed/?$", "^([0-9a-zA-Z-]+)/singlequotewidgetembed/?$", "^embed-widget/([0-9a-zA-Z-]+)/(([0-9a-zA-Z-]+)/)?$", "^widget-docs/([0-9a-zA-Z-]+)/([0-9a-zA-Z-/]+)?$"],
                        i = e.replace(/^\//, "");
                    let r;
                    for (let e = o.length - 1; e >= 0; e--)
                        if (r = new RegExp(o[e]), r.test(i)) return !0;
                    return !1
                }(e, t)), o.get(n) ? ? !1
            }

            function r(e) {
                return new URLSearchParams(window.location.search).get("page_type") === e
            }

            function s() {
                return "/pricing/" === window.location.pathname
            }
        },
        76295(e, t, n) {
            "use strict";

            function o() {
                return Boolean(window.TradingView ? .isSymphony)
            }
            n.d(t, {
                isSymphonyEmbed: () => o
            })
        },
        13359(e, t, n) {
            "use strict";
            n.d(t, {
                GLOBAL_EVENT_SIGN_IN_SUCCESS: () => o,
                signupSource: () => i,
                signupSourceMeta: () => r
            });
            const o = "GLOBAL_EVENT_SIGN_IN_SUCCESS",
                i = "signupSource",
                r = "signupSourceMeta"
        },
        745356(e, t, n) {
            "use strict";
            n.d(t, {
                PENDING_ACCOUNT_SWITCH_KEY: () => o,
                hasPendingAccountSwitch: () => i
            });
            const o = "pending_account_switch";

            function i() {
                try {
                    return null !== window.sessionStorage.getItem(o)
                } catch {
                    return !1
                }
            }
        },
        799935(e, t, n) {
            "use strict";
            n.d(t, {
                paidAccountCheck: () => s
            });
            var o = n(89627),
                i = n(76295);
            const r = (0, n(48580).getLogger)("PaidAccountCheck");
            async function s(e) {
                const t = window.user,
                    s = o.TVLocalStorage.getItem("previous_username");
                if (t && window.is_authenticated && !t.is_pro && s && !(0, i.isSymphonyEmbed)()) {
                    const {
                        getProfile: t
                    } = await n.e(3961).then(n.bind(n, 16372));
                    try {
                        const o = await t(s);
                        if (Boolean(o.pro_plan)) {
                            if (e.onlyCheck) return s; {
                                const {
                                    showWrongAccountDialog: t
                                } = await Promise.all([n.e(61470), n.e(97941), n.e(91335), n.e(20127), n.e(36771), n.e(3785), n.e(56259), n.e(57817), n.e(26369), n.e(78182), n.e(91951), n.e(56438), n.e(69881)]).then(n.bind(n, 397494)), {
                                    isNeedCancelButton: o,
                                    successButtonText: i,
                                    switchAccountService: r
                                } = e;
                                return t({
                                    userName: s,
                                    isNeedCancelButton: o,
                                    successButtonText: i,
                                    switchAccountService: r
                                })
                            }
                        }
                    } catch (e) {
                        r.logError(e.message)
                    }
                }
                return !1
            }
        },
        898341(e, t, n) {
            "use strict";
            n.d(t, {
                OFFERS: () => o
            });
            const o = {
                trial: "trial",
                early_access: "early_access",
                early_bird_free: "early_bird_free",
                black_friday: "black_friday",
                cyber_monday: "cyber_monday",
                custom_discount: "custom_discount",
                longer_cycle: "longer_cycle",
                upgrade: "upgrade",
                extend: "extend",
                last_chance: "last_chance",
                one_usd: "one_usd",
                one_usd_yearly: "one_usd_yearly",
                three_months: "three_months",
                unsubscribe: "unsubscribe",
                six_months: "six_months",
                coupon: "coupon"
            }
        },
        173067(e, t, n) {
            "use strict";
            n.d(t, {
                ProductFeatures: () => o,
                UNLIMITED_FEATURE_LIMIT: () => i
            });
            var o = function(e) {
                return e.DISABLE_ON_TRIAL = "disable_on_trial", e.CUSTOM_INTERVALS = "CUSTOM_INTERVALS", e.CHART_STORAGE = "CHART_STORAGE", e.MULTIPLE_CHARTS = "MULTIPLE_CHARTS", e.MULTIPLE_WATCHLISTS = "MULTIPLE_WATCHLISTS", e.IMPORT_WATCHLISTS = "IMPORT_WATCHLISTS", e.EXPORT_WATCHLISTS = "EXPORT_WATCHLISTS", e.WATCHLIST_SYMBOLS = "WATCHLIST_SYMBOLS", e.INDICATORS_ON_CHART = "INDICATORS_ON_CHART", e.STUDY_ON_STUDY = "STUDY_ON_STUDY", e.TICK_BY_TICK_PUSH_DATA = "TICK_BY_TICK_PUSH_DATA", e.SERVER_SIDE_ALERTS = "SERVER_SIDE_ALERTS", e.SERVER_SIDE_ALERTS_TECHNICAL = "SERVER_SIDE_ALERTS_TECHNICAL", e.SERVER_SIDE_ALERTS_WATCHLIST = "SERVER_SIDE_ALERTS_WATCHLIST", e.ALERTS_MULTICONDITIONS = "ALERTS_MULTICONDITIONS", e.ALERTS_ON_EARNINGS = "ALERTS_ON_EARNINGS", e.ALERTS_ON_FUNDAMENTAL_METRICS = "ALERTS_ON_FUNDAMENTAL_METRICS", e.PUBLISH_INVITE_ONLY_SCRIPTS = "PUBLISH_INVITE_ONLY_SCRIPTS", e.PUBLISH_PROTECTED_SCRIPTS = "PUBLISH_PROTECTED_SCRIPTS", e.IO_SCRIPTS = "IO_SCRIPTS", e.PRIVATE_IO_SCRIPTS = "PRIVATE_IO_SCRIPTS", e.SCREENER_AUTO_REFRESH = "SCREENER_AUTO_REFRESH", e.SCREENER_NEW_AUTO_REFRESH = "SCREENER_NEW_AUTO_REFRESH", e.SCREENER_INTERVALS = "SCREENER_INTERVALS", e.SCREENER_NEW_EXPORT_CSV_DATA = "SCREENER_NEW_EXPORT_CSV_DATA", e.SCREENER_NEW_SHOW_RESTRICTED_DATA = "SCREENER_NEW_SHOW_RESTRICTED_DATA", e.SCREENER_CHART_INDICATORS = "SCREENER_CHART_INDICATORS", e.SCREENER_AI_FILTER = "SCREENER_AI_FILTER", e.SCREENER_ADD_NEW_COLUMN = "SCREENER_ADD_NEW_COLUMN", e.SCREENER_SCREEN_OWNER_EMPTY_STATE = "SCREENER_SCREEN_OWNER_EMPTY_STATE", e.SCREENER_SHARED_SCREEN = "SCREENER_SHARED_SCREEN", e.SCREENER_CUSTOM_CHART_VIEW_GRID = "SCREENER_CUSTOM_CHART_VIEW_GRID", e.SCREENER_SIMULTANEOUS_FILTERS = "SCREENER_SIMULTANEOUS_FILTERS", e.SCREENER_CHART_VIEW_PERIOD_CHANGE = "SCREENER_CHART_VIEW_PERIOD_CHANGE", e.SCREENER_WATCHLIST_FILTER = "SCREENER_WATCHLIST_FILTER", e.SCREENER_CONDITION_MANUAL_SETUP = "SCREENER_CONDITION_MANUAL_SETUP", e.SCREENER_SAVED_SCREEN_LIMIT = "SCREENER_SAVED_SCREEN_LIMIT", e.SCREENER_FULL_DATA_SET = "SCREENER_FULL_DATA_SET", e.SCREENER_HEATMAP_VIEW_COLOR_DEPTH = "SCREENER_HEATMAP_VIEW_COLOR_DEPTH", e.SCREENER_FAVORITE_SCREENS = "SCREENER_FAVORITE_SCREENS", e.PINE_SCREENER = "PINE_SCREENER", e.PINE_SCREENER_SCANS = "PINE_SCREENER_SCANS", e.SAVED_PINE_SCRIPTS = "SAVED_PINE_SCRIPTS", e.SIMULTANEOUS_CONNECTIONS = "SIMULTANEOUS_CONNECTIONS", e.BACKEND_CONNECTIONS = "BACKEND_CONNECTIONS", e.STUDY_TEMPLATES = "STUDY_TEMPLATES", e.CAN_EDIT_PUBLIC_CHATS = "CAN_EDIT_PUBLIC_CHATS", e.NO_SPONSORED_ADS = "NO_SPONSORED_ADS", e.IDC_AVAILABLE_DELAY = "IDC_AVAILABLE_DELAY", e.STATUS = "STATUS", e.ALERTS_NO_EXPIRATION = "ALERTS_NO_EXPIRATION", e.MULTIFLAGGED_SYMBOLS_LISTS = "MULTIFLAGGED_SYMBOLS_LISTS", e.BAR_REPLAY_INTRADAY = "BAR_REPLAY_INTRADAY", e.BAR_REPLAY_1S = "BAR_REPLAY_1S", e.BAR_REPLAY_1T = "BAR_REPLAY_1T", e.TV_VOLUMEBYPRICE = "TV_VOLUMEBYPRICE", e.TV_OPTIONSTUDIES = "TV_OPTIONSTUDIES", e.ALERTS_WEBHOOK = "ALERTS_WEBHOOK", e.MARKET_DATA_LIMITS = "MARKET_DATA_LIMITS", e.DEEP_FUNDAMENTALS_HISTORY = "DEEP_FUNDAMENTALS_HISTORY", e.FINANCIALS_DOCUMENTS_SUMMARY = "FINANCIALS_DOCUMENTS_SUMMARY", e.EXPORT_CHART_DATA = "EXPORT_CHART_DATA",
                    e.EXPORT_FINANCIALS_DATA = "EXPORT_FINANCIALS_DATA", e.ALERTS_ON_SECONDS = "ALERTS_ON_SECONDS", e.ALERTS_AI_CREATION = "ALERTS_AI_CREATION", e.PERMANENT_STREAM_RECORDS = "PERMANENT_STREAM_RECORDS", e.IDEA_SOCIAL_LINKS = "IDEA_SOCIAL_LINKS", e.EXTENDED_SOCIAL_LINKS = "EXTENDED_SOCIAL_LINKS", e.DEEP_HISTORY_BACKTEST = "DEEP_HISTORY_BACKTEST", e.BACKTESTING_EXPORT_XLSX = "BACKTESTING_EXPORT_XLSX", e.BACKTESTING_EXPORT_CSV = "BACKTESTING_EXPORT_CSV", e.FUNDAMENTALS_FORECAST = "FUNDAMENTALS_FORECAST", e.BACKTESTING_EXTENDED_METRICS = "BACKTESTING_EXTENDED_METRICS", e.BAR_DETALIZATION = "BAR_DETALIZATION", e.SCRIPT_EXECUTION_ON_HISTORY_BARS = "SCRIPT_EXECUTION_ON_HISTORY_BARS", e.SCRIPT_CALCULATION_TIME = "SCRIPT_CALCULATION_TIME", e.BACKTESTING_CHART_EXPAND = "BACKTESTING_CHART_EXPAND", e.HISTORICAL_BARS = "HISTORICAL_BARS", e.KAGI_RENKO = "KAGI_RENKO", e.INTRADAY_SPREAD = "INTRADAY_SPREAD", e.SECONDS_INTERVALS = "SECONDS_INTERVALS", e.CUSTOM_SECONDS_INTERVALS = "CUSTOM_SECONDS_INTERVALS", e.CURRENCY_UNIT_CONVERSION = "CURRENCY_UNIT_CONVERSION", e.MULTICOLOR_FLAGGED_SYMBOLS = "MULTICOLOR_FLAGGED_SYMBOLS", e.INTRADAY_EXCHANGE = "INTRADAY_EXCHANGE", e.CUSTOM_CHATS = "CUSTOM_CHATS", e.VOLUME_PROFILE = "VOLUME_PROFILE", e.VOLUME_CANDLES = "VOLUME_CANDLES", e.TPO_PERIODIC = "TPO_PERIODIC", e.TPO_CHART_STYLE = "TPO_CHART_STYLE", e.PRIMITIVE_ALERTS = "PRIMITIVE_ALERTS", e.COMPLEX_ALERTS = "COMPLEX_ALERTS", e.TV_PROSTUDIES = "TV_PROSTUDIES", e.CHART_PATTERNS = "CHART_PATTERNS", e.SMS_2FA_VERIFICATION = "SMS_2FA_VERIFICATION", e.SOCIAL_ACTIVITY = "SOCIAL_ACTIVITY", e.TICK_INTERVALS = "TICK_INTERVALS", e.CUSTOM_FORMULAS = "CUSTOM_FORMULAS", e.CUSTOM_RANGE_BARS = "CUSTOM_RANGE_BARS", e.BUY_PRO_DATA = "BUY_PRO_DATA", e.NSE_REALTIME = "NSE_REALTIME", e.FASTEST_DATA_FLOW = "FASTEST_DATA_FLOW", e.FIRST_PRIORITY_SUPPORT = "FIRST_PRIORITY_SUPPORT", e.FUNDAMENTALS_ON_CHART = "FUNDAMENTALS_ON_CHART", e.FUNDAMENTAL_GRAPHS_LARGE_TIME_RANGE = "FUNDAMENTAL_GRAPHS_LARGE_TIME_RANGE", e.VIDEO_IDEAS_LENGTH = "VIDEO_IDEAS_LENGTH", e.VOLUME_FOOTPRINT = "VOLUME_FOOTPRINT", e.VOLUME_FOOTPRINT_TICK_DATA = "VOLUME_FOOTPRINT_TICK_DATA", e.SESSION_VOLUME_PROFILE = "SESSION_VOLUME_PROFILE", e.CHAT_ASSISTANT = "CHAT_ASSISTANT", e.PERSONAL_SUPPORT = "PERSONAL_SUPPORT", e.SHOW_BONDS_RESTRICTED_DATA = "SHOW_BONDS_RESTRICTED_DATA", e.BOND_SCREENER = "BOND_SCREENER", e.OPTIONS_VOLUME_PROFILE = "OPTIONS_VOLUME_PROFILE", e.OPTIONS_EXPECTED_MOVE = "OPTIONS_EXPECTED_MOVE", e.SHOW_ETF_HOLDINGS_DATA = "SHOW_ETF_HOLDINGS_DATA", e.CREATE_MORE_PORTFOLIOS = "CREATE_MORE_PORTFOLIOS", e.PORTFOLIO_TRANSACTIONS = "PORTFOLIO_TRANSACTIONS", e.PORTFOLIO_HOLDINGS = "PORTFOLIO_HOLDINGS", e.PORTFOLIO_DATA_LIMIT = "PORTFOLIO_DATA_LIMIT", e.PORTFOLIO_PLAID_CONNECTIONS = "PORTFOLIO_PLAID_CONNECTIONS", e.SOCIAL_TRUSTED_USER = "SOCIAL_TRUSTED_USER", e.ACCESS_ACROSS_DEVICES = "ACCESS_ACROSS_DEVICES", e.SCREENERS = "SCREENERS", e.AI_COPILOT = "AI_COPILOT", e.MCP_SERVER = "MCP_SERVER", e.FOLLOWERS_ONLY_MINDS = "FOLLOWERS_ONLY_MINDS", e.MINDS_IMAGES = "MINDS_IMAGES", e.FORECAST_ESTIMATE_DATA = "FORECAST_ESTIMATE_DATA", e.EARNING_CALLS = "EARNING_CALLS", e.DRAWINGS = "DRAWINGS", e.DRAWINGS_ON_CHART = "DRAWINGS_ON_CHART", e.NESTED_DRAWING_GROUPS = "NESTED_DRAWING_GROUPS", e.MACRO_MAPS = "MACRO_MAPS",
                    e.YIELD_CURVES = "YIELD_CURVES", e.DESKTOP_TAB_LINKING = "DESKTOP_TAB_LINKING", e.DESKTOP_CROSSHAIR_SYNC = "DESKTOP_CROSSHAIR_SYNC", e.PAID_NEWS = "PAID_NEWS", e.NEWS_ALERTS = "NEWS_ALERTS", e.OPTIONS_STRATEGIES_LIMIT = "OPTIONS_STRATEGIES_LIMIT", e.BROKER_TRADING_NINJATRADER = "BROKER_TRADING_NINJATRADER", e.BROKER_TRADING_TRADOVATE = "BROKER_TRADING_TRADOVATE", e
            }({});
            const i = 99999
        },
        478079(e, t, n) {
            "use strict";
            n.d(t, {
                availableOffers: () => i
            });
            var o = n(76475);
            const i = new class {
                runOrUpdate(e) {
                    this._isInvalid ? window.requestIdleCallback ? window.requestIdleCallback(() => this._updateOffers().then(e)) : setTimeout(() => this._updateOffers().then(e), 0) : e(this._offers)
                }
                getData() {
                    return this._offers
                }
                invalidate(e) {
                    this._isInvalid = !0, window.user.available_offers = {}, this.runOrUpdate(e ? ? (() => {}))
                }
                setInitial(e) {
                    this._isInvalid = !1, this._offers = e, window.user.available_offers = this._offers
                }
                ensureOffers() {
                    return new Promise(e => this.runOrUpdate(e))
                }
                withAvailableOffers(e) {
                    return async (...t) => (await this.ensureOffers(), e(...t))
                }
                async _updateOffers() {
                    return window.user.available_offers || (window.user.available_offers = {}), this._updateOffersPromise ? this._updateOffersPromise : this._isInvalid ? (this._updateOffersPromise = (0, o.fetch)("/api/v1/offers/", {
                        method: "GET",
                        credentials: "include"
                    }).then(async e => {
                        const t = await e.json();
                        return delete this._updateOffersPromise, this._isInvalid = !1, this._offers = Object.entries(t).reduce((e, [t, n]) => (n && (e[t] = n), e), {}), window.user.available_offers = this._offers, t
                    }).catch(() => ({})), this._updateOffersPromise) : this._offers
                }
                constructor() {
                    this._isInvalid = !0, this._offers = {}
                }
            }
        },
        149959(e, t, n) {
            "use strict";
            n.d(t, {
                isTrialAvailableForUser: () => i
            });
            var o = n(898341);

            function i(e, t) {
                const n = e.available_offers || {};
                return t && void 0 !== n[o.OFFERS.trial]
            }
        },
        176584(e, t, n) {
            "use strict";
            n.d(t, {
                SUPPORT_SOLUTION_OPENER_SERVICE: () => o
            });
            const o = (0, n(881594).createServiceDescriptor)("support.solution-opener")
        },
        307607(e, t, n) {
            "use strict";
            n.d(t, {
                SUPPORT_TICKET_DATA_COLLECTORS: () => o
            });
            const o = (0, n(881594).createServiceDescriptor)("support.ticket-data-collectors")
        },
        705579(e, t, n) {
            "use strict";
            n.d(t, {
                SubscriptionState: () => o
            });
            var o = function(e) {
                return e.IsPro = "Is PRO", e.ExPro = "Ex-PRO", e
            }({})
        },
        680958(e, t, n) {
            "use strict";
            n.d(t, {
                parseHtmlElement: () => i
            });
            const o = new WeakMap;

            function i(e, t) {
                const n = function(e, t) {
                        let n, i;
                        return n = null == t ? document.documentElement : 9 === t.nodeType ? t.documentElement : t, o && (i = o.get(n)), i || (i = n.ownerDocument.createRange(), i.selectNodeContents(n), o && o.set(n, i)), i.createContextualFragment(e)
                    }(e, t),
                    i = n.firstElementChild;
                return null !== i && n.removeChild(i), i
            }
        },
        48580(e, t, n) {
            "use strict";
            n.d(t, {
                LOGLEVEL: () => o,
                getLogHistory: () => I,
                getLogLevel: () => u,
                getLogger: () => O,
                getRawLogHistory: () => A,
                isHighRateEnabled: () => l,
                loggingOff: () => N,
                loggingOn: () => w,
                serializeLogHistoryEntry: () => R,
                setHighRateStatus: () => T,
                setLogLevel: () => S
            });
            var o = function(e) {
                return e[e.ERROR = 1] = "ERROR", e[e.WARNING = 2] = "WARNING", e[e.INFO = 3] = "INFO", e[e.NORMAL = 4] = "NORMAL", e[e.DEBUG = 5] = "DEBUG", e
            }({});
            let i = 0;
            const r = [];
            let s = null,
                a = null,
                c = null,
                E = null,
                _ = 2,
                d = !1;

            function u() {
                return _
            }

            function l() {
                return d
            }

            function S(e) {
                e = Math.max(1, Math.min(5, e)), _ = e
            }

            function T(e) {
                d = e
            }

            function A(e, t) {
                let n = r.reduce((e, t) => e.concat(t), []);
                return n.sort((e, t) => e.id - t.id), void 0 !== t && (n = n.filter(e => e.subSystemId === t)), "number" == typeof e && (n = n.slice(-e)), n
            }

            function R(e) {
                return new Date(e.timestamp).toISOString() + ":" + e.subSystemId + ":" + e.message.replace(/"/g, "'")
            }
            const I = (e, t) => function(e, t) {
                let n, o = 0,
                    i = 0;
                for (n = e.length - 1; n >= 1 && (o += 8 * (1 + encodeURIComponent(e[n]).length), !(n - 1 > 0 && (i = 8 * (1 + encodeURIComponent(e[n - 1]).length), o + i > t))); n--);
                return e.slice(n)
            }(A(e, t).map(R), 75497472);

            function g(e, t, n, o, r) {
                if (t === a && o.id === c) return;
                const d = new Date;
                if (e <= 4 && function(e, t, n, o, r, s) {
                        "function" == typeof structuredClone && (t = structuredClone(t)), t = t.slice(0, s ? ? 1e3);
                        const a = {
                            id: i,
                            message: t,
                            subSystemId: o,
                            timestamp: Number(e)
                        };
                        i += 1, n.push(a), void 0 !== r && n.length > r && n.splice(0, 1)
                    }(d, t, n, o.id, o.maxCount, r), e <= _ && (!o.highRate || l()) && (!s || o.id.match(s))) {
                    const n = d.toISOString() + ":" + o.id + ":" + t;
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
                    a = t, c = o.id, null !== E && clearTimeout(E), E = setTimeout(() => {
                        a = null, c = null, E = null
                    }, 1e3)
                }
            }

            function O(e, t = {}) {
                const n = [];
                r.push(n);
                const o = Object.assign(t, {
                    id: e
                });

                function i(e) {
                    return (t, i) => g(e, String(t), n, o, i)
                }
                return {
                    logDebug: i(5),
                    logError: i(1),
                    logInfo: i(3),
                    logNormal: i(4),
                    logWarn: i(2)
                }
            }
            const w = (e, t) => {
                    S(5), d = Boolean(e), s = t || null
                },
                N = () => {
                    S(3)
                }
        },
        342126(e, t, n) {
            "use strict";
            n.d(t, {
                FOCUSABLE_SELECTOR: () => i,
                createScopedVisibleElementFilter: () => _,
                getActiveElementSelectors: () => E,
                isHTMLOrSVGElement: () => d,
                isInertRoot: () => a,
                isVisibilityVisible: () => r
            });
            const o = ["button", "fieldset", "optgroup", "option", "select", "textarea", "input"],
                i = ["button", "input", "select", "textarea", "a[href]", "audio[controls]", "video[controls]", '[tabindex="0"]', '[contenteditable="true"]'].map(e => o.includes(e) ? `${e}:not(:disabled)` : e).map(e => `${e}:not([tabindex="-1"])`).join(",");

            function r(e) {
                return "visible" === getComputedStyle(e).visibility
            }

            function s(e, t) {
                if (e.matches("[inert],[inert] *")) return !0;
                let n = e;
                for (; n !== t && null !== n;) {
                    if (c(n)) return !0;
                    n = n.parentElement
                }
                return !1
            }

            function a(e) {
                return e.matches("[inert]") || c(e)
            }

            function c(e) {
                return "none" === getComputedStyle(e).display
            }

            function E() {
                return i
            }

            function _(e) {
                return t => r(t) && !s(t, e)
            }

            function d(e) {
                return e instanceof HTMLElement || e instanceof SVGElement
            }
        },
        752033(e, t, n) {
            "use strict";

            function o(e) {
                return 0 === e.detail
            }
            n.d(t, {
                isKeyboardClick: () => o
            })
        },
        803718(e, t, n) {
            "use strict";
            (0, n(965735).setDocumentDirGetter)(() => window.document.dir)
        },
        784887(e, t, n) {
            "use strict";
            var o = n(653990),
                i = n(420279);
            (0, o.registerLanguageGetter)(() => window.language || ""), (0, o.registerLanguageCodeMapper)(i.getIsoLanguageCodeFromLanguage)
        }
    }
]);