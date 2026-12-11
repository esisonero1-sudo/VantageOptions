"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [275, 71185], {
        797407(e, s, t) {
            t.d(s, {
                default: () => o
            });
            const o = {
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
            }
        },
        547704(e, s, t) {
            t.d(s, {
                CLOSE_POPUPS_AND_DIALOGS_COMMAND: () => i,
                closeAllDialogs: () => l
            });
            var o = t(377521),
                n = t(508956);
            const i = "CLOSE_POPUPS_AND_DIALOGS_COMMAND";

            function l() {
                n.emit(i), (0, o.announceCloseDialogs)(window)
            }
        },
        727516(e, s, t) {
            t.r(s), t.d(s, {
                resolvePrimaryListingSymbol: () => a,
                resolveUnderlyingSymbol: () => r,
                snapshoter: () => l
            });
            var o = t(958409),
                n = t(44144);
            const i = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "logo", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol", "documents"]),
                l = (0, o.default)(() => (0, n.createSnapshoter)({
                    name: "basic-symbol-quotes",
                    fields: [...i]
                }));
            async function r(e) {
                const s = await l().getSnapshot(e, new Set(["underlying-symbol"]));
                if ("error" === s.status) return null;
                const t = s.values["underlying-symbol"];
                return t || null
            }
            async function a(e) {
                const s = await l().getSnapshot(e, new Set(["symbol-primaryname"]));
                if ("error" === s.status) return null;
                const t = s.values["symbol-primaryname"];
                return t && t !== e ? t : null
            }
        },
        44144(e, s, t) {
            t.d(s, {
                createSnapshoter: () => i
            });
            var o = t(75894),
                n = t(252451);

            function i(e) {
                return new o.QuoteSessionSnapshoter({ ...e,
                    api: (0, n.getChartApi)()
                })
            }
        },
        762473(e, s, t) {
            t.d(s, {
                removeUsdFromCryptoPairLogos: () => c,
                resolveLogoUrls: () => l,
                resolveLogoUrlsFromLogoData: () => r,
                symbolLogoUrls: () => a
            });
            var o = t(478243),
                n = t(763736);
            const i = (0, n.getLogoUrlResolver)();

            function l(e, s = n.LogoSize.Medium) {
                const t = e.logoid,
                    o = e["base-currency-logoid"],
                    l = e["currency-logoid"],
                    r = t && i.getSymbolLogoUrl(t, s);
                if (r) return [r];
                const a = o && i.getSymbolLogoUrl(o, s),
                    c = l && i.getSymbolLogoUrl(l, s);
                return a && c ? [a, c] : a ? [a] : c ? [c] : []
            }

            function r(e, s = n.LogoSize.Medium) {
                return ("pair" === e.style ? [e.logoid, e.logoid2] : [e.logoid]).map(e => i.getSymbolLogoUrl(e, s)).filter(o.notNull)
            }

            function a(e) {
                return void 0 === e ? [] : c(r(e, n.LogoSize.Medium))
            }

            function c(e) {
                return 2 !== e.length ? e : function(e) {
                    return e.some(e => u(e))
                }(e) && ! function(e) {
                    return e.some(e => e.includes("country") && !u(e))
                }(e) ? e.filter(e => !u(e)) : e
            }

            function u(e) {
                return e.includes("country/US")
            }
        },
        423759(e, s, t) {
            t.d(s, {
                SearchInitiationPoint: () => o
            });
            var o = function(e) {
                return e.SymbolSearch = "symbolSearch", e.Watchlist = "watchlist", e.Compare = "compare", e.IndicatorInputs = "indicatorInputs", e
            }({})
        },
        831431(e, s, t) {
            t.d(s, {
                ConnectionStatus: () => o,
                OrderType: () => n,
                PipValueType: () => l,
                Side: () => i
            });
            var o = function(e) {
                    return e[e.Connected = 1] = "Connected", e[e.Connecting = 2] = "Connecting", e[e.Disconnected = 3] = "Disconnected", e[e.Error = 4] = "Error", e
                }({}),
                n = function(e) {
                    return e[e.Limit = 1] = "Limit", e[e.Market = 2] = "Market", e[e.Stop = 3] = "Stop", e[e.StopLimit = 4] = "StopLimit", e
                }({}),
                i = function(e) {
                    return e[e.Buy = 1] = "Buy", e[e.Sell = -1] = "Sell", e
                }({}),
                l = function(e) {
                    return e[e.None = 0] = "None", e[e.Pips = 1] = "Pips", e[e.Ticks = 2] = "Ticks", e
                }({})
        },
        842919(e, s, t) {
            t.d(s, {
                getImage: () => i
            });
            const o = new Map;

            function n(e) {
                e.crossOrigin = "anonymous"
            }

            function i(e, s, t = n, i) {
                let l = o.get(e);
                return void 0 === l && (l = new Promise((e, o) => {
                    const n = new Image;
                    n.onload = () => {
                        e(n), n.onload = null, n.onerror = null
                    }, n.onerror = () => {
                        o(), n.onload = null, n.onerror = null
                    }, t(n), n.src = s, i && (i.onabort = () => {
                        o(), n.onload = null, n.onerror = null
                    })
                }), o.set(e, l)), l
            }
        },
        239230(e, s, t) {
            t.d(s, {
                CachedLogo: () => g
            });
            var o = t(413274),
                n = t(779474),
                i = t(914487),
                l = t.n(i),
                r = t(950505),
                a = t(691266),
                c = t(743694),
                u = t(67175),
                d = t(842919),
                h = t(921261);
            const p = "container-gauSQs1T",
                m = "pairContainer-gauSQs1T",
                _ = "logo-gauSQs1T",
                f = "hidden-gauSQs1T";

            function g(e) {
                const {
                    className: s,
                    placeholderLetter: t,
                    url1: i,
                    url2: g,
                    size: b = a.CircleLogoSize.XXXSmall
                } = e, v = (0, n.useRef)(null), x = (0, n.useRef)(null), w = (0, n.useRef)(null), L = (0, n.useRef)(null), C = (0, n.useRef)(null), D = (0, n.useRef)(null);
                return (0, h.useIsomorphicLayoutEffect)(() => {
                    const e = void 0 === i ? [] : void 0 === g ? [i] : [i, g],
                        s = D.current = (t = e, Promise.all(t.map(e => (0, d.getImage)(`symbol_logo_${e}`, e, S).then(e => e.cloneNode()))));
                    var t;
                    s.catch(() => []).then(e => {
                        if (s === D.current) switch (e.length) {
                            case 0:
                                w.current ? .classList.add(f), x.current ? .classList.add(r.hiddenCircleLogoClass), v.current ? .classList.remove(r.hiddenCircleLogoClass);
                                break;
                            case 1:
                                y(x.current, e[0]), w.current ? .classList.add(f), x.current ? .classList.remove(r.hiddenCircleLogoClass), v.current ? .classList.add(r.hiddenCircleLogoClass);
                                break;
                            case 2:
                                y(L.current, e[0]), y(C.current, e[1]), w.current ? .classList.remove(f), x.current ? .classList.add(r.hiddenCircleLogoClass), v.current ? .classList.add(r.hiddenCircleLogoClass)
                        }
                    })
                }, [i, g]), (0, o.jsxs)("span", {
                    className: l()(s, p),
                    children: [(0, o.jsx)("span", {
                        ref: w,
                        className: l()(m, f),
                        children: (0, o.jsxs)("span", {
                            className: (0, u.getBlockStyleClasses)(b),
                            children: [(0, o.jsx)("span", {
                                ref: C,
                                className: l()(_, (0, u.getLogoStyleClasses)(b))
                            }), (0, o.jsx)("span", {
                                ref: L,
                                className: l()(_, (0, u.getLogoStyleClasses)(b))
                            })]
                        })
                    }), (0, o.jsx)("span", {
                        ref: x,
                        className: l()(_, r.hiddenCircleLogoClass, (0, c.getStyleClasses)(b))
                    }), (0, o.jsx)("span", {
                        ref: v,
                        className: l()(_, (0, c.getStyleClasses)(b)),
                        children: (0, o.jsx)(r.CircleLogo, {
                            size: b,
                            placeholderLetter: t
                        })
                    })]
                })
            }

            function y(e, s) {
                e && (e.innerHTML = "", e.appendChild(s))
            }

            function S(e) {
                e.crossOrigin = "", e.decoding = "async"
            }
        },
        67175(e, s, t) {
            t.d(s, {
                getBlockStyleClasses: () => a,
                getLogoStyleClasses: () => c
            });
            var o = t(914487),
                n = t.n(o),
                i = t(689755),
                l = t(691266),
                r = t(797407);

            function a(e, s) {
                return n()(r.default.pair, r.default[e], s)
            }

            function c(e, s = l.CircleLogoLifeCycle.Complete, t = !0) {
                return n()(r.default.logo, r.default[e], r.default.skeleton, i.skeletonTheme.wrapper, !t && r.default.empty, s === l.CircleLogoLifeCycle.Loading && n()(i.skeletonTheme.animated))
            }
        },
        656438(e, s, t) {
            t.d(s, {
                PopupDialog: () => z
            });
            var o = t(413274),
                n = t(779474),
                i = t(914487),
                l = t.n(i),
                r = t(826408),
                a = t(102352),
                c = t(375349),
                u = t(292788),
                d = t(983311),
                h = t(205008),
                p = t(608289),
                m = t(840297),
                _ = t(5151),
                f = t(813588),
                g = t(715639),
                y = t(592055);

            function S() {
                return () => {}
            }
            var b = t(515517),
                v = t(231025),
                x = t(448047),
                w = t(917265),
                L = t(914929),
                C = t(780909),
                D = t(265567),
                F = t(367019);
            const k = "dialog-fz_Oq8Ei",
                R = "mobile-fz_Oq8Ei",
                A = "fullscreen-fz_Oq8Ei",
                E = {
                    boundByScreen: !0,
                    draggable: !0,
                    shouldReturnFocus: !0,
                    autoPosition: !0,
                    initialFocus: F.PopupDialogInitialFocus.Auto
                };
            class P extends n.PureComponent {
                render() {
                    const {
                        children: e,
                        className: s,
                        style: t,
                        dataQaId: n,
                        name: i,
                        fullscreen: r,
                        backdrop: a,
                        rounded: c,
                        shadowed: u,
                        tabIndex: p,
                        role: m,
                        "aria-label": _,
                        "aria-labelledby": S,
                        "aria-describedby": b,
                        "aria-modal": v,
                        onClose: w,
                        onClick: L,
                        onFocus: D,
                        zIndex: F
                    } = this.props, E = this._isFullScreen();
                    return (0, o.jsx)(x.PopupDialogContext.Provider, {
                        value: this._getController(),
                        children: (0, o.jsx)(h.OutsideEvent, {
                            mouseDown: Boolean(w),
                            touchStart: Boolean(w),
                            handler: this._handleClickOutside,
                            children: h => (0, o.jsx)("div", {
                                ref: h,
                                "data-outside-boundary-for": i,
                                onFocus: this._handleFocus,
                                onMouseDown: this._handleMouseDown,
                                onTouchStart: this._handleTouchStart,
                                "data-tooltip-show-on-focus": "true",
                                "data-qa-id": (0, f.dataQaIds)("ui-lib-PopupDialog", n),
                                children: (0, o.jsx)(d.Dialog, { ...(0, g.filterDataProps)(this.props),
                                    backdrop: a,
                                    rounded: !E && c,
                                    shadowed: !E && u,
                                    fullscreen: E,
                                    glass: !(0, y.isGlassDisabled)(),
                                    zIndex: F,
                                    style: t,
                                    onClick: L,
                                    onFocus: D,
                                    onKeyDown: this._handleKeyDown,
                                    onClickBackdrop: this._handleClickBackdrop,
                                    containerTabIndex: p,
                                    containerAriaLabel: _,
                                    role: m,
                                    "aria-labelledby": S,
                                    "aria-describedby": b,
                                    "aria-modal": v,
                                    reference: this._handleDialogRef,
                                    className: l()(k, (0, C.isMobileAppPage)() && !1 !== u && R, r && A, s),
                                    children: e
                                })
                            })
                        })
                    })
                }
                componentDidMount() {
                    const {
                        draggable: e,
                        autoPosition: s,
                        centerOnResize: t
                    } = this.props, o = (0, r.ensureNotNull)(this._dialog);
                    if (this._announceLifecycle("open"), e) {
                        const e = o.querySelector("[data-dragg-area]");
                        if (e instanceof HTMLElement && !s) 0;
                        else if (e instanceof HTMLElement) {
                            const s = new b.DragHandler(o, e, {
                                boundByScreen: this._isBoundByScreen()
                            });
                            this._cleanUpFunctions.push(() => s.destroy()), this._drag = s
                        }
                    }
                    if (this._syncScrollLock(), s) {
                        const {
                            guard: e
                        } = this.props, s = new v.ResizeHandler(o, {
                            guard: e
                        });
                        this._cleanUpFunctions.push(() => s.destroy()), this._resize = s
                    }
                    if (this._isFullScreen() && this._announceLifecycle("fullscreen-on"), this._resize) {
                        const {
                            x: e,
                            y: s
                        } = this._resize.getDialogsTopLeftCoordinates();
                        o.style.transformOrigin = `calc(${e}px + 50%) calc(${s}px + 50%)`, this._resize.centerAndFit(), this._resize.setFullscreen(this._isFullScreen())
                    }
                    t && (window.addEventListener("resize", this._handleWindowResize), this._cleanUpFunctions.push(() => window.removeEventListener("resize", this._handleWindowResize))), this._applyInitialFocus(o)
                }
                componentDidUpdate(e) {
                    const s = e.fullscreen;
                    if (this._syncScrollLock(), this._resize) {
                        const {
                            guard: e
                        } = this.props;
                        this._resize.updateOptions({
                            guard: e
                        }), this._resize.setFullscreen(this._isFullScreen())
                    }
                    if (this._drag && this._drag.updateOptions({
                            boundByScreen: this._isBoundByScreen()
                        }), e.fullscreen !== this.props.fullscreen) {
                        const e = this.props.fullscreen;
                        e && !s ? this._announceLifecycle("fullscreen-on") : !e && s && this._announceLifecycle("fullscreen-off")
                    }
                }
                componentWillUnmount() {
                    if (this.props.shouldReturnFocus && this._prevActiveElement && document.body.contains(this._prevActiveElement) && (null === document.activeElement || document.activeElement === document.body || this._dialog ? .contains(document.activeElement))) try {
                        setTimeout(() => {
                            this._prevActiveElement.focus({
                                preventScroll: !0
                            })
                        })
                    } catch {}
                    for (const e of this._cleanUpFunctions) e();
                    this._hasScrollLock && (this._hasScrollLock = !1, (0, w.releaseModalScrollLock)(window)), this._isFullScreen() && this._announceLifecycle("fullscreen-off"), this._announceLifecycle("close")
                }
                focus() {
                    this._dialog && this._dialog.focus()
                }
                centerAndFit() {
                    this._resize && this._resize.centerAndFit()
                }
                recalculateBounds() {
                    this._resize && this._resize.recalculateBounds()
                }
                _close(e) {
                    this.props.onClose && this.props.onClose(e)
                }
                _applyInitialFocus(e) {
                    const {
                        initialFocus: s
                    } = this.props;
                    if ("function" == typeof s) return void s(e);
                    if (e.contains(document.activeElement)) return;
                    if (s === F.PopupDialogInitialFocus.Container) return void e.focus();
                    const t = (0, D.findDefaultFocusableElement)(e);
                    t instanceof HTMLElement && t.focus()
                }
                _moveToTop() {
                    null !== this.context && this.context.moveToTop()
                }
                _syncScrollLock() {
                    const e = this._isFullScreen() || Boolean(this.props.fixedBody);
                    e !== this._hasScrollLock && (this._hasScrollLock = e, e ? (0, w.requestModalScrollLock)(window) : (0, w.releaseModalScrollLock)(window))
                }
                _announceLifecycle(e) {
                    (0, L.announceDialogLifecycle)(window, this._dialogId, e)
                }
                _getController() {
                    const e = this._isFullScreen();
                    return this._controller ? .isFullscreen !== e && (this._controller = {
                        isFullscreen: e,
                        centerAndFit: () => this.centerAndFit(),
                        recalculateBounds: () => this.recalculateBounds(),
                        focus: () => this.focus(),
                        close: e => this._close(e)
                    }), this._controller
                }
                _isBoundByScreen() {
                    return Boolean(this.props.boundByScreen) || this._isFullScreen()
                }
                _isFullScreen() {
                    return Boolean(this.props.fullscreen)
                }
                constructor(e) {
                    super(e), this._dialog = null, this._cleanUpFunctions = [], this._dialogId = (0, a.randomHash)(), this._prevActiveElement = null, this._hasScrollLock = !1, this._controller = null, this._handleDialogRef = e => {
                        const {
                            forwardedRef: s
                        } = this.props;
                        this._dialog = e, "function" == typeof s ? s(e) : null != s && (s.current = e)
                    }, this._handleFocus = () => {
                        this._moveToTop()
                    }, this._handleMouseDown = e => {
                        this._moveToTop()
                    }, this._handleTouchStart = e => {
                        this._moveToTop()
                    }, this._handleKeyDown = e => {
                        if (e.defaultPrevented) return;
                        if (this.props.onKeyDown && this.props.onKeyDown(e), e.defaultPrevented || !this.props.onClose || 27 !== (0, c.hashFromEvent)(e)) return;
                        const s = this._dialog,
                            t = function(e, s) {
                                const {
                                    activeElement: t
                                } = document;
                                if (null === s || s.contains(t)) return t;
                                return e.target instanceof Element && s.contains(e.target) ? e.target : t
                            }(e, s);
                        var o;
                        null !== t && (e.preventDefault(), "true" !== (o = t).getAttribute("data-haspopup") || "true" === o.getAttribute("data-expanded") ? null !== s && (0,
                            u.isTextEditingField)(t) ? s.focus() : s ? .contains(t) && this._close({
                            reason: F.PopupDialogCloseReason.Escape,
                            event: e
                        }) : this._close({
                            reason: F.PopupDialogCloseReason.Escape,
                            event: e
                        }))
                    }, this._handleClickOutside = e => {
                        this._close({
                            reason: F.PopupDialogCloseReason.Outside,
                            event: e
                        })
                    }, this._handleClickBackdrop = e => {
                        this._close({
                            reason: F.PopupDialogCloseReason.Backdrop,
                            event: e
                        })
                    }, this._handleWindowResize = () => {
                        this.centerAndFit()
                    }, this._prevActiveElement = document.activeElement
                }
            }
            P.contextType = _.PortalContext, P.defaultProps = E;
            const T = (0, p.makeOverlapable)(P, !0),
                z = n.forwardRef((e, s) => {
                    const t = (0, n.useSyncExternalStore)(S, () => !0, () => !1),
                        {
                            isOpened: i = !0,
                            rule: l,
                            fullscreen: r,
                            ...a
                        } = e;
                    return t ? void 0 === l ? (0, o.jsx)(T, { ...a,
                        forwardedRef: s,
                        isOpened: i,
                        fullscreen: r
                    }) : (0, o.jsx)(m.MatchMedia, {
                        rule: l,
                        children: e => (0, o.jsx)(T, { ...a,
                            forwardedRef: s,
                            isOpened: i,
                            fullscreen: r || e
                        })
                    }) : null
                });
            z.displayName = "PopupDialog"
        },
        367019(e, s, t) {
            t.d(s, {
                PopupDialogCloseReason: () => o,
                PopupDialogInitialFocus: () => n
            });
            var o = function(e) {
                    return e.Escape = "escape", e.Outside = "outside", e.Backdrop = "backdrop", e.CloseButton = "close-button", e
                }({}),
                n = function(e) {
                    return e.Auto = "auto", e.Container = "container", e
                }({})
        },
        75894(e, s, t) {
            t.d(s, {
                QuoteSessionSnapshoter: () => d
            });
            var o = t(722938),
                n = t(102352),
                i = t(946073),
                l = t(826408),
                r = t(77564),
                a = t(663472),
                c = t(567146);
            const u = new Map([
                ["change", "ch"],
                ["last_price", "lp"],
                ["change_percent", "chp"],
                ["update_mode_seconds", null]
            ]);
            new Map([
                ["ch", "change"],
                ["lp", "last_price"],
                ["chp", "change_percent"]
            ]);
            class d {
                getSnapshotSync(e, s) {
                    const t = d.cache.get(e);
                    return t && this._isSnapshotReady(t, {
                        fields: s,
                        timestamp: null
                    }) ? t : null
                }
                getSnapshotsForAllSync(e, s) {
                    return e.map(e => this.getSnapshotSync(e, s))
                }
                getSnapshot(e, s, t) {
                    const o = t ? .signal ? ? null,
                        n = t ? .freshness,
                        r = void 0 !== n ? Date.now() - n : null;
                    return new Promise((t, n) => {
                        if (o && o.aborted) throw (0, i.createAbortError)();
                        const a = () => {
                                this._onSymbolData.unsubscribe(this, c), n((0, i.createAbortError)())
                            },
                            c = (n = e) => {
                                if (n !== e) return;
                                const i = d.cache.get(e);
                                i && this._isSnapshotReady(i, {
                                    timestamp: r,
                                    symbol: e,
                                    fields: s
                                }) && (this._onSymbolData.unsubscribe(this, c), o ? .removeEventListener("abort", a), t(i))
                            };
                        if (!(() => {
                                const o = d.cache.get(e);
                                if (!o) return !1;
                                const n = (0, l.ensureNotNull)(d.cache.getTimes(e));
                                return !!this._isSnapshotReady(o, {
                                    fields: s,
                                    symbol: e,
                                    timestamp: r,
                                    times: n
                                }) && (t(o), !0)
                            })() && (o ? .addEventListener("abort", a, {
                                once: !0
                            }), this._onSymbolData.subscribe(this, c), !this._incomplete.has(e))) {
                            if (this._updatedFields.set(e, new Set), this._incomplete.add(e), !this._connected) return;
                            if (null === this._batcher) {
                                const s = this._batcher = {
                                    symbols: new Set([e]),
                                    promise: Promise.resolve().then(() => {
                                        this._batcher === s && (this._session.quoteAddSymbols([...s.symbols]), this._batcher = null)
                                    })
                                }
                            } else this._batcher.symbols.add(e)
                        }
                    })
                }
                getSnapshotsForAll(e, s, t) {
                    return Promise.all(e.map(e => this.getSnapshot(e, s, t)))
                }
                static relax(e) {
                    return e
                }
                static isSuccess(e) {
                    return "error" !== e.status
                }
                static hasAllFields(e, s) {
                    for (const t of Array.from(s))
                        if (!e.hasOwnProperty(t)) return !1;
                    return !0
                }
                _isSnapshotReady(e, s) {
                    const {
                        fields: t,
                        timestamp: o,
                        times: n,
                        symbol: i
                    } = s
                    ;
                    return "error" === e.status || (null !== o && n ? this._isAllFieldsUpToDate(e, n, t, o) : null !== o && i ? this._isAllFieldsUpdated(e, i, t) : this._hasAllFields(e, t))
                }
                _isAllFieldsUpdated(e, s, t) {
                    if ("error" === e.status) return !0;
                    const o = this._updatedFields.get(s);
                    if (!o || !o.size) return !1;
                    for (const e of Array.from(t))
                        if (!o.has(e)) return !1;
                    return !0
                }
                _hasAllFields(e, s) {
                    return d.hasAllFields(e.values, Array.from(s))
                }
                _isAllFieldsUpToDate(e, s, t, o) {
                    if ("error" === e.status) return !0;
                    if (!s) return !1;
                    for (const e of Array.from(t)) {
                        const t = s.get(e);
                        if (!s.has(e) || void 0 === t) return !1;
                        if (t < o) return !1
                    }
                    return !0
                }
                _handleConnected() {
                    if (this._fields.size > 0) {
                        const e = [...this._fields].flatMap(e => {
                            const s = u.get(e);
                            return null !== s ? s ? ? e : []
                        });
                        this._session.quoteSetFields(e)
                    }
                    this._incomplete.size > 0 && this._session.quoteAddSymbols([...this._incomplete])
                }
                _handleCompleteData(e) {
                    const s = d.cache.get(e) ? ? {
                        symbolname: e,
                        status: "ok",
                        values: {}
                    };
                    d.cache.update(s, this._fields, !0), this._updatedFields.set(e, this._fields), this._session.quoteRemoveSymbols([e]), this._incomplete.delete(e), this._onSymbolData.fire(e)
                }
                _handleSymbolData(e) {
                    (0, r.normalizeUpdateMode)(e.values), d.cache.update(e, this._fields, !1);
                    const s = e.symbolname,
                        t = (0, l.ensureDefined)(this._updatedFields.get(s)),
                        o = new Set(t);
                    for (const s of this._fields) e.values.hasOwnProperty(s) && o.add(s);
                    this._updatedFields.set(s, o), "error" === e.status ? this._handleCompleteData(s) : this._onSymbolData.fire(s)
                }
                constructor(e) {
                    if (this._onSymbolData = new o.Delegate, this._incomplete = new Set, this._updatedFields = new Map, this._connected = !1, this._batcher = null, this._handler = e => {
                            switch (e.method) {
                                case "connected":
                                    this._connected || (this._connected = !0, this._handleConnected());
                                    break;
                                case "quote_symbol_data":
                                    this._connected && this._handleSymbolData(e.params[0]);
                                    break;
                                case "quote_completed":
                                    this._connected && this._handleCompleteData(e.params[0]);
                                    break;
                                case "disconnected":
                                    this._connected && (this._connected = !1, this._batcher = null)
                            }
                        }, 0 === e.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: s = a.QuoteSession
                    } = e;
                    this._fields = new Set(e.fields), this._session = new s(e.api, ["snapshoter", e.name, (0, n.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
            }
            d.cache = c.QUOTE_FIELDS_CACHE
        }
    }
]);