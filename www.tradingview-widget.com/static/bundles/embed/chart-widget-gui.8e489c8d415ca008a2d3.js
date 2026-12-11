(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [65588, 71185], {
        543019(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
                blockHidden: "blockHidden-iRhkmFyF",
                "pane-button": "pane-button-iRhkmFyF"
            }
        },
        797407(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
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
        799895(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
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
        3041(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
                wrapper: "wrapper-EiSIBv4d"
            }
        },
        668197(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
                wrapper: "wrapper-boHyne13"
            }
        },
        122041(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
                wrapper: "wrapper-aDcS4leG"
            }
        },
        752389(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
                wrapper: "wrapper-hTzfat95"
            }
        },
        547704(e, t, i) {
            "use strict";
            if (i.d(t, {
                    CLOSE_POPUPS_AND_DIALOGS_COMMAND: () => l,
                    closeAllDialogs: () => o
                }), 79795 == i.j) var s = i(377521);
            var a = i(508956);
            const l = "CLOSE_POPUPS_AND_DIALOGS_COMMAND";

            function o() {
                a.emit(l), (0, s.announceCloseDialogs)(window)
            }
        },
        727516(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                resolvePrimaryListingSymbol: () => r,
                resolveUnderlyingSymbol: () => n,
                snapshoter: () => o
            });
            var s = i(958409),
                a = i(44144);
            const l = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "logo", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol", "documents"]),
                o = (0, s.default)(() => (0, a.createSnapshoter)({
                    name: "basic-symbol-quotes",
                    fields: [...l]
                }));
            async function n(e) {
                const t = await o().getSnapshot(e, new Set(["underlying-symbol"]));
                if ("error" === t.status) return null;
                const i = t.values["underlying-symbol"];
                return i || null
            }
            async function r(e) {
                const t = await o().getSnapshot(e, new Set(["symbol-primaryname"]));
                if ("error" === t.status) return null;
                const i = t.values["symbol-primaryname"];
                return i && i !== e ? i : null
            }
        },
        44144(e, t, i) {
            "use strict";
            i.d(t, {
                createSnapshoter: () => l
            });
            var s = i(75894),
                a = i(252451);

            function l(e) {
                return new s.QuoteSessionSnapshoter({ ...e,
                    api: (0, a.getChartApi)()
                })
            }
        },
        846511(e, t, i) {
            "use strict";
            i.d(t, {
                TVAppContextProvider: () => d
            });
            var s = i(413274),
                a = i(779474),
                l = i(965735),
                o = i(429142),
                n = i(897222);
            const r = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function d(e) {
                const [t] = (0, a.useState)({
                    isOnMobileAppPage: e => (0, n.isOnMobileAppPage)(r[e]),
                    isRtl: (0, l.isRtl)(),
                    locale: window.locale,
                    renderMode: e.renderMode ? ? "legacy"
                });
                return (0, s.jsx)(o.AppContext.Provider, {
                    value: t,
                    children: e.children
                })
            }
        },
        457239(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                createReactRoot: () => n
            });
            var s = i(413274),
                a = (i(779474), i(214041)),
                l = i(979682),
                o = i(846511);

            function n(e, t, i = "legacy") {
                const n = (0, s.jsx)(o.TVAppContextProvider, {
                    renderMode: i,
                    children: e
                });
                if ("modern" === i) {
                    const e = (0, l.createRoot)(t);
                    return e.render(n), {
                        render(t) {
                            e.render((0, s.jsx)(o.TVAppContextProvider, {
                                renderMode: i,
                                children: t
                            }))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                return a.render(n, t), {
                    render(e) {
                        a.render((0, s.jsx)(o.TVAppContextProvider, {
                            renderMode: i,
                            children: e
                        }), t)
                    },
                    unmount() {
                        a.unmountComponentAtNode(t)
                    }
                }
            }
        },
        762473(e, t, i) {
            "use strict";
            i.d(t, {
                removeUsdFromCryptoPairLogos: () => d,
                resolveLogoUrls: () => o,
                resolveLogoUrlsFromLogoData: () => n,
                symbolLogoUrls: () => r
            });
            var s = i(478243),
                a = i(763736);
            const l = (0, a.getLogoUrlResolver)();

            function o(e, t = a.LogoSize.Medium) {
                const i = e.logoid,
                    s = e["base-currency-logoid"],
                    o = e["currency-logoid"],
                    n = i && l.getSymbolLogoUrl(i, t);
                if (n) return [n];
                const r = s && l.getSymbolLogoUrl(s, t),
                    d = o && l.getSymbolLogoUrl(o, t);
                return r && d ? [r, d] : r ? [r] : d ? [d] : []
            }

            function n(e, t = a.LogoSize.Medium) {
                return ("pair" === e.style ? [e.logoid, e.logoid2] : [e.logoid]).map(e => l.getSymbolLogoUrl(e, t)).filter(s.notNull)
            }

            function r(e) {
                return void 0 === e ? [] : d(n(e, a.LogoSize.Medium))
            }

            function d(e) {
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
        514515(e, t, i) {
            "use strict";
            i.d(t, {
                ControlBarNavigation: () => He
            });
            var s = i(413274),
                a = i(779474),
                l = i(214041),
                o = i(979682),
                n = i(826408),
                r = i(122626),
                d = i(461165),
                u = i(618915),
                h = i(762304),
                c = i(756067),
                _ = i(117746),
                p = i(897278),
                g = i(386849),
                m = i(341456),
                b = function(e) {
                    return e[e.BarVisibleDistance = 100] = "BarVisibleDistance", e[e.BackButtonRightMargin = 14] = "BackButtonRightMargin", e[e.SingleButtonWidth = 36] = "SingleButtonWidth", e[e.GroupMargins = 14] = "GroupMargins", e[e.GoToRealtimeButtonWidth = 50] = "GoToRealtimeButtonWidth", e[e.LeftMargin = 50] = "LeftMargin", e[e.TimeAxisMainPaneMargin = 27] = "TimeAxisMainPaneMargin", e[e.PaneControlsHeight = 28] = "PaneControlsHeight", e
                }({}),
                v = function(e) {
                    return e.Maximize = "maximize", e.ResetScale = "resetScale", e.ZoomInZoomOut = "zoomInZoomOut", e.ScrollLeftRight = "scrollLeftRight", e
                }({});
            const S = [{
                    id: "maximize",
                    totalWidth: 50,
                    respectsTouchFeatureset: !1
                }, {
                    id: "resetScale",
                    totalWidth: 50,
                    respectsTouchFeatureset: !1
                }, {
                    id: "zoomInZoomOut",
                    totalWidth: 86,
                    respectsTouchFeatureset: !0
                }, {
                    id: "scrollLeftRight",
                    totalWidth: 86,
                    respectsTouchFeatureset: !0
                }],
                w = {
                    visibleGroups: new Set,
                    left: 0
                };
            var y = i(914487),
                f = i.n(y),
                C = i(93738),
                E = i(482514),
                V = i(805712),
                L = i(375349),
                M = i(867481),
                A = i(258551),
                T = i(653868),
                x = i(706360),
                W = i(357097),
                k = function(e) {
                    return e.ControlBar = "control-bar",
                        e.ZoomOutButton = "control-bar-zoom-out-button", e.ZoomInButton = "control-bar-zoom-in-button", e.MaximizeButton = "control-bar-maximize-button", e.ScrollLeftButton = "control-bar-scroll-left-button", e.ScrollRightButton = "control-bar-scroll-right-button", e.ResetScaleButton = "control-bar-reset-scale-button", e.BackToRealtime = "control-bar-back-to-realtime", e.BackToRealtimeButton = "control-bar-back-to-realtime-button", e
                }({}),
                I = i(121474),
                B = i.n(I),
                D = i(732039),
                H = i.n(D),
                P = i(549770),
                R = i.n(P),
                N = i(997834),
                O = i.n(N),
                z = i(247030),
                F = i.n(z),
                q = i(573582),
                G = i.n(q),
                Q = i(682273),
                Z = i.n(Q),
                U = i(378156),
                j = i.n(U),
                K = i(835550),
                X = i.n(K),
                $ = i(43185),
                Y = i.n($);
            const J = "mount-B8ZDLI98",
                ee = "wrapper-B8ZDLI98",
                te = "backWrapper-B8ZDLI98",
                ie = "controlBar-B8ZDLI98",
                se = "controlBarHidden-B8ZDLI98",
                ae = "button-B8ZDLI98",
                le = "controlBarConcealed-B8ZDLI98",
                oe = "group-B8ZDLI98",
                ne = "buttonActivated-B8ZDLI98",
                re = "buttonHidden-B8ZDLI98",
                de = "buttonConcealed-B8ZDLI98",
                ue = "buttonMoveLeft-B8ZDLI98",
                he = (0, L.humanReadableModifiers)(L.Modifiers.Alt, !1),
                ce = (0, L.humanReadableModifiers)(L.Modifiers.Shift, !1),
                _e = (0, L.humanReadableModifiers)(L.Modifiers.Mod, !1),
                pe = (0, V.hotKeySerialize)({
                    keys: [he, "R"],
                    text: "{0} + {1}"
                }),
                ge = (0, V.hotKeySerialize)({
                    keys: [he, "Click", he, "Enter"],
                    text: "{0} + {1}, {2} + {3}"
                }),
                me = (0, V.hotKeySerialize)({
                    keys: [Z()],
                    text: "{0}"
                }),
                be = (0, V.hotKeySerialize)({
                    keys: [j()],
                    text: "{0}"
                }),
                ve = (0, V.hotKeySerialize)({
                    keys: [_e, X()],
                    text: "{0} + {1}"
                }),
                Se = (0, V.hotKeySerialize)({
                    keys: [_e, Y()],
                    text: "{0} + {1}"
                }),
                we = (0, V.hotKeySerialize)({
                    keys: [he, ce, j()],
                    text: "{0} + {1} + {2}"
                }),
                ye = C.t(null, void 0, i(314534)),
                fe = C.t(null, void 0, i(487874)),
                Ce = C.t(null, void 0, i(551332)),
                Ee = C.t(null, void 0, i(671809)),
                Ve = C.t(null, void 0, i(241722)),
                Le = C.t(null, void 0, i(708233)),
                Me = C.t(null, void 0, i(207845)),
                Ae = C.t(null, void 0, i(660810)),
                Te = C.t(null, void 0, i(55364));

            function xe(e) {
                e.preventDefault()
            }

            function We(e) {
                const {
                    icon: t,
                    hotkey: i,
                    dataQaId: l,
                    title: o,
                    className: n,
                    isHidden: r,
                    isConcealed: d,
                    isActivated: u,
                    isToolbarItem: h,
                    preventContextMenu: _,
                    onClick: p,
                    onPressStart: g,
                    onPressStop: m
                } = e, [b, v] = (0, A.useRovingTabindexElement)(null), S = a.useRef(!1), w = a.useCallback(e => {
                    if (e.preventDefault(), void 0 === g) return void p ? .(e);
                    const t = S.current;
                    S.current = !1, t && 0 !== e.detail || (g(), m ? .())
                }, [p, g, m]), y = a.useCallback(e => {
                    e.preventDefault(), S.current = !0, g ? .()
                }, [g]), C = a.useCallback(() => {
                    S.current = !1, m ? .()
                }, [m]);
                let E = {};
                return void 0 !== g && (E = c.mobiletouch ? {
                    onTouchStart: y,
                    onTouchEnd: m,
                    onTouchCancel: C
                } : {
                    onMouseDown: y,
                    onMouseUp: m,
                    onMouseOut: m,
                    onMouseLeave: C
                }), (0, s.jsx)("button", {
                    ref: b,
                    type: "button",
                    tabIndex: h ? v : void 0,
                    className: f()("apply-common-tooltip", ae, n, {
                        [re]: r,
                        [de]: d,
                        [ne]: u
                    }),
                    title: o,
                    "aria-label": o,
                    "data-tooltip-hotkey": i,
                    "data-qa-id": l,
                    onContextMenu: _ ? xe : void 0,
                    onClick: w,
                    ...E,
                    children: (0, s.jsx)(M.Icon, {
                        icon: t
                    })
                })
            }

            function ke(e) {
                const {
                    layout: t,
                    bottom: i,
                    isEnabled: l,
                    isVisible: o,
                    isResetScalesAvailable: n,
                    isFullscreen: r,
                    wrapperRef: d,
                    controlBarRef: u,
                    handlers: h
                } = e, {
                    visibleGroups: c,
                    left: _
                } = (0, E.useWatchedValueReadonly)({
                    watchedValue: t
                }), p = (0, E.useWatchedValueReadonly)({
                    watchedValue: i
                }), g = (0, E.useWatchedValueReadonly)({
                    watchedValue: l
                }), m = (0,
                    E.useWatchedValueReadonly)({
                    watchedValue: o
                }), b = (0, E.useWatchedValueReadonly)({
                    watchedValue: n
                }), S = (0, E.useWatchedValueReadonly)({
                    watchedValue: r
                }), {
                    resetScales: w
                } = h, y = a.useCallback(e => {
                    0 === e.detail && document.activeElement === e.currentTarget && function(e) {
                        const t = e.closest('[role="toolbar"]');
                        if (null === t) return;
                        const i = (0, T.queryFocusableElements)(t).sort(T.navigationOrderComparator),
                            s = i.indexOf(e);
                        s <= 0 || ((0, x.becomeSecondaryElement)(e), (0, x.becomeMainElement)(i[s - 1]), i[s - 1].focus())
                    }(e.currentTarget), w()
                }, [w]);
                return (0, s.jsx)("div", {
                    ref: d,
                    className: ee,
                    "data-qa-id": k.ControlBar,
                    style: {
                        left: `${_}px`,
                        bottom: `${p}px`
                    },
                    children: (0, s.jsxs)(W.Toolbar, {
                        ref: u,
                        "aria-label": Te,
                        className: f()(ie, {
                            [se]: !g,
                            [le]: g && !m
                        }),
                        children: [c.has(v.ZoomInZoomOut) && (0, s.jsxs)("div", {
                            className: oe,
                            children: [(0, s.jsx)(We, {
                                icon: B(),
                                dataQaId: k.ZoomOutButton,
                                preventContextMenu: !0,
                                isToolbarItem: !0,
                                title: ye,
                                hotkey: Se,
                                onClick: h.zoomOut
                            }), (0, s.jsx)(We, {
                                icon: R(),
                                dataQaId: k.ZoomInButton,
                                preventContextMenu: !0,
                                isToolbarItem: !0,
                                title: fe,
                                hotkey: ve,
                                onClick: h.zoomIn
                            })]
                        }), c.has(v.Maximize) && (0, s.jsx)("div", {
                            className: oe,
                            children: (0, s.jsx)(We, {
                                icon: F(),
                                dataQaId: k.MaximizeButton,
                                preventContextMenu: !0,
                                isToolbarItem: !0,
                                title: S ? Ee : Ce,
                                hotkey: ge,
                                isActivated: S,
                                onClick: h.toggleMaximize
                            })
                        }), c.has(v.ScrollLeftRight) && (0, s.jsxs)("div", {
                            className: oe,
                            children: [(0, s.jsx)(We, {
                                icon: H(),
                                dataQaId: k.ScrollLeftButton,
                                className: ue,
                                preventContextMenu: !0,
                                isToolbarItem: !0,
                                title: Ve,
                                hotkey: me,
                                onPressStart: h.moveLeftStart,
                                onPressStop: h.moveStop
                            }), (0, s.jsx)(We, {
                                icon: H(),
                                preventContextMenu: !0,
                                isToolbarItem: !0,
                                dataQaId: k.ScrollRightButton,
                                title: Le,
                                hotkey: be,
                                onPressStart: h.moveRightStart,
                                onPressStop: h.moveStop
                            })]
                        }), c.has(v.ResetScale) && (0, s.jsx)("div", {
                            className: oe,
                            children: (0, s.jsx)(We, {
                                icon: O(),
                                dataQaId: k.ResetScaleButton,
                                preventContextMenu: !0,
                                isToolbarItem: !0,
                                title: Me,
                                hotkey: pe,
                                isHidden: !b,
                                onClick: y
                            })
                        })]
                    })
                })
            }

            function Ie(e) {
                const {
                    bottom: t,
                    marginRight: i,
                    isAvailable: a,
                    isVisible: l,
                    wrapperRef: o,
                    onClick: n
                } = e, r = (0, E.useWatchedValueReadonly)({
                    watchedValue: t
                }), d = (0, E.useWatchedValueReadonly)({
                    watchedValue: i
                }), u = (0, E.useWatchedValueReadonly)({
                    watchedValue: a
                }), h = (0, E.useWatchedValueReadonly)({
                    watchedValue: l
                });
                return (0, s.jsx)("div", {
                    ref: o,
                    className: f()(ee, te),
                    "data-qa-id": k.BackToRealtime,
                    style: {
                        bottom: `${r}px`,
                        marginRight: `${d}px`
                    },
                    children: (0, s.jsx)(We, {
                        icon: G(),
                        dataQaId: k.BackToRealtimeButton,
                        title: Ae,
                        hotkey: we,
                        className: ie,
                        isHidden: !u,
                        isConcealed: u && !h,
                        onClick: n
                    })
                })
            }
            var Be = i(349781);
            const De = {
                zoomInOut: !0,
                maximize: !0,
                scrollLeftRight: !0,
                resetScale: !0,
                goToRealtime: !0
            };
            class He {
                destroy() {
                    null !== this._visibilityTypeProperty && (this._visibilityTypeProperty.destroy(), this._visibilityTypeProperty = null), this._detachControlBarVisibilityHandler(), this._detachBackButtonVisibilityHandler(), null !== this._priceAxisChanged && (this._priceAxisChanged.unsubscribe(this, this._updateBackBtnPosition), this._priceAxisChanged = null), clearInterval(this._checkIntervalId), null !== this._rafId && (this._window().cancelAnimationFrame(this._rafId), this._rafId = null), this._resetScalesAvailable ? .destroy();
                    const e = this._chart.getResizerDetacher();
                    e.fullscreenable.unsubscribe(this._boundUpdateMaximizeButtonsVisibility), e.fullscreen.unsubscribe(this._boundToggleFullscreenButtons), this._root.unmount(), this._mount.remove(), this._chart = null
                }
                updatePosition() {
                    const e = this._targetPaneWidget = this._getTargetPaneWidget();
                    if (null === e) return;
                    const t = e.getElement().querySelector(".chart-markup-table .pane");
                    if (null === t) return;
                    this._paneWidth = e.width(), this._leftPriceScaleWidth = this._chart.getPriceAxisMaxWidthByName("left"), this._rightPriceScaleWidth = this._chart.getPriceAxisMaxWidthByName("right");
                    const i = this._parent.getBoundingClientRect().bottom - t.getBoundingClientRect().bottom + this._bottomMargin(e);
                    this._bottom.setValue(i), this._updateGroupLayout()
                }
                _view() {
                    return (0, s.jsxs)(s.Fragment, {
                        children: [(0, s.jsx)(ke, {
                            layout: this._groupLayout,
                            bottom: this._bottom,
                            isEnabled: this._controlBarEnabledWV,
                            isVisible: this._controlBarVisibleWV,
                            isResetScalesAvailable: this._resetScalesAvailableWV,
                            isFullscreen: this._fullscreenWV,
                            wrapperRef: this._wrapperRef,
                            controlBarRef: this._controlBarRef,
                            handlers: this._handlers
                        }), (0, s.jsx)(Ie, {
                            bottom: this._bottom,
                            marginRight: this._backMarginRight,
                            isAvailable: this._backButtonAvailableWV,
                            isVisible: this._backButtonVisibleWV,
                            wrapperRef: this._backWrapperRef,
                            onClick: this._handlers.scrollToRealtime
                        })]
                    })
                }
                _window() {
                    return this._mount.ownerDocument.defaultView
                }
                _getTargetPaneWidget() {
                    const e = this._chart.maximizedPaneWidget();
                    if (e) return e;
                    const t = this._wrapperRef.current ? .clientHeight ? ? 0,
                        i = [...this._chart.paneWidgets()].reverse();
                    for (const e of i)
                        if (e.height() >= t + b.PaneControlsHeight + this._bottomMargin(e)) return e;
                    return null
                }
                _bottomMargin(e) {
                    return e.containsMainSeries() ? b.TimeAxisMainPaneMargin : 0
                }
                _init() {
                    this._chart.withModel(this, () => {
                        this._chartModel = this._chart.model(), this._initVisibility(), this._priceAxisChanged = this._chart.getPriceAxisWidthChangedByName("right"), this._priceAxisChanged.subscribe(this, this._updateBackBtnPosition), this._resetScalesAvailable = this._chartModel.model().resetScalesAvailable().spawn(), this._resetScalesAvailable.subscribe(e => this._resetScalesAvailableWV.setValue(e), {
                            callWithLast: !0
                        });
                        const e = this._chart.getResizerDetacher();
                        e.fullscreenable.subscribe(this._boundUpdateMaximizeButtonsVisibility), e.fullscreen.subscribe(this._boundToggleFullscreenButtons, {
                            callWithLast: !0
                        }), this._updateMaximizeButtonsVisibility(), this._updateBackBtnPosition()
                    })
                }
                _checkBackButtonVisibility() {
                    if (null === this._chartModel || !this._options.goToRealtime) return;
                    const e = this._backButtonAllowed && this._chartModel.timeScale().rightOffset() < 0;
                    this._backButtonAvailableWV.setValue(e);
                    const t = e && this._backButtonCanBeVisible;
                    t !== this._backButtonVisible && (this._backButtonVisible = t, this._backButtonVisibleWV.setValue(t))
                }
                _initVisibility() {
                    this._visibilityTypeProperty = (0, r.combine)((e, t) => null !== t ? g.ActualBehaviorVisibilityType.AlwaysOff : e, (0, u.convertPropertyToWatchedValue)((0, p.actualBehavior)()).ownership(), (0, m.getSeriesDisplayErrorWV)((0, n.ensureNotNull)(this._chartModel).mainSeries()).ownership()),
                        this._visibilityTypeProperty.subscribe(this._onVisibilityTypeChange, {
                            callWithLast: !0
                        })
                }
                _configureBackButtonVisibility(e) {
                    this._backButtonAllowed = e !== g.ActualBehaviorVisibilityType.AlwaysOff, e === g.ActualBehaviorVisibilityType.AlwaysOff ? (clearInterval(this._checkIntervalId), this._checkIntervalId = void 0) : this._checkIntervalId = this._checkIntervalId ? ? setInterval(() => this._checkBackButtonVisibility(), 1e3), c.isAnyMobile ? this._backButtonCanBeVisible = e !== g.ActualBehaviorVisibilityType.AlwaysOff : e === g.ActualBehaviorVisibilityType.AlwaysOn || e === g.ActualBehaviorVisibilityType.AlwaysOff ? (this._backButtonCanBeVisible = e === g.ActualBehaviorVisibilityType.AlwaysOn, this._detachBackButtonVisibilityHandler()) : (this._backButtonCanBeVisible = !1, this._attachBackButtonVisibilityHandler()), this._checkBackButtonVisibility()
                }
                _attachControlBarVisibilityHandler() {
                    this._parent.addEventListener("mousemove", this._controlsBarVisibilityHandler), this._parent.addEventListener("mouseleave", this._controlsBarVisibilityHandler)
                }
                _detachControlBarVisibilityHandler() {
                    this._parent.removeEventListener("mousemove", this._controlsBarVisibilityHandler, !1), this._parent.removeEventListener("mouseleave", this._controlsBarVisibilityHandler, !1)
                }
                _attachBackButtonVisibilityHandler() {
                    this._parent.addEventListener("mousemove", this._visibilityBackButtonHandler), this._parent.addEventListener("mouseleave", this._visibilityBackButtonHandler)
                }
                _detachBackButtonVisibilityHandler() {
                    this._parent.removeEventListener("mousemove", this._visibilityBackButtonHandler, !1), this._parent.removeEventListener("mouseleave", this._visibilityBackButtonHandler, !1)
                }
                _checkIsPointerNearBox(e, t) {
                    if (!(e.buttons || null !== this._chartModel && this._chartModel.lineBeingCreated())) {
                        if ("mousemove" === e.type) {
                            const i = b.BarVisibleDistance - (this._targetPaneWidget ? this._bottomMargin(this._targetPaneWidget) : 0);
                            return e.clientX >= t.left - b.BarVisibleDistance && e.clientX <= t.right + b.BarVisibleDistance && e.clientY >= t.top - i && e.clientY <= t.bottom + b.BarVisibleDistance
                        }
                        return !1
                    }
                }
                _setRAF() {
                    null === this._rafId && (this._rafId = this._window().requestAnimationFrame(() => {
                        this._rafId = null, this._checkBackButtonVisibility(), this._updateControlBarVisibility()
                    }))
                }
                _updateControlBarVisibility() {
                    this._controlBarVisibleWV.setValue(this._controlBarVisible)
                }
                _updateBackBtnPosition() {
                    const e = this._chart.getPriceAxisMaxWidthByName("right") + b.BackButtonRightMargin;
                    this._backMarginRight.setValue(e)
                }
                _updateGroupLayout() {
                    const e = new Set;
                    this._isMaximizeButtonAvailable() && e.add(v.Maximize), this._options.resetScale && e.add(v.ResetScale), this._options.zoomInOut && e.add(v.ZoomInZoomOut), this._options.scrollLeftRight && e.add(v.ScrollLeftRight), this._groupLayout.setValue(function(e) {
                        const {
                            paneWidth: t,
                            leftPriceScaleWidth: i,
                            rightPriceScaleWidth: s,
                            available: a,
                            isMobile: l,
                            showButtonsOnTouch: o
                        } = e, n = i + t, r = (n + s) / 2;
                        let d = 2 * Math.min(n - r, r - i) - 50 - 50,
                            u = !1;
                        const h = new Set;
                        let c = 0;
                        for (const e of S) a.has(e.id) && (!l || !e.respectsTouchFeatureset || o) && (d -= e.totalWidth, d < 0 || u ? u = !0 : (h.add(e.id), c += e.totalWidth));
                        return {
                            visibleGroups: h,
                            left: (t + i + s) / 2 - Math.ceil(c / 2)
                        }
                    }({
                        paneWidth: this._paneWidth,
                        leftPriceScaleWidth: this._leftPriceScaleWidth,
                        rightPriceScaleWidth: this._rightPriceScaleWidth,
                        available: e,
                        isMobile: c.isAnyMobile,
                        showButtonsOnTouch: this._showButtonsOnTouch
                    }))
                }
                _updateMaximizeButtonsVisibility() {
                    this._updateGroupLayout()
                }
                _toggleFullscreenButtons() {
                    this._fullscreenWV.setValue(this._chart.inFullscreen())
                }
                _isMaximizeButtonAvailable() {
                    return !!this._options.maximize && (!!this._chart.getResizerDetacher().fullscreenable.value() && !Be.mediaState.isPhoneSizeDevice())
                }
                _trackEvent(e) {
                    this._chart.onWidget() || (0, _.trackEvent)("Navigation button", e)
                }
                constructor(e, t, i) {
                    this._showButtonsOnTouch = (0, h.isFeaturesetEnabled)("show_zoom_and_move_buttons_on_touch"), this._wrapperRef = a.createRef(), this._controlBarRef = a.createRef(), this._backWrapperRef = a.createRef(), this._bottom = new d.WatchedValue(0), this._groupLayout = new d.WatchedValue(w), this._controlBarEnabledWV = new d.WatchedValue(!1), this._controlBarVisibleWV = new d.WatchedValue(!1), this._backButtonAvailableWV = new d.WatchedValue(!1), this._backButtonVisibleWV = new d.WatchedValue(!1), this._backMarginRight = new d.WatchedValue(0), this._resetScalesAvailableWV = new d.WatchedValue(!1), this._fullscreenWV = new d.WatchedValue(!1), this._targetPaneWidget = null, this._backButtonVisible = !1, this._backButtonCanBeVisible = !1, this._backButtonAllowed = !1, this._chartModel = null, this._controlBarVisible = !1, this._priceAxisChanged = null, this._resetScalesAvailable = null, this._rafId = null, this._visibilityTypeProperty = null, this._boundUpdateMaximizeButtonsVisibility = this._updateMaximizeButtonsVisibility.bind(this), this._boundToggleFullscreenButtons = this._toggleFullscreenButtons.bind(this), this._paneWidth = 0, this._leftPriceScaleWidth = 0, this._rightPriceScaleWidth = 0, this._handlers = {
                            zoomIn: () => {
                                null !== this._chartModel && this._chartModel.zoomIn(), this._trackEvent("Zoom In")
                            },
                            zoomOut: () => {
                                null !== this._chartModel && this._chartModel.zoomOut(), this._trackEvent("Zoom Out")
                            },
                            moveLeftStart: () => {
                                this._chart.scrollHelper().moveByBar(1), this._trackEvent("Move Left")
                            },
                            moveRightStart: () => {
                                this._chart.scrollHelper().moveByBar(-1), this._trackEvent("Move Right")
                            },
                            moveStop: () => this._chart.scrollHelper().stopMove(),
                            resetScales: () => {
                                this._chart.GUIResetScales(), this._trackEvent("Reset to Default Settings")
                            },
                            toggleMaximize: () => {
                                this._chart.setActive(!0), this._fullscreenWV.value() ? (this._chart.getResizerDetacher().exitFullscreen(), this._trackEvent(" Restore Chart")) : (this._chart.getResizerDetacher().requestFullscreen(), this._trackEvent(" Maximize Chart"))
                            },
                            scrollToRealtime: () => {
                                this._chart.scrollHelper().scrollToRealtime(!0, () => this._checkBackButtonVisibility())
                            }
                        }, this._onVisibilityTypeChange = e => {
                            this._controlBarEnabledWV.setValue(e !== g.ActualBehaviorVisibilityType.AlwaysOff), e === g.ActualBehaviorVisibilityType.AlwaysOn || e === g.ActualBehaviorVisibilityType.AlwaysOff ? (this._controlBarVisible = e === g.ActualBehaviorVisibilityType.AlwaysOn, this._detachControlBarVisibilityHandler()) : (this._controlBarVisible = !1, this._attachControlBarVisibilityHandler()), this._configureBackButtonVisibility(e), this._updateControlBarVisibility()
                        },
                        this._visibilityBackButtonHandler = e => {
                            const t = this._backWrapperRef.current;
                            if (null === t) return;
                            const i = this._checkIsPointerNearBox(e, t.getBoundingClientRect());
                            void 0 !== i && this._backButtonCanBeVisible !== i && (this._backButtonCanBeVisible = i, this._setRAF())
                        }, this._controlsBarVisibilityHandler = e => {
                            const t = this._controlBarRef.current;
                            if (null === t) return;
                            const i = this._checkIsPointerNearBox(e, t.getBoundingClientRect());
                            void 0 !== i && this._controlBarVisible !== i && (this._controlBarVisible = i, this._setRAF())
                        }, this._chart = e, this._parent = t, this._options = Object.assign({}, De, i), this._mount = document.createElement("div"), this._mount.className = J, this._parent.appendChild(this._mount), this._root = (0, o.createRoot)(this._mount), (0, l.flushSync)(() => this._root.render(this._view())), this._init(), this.updatePosition()
                }
            }
        },
        1582(e, t, i) {
            "use strict";
            i.d(t, {
                icons: () => a
            });
            var s = i(93738);
            const a = [{
                icon: "🔶",
                label: s.t(null, void 0, i(479078))
            }, {
                icon: "🍀",
                label: s.t(null, void 0, i(7605))
            }, {
                icon: "💧",
                label: s.t(null, void 0, i(573347))
            }, {
                icon: "❤️",
                label: s.t(null, void 0, i(615221))
            }, {
                icon: "💩",
                label: s.t(null, void 0, i(923909))
            }]
        },
        78980(e, t, i) {
            "use strict";
            i.d(t, {
                LegendWidget: () => Kl
            });
            var s = i(932520),
                a = i(587168),
                l = i(826408),
                o = i(478243),
                n = i(762304),
                r = i(461165),
                d = i(122626),
                u = i(722938),
                h = i(141182),
                c = i(375349),
                _ = i(614312),
                p = i(756067);

            function g(e, t) {
                null === e.firstChild ? e.textContent = t : e.firstChild.nodeValue = t
            }
            var m = i(706360),
                b = i(653868),
                v = i(412484),
                S = i(156824),
                w = i(413274),
                y = i(779474),
                f = i(214041),
                C = i(515305);

            function E(e) {
                const {
                    container: t,
                    ...i
                } = e;
                return f.render((0, w.jsx)(C.StatusesPill, { ...i
                }), t), () => {
                    f.unmountComponentAtNode(t), e.showTooltipOverrideCallback ? .(!0)
                }
            }
            var V = i(631548),
                L = i(853086),
                M = function(e) {
                    return e[e.Main = 0] = "Main", e[e.Sources = 1] = "Sources", e
                }({}),
                A = function(e) {
                    return e[e.Background = 0] = "Background", e[e.Foreground = 1] = "Foreground", e
                }({});
            const T = v.trackingModeIsAvailable ? 44 : 28;
            var x = i(630764),
                W = i(797176),
                k = function(e) {
                    return e[e.SeriesTitle = 0] = "SeriesTitle", e[e.SeriesDescription = 1] = "SeriesDescription", e[e.SeriesInterval = 2] = "SeriesInterval", e[e.SeriesProvider = 3] = "SeriesProvider", e[e.SeriesExchange = 4] = "SeriesExchange", e[e.SeriesStyle = 5] = "SeriesStyle", e[e.SeriesPriceSource = 6] = "SeriesPriceSource", e[e.SeriesMetric = 7] = "SeriesMetric", e[e.DataSourceTitle = 8] = "DataSourceTitle", e[e.DataSourceSymbolTitle = 9] = "DataSourceSymbolTitle", e[e.DataSourceDescription = 10] = "DataSourceDescription", e[e.DataSourceExtraTitle = 11] = "DataSourceExtraTitle", e[e.DataSourceMetric = 12] = "DataSourceMetric", e[e.DataSourceInput = 13] = "DataSourceInput", e
                }({}),
                I = function(e) {
                    return e.Small = "small", e.Large = "large", e
                }({}),
                B = i(138615),
                D = i(752033),
                H = i(486770),
                P = i(93738),
                R = i(862249),
                N = i(878008),
                O = i(117746);

            function z(e) {
                (0, O.trackEvent)("GUI", "Legend action", e)
            }
            var F = i(965735),
                q = i(546798);

            function G(e) {
                return (0, o.isObject)(e) && "items" in e
            }

            function Q(e) {
                return void 0 !== e ? H.resetTransparency(e) : e
            }
            const Z = new R.TranslatedString("show {title}", P.t(null, void 0, i(72509))),
                U = new R.TranslatedString("hide {title}", P.t(null, void 0, i(589815))),
                j = P.t(null, void 0, i(897309)),
                K = P.t(null, void 0, i(769391));
            class X {
                destroy() {
                    this._symbolLogoViewModel.value() ? .destroy(), this._destroyed = !0
                }
                titles() {
                    return this._titles.readonly()
                }
                values() {
                    return this._values.readonly()
                }
                actions() {
                    return this._actions
                }
                disabled() {
                    return this._disabled.readonly()
                }
                disabledOnInterval() {
                    return this._disabledOnInterval.readonly()
                }
                selected() {
                    return this._selected.readonly()
                }
                loading() {
                    return this._loading.readonly()
                }
                isTitleHidden() {
                    return this._isTitleHidden.readonly()
                }
                isRowHidden() {
                    return this._isRowHidden.readonly()
                }
                isEditable() {
                    return this._isEditable.readonly()
                }
                symbolLogoViewModel() {
                    return this._symbolLogoViewModel
                }
                update() {
                    this._updateTitles(), this._updateValues(), this._updateStates(), this.symbolLogoViewModel() ? .value() ? .update()
                }
                onToggleDisabled() {
                    const e = this._source.properties().childs().visible,
                        t = !e.value();
                    this._model.setProperty(e, t, (t ? Z : U).format({
                        title: new R.TranslatedString(this._source.name(), this._source.title(q.TitleDisplayTarget.StatusLine))
                    })), z((t ? "Show" : "Hide") + " source")
                }
                async onShowSettings(e, t) {
                    if (!this._source.userEditEnabled()) return;
                    const i = e || "settings";
                    this._onShowSettingsAbortController && !this._onShowSettingsAbortController.signal.aborted && this._onShowSettingsAbortController.abort(i);
                    const s = this._onShowSettingsAbortController = new AbortController;
                    t && s.signal.addEventListener("abort", () => {
                        s.signal.reason !== i && t()
                    }, {
                        once: !0
                    });
                    const a = () => s.abort();
                    z("Settings for source"), this.setSourceSelected();
                    try {
                        const t = await this._callbacks.showChartPropertiesForSource(this._source, e);
                        t ? (t.visible().subscribe(a, {
                            once: !0
                        }), s.signal.addEventListener("abort", () => {
                            t.visible().unsubscribe(a), t.hide()
                        }, {
                            once: !0
                        })) : a()
                    } catch {
                        a()
                    }
                }
                setSourceSelected() {
                    this._model.selectionMacro(e => {
                        e.clearSelection(), e.addItemToSelection(this._source)
                    })
                }
                chartModelId() {
                    return this._model.id()
                }
                async _moreActionHandler(e, t) {
                    if (!this._options.readOnlyMode)
                        if (e.preventDefault(), !this._moreActionAbortController || this._moreActionAbortController.signal.aborted) {
                            const i = this._moreActionAbortController = new AbortController;
                            i.signal.addEventListener("abort", t, {
                                once: !0
                            });
                            const s = () => i.abort();
                            this.setSourceSelected();
                            try {
                                const t = await this._onShowMoreActions(e, s);
                                i.signal.aborted && t && t.hide()
                            } catch {
                                s()
                            }
                        } else this._moreActionAbortController.abort()
                }
                _updateStates() {
                    this._disabled.setValue(this._getDisabledState()), this._disabledOnInterval.setValue(this._getDisabledOnIntervalState()), this._selected.setValue(this._model.selection().isSelected(this._source)), this._isEditable.setValue(this._getIsEditable()), this._updateLoadingStatus()
                }
                _hasValues() {
                    return this._values.value().length > 0
                }
                _getEyeTitle() {
                    return this._disabled.value() ? j : K
                }
                _getIsEditable() {
                    return this._source.userEditEnabled()
                }
                _getDisabledState() {
                    return !this._source.properties().visible.value()
                }
                _updateRowVisibilities() {
                    this._isRowHidden.setValue(this._getRowHiddenValue())
                }
                _getRowHiddenValue() {
                    return this._options.readOnlyMode && this._disabled.value() || this._isTitleHidden.value() && (this._isValuesHidden.value() || this._disabled.value())
                }
                async _onShowMoreActions(e, t) {
                    return z("Show source context menu"),
                        this._callbacks.showContextMenuForSources([this._source], this._calcNewPosition(e), { ...this._contextMenuOptions,
                            isKeyboardEvent: !(0, L.isTouchEvent)(e) && (0, D.isKeyboardClick)(e),
                            startedFrom: W.OrderStartedFrom.ChartSymbolTitle
                        }, {
                            origin: N.LEGEND_PROPERTIES_CONTEXT_MENU_ORIGIN,
                            onClose: t
                        })
                }
                _calcNewPosition(e) {
                    let t = {};
                    if ((0, L.isTouchEvent)(e) && e.touches.length > 0) t = {
                        clientX: e.touches[0].clientX,
                        clientY: e.touches[0].clientY
                    };
                    else if (null !== e.target) {
                        const i = e.target.getBoundingClientRect();
                        t = {
                            clientX: (0, F.isRtl)() ? i.right : i.left,
                            clientY: i.top + i.height + 3
                        }
                    } else {
                        const i = e;
                        t = {
                            clientX: i.clientX,
                            clientY: i.clientY
                        }
                    }
                    return t
                }
                constructor(e, t, s, a, l) {
                    this._titles = new B.WatchedObject([]), this._values = new r.WatchedValue([]), this._actions = [], this._loading = new r.WatchedValue(!1), this._symbolLogoViewModel = new r.WatchedValue(null), this._moreActionAriaLabel = new r.WatchedValue(""), this._destroyed = !1, this._moreActionAbortController = null, this._onShowSettingsAbortController = null, this._updateLoadingStatus = () => {
                        this._loading.setValue(this._source.isLoading())
                    }, this._model = e, this._source = t, this._options = s, this._callbacks = a, this._contextMenuOptions = l, this._disabled = new r.WatchedValue(this._getDisabledState()), this._disabledOnInterval = new r.WatchedValue(this._getDisabledOnIntervalState()), this._selected = new r.WatchedValue(!1), this._isTitleHidden = new r.WatchedValue(this._getTitleHiddenValue()), this._isValuesHidden = new r.WatchedValue(this._getValuesHiddenValue()), this._isRowHidden = new r.WatchedValue(this._getRowHiddenValue()), this._isEditable = new r.WatchedValue(this._getIsEditable()), (0, d.combine)((e, t, i) => ({}), this._isTitleHidden.weakReference(), this._isValuesHidden.weakReference(), this._disabled.weakReference()).subscribe(this._updateRowVisibilities.bind(this)), this._values.subscribe(() => {
                        this._isValuesHidden.setValue(this._getValuesHiddenValue())
                    }), this._titles.subscribe(e => {
                        this._moreActionAriaLabel.setValue(function(e) {
                            const t = e.find(e => !G(e) && "" !== e.title);
                            return void 0 === t ? "" : P.t(null, {
                                replace: {
                                    title: t.title
                                }
                            }, i(20319))
                        }(e))
                    })
                }
            }
            var $ = function(e) {
                    return e.LegendTitle = "legend-source-title", e.LegendDescription = "legend-source-description", e.LegendMetric = "legend-source-metric", e.LegendInterval = "legend-source-interval", e.LegendProvider = "legend-source-provider", e.LegendExchange = "legend-source-exchange", e.LegendStyle = "legend-source-style", e.LegendPriceSource = "legend-source-price-source", e
                }({}),
                Y = function(e) {
                    return e[e.Tiny = 1] = "Tiny", e[e.Small = 2] = "Small", e[e.Medium = 3] = "Medium", e[e.Large = 4] = "Large", e
                }({}),
                J = function(e) {
                    return e[e.NoIntervalForMultiChart = 1] = "NoIntervalForMultiChart", e[e.NoExchangeProviderAndInterval = 2] = "NoExchangeProviderAndInterval", e[e.AllVisible = 3] = "AllVisible", e
                }({}),
                ee = i(880098),
                te = i(922038),
                ie = i(764861),
                se = i(128292),
                ae = i(979682);
            const le = "blockHidden-ObxH55H6";
            const oe = (ne = se.Loader, re = {
                staticPosition: !0,
                size: se.LoaderSize.Small
            }, (e, t) => function(e, t, i, s) {
                const a = document.createElement("span"),
                    l = (0, ae.createRoot)(a);
                n(!1);
                const {
                    className: o
                } = s ? ? {};
                return o && a.classList.add(o), l.render((0, y.createElement)(t, i)), e && r(e), {
                    toggleVisibility: n,
                    destroy: function() {
                        l.unmount()
                    },
                    mountTo: r
                };

                function n(e) {
                    a.classList.toggle(le, !e)
                }

                function r(e) {
                    e.appendChild(a)
                }
            }(e, ne, re, t));
            var ne, re, de = i(167502),
                ue = i(914487),
                he = i.n(ue),
                ce = i(67175),
                _e = i(691266),
                pe = i(743694),
                ge = i(428329),
                me = i(842919),
                be = i(950505);
            const ve = "legend-quatTGAC",
                Se = "legend_withHiddenActions-quatTGAC",
                we = "item-quatTGAC",
                ye = "hideInvisibleHover-quatTGAC",
                fe = "button-quatTGAC",
                Ce = "buttons-quatTGAC",
                Ee = "withAction-quatTGAC",
                Ve = "selected-quatTGAC",
                Le = "last-quatTGAC",
                Me = "statusesWrapper-quatTGAC",
                Ae = "statusesWrapper__statuses-quatTGAC",
                Te = "text-quatTGAC",
                xe = "noWrapWrapper-quatTGAC",
                We = "collapsedSourcesCounter-quatTGAC",
                ke = "noWrap-quatTGAC",
                Ie = "series-quatTGAC",
                Be = "valuesAdditionalWrapper-quatTGAC",
                De = "valueItem-quatTGAC",
                He = "hideUniportantValueItems-quatTGAC",
                Pe = "unimportant-quatTGAC",
                Re = "valuesWrapper-quatTGAC",
                Ne = "wrappable-quatTGAC",
                Oe = "directionColumn-quatTGAC",
                ze = "titlesWrapper-quatTGAC",
                Fe = "logoWrapper-quatTGAC",
                qe = "buttonsWrapper-quatTGAC",
                Ge = "withLabelledStatuses-quatTGAC",
                Qe = "statusesWrapper__labelled-quatTGAC",
                Ze = "statusesWrapper_filled-quatTGAC",
                Ue = "pairContainer-quatTGAC",
                je = "logo-quatTGAC",
                Ke = "hidden-quatTGAC",
                Xe = "noActions-quatTGAC",
                $e = "titlesGroupWrapper-quatTGAC",
                Ye = "titleWrapper-quatTGAC",
                Je = "title-quatTGAC",
                et = "withDot-quatTGAC",
                tt = "titleWrapper__active-quatTGAC",
                it = "accessible-quatTGAC",
                st = "disabled-quatTGAC",
                at = "disabledOnInterval-quatTGAC",
                lt = "withCustomTextColor-quatTGAC",
                ot = "study-quatTGAC",
                nt = "mainTitle-quatTGAC",
                rt = "metricTitle-quatTGAC",
                dt = "inputTitle-quatTGAC",
                ut = "hideValues-quatTGAC",
                ht = "has5Buttons-quatTGAC",
                ct = "withTail-quatTGAC",
                _t = "loader-quatTGAC",
                pt = "valueValue-quatTGAC",
                gt = "valueTitle-quatTGAC",
                mt = "descTitle-quatTGAC",
                bt = "intervalTitle-quatTGAC",
                vt = "providerTitle-quatTGAC",
                St = "exchangeTitle-quatTGAC",
                wt = "styleTitle-quatTGAC",
                yt = "priceSourceTitle-quatTGAC",
                ft = "flagged-quatTGAC",
                Ct = "medium-quatTGAC",
                Et = "minimized-quatTGAC",
                Vt = "micro-quatTGAC",
                Lt = "linked-quatTGAC",
                Mt = "onlyOneButtonCanBeStick-quatTGAC",
                At = "touchMode-quatTGAC",
                Tt = "buttonIcon-quatTGAC",
                xt = "button__active-quatTGAC",
                Wt = "flag-quatTGAC",
                kt = "eye-quatTGAC",
                It = "eyeLoading-quatTGAC",
                Bt = "linking-quatTGAC",
                Dt = "intervalEye-quatTGAC",
                Ht = "markerContainer-quatTGAC",
                Pt = "flagWrapper-quatTGAC",
                Rt = "sourcesWrapper-quatTGAC",
                Nt = "legendMainSourceWrapper-quatTGAC",
                Ot = "sources-quatTGAC",
                zt = "togglerWrapper-quatTGAC",
                Ft = "togglerWrapper__loader-quatTGAC",
                qt = "toggler-quatTGAC pane-button-iRhkmFyF",
                Gt = "onlyOneSourceShown-quatTGAC",
                Qt = "counter-quatTGAC",
                Zt = "iconArrow-quatTGAC",
                Ut = "objectTree-quatTGAC",
                jt = "closed-quatTGAC",
                Kt = "saveArrowWidth-quatTGAC",
                Xt = "objectsTreeCanBeShown-quatTGAC",
                $t = "hideRestrictedValues-quatTGAC";
            class Yt {
                destroy() {
                    this._logoWrapper ? .remove(), this._logoWrapper = null, this._pairContainer = null, this._primaryLogo = null, this._secondaryLogo = null, this._logoContainer = null, this._symbolLetterContainer = null, this._logoUrls.destroy(), this._isLogoVisible.destroy(), this._abortController.abort()
                }
                getElement() {
                    return this._logoWrapper
                }
                _renderSymbolLogo() {
                    if (!this._logoWrapper) {
                        const e = this._logoWrapper = document.createElement("div");
                        e.classList.add(Fe), e.dataset.qaId = "legend-logo-wrapper";
                        const t = this._pairContainer = e.appendChild(document.createElement("span"));
                        t.classList.add(Ue, Ke);
                        const i = t.appendChild(document.createElement("span"));
                        i.className = (0, ce.getBlockStyleClasses)(_e.CircleLogoSize.XXXSmall);
                        (this._secondaryLogo = i.appendChild(document.createElement("span"))).className = he()((0, ce.getLogoStyleClasses)(_e.CircleLogoSize.XXXSmall), je);
                        (this._primaryLogo = i.appendChild(document.createElement("span"))).className = he()((0, ce.getLogoStyleClasses)(_e.CircleLogoSize.XXXSmall), je);
                        (this._logoContainer = e.appendChild(document.createElement("span"))).className = he()((0, pe.getStyleClasses)(_e.CircleLogoSize.XXXSmall), je, be.hiddenCircleLogoClass);
                        (this._symbolLetterContainer = e.appendChild(document.createElement("span"))).className = he()((0, pe.getStyleClasses)(_e.CircleLogoSize.XXXSmall), je), this._updateSymbolLetter()
                    }
                }
                _updateSymbolLetter() {
                    if (this._symbolLetterContainer) {
                        const e = (0, ge.safeShortName)(this._model.symbol() ? ? "")[0];
                        g(this._symbolLetterContainer, e)
                    }
                }
                constructor(e) {
                    this._lastDrawnLogos = [], this._logoWrapper = null, this._pairContainer = null, this._primaryLogo = null, this._secondaryLogo = null, this._logoContainer = null, this._symbolLetterContainer = null, this._abortController = new AbortController, this._updateLogoVisibility = e => {
                        this._logoWrapper && this._logoWrapper.classList.toggle(Ke, !e)
                    }, this._updateSymbolLogo = async e => {
                        if (null === this._logoWrapper && this._renderSymbolLogo(), 0 !== this._lastDrawnLogos.length && 0 !== e.length && (0, de.default)(this._lastDrawnLogos, e)) return;
                        const t = await (i = e, s = this._abortController.signal, Promise.all(i.map(e => (0, me.getImage)(`symbol_logo_${e}`, e, ei, s).then(e => e.cloneNode())))).catch(() => []);
                        var i, s;
                        switch (t.length) {
                            case 0:
                                this._pairContainer ? .classList.add(Ke), this._logoContainer ? .classList.add(be.hiddenCircleLogoClass), this._updateSymbolLetter(), this._symbolLetterContainer ? .classList.remove(be.hiddenCircleLogoClass), this._lastDrawnLogos = e;
                                break;
                            case 1:
                                Jt(this._logoContainer, t[0]), this._pairContainer ? .classList.add(Ke), this._logoContainer ? .classList.remove(be.hiddenCircleLogoClass), this._symbolLetterContainer ? .classList.add(be.hiddenCircleLogoClass), this._lastDrawnLogos = e;
                                break;
                            case 2:
                                Jt(this._primaryLogo, t[0]), Jt(this._secondaryLogo, t[1]), this._pairContainer ? .classList.remove(Ke), this._logoContainer ? .classList.add(be.hiddenCircleLogoClass), this._symbolLetterContainer ? .classList.add(be.hiddenCircleLogoClass), this._lastDrawnLogos = e
                        }
                    }, this._model = e, this._renderSymbolLogo(), this._logoUrls = e.symbolLogoUrls().spawn(), this._logoUrls.subscribe(this._updateSymbolLogo, {
                        callWithLast: !0
                    }), this._isLogoVisible = e.isSymbolLogoVisible().spawn(), this._isLogoVisible.subscribe(this._updateLogoVisibility, {
                        callWithLast: !0
                    })
                }
            }

            function Jt(e, t) {
                e && e.replaceChildren(t)
            }

            function ei(e) {
                e.crossOrigin = "", e.decoding = "async"
            }
            var ti = i(543019);
            const ii = p.isAnyMobile;

            function si(e, t) {
                e.dataset.status = t ? "loading" : void 0
            }
            const ai = (0, V.mergeThemes)(C.DEFAULT_STATUS_RENDERER_THEME, {
                statusesWrap: Ae
            });
            class li {
                destroy() {
                    if (this._toggleHiddenActions = null, this._disabled.destroy(), this._disabledOnInterval.destroy(), this._selected.destroy(), this._loading.destroy(), this._isTitleHidden.destroy(), this._isRowHidden.destroy(), this._customTextColor.destroy(), this._loader ? .destroy(), this._isMultipleLayout.destroy(), this._model.symbolLogoViewModel().unsubscribe(this._updateSymbolLogoRenderer), this._symbolLogoRenderer ? .destroy(), null !== this._disableTimeout && clearTimeout(this._disableTimeout), this._accessibleTitleButtons = [], this._accessibleActionButtons = [], this._statusesWidgetDestroy ? .(), this._titlesStatesSpawn.destroy(), null !== this._titlesWrapperEl) {
                        for (const e of this._mouseEventHandlers) e.destroy();
                        this._titleContainers = [], this._titleElements = [], this._withActions && null !== this._selectedSourceHandler && null !== this._showActionsHandler && null !== this._hideActionsHandler && (ii || (this._titlesWrapperEl.removeEventListener("mouseenter", this._showActionsHandler), this._titlesWrapperEl.removeEventListener("mouseleave", this._hideActionsHandler))), this._titlesWrapperEl = null
                    }
                    for (const e of this._actionsSpawnArray) e.visible.destroy(), e.active ? .destroy(), e.title ? .destroy(), e.ariaLabel ? .destroy();
                    if (this._actionElements = [], null !== this._actionAdditionalWrapperEl && (this._withActions && null !== this._showActionsHandler && null !== this._hideActionsHandler && !ii && (this._actionAdditionalWrapperEl.removeEventListener("mouseenter", this._showActionsHandler), this._actionAdditionalWrapperEl.removeEventListener("mouseleave", this._hideActionsHandler)), this._actionAdditionalWrapperEl = null), this._actionsParentEl = null, this._removeValuesSpawnsSubscriptions(), this._values.destroy(), null !== this._valuesParentEl && (this._valuesElements = [], this._valuesParentEl = null), this._hideInvisibleHover ? .destroy(), this._hideValues ? .destroy(), this._hideRestrictedValues ? .destroy(), null !== this._resizeObserver && (this._resizeObserver.disconnect(), this._resizeObserver = null), null !== this._el) {
                        const e = this._el.parentNode;
                        e ? .removeChild(this._el), this._el = null
                    }
                }
                getElement() {
                    return this._el
                }
                getHeight() {
                    return null === this._el ? null : 24
                }
                updateMode(e, t) {
                    this._rowMode === e && this._titlesMode === t && null !== this._allButtonsWidth || (this._rowMode !== e && (this._rowMode = e, this._updateActionsVisibilitiesByMode()), this._titlesMode !== t && (this._titlesMode = t, this._updateTitlesVisibilitiesByMode()), this._updateAllButtonsWidth())
                }
                accessibleButtons() {
                    return this._isRowHidden.value() ? [] : [...this._accessibleTitleButtons, ...this._accessibleActionButtons].filter(e => !e.classList.contains(ti.default.blockHidden))
                }
                showActions() {
                    null === this._el || this._el.classList.contains(Ee) || this._showActions()
                }
                hideActions() {
                    null !== this._el && this._el.classList.contains(Ee) && this._hideActions()
                }
                _updateActionsVisibilitiesByMode() {}
                _updateTitlesVisibilitiesByMode() {}
                _render() {
                    this._renderTitles(), this._renderActions(), this._renderValues();
                    const e = this._customTextColor.value() || "";
                    this._el = document.createElement("div"), this._el.classList.toggle(lt, Boolean(e)), si(this._el, this._loading.value()), this._firstBlockWrapper = document.createElement("div"),
                        this._firstBlockWrapper.classList.add(xe), this._firstBlockWrapper.appendChild((0, l.ensureNotNull)(this._titlesWrapperEl)), null !== this._actionsParentEl && this._firstBlockWrapper.appendChild(this._actionsParentEl), this._el.appendChild(this._firstBlockWrapper), this._el.appendChild((0, l.ensureNotNull)(this._valuesParentEl)), this._parentEl.append(this._el)
                }
                _renderTitles() {
                    null === this._titlesWrapperEl && (this._titlesWrapperEl = document.createElement("div"), this._titlesWrapperEl.classList.add(ze), this._titlesWrapperEl.dataset.qaId = "legend-titles");
                    for (const e of this._titlesStatesSpawn.value()) G(e) ? this._renderTitlesGroup(e) : this._renderSimpleTitle(e)
                }
                _renderTitlesGroup(e) {
                    const t = document.createElement("div");
                    t.classList.add($e), e.items.forEach(e => this._renderSimpleTitle(e, t)), (0, l.ensureNotNull)(this._titlesWrapperEl).appendChild(t)
                }
                _renderSimpleTitle(e, t) {
                    const {
                        title: i,
                        tooltip: s,
                        action: a
                    } = e, o = !!a && (!p.isAnyMobile || a.actionAllowedOnTouch), n = this._getAttributesForTitleState(e), r = i ? ? "", d = this._customTextColor.value() || "", u = document.createElement("div");
                    u.classList.add(Ye, et), u.style.color = d, n ? .className && u.classList.add(n.className), u.dataset.qaId = ["title-wrapper", n ? .dataQaId].join(" ").trim(), void 0 !== s && (u.classList.add("apply-common-tooltip"), u.setAttribute("title", s));
                    const h = document.createElement(o ? "button" : "div");
                    if (h.classList.add(Je), void 0 !== a) {
                        u.classList.add(Ee);
                        const e = p.isAnyMobile && a.actionAllowedOnTouch,
                            t = t => {
                                !this._selected.value() && (this._selectedSourceHandler ? .(t), e) || (u.classList.add(tt), a.fn(() => u.classList.remove(tt)), o && h.blur())
                            };
                        if (this._mouseEventHandlers.push(new L.MouseEventHandler(u, {
                                mouseClickEvent: t,
                                tapEvent: e ? t : void 0
                            }, {
                                ignoreClickAndTapOnDblClickOrDblTap: !0
                            })), o) {
                            const e = h;
                            this._makeItemAccessible(e, () => a.fn(), s ? ? ""), this._accessibleTitleButtons.push(e)
                        }
                    }
                    if (r.length > 0 ? h.appendChild(document.createTextNode(r)) : (u.classList.add(ti.default.blockHidden), h.classList.add(ti.default.blockHidden)), u.appendChild(h), this._isTitleWithSymbolLogo(e)) {
                        const e = this._symbolLogoRenderer ? .getElement();
                        e && u.insertBefore(e, u.firstChild)
                    }(t ? ? (0, l.ensureNotNull)(this._titlesWrapperEl)).appendChild(u), this._titleContainers.push(u), this._titleElements.push(h)
                }
                _makeItemAccessible(e, t, i) {
                    "" !== i && e.setAttribute("aria-label", i), e.type = "button", e.classList.add(it), e.tabIndex = -1;
                    const s = t => {
                        switch (t.type) {
                            case m.RovingTabindexEvent.MainElement:
                                e.tabIndex = 0;
                                break;
                            case m.RovingTabindexEvent.SecondaryElement:
                                e.tabIndex = -1
                        }
                    };
                    e.addEventListener(m.RovingTabindexEvent.MainElement, s), e.addEventListener(m.RovingTabindexEvent.SecondaryElement, s), e.addEventListener("keydown", e => {
                        const i = (0, c.hashFromEvent)(e);
                        13 !== i && 32 !== i || (e.preventDefault(), t(e))
                    })
                }
                _renderActions() {
                    if (!this._withActions) return;
                    null === this._actionsParentEl && (this._actionsParentEl = document.createElement("div"), this._actionsParentEl.classList.add(qe), this._actionsParentEl.dataset.name = "actions", this._parentEl.append(this._actionsParentEl), this._actionAdditionalWrapperEl = document.createElement("div"), this._actionAdditionalWrapperEl.classList.add(Ce),
                        this._actionsParentEl.appendChild(this._actionAdditionalWrapperEl));
                    const e = (0, l.ensureNotNull)(this._actionAdditionalWrapperEl);
                    this._model.actions().forEach((t, i) => {
                        const s = void 0 === t.disableAccessibility,
                            a = {
                                iconSize: v.trackingModeIsAvailable ? I.Large : I.Small,
                                tag: s ? "button" : "div",
                                buttonClassName: fe,
                                wrapIconClassName: Tt,
                                hiddenClassName: ti.default.blockHidden,
                                blurOnClick: !!s || void 0
                            },
                            l = (0, te.createActionElement)(t, a);
                        if (s) {
                            const e = l;
                            this._makeItemAccessible(e, e => t.action(e), this._getActionAriaLabel(i)), this._accessibleActionButtons.push(e)
                        }
                        this._actionElements.push(l), e.appendChild(l)
                    }), this._actionsSpawnArray.forEach((e, t) => this._updateActionActiveStatus(t))
                }
                _initWrappersIfNotInitialized() {
                    return null === this._valuesParentEl && (this._valuesParentEl = document.createElement("div"), this._valuesParentEl.classList.add(Re), this._valuesParentEl.style.setProperty("--not-available-content", `'${ee.notAvailable}'`), this._valuesAdditionalWrapperEl = document.createElement("div"), this._valuesAdditionalWrapperEl.classList.add(Be), this._valuesParentEl.appendChild(this._valuesAdditionalWrapperEl)), (0, l.ensureNotNull)(this._valuesAdditionalWrapperEl)
                }
                _isWidthButtonsMode() {
                    return null !== this._el && (this._el.classList.contains(Ee) || this._disabled.value() || this._selected.value())
                }
                _isTitleHiddenByMode(e) {
                    return !1
                }
                _updateStates(e) {
                    this._updateDisabledState(), this._updateDisabledOnIntervalState(), this._updateSelectedState(), this._updateLoadingState(), e && this._clearDisableState()
                }
                _updateValuesHTMLElHandler(e, t) {
                    g((0, l.ensure)(this._valuesElements[e].value), t), this._updateShowValues()
                }
                _updateValueColorHandler(e, t = "") {
                    (0, l.ensure)(this._valuesElements[e].value).style.color = t
                }
                _updateValueVisibleHandler(e, t) {
                    const i = (0, l.ensure)(this._valuesElements[e].value).closest(`.${De}`);
                    null !== i && i.classList.toggle(ti.default.blockHidden, !t), this._updateShowValues()
                }
                _updateShowLine() {
                    null !== this._el && this._el.classList.toggle(ti.default.blockHidden, this._isRowHidden.value())
                }
                _titlesCollectionChanged() {
                    null !== this._titlesWrapperEl && (this._titlesWrapperEl.innerHTML = ""), this._accessibleTitleButtons = [], this._titleContainers = [], this._titleElements = [], this._renderTitles(), this._updateTitlesVisibilitiesByMode()
                }
                _createValuesSpawns() {
                    this._valuesSpawnArray = this._values.value().map(e => ({
                        value: e.value.spawn(),
                        color: e.color.spawn(),
                        visible: e.visible.spawn(),
                        title: e.title.spawn()
                    }))
                }
                _removeValuesSpawnsSubscriptions() {
                    for (const e of this._valuesSpawnArray) e.value.destroy(), e.color.destroy(), e.visible.destroy(), e.title.destroy();
                    this._valuesSpawnArray = []
                }
                _addValuesSpawnsSubscriptions() {
                    for (let e = 0; e < this._valuesSpawnArray.length; e++) {
                        const t = this._valuesSpawnArray[e];
                        t.value.subscribe(this._updateValuesHTMLElHandler.bind(this, e)), t.color.subscribe(this._updateValueColorHandler.bind(this, e)), t.visible.subscribe(this._updateValueVisibleHandler.bind(this, e)), t.title.subscribe(this._updateValuesTitleHTMLElHandler.bind(this, e))
                    }
                }
                _updateShowValues() {
                    function e(e) {
                        if (!e) return;
                        const t = Array.from(e.children).every(e => e.classList.contains(ti.default.blockHidden));
                        e.classList.toggle(ti.default.blockHidden, t)
                    }
                    e(this._valuesAdditionalWrapperEl), e(this._valuesParentEl)
                }
                _addStatusesWidget(e) {
                    this._hideInvisibleHover = e.visibility().spawn(), this._hideInvisibleHover.subscribe(this._updateHideInvisibleHoverMode.bind(this), {
                        callWithLast: !0
                    }), this._hideValues = (0, d.combine)((e, t) => e || t, e.dataSourceErrorStatusShown.weakReference(), e.isSymbolInvalidStatusShown.weakReference()), this._hideValues.subscribe(this._updateHideValuesMode.bind(this), {
                        callWithLast: !0
                    }), void 0 !== e.isSymbolRestrictedStatusShown && (this._hideRestrictedValues = e.isSymbolRestrictedStatusShown.spawn(), this._hideRestrictedValues.subscribe(this._updateHideRestrictedValuesMode.bind(this), {
                        callWithLast: !0
                    })), this._statusesWrapper = document.createElement("div"), this._statusesWrapper.classList.add(Me), this._statusesWrapper.dataset.qaId = "legend-statuses-wrapper", this._statusesWidgetState = e, this._disabled.value() ? this._statusesWidgetDestroy = this._mountStatusesPill(this._statusesWrapper, e) : (this._statusesWidgetDestroy ? .(), this._statusesWidgetDestroy = void 0), (0, l.ensureNotNull)(this._firstBlockWrapper).appendChild(this._statusesWrapper), this._updateStatusWidgetVisibility(this._disabled.value()), this._resizeObserver = new ResizeObserver(this._handlerRestrictTitleWidth.bind(this)), null !== this._actionsParentEl && this._resizeObserver.observe(this._actionsParentEl), this._el && this._resizeObserver.observe(this._el)
                }
                _updateTitleMaxWidth() {
                    if (null === this._el || null === this._titlesWrapperEl) return;
                    const e = this._allButtonsWidth || 0,
                        t = (this._lastActionsWrapperWidth || 0) + (this._lastStatusesWrapperWidth || 0),
                        i = this._isWidthButtonsMode() ? Math.max(e, t) : t;
                    this._titlesWrapperEl.style.maxWidth = i > 0 ? `${Math.abs(this._el.clientWidth-i)}px` : ""
                }
                _updateAllButtonsWidth() {
                    this._allButtonsWidth = this._getButtonsCount() * T + 1, this._updateTitleMaxWidth()
                }
                _showTooltipOverrideCallback() {}
                _mountStatusesPill(e, t) {
                    return E({
                        container: e,
                        statuses: t.visibleModels(),
                        tooltip: t.tooltip(),
                        theme: ai,
                        dataQaId: x.LegendDataQaIds.LegendDataSourceItemStatus,
                        showTooltipOverrideCallback: this._showTooltipOverrideCallback()
                    })
                }
                _updateHideInvisibleHoverMode(e) {
                    null !== this._el && this._el.classList.toggle(ye, e)
                }
                _updateHideRestrictedValuesMode(e) {
                    this._el ? .classList.toggle($t, e)
                }
                _updateHideValuesMode(e) {
                    null !== this._el && this._el.classList.toggle(ut, e)
                }
                _showActions() {
                    if (null === this._el || !this._withActions) return;
                    this._el.classList.add(Ee), this._toggleHiddenActions ? .(!0);
                    const e = this._valuesParentEl ? .offsetTop === this._titlesWrapperEl ? .offsetTop;
                    this._el.classList.toggle(ct, e), this._updateTitleMaxWidth()
                }
                _hideActions() {
                    null !== this._el && this._withActions && (this._el.classList.remove(Ee), this._toggleHiddenActions ? .(!1), null !== this._valuesParentEl && this._valuesParentEl.classList.remove(ct), this._updateTitleMaxWidth())
                }
                _handlerRestrictTitleWidth(e) {
                    if (null === this._actionsParentEl || null === this._firstBlockWrapper) return;
                    let t = null,
                        i = !1;
                    for (const s of e) s.target === this._actionsParentEl && (t = s.contentRect.width), s.target === this._el && (i = !0);
                    (t !== this._lastActionsWrapperWidth || i) && (null !== t && (this._lastActionsWrapperWidth = t), this._updateTitleMaxWidth())
                }
                _clearDisableState() {
                    null !== this._el && (this._el.classList.remove(It), this._el.classList.remove(st), this._updateStatusWidgetVisibility(this._disabled.value()), this._updateTitleMaxWidth())
                }
                _updateDisabledOnIntervalState() {
                    this._el ? .classList.toggle(at, this._disabledOnInterval.value())
                }
                _updateSelectedState() {
                    null !== this._el && this._withActions && this._el.classList.toggle(Ve, this._selected.value())
                }
                _updateShowTitles() {
                    null !== this._titlesWrapperEl && (this._titlesWrapperEl.classList.toggle(ti.default.blockHidden, this._isTitleHidden.value()), null !== this._actionsParentEl && this._actionsParentEl.classList.toggle(ti.default.blockHidden, this._isTitleHidden.value()))
                }
                _updateValues() {
                    this._removeValuesSpawnsSubscriptions(), this._createValuesSpawns(), null !== this._valuesParentEl && null !== this._valuesAdditionalWrapperEl && (this._valuesElements = [], this._valuesAdditionalWrapperEl.innerHTML = ""), this._renderValues(), this._addValuesSpawnsSubscriptions(), this._updateShowValues()
                }
                _updateActionVisibilities(e) {
                    null !== this._actionsParentEl && this._actionsParentEl.querySelectorAll(`.${fe}`)[e].classList.toggle(ti.default.blockHidden, !this._actionsSpawnArray[e].visible.value())
                }
                _updateActionTitle(e) {
                    const t = this._actionsSpawnArray[e].title;
                    if (null === this._actionsParentEl || null === t) return;
                    const i = this._actionsParentEl.querySelectorAll(`.${fe}`)[e];
                    i.setAttribute("title", t.value()), this._updateActionAriaLabel(e), i.dispatchEvent(new CustomEvent("common-tooltip-update"))
                }
                _updateActionAriaLabel(e) {
                    if (null === this._actionsParentEl) return;
                    if (void 0 !== this._model.actions()[e].disableAccessibility) return;
                    const t = this._actionsParentEl.querySelectorAll(`.${fe}`)[e],
                        i = this._getActionAriaLabel(e);
                    "" !== i ? t.setAttribute("aria-label", i) : t.removeAttribute("aria-label")
                }
                _getActionAriaLabel(e) {
                    const {
                        title: t,
                        ariaLabel: i
                    } = this._actionsSpawnArray[e], s = i ? .value() ? ? "";
                    return "" !== s ? s : t ? .value() ? ? ""
                }
                _updateActionActiveStatus(e) {
                    const {
                        active: t
                    } = this._actionsSpawnArray[e];
                    null !== this._actionsParentEl && t && this._actionsParentEl.querySelectorAll(`.${fe}`).forEach((i, s) => {
                        e === s && i.classList.toggle(xt, t.value())
                    })
                }
                _updateCustomTextColor() {
                    const e = this._customTextColor.value() || "";
                    for (const t of this._titleContainers) null !== t && (t.style.color = e);
                    const t = (0, l.ensureNotNull)(this._valuesParentEl).querySelectorAll(`.${gt}`);
                    for (let i = 0; i < t.length; i++) t[i].style.color = e;
                    (0, l.ensureNotNull)(this._el).classList.toggle(lt, Boolean(e))
                }
                _updateStatusWidgetVisibility(e) {
                    null !== this._statusesWrapper && null !== this._statusesWidgetState && (e ? (this._statusesWidgetDestroy ? .(), this._statusesWidgetDestroy = void 0) : this._statusesWidgetDestroy ? ? = this._mountStatusesPill(this._statusesWrapper, this._statusesWidgetState))
                }
                _isTitleWithSymbolLogo(e) {
                    return e.id === k.DataSourceSymbolTitle || e.id === k.SeriesTitle
                }
                constructor(e, t, i) {
                    this._el = null, this._firstBlockWrapper = null, this._titlesWrapperEl = null, this._titleContainers = [], this._titleElements = [], this._valuesElements = [], this._actionsParentEl = null,
                        this._actionAdditionalWrapperEl = null, this._actionElements = [], this._accessibleTitleButtons = [], this._accessibleActionButtons = [], this._rowMode = Y.Large, this._titlesMode = J.AllVisible, this._statusesWrapper = null, this._statusesWidgetState = null, this._loader = null, this._valuesParentEl = null, this._valuesAdditionalWrapperEl = null, this._symbolLogoRenderer = null, this._resizeObserver = null, this._hideInvisibleHover = null, this._hideValues = null, this._hideRestrictedValues = null, this._allButtonsWidth = null, this._lastStatusesWrapperWidth = null, this._lastActionsWrapperWidth = null, this._showActionsHandler = null, this._hideActionsHandler = null, this._selectedSourceHandler = null, this._mouseEventHandlers = [], this._disableTimeout = null, this._toggleHiddenActions = null, this._updateDisabledState = (e = this._disabled.value()) => {
                            null !== this._el && (this._el.classList.toggle(st, e), this._updateLoadingState(), this._updateStatusWidgetVisibility(e), this._updateTitleMaxWidth())
                        }, this._updateLoadingState = (e = this._loading.value()) => {
                            if (null !== this._el) {
                                this._el.classList.toggle(It, e && !this._disabled.value()), si(this._el, e)
                            }
                            null !== this._loader && this._loader.toggleVisibility(e), this._updateShowValues()
                        }, this._updateSymbolLogoRenderer = e => {
                            if (this._symbolLogoRenderer ? .destroy(), e) {
                                this._symbolLogoRenderer = new Yt(e);
                                const t = this._titlesStatesSpawn.value().findIndex(e => this._isTitleWithSymbolLogo(e));
                                if (-1 !== t) {
                                    const e = this._titleContainers[t];
                                    if (e) {
                                        const t = this._symbolLogoRenderer.getElement();
                                        t && e.insertBefore(t, e.firstChild)
                                    }
                                }
                            } else this._symbolLogoRenderer = null
                        }, this._model = e, this._parentEl = t, this._disabled = this._model.disabled().spawn(), this._disabled.subscribe(this._updateDisabledState), this._disabledOnInterval = this._model.disabledOnInterval().spawn(), this._disabledOnInterval.subscribe(this._updateDisabledOnIntervalState.bind(this)), this._selected = this._model.selected().spawn(), this._selected.subscribe(this._updateSelectedState.bind(this)), this._loading = this._model.loading().spawn(), this._loading.subscribe(function(e, t) {
                            let i = 0;
                            return s => {
                                clearTimeout(i), s ? e() : i = setTimeout(e, t)
                            }
                        }(this._updateLoadingState, 700)), this._isTitleHidden = this._model.isTitleHidden().spawn(), this._isRowHidden = this._model.isRowHidden().spawn(), this._isTitleHidden.subscribe(this._updateShowTitles.bind(this)), this._isRowHidden.subscribe(this._updateShowLine.bind(this)), this._titlesStatesSpawn = this._model.titles().spawn(), this._titlesStatesSpawn.subscribe(this._titlesCollectionChanged.bind(this)), this._values = this._model.values().spawn(), this._values.subscribe(this._updateValues.bind(this)), this._createValuesSpawns(), this._addValuesSpawnsSubscriptions(), e.symbolLogoViewModel().subscribe(this._updateSymbolLogoRenderer), this._updateSymbolLogoRenderer(e.symbolLogoViewModel().value()), this._actionsSpawnArray = this._model.actions().map(e => ({
                            visible: e.visible.spawn(),
                            active: e.active ? .spawn(),
                            title: void 0 === e.title ? null : e.title.spawn(),
                            ariaLabel: void 0 === e.ariaLabel ? null : e.ariaLabel.spawn()
                        }));
                    for (let e = 0; e < this._actionsSpawnArray.length; e++) {
                        const {
                            visible: t,
                            title: i,
                            ariaLabel: s,
                            active: a
                        } = this._actionsSpawnArray[e];
                        t.subscribe(this._updateActionVisibilities.bind(this, e)), a ? .subscribe(() => this._updateActionActiveStatus(e)), i ? .subscribe(this._updateActionTitle.bind(this, e)), s ? .subscribe(this._updateActionAriaLabel.bind(this, e))
                    }
                    this._withActions = i.withActions, this._isMultipleLayout = i.isMultipleLayout.spawn(), this._customTextColor = i.customTextColor.spawn(), this._customTextColor.subscribe(this._updateCustomTextColor.bind(this)), this._render(), this._updateStates(), this._updateShowTitles(), this._updateShowValues(), this._updateShowLine(), this._loader = oe((0, l.ensureNotNull)(this._valuesParentEl), {
                        className: _t
                    }), this._withActions && (this._toggleHiddenActions = i.toggleHiddenActions, this._showActionsHandler = (0, ie.wrapHandlerWithPreventEvent)(this._showActions.bind(this)), this._hideActionsHandler = (0, ie.wrapHandlerWithPreventEvent)(this._hideActions.bind(this)), this._selectedSourceHandler = (0, L.defaultPreventedHandler)(this._model.setSourceSelected.bind(this._model)), null !== this._titlesWrapperEl && (ii || (this._titlesWrapperEl.addEventListener("mouseenter", this._showActionsHandler), this._titlesWrapperEl.addEventListener("mouseleave", this._hideActionsHandler)), this._mouseEventHandlers.push(new L.MouseEventHandler(this._titlesWrapperEl, {
                        mouseDoubleClickEvent: this._model.onShowSettings.bind(this._model),
                        doubleTapEvent: this._model.onShowSettings.bind(this._model),
                        mouseClickEvent: this._selectedSourceHandler,
                        tapEvent: this._selectedSourceHandler
                    }))), null === this._actionAdditionalWrapperEl || null === this._actionsParentEl || ii || (this._actionAdditionalWrapperEl.addEventListener("mouseenter", this._showActionsHandler), this._actionAdditionalWrapperEl.addEventListener("mouseleave", this._hideActionsHandler), this._actionsParentEl.addEventListener("contextmenu", e => {
                        e.preventDefault(), e.stopPropagation()
                    })))
                }
            }
            const oi = p.isSafari ? "click" : "auxclick";
            class ni extends li {
                destroy() {
                    this._has5Buttons.destroy(), this._globalRowVisibility && this._globalRowVisibility.destroy(), null !== this._wheelClickHandler && null !== this._titlesWrapperEl && this._titlesWrapperEl.removeEventListener(oi, this._wheelClickHandler), super.destroy()
                }
                accessibleButtons() {
                    return this._globalRowVisibility.value() ? super.accessibleButtons() : []
                }
                _updateActionsVisibilitiesByMode() {
                    if (!this._withActions) return;
                    const e = this._model.actions(),
                        t = [];
                    let i = [];
                    if (this._rowMode === Y.Small || this._rowMode === Y.Tiny) e[0].visible.value() && t.push(this._actionElements[0]), e[this._actionElements.length - 1].visible.value() && t.push(this._actionElements[this._actionElements.length - 1]), i = this._actionElements.slice(1, this._actionElements.length - 1);
                    else
                        for (let i = 0; i < this._actionElements.length - 1; i++) e[i].visible.value() && t.push(this._actionElements[i]);
                    i.forEach(e => e.classList.toggle(ti.default.blockHidden, !0)), t.forEach(e => e.classList.toggle(ti.default.blockHidden, !1))
                }
                _updateTitlesVisibilitiesByMode() {
                    this._titlesStatesSpawn.value().forEach((e, t) => {
                        if (e.id !== k.DataSourceExtraTitle) return;
                        const i = this._isTitleHiddenByMode(e);
                        this._titleContainers[t] ? .classList.toggle(ti.default.blockHidden, i),
                            this._titleElements[t] ? .classList.toggle(ti.default.blockHidden, i)
                    })
                }
                _isTitleHiddenByMode(e) {
                    return e.id === k.DataSourceExtraTitle ? this._titlesMode !== J.AllVisible : super._isTitleHiddenByMode(e)
                }
                _updateShowLine() {
                    if (null === this._el || !this._canUpdateRowVisibility) return;
                    const e = !this._globalRowVisibility.value();
                    e ? this._el.classList.toggle(ti.default.blockHidden, e) : super._updateShowLine()
                }
                _getButtonsCount() {
                    return this._actionElements.filter(e => !e.classList.contains(ti.default.blockHidden)).length
                }
                _render() {
                    super._render();
                    const e = (0, l.ensureNotNull)(this._el);
                    e.classList.add(we, ot), e.dataset.qaId = x.LegendDataQaIds.LegendDataSourceItem, e.dataset.entityId = this._model.getSource().id(), e.setAttribute("role", "toolbar")
                }
                _getAttributesForTitleState(e) {
                    return e.id === k.DataSourceTitle || e.id === k.DataSourceSymbolTitle || e.id === k.DataSourceDescription || e.id === k.DataSourceExtraTitle ? {
                        dataQaId: $.LegendTitle,
                        className: nt
                    } : e.id === k.DataSourceMetric ? {
                        dataQaId: $.LegendMetric,
                        className: rt
                    } : e.id === k.DataSourceInput ? {
                        dataQaId: $.LegendDescription,
                        className: dt
                    } : null
                }
                _renderValues() {
                    const e = this._initWrappersIfNotInitialized(),
                        t = this._values.value();
                    for (const i of t) {
                        const t = document.createElement("div");
                        t.dataset.testIdValueTitle = i.title.value(), t.classList.add(De), t.classList.toggle(ti.default.blockHidden, !i.visible.value());
                        const s = document.createElement("div");
                        s.classList.add(pt), s.style.color = i.color.value() || "", s.appendChild(document.createTextNode(i.value.value()));
                        const a = i.title.value();
                        void 0 !== a && (s.classList.add("apply-common-tooltip"), s.title = a), t.appendChild(s), this._valuesElements.push({
                            value: s
                        }), e.appendChild(t)
                    }
                }
                _updateValuesTitleHTMLElHandler(e, t = "") {
                    const i = (0, l.ensure)(this._valuesElements[e].value);
                    i.classList.toggle("apply-common-tooltip", 0 !== t.length), i.title = t
                }
                _update5ButtonsStyles(e) {
                    null !== this._el && (this._el.classList.toggle(ht, e), this._updateAllButtonsWidth())
                }
                _onWheelClicked(e) {
                    1 === e.button && this._model.onRemoveSource()
                }
                constructor(e, t, i) {
                    super(e, t, i), this._wheelClickHandler = null, this._canUpdateRowVisibility = !0, this._globalRowVisibility = this._model.globalVisibility().spawn(), this._globalRowVisibility.subscribe(this._updateShowLine.bind(this), {
                        callWithLast: !0
                    }), this._has5Buttons = this._model.isAbleShowSourceCode().spawn(), this._has5Buttons.subscribe(this._update5ButtonsStyles.bind(this), {
                        callWithLast: !0
                    }), this._updateStates(!this._disabled.value()), i.statusesWidgetState && this._addStatusesWidget(i.statusesWidgetState), this._selected.subscribe(this._updateTitleMaxWidth.bind(this)), i.withActions && (this._wheelClickHandler = this._onWheelClicked.bind(this), null !== this._titlesWrapperEl && this._titlesWrapperEl.addEventListener(oi, this._wheelClickHandler))
                }
            }
            var ri = i(508956),
                di = i(457239),
                ui = i(482514),
                hi = i(153543),
                ci = i(867481),
                _i = i(921261),
                pi = i(102352),
                gi = i(602992),
                mi = i(229121),
                bi = i(268971);
            const vi = {
                    "css-value-small-size": "18px",
                    "css-value-medium-size": "22px",
                    "css-value-large-size": "28px",
                    root: "root-Sl6k0gQV",
                    pill: "pill-Sl6k0gQV",
                    disabled: "disabled-Sl6k0gQV",
                    button: "button-Sl6k0gQV",
                    item: "item-Sl6k0gQV",
                    small: "small-Sl6k0gQV",
                    medium: "medium-Sl6k0gQV",
                    large: "large-Sl6k0gQV",
                    written: "written-Sl6k0gQV",
                    withIcon: "withIcon-Sl6k0gQV",
                    withAction: "withAction-Sl6k0gQV",
                    blinking: "blinking-Sl6k0gQV",
                    "labelled-status-blinking": "labelled-status-blinking-Sl6k0gQV",
                    icon: "icon-Sl6k0gQV",
                    text: "text-Sl6k0gQV",
                    separated: "separated-Sl6k0gQV",
                    action: "action-Sl6k0gQV",
                    actionText: "actionText-Sl6k0gQV",
                    measure: "measure-Sl6k0gQV"
                },
                Si = [mi.StatusCompression.None, mi.StatusCompression.HideSecondaryText, mi.StatusCompression.HideAction, mi.StatusCompression.Icon],
                wi = [],
                yi = "data-action-index",
                fi = new WeakMap;

            function Ci(e) {
                const {
                    statuses: t,
                    tooltip: i,
                    dataQaId: s,
                    onClick: a,
                    compression: l = wi,
                    maxCount: o,
                    className: n,
                    isDisabled: r,
                    onCollapsedWidthChange: d
                } = e, u = function(e, t) {
                    const [i, s] = (0, y.useReducer)(e => e + 1, 0), a = (0, y.useMemo)(() => Li(e, t), [e, t, i]), l = (0, y.useRef)(a);
                    return l.current = a, (0, y.useEffect)(() => {
                        const i = e.flatMap(e => [e.visible, e.model.icon(), e.model.className(), e.model.isBlinkingMode, ...e.model.label ? [e.model.label()] : []]);
                        var a, o;
                        return i.forEach(e => e.subscribe(s)), a = l.current, o = Li(e, t), a.length === o.length && a.every((e, t) => {
                            const i = o[t];
                            return e.info === i.info && e.icon === i.icon && e.className === i.className && e.label === i.label && e.size === i.size && e.isBlinking === i.isBlinking
                        }) || s(), () => i.forEach(e => e.unsubscribe(s))
                    }, [e, t]), a
                }(t, o), h = (0, y.useRef)(null), c = (0, y.useRef)(null), [_, p] = (0, y.useState)(null), g = (0, y.useRef)(u), m = (0, y.useRef)(l), b = (0, y.useRef)(d), v = (0, y.useRef)(null), S = 0 === u.length, f = (0, y.useCallback)(() => {
                    const e = h.current,
                        t = Array.from(c.current ? .children ? ? []),
                        i = (e, t) => {
                            const i = v.current;
                            null !== i && i[0] === e && i[1] === t || (v.current = [e, t], b.current ? .(e, t))
                        };
                    if (null === e || t.length < Si.length) return void i(0, 0);
                    const s = g.current,
                        a = s.map((e, i) => {
                            const [s, a, l, o] = t.map(e => Mi(e.children[i]));
                            return {
                                full: s,
                                withoutSecondaryText: a,
                                withoutAction: l,
                                icon: null === e.icon ? null : o
                            }
                        }),
                        l = (o = t[0]) && parseFloat(getComputedStyle(o).columnGap) || 0;
                    var o;
                    const n = function(e, t) {
                            const i = new Map(t.map((e, t) => [e.info, t]));
                            return e.map(e => ({
                                compression: e.compression,
                                isPermanent: e.isPermanent,
                                indexes: e.targets.flatMap(e => {
                                    const t = i.get(e);
                                    return void 0 === t ? [] : [t]
                                })
                            }))
                        }(m.current, s),
                        r = (0, mi.getPillWidth)(a, (0, mi.getStatusCompressions)(a, n, l, 1 / 0), l);
                    e.style.setProperty("--labelled-statuses-pill-full-width", `${r}px`);
                    const d = n.filter(e => e.compression !== mi.StatusCompression.Hidden);
                    i((0, mi.getPillWidth)(a, (0, mi.getStatusCompressions)(a, d, l, 0), l), (0, mi.getPillWidth)(a, (0, mi.getStatusCompressions)(a, n, l, 0), l));
                    const u = (0, mi.getStatusCompressions)(a, n, l, Mi(e));
                    p(e => function(e, t) {
                        return null !== e && e.length === t.length && e.every((e, i) => e === t[i])
                    }(e, u) ? e : u)
                }, []);
                (0, _i.useIsomorphicLayoutEffect)(() => {
                    g.current = u, m.current = l, b.current = d, f()
                }, [u, l, d, f]);
                const C = (0, y.useCallback)(e => {
                    (function(e, t, i) {
                        const s = Array.from(e ? .querySelectorAll(`[${yi}]`) ? ? []).find(e => {
                            const t = e.getBoundingClientRect();
                            return i.clientX >= t.left && i.clientX <= t.right && i.clientY >= t.top && i.clientY <= t.bottom
                        });
                        return s ? t[Number(s.getAttribute(yi))] ? .label ? .action ? ? null : null
                    })(h.current, g.current, e) ? .onClick(), a(e)
                }, [a]);
                return (0,
                    _i.useIsomorphicLayoutEffect)(() => {
                    const e = new ResizeObserver(f);
                    return [h.current, c.current ? .firstElementChild].forEach(t => t && e.observe(t)), () => e.disconnect()
                }, [S, f]), S ? null : (0, w.jsxs)("div", {
                    className: he()(vi.root, n),
                    ref: h,
                    children: [(0, w.jsxs)("div", {
                        "data-role": "statuses-pill",
                        className: he()(vi.pill, r && vi.disabled),
                        children: [(0, w.jsx)("button", {
                            type: "button",
                            className: he()(vi.button, "apply-common-tooltip", "common-tooltip-wide"),
                            title: i,
                            "aria-label": i,
                            "data-qa-id": s,
                            disabled: r,
                            onClick: C
                        }), u.map((e, t) => (0, w.jsx)(Ei, {
                            snapshot: e,
                            compression: _ ? .[t] ? ? mi.StatusCompression.None,
                            index: t
                        }, Vi(e.info)))]
                    }), (0, w.jsx)("div", {
                        className: vi.measure,
                        ref: c,
                        "aria-hidden": !0,
                        children: Si.map(e => (0, w.jsx)("div", {
                            className: vi.pill,
                            children: u.map(t => (0, w.jsx)(Ei, {
                                snapshot: t,
                                compression: e
                            }, Vi(t.info)))
                        }, e))
                    })]
                })
            }

            function Ei(e) {
                const {
                    snapshot: t,
                    compression: i,
                    index: s
                } = e, a = void 0 === s, {
                    icon: l,
                    className: o,
                    label: n,
                    size: r,
                    info: d,
                    isBlinking: u
                } = t;
                if (i === mi.StatusCompression.Hidden) return null;
                const h = i === mi.StatusCompression.Icon && null !== l ? null : n,
                    c = null === h || h.hasIcon ? l : null,
                    _ = i < mi.StatusCompression.HideSecondaryText ? h ? .secondaryText : void 0,
                    p = i < mi.StatusCompression.HideAction ? h ? .action ? ? null : null,
                    g = void 0 !== _ && "" !== _;
                return (0, w.jsxs)("span", {
                    className: he()(vi.item, vi[r], o, u && !a && [vi.blinking, bi.default.blinking], c && vi.withIcon, h && vi.written, p && vi.withAction),
                    "data-qa-id": a ? void 0 : d.dataQaId,
                    children: [c && (0, w.jsx)(ci.Icon, {
                        className: vi.icon,
                        icon: c
                    }), h && (0, w.jsx)("span", {
                        className: vi.text,
                        "data-qa-id": a ? void 0 : "labelled-status-text",
                        children: h.text
                    }), g && (0, w.jsx)("span", {
                        className: he()(vi.text, vi.separated),
                        "data-qa-id": a ? void 0 : "labelled-status-secondary-text",
                        children: _
                    }), p && (0, w.jsx)("span", {
                        className: he()(vi.action, p.className),
                        "data-action-index": s,
                        "data-qa-id": a ? void 0 : "labelled-status-action",
                        children: (0, w.jsx)("span", {
                            className: vi.actionText,
                            children: p.text
                        })
                    })]
                })
            }

            function Vi(e) {
                let t = fi.get(e);
                return void 0 === t && (t = (0, pi.randomHash)(), fi.set(e, t)), t
            }

            function Li(e, t) {
                return e.map(e => ({
                    info: e,
                    icon: e.model.icon().value(),
                    className: e.model.className().value(),
                    label: e.model.label ? .().value() ? ? null,
                    size: e.model.size() ? ? gi.StatusIconSize.Small,
                    isBlinking: e.model.isBlinkingMode.value()
                })).filter(e => e.info.visible.value() && (null !== e.icon || null !== e.label)).slice(0, t)
            }

            function Mi(e) {
                return e ? .getBoundingClientRect().width ? ? 0
            }
            var Ai = i(563946);

            function Ti(e) {
                const {
                    layout: t,
                    popupStatuses: i,
                    tooltip: s,
                    dataQaId: a,
                    className: l,
                    showTooltipOverrideCallback: o,
                    onCollapsedWidthChange: n
                } = e, r = (0, ui.useWatchedValueReadonly)({
                    watchedValue: t
                }), d = (0, ui.useWatchedValueReadonly)({
                    watchedValue: i
                }), u = (0, ui.useWatchedValueReadonly)({
                    watchedValue: s
                }), {
                    containerRef: h,
                    isOpen: c,
                    handleClick: _,
                    handleClose: p
                } = (0, Ai.useStatusesPillPopup)({
                    statuses: d,
                    tooltip: u,
                    showTooltipOverrideCallback: o
                });
                return 0 === r.statuses.length ? null : (0, w.jsxs)("div", {
                    className: l,
                    ref: h,
                    children: [(0, w.jsx)(Ci, {
                        statuses: r.statuses,
                        compression: r.compression,
                        tooltip: u,
                        dataQaId: a,
                        onClick: _,
                        onCollapsedWidthChange: n
                    }), (0, w.jsx)(hi.FullTooltipsPopup, {
                        statuses: i,
                        anchored: {
                            type: "element",
                            at: h
                        },
                        isOpen: c,
                        onClose: p,
                        offsetPosition: Ai.STATUSES_PILL_POPUP_OFFSET
                    })]
                })
            }
            class xi extends li {
                destroy() {
                    super.destroy(), this._flagged ? .destroy(), this._linked ? .destroy()
                }
                getHeight() {
                    return null === this._el ? null : (null === this._clientHeight && (this._clientHeight = this._el.clientHeight, 0 === this._clientHeight && (this._clientHeight = null)), this._clientHeight)
                }
                _updateActionsVisibilitiesByMode() {
                    if (!this._withActions) return;
                    const e = [];
                    let t = [];
                    const i = this._model.actions();
                    if (this._rowMode === Y.Tiny) i[this._actionElements.length - 1].visible.value() && e.push(this._actionElements[this._actionElements.length - 1]), t = this._actionElements.slice(0, this._actionElements.length - 1);
                    else
                        for (let t = 0; t < this._actionElements.length; t++) i[t].visible.value() && e.push(this._actionElements[t]);
                    t.forEach(e => e.classList.toggle(ti.default.blockHidden, !0)), e.forEach(e => e.classList.toggle(ti.default.blockHidden, !1))
                }
                _updateTitlesVisibilitiesByMode() {
                    this._hideTitleAndItsContainerIfRequired(k.SeriesProvider), this._hideTitleAndItsContainerIfRequired(k.SeriesExchange), this._hideTitleAndItsContainerIfRequired(k.SeriesInterval)
                }
                _isTitleHiddenByMode(e) {
                    const t = e.id;
                    return t !== k.SeriesInterval && t !== k.SeriesProvider && t !== k.SeriesExchange ? super._isTitleHiddenByMode(e) : t === k.SeriesInterval && this._isMultipleLayout.value() ? this._titlesMode === J.NoIntervalForMultiChart : this._titlesMode !== J.AllVisible
                }
                _hideTitleAndItsContainerIfRequired(e) {
                    const t = this._getTitleIndexByDataName(e);
                    if (-1 === t) return;
                    const i = this._titlesStatesSpawn.value()[t],
                        s = this._titleContainers[t],
                        a = this._titleElements[t],
                        l = this._isTitleHiddenByMode(i);
                    s ? .classList.toggle(ti.default.blockHidden, l), a ? .classList.toggle(ti.default.blockHidden, l)
                }
                _getButtonsCount() {
                    return this._rowMode === Y.Tiny ? 1 : this._actionElements.filter(e => !e.classList.contains(ti.default.blockHidden)).length
                }
                _render() {
                    super._render();
                    const e = (0, l.ensureNotNull)(this._el);
                    e.classList.add(we, Ie), e.classList.toggle(Mt, this._model.isOneButtonCanBeStick()), e.dataset.qaId = x.LegendDataQaIds.LegendMainSourceItem, e.setAttribute("role", "toolbar")
                }
                _updateStates() {
                    super._updateStates(), this._updateFlaggedState(), this._updateLinkedState ? .()
                }
                _renderValues() {
                    const e = this._initWrappersIfNotInitialized(),
                        t = this._values.value();
                    for (const i of t) {
                        const t = document.createElement("div");
                        t.dataset.testIdValueTitle = i.title.value(), t.classList.add(De), t.classList.toggle(ti.default.blockHidden, !i.visible.value()), t.classList.toggle(Pe, i.unimportant.value());
                        const s = document.createElement("div"),
                            a = i.title.value() || "",
                            l = this._customTextColor.value() || "";
                        s.classList.add(gt), s.classList.toggle(ti.default.blockHidden, 0 === a.length), s.appendChild(document.createTextNode(a)), s.style.color = l, t.appendChild(s);
                        const o = document.createElement("div");
                        o.classList.add(pt), o.style.color = i.color.value() || "", o.appendChild(document.createTextNode(i.value.value())), t.appendChild(o), this._valuesElements.push({
                            title: s,
                            value: o
                        }), e.appendChild(t)
                    }
                }
                _getAttributesForTitleState(e) {
                    switch (e.id) {
                        case k.SeriesTitle:
                            return {
                                dataQaId: $.LegendTitle,
                                className: nt
                            };
                        case k.SeriesDescription:
                            return {
                                dataQaId: $.LegendDescription,
                                className: mt
                            };
                        case k.SeriesMetric:
                            return {
                                dataQaId: $.LegendMetric,
                                className: rt
                            };
                        case k.SeriesInterval:
                            return {
                                dataQaId: $.LegendInterval,
                                className: bt
                            };
                        case k.SeriesProvider:
                            return {
                                dataQaId: $.LegendProvider,
                                className: vt
                            };
                        case k.SeriesExchange:
                            return {
                                dataQaId: $.LegendExchange,
                                className: St
                            };
                        case k.SeriesStyle:
                            return {
                                dataQaId: $.LegendStyle,
                                className: wt
                            };
                        case k.SeriesPriceSource:
                            return {
                                dataQaId: $.LegendPriceSource,
                                className: yt
                            }
                    }
                    return null
                }
                _updateValuesTitleHTMLElHandler(e, t = "") {
                    const i = (0, l.ensure)(this._valuesElements[e].title);
                    g(i, t), i.classList.toggle(ti.default.blockHidden, 0 === t.length), this._updateShowValues()
                }
                _isWidthButtonsMode() {
                    return null !== this._el && (void 0 !== this._flagged && Boolean(this._flagged.value()) || this._linked ? .value() || super._isWidthButtonsMode())
                }
                _showTooltipOverrideCallback() {
                    if ((0, n.isFeaturesetEnabled)("disable_show_series_statuses_tooltip")) return e => {
                        ri.emit("toggle_series_status_tooltip_inner", e, this._model.chartModelId())
                    }
                }
                _mountStatusesPill(e, t) {
                    return t.hasLabelledPill() ? (this._hasLabelledStatusesPill = !0, function(e) {
                        const {
                            container: t,
                            ...i
                        } = e, s = (0, di.createReactRoot)((0, w.jsx)(Ti, { ...i
                        }), t);
                        return () => {
                            s.unmount(), e.showTooltipOverrideCallback ? .(!0)
                        }
                    }({
                        container: e,
                        layout: t.pillLayout(),
                        popupStatuses: t.menuStatuses(),
                        tooltip: t.tooltip(),
                        className: Qe,
                        dataQaId: x.LegendDataQaIds.LegendDataSourceItemStatus,
                        showTooltipOverrideCallback: this._showTooltipOverrideCallback(),
                        onCollapsedWidthChange: (t, i) => {
                            this._collapsedStatusesWidth = t, this._minStatusesWidth = i, e.classList.toggle(Ze, t > 0), this._updateStatusesMinWidth()
                        }
                    })) : super._mountStatusesPill(e, t)
                }
                _updateTitleMaxWidth() {
                    super._updateTitleMaxWidth(), this._updateStatusesMinWidth()
                }
                _updateStatusesMinWidth() {
                    if (!this._hasLabelledStatusesPill) return;
                    if (null === this._el || null === this._titlesWrapperEl || null === this._statusesWrapper) return;
                    const e = this._statusesWrapper.firstElementChild;
                    if (null === e) return;
                    const {
                        marginLeft: t,
                        marginRight: i
                    } = getComputedStyle(e), s = parseFloat(getComputedStyle(this._titlesWrapperEl).minWidth) || 0, a = this._el.clientWidth - s - (this._actionsParentEl ? .offsetWidth ? ? 0) - (parseFloat(t) || 0) - (parseFloat(i) || 0), l = Math.max(this._minStatusesWidth, Math.min(this._collapsedStatusesWidth, a));
                    this._statusesWrapper.style.setProperty("--legend-statuses-min-width", `${l}px`)
                }
                _updateFlaggedState() {
                    if (void 0 === this._flagged) return;
                    (0, l.ensureNotNull)(this._el).classList.toggle(ft, Boolean(this._flagged.value())), this._updateTitleMaxWidth()
                }
                _getTitleIndexByDataName(e) {
                    return this._titlesStatesSpawn.value().findIndex(t => t.id === e)
                }
                constructor(e, t, i) {
                    super(e, t, i), this._clientHeight = null, this._collapsedStatusesWidth = 0, this._minStatusesWidth = 0, this._hasLabelledStatusesPill = !1, this._updateLinkedState = () => {
                        (0, l.ensureNotNull)(this._el).classList.toggle(Lt, Boolean(this._linked ? .value())), this._updateTitleMaxWidth()
                    }, this._flagged = this._model.flagged().spawn(), this._flagged.subscribe(this._updateFlaggedState.bind(this)), this._linked = this._model.linked().spawn(), this._updateLinkedState && this._linked.subscribe(this._updateLinkedState.bind(this), {
                        callWithLast: !0
                    }), this._updateStates(), i.statusesWidgetState && (i.statusesWidgetState.hasLabelledPill() && (0, l.ensureNotNull)(this._el).classList.add(Ge), this._addStatusesWidget(i.statusesWidgetState)), this._selected.subscribe(this._updateTitleMaxWidth.bind(this))
                }
            }
            var Wi = i(594113),
                ki = i.n(Wi),
                Ii = i(824242),
                Bi = i.n(Ii),
                Di = i(867099),
                Hi = i.n(Di),
                Pi = i(702159),
                Ri = i.n(Pi);
            const Ni = (0, V.mergeThemes)(C.DEFAULT_STATUS_RENDERER_THEME, {
                statusesWrap: Ae
            });
            class Oi {
                destroy() {
                    this._isLoaderVisible.destroy(), this._loader.destroy(), this._isPaneCollapsed.destroy(), this._sourceCount.destroy(), this._isStateOpen.destroy(), this._showCollapserWithOneIndicator.destroy(), this._combinedStatusesWidgetVisibility.destroy(), this._combinedStatusesWidgetDestroy ? .(), null !== this._objectTreeEl && (this._objectTreeEl = null), this._arrowIconEL = null, this._counterEl = null, null !== this._el && (this._el.removeEventListener("touchend", this._toggleStateHandler), this._el.removeEventListener("click", this._toggleStateHandler), this._el.innerHTML = "", this._el = null)
                }
                accessibleButtons() {
                    return null === this._el || this._el.classList.contains(Gt) && 1 !== this._mode ? [] : this._accessibleButtons
                }
                setMode(e) {
                    this._mode = e ? 1 : 0, this._updateTooltip()
                }
                _render() {
                    this._wrapperTogger = document.createElement("div"), this._wrapperTogger.classList.add(zt), this._wrapperTogger.dataset.qaId = x.LegendDataQaIds.LegendTogglerWrapper, this._el = document.createElement("button"), this._el.className = `${qt} apply-common-tooltip`, this._el.dataset.qaId = x.LegendDataQaIds.LegendToggler;
                    const e = this._el;
                    e.type = "button", e.classList.add(it), e.tabIndex = -1;
                    const t = t => {
                        if (null !== e) switch (t.type) {
                            case m.RovingTabindexEvent.MainElement:
                                e.tabIndex = 0;
                                break;
                            case m.RovingTabindexEvent.SecondaryElement:
                                e.tabIndex = -1
                        }
                    };
                    e.addEventListener(m.RovingTabindexEvent.MainElement, t), e.addEventListener(m.RovingTabindexEvent.SecondaryElement, t), e.addEventListener("keydown", e => {
                        const t = (0, c.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), this._toggleStateHandler(e))
                    }), this._accessibleButtons.push(e), this._arrowIconEL = document.createElement("div"), this._arrowIconEL.classList.add(Zt), this._arrowIconEL.innerHTML = v.trackingModeIsAvailable ? Bi() : ki(), this._el.appendChild(this._arrowIconEL), this._objectTreeEl = document.createElement("div"), this._objectTreeEl.classList.add(Ut), this._objectTreeEl.innerHTML = v.trackingModeIsAvailable ? Ri() : Hi(), this._el.appendChild(this._objectTreeEl), this._counterEl = document.createElement("div"), this._counterEl.classList.add(Qt), this._counterEl.appendChild(document.createTextNode(String(this._sourceCount.value()))), this._el.appendChild(this._counterEl), this._wrapperTogger.appendChild(this._el), this._combinedStatusWidgetEl.classList.add(Me), this._combinedStatusWidgetEl.dataset.qaId = x.LegendDataQaIds.LegendStatusWrapper, this._wrapperTogger.appendChild(this._combinedStatusWidgetEl), !this._isStateOpen.value() && this._combinedStatusesWidgetVisibility.value() ? this._combinedStatusesWidgetDestroy = E({
                        container: this._combinedStatusWidgetEl,
                        statuses: this._combinedStatusesWidgetState.visibleModels(),
                        tooltip: this._combinedStatusesWidgetState.tooltip(),
                        theme: Ni,
                        dataQaId: x.LegendDataQaIds.LegendDataSourceItemStatus
                    }) : (this._combinedStatusesWidgetDestroy ? .(), this._combinedStatusesWidgetDestroy = void 0), this._parentEl.appendChild(this._wrapperTogger), this._loader.mountTo(this._wrapperTogger)
                }
                _updateThemedColor(e) {
                    if (null !== this._el)
                        if (e.length > 0) {
                            const [t, i, s] = (0, h.parseRgb)(e);
                            this._el.style.backgroundColor = (0, h.rgbaToString)([t, i, s, (0, h.normalizeAlphaComponent)(.8)])
                        } else this._el.style.removeProperty("background-color")
                }
                _updateSourceCount() {
                    const e = this._sourceCount.value(),
                        t = (0, l.ensureNotNull)(this._counterEl);
                    g(t, String(e)), t.classList.toggle(ti.default.blockHidden, e <= 1), this._parentEl.classList.toggle(Kt, e <= 1)
                }
                _updateVisibility() {
                    const e = this._sourceCount.value(),
                        t = (0, l.ensureNotNull)(this._el),
                        i = 1 === e && !this._showCollapserWithOneIndicator.value() && (this._isStateOpen.value() || !this._combinedStatusesWidgetVisibility.value()),
                        s = e < 1 || this._isPaneCollapsed.value() && (this._isMainPane.value() || this._isStateOpen.value());
                    t.classList.toggle(ti.default.blockHidden, !!s), t.classList.toggle(Gt, i), t.dataset.qaId = `${x.LegendDataQaIds.LegendToggler}${s?" hidden":""}${i?" only-one-source-shown":""}`, (0, l.ensureNotNull)(this._wrapperTogger).classList.toggle(ti.default.blockHidden, i), !this._isStateOpen.value() && this._combinedStatusesWidgetVisibility.value() ? this._combinedStatusesWidgetDestroy = E({
                        container: this._combinedStatusWidgetEl,
                        statuses: this._combinedStatusesWidgetState.visibleModels(),
                        tooltip: this._combinedStatusesWidgetState.tooltip(),
                        theme: Ni,
                        dataQaId: x.LegendDataQaIds.LegendDataSourceItemStatus
                    }) : (this._combinedStatusesWidgetDestroy ? .(), this._combinedStatusesWidgetDestroy = void 0)
                }
                _updateState() {
                    const e = !this._isStateOpen.value();
                    this._parentEl.classList.toggle(jt, e), this._updateTooltip(), z((e ? "Hide" : "Show") + " not main sources")
                }
                _tooltip() {
                    if (1 === this._mode) return P.t(null, {
                        context: "Legend toggler button tooltip"
                    }, i(305055));
                    const e = this._sourceCount.value(),
                        t = P.t(null, {
                            plural: "Hide indicators legend",
                            count: e
                        }, i(332828)),
                        s = P.t(null, {
                            plural: "Show indicators legend",
                            count: e
                        }, i(692712));
                    return this._isStateOpen.value() ? t : s
                }
                _updateTooltip() {
                    if (null !== this._el) {
                        const e = this._tooltip();
                        this._el.setAttribute("title", e), this._el.setAttribute("aria-label", e), this._el.dispatchEvent(new CustomEvent("common-tooltip-update"))
                    }
                }
                _updateObjectTreeVisibility(e) {
                    (0, l.ensureNotNull)(this._el).classList.toggle(Xt, e)
                }
                constructor(e, t, i) {
                    this._wrapperTogger = null, this._el = null, this._counterEl = null, this._arrowIconEL = null, this._objectTreeEl = null, this._loader = oe(null, {
                            className: Ft
                        }), this._mode = 0, this._accessibleButtons = [], this._parentEl = e, this._themedColor = t.spawn(), this._themedColor.subscribe(this._updateThemedColor.bind(this)), this._showCollapserWithOneIndicator = i.showCollapserWithOneIndicator.spawn(), this._showCollapserWithOneIndicator.subscribe(this._updateVisibility.bind(this)), this._sourceCount = i.visibleDataSourceCount.spawn(), this._sourceCount.subscribe(() => {
                            this._updateSourceCount(), this._updateVisibility()
                        }),
                        this._isStateOpen = i.isDataSourcesCollapsed.spawn(), this._isStateOpen.subscribe(() => {
                            this._updateState(), this._updateVisibility()
                        }), this._isMainPane = i.isMainPane.spawn(), this._isMainPane.subscribe(this._updateObjectTreeVisibility.bind(this)), this._isPaneCollapsed = i.isPaneCollapsed.spawn(), this._isPaneCollapsed.subscribe(this._updateVisibility.bind(this)), this._combinedStatusWidgetEl = document.createElement("div"), this._combinedStatusesWidgetState = i.combinedStatusesWidgetState, this._combinedStatusesWidgetVisibility = this._combinedStatusesWidgetState.visibility().spawn(), this._combinedStatusesWidgetVisibility.subscribe(this._updateVisibility.bind(this)), this._render(), this._updateState(), this._updateVisibility(), this._updateThemedColor(this._themedColor.value()), this._updateObjectTreeVisibility(this._isMainPane.value()), this._isLoaderVisible = (0, d.combine)((e, t) => !e && t[0], this._isStateOpen.weakReference(), i.hasLoadingDataSources.weakReference()), this._isLoaderVisible.subscribe(this._loader.toggleVisibility, {
                            callWithLast: !0
                        }), this._toggleStateHandler = e => {
                            null !== this._el && (e.cancelable && e.preventDefault(), e instanceof KeyboardEvent || this._el ? .blur(), 1 !== this._mode ? i.onCollapseDataSources() : i.onShowObjectsTreeDialog())
                        }, null !== this._el && (this._el.addEventListener("touchend", this._toggleStateHandler), this._el.addEventListener("click", this._toggleStateHandler), this._el.addEventListener("contextmenu", e => {
                            e.preventDefault(), e.stopPropagation()
                        })), this._updateSourceCount()
                }
            }
            const zi = (0, n.isFeaturesetEnabled)("object_tree_legend_mode"),
                Fi = [27, 9, 37, 39, 38, 40],
                qi = (0, V.mergeThemes)(C.DEFAULT_STATUS_RENDERER_THEME, {
                    statusesWrap: Ae
                });
            class Gi {
                destroy() {
                    this._isLoaderVisible.destroy(), this._loader.destroy(), this._focusEventAbortController ? .abort();
                    const e = document.activeElement;
                    let t = -1;
                    if (Gi._wasKeyboardNavigationActivated && e instanceof HTMLButtonElement) {
                        null !== this._getRowRendererByChild(e) && (t = (0, b.queryTabbableElements)(document.body).indexOf(e))
                    }
                    if (this._collapsedStatusesWidgetDestroy ? .(), this._isStudiesLegendHidden.destroy(), this._isAllLegendHidden.destroy(), this._hideAllExceptFirstLine.destroy(), this._themedColor.destroy(), this._showBackground.destroy(), this._backgroundTransparency.destroy(), this._collapsedDataSourcesCountSpawn.destroy(), this._collapsedStatusesWidgetVisibility.destroy(), v.trackingModeIsAvailable && null !== this._collapsedDataSourcesWrapperEl && this._collapsedDataSourcesWrapperEl.removeEventListener("touchend", this._showCollapsedDataSourcesTooltipHandler), this._outsideEventForCollapsedTooltip && this._outsideEventForCollapsedTooltip(), null !== this._dataSourcesAdditionalWrapperEl && (this._dataSourcesAdditionalWrapperEl.innerHTML = "", this._dataSourcesAdditionalWrapperEl = null), null !== this._dataSourcesEl && (this._dataSourcesEl.innerHTML = "", this._dataSourcesEl = null), this._togglerOptions.isDataSourcesCollapsed.unsubscribe(this._onIsDataSourcesCollapsedBound), null !== this._renderToggler && (this._renderToggler.destroy(), this._renderToggler = null), null !== this._mainDataSourceRenderer && (this._mainDataSourceRenderer.destroy(),
                            this._mainDataSourceRenderer = null), 0 !== this._dataSourceRenderers.length) {
                        for (const e of this._dataSourceRenderers) e.destroy();
                        this._dataSourceRenderers = []
                    }
                    if (this._mouseEventHandler.destroy(), this._parentEl.innerHTML = "", delete this._parentEl, window.removeEventListener("keyboard-navigation-activation", this._onKeyboardNavigationActivationBound), -1 !== t) {
                        let e;
                        window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                            bubbles: !0
                        }));
                        const i = (0, b.queryTabbableElements)(document.body);
                        e = t === i.length ? i[0] : i[t], e && e.focus()
                    }
                }
                addCustomWidget(e, t) {
                    if (t.block === M.Main) {
                        this._renderMainDataSourceEl();
                        const i = (0, l.ensureNotNull)(this._mainDataSourceEl);
                        t.position === A.Foreground && e.renderTo(i, i.firstChild), t.position === A.Background && e.renderTo(i)
                    }
                    if (t.block === M.Sources) {
                        this._renderDataSourcesEl();
                        const i = (0, l.ensureNotNull)(this._dataSourcesAdditionalWrapperEl);
                        t.position === A.Foreground && e.renderTo(i, i.firstChild), t.position === A.Background && e.renderTo(i)
                    }
                }
                firstTitle() {
                    return this._parentEl.firstElementChild
                }
                getElement() {
                    return this._parentEl
                }
                updateMode(e) {
                    const t = zi && e < 133 ? Y.Tiny : e < 205 ? Y.Small : e < 222 ? Y.Medium : Y.Large,
                        i = e < 192 ? J.NoIntervalForMultiChart : e < 442 ? J.NoExchangeProviderAndInterval : J.AllVisible;
                    this._mode = t, null !== this._mainDataSourceRenderer && this._mainDataSourceRenderer.updateMode(t, i);
                    for (const e of this._dataSourceRenderers) e.updateMode(t, i);
                    this._parentEl.classList.toggle(Ct, t === Y.Medium), this._parentEl.classList.toggle(Et, t === Y.Small), this._parentEl.classList.toggle(Vt, t === Y.Tiny), null !== this._renderToggler && this._renderToggler.setMode(t === Y.Tiny);
                    const s = !this._hideAllExceptFirstLine.value() && (v.trackingModeIsAvailable || e < 542);
                    this._parentEl.classList.toggle(Oe, s), this._parentEl.classList.toggle(He, !p.isAnyMobile && e <= 272)
                }
                getMainSourceHeight() {
                    return null === this._mainDataSourceRenderer ? 0 : this._mainDataSourceRenderer.getHeight()
                }
                getDataSourceHeight() {
                    return 0 === this._dataSourceRenderers.length ? 0 : this._dataSourceRenderers[0].getHeight()
                }
                _renderMainDataSourceEl() {
                    null === this._mainDataSourceEl && (this._mainDataSourceEl = document.createElement("div"), this._mainDataSourceEl.classList.add(Nt), this._parentEl.insertBefore(this._mainDataSourceEl, this._dataSourcesEl))
                }
                _renderDataSourcesEl() {
                    null === this._dataSourcesEl && (this._dataSourcesEl = document.createElement("div"), this._dataSourcesEl.classList.add(Rt), this._dataSourcesEl.dataset.qaId = x.LegendDataQaIds.LegendSourcesWrapper, this._renderToggle(this._dataSourcesEl), this._dataSourcesAdditionalWrapperEl = document.createElement("div"), this._dataSourcesAdditionalWrapperEl.classList.add(Ot), this._dataSourcesEl.appendChild(this._dataSourcesAdditionalWrapperEl), this._renderCollapsedCounter(this._dataSourcesAdditionalWrapperEl), this._parentEl.appendChild(this._dataSourcesEl))
                }
                _renderToggle(e) {
                    this._options.showToggleButton && (this._renderToggler = new Oi(e, this._options.themedColor, this._togglerOptions))
                }
                _onIsDataSourcesCollapsed(e) {
                    if (e) {
                        const e = this._getAllAccessibleButtons();
                        if (0 === e.filter(e => e.tabIndex >= 0).length) {
                            const t = this._getRowRendererByChild(e[0]);
                            t && this._makeRowElementTheMainOne(e[0], t)
                        }
                        return
                    }
                    if (0 !== (this._mainDataSourceRenderer ? .accessibleButtons() || []).filter(e => e.tabIndex >= 0).length) return;
                    const t = [];
                    this._dataSourceRenderers.forEach(e => t.push(...e.accessibleButtons()));
                    const i = t.filter(e => e.tabIndex >= 0);
                    if (0 !== i.length) {
                        this._focusEventAbortController && this._focusEventAbortController.abort(), i.forEach(e => (0, m.becomeSecondaryElement)(e));
                        let e = null,
                            t = null;
                        if (this._mainDataSourceRenderer) {
                            const i = this._mainDataSourceRenderer.accessibleButtons();
                            i.length > 0 && (e = i[0], t = this._mainDataSourceRenderer)
                        }
                        null === e && this._renderToggler && (e = this._renderToggler.accessibleButtons()[0], t = this._renderToggler), e && t && this._makeRowElementTheMainOne(e, t)
                    }
                }
                _renderCollapsedCounter(e) {
                    this._collapsedDataSourcesWrapperEl = document.createElement("div"), this._collapsedDataSourcesWrapperEl.dataset.qaId = x.LegendDataQaIds.LegendCollapsedSourcesCounter, this._collapsedDataSourcesWrapperEl.className = `${we} ${Le}`, this._collapsedDataSourcesEl = document.createElement("span"), this._collapsedDataSourcesEl.className = `${Te} apply-common-tooltip`, this._collapsedDataSourcesWrapperEl.append(this._collapsedDataSourcesEl), this._collapsedDataSourcesStatusWidgetElement.classList.add(Me), this._collapsedDataSourcesStatusWidgetElement.dataset.qaId = "legend-statuses-wrapper", this._collapsedDataSourcesWrapperEl.appendChild(this._collapsedDataSourcesStatusWidgetElement), e.append(this._collapsedDataSourcesWrapperEl), v.trackingModeIsAvailable && this._collapsedDataSourcesWrapperEl.addEventListener("touchend", this._showCollapsedDataSourcesTooltipHandler);
                    const t = this._collapsedDataSourcesCountSpawn.value();
                    this._updateCollapsedSourcesCount(t), this._loader.mountTo(this._collapsedDataSourcesWrapperEl)
                }
                _showCollapsedDataSourcesTooltip() {
                    (0, S.showOnElement)(this._collapsedDataSourcesEl, {
                        text: this._options.collapsedDataSourcesTitle.value()
                    }), this._addOutsideEventForHideTooltip()
                }
                _addOutsideEventForHideTooltip() {
                    null !== this._outsideEventForCollapsedTooltip && this._outsideEventForCollapsedTooltip(), this._outsideEventForCollapsedTooltip = (0, _.addOutsideEventListener)(new CustomEvent("timestamp").timeStamp, this._collapsedDataSourcesWrapperEl, () => {
                        null !== this._outsideEventForCollapsedTooltip && this._outsideEventForCollapsedTooltip(), (0, S.hide)()
                    }, window.document, {
                        touchEnd: !0
                    })
                }
                _updateCollapsedSourcesCount(e) {
                    if (null === this._collapsedDataSourcesWrapperEl || null === this._collapsedDataSourcesEl) return;
                    const t = 0 === e;
                    this._collapsedDataSourcesWrapperEl.classList.toggle(ti.default.blockHidden, t), !t && this._collapsedStatusesWidgetVisibility.value() ? this._collapsedStatusesWidgetDestroy = E({
                        container: this._collapsedDataSourcesStatusWidgetElement,
                        statuses: this._collapsedStatusesWidgetState.visibleModels(),
                        tooltip: this._collapsedStatusesWidgetState.tooltip(),
                        theme: qi,
                        dataQaId: x.LegendDataQaIds.LegendDataSourceItemStatus
                    }) : (this._collapsedStatusesWidgetDestroy ? .(), this._collapsedStatusesWidgetDestroy = void 0), t || (g(this._collapsedDataSourcesEl, `+${e}`),
                        this._collapsedDataSourcesEl.setAttribute("title", this._options.collapsedDataSourcesTitle.value()))
                }
                _updateLegendVisibility() {
                    let e;
                    const t = Gi._wasKeyboardNavigationActivated && (this._isAllLegendHidden.value() || this._isStudiesLegendHidden.value());
                    if (t) {
                        e = this._getAllAccessibleButtons().filter(e => e.tabIndex >= 0)[0]
                    }
                    if (this._parentEl.classList.toggle(ti.default.blockHidden, this._isAllLegendHidden.value()), null !== this._dataSourcesEl && this._dataSourcesEl.classList.toggle(ti.default.blockHidden, this._isStudiesLegendHidden.value()), t) {
                        const t = this._getAllAccessibleButtons();
                        if (e && t.includes(e)) return;
                        if (e && (0, m.becomeSecondaryElement)(e), 0 !== t.length) {
                            const e = this._getRowRendererByChild(t[0]);
                            e && this._makeRowElementTheMainOne(t[0], e)
                        }
                    }
                }
                _updateAllHiddenExeptFirstLine() {
                    this._parentEl.classList.toggle(Ne, !this._hideAllExceptFirstLine.value())
                }
                _setCustomBg() {
                    const e = this._showBackground.value(),
                        t = this._themedColor.value(),
                        i = this._backgroundTransparency.value();
                    let s = "";
                    if (e) {
                        const [e, a, l] = (0, h.parseRgb)(t);
                        s = (0, h.rgbaToString)([e, a, l, (0, h.normalizeAlphaComponent)(1 - i / 100)])
                    }
                    this._parentEl.style.color = s
                }
                _onLayoutChanged(e) {
                    const {
                        newMainSource: t,
                        removedDataSources: i,
                        addedDataSources: s,
                        movedDataSources: a
                    } = e, l = document.activeElement;
                    let o = -1,
                        n = -1;
                    const r = null === this._mainDataSourceRenderer && 0 === this._dataSourceRenderers.length;
                    if (Gi._wasKeyboardNavigationActivated && l instanceof HTMLButtonElement) {
                        const e = this._getRowRenderers(),
                            a = e.find(e => e.accessibleButtons().includes(l));
                        if (void 0 !== a) {
                            const r = a === this._mainDataSourceRenderer && null === t,
                                d = a instanceof ni && i.includes(this._dataSourceRenderers.indexOf(a));
                            if (r || d) {
                                o = e.indexOf(a);
                                const r = (0, b.queryTabbableElements)(document.body).indexOf(l);
                                n = 0 !== s.length || (void 0 !== t || null !== this._mainDataSourceRenderer) && null !== t || i.length !== this._dataSourceRenderers.length && 0 !== this._dataSourceRenderers.length ? r + 1 : r
                            }
                        }
                    }
                    void 0 !== t && (null !== t ? this._addMainDataSource(t.model, t.statusesWidgetState) : (this._mainDataSourceRenderer ? .destroy(), this._mainDataSourceRenderer = null));
                    const d = [];
                    if (a.forEach(e => {
                            d.push({
                                renderer: this._dataSourceRenderers[e.oldIndex],
                                newIndex: e.newIndex
                            })
                        }), d.sort((e, t) => e.newIndex - t.newIndex), i.forEach(e => {
                            this._dataSourceRenderers.splice(e, 1)[0].destroy()
                        }), 0 !== s.length && (this._renderDataSourcesEl(), s.forEach(e => {
                            this._addDataSource(e.model, e.statusesWidgetState, e.index)
                        })), 0 !== d.length && (this._renderDataSourcesEl(), d.forEach(e => {
                            this._moveDataSource(e.renderer, e.newIndex)
                        })), Gi._wasKeyboardNavigationActivated && r && (null !== this._mainDataSourceRenderer || this._dataSourceRenderers.length) && window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                            bubbles: !0
                        })), -1 !== o) {
                        let e, t;
                        const i = this._getRowRenderers();
                        for (; o < i.length;) {
                            const s = i[o],
                                a = s.accessibleButtons();
                            if (a.length > 0) {
                                e = a[0], t = s;
                                break
                            }
                            o++
                        }
                        if (e && t) this._changeFocusElement(e, t);
                        else if (-1 !== n) {
                            window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                                bubbles: !0
                            }));
                            const t = (0, b.queryTabbableElements)(document.body);
                            e = n === t.length ? t[0] : t[n], e && (l && (0, m.becomeSecondaryElement)(l), e.focus())
                        }
                    }
                }
                _addMainDataSource(e, t) {
                    this._renderMainDataSourceEl(), this._mainDataSourceRenderer = new xi(e, (0, l.ensureNotNull)(this._mainDataSourceEl), {
                        withActions: this._options.withActions,
                        customTextColor: this._options.customTextColor,
                        statusesWidgetState: t,
                        isMultipleLayout: this._options.isMultipleLayout,
                        toggleHiddenActions: this._toggleHiddenActions
                    }), this._updateLegendVisibility()
                }
                _addDataSource(e, t, i) {
                    const s = (0, l.ensureNotNull)(this._dataSourcesAdditionalWrapperEl),
                        a = new ni(e, s, {
                            withActions: this._options.withActions,
                            customTextColor: this._options.customTextColor,
                            statusesWidgetState: t,
                            isMultipleLayout: this._options.isMultipleLayout,
                            toggleHiddenActions: this._toggleHiddenActions
                        }),
                        o = (0, l.ensureNotNull)(a.getElement());
                    if (null !== o) {
                        let e = this._dataSourceRenderers[i];
                        void 0 !== e ? s.insertBefore(o, e.getElement()) : (e = this._dataSourceRenderers[i - 1], void 0 !== e && s.insertBefore(o, (0, l.ensureNotNull)(e.getElement()).nextSibling))
                    }
                    this._dataSourceRenderers.splice(i, 0, a), this._updateLegendVisibility()
                }
                _moveDataSource(e, t) {
                    const i = this._dataSourceRenderers.indexOf(e);
                    if (-1 === i || t === i) return;
                    const s = (0, l.ensureNotNull)(this._dataSourcesAdditionalWrapperEl),
                        a = (0, l.ensureNotNull)(e.getElement());
                    let o = this._dataSourceRenderers[t];
                    void 0 !== o ? s.insertBefore(a, o.getElement()) : (o = this._dataSourceRenderers[t - 1], void 0 !== o && s.insertBefore(a, (0, l.ensureNotNull)(o.getElement()).nextSibling)), this._dataSourceRenderers.splice(i, 1), this._dataSourceRenderers.splice(t, 0, e)
                }
                _onKeyboardNavigationActivation() {
                    Gi._wasKeyboardNavigationActivated = !0, this._togglerOptions.isDataSourcesCollapsed.unsubscribe(this._onIsDataSourcesCollapsedBound), this._togglerOptions.isDataSourcesCollapsed.subscribe(this._onIsDataSourcesCollapsedBound);
                    const e = this._getAllAccessibleButtons(),
                        t = e.filter(e => e.tabIndex >= 0);
                    if (0 === t.length) {
                        const [t] = e.filter(e => e.hasAttribute("tabIndex"));
                        if (void 0 === t) return;
                        const i = this._getRowRendererByChild(t);
                        if (null === i) return;
                        this._makeRowElementTheMainOne(t, i)
                    }
                    if (t.length > 1) {
                        const [, ...e] = t;
                        for (const t of e)(0, m.becomeSecondaryElement)(t)
                    }
                }
                _handleKeyDown(e) {
                    if (e.defaultPrevented) return;
                    const t = (0, c.hashFromEvent)(e);
                    if (!Fi.includes(t)) return;
                    const i = document.activeElement;
                    if (!(i instanceof HTMLButtonElement)) return;
                    const s = this._getRowRendererByChild(i);
                    if (null === s) return;
                    if (27 === t) return void i.blur();
                    const a = s.accessibleButtons(),
                        l = a.indexOf(i);
                    if (0 === a.length || -1 === l) return;
                    const o = t => {
                            e.preventDefault();
                            const i = this._getRowRenderers(),
                                a = i.indexOf(s);
                            let l, o, n = t === b.NavigationDirection.BlockNext ? a + 1 : a - 1;
                            for (; n >= 0 && n < i.length;) {
                                const e = i[n],
                                    s = e.accessibleButtons();
                                if (0 !== s.length) {
                                    l = e, o = s;
                                    break
                                }
                                n = t === b.NavigationDirection.BlockNext ? n + 1 : n - 1
                            }
                            l && o && this._changeFocusElement(o[0], l)
                        },
                        n = (0, b.mapKeyCodeToDirection)(t);
                    switch (n) {
                        case b.NavigationDirection.InlinePrev:
                            e.preventDefault(), this._changeFocusElement(0 !== l ? a[l - 1] : a[a.length - 1], s);
                            break;
                        case b.NavigationDirection.InlineNext:
                            e.preventDefault(), this._changeFocusElement(l !== a.length - 1 ? a[l + 1] : a[0], s);
                            break;
                        case b.NavigationDirection.BlockPrev:
                        case b.NavigationDirection.BlockNext:
                            o(n)
                    }
                }
                _subscribeElementToFocusEvents(e, t) {
                    this._focusEventAbortController = new AbortController, e.addEventListener("focusin", () => {
                        this._focusEventAbortController = new AbortController, e.addEventListener("focusout", i => {
                            const s = i.relatedTarget;
                            null !== s && s instanceof HTMLButtonElement && t.accessibleButtons().includes(s) || (this._subscribeElementToFocusEvents(e, t), t instanceof Oi || t.hideActions())
                        }, {
                            once: !0,
                            signal: this._focusEventAbortController.signal
                        }), this._options.onLegendRowFocused(), t instanceof Oi || t.showActions()
                    }, {
                        once: !0,
                        signal: this._focusEventAbortController.signal
                    })
                }
                _makeRowElementTheMainOne(e, t) {
                    this._subscribeElementToFocusEvents(e, t), (0, m.becomeMainElement)(e)
                }
                _changeFocusElement(e, t) {
                    document.activeElement && (0, m.becomeSecondaryElement)(document.activeElement), this._makeRowElementTheMainOne(e, t), e.focus()
                }
                _getRowRenderers() {
                    let e = [];
                    return this._mainDataSourceRenderer && e.push(this._mainDataSourceRenderer), this._dataSourcesEl && !this._dataSourcesEl.classList.contains(ti.default.blockHidden) && (this._togglerOptions.isDataSourcesCollapsed.value() && this._mode !== Y.Tiny && (e = e.concat(this._dataSourceRenderers)), this._renderToggler && 0 !== this._dataSourceRenderers.length && e.push(this._renderToggler)), e
                }
                _getAllAccessibleButtons() {
                    const e = [];
                    return this._getRowRenderers().forEach(t => {
                        e.push(...t.accessibleButtons())
                    }), e
                }
                _getRowRendererByChild(e) {
                    return this._getRowRenderers().find(t => t.accessibleButtons().includes(e)) ? ? null
                }
                constructor(e, t) {
                    this._mode = Y.Large, this._renderToggler = null, this._mainDataSourceRenderer = null, this._dataSourceRenderers = [], this._parentEl = document.createElement("div"), this._mainDataSourceEl = null, this._dataSourcesEl = null, this._dataSourcesAdditionalWrapperEl = null, this._collapsedDataSourcesWrapperEl = null, this._collapsedDataSourcesEl = null, this._outsideEventForCollapsedTooltip = null, this._onKeyboardNavigationActivationBound = this._onKeyboardNavigationActivation.bind(this), this._onIsDataSourcesCollapsedBound = this._onIsDataSourcesCollapsed.bind(this), this._focusEventAbortController = null, this._toggleHiddenActionsTimeoutID = null, this._loader = oe(null, {
                            className: We
                        }), this._toggleHiddenActions = e => {
                            this._toggleHiddenActionsTimeoutID && (clearTimeout(this._toggleHiddenActionsTimeoutID), this._toggleHiddenActionsTimeoutID = null), e ? this._parentEl.classList.toggle(Se, e) : this._toggleHiddenActionsTimeoutID = setTimeout(() => this._parentEl.classList.toggle(Se, e), 100)
                        }, this._options = e, this._togglerOptions = t, this._isStudiesLegendHidden = e.isStudiesLegendHidden.spawn(), this._isStudiesLegendHidden.subscribe(this._updateLegendVisibility.bind(this)), this._isAllLegendHidden = e.isAllLegendHidden.spawn(), this._isAllLegendHidden.subscribe(this._updateLegendVisibility.bind(this)), this._updateLegendVisibility(), this._hideAllExceptFirstLine = e.hideAllExceptFirstLine.spawn(), this._hideAllExceptFirstLine.subscribe(this._updateAllHiddenExeptFirstLine.bind(this)), this._themedColor = e.themedColor.spawn(), this._themedColor.subscribe(this._setCustomBg.bind(this)), this._showBackground = e.showBackground.spawn(),
                        this._showBackground.subscribe(this._setCustomBg.bind(this)), this._backgroundTransparency = e.backgroundTransparency.spawn(), this._backgroundTransparency.subscribe(this._setCustomBg.bind(this)), this._collapsedDataSourcesCountSpawn = e.collapsedDataSourcesCount.spawn(), this._collapsedDataSourcesCountSpawn.subscribe(this._updateCollapsedSourcesCount.bind(this)), this._collapsedDataSourcesStatusWidgetElement = document.createElement("div"), this._collapsedStatusesWidgetState = e.combinedStatusesWidgetState, this._collapsedStatusesWidgetVisibility = this._collapsedStatusesWidgetState.visibility().spawn(), this._collapsedStatusesWidgetVisibility.subscribe(() => this._updateCollapsedSourcesCount(this._collapsedDataSourcesCountSpawn.value())), this._showCollapsedDataSourcesTooltipHandler = this._showCollapsedDataSourcesTooltip.bind(this), this._parentEl.classList.add(ve), this._parentEl.classList.toggle(ke, !v.trackingModeIsAvailable), this._parentEl.classList.toggle(Xe, !this._options.withActions), this._parentEl.classList.toggle(At, v.trackingModeIsAvailable), this._parentEl.classList.toggle(Ne, !this._hideAllExceptFirstLine.value()), this._parentEl.dataset.qaId = x.LegendDataQaIds.Legend, this._parentEl.setAttribute("data-tooltip-show-on-focus", "true"), this._parentEl.style.setProperty("--legend-source-item-button-width", `${T}px`);
                    const i = t => {
                        t.preventDefault(), e.showLegendWidgetContextMenu(t)
                    };
                    this._mouseEventHandler = new L.MouseEventHandler(this._parentEl, {
                        contextMenuEvent: i,
                        touchContextMenuEvent: i
                    }), window.addEventListener("keyboard-navigation-activation", this._onKeyboardNavigationActivationBound), this._parentEl.addEventListener("keydown", this._handleKeyDown.bind(this)), this._options.onLayoutChanged.subscribe(this, this._onLayoutChanged), this._isLoaderVisible = (0, d.combine)(e => e[1], e.hasLoadingDataSources.weakReference()), this._isLoaderVisible.subscribe(this._loader.toggleVisibility, {
                        callWithLast: !0
                    })
                }
            }
            Gi._wasKeyboardNavigationActivated = !1;
            var Qi = i(537420),
                Zi = i(258130),
                Ui = i(618915),
                ji = i(250580),
                Ki = i(502568);

            function Xi(e, t) {
                const i = [];
                for (const s of t) {
                    if (s.hidden) continue;
                    const t = (0, Ki.clean)(String(e[s.field] ? ? ""), !0);
                    "" !== t && i.push({
                        title: t,
                        id: s.id,
                        tooltip: s.tooltip,
                        action: s.action
                    })
                }
                return i
            }
            var $i = i(897222),
                Yi = i(33345),
                Ji = i.n(Yi),
                es = i(677010),
                ts = i.n(es),
                is = i(36952),
                ss = i(664935),
                as = i(79619),
                ls = i(1582);
            const os = "legendActionButton-y30z5do2";
            class ns {
                destroy() {
                    this._isDestroyed = !0, this._linkingGroupIndex.destroy(), this._isLinkingAvailable.destroy(), this._active.value() && this._contextMenu.hideAll()
                }
                getAction() {
                    return this._action
                }
                async _getActions() {
                    const [e, {
                        LayoutChartsSyncContextMenuTitle: t
                    }, {
                        LayoutChartsSyncContextMenuItem: s
                    }] = await Promise.all([Promise.resolve().then(i.t.bind(i, 779474, 19)), Promise.all([i.e(49394), i.e(99815), i.e(85125), i.e(45981), i.e(72508), i.e(34654)]).then(i.bind(i, 566919)), Promise.all([i.e(49394), i.e(99815), i.e(85125), i.e(45981), i.e(72508), i.e(34654)]).then(i.bind(i, 311568))]);
                    if (this._isDestroyed) return [];
                    const a = ls.icons.map(({
                        icon: e
                    }, t) => new as.Action({
                        actionId: ss.ChartActionId.ChartLinkingGroupSyncChangeGroup,
                        options: {
                            label: e,
                            checkable: !0,
                            checked: this._linkingGroupIndex.value() === t,
                            onExecute: () => this._setLinkingGroupIndexImpl(t)
                        }
                    }));
                    this._linkingGroupIndex.subscribe(e => {
                        a.forEach((t, i) => {
                            t.update({
                                checked: i === e
                            })
                        })
                    });
                    return [new as.Action({
                        actionId: ss.ChartActionId.ChartLinkingGroupSync,
                        options: {
                            icon: ts(),
                            label: P.t(null, void 0, i(42121)),
                            subItems: a
                        },
                        customActionOptions: {
                            jsxLabel: (0, w.jsxs)(w.Fragment, {
                                children: [(0, w.jsx)(t, {
                                    openSolution: this._openSolution
                                }), (0, w.jsx)(s, {
                                    active: this._linkingGroupIndex,
                                    icons: ls.icons,
                                    onClick: this._setLinkingGroupIndexImpl
                                })]
                            }),
                            doNotCloseOnClick: !0,
                            noInteractive: !0
                        }
                    })]
                }
                constructor({
                    linkingGroupIndex: e,
                    isLinkingAvailable: t,
                    onClickHandler: s,
                    setLinkingGroupIndex: a,
                    openSolution: l,
                    contextMenu: o
                }) {
                    this._actionVisible = new r.WatchedValue(!1), this._active = new r.WatchedValue(!1), this._isDestroyed = !1, this._linkingModeSubscription = e => {
                        if (null === e) return void(this._legendActionButtonElem.innerHTML = Ji());
                        const t = document.createElement("img");
                        t.src = (0, is.getTwemojiUrl)(ls.icons[e].icon, "svg"), t.width = t.height = 14, this._legendActionButtonElem.replaceChildren(t)
                    }, this._setLinkingGroupIndexImpl = async e => {
                        this._setLinkingGroupIndex(e === this._linkingGroupIndex.value() ? null : e), this._active.value() && this._contextMenu.hideAll()
                    }, this._showContextMenu = async e => {
                        e.preventDefault();
                        const t = e.currentTarget;
                        if (!(t && t instanceof HTMLElement)) return;
                        if (this._onClickHandler ? .(), this._active.value()) return void this._contextMenu.hideAll();
                        const i = await this._getActions();
                        if (0 === i.length) return;
                        const {
                            left: s,
                            bottom: a
                        } = t.getBoundingClientRect();
                        await this._contextMenu.showMenu(i, {
                            clientX: s,
                            clientY: a
                        }, {
                            returnFocus: !0,
                            takeFocus: !0,
                            isKeyboardEvent: !("touches" in e) && (0, D.isKeyboardClick)(e)
                        }, {
                            menuName: "SymbolIntervalChartSyncingMenu"
                        }, () => this._active.setValue(!1)), this._active.setValue(!0)
                    }, this._linkingGroupIndex = e.spawn(), this._isLinkingAvailable = t.spawn(), this._onClickHandler = s, this._setLinkingGroupIndex = a, this._openSolution = l, this._contextMenu = o;
                    const n = this._legendActionButtonElem = document.createElement("span");
                    n.className = os, this._action = {
                        icon: n,
                        title: new r.WatchedValue(P.t(null, void 0, i(546369))),
                        action: this._showContextMenu,
                        visible: this._actionVisible.readonly(),
                        active: this._active.readonly(),
                        className: Bt,
                        dataQaId: x.LegendDataQaIds.LegendLayoutChartsSyncAction
                    }, this._linkingGroupIndex.subscribe(this._linkingModeSubscription, {
                        callWithLast: !0
                    }), this._isLinkingAvailable.subscribe(e => this._actionVisible.setValue(e), {
                        callWithLast: !0
                    })
                }
            }
            var rs = i(727516),
                ds = i(48580);
            const us = (0, ds.getLogger)("Chart.SymbolMarkerBinding");
            class hs {
                sync(e) {
                    const t = this._symbol !== e;
                    this._symbol = e, null !== this._marker ? t && this._marker.bindTo(e, this._options.container) : this._load()
                }
                isMarked() {
                    return null === this._marker ? null : this._marker.isMarked()
                }
                toggle(e) {
                    this._marker ? .toggle(e)
                }
                destroy() {
                    this._destroyed = !0, this._marker ? .destroy(), this._marker = null
                }
                _load() {
                    this._loading || this._destroyed || (this._loading = !0, this._options.loadSymbolMarker().then(e => {
                        this._destroyed || null === this._symbol || (this._marker = e({
                            symbol: this._symbol,
                            container: this._options.container,
                            specialImage: this._options.specialImage,
                            className: this._options.className,
                            onMarkedChanged: this._options.onMarkedChanged
                        }), this._options.onMarkedChanged ? .())
                    }).catch(e => {
                        us.logWarn(`Failed to load the symbol marker factory: ${e}`)
                    }))
                }
                constructor(e) {
                    this._marker = null, this._symbol = null, this._loading = !1, this._destroyed = !1, this._options = e
                }
            }
            var cs = i(83108),
                _s = i.n(cs),
                ps = i(762473),
                gs = i(511062),
                ms = i(109646);
            const bs = new ms.CircularCacheBuffer(100);
            class vs {
                destroy() {
                    this._isLogoVisible.destroy(), this._logoModel.destroy()
                }
                isSymbolLogoVisible() {
                    return this._isLogoVisible
                }
                symbolLogoUrls() {
                    return this._symbolLogoUrls
                }
                symbol() {
                    return this._logoModel.symbol()
                }
                update() {
                    this._logoModel.update()
                }
                constructor(e, t) {
                    this._symbolLogoUrls = new r.WatchedValue([]), this._logoDataUpdated = () => {
                        const e = this.symbol(),
                            t = this._logoData.value();
                        t && e && bs.set(e, t);
                        const i = bs.get(e);
                        i ? this._symbolLogoUrls.setValue((0, ps.removeUsdFromCryptoPairLogos)((0, ps.resolveLogoUrlsFromLogoData)(i, gs.LogoSize.Medium))) : this._symbolLogoUrls.setValue([])
                    }, this._logoModel = e, this._isLogoVisible = (0, Zi.createWVFromGetterAndSubscription)(() => t.showLogo.value(), t.showLogo), this._logoData = this._logoModel.logoData().spawn(), this._logoData.subscribe(this._logoDataUpdated, {
                        callWithLast: !0
                    })
                }
            }

            function Ss(e, t) {
                return new vs(e, t)
            }
            var ws = i(429751),
                ys = i(608996),
                fs = i(662033);
            let Cs = null;

            function Es(e, t) {
                if (null === e || !t) return;
                if ((0, ys.isEconomicSymbol)(e.type)) return;
                const i = function() {
                        if (null !== Cs) return Cs;
                        const e = new Map;
                        for (const t of (0, fs.getExchanges)()) "" !== t.value && "" !== t.desc && e.set(t.value, t.desc);
                        return 0 !== e.size && (Cs = e), e
                    }(),
                    s = e => e ? i.get(e) : void 0,
                    a = (s(e.source2 ? .id) ? ? s(e.exchange) ? ? s(e.listed_exchange) ? ? e.source2 ? .description) ? .trim();
                return a && a !== t ? a : void 0
            }
            const Vs = (0, ds.getLogger)("Chart.LegendWidget");
            class Ls {
                destroy() {
                    this._source.quotesProvider().quotesUpdate().unsubscribeAll(this)
                }
                symbol() {
                    return this._source.symbol()
                }
                logoData() {
                    return this._logoData
                }
                update() {
                    const e = this.symbol();
                    this._prevSymbol !== e && (this._prevSymbol = e, this._onSourceSymbolChange())
                }
                _onQuoteSymbolDataUpdated(e, t) {
                    const i = t.values;
                    this._source.symbolSameAsCurrent(e.values.pro_name) && void 0 !== i.logo && this._logoData.setValue(i.logo)
                }
                async _onSourceSymbolChange() {
                    const e = this.symbol();
                    let t = null;
                    try {
                        this._logoData.setValue(null), t = await this._source.quotesProvider().quotesSnapshot(e)
                    } catch (e) {
                        Vs.logWarn(`Quote snapshot error: ${e}`)
                    } finally {
                        this.symbol() === e && (null === t ? this._logoData.setValue(null, !0) : this._logoData.setValue(t.logo || null))
                    }
                }
                _onSourceSymbolResolved() {
                    0
                }
                constructor(e) {
                    this._logoData = new r.WatchedValue(null), this._prevSymbol = "", this._source = e, this._source.quotesProvider().quotesUpdate().subscribe(this, this._onQuoteSymbolDataUpdated), this.update()
                }
            }
            var Ms = i(86972),
                As = i.n(Ms),
                Ts = i(614543),
                xs = i.n(Ts),
                Ws = i(253010),
                ks = i.n(Ws),
                Is = i(521393),
                Bs = i.n(Is);
            const Ds = P.t(null, void 0, i(394947)),
                Hs = P.t(null, void 0, i(706486)),
                Ps = P.t(null, void 0, i(375165)),
                Rs = P.t(null, void 0, i(225046)),
                Ns = P.t(null, void 0, i(597770)),
                Os = (0, n.isFeaturesetEnabled)("legend_inplace_edit"),
                zs = (0,
                    n.isFeaturesetEnabled)("show_hide_button_in_legend"),
                Fs = (0, n.isFeaturesetEnabled)("hide_resolution_in_legend"),
                qs = !p.isAnyMobile,
                Gs = !(0, $i.isOnMobileAppPage)("any") || (0, n.isFeaturesetEnabled)("show_native_symbol_search_on_tap_in_legend");
            class Qs extends X {
                destroy() {
                    qs && (this._layoutChartSyncLegendRenderer ? .destroy(), this._isChartLinked.destroy(), this._isLayoutChartSyncVisible ? .destroy()), super.destroy(), this._model.model().properties().childs().paneProperties.childs().legendProperties.childs().showSeriesTitle.unsubscribeAll(this), this._source.statusWV().unsubscribe(this._updateLoadingStatus), this._valuesVisibleProperty.destroy(), this._isPriceSourceHidden.destroy(), this._symbolMarkerBinding ? .destroy()
                }
                flagged() {
                    return this._flagged
                }
                linked() {
                    return this._isChartLinked
                }
                async onShowSettings(e, t) {
                    this._source.userEditEnabled() && await this._callbacks.showGeneralChartProperties(ws.TabNames.symbol)
                }
                isOneButtonCanBeStick() {
                    return this._isOneButtonCanBeStick
                }
                _updateTitles() {
                    const e = (0, l.ensureNotNull)(this._source.statusView()).getSplitTitle(),
                        t = this._getChangeSymbolCallback(),
                        i = this._getChangeResolutionCallback(),
                        s = t ? {
                            fn: t,
                            actionAllowedOnTouch: Gs
                        } : void 0,
                        a = [{
                            field: "title",
                            id: k.SeriesTitle,
                            tooltip: t ? Rs : void 0,
                            action: s
                        }, {
                            field: "description",
                            id: k.SeriesDescription,
                            tooltip: t ? Rs : void 0,
                            action: s
                        }, {
                            field: "metric",
                            id: k.SeriesMetric
                        }, {
                            field: "interval",
                            id: k.SeriesInterval,
                            tooltip: i ? Ns : void 0,
                            action: i ? {
                                fn: i,
                                actionAllowedOnTouch: !1
                            } : void 0,
                            hidden: Fs
                        }, {
                            field: "provider",
                            id: k.SeriesProvider
                        }, {
                            field: "listedExchange",
                            id: k.SeriesExchange,
                            tooltip: Es(this._source.symbolInfo(), e.listedExchange)
                        }, {
                            field: "chartStyle",
                            id: k.SeriesStyle
                        }, {
                            field: "priceSource",
                            id: k.SeriesPriceSource,
                            hidden: this._isPriceSourceHidden.value()
                        }];
                    this._titles.setValue(Xi(e, a))
                }
                _updateValues() {
                    const e = this._source.legendView(),
                        t = this._values.value(),
                        i = e.marketTitle(),
                        s = e.marketTitle().length > 0,
                        a = e.items();
                    if (0 === t.length || t.length !== a.length + 1) {
                        const e = {
                                value: new r.WatchedValue(""),
                                color: new r.WatchedValue(""),
                                visible: new r.WatchedValue(s),
                                title: new r.WatchedValue(i),
                                unimportant: new r.WatchedValue(!1)
                            },
                            t = a.map(e => ({
                                value: new r.WatchedValue(e.value()),
                                color: new r.WatchedValue(Q(e.color())),
                                visible: new r.WatchedValue(e.visible()),
                                title: new r.WatchedValue(e.title()),
                                unimportant: new r.WatchedValue(e.unimportant())
                            }));
                        this._values.setValue([e].concat(t))
                    } else {
                        t[0].title.setValue(i), t[0].visible.setValue(s);
                        for (let e = 0; e < a.length; e++) {
                            const i = a[e];
                            t[e + 1].value.setValue(i.value()), t[e + 1].color.setValue(Q(i.color())), t[e + 1].visible.setValue(i.visible()), t[e + 1].title.setValue(i.title())
                        }
                    }
                }
                _updateStates() {
                    super._updateStates(), this._updateSymbolMarker()
                }
                _getDisabledOnIntervalState() {
                    return !1
                }
                _getTitleHiddenValue() {
                    return !this._model.model().properties().childs().paneProperties.childs().legendProperties.childs().showSeriesTitle.value()
                }
                _getValuesHiddenValue() {
                    return !this._hasValues() || !this._valuesVisibleProperty.value().split(":").some(e => "true" === e)
                }
                _getChangeSymbolCallback() {
                    const e = this._callbacks.showSymbolSearchDialog;
                    if (e && Os && !(0,
                            n.isFeaturesetEnabled)("disable_legend_inplace_symbol_change")) return this._changeSymbolCallback || = async t => {
                        const i = this._model.mainSeries(),
                            s = i.symbol(),
                            a = i.properties().childs().shortName.value(),
                            l = "option" === i.symbolInfo() ? .type,
                            o = i.symbolInfo() ? .pro_name;
                        let r = i.isSpread() ? s : a || s || "";
                        if ((0, n.isFeaturesetEnabled)("symbol_search_option_chain_selector") && l && o) {
                            const e = await (0, rs.resolveUnderlyingSymbol)(o);
                            e && (r = {
                                type: "option",
                                value: o,
                                underlying: e
                            })
                        }
                        e({
                            defaultValue: r,
                            enableOptionsChain: (0, n.isFeaturesetEnabled)("symbol_search_option_chain_selector"),
                            onClose: t,
                            searchType: "chart_status_line",
                            trackResultsOptions: {
                                trackResults: !(0, n.isFeaturesetEnabled)("widget"),
                                emptySearchType: ji.EmptySearchType.EmptyResultChart
                            }
                        })
                    }
                }
                _getChangeResolutionCallback() {
                    if (Os && !(0, n.isFeaturesetEnabled)("disable_legend_inplace_resolution_change")) return this._changeResolutionCallback || = e => {
                        this._callbacks.showChangeIntervalDialog(e)
                    }
                }
                _createActions() {
                    if (void 0 !== this._options.loadSymbolMarker) {
                        const e = document.createElement("div");
                        e.classList.add(Ht), this._symbolMarkerIcon = e, this._symbolAction = {
                            icon: e,
                            action: this._symbolActionHandler.bind(this),
                            visible: new r.WatchedValue(!0),
                            className: Wt,
                            title: new r.WatchedValue(this._getMarkerTitle()),
                            dataQaId: x.LegendDataQaIds.LegendFlaggedAction
                        }, this._actions.push(this._symbolAction)
                    }
                    if (qs && this._isLayoutChartSyncVisible && (this._layoutChartSyncLegendRenderer = new ns({
                            linkingGroupIndex: this._model.model().linkingGroupIndex().readonly(),
                            setLinkingGroupIndex: e => this._model.setLinkingGroupIndex(e),
                            isLinkingAvailable: this._isLayoutChartSyncVisible,
                            onClickHandler: () => this.setSourceSelected(),
                            openSolution: this._options.solutionOpener,
                            contextMenu: this._options.contextMenu
                        }), this._actions.push(this._layoutChartSyncLegendRenderer.getAction())), zs) {
                        const e = (0, Ui.convertPropertyToWatchedValue)((0, Qi.combineProperty)(e => !e, this._source.properties().childs().visible.weakReference())),
                            t = {
                                icon: new Map([
                                    [I.Large, xs()],
                                    [I.Small, As()]
                                ]),
                                action: (0, ie.wrapHandlerWithPreventEvent)(this.onToggleDisabled.bind(this)),
                                visible: e,
                                className: kt,
                                title: new r.WatchedValue(this._getEyeTitle()),
                                dataQaId: x.LegendDataQaIds.LegendShowHideAction
                            };
                        this._actions.push(t), this._disabled.subscribe(() => {
                            t.title ? .setValue(this._getEyeTitle())
                        })
                    } {
                        const e = new r.WatchedValue(!1);
                        this._actions.push({
                            icon: new Map([
                                [I.Large, Bs()],
                                [I.Small, ks()]
                            ]),
                            action: t => {
                                e.setValue(!0), this._moreActionHandler(t, () => e.setValue(!1))
                            },
                            visible: new r.WatchedValue(!0),
                            active: e.readonly(),
                            title: new r.WatchedValue(Ds),
                            ariaLabel: this._moreActionAriaLabel.readonly(),
                            dataQaId: x.LegendDataQaIds.LegendMoreAction
                        })
                    }
                }
                _getMarkerTitle() {
                    const e = this._symbolMarkerBinding ? .isMarked() ? ? null;
                    return null === e ? "" : e ? Ps : Hs
                }
                _symbolActionHandler(e) {
                    (0, ie.preventDefault)(e), null !== this._symbolMarkerBinding && (this._updateSymbolMarker(), e instanceof KeyboardEvent && this._symbolMarkerBinding.toggle(e), z("Change flag state"))
                }
                _updateSymbolMarker() {
                    const e = this._options.loadSymbolMarker;
                    if (void 0 === e) return void(this._isOneButtonCanBeStick = !0);
                    const t = (0, l.ensureNotNull)(this._symbolAction),
                        i = (0,
                            l.ensureNotNull)(this._symbolMarkerIcon),
                        s = this._model.model().mainSeries().symbolInfo() ? .pro_name ? ? this._model.model().mainSeries().symbol();
                    this._symbolMarkerBinding ? ? = new hs({
                        loadSymbolMarker: e,
                        container: i,
                        specialImage: _s(),
                        className: Pt,
                        onMarkedChanged: () => this._updateSymbolMarker()
                    }), this._symbolMarkerBinding.sync(s), this._flagged.setValue(this._symbolMarkerBinding.isMarked());
                    (0, l.ensureDefined)(t.title).setValue(this._getMarkerTitle())
                }
                constructor(e, t, i, s, a) {
                    super(e, t, i, s, a), this._symbolMarkerBinding = null, this._symbolMarkerIcon = null, this._flagged = new r.WatchedValue(null), this._symbolAction = null, this._isOneButtonCanBeStick = !1, this._layoutChartSyncLegendRenderer = null, this._isChartLinked = new r.WatchedValue(!1).readonly().spawn(), qs && (this._isLayoutChartSyncVisible = (0, d.combine)((e, t, i) => e && (t || i), this._model.isMultipleLayout().weakReference(), this._model.chartWidgetCollectionLock().symbol.weakReference(), this._model.chartWidgetCollectionLock().interval.weakReference()), this._isChartLinked = (0, d.combine)((e, t) => t && null !== e, this._model.model().linkingGroupIndex().weakReference(), (this._isLayoutChartSyncVisible || new r.WatchedValue(!1)).weakReference())), this._createActions(), this._updateSymbolMarker();
                    const l = this._model.model().properties().childs().paneProperties.childs().legendProperties.childs();
                    this._symbolLogoViewModel.setValue(Ss(new Ls(t), l)), l.showSeriesTitle.subscribe(this, () => {
                        this._isTitleHidden.setValue(this._getTitleHiddenValue())
                    }), this._isPriceSourceHidden = (0, Zi.createWVFromGetterAndSubscription)(() => !l.showPriceSource.value(), l.showPriceSource), this._valuesVisibleProperty = (0, Qi.combineProperty)((e, t, i, s) => `${e}:${t}:${i}:${s}`, l.showSeriesOHLC.weakReference(), l.showBarChange.weakReference(), l.showVolume.weakReference(), l.showLastDayChange.weakReference()), this._valuesVisibleProperty.subscribe(null, () => {
                        this.update(), this._isValuesHidden.setValue(this._getValuesHiddenValue())
                    }), this.update(), this._source.statusWV().subscribe(this._updateLoadingStatus)
                }
            }
            var Zs = i(654399),
                Us = i(22651),
                js = i(333910),
                Ks = i(509818),
                Xs = i(551318),
                $s = i(179642);
            var Ys = i(873732),
                Js = i(270931),
                ea = i(513834),
                ta = i.n(ea),
                ia = i(66377),
                sa = i.n(ia),
                aa = i(662155),
                la = i.n(aa),
                oa = i(427686),
                na = i.n(oa),
                ra = i(480813),
                da = i.n(ra),
                ua = i(466408),
                ha = i.n(ua);
            const ca = (0, ds.getLogger)("Chart.LegendWidget"),
                _a = P.t(null, void 0, i(730586)),
                pa = P.t(null, void 0, i(793402)),
                ga = P.t(null, void 0, i(91126)),
                ma = P.t(null, void 0, i(394947)),
                ba = P.t(null, void 0, i(288244)),
                va = P.t(null, void 0, i(225046)),
                Sa = (0, n.isFeaturesetEnabled)("study_buttons_in_legend"),
                wa = (0, n.isFeaturesetEnabled)("show_hide_button_in_legend"),
                ya = (0, n.isFeaturesetEnabled)("property_pages"),
                fa = (0, n.isFeaturesetEnabled)("format_button_in_legend"),
                Ca = (0, n.isFeaturesetEnabled)("delete_button_in_legend"),
                Ea = (0, n.isFeaturesetEnabled)("legend_inplace_edit"),
                Va = !(0, $i.isOnMobileAppPage)("any") || (0, n.isFeaturesetEnabled)("show_native_symbol_search_on_tap_in_legend");
            class La extends X {
                destroy() {
                    super.destroy(), this._settingsActive ? .destroy();
                    const e = this._model.model().properties().childs().paneProperties.childs().legendProperties.childs();
                    e.showSeriesTitle.unsubscribeAll(this), e.showStudyTitles.unsubscribeAll(this), e.showSeriesOHLC.unsubscribeAll(this), e.showBarChange.unsubscribeAll(this), e.showStudyValues.unsubscribeAll(this), e.showLastDayChange.unsubscribeAll(this), e.showSeriesLegendCloseOnMobile.unsubscribeAll(this), this._isAbleShowSourceCodeInner.destroy(), ri.unsubscribe(Ys.TV_SCRIPT_DELETED, this.update, this)
                }
                error() {
                    return this._error.readonly()
                }
                isAbleShowSourceCode() {
                    return this._isAbleShowSourceCode
                }
                onRemoveSource() {
                    if (this._source.isUserDeletable()) {
                        if ((0, Zs.isStudy)(this._source) && this._source.hasChildren()) {
                            const e = this._source.getAllChildren().map(e => e.name(!0));
                            (0, js.showDeleteStudyTreeConfirm)(e, this._model.removeSource.bind(this._model, this._source, !1))
                        } else this._model.removeSource(this._source, !1);
                        z("Remove sources")
                    }
                }
                async onShowSourceCode() {
                    {
                        const e = this._source.pineSourceCodeModel ? .() ? ? Promise.resolve(null);
                        if (e) try {
                            const t = await e;
                            if (this._destroyed) return;
                            t ? .isAbleShowSourceCode().value() && (t.showPineSourceCode(), z("Open source code for pine scripts"))
                        } catch (e) {
                            ca.logError(`${e}`), (0, Js.showWarning)({
                                title: P.t(null, void 0, i(487200)),
                                text: P.t(null, void 0, i(645263)),
                                buttonText: P.t(null, void 0, i(111898))
                            })
                        }
                    }
                }
                setGlobalVisibility(e) {
                    this._globalVisibility.setValue(e)
                }
                globalVisibility() {
                    return this._globalVisibility.readonly()
                }
                getFullTitle() {
                    return this._titles.value().map(e => G(e) ? e.items.map(e => e.title).join(" ") : e.title).join(" ")
                }
                getSource() {
                    return this._source
                }
                _updateTitles() {
                    const e = (0, l.ensureNotNull)(this._source.statusView()),
                        t = e.getSplitTitle(),
                        i = [],
                        s = this._getChangeSymbolCallback();
                    if (Array.isArray(t)) {
                        const s = (0, Ki.clean)(t[0], !0);
                        "" !== s && i.push({
                            title: s,
                            id: k.DataSourceTitle,
                            tooltip: e.titleTooltip()
                        })
                    } else i.push(... function(e, t) {
                        const {
                            changeSymbolCallback: i,
                            changeSymbolTooltip: s,
                            titleTooltip: a,
                            exchangeTooltip: l,
                            isNativeSymbolSearchOnMobileEnabled: o
                        } = t, n = i ? {
                            fn: i,
                            actionAllowedOnTouch: o
                        } : void 0;
                        return Xi(e, [{
                            field: "title",
                            id: i ? k.DataSourceSymbolTitle : k.DataSourceTitle,
                            tooltip: i ? s : a,
                            action: n
                        }, {
                            field: "description",
                            id: k.DataSourceDescription,
                            tooltip: i ? s : a,
                            action: n
                        }, {
                            field: "metric",
                            id: k.DataSourceMetric
                        }, {
                            field: "listedExchange",
                            id: k.DataSourceExtraTitle,
                            tooltip: l
                        }, {
                            field: "priceSource",
                            id: k.DataSourceExtraTitle
                        }])
                    }(t, {
                        changeSymbolCallback: s,
                        changeSymbolTooltip: va,
                        titleTooltip: e.titleTooltip(),
                        exchangeTooltip: (0, $s.isSymbolSource)(this._source) ? Es(this._source.symbolInfo(), t.listedExchange) : void 0,
                        isNativeSymbolSearchOnMobileEnabled: Va
                    }));
                    const a = [];
                    (e.getInputsTitles() ? ? []).forEach(e => {
                        const t = (0, Ki.clean)(e.value, !0);
                        "" !== t && a.push({
                            title: t,
                            tooltip: e.title,
                            id: k.DataSourceInput
                        })
                    }), 0 !== a.length && i.push({
                        id: k.DataSourceInput,
                        items: a
                    }), this._titles.setValue(i)
                }
                _updateValues() {
                    const e = this._source.legendView();
                    if (null === e) return;
                    if (0 === e.items().length) return;
                    const t = this._values.value();
                    if (0 === t.length) {
                        const t = e.items().map(e => ({
                            value: new r.WatchedValue(e.value()),
                            color: new r.WatchedValue(Q(e.color())),
                            visible: new r.WatchedValue(e.visible()),
                            unimportant: new r.WatchedValue(e.unimportant()),
                            title: new r.WatchedValue(e.title())
                        }));
                        this._values.setValue(t)
                    } else {
                        const i = e.items();
                        for (let e = 0; e < i.length; e++) {
                            const s = t[e],
                                a = i[e];
                            s.value.setValue(a.value()), s.color.setValue(Q(a.color())), s.visible.setValue(a.visible()), s.title.setValue(a.title())
                        }
                    }
                }
                _updateStates() {
                    super._updateStates(), void 0 !== this._error && this._error.setValue(Boolean(this._source.isFailed()))
                }
                _getTitleHiddenValue() {
                    const e = this._model.model().properties().childs().paneProperties.childs().legendProperties.childs();
                    return this._isSymbolLikeStudy() ? !e.showSeriesTitle.value() : !e.showStudyTitles.value()
                }
                _getDisabledOnIntervalState() {
                    return !(!(0, Zs.isStudy)(this._source) && !(0, Zs.isStudyStub)(this._source)) && !this._source.isActualInterval()
                }
                _getValuesHiddenValue() {
                    if (!this._hasValues()) return !0;
                    const e = this._model.model().properties().childs().paneProperties.childs().legendProperties.childs();
                    return this._isSymbolLikeStudy() ? !e.showSeriesOHLC.value() && !e.showBarChange.value() && !e.showLastDayChange.value() : !e.showStudyValues.value()
                }
                _isSymbolLikeStudy() {
                    return (0, Us.isCompareOrOverlayStudy)(this._source)
                }
                _getChangeSymbolCallback() {
                    const e = this._source,
                        t = this._callbacks.showSymbolSearchDialog;
                    if (t && Ea && (0, $s.isSymbolSourceWithQuotesProvider)(e)) return this._changeSymbolCallback || = async i => {
                        const s = e.symbol(),
                            a = e.symbolInfo(),
                            l = (0, ge.safeShortName)(s),
                            o = "spread" === a ? .type,
                            r = "option" === a ? .type,
                            d = a ? .pro_name;
                        let u = o ? s : l || s || "";
                        if ((0, n.isFeaturesetEnabled)("symbol_search_option_chain_selector") && r && d) {
                            const e = await (0, rs.resolveUnderlyingSymbol)(d);
                            e && (u = {
                                type: "option",
                                value: d,
                                underlying: e
                            })
                        }
                        t({
                            setSymbol: t => {
                                this._model.setSymbol(e, t.symbol)
                            },
                            dialogTitle: va,
                            defaultValue: u,
                            enableOptionsChain: (0, n.isFeaturesetEnabled)("symbol_search_option_chain_selector"),
                            showSpreadActions: (0, n.isFeaturesetEnabled)("show_spread_operators") && (0, n.isFeaturesetEnabled)("studies_symbol_search_spread_operators"),
                            onClose: i,
                            searchType: "chart_status_line",
                            trackResultsOptions: {
                                trackResults: !(0, n.isFeaturesetEnabled)("widget"),
                                emptySearchType: ji.EmptySearchType.EmptyResultChart
                            }
                        })
                    }
                }
                async _updateAbleShowSourceCode() {
                    if (Sa && this._options.canShowSourceCode && !this._options.readOnlyMode) {
                        const e = this._source.pineSourceCodeModel ? .() ? ? Promise.resolve(null);
                        if (e) {
                            const t = await e;
                            if (this._destroyed) return;
                            this._isAbleShowSourceCodeInner.destroy(), this._isAbleShowSourceCodeInner = t ? .isAbleShowSourceCode().spawn() ? ? new r.WatchedValue(!1).spawn(), this._isAbleShowSourceCodeInner.subscribe(e => {
                                this._updateVisibilityPineAction(e)
                            }, {
                                callWithLast: !0
                            })
                        }
                    }
                }
                _updateVisibilityPineAction(e) {
                    null !== this._pineActionVisible && (this._pineActionVisible.setValue(e), this._isAbleShowSourceCode.setValue(e))
                }
                _createActions() {
                    if (!this._options.readOnlyMode) {
                        if (this._pineActionVisible = new r.WatchedValue(!1), this._pineAction = {
                                icon: new Map([
                                    [I.Large, na()],
                                    [I.Small, la()]
                                ]),
                                action: (0, ie.wrapHandlerWithPreventEvent)(this.onShowSourceCode.bind(this)),
                                disableAccessibility: !0,
                                visible: this._pineActionVisible.readonly(),
                                title: new r.WatchedValue(pa),
                                dataQaId: x.LegendDataQaIds.LegendPineAction
                            }, wa) {
                            const e = new r.WatchedValue(!this._getDisabledOnIntervalState()),
                                t = {
                                    icon: new Map([
                                        [I.Large, xs()],
                                        [I.Small, As()]
                                    ]),
                                    action: (0, ie.wrapHandlerWithPreventEvent)(this.onToggleDisabled.bind(this)),
                                    visible: e.readonly(),
                                    className: kt,
                                    title: new r.WatchedValue(this._getEyeTitle()),
                                    dataQaId: x.LegendDataQaIds.LegendShowHideAction
                                };
                            this._actions.push(t), this._disabled.subscribe(() => {
                                t.title ? .setValue(this._getEyeTitle())
                            }); {
                                const t = new r.WatchedValue(!1),
                                    i = new r.WatchedValue(this._getDisabledOnIntervalState()),
                                    s = {
                                        icon: new Map([
                                            [I.Large, xs()],
                                            [I.Small, As()]
                                        ]),
                                        action: (0, ie.wrapHandlerWithPreventEvent)(() => {
                                            t.setValue(!0), this.onShowSettings(ws.TabNames.visibility, () => t.setValue(!1))
                                        }),
                                        active: t.readonly(),
                                        visible: i.readonly(),
                                        className: Dt,
                                        title: new r.WatchedValue(ba),
                                        dataQaId: x.LegendDataQaIds.LegendIntervalShowHideAction
                                    };
                                this._actions.push(s), this._disabledOnInterval.subscribe(t => {
                                    i.setValue(t), e.setValue(!t)
                                })
                            }
                        }
                        if (ya && fa && (!(0, Zs.isStudy)(this._source) || new Ks.MetaInfoHelper(this._source.metaInfo()).hasUserEditableOptions(Xs.isCustomStudy))) {
                            const e = new r.WatchedValue(this._getIsEditable()),
                                t = new r.WatchedValue(!1),
                                i = {
                                    icon: new Map([
                                        [I.Large, sa()],
                                        [I.Small, ta()]
                                    ]),
                                    action: (0, ie.wrapHandlerWithPreventEvent)(() => {
                                        t.setValue(!0), this.onShowSettings(void 0, () => t.setValue(!1))
                                    }),
                                    visible: e.readonly(),
                                    active: this._createSettingsActive(t.readonly()),
                                    title: new r.WatchedValue(_a),
                                    dataQaId: x.LegendDataQaIds.LegendSettingsAction
                                };
                            this._actions.push(i), this._isEditable.subscribe(t => {
                                e.setValue(t)
                            })
                        }
                        if (((0, Zs.isStudy)(this._source) || (0, Zs.isStudyStub)(this._source)) && Sa && this._options.canShowSourceCode && this._actions.push(this._pineAction), Ca) {
                            const e = new r.WatchedValue(this._getIsEditable()),
                                t = {
                                    icon: new Map([
                                        [I.Large, ha()],
                                        [I.Small, da()]
                                    ]),
                                    action: (0, ie.wrapHandlerWithPreventEvent)(this.onRemoveSource.bind(this)),
                                    visible: e.readonly(),
                                    title: new r.WatchedValue(ga),
                                    dataQaId: x.LegendDataQaIds.LegendDeleteAction
                                };
                            this._actions.push(t), this._isEditable.subscribe(t => {
                                e.setValue(t)
                            })
                        } {
                            const e = new r.WatchedValue(!1);
                            this._actions.push({
                                icon: new Map([
                                    [I.Large, Bs()],
                                    [I.Small, ks()]
                                ]),
                                action: t => {
                                    e.setValue(!0), this._moreActionHandler(t, () => e.setValue(!1))
                                },
                                visible: this._isEditable.spawn(),
                                active: e.readonly(),
                                title: new r.WatchedValue(ma),
                                ariaLabel: this._moreActionAriaLabel.readonly(),
                                dataQaId: x.LegendDataQaIds.LegendMoreAction
                            })
                        }
                    }
                }
                _createSettingsActive(e) {
                    const {
                        sourceWithOpenPropertiesDialog: t,
                        studyIdShownInSettingsPanel: i
                    } = this._callbacks;
                    return this._settingsActive = (0, d.combine)((e, t, i) => e || t === this._source || i === this._source.id(), e.weakReference(), t.weakReference(), i.weakReference()), this._settingsActive
                }
                _updateSymbolLogoModel() {
                    if (this._symbolLogoViewModel.value() ? .destroy(), (0, $s.isSymbolSourceWithQuotesProvider)(this._source)) {
                        const e = this._model.model().properties().childs().paneProperties.childs().legendProperties.childs(),
                            t = Ss(new Ls(this._source), e);
                        this._symbolLogoViewModel.setValue(t)
                    } else this._symbolLogoViewModel.setValue(null)
                }
                constructor(e, t, i, s, a) {
                    super(e, t, i, s, a),
                        this._error = new r.WatchedValue(!1), this._isAbleShowSourceCode = new r.WatchedValue(!1), this._isAbleShowSourceCodeInner = new r.WatchedValue(!1).spawn(), this._settingsActive = null, this._pineAction = null, this._pineActionVisible = null, this._globalVisibility = new r.WatchedValue(!0), this._updateSymbolLogoModel(), this._createActions();
                    const l = this._model.model().properties().childs().paneProperties.childs().legendProperties.childs(),
                        o = [l.showSeriesTitle, l.showStudyTitles];
                    for (const e of o) e.subscribe(this, () => {
                        this._isTitleHidden.setValue(this._getTitleHiddenValue())
                    });
                    const n = [l.showSeriesOHLC, l.showBarChange, l.showStudyValues, l.showLastDayChange, l.showSeriesLegendCloseOnMobile];
                    for (const e of n) e.subscribe(this, () => {
                        this._isValuesHidden.setValue(this._getValuesHiddenValue())
                    });
                    this.update(), ri.subscribe(Ys.TV_SCRIPT_DELETED, this.update, this), this._updateAbleShowSourceCode()
                }
            }
            var Ma = i(847567),
                Aa = i(970049),
                Ta = i(21840),
                xa = i(336625),
                Wa = i(802774),
                ka = i(464052),
                Ia = i(946942),
                Ba = i.n(Ia);

            function Da(e, t, i) {
                e.setProperty(t, !t.value(), i)
            }
            const Ha = new R.TranslatedString("change symbol description visibility", P.t(null, void 0, i(333285))),
                Pa = new R.TranslatedString("change open market status visibility", P.t(null, void 0, i(176249))),
                Ra = new R.TranslatedString("change chart values visibility", P.t(null, void 0, i(568730))),
                Na = new R.TranslatedString("change last day change visibility", P.t(null, void 0, i(335682))),
                Oa = new R.TranslatedString("change bar change visibility", P.t(null, void 0, i(367860))),
                za = new R.TranslatedString("change indicator titles visibility", P.t(null, void 0, i(320426))),
                Fa = new R.TranslatedString("change indicator inputs visibility", P.t(null, void 0, i(33533))),
                qa = new R.TranslatedString("change indicator values visibility", P.t(null, void 0, i(215027))),
                Ga = new R.TranslatedString("change volume values visibility", P.t(null, void 0, i(52164))),
                Qa = (new R.TranslatedString("change symbol field visibility", P.t(null, void 0, i(668192))), P.t(null, void 0, i(68761))),
                Za = P.t(null, void 0, i(165340)),
                Ua = P.t(null, void 0, i(288580)),
                ja = P.t(null, void 0, i(527020)),
                Ka = P.t(null, void 0, i(89979)),
                Xa = P.t(null, void 0, i(247062)),
                $a = P.t(null, void 0, i(443192)),
                Ya = P.t(null, void 0, i(204488)),
                Ja = P.t(null, void 0, i(973971)),
                el = (P.t(null, void 0, i(288725)), (0, Aa.appendEllipsis)(P.t(null, void 0, i(730586)))),
                tl = (e, t) => e ? e.dataset[t] ? e.dataset[t] : e.parentElement ? tl(e.parentElement, t) : null : null;
            var il = i(153855);

            function sl() {
                return (0, il.isFeatureEnabled)("chart_legend_new_statuses_style") && !(0, $i.isOnMobileAppPage)("any")
            }
            var al = i(450578),
                ll = i(705658),
                ol = i(486726),
                nl = function(e) {
                    return e[e.Legend = 0] = "Legend", e[e.Items = 1] = "Items", e
                }({}),
                rl = i(955782),
                dl = i(80917),
                ul = i(30604),
                hl = i.n(ul),
                cl = i(616319),
                _l = i.n(cl);
            const pl = P.t(null, void 0, i(919121)),
                gl = P.t(null, void 0, i(36296)),
                ml = P.t(null, void 0, i(879661)),
                bl = new Map([
                    [!0, new Map([
                        [gi.StatusIconSize.Small, hl()],
                        [gi.StatusIconSize.Medium, _l()],
                        [gi.StatusIconSize.Large, _l()]
                    ])],
                    [!1, new Map([
                        [gi.StatusIconSize.Small, ""],
                        [gi.StatusIconSize.Medium, ""],
                        [gi.StatusIconSize.Large, ""]
                    ])]
                ]),
                vl = new Map([
                    [!0, bi.default.hasError],
                    [!1, null]
                ]),
                Sl = new Map([
                    [!0, pl],
                    [!1, null]
                ]),
                wl = new Map([
                    [!0, pl],
                    [!1, null]
                ]),
                yl = new Map([
                    [!0, "var(--color-content-primary-danger)"],
                    [!1, null]
                ]),
                fl = new Map([
                    [!0, [gl]],
                    [!1, null]
                ]),
                Cl = new Map([
                    [!0, [ml]],
                    [!1, null]
                ]);

            function El(e) {
                switch (e) {
                    case nl.Legend:
                        return fl;
                    case nl.Items:
                        return Cl;
                    default:
                        throw new Error("Unknown CombinedStatusWidgetType")
                }
            }
            var Vl = i(984236),
                Ll = i.n(Vl),
                Ml = i(92255),
                Al = i.n(Ml);
            const Tl = P.t(null, void 0, i(243541)),
                xl = P.t(null, void 0, i(795330)),
                Wl = P.t(null, void 0, i(36105)),
                kl = new Map([
                    [!0, new Map([
                        [gi.StatusIconSize.Small, Ll()],
                        [gi.StatusIconSize.Medium, Al()],
                        [gi.StatusIconSize.Large, Al()]
                    ])],
                    [!1, new Map([
                        [gi.StatusIconSize.Small, ""],
                        [gi.StatusIconSize.Medium, ""],
                        [gi.StatusIconSize.Large, ""]
                    ])]
                ]),
                Il = new Map([
                    [!0, bi.default.updateAvailable],
                    [!1, null]
                ]),
                Bl = new Map([
                    [!0, Tl],
                    [!1, null]
                ]),
                Dl = new Map([
                    [!0, Tl],
                    [!1, null]
                ]),
                Hl = new Map([
                    [!0, "var(--color-content-primary-accent-other-normal)"],
                    [!1, null]
                ]),
                Pl = new Map([
                    [!0, [xl]],
                    [!1, null]
                ]),
                Rl = new Map([
                    [!0, [Wl]],
                    [!1, null]
                ]);

            function Nl(e) {
                switch (e) {
                    case nl.Legend:
                        return Pl;
                    case nl.Items:
                        return Rl;
                    default:
                        throw new Error("Unknown CombinedStatusWidgetType")
                }
            }
            class Ol extends dl.StatusesWidgetStateBase {
                destroy() {
                    this._hasErrorViewModel ? .destroy(), this._hasUpdateViewModel ? .destroy(), super.destroy()
                }
                addStatusWidget(e) {
                    this._dataSourceStatusWidgets.push(e), this._recreateHasErrorStatus(), this._recreateHasUpdateStatus(), this._createStatusesWidgetStates()
                }
                clear() {
                    this._dataSourceStatusWidgets = [], this._hasErrorStatus ? .destroy(), this._hasErrorStatus = null, this._hasUpdateStatus ? .destroy(), this._hasUpdateStatus = null, this._clearStatusViewModels(), this._hasErrorViewModel ? .destroy(), this._hasErrorViewModel = null, this._hasUpdateViewModel ? .destroy(), this._hasUpdateViewModel = null, this._statusViewModelsInfosWV.setValue([])
                }
                async _createStatusesWidgetStates() {
                    const e = this._hasErrorStatus;
                    null !== e && (null === this._hasErrorViewModel ? (this._hasErrorViewModel = new rl.BooleanStatusViewModel(e, {
                        classNameMap: vl,
                        htmlMap: El(this._type),
                        iconMap: bl,
                        size: this._size,
                        titleColorMap: yl,
                        titleMap: wl,
                        tooltipMap: Sl
                    }), this._addStatusViewModelsInfos({
                        visible: this._hasErrorViewModel.visible().spawn(),
                        model: this._hasErrorViewModel
                    })) : this._hasErrorViewModel.updateStatus(e));
                    const t = this._hasUpdateStatus;
                    null !== t && (null === this._hasUpdateViewModel ? (this._hasUpdateViewModel = new rl.BooleanStatusViewModel(t, {
                        classNameMap: Il,
                        htmlMap: Nl(this._type),
                        iconMap: kl,
                        size: this._size,
                        titleColorMap: Hl,
                        titleMap: Dl,
                        tooltipMap: Bl
                    }), this._addStatusViewModelsInfos({
                        visible: this._hasUpdateViewModel.visible().spawn(),
                        model: this._hasUpdateViewModel
                    })) : this._hasUpdateViewModel.updateStatus(t))
                }
                _recreateHasErrorStatus() {
                    this._hasErrorStatus ? .destroy();
                    const e = (0,
                        d.combine)(e => this._dataSourceStatusWidgets.map(e => e.dataSourceErrorStatusShown.weakReference()), new r.WatchedValue(this._dataSourceStatusWidgets).weakReference());
                    this._hasErrorStatus = (0, d.accumulate)(e => e.some(e => e), e.ownership())
                }
                _recreateHasUpdateStatus() {
                    this._hasUpdateStatus ? .destroy();
                    const e = (0, d.combine)(e => this._dataSourceStatusWidgets.map(e => e.dataUpdatedModeShown.weakReference()), new r.WatchedValue(this._dataSourceStatusWidgets).weakReference());
                    this._hasUpdateStatus = (0, d.accumulate)(e => e.some(e => e), e.ownership())
                }
                constructor(e, t) {
                    super(t), this._dataSourceStatusWidgets = [], this._hasErrorStatus = null, this._hasUpdateStatus = null, this._hasErrorViewModel = null, this._hasUpdateViewModel = null, this._updateVisibility = () => {
                        const e = 0 === this.visibleModels().value().length;
                        this._visibility.setValue(!e)
                    }, this._type = e
                }
            }
            var zl = i(441035),
                Fl = i(784046),
                ql = i(105644);
            const Gl = {
                    readOnlyMode: !1,
                    contextMenu: {
                        settings: !0,
                        mainSeries: !0,
                        studies: !0,
                        showOpenMarketStatus: !1
                    },
                    showToggleButton: !0,
                    canShowSourceCode: !1,
                    statusesWidgets: {
                        visibleStatusesDelayMs: 0,
                        sourceStatusesEnabled: !1,
                        sourceStatuses: {
                            errorSolution: !0
                        },
                        marketStatusEnabled: !1,
                        marketStatus: {
                            preMarketSolution: !0,
                            postMarketSolution: !0
                        },
                        dataUpdateModeEnabled: !1,
                        dataUpdateMode: {
                            subscriptionFullInfo: !0
                        },
                        dataProblemEnabled: !1
                    }
                },
                Ql = (0, n.isFeaturesetEnabled)("hide_legend_by_default"),
                Zl = (0, n.isFeaturesetEnabled)("fundamental_widget"),
                Ul = (0, n.isFeaturesetEnabled)("legend_context_menu"),
                jl = parseInt(ql.default.css_value_chart_gui_wrapper_column_gap);
            class Kl {
                destroy() {
                    this._hasLoadingDataSources.destroy(), this._backgroundThemeName.release(), this._hideNotMainSources.release(), this._hideAllExceptFirstLine.release(), this._hideWholeLegend.release(), this._sourcesIds = [], null !== this._mainSeriesViewModel && this._destroyMainDataSource();
                    for (const [, e] of this._statusProviders) e.destroy();
                    for (const e of this._dataSourceViewModels) e.destroy();
                    this._dataSourceViewModels = [], this._collapsedStatusesWidgetState.destroy(), this._toggledStatusesWidgetState.destroy();
                    for (const e of this._dataSourceStatusesWidgetStates) e.destroy();
                    this._dataSourceStatusesWidgetStates = [], this._clearSubscriptions();
                    for (const e of Array.from(this._customLegendWidgetsMap.keys())) this._destroyCustomWidgetFromLayerBlock(e);
                    this._customLegendWidgetsMap.clear(), this._renderer.destroy(), delete this._renderer, this._showLegendCalculatedProperty().unsubscribeAll(this), this._showLegendOriginalProperty().unsubscribeAll(this);
                    const e = this._model.model().properties().childs();
                    e.scalesProperties.childs().textColor.unsubscribeAll(this), e.paneProperties.childs().legendProperties.childs().showBackground.unsubscribeAll(this), e.paneProperties.childs().legendProperties.childs().backgroundTransparency.unsubscribeAll(this), this._dataSourcesLoadingStatuses.setValue([])
                }
                addCustomWidgetToLegend(e, t) {
                    const i = this._customLegendWidgetsFactoriesMap.get(t.block) || new Map,
                        s = i.get(t.position) || [];
                    s.push(e), i.set(t.position, s), this._customLegendWidgetsFactoriesMap.set(t.block, i), this.updateLayout(), this._updateCustomWidgetModeBySize(this.edgeOffset().left)
                }
                onShowLegendWidgetContextMenu(e, t) {
                    if (this._options.readOnlyMode || !Ul) return Promise.resolve();
                    z("Show legend context menu");
                    const i = new Map;
                    for (const e of Array.from(this._customLegendWidgetsMap.keys())) {
                        const t = (0, l.ensureDefined)(this._customLegendWidgetsMap.get(e)),
                            s = new Map;
                        for (const e of Array.from(t.keys())) {
                            const i = (0, l.ensureDefined)(t.get(e)),
                                a = s.get(e) || [];
                            for (const e of i) a.push(...e.contextMenuActions());
                            s.set(e, a)
                        }
                        i.set(e, s)
                    }
                    return function(e, t, i, s, a, l) {
                        const o = [],
                            n = s.get(M.Main);
                        if (void 0 !== n) {
                            const e = n.get(A.Foreground);
                            void 0 !== e && e.length > 0 && (o.push(...e), o.push(new as.Separator))
                        }
                        const r = e.model().properties().childs().paneProperties.childs().legendProperties.childs();
                        o.push(new as.Action({
                            actionId: ss.ChartActionId.ChartLegendToggleSymbolVisibility,
                            options: {
                                checkable: !0,
                                checked: r.showSeriesTitle.value(),
                                label: Qa,
                                statName: "Show/Hide Symbol",
                                onExecute: () => Da(e, r.showSeriesTitle, Ha)
                            }
                        })), t.showOpenMarketStatus && e.mainSeries().marketStatusModel().status().value() === Ta.ComputedMarketStatus.Open && !(0, ys.isEconomicSymbol)(e.mainSeries().symbolInfo() ? .type) && o.push(new as.Action({
                            actionId: ss.ChartActionId.ChartLegendToggleOpenMarketStatusVisibility,
                            options: {
                                checkable: !0,
                                checked: Ma.showMarketOpenStatusProperty.value(),
                                label: Za,
                                statName: "Show/Hide Open market status",
                                onExecute: () => Da(e, Ma.showMarketOpenStatusProperty, Pa)
                            }
                        })), o.push(new as.Action({
                            actionId: ss.ChartActionId.ChartLegendToggleOhlcValuesVisibility,
                            options: {
                                checkable: !0,
                                checked: r.showSeriesOHLC.value(),
                                label: Ua,
                                statName: "Show/Hide chart values",
                                onExecute: () => Da(e, r.showSeriesOHLC, Ra)
                            }
                        }));
                        const d = e.mainSeries().style(),
                            u = d !== Wa.ChartStyle.HiLo && d !== Wa.ChartStyle.SVP;
                        if (u && !xa.alwaysShowLastPriceAndLastDayChange && o.push(new as.Action({
                                actionId: ss.ChartActionId.ChartLegendToggleBarChangeValuesVisibility,
                                options: {
                                    checkable: !0,
                                    checked: r.showBarChange.value(),
                                    label: Ka,
                                    statName: "Show/Hide Bar Change Values",
                                    onExecute: () => Da(e, r.showBarChange, Oa)
                                }
                            })), o.push(new as.Action({
                                actionId: ss.ChartActionId.ChartLegendToggleVolumeVisibility,
                                options: {
                                    checkable: !0,
                                    checked: r.showVolume.value(),
                                    label: Xa,
                                    statName: "Show/Hide Volume",
                                    onExecute: () => Da(e, r.showVolume, Ga)
                                }
                            })), u && (xa.lastDayChangeAvailable || xa.alwaysShowLastPriceAndLastDayChange)) {
                            const t = xa.alwaysShowLastPriceAndLastDayChange ? r.showBarChange : r.showLastDayChange;
                            o.push(new as.Action({
                                actionId: ss.ChartActionId.ChartLegendToggleLastDayChangeValuesVisibility,
                                options: {
                                    checkable: !0,
                                    checked: t.value(),
                                    label: ja,
                                    statName: "Show/Hide Last day change values",
                                    onExecute: () => Da(e, t, Na)
                                }
                            }))
                        }
                        if (o.push(new as.Separator), void 0 !== n) {
                            const e = n.get(A.Background);
                            void 0 !== e && e.length > 0 && (o.push(...e), o.push(new as.Separator))
                        }
                        const h = s.get(M.Sources);
                        if (void 0 !== h) {
                            const e = h.get(A.Foreground);
                            void 0 !== e && e.length > 0 && (o.push(...e), o.push(new as.Separator))
                        }
                        if (e.model().priceDataSources().some(e => !(0, $s.isSymbolSource)(e) && e.showInObjectTree()) && (o.push(new as.Action({
                                actionId: ss.ChartActionId.ChartLegendToggleIndicatorTitlesVisibility,
                                options: {
                                    checkable: !0,
                                    checked: r.showStudyTitles.value(),
                                    label: $a,
                                    statName: "Show/Hide Indicator Titles",
                                    onExecute: () => Da(e, r.showStudyTitles, za)
                                }
                            })), o.push(new as.Action({
                                actionId: ss.ChartActionId.ChartLegendToggleIndicatorArgumentsVisibility,
                                options: {
                                    checkable: !0,
                                    checked: r.showStudyArguments.value(),
                                    label: Ya,
                                    statName: "Show/Hide Indicator Arguments",
                                    onExecute: () => Da(e, r.showStudyArguments, Fa)
                                }
                            })), o.push(new as.Action({
                                actionId: ss.ChartActionId.ChartLegendToggleIndicatorValuesVisibility,
                                options: {
                                    checkable: !0,
                                    checked: r.showStudyValues.value(),
                                    label: Ja,
                                    statName: "Show/Hide Indicator Values",
                                    onExecute: () => Da(e, r.showStudyValues, qa)
                                }
                            }))), void 0 !== h) {
                            const e = h.get(A.Background);
                            void 0 !== e && e.length > 0 && (o.push(...e), o.push(new as.Separator))
                        }
                        t.settings && (o[o.length - 1] instanceof as.Separator || o.push(new as.Separator), o.push(new as.Action({
                            actionId: ss.ChartActionId.ChartDialogsShowGeneralSettingsLegendTab,
                            options: {
                                label: el,
                                icon: Ba(),
                                iconId: ka.CommonIconId.Settings,
                                statName: "Settings...",
                                onExecute: () => i.showGeneralChartProperties(ws.TabNames.legend)
                            }
                        })));
                        const c = tl(a.target, "entityId"),
                            _ = {
                                menuName: N.LEGEND_PROPERTIES_CONTEXT_MENU_ORIGIN,
                                detail: {
                                    type: c ? "study" : "series",
                                    id: c ? ? "_seriesId"
                                }
                            };
                        return i.showContextMenu(o, a, {
                            statName: "LegendContextMenu"
                        }, _, l)
                    }(this._model, this._options.contextMenu, {
                        showContextMenu: this._contextMenuServices.showMenu,
                        showGeneralChartProperties: this._callbacks.showGeneralChartProperties
                    }, i, e, t)
                }
                onCollapseDataSources() {
                    const e = this._showLegendOriginalProperty();
                    e.setValue(!e.value())
                }
                updateLayout() {
                    if (!this._paneWidget.hasState()) return;
                    const e = this._paneWidget.state().sourcesByGroup().legendViewSources().filter(e => null !== e.statusView() && e.isDisplayedInLegend()).reverse(),
                        t = this._sourcesIds,
                        i = this._model.mainSeries(),
                        s = e.indexOf(i);
                    let a;
                    if (-1 !== s) {
                        if (e.splice(s, 1), !Zl && null === this._mainSeriesViewModel) {
                            const e = new Qs(this._model, i, this._mainSeriesViewModelsOptions, this._callbacks, this._options.contextMenu);
                            this._mainSeriesViewModel = e;
                            const t = new al.MainDataSourceStatusesWidgetState(this._statusSourceAdapter(i), this._model, { ...this._options.statusesWidgets,
                                hasLabelledPill: this._hasLabelledStatusesPill
                            });
                            this._mainSeriesStatusesWidgetState = t, a = {
                                model: e,
                                statusesWidgetState: t
                            }
                        }
                    } else null !== this._mainSeriesViewModel && (a = null, this._destroyMainDataSource(), this._destroyCustomWidgetFromLayerBlock(M.Main));
                    const o = e.map(e => e.instanceId());
                    this._sourcesIds = o;
                    const n = [],
                        r = new Map,
                        d = [],
                        u = [],
                        h = this._dataSourceViewModels,
                        c = this._dataSourceStatusesWidgetStates;
                    let _ = t.length - 1;
                    for (; _ >= 0;) {
                        const e = t[_],
                            i = o.indexOf(e);
                        if (-1 === i) {
                            n.push(_), h[_].destroy(), c[_].destroy();
                            const t = this._statusProviders.get(e);
                            t && (t.destroy(), this._statusProviders.delete(e))
                        } else _ !== i && (r.set(e, {
                            model: h[_],
                            statusesWidgetState: c[_]
                        }), d.push({
                            oldIndex: _,
                            newIndex: i
                        }));
                        _--
                    }
                    const p = [],
                        g = [];
                    for (let i = 0; i < o.length; i++) {
                        const s = o[i];
                        let a, n;
                        if (r.has(s)) {
                            const e = (0, l.ensureDefined)(r.get(s));
                            a = e.model, n = e.statusesWidgetState
                        } else if (t[i] === s) a = h[i], n = c[i];
                        else {
                            const t = e[i];
                            a = new La(this._model, t, this._dataSourceViewModelsOptions, this._callbacks, this._options.contextMenu),
                                n = new ll.DataSourceStatusesWidgetState(this._statusSourceAdapter(t), this._model, this._options.statusesWidgets), u.push({
                                    model: a,
                                    statusesWidgetState: n,
                                    index: i
                                })
                        }
                        p.push(a), g.push(n)
                    }
                    this._dataSourceViewModels = p, this._dataSourceStatusesWidgetStates = g, 0 === this._dataSourceViewModels.length && this._destroyCustomWidgetFromLayerBlock(M.Sources), this._dataSourceViewModels.length && this._recalculateLoadingDataSources(), this._recreateSubscriptions(), this._isPaneMain.setValue(this._getIsPaneMainValue()), this.update();
                    const m = n.length || u.length || d.length;
                    if ((void 0 !== a || m) && this._layoutChanged.fire({
                            newMainSource: a,
                            removedDataSources: n,
                            addedDataSources: u,
                            movedDataSources: d
                        }), -1 !== s && this._addCustomWidgetForLayerBlock(M.Main), this._dataSourceViewModels.length > 0 && this._addCustomWidgetForLayerBlock(M.Sources), this._updateWidgetModeBySize(), m) {
                        this._updateCollapsedSourcesMode(), this._toggledStatusesWidgetState.clear();
                        for (const e of this._dataSourceStatusesWidgetStates) this._toggledStatusesWidgetState.addStatusWidget(e)
                    }
                }
                update() {
                    null !== this._mainSeriesViewModel && this._mainSeriesViewModel.update();
                    for (const e of this._dataSourceViewModels) e.update()
                }
                updateThemedColors(e) {
                    null === e && (e = (0, Fl.getStdThemedValue)("chartProperties.paneProperties.background", this._backgroundThemeName.value())), this._themedColor.setValue(e || "")
                }
                firstTitle() {
                    return this._renderer.firstTitle()
                }
                getElement() {
                    return this._renderer.getElement()
                }
                addMargin(e) {
                    if (this._margin === e) return;
                    this._margin = e;
                    this._renderer.getElement().style.maxWidth = 0 === this._margin ? "" : `calc(100% - ${this._margin+jl}px)`, this._updateWidgetModeBySize()
                }
                updateWidgetModeBySize(e) {
                    this._size = e, this._updateWidgetModeBySize()
                }
                edgeOffset() {
                    if (null === this._renderer.getElement().closest(".chart-legend-edge-offset")) return {
                        left: 0,
                        top: 0
                    };
                    const e = getComputedStyle(this._renderer.getElement());
                    return {
                        left: parseFloat(e.paddingInlineStart) || 0,
                        top: parseFloat(e.paddingBlockStart) || 0
                    }
                }
                _statusSourceAdapter(e) {
                    const t = e.instanceId();
                    let i = this._statusProviders.get(t);
                    return void 0 === i && (i = e !== this._model.mainSeries() ? new ol.ChartModelStatusSourceAdapter(e, this._model.model()) : new ol.ChartModelMainSeriesStatusSourceAdapter(this._model.mainSeries(), this._model.model()), this._statusProviders.set(t, i)), i
                }
                _updateWidgetModeBySize() {
                    const e = this.edgeOffset();
                    this._updateWidgetModeByWidth(e.left), this._updateWidgetModeByHeight(e.top), this._updateCustomWidgetModeBySize(e.left)
                }
                _updateWidgetModeByWidth(e) {
                    if (null === this._size) return;
                    const t = this._availableWidth(e);
                    this._renderer.updateMode(t), this._paneWidget.hasState() && this._paneWidget.state().containsMainSeries() && this._model.mainSeries().setTextSourceIsAlwaysTickerRestrictionEnabled(t <= 132)
                }
                _updateWidgetModeByHeight(e) {
                    null !== this._size && (this._availableHeight = .8 * this._size.height - e, this._updateCollapsedSourcesModeThrottle())
                }
                _updateCustomWidgetModeBySize(e) {
                    if (null === this._size) return;
                    const t = (0, s.size)({
                        width: this._availableWidth(e),
                        height: this._size.height
                    });
                    for (const e of Array.from(this._customLegendWidgetsMap.values()))
                        for (const i of Array.from(e.values()))
                            for (const e of i) e.updateWidgetModeBySize(t)
                }
                _destroyMainDataSource() {
                    (0, l.ensureNotNull)(this._mainSeriesStatusesWidgetState).destroy(), this._mainSeriesStatusesWidgetState = null;
                    (0, l.ensureNotNull)(this._mainSeriesViewModel).destroy(), this._mainSeriesViewModel = null
                }
                _updateCollapsedSourcesMode() {
                    const e = this._dataSourceViewModels.length,
                        t = this._hideAllExceptFirstLine.value(),
                        i = null !== this._mainSeriesViewModel;
                    if (this._collapsedStatusesWidgetState.clear(), null !== this._size && this._size.height > 0 && e > 2) {
                        const s = Number(this._renderer.getMainSourceHeight()),
                            a = this._renderer.getDataSourceHeight(),
                            l = this._getCustomWidgetsHeight();
                        if (null !== a) {
                            const o = Math.floor((this._availableHeight - s - l) / a),
                                n = Math.max(o, 2) - 1;
                            if (e > n + 1) {
                                let s = "";
                                for (let a = 0; a < e; a++) {
                                    const e = a < n;
                                    this._dataSourceViewModels[a].setGlobalVisibility(e && (!t || 0 === a && !i)), e || (s += `${0===s.length?"":", "}${this._dataSourceViewModels[a].getFullTitle()}`, this._collapsedStatusesWidgetState.addStatusWidget(this._dataSourceStatusesWidgetStates[a]))
                                }
                                return this._collapsedDataSourcesTitle.setValue(s), void this._collapsedDataSourcesCount.setValue(e - n)
                            }
                        }
                    }
                    for (let e = 0; e < this._dataSourceViewModels.length; ++e) this._dataSourceViewModels[e].setGlobalVisibility(!t || 0 === e && !i);
                    this._collapsedDataSourcesCount.setValue(0), this._collapsedDataSourcesTitle.setValue("")
                }
                _getCustomWidgetsHeight() {
                    let e = 0;
                    for (const t of Array.from(this._customLegendWidgetsMap.values()))
                        for (const i of Array.from(t.values()))
                            for (const t of i) e += t.height().value();
                    return e
                }
                _getCustomTextColorValue() {
                    const e = this._model.model().properties().childs().scalesProperties.childs().textColor.value();
                    for (const t of (0, Fl.getStdThemeNames)())
                        if ((0, Fl.isStdThemedDefaultValue)("chartProperties.scalesProperties.textColor", e, t)) return null;
                    return e
                }
                _clearSubscriptions() {
                    null !== this._mainSeriesRowHidden && (this._mainSeriesRowHidden.destroy(), this._mainSeriesRowHidden = null);
                    for (const e of this._dataSourceRowsHidden) e.destroy();
                    this._dataSourceRowsHidden = [];
                    for (const e of this._customWidgetsVisibilities) e.destroy();
                    this._customWidgetsVisibilities = [];
                    for (const e of this._customWidgetsHeights) e.destroy();
                    this._customWidgetsHeights = []
                }
                _recreateSubscriptions() {
                    this._clearSubscriptions(), null !== this._mainSeriesViewModel && (this._mainSeriesRowHidden = this._mainSeriesViewModel.isRowHidden().spawn(), this._mainSeriesRowHidden.subscribe(this._updateLegendVisibilities.bind(this)));
                    for (const e of this._dataSourceViewModels) {
                        const t = e.isRowHidden().spawn();
                        this._dataSourceRowsHidden.push(t), t.subscribe(this._updateVisibleDataSourceCount.bind(this)), t.subscribe(this._updateLegendVisibilities.bind(this))
                    }
                    for (const e of Array.from(this._customLegendWidgetsMap.values()))
                        for (const t of Array.from(e.values()))
                            for (const e of t) {
                                const t = e.visibility().spawn();
                                this._customWidgetsVisibilities.push(t), t.subscribe(this._updateLegendVisibilities.bind(this));
                                const i = e.height().spawn();
                                this._customWidgetsHeights.push(i),
                                    i.subscribe(this._updateCollapsedSourcesMode.bind(this))
                            }
                    this._updateVisibleDataSourceCount(), this._updateLegendVisibilities()
                }
                _recalculateLoadingDataSources() {
                    this._dataSourcesLoadingStatuses.setValue(this._dataSourceViewModels.map(e => e.loading().weakReference()))
                }
                _updateLegendVisibilities() {
                    if (this._hideWholeLegend.value()) return void this._allLegendHidden.setValue(!0);
                    const e = 0 !== this._dataSourceRowsHidden.length && this._dataSourceRowsHidden.every(e => e.value()),
                        t = this._hideNotMainSources.value() || e;
                    this._studiesLegendHidden.setValue(t);
                    const i = null === this._mainSeriesRowHidden || this._mainSeriesRowHidden.value(),
                        s = this._customWidgetsVisibilities.some(e => e.value());
                    this._allLegendHidden.setValue(e && i && !s)
                }
                _updateVisibleDataSourceCount() {
                    const e = this._dataSourceRowsHidden.filter(e => !e.value()).length;
                    this._visibleDataSourceCount.setValue(e)
                }
                _setLegendVisibilityToggled() {
                    zl.setValue("legend.isVisibilityToggled", !0);
                    this._showLegendOriginalProperty().unsubscribe(this, (0, l.ensureNotNull)(this._onLegendVisibilityToggled))
                }
                _getIsPaneMainValue() {
                    return this._paneWidget.containsMainSeries()
                }
                _showLegendCalculatedProperty() {
                    return this._model.model().showLegend()
                }
                _showLegendOriginalProperty() {
                    return this._model.model().properties().childs().paneProperties.childs().legendProperties.childs().showLegend
                }
                _addCustomWidgetForLayerBlock(e) {
                    const t = this._customLegendWidgetsFactoriesMap.get(e);
                    if (void 0 === t) return;
                    const i = this._customLegendWidgetsMap.get(e) || new Map;
                    let s = !1;
                    for (const a of Array.from(t.keys())) {
                        const l = i.get(a) || [],
                            o = t.get(a) || [];
                        for (let t = l.length; t < o.length; t++) {
                            const i = o[t](this._model.model(), this._backgroundThemeName.spawnOwnership(), this._hideAllExceptFirstLine.weakReference());
                            l.push(i), this._renderer.addCustomWidget(i, {
                                block: e,
                                position: a
                            }), s = !0
                        }
                        s && i.set(a, l)
                    }
                    s && this._customLegendWidgetsMap.set(e, i)
                }
                _destroyCustomWidgetFromLayerBlock(e) {
                    const t = this._customLegendWidgetsMap.get(e);
                    if (void 0 !== t) {
                        for (const e of Array.from(t.values()))
                            for (const t of e) t.destroy();
                        t.clear(), this._customLegendWidgetsMap.delete(e)
                    }
                }
                _availableWidth(e) {
                    return null === this._size ? 0 : Math.max(0, this._size.width - this._margin - jl - e)
                }
                constructor(e, t, i, s, l, n, h, c, _) {
                    this._mainSeriesViewModel = null, this._dataSourceViewModels = [], this._sourcesIds = [], this._visibleDataSourceCount = new r.WatchedValue(0), this._themedColor = new r.WatchedValue(""), this._mainSeriesRowHidden = null, this._dataSourceRowsHidden = [], this._customWidgetsVisibilities = [], this._allLegendHidden = new r.WatchedValue(!1), this._studiesLegendHidden = new r.WatchedValue(!1), this._showCollapserWithOneIndicator = new r.WatchedValue(!1), this._dataSourcesLoadingStatuses = new r.WatchedValue([]), this._customWidgetsHeights = [], this._onLegendVisibilityToggled = null, this._availableHeight = 0, this._collapsedDataSourcesCount = new r.WatchedValue(0), this._collapsedDataSourcesTitle = new r.WatchedValue(""), this._mainSeriesStatusesWidgetState = null, this._dataSourceStatusesWidgetStates = [], this._statusProviders = new Map, this._size = null, this._customLegendWidgetsFactoriesMap = new Map, this._customLegendWidgetsMap = new Map,
                        this._margin = 0, this._layoutChanged = new u.Delegate, this._hasLabelledStatusesPill = sl(), this._model = e, this._paneWidget = t, this._options = (0, o.merge)((0, o.clone)(Gl), c), this._contextMenuServices = h, this._callbacks = _, this._mainSeriesViewModelsOptions = {
                            readOnlyMode: this._options.readOnlyMode,
                            loadSymbolMarker: this._options.loadSymbolMarker,
                            solutionOpener: this._options.statusesWidgets.solutionOpener,
                            contextMenu: h
                        }, this._dataSourceViewModelsOptions = { ...this._mainSeriesViewModelsOptions,
                            canShowSourceCode: this._options.canShowSourceCode
                        }, this._backgroundThemeName = i;
                    const p = this._showLegendCalculatedProperty();
                    if (this._isDataSourcesCollapsed = new r.WatchedValue(p.value()), p.subscribe(this, () => {
                            this._isDataSourcesCollapsed.setValue(p.value())
                        }), Ql && !zl.getBool("legend.isVisibilityToggled")) {
                        const e = this._showLegendOriginalProperty();
                        this._onLegendVisibilityToggled = this._setLegendVisibilityToggled.bind(this), e.setValue(!1), e.subscribe(this, this._onLegendVisibilityToggled)
                    }
                    const g = new r.WatchedValue(this._getCustomTextColorValue()),
                        m = this._model.model().properties().childs();
                    m.scalesProperties.childs().textColor.subscribe(this, () => {
                        g.setValue(this._getCustomTextColorValue())
                    });
                    const b = m.paneProperties.childs().legendProperties.childs().showBackground,
                        v = new r.WatchedValue(b.value());
                    b.subscribe(this, () => {
                        v.setValue(b.value())
                    });
                    const S = m.paneProperties.childs().legendProperties.childs().backgroundTransparency,
                        w = new r.WatchedValue(S.value());
                    S.subscribe(this, () => {
                        w.setValue(S.value())
                    }), this._hideNotMainSources = s, this._hideNotMainSources.subscribe(this._updateLegendVisibilities.bind(this)), this._hideAllExceptFirstLine = l, this._hideAllExceptFirstLine.subscribe(this._updateCollapsedSourcesMode.bind(this)), this._hideWholeLegend = n, this._hideWholeLegend.subscribe(this._updateLegendVisibilities.bind(this)), this._isPaneMain = new r.WatchedValue(this._getIsPaneMainValue()), this._updateCollapsedSourcesModeThrottle = (0, a.default)(this._updateCollapsedSourcesMode.bind(this), 100), this._isPaneMain.subscribe(e => this._showCollapserWithOneIndicator.setValue(e), {
                        callWithLast: !0
                    }), this._collapsedStatusesWidgetState = new Ol(nl.Items, this._options.statusesWidgets), this._toggledStatusesWidgetState = new Ol(nl.Legend, this._options.statusesWidgets), this._hasLoadingDataSources = (0, d.accumulate)((e, t) => {
                        const i = e.some(Boolean);
                        return [i, !!i && e.includes(!0, -t)]
                    }, this._dataSourcesLoadingStatuses.weakReference(), this._collapsedDataSourcesCount.weakReference()), this._renderer = new Gi({
                        isMultipleLayout: this._model.isMultipleLayout(),
                        withActions: !this._options.readOnlyMode,
                        showToggleButton: this._options.showToggleButton,
                        isStudiesLegendHidden: this._studiesLegendHidden.readonly(),
                        isAllLegendHidden: this._allLegendHidden.readonly(),
                        customTextColor: g.readonly(),
                        themedColor: this._themedColor.readonly(),
                        showBackground: v.readonly(),
                        backgroundTransparency: w.readonly(),
                        collapsedDataSourcesCount: this._collapsedDataSourcesCount.readonly(),
                        collapsedDataSourcesTitle: this._collapsedDataSourcesTitle.readonly(),
                        combinedStatusesWidgetState: this._collapsedStatusesWidgetState,
                        showLegendWidgetContextMenu: this.onShowLegendWidgetContextMenu.bind(this),
                        hideAllExceptFirstLine: this._hideAllExceptFirstLine,
                        onLegendRowFocused: this._callbacks.onLegendRowFocused,
                        onLayoutChanged: this._layoutChanged,
                        hasLoadingDataSources: this._hasLoadingDataSources
                    }, {
                        showCollapserWithOneIndicator: this._showCollapserWithOneIndicator.readonly(),
                        visibleDataSourceCount: this._visibleDataSourceCount.readonly(),
                        isDataSourcesCollapsed: this._isDataSourcesCollapsed.readonly(),
                        hasLoadingDataSources: this._hasLoadingDataSources,
                        isMainPane: this._isPaneMain.readonly(),
                        onCollapseDataSources: this.onCollapseDataSources.bind(this),
                        onShowObjectsTreeDialog: this._callbacks.showObjectsTreeDialog,
                        isPaneCollapsed: this._paneWidget.visuallyCollapsed(),
                        combinedStatusesWidgetState: this._toggledStatusesWidgetState
                    })
                }
            }
        },
        101832(e, t, i) {
            "use strict";
            i.d(t, {
                PaneControlsWidget: () => Ve
            });
            var s = i(117746),
                a = i(93738),
                l = i(375349),
                o = i(461165),
                n = i(122626),
                r = i(568778),
                d = i(654399),
                u = i(826408),
                h = i(141182),
                c = i(386849),
                _ = i(922038),
                p = i(756067),
                g = i(412484);
            const m = "4",
                b = "22",
                v = "22",
                S = "paneControls-OVpWQVwa",
                w = "paneControls_hidden-OVpWQVwa",
                y = "paneControls_forceHidden-OVpWQVwa",
                f = "paneControls_remove-OVpWQVwa",
                C = "buttons-OVpWQVwa",
                E = "button-OVpWQVwa",
                V = "button_activated-OVpWQVwa",
                L = "touchMode-OVpWQVwa",
                M = "maximize-OVpWQVwa",
                A = "collapse-OVpWQVwa",
                T = "minimize-OVpWQVwa",
                x = "restore-OVpWQVwa",
                W = "up-OVpWQVwa",
                k = "buttonIcon-OVpWQVwa",
                I = "down-OVpWQVwa";
            var B = i(543019);
            class D {
                destroy() {
                    this._visibilityType.destroy(), this._themedColor.destroy(), this._separatorSelected.destroy();
                    for (const e of Object.keys(this._actionsSpawns)) {
                        const t = e;
                        this._actionsSpawns[t].visible.destroy();
                        const i = this._actionsSpawns[t].title;
                        null !== i && i.destroy()
                    }
                    null !== this._onMouseEnterLeaveEventHandler && (this._wrapEl.removeEventListener("mouseenter", this._onMouseEnterLeaveEventHandler), this._wrapEl.removeEventListener("mouseleave", this._onMouseEnterLeaveEventHandler), this._onMouseEnterLeaveEventHandler = null), this._parentEl.remove(), this._parentEl.innerHTML = "", delete this._parentEl
                }
                getElement() {
                    return this._parentEl
                }
                bottomWithMargin() {
                    const e = this._parentEl.classList.contains(L) ? Number(v) : Number(b);
                    return 2 * Number(m) + e
                }
                updateWidgetModeByWidth(e) {
                    const t = !this._doNotSwitchToContextMenuMode.value() && e < 356,
                        i = !this._doNotSwitchToContextMenuMode.value() && e < 666.65,
                        s = (0, u.ensureNotNull)(this._listActionsWrapperEl),
                        a = (0, u.ensureNotNull)(this._listActionsElements.more);
                    (0, u.ensureNotNull)(this._parentEl).classList.toggle(f, t), s.classList.toggle(B.default.blockHidden, i), a.classList.toggle(B.default.blockHidden, !i || !this._actions.more.visible.value())
                }
                _render() {
                    this._renderActions(), this._parentEl.classList.add(S), this._wrapEl.append(this._parentEl)
                }
                _renderActions() {
                    null === this._listActionsWrapperEl && (this._listActionsWrapperEl = document.createElement("div"), this._listActionsWrapperEl.classList.add(C), this._parentEl.append(this._listActionsWrapperEl));
                    const e = {
                        tag: "div",
                        buttonClassName: E,
                        wrapIconClassName: k,
                        hiddenClassName: B.default.blockHidden
                    };
                    this._listActionsElements.up = (0,
                        _.createActionElement)(this._actions.up, e), this._listActionsElements.down = (0, _.createActionElement)(this._actions.down, e), this._listActionsElements.collapse = (0, _.createActionElement)(this._actions.collapse, e), this._listActionsElements.restore = (0, _.createActionElement)(this._actions.restore, e), this._listActionsElements.close = (0, _.createActionElement)(this._actions.close, e), this._listActionsElements.maximize = (0, _.createActionElement)(this._actions.maximize, e), this._listActionsElements.minimize = (0, _.createActionElement)(this._actions.minimize, e), this._listActionsElements.restore.classList.add(V), this._listActionsElements.minimize.classList.add(V), this._listActionsWrapperEl.append(this._listActionsElements.up, this._listActionsElements.down, this._listActionsElements.close, this._listActionsElements.collapse, this._listActionsElements.restore, this._listActionsElements.maximize, this._listActionsElements.minimize), this._listActionsElements.more = (0, _.createActionElement)(this._actions.more, e), this._parentEl.append(this._listActionsElements.more)
                }
                _updateActionVisibilities(e, t) {
                    (0, u.ensureNotNull)(this._listActionsElements[e]).classList.toggle(B.default.blockHidden, !t)
                }
                _updateActionTitle(e, t) {
                    (0, u.ensureNotNull)(this._listActionsElements[e]).setAttribute("title", t)
                }
                _onMouseEnterLeaveEvent(e) {
                    this._mouseOverWidget = "mouseenter" === e.type, this._visibilityType.value() === c.ActualBehaviorVisibilityType.VisibleOnMouseOver && this._updatePaneControlsWidgetVisibility()
                }
                _updatePaneControlsWidgetVisibility() {
                    let e, t = !1;
                    switch (this._visibilityType.value()) {
                        case c.ActualBehaviorVisibilityType.AlwaysOff:
                            e = !1, t = !0;
                            break;
                        case c.ActualBehaviorVisibilityType.AlwaysOn:
                            e = this._globalVisibility.value();
                            break;
                        case c.ActualBehaviorVisibilityType.VisibleOnMouseOver:
                        case c.ActualBehaviorVisibilityType.VisibleOnTapSelection:
                            e = this._globalVisibility.value() && this._mouseOverWidget
                    }
                    this._separatorSelected.value() && this._visibilityType.value() === c.ActualBehaviorVisibilityType.VisibleOnTapSelection && (e = !0), this._maximized.value() && p.mobiletouch && (e = !0), this._parentEl.classList.toggle(w, !e), this._parentEl.classList.toggle(y, !this._globalVisibility.value() || t)
                }
                _updateThemedColor(e) {
                    if (e.length > 0) {
                        const [t, i, s] = (0, h.parseRgb)(e);
                        this._parentEl.style.color = (0, h.rgbaToString)([t, i, s, (0, h.normalizeAlphaComponent)(.8)])
                    } else this._parentEl.style.removeProperty("color")
                }
                constructor(e, t, i) {
                    this._parentEl = document.createElement("div"), this._listActionsWrapperEl = null, this._listActionsElements = {}, this._actionsSpawns = {}, this._onMouseEnterLeaveEventHandler = null, this._mouseOverWidget = !1, this._wrapEl = e, this._onMouseEnterLeaveEventHandler = this._onMouseEnterLeaveEvent.bind(this), this._wrapEl.addEventListener("mouseenter", this._onMouseEnterLeaveEventHandler), this._wrapEl.addEventListener("mouseleave", this._onMouseEnterLeaveEventHandler), this._actions = t, this._globalVisibility = i.globalVisibility.spawn(), this._globalVisibility.subscribe(this._updatePaneControlsWidgetVisibility.bind(this)), this._visibilityType = i.visibilityType.spawn(),
                        this._visibilityType.subscribe(this._updatePaneControlsWidgetVisibility.bind(this)), this._separatorSelected = i.separatorSelected.spawn(), this._separatorSelected.subscribe(this._updatePaneControlsWidgetVisibility.bind(this)), this._maximized = i.maximized.spawn(), this._maximized.subscribe(this._updatePaneControlsWidgetVisibility.bind(this)), this._doNotSwitchToContextMenuMode = i.doNotSwitchToContextMenuMode, this._themedColor = i.themedColor.spawn(), this._themedColor.subscribe(this._updateThemedColor.bind(this));
                    for (const [e, t] of Object.entries(this._actions)) {
                        const i = e;
                        this._actionsSpawns[i] = {
                            visible: t.visible.spawn(),
                            title: void 0 === t.title ? null : t.title.spawn()
                        }, this._actionsSpawns[i].visible.subscribe(this._updateActionVisibilities.bind(this, i));
                        const s = this._actionsSpawns[i].title;
                        null !== s && s.subscribe(this._updateActionTitle.bind(this, i))
                    }
                    this._render(), this._updatePaneControlsWidgetVisibility(), this._updateThemedColor(this._themedColor.value()), this._parentEl.classList.toggle(L, g.trackingModeIsAvailable), this._parentEl.addEventListener("contextmenu", e => e.preventDefault()), this._parentEl.setAttribute("aria-hidden", "true"), this._wrapEl.matches(":hover") && this._onMouseEnterLeaveEvent({
                        type: "mouseenter"
                    })
                }
            }
            var H = i(79619),
                P = i(664935),
                R = i(254989),
                N = i.n(R),
                O = i(181042),
                z = i.n(O),
                F = i(484813),
                q = i.n(F),
                G = i(189667),
                Q = i.n(G),
                Z = i(613304),
                U = i.n(Z),
                j = i(687537),
                K = i.n(j);
            const X = a.t(null, void 0, i(148865)),
                $ = X,
                Y = (0, l.humanReadableModifiers)(l.Modifiers.Mod) + X;
            var J = i(784046),
                ee = i(805712),
                te = i(860353),
                ie = i.n(te),
                se = i(613918),
                ae = i.n(se),
                le = i(925313),
                oe = i.n(le),
                ne = i(43727),
                re = i.n(ne),
                de = i(921905),
                ue = i.n(de),
                he = i(530972),
                ce = i.n(he),
                _e = i(75149),
                pe = i.n(_e);
            const ge = a.t(null, void 0, i(831988)),
                me = a.t(null, void 0, i(305882)),
                be = a.t(null, void 0, i(814058)),
                ve = a.t(null, void 0, i(550559)),
                Se = a.t(null, void 0, i(260549)),
                we = a.t(null, void 0, i(89009)),
                ye = a.t(null, void 0, i(159443)),
                fe = a.t(null, void 0, i(148865)),
                Ce = (0, ee.hotKeySerialize)({
                    keys: [""],
                    text: fe
                }),
                Ee = (0, ee.hotKeySerialize)({
                    keys: [(0, l.humanReadableModifiers)(l.Modifiers.Mod, !1)],
                    text: `{0} + ${fe}`
                });
            class Ve {
                destroy() {
                    this._visibilityTypeProperty.unsubscribeAll(this), this._collapseButtonVisibility.destroy(), this._restoreButtonVisibility.destroy(), this._renderer.destroy()
                }
                getElement() {
                    return this._renderer.getElement()
                }
                bottomWithMargin() {
                    return this._renderer.bottomWithMargin()
                }
                action() {
                    return this._actions
                }
                update() {
                    this._updateButtonsVisibility(), this._isPaneMaximize.setValue(this._getIsPaneMaximizeValue()), this._isWidgetShow.setValue(this._getIsWidgetShow())
                }
                updateWidgetModeByWidth(e) {
                    this._renderer.updateWidgetModeByWidth(e)
                }
                updateThemedColors(e) {
                    null === e && (e = (0, J.getStdThemedValue)("chartProperties.paneProperties.background", this._backgroundThemeName.value())), this._themedColor.setValue(e || "")
                }
                _updateButtonsVisibility() {
                    this._closeButtonVisibility.setValue(this._getCloseButtonVisibility()), this._upButtonVisibility.setValue(this._getUpButtonVisibility()), this._downButtonVisibility.setValue(this._getDownButtonVisibility()), this._maximizeButtonVisibility.setValue(this._getMaximizeButtonVisibility()),
                        this._minimizeButtonVisibility.setValue(this._getMinimizeButtonVisibility())
                }
                _createActions() {
                    this._actions.up = {
                        icon: ae(),
                        action: this._onUpDownButton.bind(this, "up"),
                        visible: this._upButtonVisibility,
                        title: new o.WatchedValue(me),
                        className: W,
                        dataQaId: "pane-button-up"
                    }, this._actions.down = {
                        icon: oe(),
                        action: this._onUpDownButton.bind(this, "down"),
                        visible: this._downButtonVisibility,
                        title: new o.WatchedValue(be),
                        className: I,
                        dataQaId: "pane-button-down"
                    }, this._actions.close = {
                        icon: ie(),
                        action: this._onCloseButton.bind(this),
                        visible: this._closeButtonVisibility,
                        title: new o.WatchedValue(ge),
                        dataQaId: "pane-button-close"
                    }, this._actions.maximize = {
                        icon: re(),
                        action: this._onToggleMaximizeButton.bind(this, "Maximize pane"),
                        visible: this._maximizeButtonVisibility,
                        title: new o.WatchedValue(ve),
                        hotKeyTitle: Ce,
                        className: M,
                        dataQaId: "pane-button-maximize"
                    }, this._actions.minimize = {
                        icon: re(),
                        action: this._onToggleMaximizeButton.bind(this, "Minimize pane"),
                        visible: this._minimizeButtonVisibility,
                        title: new o.WatchedValue(Se),
                        hotKeyTitle: Ce,
                        className: T,
                        dataQaId: "pane-button-minimize"
                    }, this._actions.collapse = {
                        icon: ce(),
                        action: this._onToggleCollapseButton.bind(this, "Collapse pane"),
                        visible: this._collapseButtonVisibility,
                        title: new o.WatchedValue(we),
                        hotKeyTitle: Ee,
                        className: A,
                        dataQaId: "pane-button-collapse"
                    }, this._actions.restore = {
                        icon: pe(),
                        action: this._onToggleCollapseButton.bind(this, "Restore pane"),
                        visible: this._restoreButtonVisibility,
                        title: new o.WatchedValue(Se),
                        hotKeyTitle: Ee,
                        className: x,
                        dataQaId: "pane-button-restore"
                    }, this._actions.more = {
                        icon: ue(),
                        action: this._showButtonsInContextMenu.bind(this),
                        visible: new o.WatchedValue(!0),
                        title: new o.WatchedValue(ye),
                        dataQaId: "pane-button-more"
                    }
                }
                _getCloseButtonVisibility() {
                    let e = !1;
                    return this._pane.containsMainSeries() || this._pane.maximized().value() || (e = this._pane.dataSources().some(e => (0, d.isStudy)(e))), e
                }
                _onCloseButton() {
                    this._trackEvent("Delete pane");
                    const e = this._model.model().panes().indexOf(this._pane);
                    this._model.removePane(e)
                }
                _getUpButtonVisibility() {
                    const e = this._pane,
                        t = this._model.model().panes().indexOf(e);
                    return this._model.model().canMovePaneUp(t)
                }
                _getDownButtonVisibility() {
                    const e = this._model.model().panes().indexOf(this._pane);
                    return this._model.model().canMovePaneDown(e)
                }
                _onUpDownButton(e) {
                    this._trackEvent(`Move pane ${e}`);
                    const t = this._model.model().panes().indexOf(this._pane);
                    this._model.rearrangePanes(t, e)
                }
                _getMaximizeButtonVisibility() {
                    return this._model.model().panes().length > 1 && !this._pane.maximized().value()
                }
                _getMinimizeButtonVisibility() {
                    return this._model.model().panes().length > 1 && this._pane.maximized().value()
                }
                _onToggleMaximizeButton(e) {
                    this._trackEvent(e), this._model.toggleMaximizedPane(this._pane)
                }
                _onToggleCollapseButton(e) {
                    this._trackEvent(e), this._model.toggleCollapsedPane(this._pane)
                }
                _showButtonsInContextMenu(e) {
                    e.preventDefault(), this._moreCMShown || function(e, t, i, s) {
                        const a = [];
                        if (t.maximize.visible.value()) {
                            const e = (0, u.ensure)(t.maximize.title),
                                i = (0, u.ensureNotNull)(t.maximize.action);
                            a.push(new H.Action({
                                actionId: P.ChartActionId.ChartPaneControlsMaximizePane,
                                options: {
                                    icon: Q(),
                                    label: e.value(),
                                    statName: "Maximize Pane",
                                    shortcutHint: $,
                                    onExecute: () => i()
                                }
                            }))
                        } else if (t.minimize.visible.value()) {
                            const e = (0, u.ensure)(t.minimize.title),
                                i = (0, u.ensureNotNull)(t.minimize.action);
                            a.push(new H.Action({
                                actionId: P.ChartActionId.ChartPaneControlsMinimizePane,
                                options: {
                                    icon: Q(),
                                    label: e.value(),
                                    statName: "Minimize Pane",
                                    shortcutHint: $,
                                    onExecute: () => i()
                                }
                            }))
                        }
                        if (t.collapse.visible.value()) {
                            const e = (0, u.ensure)(t.collapse.title),
                                i = (0, u.ensureNotNull)(t.collapse.action);
                            a.push(new H.Action({
                                actionId: P.ChartActionId.ChartPaneControlsCollapsePane,
                                options: {
                                    icon: U(),
                                    label: e.value(),
                                    statName: "Collapse pane",
                                    shortcutHint: Y,
                                    onExecute: () => i()
                                }
                            }))
                        }
                        if (t.restore.visible.value()) {
                            const e = (0, u.ensure)(t.restore.title),
                                i = (0, u.ensureNotNull)(t.restore.action);
                            a.push(new H.Action({
                                actionId: P.ChartActionId.ChartPaneControlsRestorePane,
                                options: {
                                    icon: K(),
                                    label: e.value(),
                                    statName: "Restore pane",
                                    shortcutHint: Y,
                                    onExecute: () => i()
                                }
                            }))
                        }
                        if (t.up.visible.value()) {
                            const e = (0, u.ensure)(t.up.title),
                                i = (0, u.ensureNotNull)(t.up.action);
                            a.push(new H.Action({
                                actionId: P.ChartActionId.ChartPaneControlsMovePaneUp,
                                options: {
                                    icon: z(),
                                    label: e.value(),
                                    statName: "Move pane up",
                                    onExecute: () => i()
                                }
                            }))
                        }
                        if (t.down.visible.value()) {
                            const e = (0, u.ensure)(t.down.title),
                                i = (0, u.ensureNotNull)(t.down.action);
                            a.push(new H.Action({
                                actionId: P.ChartActionId.ChartPaneControlsMovePaneDown,
                                options: {
                                    icon: q(),
                                    label: e.value(),
                                    statName: "Move pane down",
                                    onExecute: () => i()
                                }
                            }))
                        }
                        if (t.close.visible.value()) {
                            const e = (0, u.ensure)(t.close.title),
                                i = (0, u.ensureNotNull)(t.close.action);
                            a.push(new H.Action({
                                actionId: P.ChartActionId.ChartPaneControlsDeletePane,
                                options: {
                                    icon: N(),
                                    label: e.value(),
                                    statName: "Delete pane",
                                    onExecute: () => i()
                                }
                            }))
                        }
                        const l = (0, u.ensureNotNull)(i.currentTarget).getBoundingClientRect();
                        return e(a, {
                            clientX: l.right,
                            clientY: l.top + l.height + 3,
                            attachToXBy: "right"
                        }, void 0, void 0, s)
                    }(this._showContextMenu, this._actions, e, () => {
                        this._moreCMShown = !1
                    }).then(() => {
                        this._moreCMShown = !0
                    })
                }
                _getIsPaneMaximizeValue() {
                    return this._pane.maximized().value()
                }
                _getIsWidgetShow() {
                    return this._model.model().panes().length > 1
                }
                _trackEvent(e) {
                    (0, s.trackEvent)("GUI", "Pane action", e)
                }
                constructor(e, t, i, s) {
                    this._actions = {}, this._moreCMShown = !1, this._themedColor = new o.WatchedValue(""), this._model = e, this._pane = t, this._showContextMenu = i.showContextMenu, this._closeButtonVisibility = new o.WatchedValue(this._getCloseButtonVisibility()), this._upButtonVisibility = new o.WatchedValue(this._getUpButtonVisibility()), this._downButtonVisibility = new o.WatchedValue(this._getDownButtonVisibility()), this._maximizeButtonVisibility = new o.WatchedValue(this._getMaximizeButtonVisibility()), this._minimizeButtonVisibility = new o.WatchedValue(this._getMinimizeButtonVisibility()), this._collapseButtonVisibility = (0, n.combine)((e, t, i) => !e && !t && i, t.maximized().weakReference(), t.collapsed().weakReference(), t.collapsingAvailable().weakReference()), this._restoreButtonVisibility = (0, n.combine)((e, t) => !e && t, t.maximized().weakReference(), t.collapsed().weakReference()), this._createActions(), this._visibilityTypeProperty = (0, r.actualBehavior)(),
                        this._visibilityTypeProperty.subscribe(this, e => {
                            this._visibilityType.setValue(e.value())
                        }), this._visibilityType = new o.WatchedValue(this._visibilityTypeProperty.value()), this._isPaneMaximize = new o.WatchedValue(this._getIsPaneMaximizeValue()), this._isWidgetShow = new o.WatchedValue(this._getIsWidgetShow()), this._backgroundThemeName = i.backgroundThemeName, this._renderer = new D(s, this._actions, {
                            visibilityType: this._visibilityType.readonly(),
                            globalVisibility: this._isWidgetShow.readonly(),
                            doNotSwitchToContextMenuMode: this._isPaneMaximize.readonly(),
                            themedColor: this._themedColor.readonly(),
                            separatorSelected: i.anySeparatorSelected,
                            maximized: this._isPaneMaximize.readonly()
                        })
                }
            }
        },
        922038(e, t, i) {
            "use strict";
            i.d(t, {
                createActionElement: () => n
            });
            var s = i(672511),
                a = i(826408),
                l = i(478243),
                o = i(764861);

            function n(e, t) {
                const {
                    buttonClassName: i,
                    wrapIconClassName: n,
                    hiddenClassName: r,
                    iconSize: d,
                    blurOnClick: u
                } = t, h = document.createElement(t.tag);
                h.className = i, h.classList.toggle(r, !e.visible.value()), h.dataset.qaId = e.dataQaId, void 0 !== e.className && h.classList.add(e.className), void 0 !== e.title && (h.classList.add("apply-common-tooltip"), h.setAttribute("title", e.title.value()), void 0 !== e.hotKeyTitle && (h.dataset.tooltipHotkey = e.hotKeyTitle)), h.addEventListener("touchend", (0, o.wrapHandlerWithPreventEvent)(e.action)), h.addEventListener("mousedown", t => {
                    0 === t.button && (e.action(t), u && h.blur())
                });
                const c = document.createElement("div");
                let _;
                return c.classList.add(n), _ = (0, s.default)(e.icon) ? e.icon.get((0, a.ensureDefined)(d)) || "" : e.icon, (0, l.isString)(_) ? c.innerHTML = _ : c.appendChild(_), h.appendChild(c), h
            }
        },
        412484(e, t, i) {
            "use strict";
            i.d(t, {
                trackingModeIsAvailable: () => s
            });
            const s = i(756067).isAnyMobile
        },
        551318(e, t, i) {
            "use strict";
            i.d(t, {
                isCustomStudy: () => a
            });
            const s = {
                LinearRegression: !0,
                PivotPointsHighLow: !0,
                VbPSessionsRoughDetailed: !0,
                VbPPeriodic: !0,
                VbPAutoAnchored: !0,
                ZigZag: !0,
                TPOPeriodic: !0,
                TPOSessions: !0,
                VbPSessions: !0,
                VbPFixed: !0,
                PivotPointsStandard: !0,
                VbPVisible: !0,
                VbPAnchored: !0
            };

            function a(e) {
                return e in s
            }
        },
        357097(e, t, i) {
            "use strict";
            i.d(t, {
                Toolbar: () => c
            });
            var s = i(413274),
                a = i(779474),
                l = i(826408),
                o = i(696896),
                n = i(375349),
                r = i(653868),
                d = i(706360),
                u = i(668806),
                h = i(823034);
            const c = (0, a.forwardRef)(function(e, t) {
                const {
                    onKeyDown: i,
                    orientation: c,
                    blurOnEscKeydown: _ = !0,
                    blurOnClick: p = !0,
                    ...g
                } = e, m = (0, u.useFunctionalRefObject)(t);
                return (0, a.useLayoutEffect)(() => {
                    const e = (0, l.ensureNotNull)(m.current),
                        t = () => {
                            const t = (0, r.queryTabbableElements)(e).sort(r.navigationOrderComparator);
                            if (0 === t.length) {
                                const [t] = (0, r.queryFocusableElements)(e).sort(r.navigationOrderComparator);
                                if (void 0 === t) return;
                                (0, d.becomeMainElement)(t)
                            }
                            if (t.length > 1) {
                                const [, ...e] = t;
                                for (const t of e)(0, d.becomeSecondaryElement)(t)
                            }
                        };
                    return window.addEventListener("keyboard-navigation-activation", t), () => window.removeEventListener("keyboard-navigation-activation", t)
                }, []), (0, s.jsx)("div", { ...h.MouseClickAutoBlurHandler.attributes(p),
                    ...g,
                    role: "toolbar",
                    "aria-orientation": c,
                    ref: m,
                    onKeyDown: (0, o.createSafeMulticastEventHandler)(function(e) {
                        if (e.defaultPrevented) return;
                        if (!(document.activeElement instanceof HTMLElement)) return;
                        const t = (0, n.hashFromEvent)(e);
                        if (_ && 27 === t) return e.preventDefault(), void document.activeElement.blur();
                        if ("vertical" !== c && 37 !== t && 39 !== t) return;
                        if ("vertical" === c && 38 !== t && 40 !== t) return;
                        const i = e.currentTarget,
                            s = (0, r.queryFocusableElements)(i).sort(r.navigationOrderComparator);
                        if (0 === s.length) return;
                        const a = s.indexOf(document.activeElement);
                        if (-1 === a) return;
                        e.preventDefault();
                        const l = () => {
                                const e = (a + s.length - 1) % s.length;
                                (0, d.becomeSecondaryElement)(s[a]), (0, d.becomeMainElement)(s[e]), s[e].focus()
                            },
                            o = () => {
                                const e = (a + s.length + 1) % s.length;
                                (0, d.becomeSecondaryElement)(s[a]), (0, d.becomeMainElement)(s[e]), s[e].focus()
                            };
                        switch ((0, r.mapKeyCodeToDirection)(t)) {
                            case r.NavigationDirection.InlinePrev:
                                "vertical" !== c && l();
                                break;
                            case r.NavigationDirection.InlineNext:
                                "vertical" !== c && o();
                                break;
                            case r.NavigationDirection.BlockPrev:
                                "vertical" === c && l();
                                break;
                            case r.NavigationDirection.BlockNext:
                                "vertical" === c && o()
                        }
                    }, i),
                    "data-tooltip-show-on-focus": "true"
                })
            })
        },
        764861(e, t, i) {
            "use strict";

            function s(e) {
                e.cancelable && e.preventDefault()
            }

            function a(e) {
                return t => {
                    s(t), e(t)
                }
            }
            i.d(t, {
                preventDefault: () => s,
                wrapHandlerWithPreventEvent: () => a
            })
        },
        842919(e, t, i) {
            "use strict";
            i.d(t, {
                getImage: () => l
            });
            const s = new Map;

            function a(e) {
                e.crossOrigin = "anonymous"
            }

            function l(e, t, i = a, l) {
                let o = s.get(e);
                return void 0 === o && (o = new Promise((e, s) => {
                    const a = new Image;
                    a.onload = () => {
                        e(a), a.onload = null, a.onerror = null
                    }, a.onerror = () => {
                        s(), a.onload = null, a.onerror = null
                    }, i(a), a.src = t, l && (l.onabort = () => {
                        s(), a.onload = null, a.onerror = null
                    })
                }), s.set(e, o)), o
            }
        },
        706360(e, t, i) {
            "use strict";
            i.d(t, {
                RovingTabindexEvent: () => s,
                becomeMainElement: () => a,
                becomeSecondaryElement: () => l
            });
            var s = function(e) {
                return e.MainElement = "roving-tabindex:main-element", e.SecondaryElement = "roving-tabindex:secondary-element", e
            }({});

            function a(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:main-element"))
            }

            function l(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:secondary-element"))
            }
        },
        653868(e, t, i) {
            "use strict";
            i.d(t, {
                NavigationDirection: () => d,
                mapKeyCodeToDirection: () => u,
                navigationOrderComparator: () => l,
                queryFocusableElements: () => n,
                queryTabbableElements: () => o,
                updateTabIndexes: () => r
            });
            var s = i(965735),
                a = i(342126);

            function l(e, t) {
                return e === t ? 0 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            }

            function o(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([tabindex="-1"])')).filter((0, a.createScopedVisibleElementFilter)(e))
            }

            function n(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([aria-disabled=""]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([aria-disabled=""])')).filter((0, a.createScopedVisibleElementFilter)(e))
            }

            function r() {
                window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                    bubbles: !0
                }))
            }
            var d = function(e) {
                return e.BlockPrev = "blockPrev", e.BlockNext = "blockNext", e.InlinePrev = "inlinePrev", e.InlineNext = "inlineNext", e
            }({});

            function u(e) {
                const t = (0, s.isRtl)();
                switch (e) {
                    case 38:
                        return "blockPrev";
                    case 40:
                        return "blockNext";
                    case 37:
                        return t ? "inlineNext" : "inlinePrev";
                    case 39:
                        return t ? "inlinePrev" : "inlineNext";
                    default:
                        return null
                }
            }
        },
        258551(e, t, i) {
            "use strict";
            i.d(t, {
                useRovingTabindexElement: () => n
            });
            var s = i(779474),
                a = i(668806),
                l = i(706360),
                o = i(921261);

            function n(e, t = []) {
                const [i, n] = (0, s.useState)(!1), r = (0, a.useFunctionalRefObject)(e);
                return (0, o.useIsomorphicLayoutEffect)(() => {
                    const e = r.current;
                    if (null === e) return;
                    const t = e => {
                        switch (e.type) {
                            case l.RovingTabindexEvent.MainElement:
                                n(!0);
                                break;
                            case l.RovingTabindexEvent.SecondaryElement:
                                n(!1)
                        }
                    };
                    return e.addEventListener(l.RovingTabindexEvent.MainElement, t), e.addEventListener(l.RovingTabindexEvent.SecondaryElement, t), () => {
                        e.removeEventListener(l.RovingTabindexEvent.MainElement, t), e.removeEventListener(l.RovingTabindexEvent.SecondaryElement, t)
                    }
                }, t), [r, i ? 0 : -1]
            }
        },
        36952(e, t, i) {
            "use strict";
            i.d(t, {
                getTwemojiUrl: () => a
            });
            var s = i(260603);

            function a(e, t) {
                let i = "";
                return s.default.parse(e, e => (i = s.default.base + ("svg" === t ? `svg/${e}.svg` : `72x72/${e}.png`), !1)), i
            }
            s.default.base = "https://cdnjs.cloudflare.com/ajax/libs/twemoji/13.0.1/"
        },
        67175(e, t, i) {
            "use strict";
            i.d(t, {
                getBlockStyleClasses: () => r,
                getLogoStyleClasses: () => d
            });
            var s = i(914487),
                a = i.n(s),
                l = i(689755),
                o = i(691266),
                n = i(797407);

            function r(e, t) {
                return a()(n.default.pair, n.default[e], t)
            }

            function d(e, t = o.CircleLogoLifeCycle.Complete, i = !0) {
                return a()(n.default.logo, n.default[e], n.default.skeleton, l.skeletonTheme.wrapper, !i && n.default.empty, t === o.CircleLogoLifeCycle.Loading && a()(l.skeletonTheme.animated))
            }
        },
        377521(e, t, i) {
            "use strict";
            i.d(t, {
                announceCloseDialogs: () => a,
                subscribeCloseDialogs: () => l
            });
            const s = "uikit-close-dialogs";

            function a(e) {
                e.dispatchEvent(new CustomEvent(s))
            }

            function l(e, t) {
                return e.addEventListener(s, t), () => {
                    e.removeEventListener(s, t)
                }
            }
        },
        136369(e, t, i) {
            "use strict";
            i.d(t, {
                IconQuestionInformation: () => C,
                IconQuestionInformationButton: () => E,
                IconQuestionInformationIcon: () => w,
                IconQuestionInformationIntent: () => S
            });
            var s = i(413274),
                a = i(779474),
                l = i(914487),
                o = i.n(l),
                n = i(867481),
                r = i(715639),
                d = i(785995),
                u = i.n(d),
                h = i(527219),
                c = i.n(h),
                _ = i(673065),
                p = i.n(_),
                g = i(400046),
                m = i.n(g),
                b = i(12031);
            const v = "small";
            var S = function(e) {
                    return e.Default = "default", e.Danger = "danger", e.Warning = "warning", e.Success = "success", e.Neutral = "neutral", e.NeutralLight = "neutral-light", e
                }({}),
                w = function(e) {
                    return e.Info = "info", e.Question = "question", e.Check = "check", e.Exclamation = "exclamation", e
                }({});
            const y = {
                    info: c(),
                    question: u(),
                    check: p(),
                    exclamation: m()
                },
                f = a.forwardRef((e, t) => (0, s.jsx)("span", { ...e,
                    ref: t,
                    className: o()(e.className, b.default["no-active-state"])
                })),
                C = a.forwardRef((e, t) => {
                    const {
                        icon: i = "exclamation",
                        intent: a = "default",
                        ariaLabel: l,
                        tooltip: d,
                        className: u,
                        renderComponent: h = f,
                        tabIndex: c = 0,
                        size: _ = v,
                        onFocus: p,
                        onBlur: g,
                        onClick: m,
                        ...S
                    } = e, w = y[i] ? ? i, C = h;
                    return (0, s.jsx)(C, {
                        className: o()(u, b.default.iconWrapper, b.default[a], b.default[_]),
                        title: d,
                        ref: t,
                        tabIndex: c,
                        onFocus: p,
                        onBlur: g,
                        onClick: m,
                        ...(0, r.filterDataProps)(S),
                        children: (0, s.jsx)(n.Icon, {
                            "aria-hidden": !l,
                            "aria-label": l,
                            icon: w,
                            className: b.default.icon
                        })
                    })
                });

            function E(e) {
                const {
                    icon: t = "exclamation",
                    intent: i = "default",
                    size: a = v,
                    onClick: l,
                    onMouseEnter: r,
                    onMouseLeave: d,
                    onFocus: u,
                    onBlur: h,
                    reference: c,
                    ariaLabel: _
                } = e, p = y[t] ? ? t;
                return (0, s.jsx)("button", {
                    className: o()(b.default.iconWrapper, b.default[i], b.default[a]),
                    ref: c,
                    onClick: l,
                    onMouseEnter: r,
                    onMouseLeave: d,
                    onFocus: u,
                    onBlur: h,
                    "aria-label": _,
                    children: (0, s.jsx)(n.Icon, {
                        icon: p,
                        className: b.default.icon
                    })
                })
            }
        },
        128292(e, t, i) {
            "use strict";
            i.d(t, {
                Loader: () => r,
                LoaderSize: () => n
            });
            var s = i(413274),
                a = (i(779474), i(914487)),
                l = i.n(a);
            const o = {
                loader: "loader-Mgf8EFwK",
                static: "static-Mgf8EFwK",
                item: "item-Mgf8EFwK",
                "tv-button-loader": "tv-button-loader-Mgf8EFwK",
                medium: "medium-Mgf8EFwK",
                small: "small-Mgf8EFwK",
                black: "black-Mgf8EFwK",
                white: "white-Mgf8EFwK",
                gray: "gray-Mgf8EFwK",
                primary: "primary-Mgf8EFwK"
            };
            var n = function(e) {
                return e.Medium = "medium", e.Small = "small", e
            }({});

            function r(e) {
                const {
                    className: t,
                    size: i = "medium",
                    staticPosition: a,
                    color: n = "black"
                } = e, r = l()(o.item, o[n], o[i]);
                return (0, s.jsxs)("span", {
                    className: l()(o.loader, a && o.static, t),
                    children: [(0, s.jsx)("span", {
                        className: r
                    }), (0, s.jsx)("span", {
                        className: r
                    }), (0, s.jsx)("span", {
                        className: r
                    })]
                })
            }
        },
        758511(e, t, i) {
            "use strict";
            i.d(t, {
                SkeletonCircle: () => r
            });
            var s = i(413274),
                a = (i(779474), i(914487)),
                l = i.n(a),
                o = i(3041);
            const n = 24;

            function r(e) {
                const {
                    className: t,
                    style: i,
                    size: a = n
                } = e;
                return (0, s.jsx)("div", {
                    className: l()(o.default.wrapper, t),
                    style: {
                        height: a,
                        width: a,
                        ...i
                    }
                })
            }
        },
        482683(e, t, i) {
            "use strict";
            i.d(t, {
                SkeletonContainer: () => n
            });
            var s = i(413274),
                a = (i(779474), i(914487)),
                l = i.n(a),
                o = i(668197);

            function n(e) {
                const {
                    className: t,
                    style: i,
                    children: a
                } = e;
                return (0, s.jsx)("div", {
                    className: l()(o.default.wrapper, t),
                    style: i,
                    children: a
                })
            }
        },
        740767(e, t, i) {
            "use strict";
            i.d(t, {
                SkeletonRectangle: () => n
            });
            var s = i(413274),
                a = (i(779474), i(914487)),
                l = i.n(a),
                o = i(122041);

            function n(e) {
                const {
                    className: t,
                    style: i,
                    width: a,
                    height: n
                } = e;
                return (0, s.jsx)("div", {
                    className: l()(o.default.wrapper, t),
                    style: {
                        width: a,
                        height: n,
                        ...i
                    }
                })
            }
        },
        69443(e, t, i) {
            "use strict";
            i.d(t, {
                SkeletonSquare: () => r
            });
            var s = i(413274),
                a = (i(779474), i(914487)),
                l = i.n(a),
                o = i(752389);
            const n = 42;

            function r(e) {
                const {
                    className: t,
                    style: i,
                    size: a = n
                } = e;
                return (0, s.jsx)("div", {
                    className: l()(o.default.wrapper, t),
                    style: {
                        width: a,
                        height: a,
                        ...i
                    }
                })
            }
        },
        33277(e, t, i) {
            "use strict";
            i.d(t, {
                Skeleton: () => c
            });
            var s = i(413274),
                a = i(779474),
                l = i(914487),
                o = i.n(l),
                n = i(482683),
                r = i(758511),
                d = i(69443),
                u = i(740767),
                h = i(187499);
            class c extends a.PureComponent {
                render() {
                    const {
                        children: e,
                        className: t,
                        animated: i = !0,
                        inputRef: a
                    } = this.props;
                    return (0, s.jsx)("div", {
                        ref: a,
                        className: o()(h.default.wrapper, i && h.default.animated, t),
                        children: e
                    })
                }
            }
            c.Container = n.SkeletonContainer, c.Circle = r.SkeletonCircle, c.Square = d.SkeletonSquare, c.Rectangle = u.SkeletonRectangle
        },
        696896(e, t, i) {
            "use strict";

            function s(...e) {
                return t => {
                    for (const i of e) void 0 !== i && i(t)
                }
            }
            i.d(t, {
                createSafeMulticastEventHandler: () => s
            })
        },
        509818(e, t, i) {
            "use strict";
            i.d(t, {
                MetaInfoHelper: () => u
            });
            var s = i(826408),
                a = i(48580),
                l = i(478243),
                o = i(110464),
                n = i(238182),
                r = i(522257);
            const d = (0, a.getLogger)("MetaInfoHelper");
            class u {
                hasUserEditableInputs() {
                    return this._metaInfo.inputs.some(o.userEditableInputFilter)
                }
                getUserEditableInputs() {
                    return this._metaInfo.inputs.filter(o.userEditableInputFilter)
                }
                hasUserEditableProperties() {
                    return n.StudyMetaInfo.isScriptStrategy(this._metaInfo)
                }
                hasUserEditableStyles(e) {
                    const t = this._metaInfo;
                    return t.plots.length > 0 || void 0 !== t.bands || void 0 !== t.filledAreas || e(t.shortId) || n.StudyMetaInfo.isScriptStrategy(this._metaInfo) || Object.values(t.graphics).some(e => void 0 !== e)
                }
                getUserEditablePlots() {
                    const e = new Set,
                        t = this._metaInfo;
                    return t.plots.filter(i => {
                        if ((0, r.isColorerPlot)(i) || (0, r.isTextColorerPlot)(i) || (0, r.isDataOffsetPlot)(i) || (0, r.isOhlcColorerPlot)(i) || (0, r.isAlertConditionPlot)(i) || (0, r.isDataPlot)(i)) return !1;
                        if ((0, r.isOhlcPlot)(i)) {
                            const a = i.target;
                            if (e.has(a)) return !1;
                            e.add(a);
                            const l = (0, s.ensureDefined)(t.ohlcPlots);
                            return !(0, s.ensureDefined)(l[a]).isHidden
                        } {
                            const e = t.styles ? t.styles[i.id] : void 0;
                            return void 0 === e || !e.isHidden
                        }
                    })
                }
                hasUserEditableOptions(e) {
                    return this.hasUserEditableInputs() || this.hasUserEditableProperties() || this.hasUserEditableStyles(e)
                }
                getStrategyProperties() {
                    const e = this._metaInfo,
                        t = e.inputs.filter(o.isStrategyInput),
                        i = { ...h
                        };
                    for (const s of t) {
                        const t = s.internalID;
                        i[t] = s, h.hasOwnProperty(t) || d.logWarn(`Unknown strategy input internal id ${t} in ${e.fullId}`)
                    }
                    return (0, l.clone)(i)
                }
                constructor(e) {
                    this._metaInfo = e
                }
            }
            const h = {
                [o.StudyStrategyInputInternalID.Currency]: void 0,
                [o.StudyStrategyInputInternalID.BacktestFillLimitsAssumtion]: void 0,
                [o.StudyStrategyInputInternalID.CalcOnEveryTick]: void 0,
                [o.StudyStrategyInputInternalID.CalcOnOrderFills]: void 0,
                [o.StudyStrategyInputInternalID.CalcOnHistoryBar]: void 0,
                [o.StudyStrategyInputInternalID.ComissionValue]: void 0,
                [o.StudyStrategyInputInternalID.ComissionType]: void 0,
                [o.StudyStrategyInputInternalID.InitialCapital]: void 0,
                [o.StudyStrategyInputInternalID.Pyramiding]: void 0,
                [o.StudyStrategyInputInternalID.Slippage]: void 0,
                [o.StudyStrategyInputInternalID.DefaultQTYType]: void 0,
                [o.StudyStrategyInputInternalID.DefaultQTYValue]: void 0,
                [o.StudyStrategyInputInternalID.MarginLong]: void 0,
                [o.StudyStrategyInputInternalID.MarginShort]: void 0,
                [o.StudyStrategyInputInternalID.BarDetalization]: void 0,
                [o.StudyStrategyInputInternalID.ProcessOrdersOnClose]: void 0,
                [o.StudyStrategyInputInternalID.FillOrdersOnStandardOHLC]: void 0
            }
        },
        75894(e, t, i) {
            "use strict";
            i.d(t, {
                QuoteSessionSnapshoter: () => h
            });
            var s = i(722938),
                a = i(102352),
                l = i(946073),
                o = i(826408),
                n = i(77564),
                r = i(663472),
                d = i(567146);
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
            class h {
                getSnapshotSync(e, t) {
                    const i = h.cache.get(e);
                    return i && this._isSnapshotReady(i, {
                        fields: t,
                        timestamp: null
                    }) ? i : null
                }
                getSnapshotsForAllSync(e, t) {
                    return e.map(e => this.getSnapshotSync(e, t))
                }
                getSnapshot(e, t, i) {
                    const s = i ? .signal ? ? null,
                        a = i ? .freshness,
                        n = void 0 !== a ? Date.now() - a : null;
                    return new Promise((i, a) => {
                        if (s && s.aborted) throw (0, l.createAbortError)();
                        const r = () => {
                                this._onSymbolData.unsubscribe(this, d), a((0, l.createAbortError)())
                            },
                            d = (a = e) => {
                                if (a !== e) return;
                                const l = h.cache.get(e);
                                l && this._isSnapshotReady(l, {
                                    timestamp: n,
                                    symbol: e,
                                    fields: t
                                }) && (this._onSymbolData.unsubscribe(this, d), s ? .removeEventListener("abort", r), i(l))
                            };
                        if (!(() => {
                                const s = h.cache.get(e);
                                if (!s) return !1;
                                const a = (0, o.ensureNotNull)(h.cache.getTimes(e));
                                return !!this._isSnapshotReady(s, {
                                    fields: t,
                                    symbol: e,
                                    timestamp: n,
                                    times: a
                                }) && (i(s), !0)
                            })() && (s ? .addEventListener("abort", r, {
                                once: !0
                            }), this._onSymbolData.subscribe(this, d), !this._incomplete.has(e))) {
                            if (this._updatedFields.set(e, new Set), this._incomplete.add(e), !this._connected) return;
                            if (null === this._batcher) {
                                const t = this._batcher = {
                                    symbols: new Set([e]),
                                    promise: Promise.resolve().then(() => {
                                        this._batcher === t && (this._session.quoteAddSymbols([...t.symbols]), this._batcher = null)
                                    })
                                }
                            } else this._batcher.symbols.add(e)
                        }
                    })
                }
                getSnapshotsForAll(e, t, i) {
                    return Promise.all(e.map(e => this.getSnapshot(e, t, i)))
                }
                static relax(e) {
                    return e
                }
                static isSuccess(e) {
                    return "error" !== e.status
                }
                static hasAllFields(e, t) {
                    for (const i of Array.from(t))
                        if (!e.hasOwnProperty(i)) return !1;
                    return !0
                }
                _isSnapshotReady(e, t) {
                    const {
                        fields: i,
                        timestamp: s,
                        times: a,
                        symbol: l
                    } = t;
                    return "error" === e.status || (null !== s && a ? this._isAllFieldsUpToDate(e, a, i, s) : null !== s && l ? this._isAllFieldsUpdated(e, l, i) : this._hasAllFields(e, i))
                }
                _isAllFieldsUpdated(e, t, i) {
                    if ("error" === e.status) return !0;
                    const s = this._updatedFields.get(t);
                    if (!s || !s.size) return !1;
                    for (const e of Array.from(i))
                        if (!s.has(e)) return !1;
                    return !0
                }
                _hasAllFields(e, t) {
                    return h.hasAllFields(e.values, Array.from(t))
                }
                _isAllFieldsUpToDate(e, t, i, s) {
                    if ("error" === e.status) return !0;
                    if (!t) return !1;
                    for (const e of Array.from(i)) {
                        const i = t.get(e);
                        if (!t.has(e) || void 0 === i) return !1;
                        if (i < s) return !1
                    }
                    return !0
                }
                _handleConnected() {
                    if (this._fields.size > 0) {
                        const e = [...this._fields].flatMap(e => {
                            const t = u.get(e);
                            return null !== t ? t ? ? e : []
                        });
                        this._session.quoteSetFields(e)
                    }
                    this._incomplete.size > 0 && this._session.quoteAddSymbols([...this._incomplete])
                }
                _handleCompleteData(e) {
                    const t = h.cache.get(e) ? ? {
                        symbolname: e,
                        status: "ok",
                        values: {}
                    };
                    h.cache.update(t, this._fields, !0), this._updatedFields.set(e, this._fields), this._session.quoteRemoveSymbols([e]), this._incomplete.delete(e), this._onSymbolData.fire(e)
                }
                _handleSymbolData(e) {
                    (0, n.normalizeUpdateMode)(e.values), h.cache.update(e, this._fields, !1);
                    const t = e.symbolname,
                        i = (0, o.ensureDefined)(this._updatedFields.get(t)),
                        s = new Set(i);
                    for (const t of this._fields) e.values.hasOwnProperty(t) && s.add(t);
                    this._updatedFields.set(t, s), "error" === e.status ? this._handleCompleteData(t) : this._onSymbolData.fire(t)
                }
                constructor(e) {
                    if (this._onSymbolData = new s.Delegate, this._incomplete = new Set, this._updatedFields = new Map, this._connected = !1, this._batcher = null, this._handler = e => {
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
                        },
                        0 === e.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: t = r.QuoteSession
                    } = e;
                    this._fields = new Set(e.fields), this._session = new t(e.api, ["snapshoter", e.name, (0, a.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
            }
            h.cache = d.QUOTE_FIELDS_CACHE
        },
        702159(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M8.54.84a.8.8 0 0 1 .92 0l7.5 5.25a.8.8 0 0 1 0 1.32l-7.5 5.25a.8.8 0 0 1-.92 0L1.04 7.4a.8.8 0 0 1 0-1.32L8.54.84zM2.9 6.75L9 11.02l6.1-4.27L9 2.48 2.9 6.75z"/><path fill="currentColor" d="M.84 10.8a.8.8 0 0 1 1.12-.2L9 15.51l7.04-4.93a.8.8 0 0 1 .92 1.32l-7.5 5.25a.8.8 0 0 1-.92 0l-7.5-5.25a.8.8 0 0 1-.2-1.12z"/></svg>'
        },
        867099(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15"><path fill="currentColor" d="M7.23 2.58a.5.5 0 0 1 .54 0l5.5 3.5a.5.5 0 0 1 0 .84l-5.5 3.5a.5.5 0 0 1-.54 0l-5.5-3.5a.5.5 0 0 1 0-.84l5.5-3.5zM2.93 6.5L7.5 9.4l4.57-2.9L7.5 3.6 2.93 6.5z"/><path fill="currentColor" d="M1.58 9.23a.5.5 0 0 1 .69-.15L7.5 12.4l5.23-3.33a.5.5 0 0 1 .54.84l-5.5 3.5a.5.5 0 0 1-.54 0l-5.5-3.5a.5.5 0 0 1-.15-.69z"/></svg>'
        },
        614543(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><g class="normal-eye"><path fill="currentColor" fill-rule="evenodd" d="M12 18c-3.07 0-6.21-1.95-7.92-6C5.78 7.95 8.93 6 12 6c3.08 0 6.22 1.95 7.92 6-1.7 4.05-4.84 6-7.92 6Zm8.93-6.19C19.1 7.31 15.59 5 12 5S4.9 7.32 3.08 11.8L3 12l.08.19C4.89 16.68 8.4 19 12 19c3.6 0 7.11-2.32 8.93-6.81l.07-.2-.07-.18ZM14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm1 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></g><g class="crossed-eye"><path fill="currentColor" d="M12 19a8.47 8.47 0 0 1-3.87-.95l.75-.75c1 .47 2.07.7 3.12.7 3.08 0 6.22-1.95 7.92-6a11.18 11.18 0 0 0-2.25-3.49l.7-.7a12.28 12.28 0 0 1 2.56 4L21 12l-.07.19C19.1 16.68 15.59 19 12 19Zm-7.92-7c.6 1.42 1.37 2.58 2.26 3.49l-.7.7a12.28 12.28 0 0 1-2.56-4l-.08-.2.08-.18C4.89 7.31 8.4 5 12 5c1.33 0 2.65.32 3.88.94l-.75.75A7.45 7.45 0 0 0 12 6C8.93 6 5.8 7.96 4.08 12ZM12 15a3 3 0 0 1-.73-.09l.92-.92a2 2 0 0 0 1.8-1.8l.92-.92A3 3 0 0 1 12 15Zm-2.91-2.27.92-.91A2 2 0 0 1 11.8 10l.92-.92a3 3 0 0 0-3.64 3.64Zm9.08-7.66-13.1 13.1.77.76 13.09-13.1-.76-.76Z"/></g><g fill="none" class="loading-eye"><path stroke="currentColor" d="M20.46 12c-3.5 8.67-13.42 8.67-16.92 0 3.5-8.67 13.42-8.67 16.92 0Z"/></g><g fill="none" class="animated-loading-eye"><path stroke="currentColor" d="M14.5 12a2.5 2.5 0 1 0-2.5 2.5"/></g></svg>'
        },
        86972(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><g class="normal-eye"><path fill="currentColor" fill-rule="evenodd" d="M12 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm-1 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/><path fill="currentColor" d="M16.91 8.8C15.31 4.99 12.18 3 9 3 5.82 3 2.7 4.98 1.08 8.8L1 9l.08.2C2.7 13.02 5.82 15 9 15c3.18 0 6.3-1.97 7.91-5.8L17 9l-.09-.2ZM9 14c-2.69 0-5.42-1.63-6.91-5 1.49-3.37 4.22-5 6.9-5 2.7 0 5.43 1.63 6.92 5-1.5 3.37-4.23 5-6.91 5Z"/></g><g class="crossed-eye"><path fill="currentColor" d="M3.7 15 15 3.7l-.7-.7L3 14.3l.7.7ZM9 3c1.09 0 2.17.23 3.19.7l-.77.76C10.64 4.16 9.82 4 9 4 6.31 4 3.58 5.63 2.08 9a9.35 9.35 0 0 0 1.93 2.87l-.7.7A10.44 10.44 0 0 1 1.08 9.2L1 9l.08-.2C2.69 4.99 5.82 3 9 3Z"/><path fill="currentColor" d="M9 6a3 3 0 0 1 .78.1l-.9.9A2 2 0 0 0 7 8.87l-.9.9A3 3 0 0 1 9 6ZM11.9 8.22l-.9.9A2 2 0 0 1 9.13 11l-.9.9a3 3 0 0 0 3.67-3.68Z"/><path fill="currentColor" d="M9 14c-.82 0-1.64-.15-2.43-.45l-.76.76c1.02.46 2.1.7 3.19.7 3.18 0 6.31-1.98 7.92-5.81L17 9l-.08-.2a10.44 10.44 0 0 0-2.23-3.37l-.7.7c.75.76 1.41 1.71 1.93 2.87-1.5 3.37-4.23 5-6.92 5Z"/></g><g fill="none" class="loading-eye"><path stroke="currentColor" d="M16.45 9c-3.08 7.33-11.82 7.33-14.9 0 3.08-7.33 11.82-7.33 14.9 0Z"/></g><g fill="none" class="animated-loading-eye"><path stroke="currentColor" d="M11.5 9A2.5 2.5 0 1 0 9 11.5"/></g></svg>'
        },
        83108(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" width="12" height="12" fill="none"><path fill="currentColor" d="M11.57 0H1a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h10.57a.5.5 0 0 0 .41-.78l-3.3-4.94a.5.5 0 0 1 0-.56l3.3-4.94a.5.5 0 0 0-.41-.78z"/></svg>'
        },
        521393(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M5.5 11a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM3 12.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Zm9.5-1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM10 12.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Zm9.5-1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM17 12.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0Z"/></svg>'
        },
        253010(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M3 10a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm0 1a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm6-1a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm0 1a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm7-2a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm1 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/></svg>'
        },
        427686(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M6 7.5A2.5 2.5 0 0 1 8.5 5H10v1H8.5C7.67 6 7 6.67 7 7.5v1.15a3.5 3.5 0 0 1-1.93 3.13l-.45.22.45.22A3.5 3.5 0 0 1 7 15.35v1.15c0 .83.67 1.5 1.5 1.5H10v1H8.5A2.5 2.5 0 0 1 6 16.5v-1.15a2.5 2.5 0 0 0-1.38-2.23l-1.34-.67a.5.5 0 0 1 0-.9l1.34-.67A2.5 2.5 0 0 0 6 8.65V7.5ZM15.5 6H14V5h1.5A2.5 2.5 0 0 1 18 7.5v1.15c0 .94.54 1.8 1.38 2.23l1.34.67a.5.5 0 0 1 0 .9l-1.34.67A2.5 2.5 0 0 0 18 15.35v1.15a2.5 2.5 0 0 1-2.5 2.5H14v-1h1.5c.83 0 1.5-.67 1.5-1.5v-1.15a3.5 3.5 0 0 1 1.93-3.13l.45-.22-.45-.22A3.5 3.5 0 0 1 17 8.65V7.5c0-.83-.67-1.5-1.5-1.5Z"/></svg>'
        },
        66377(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" fill-rule="evenodd" d="m5.12 12 3-6h7.76l3 6-3 6H8.12l-3-6ZM7.5 5h9l3.5 7-3.5 7h-9L4 12l3.5-7Zm6.5 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm1 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>'
        },
        513834(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="m3.1 9 2.28-5h7.24l2.28 5-2.28 5H5.38L3.1 9Zm1.63-6h8.54L16 9l-2.73 6H4.73L2 9l2.73-6Zm5.77 6a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm1 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z"/></svg>'
        },
        466408(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M10.5 6a.5.5 0 0 0-.5.5V7h4v-.5a.5.5 0 0 0-.5-.5h-3ZM15 7h3v1h-1.04l-.88 9.64a1.5 1.5 0 0 1-1.5 1.36H9.42a1.5 1.5 0 0 1-1.5-1.36L7.05 8H6V7h3v-.5c0-.83.67-1.5 1.5-1.5h3c.83 0 1.5.67 1.5 1.5V7ZM8.05 8l.87 9.55a.5.5 0 0 0 .5.45h5.17a.5.5 0 0 0 .5-.45L15.94 8h-7.9Z"/></svg>'
        },
        530972(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15" fill="none"><path stroke="currentColor" d="M11 2 7.5 5 4 2" class="bracket-up"/><path stroke="currentColor" d="M4 13l3.5-3 3.5 3" class="bracket-down"/></svg>'
        },
        613304(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M20.53 3.73 14 9.33 7.47 3.73M7.47 24.27l6.53 -5.60 6.53 5.60"/></svg>'
        },
        484813(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M14 7v12.93l5.18-4.31.64.76-6.32 5.27-6.32-5.27.64-.76L13 19.93V7h1z"/></svg>'
        },
        189667(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M19.32 6H8.68A2.68 2.68 0 0 0 6 8.68V11h1V8.68C7 7.75 7.75 7 8.68 7h10.64c.93 0 1.68.75 1.68 1.68V11h1V8.68C22 7.2 20.8 6 19.32 6zM7 19.32c0 .93.75 1.68 1.68 1.68h10.64c.93 0 1.68-.75 1.68-1.68V17h1v2.32C22 20.8 20.8 22 19.32 22H8.68A2.68 2.68 0 0 1 6 19.32V17h1v2.32z"/></svg>'
        },
        687537(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="m7.47 9.33 6.53 -5.60L20.53 9.33M20.53 18.67l-6.53 5.60L7.47 18.67"/></svg>'
        },
        254989(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18 7h5v1h-2.01l-1.33 14.64a1.5 1.5 0 0 1-1.5 1.36H9.84a1.5 1.5 0 0 1-1.49-1.36L7.01 8H5V7h5V6c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v1Zm-6-2a1 1 0 0 0-1 1v1h6V6a1 1 0 0 0-1-1h-4ZM8.02 8l1.32 14.54a.5.5 0 0 0 .5.46h8.33a.5.5 0 0 0 .5-.46L19.99 8H8.02Z"/></svg>'
        },
        181042(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M13.5 6.35l6.32 5.27-.64.76L14 8.07V21h-1V8.07l-5.18 4.31-.64-.76 6.32-5.27z"/></svg>'
        },
        921905(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15"><circle fill="currentColor" cx="12.75" cy="7.5" r="1.25"/><circle fill="currentColor" cx="7.5" cy="7.5" r="1.25"/><circle fill="currentColor" cx="2.25" cy="7.5" r="1.25"/></svg>'
        },
        925313(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15"><path fill="currentColor" d="M11.83 8.88l-.66-.76L8 10.9V3H7v7.9L3.83 8.12l-.66.76 4.33 3.78 4.33-3.78z"/></svg>'
        },
        43727(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15" fill="none"><path fill="currentColor" d="M4.5 12A1.5 1.5 0 0 1 3 10.5V9H2v1.5A2.5 2.5 0 0 0 4.5 13h6a2.5 2.5 0 0 0 2.5-2.5V9h-1v1.5c0 .83-.67 1.5-1.5 1.5h-6z" class="bracket-up"/><path fill="currentColor" d="M4.5 3C3.67 3 3 3.67 3 4.5V6H2V4.5A2.5 2.5 0 0 1 4.5 2h6A2.5 2.5 0 0 1 13 4.5V6h-1V4.5c0-.83-.67-1.5-1.5-1.5h-6z" class="bracket-down"/></svg>'
        },
        75149(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15" fill="none"><path stroke="currentColor" d="m4 5 3.5-3L11 5" class="bracket-up"/><path stroke="currentColor" d="M11 10l-3.5 3L4 10" class="bracket-down"/></svg>'
        },
        860353(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15"><path fill="currentColor" d="M6.5 2a.5.5 0 0 0-.5.5V3h3v-.5a.5.5 0 0 0-.5-.5h-2ZM10 3h3v1h-1.05l-.86 8.65A1.5 1.5 0 0 1 9.59 14H5.4a1.5 1.5 0 0 1-1.49-1.35L3.05 4H2V3h3v-.5C5 1.67 5.67 1 6.5 1h2c.83 0 1.5.67 1.5 1.5V3ZM4.05 4l.86 8.55a.5.5 0 0 0 .5.45H9.6a.5.5 0 0 0 .5-.45L10.94 4h-6.9Z"/></svg>'
        },
        613918(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15"><path fill="currentColor" d="M11.83 6.12l-.66.76L8 4.1V12H7V4.1L3.83 6.88l-.66-.76L7.5 2.34l4.33 3.78z"/></svg>'
        },
        662155(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M7 14H5.5A1.5 1.5 0 0 1 4 12.5v-1A2.9 2.9 0 0 0 2.66 9l.18-.13A2.9 2.9 0 0 0 4 6.5V5.5C4 4.67 4.67 4 5.5 4H7V3H5.5A2.5 2.5 0 0 0 3 5.5V6.5a1.9 1.9 0 0 1-.77 1.58c-.42.32-.84.43-.85.44C1.3 8.54 1 8.65 1 9s.3.46.38.48c0 0 .43.12.85.44.4.3.77.8.77 1.58v1A2.5 2.5 0 0 0 5.5 15H7v-1Zm4-10h1.5c.83 0 1.5.67 1.5 1.5v1A2.9 2.9 0 0 0 15.34 9l-.18.13A2.9 2.9 0 0 0 14 11.5V12.5c0 .83-.67 1.5-1.5 1.5H11v1h1.5a2.5 2.5 0 0 0 2.5-2.5V11.5c0-.79.38-1.27.77-1.58.42-.32.84-.43.85-.44.08-.02.38-.13.38-.48s-.3-.46-.38-.48c0 0-.43-.12-.85-.44-.4-.3-.77-.8-.77-1.58v-1A2.5 2.5 0 0 0 12.5 3H11v1Z"/></svg>'
        },
        594113(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 15" width="15" height="15"><path fill="currentColor" d="M3.5 5.58c.24-.28.65-.3.92-.07L7.5 8.14l3.08-2.63a.65.65 0 1 1 .84.98L7.5 9.86 3.58 6.49a.65.65 0 0 1-.07-.91z"/></svg>'
        },
        682273(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 7" width="9" height="7"><path fill="currentColor" d="M.5 3.5L4 0v3h5v1H4v3z"/></svg>'
        },
        378156(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 7" width="9" height="7"><path fill="currentColor" d="M8.5 3.5L5 0v3H0v1h5v3z"/></svg>'
        },
        732039(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M7.83 3.92 12.28 9l-4.45 5.08-1.13-1L10.29 9l-3.6-4.09 1.14-.99Z"/></svg>'
        },
        121474(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 10H4V8.5h10V10Z"/></svg>'
        },
        549770(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M8.25 13.75v-9.5h1.5v9.5h-1.5Z"/><path fill="currentColor" d="M13.75 9.75h-9.5v-1.5h9.5v1.5Z"/></svg>'
        },
        247030(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14.5 8V3.5H10V2h6v6h-1.5Zm-11 2v4.5H8V16H2v-6h1.5Z"/></svg>'
        },
        573582(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M7.45 3.5 12.48 9l-5.03 5.49 1.1 1.01L14.52 9 8.55 2.49 7.45 3.5Z"/><path fill="currentColor" d="m3.93 5.99 2.58 3-2.58 3.02 1.14.98 3.42-4-3.42-3.98L3.93 6Z"/></svg>'
        },
        997834(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M10 6.38V8L6 5.5 10 3v1.85A5.25 5.25 0 1 1 3.75 10a.75.75 0 0 1 1.5 0A3.75 3.75 0 1 0 10 6.38Z"/></svg>'
        },
        33345(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M10.31 4.13 8.3 6.14a.5.5 0 1 1-.7-.7l2.13-2.12a3.5 3.5 0 1 1 4.95 4.95l-2.11 2.11a.51.51 0 1 1-.73-.72l2-2a2.5 2.5 0 0 0-3.53-3.53Zm-2.14 9.3 2.01-2a.5.5 0 0 1 .7.69l-2.13 2.12A3.5 3.5 0 0 1 3.8 9.29l2.11-2.11a.51.51 0 0 1 .72.72l-2 2a2.5 2.5 0 0 0 3.54 3.54ZM11 7.02a.49.49 0 0 0-.69 0L7.47 9.87a.49.49 0 0 0 .68.69l2.86-2.86a.49.49 0 0 0 0-.7Z"/></svg>'
        },
        673065(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm4-9.97L11.9 6 8.3 9.82 6.1 7.46 4.99 8.5 8.32 12 13 7.03Z"/></svg>'
        },
        400046(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM9 4c-.79 0-1.38.7-1.25 1.48l.67 4.03a.59.59 0 0 0 1.16 0l.67-4.03A1.27 1.27 0 0 0 9 4Zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>'
        },
        527219(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm1-12a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM8.5 9.5H7V8h3v6H8.5V9.5Z"/></svg>'
        },
        785995(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm-1-4a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm2.83-3.52c-.49.43-.97.85-1.06 1.52H8.26c.08-1.18.74-1.69 1.32-2.13.49-.38.92-.71.92-1.37C10.5 6.67 9.82 6 9 6s-1.5.67-1.5 1.5V8H6v-.5a3 3 0 1 1 6 0c0 .96-.6 1.48-1.17 1.98Z"/></svg>'
        },
        677010(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M15.08 5.75a5.07 5.07 0 0 1 7.17 7.17l-3.23 3.23-.7-.7 3.22-3.24a4.07 4.07 0 1 0-5.75-5.75l-3.23 3.23-.7-.71 3.22-3.23Zm-9.33 9.33a5.07 5.07 0 1 0 7.17 7.17l3.23-3.23-.7-.7-3.24 3.22a4.07 4.07 0 1 1-5.75-5.75l3.23-3.23-.71-.7-3.23 3.22Zm10.77-4.3-5.74 5.74.7.7 5.75-5.74-.71-.7Z"/></svg>'
        },
        824242(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M2.4 5.46a.8.8 0 0 1 1.14-.05L8 9.42l4.46-4.01a.8.8 0 0 1 1.08 1.18L8 11.58 2.47 6.59a.8.8 0 0 1-.06-1.13z"/></svg>'
        },
        43185(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" width="7" height="7"><path fill="currentColor" d="M3.5 7L7 4H4V0H3V4H0L3.5 7Z"/></svg>'
        },
        835550(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7 7" width="7" height="7"><path fill="currentColor" d="M3.5 0L0 3h3v4h1V3h3L3.5 0z"/></svg>'
        }
    }
]);