(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [71185, 80665], {
        193457(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => s
            });
            const s = {
                icon: "icon-I_BMSoWN",
                dropped: "dropped-I_BMSoWN"
            }
        },
        321079(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => s
            });
            const s = {
                positioner: "positioner-hBVkaP2P",
                noHorizontalShrink: "noHorizontalShrink-hBVkaP2P",
                noHorizontalGrow: "noHorizontalGrow-hBVkaP2P",
                noVerticalShrink: "noVerticalShrink-hBVkaP2P",
                noVerticalGrow: "noVerticalGrow-hBVkaP2P",
                invisible: "invisible-hBVkaP2P",
                portal: "portal-hBVkaP2P"
            }
        },
        727516(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                resolvePrimaryListingSymbol: () => l,
                resolveUnderlyingSymbol: () => a,
                snapshoter: () => r
            });
            var s = n(958409),
                o = n(44144);
            const i = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "logo", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol", "documents"]),
                r = (0, s.default)(() => (0, o.createSnapshoter)({
                    name: "basic-symbol-quotes",
                    fields: [...i]
                }));
            async function a(e) {
                const t = await r().getSnapshot(e, new Set(["underlying-symbol"]));
                if ("error" === t.status) return null;
                const n = t.values["underlying-symbol"];
                return n || null
            }
            async function l(e) {
                const t = await r().getSnapshot(e, new Set(["symbol-primaryname"]));
                if ("error" === t.status) return null;
                const n = t.values["symbol-primaryname"];
                return n && n !== e ? n : null
            }
        },
        44144(e, t, n) {
            "use strict";
            n.d(t, {
                createSnapshoter: () => i
            });
            var s = n(75894),
                o = n(252451);

            function i(e) {
                return new s.QuoteSessionSnapshoter({ ...e,
                    api: (0, o.getChartApi)()
                })
            }
        },
        390386(e, t, n) {
            "use strict";
            n.d(t, {
                showCommunityDialog: () => i
            });
            var s = n(178674),
                o = n(339502);

            function i(e) {
                (0, s.serviceOrNull)(o.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("community", e)
            }
        },
        981474(e, t, n) {
            "use strict";
            n.d(t, {
                showBondYieldCurveDialog: () => i
            });
            var s = n(178674),
                o = n(339502);

            function i(e) {
                (0, s.serviceOrNull)(o.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("yield-curve", e)
            }
        },
        919755(e, t, n) {
            "use strict";
            n.d(t, {
                showFinancialsDialog: () => r
            });
            var s = n(178674),
                o = n(339502),
                i = n(929046);

            function r(e) {
                (0, s.serviceOrNull)(o.PAGE_LAYOUT_SERVICE) ? .showAnalysisView(i.FINANCIALS_VIEW_ID, e)
            }
        },
        705984(e, t, n) {
            "use strict";
            n.d(t, {
                ForecastAction: () => m,
                createForecastAction: () => f
            });
            var s = n(93738),
                o = n(242936),
                i = n(935028),
                r = n(970049),
                a = n(178674),
                l = n(339502),
                c = n(222865),
                d = n(22597),
                u = n(926698),
                h = n.n(u),
                p = n(985475);
            class m extends d.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            (0, a.serviceOrNull)(l.PAGE_LAYOUT_SERVICE) ? .showAnalysisView(c.FORECAST_VIEW_ID)
                        }
                    })
                }
                static createAction() {
                    return (0, p.isForecastSupported)() ? new m : null
                }
                static checkAvailability(e) {
                    return Boolean(e)
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !m.checkAvailability(t.recommendation_mark)
                    }
                    return !0
                }
                constructor() {
                    const e = d.DialogAction._getActiveProSymbolQuotesProvider().requestedSymbol(),
                        t = e ? (0, o.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, r.appendEllipsis)(s.t(null, {
                            replace: {
                                symbol: t
                            }
                        }, n(450166))),
                        id: "ForecastDialog",
                        icon: h(),
                        category: i.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const a = d.DialogAction._getActiveProSymbolQuotesProvider().quotes();
                    this.update({
                        disabled: this._isDisabled(a)
                    }), this.updateExecute()
                }
            }

            function f(e) {
                const t = m.createAction();
                return null !== t && m.checkAvailability(e) ? t : null
            }
        },
        985475(e, t, n) {
            "use strict";
            n.d(t, {
                isForecastSupported: () => o
            });
            var s = n(762304);

            function o() {
                return !(0, s.isFeaturesetEnabled)("widget")
            }
        },
        222865(e, t, n) {
            "use strict";
            n.d(t, {
                FORECAST_VIEW_ID: () => s
            });
            const s = "forecast"
        },
        315301(e, t, n) {
            "use strict";
            n.d(t, {
                EconomyIndicatorsAction: () => m
            });
            var s = n(93738),
                o = n(935028),
                i = n(970049),
                r = n(22597),
                a = n(69810),
                l = n(178674),
                c = n(48580);
            const d = (0, n(881594).createServiceDescriptor)("EconomyIndicatorDialogService");
            var u = n(608996),
                h = n(112479);
            const p = (0, c.getLogger)("GlobalSearch.EconomyIndicatorsAction");
            class m extends r.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            const e = (0, l.serviceOrNull)(d);
                            null !== e ? e.show() : p.logWarn("Economy indicator dialog service is not registered, the dialog cannot be shown")
                        }
                    })
                }
                static createAction() {
                    return (0, h.isEconomyIndicatorsSupported)() ? new m : null
                }
                static checkAvailability(e, t) {
                    return Boolean(e && (0, u.isEconomicSymbol)(e) && t)
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !m.checkAvailability(t.type, t["financial-indicator-id"])
                    }
                    return !0
                }
                constructor() {
                    super({
                        label: (0, i.appendEllipsis)(s.t(null, {
                            context: "global_search_action"
                        }, n(134312))),
                        id: "EconomyIndicatorsDialog",
                        icon: n(674905),
                        category: o.GlobalSearchCategories.Function,
                        disabled: !0
                    }), this.update({
                        disabled: this._isDisabled((0, a.activeProSymbolQuotesProvider)().quotes())
                    }), this.updateExecute()
                }
            }
        },
        112479(e, t, n) {
            "use strict";
            n.d(t, {
                isEconomyIndicatorsSupported: () => o
            });
            var s = n(762304);

            function o() {
                return !(0, s.isFeaturesetEnabled)("widget")
            }
        },
        396492(e, t, n) {
            "use strict";
            n.d(t, {
                DEFAULT_TOOL_WIDGET_MENU_THEME: () => v,
                ToolWidgetMenu: () => _
            });
            var s = n(413274),
                o = n(779474),
                i = n(914487),
                r = n.n(i),
                a = n(375349),
                l = n(737769),
                c = n(420955),
                d = n(715639),
                u = n(180189),
                h = n(712480),
                p = n(830268),
                m = n(840297),
                f = n(762304),
                b = n(752033);
            const g = {
                    button: "button-z2WPFNXn",
                    hover: "hover-z2WPFNXn",
                    clicked: "clicked-z2WPFNXn",
                    accessible: "accessible-z2WPFNXn",
                    arrow: "arrow-z2WPFNXn",
                    arrowWrap: "arrowWrap-z2WPFNXn",
                    isOpened: "isOpened-z2WPFNXn",
                    menuCard: "menuCard-z2WPFNXn"
                },
                v = g;
            class _ extends o.PureComponent {
                render() {
                    const {
                        tag: e = "div",
                        id: t,
                        arrow: n,
                        content: o,
                        isDisabled: i,
                        isDrawer: a,
                        isShowTooltip: l,
                        title: u,
                        className: h,
                        hotKey: p,
                        theme: f,
                        drawerBreakpoint: b,
                        tabIndex: g,
                        isClicked: v
                    } = this.props, {
                        isOpened: _
                    } = this.state, C = r()(h, f.button, {
                        "apply-common-tooltip": l || !i,
                        [f.isDisabled]: i,
                        [f.isOpened]: _,
                        [f.clicked]: v
                    }), S = y(o) ? o({
                        isOpened: _
                    }) : o;
                    return "button" === e ? (0, s.jsxs)("button", {
                        type: "button",
                        id: t,
                        className: r()(C, f.accessible),
                        disabled: i,
                        onClick: this._handleClick,
                        title: u,
                        "data-tooltip-hotkey": p,
                        ref: this._handleWrapperRef,
                        onKeyDown: this._handleKeyDown,
                        tabIndex: g,
                        ...(0, d.filterDataProps)(this.props),
                        ...(0, d.filterAriaProps)(this.props),
                        children: [S, n && (0, s.jsx)("div", {
                            className: f.arrow,
                            children: (0, s.jsx)("div", {
                                className: f.arrowWrap,
                                children: (0, s.jsx)(c.ToolWidgetCaret, {
                                    dropped: _
                                })
                            })
                        }), this.state.isOpened && (b ? (0, s.jsx)(m.MatchMedia, {
                            rule: b,
                            children: e => this._renderContent(e)
                        }) : this._renderContent(a))]
                    }) : (0, s.jsxs)("div", {
                        id: t,
                        className: C,
                        onClick: i ? void 0 : this._handleClick,
                        title: u,
                        "data-tooltip-hotkey": p,
                        ref: this._handleWrapperRef,
                        "data-role": "button",
                        tabIndex: g,
                        onKeyDown: this._handleKeyDown,
                        "aria-haspopup": this.props["aria-haspopup"],
                        ...(0, d.filterDataProps)(this.props),
                        children: [S, n && (0, s.jsx)("div", {
                            className: f.arrow,
                            children: (0, s.jsx)("div", {
                                className: f.arrowWrap,
                                children: (0, s.jsx)(c.ToolWidgetCaret, {
                                    dropped: _
                                })
                            })
                        }), this.state.isOpened && (b ? (0, s.jsx)(m.MatchMedia, {
                            rule: b,
                            children: e => this._renderContent(e)
                        }) : this._renderContent(a))]
                    })
                }
                componentDidUpdate(e) {
                    !this.props.enableScrollCompensation && e.enableScrollCompensation && (this._destroyScrollCompensationObserver(), this.setState({
                        scrollCompensation: null
                    }))
                }
                componentWillUnmount() {
                    this._destroyScrollCompensationObserver()
                }
                close() {
                    this.props.menuReference ? .current ? .removeEventListener("popup-menu-close-event", this._onPopupCloseOnClick), this._handleToggleDropdown(!1)
                }
                focus() {
                    this._wrapperRef ? .focus()
                }
                update() {
                    null !== this._controller.current && this._controller.current.update()
                }
                _renderContent(e) {
                    const {
                        menuDataName: t,
                        minWidth: n,
                        menuClassName: o,
                        drawerClassName: i,
                        menuRole: a,
                        maxHeight: c,
                        drawerPosition: d = h.DrawerPosition.Bottom,
                        children: m,
                        noMomentumBasedScroll: b,
                        enableScrollCompensation: v
                    } = this.props, {
                        isOpened: _
                    } = this.state, C = {
                        horizontalMargin: this.props.horizontalMargin || 0,
                        verticalMargin: this.props.verticalMargin || 2,
                        verticalAttachEdge: this.props.verticalAttachEdge,
                        horizontalAttachEdge: this.props.horizontalAttachEdge,
                        verticalDropDirection: this.props.verticalDropDirection,
                        horizontalDropDirection: this.props.horizontalDropDirection,
                        matchButtonAndListboxWidths: this.props.matchButtonAndListboxWidths
                    }, S = Boolean(_ && e && d), w = y(m) ? m({
                        isDrawer: S
                    }) : m;
                    return S ? (0, s.jsx)(u.DrawerManager, {
                        children: (0, s.jsx)(h.Drawer, {
                            className: i,
                            reference: this.props.drawerReference,
                            onClose: this._handleClose,
                            position: d,
                            "data-name": t,
                            children: w
                        })
                    }) : (0, s.jsx)(l.PopupMenu, {
                        reference: this.props.menuReference,
                        scrollWrapReference: v ? this._handleScrollWrapRef : void 0,
                        role: a,
                        controller: this._controller,
                        closeOnClickOutside: this.props.closeOnClickOutside,
                        doNotCloseOn: this,
                        isOpened: _,
                        minWidth: n,
                        onClose: this._handleClose,
                        position: (0, p.getPopupPositioner)(this._wrapperRef, C),
                        className: r()(o, (0, f.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && g.menuCard),
                        maxHeight: c,
                        dataQaId: t,
                        tabIndex: "div" !== this.props.tag ? -1 : void 0,
                        onOpen: this._handleOpen,
                        onKeyDown: this.props.onMenuKeyDown,
                        onFocus: this._handleMenuFocus,
                        noMomentumBasedScroll: b,
                        children: v ? (0, s.jsx)("div", {
                            style: this.state.scrollCompensation ? {
                                marginInlineEnd: this.state.scrollCompensation
                            } : void 0,
                            children: w
                        }) : w
                    })
                }
                constructor(e) {
                    super(e), this._wrapperRef = null, this._scrollWrapRef = null, this._scrollCompensationObserver = null, this._controller = o.createRef(), this._onPopupCloseOnClick = e => {
                        "keyboard" === e.detail.clickType && this.focus()
                    }, this._handleMenuFocus = e => {
                        e.relatedTarget === this._wrapperRef && this.setState(e => ({ ...e,
                            isOpenedByButton: !0
                        })), this.props.onMenuFocus ? .(e)
                    }, this._handleWrapperRef = e => {
                        this._wrapperRef = e, this.props.reference && this.props.reference(e)
                    }, this._handleScrollWrapRef = e => {
                        this._scrollWrapRef = e, this._syncScrollCompensationObserver(), this._updateScrollCompensation()
                    }, this._syncScrollCompensationObserver = () => {
                        this._destroyScrollCompensationObserver(), this.props.enableScrollCompensation && null !== this._scrollWrapRef && (this._scrollCompensationObserver = new ResizeObserver(this._updateScrollCompensation), this._scrollCompensationObserver.observe(this._scrollWrapRef))
                    }, this._destroyScrollCompensationObserver = () => {
                        null !== this._scrollCompensationObserver && (this._scrollCompensationObserver.disconnect(), this._scrollCompensationObserver = null)
                    }, this._updateScrollCompensation = () => {
                        if (null === this._scrollWrapRef) return void this.setState({
                            scrollCompensation: null
                        });
                        const e = this._scrollWrapRef.offsetWidth - this._scrollWrapRef.clientWidth,
                            t = e > 0 ? -e + "px" : null;
                        this.setState({
                            scrollCompensation: t
                        })
                    }, this._handleOpen = () => {
                        "div" !== this.props.tag && (this.setState(e => ({ ...e,
                            isOpenedByButton: !1
                        })), this.props.menuReference ? .current ? .addEventListener("popup-menu-close-event", this._onPopupCloseOnClick), this._controller.current ? .focus())
                    }, this._handleClick = e => {
                        e.target instanceof Node && e.currentTarget.contains(e.target) && (this._handleToggleDropdown(void 0, (0, b.isKeyboardClick)(e)), this.props.onClick && this.props.onClick(e, !this.state.isOpened))
                    }, this._handleToggleDropdown = (e, t = !1) => {
                        const {
                            onClose: n,
                            onOpen: s
                        } = this.props, {
                            isOpened: o
                        } = this.state, i = "boolean" == typeof e ? e : !o;
                        this.setState({
                            isOpened: i,
                            shouldReturnFocus: !!i && t
                        }), i && s && s(), !i && n && n()
                    }, this._handleClose = () => {
                        this.close()
                    }, this._handleKeyDown = e => {
                        const {
                            orientation: t = "horizontal"
                        } = this.props;
                        if (e.defaultPrevented) return;
                        if (!(e.target instanceof Node)) return;
                        const n = (0, a.hashFromEvent)(e);
                        if (e.currentTarget.contains(e.target)) switch (n) {
                            case 40:
                                if ("div" === this.props.tag || "horizontal" !== t) return;
                                if (this.state.isOpened) return;
                                e.preventDefault(), this._handleToggleDropdown(!0, !0);
                                break;
                            case 27:
                                if (!this.state.isOpened || !this.props.closeOnEsc) return;
                                e.preventDefault(), e.stopPropagation(), this._handleToggleDropdown(!1)
                        } else {
                            if ("div" === this.props.tag) return;
                            switch (n) {
                                case 27:
                                    {
                                        e.preventDefault();
                                        const {
                                            shouldReturnFocus: t,
                                            isOpenedByButton: n
                                        } = this.state;this._handleToggleDropdown(!1),
                                        t && n && this._wrapperRef ? .focus();
                                        break
                                    }
                            }
                        }
                    }, this.state = {
                        isOpened: !1,
                        shouldReturnFocus: !1,
                        isOpenedByButton: !1,
                        scrollCompensation: null
                    }
                }
            }

            function y(e) {
                return "function" == typeof e
            }
            _.defaultProps = {
                arrow: !0,
                closeOnClickOutside: !0,
                theme: g
            }
        },
        420955(e, t, n) {
            "use strict";
            n.d(t, {
                ToolWidgetCaret: () => d
            });
            var s = n(413274),
                o = (n(779474), n(914487)),
                i = n.n(o),
                r = n(867481),
                a = n(193457),
                l = n(67291),
                c = n.n(l);

            function d(e) {
                const {
                    dropped: t,
                    className: n
                } = e;
                return (0, s.jsx)(r.Icon, {
                    className: i()(n, a.default.icon, {
                        [a.default.dropped]: t
                    }),
                    icon: c()
                })
            }
        },
        180255(e, t, n) {
            "use strict";
            n.d(t, {
                ToolWidgetMenuSummary: () => a
            });
            var s = n(413274),
                o = (n(779474), n(914487)),
                i = n.n(o);
            const r = "title-nfkGm7NG";

            function a(e) {
                return (0, s.jsx)("div", {
                    className: i()(e.className, r),
                    children: e.children
                })
            }
        },
        646817(e, t, n) {
            "use strict";
            n.d(t, {
                debounceHideTooltip: () => l,
                showTooltip: () => u
            });
            var s = n(547851),
                o = n(156824),
                i = n(642266),
                r = n.n(i),
                a = n(93738);
            const l = (0, s.default)(c, 1500);

            function c() {
                document.removeEventListener("scroll", c), document.removeEventListener("touchstart", c), document.removeEventListener("mouseout", c), (0, o.hide)()
            }
            const d = 400;

            function u(e, t = {}) {
                const {
                    initialDelay: s = d,
                    leaveOnMouseOut: i,
                    withoutThumbsupIcon: l,
                    text: u = a.t(null, void 0, n(447150))
                } = t;
                (0, o.showOnElement)(e, {
                    below: !0,
                    tooltipDelay: s,
                    content: {
                        type: "html",
                        data: `${u}${l?"":` <span style="vertical-align: middle;">${r()}</span>`}`
                    }
                }), document.addEventListener("scroll", c), document.addEventListener("touchstart", c), i || document.addEventListener("mouseout", c)
            }
        },
        235832(e, t, n) {
            "use strict";
            n.d(t, {
                Badge: () => l
            });
            var s = n(413274),
                o = (n(779474), n(914487)),
                i = n.n(o);
            const r = {
                badge: "badge-x4UVZabM",
                hasChildren: "hasChildren-x4UVZabM",
                content: "content-x4UVZabM",
                slot: "slot-x4UVZabM",
                xsmall: "xsmall-x4UVZabM",
                small: "small-x4UVZabM",
                medium: "medium-x4UVZabM",
                large: "large-x4UVZabM",
                xlarge: "xlarge-x4UVZabM",
                xxlarge: "xxlarge-x4UVZabM"
            };

            function a({
                href: e,
                onClick: t,
                reference: n,
                ...o
            }) {
                return e ? (0, s.jsx)("a", {
                    href: e,
                    onClick: t,
                    target: "_blank",
                    ref: n,
                    ...o
                }) : t ? (0, s.jsx)("button", {
                    onClick: t,
                    ref: n,
                    ...o
                }) : (0, s.jsx)("span", {
                    ref: n,
                    ...o
                })
            }

            function l({
                className: e,
                size: t,
                leftSlot: n,
                rightSlot: o,
                children: l,
                ...c
            }) {
                const d = i()(e, r.badge, t && r[t], l && r.hasChildren);
                return (0, s.jsxs)(a, {
                    className: d,
                    ...c,
                    children: [n && (0, s.jsx)("div", {
                        className: r.slot,
                        children: n
                    }), l && (0, s.jsx)("span", {
                        className: r.content,
                        children: l
                    }), o && (0, s.jsx)("div", {
                        className: r.slot,
                        children: o
                    })]
                })
            }
        },
        944739(e, t, n) {
            "use strict";
            n.d(t, {
                BadgeSize: () => s
            });
            var s = function(e) {
                return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e
            }({})
        },
        21596(e, t, n) {
            "use strict";
            n.d(t, {
                useHasOverflow: () => r
            });
            var s = n(779474);

            function o(e, t = "x") {
                const n = "y" === t || "both" === t,
                    s = ("x" === t || "both" === t) && e.scrollWidth > e.clientWidth,
                    o = n && e.scrollHeight > e.clientHeight;
                return s || o
            }

            function i(e, t = "x") {
                if (o(e, t)) return !0;
                for (const n of Array.from(e.children))
                    if (n instanceof HTMLElement && (o(n, t) || i(n, t))) return !0;
                return !1
            }

            function r(e, t) {
                const n = t ? .direction ? ? "x",
                    r = t ? .scope ? ? "self";
                return (0, s.useCallback)(() => {
                    const t = e.current;
                    if (!t) return !1;
                    switch (r) {
                        case "self":
                            return o(t, n);
                        case "children":
                            return function(e, t = "x") {
                                for (const n of Array.from(e.children))
                                    if (n instanceof HTMLElement && o(n, t)) return !0;
                                return !1
                            }(t, n);
                        case "deep":
                            return i(t, n)
                    }
                }, [e, n, r])
            }
        },
        698752(e, t, n) {
            "use strict";
            n.d(t, {
                useSegmentedBehavior: () => c
            });
            var s = n(779474),
                o = n(580149),
                i = n(839537),
                r = n(732630),
                a = n(628904);

            function l(e) {
                return void 0 !== e.id ? e.id : e.value
            }

            function c(e) {
                const {
                    items: t,
                    isRtl: n,
                    isActive: c,
                    onActivate: d
                } = e, {
                    isHighlighted: u,
                    highlight: h,
                    setItemRef: p
                } = function(e, t, n = !0) {
                    const [o, i] = (0, a.useRefsMap)(), r = (0, s.useCallback)((e, t) => i(e)(t), [i]), c = Math.max(0, e.findIndex(t)), [d, u] = (0, s.useState)(() => l(e[c]));
                    (0, s.useEffect)(() => {
                        const t = e[c];
                        u(t ? l(t) : void 0)
                    }, [e, t, c]);
                    const h = (0,
                            s.useCallback)(e => l(e) === d, [d]),
                        p = (0, s.useCallback)((e, t) => {
                            const n = () => {
                                const t = o.current.get(e);
                                t && t !== document.activeElement && t.focus()
                            };
                            "number" == typeof t ? setTimeout(n, t) : n()
                        }, []),
                        m = (0, s.useCallback)((e, t) => {
                            if (u(l(e)), n) {
                                const n = l(e);
                                void 0 !== n && p(n, t)
                            }
                        }, [p, n]);
                    return {
                        highlightedId: d,
                        isHighlighted: h,
                        highlight: m,
                        focusItem: p,
                        setItemRef: r
                    }
                }(t, c, !0), m = (0, s.useCallback)(e => {
                    e.disabled || (d(e), u(e) || h(e))
                }, [d, u, h]), f = (0, i.useTabsKeyboardNavigation)({
                    activationType: r.TabsActivationType.Manual,
                    orientation: r.TabsOrientation.Horizontal,
                    isRtl: () => n,
                    items: t,
                    isHighlighted: u,
                    onHighlight: h,
                    onActivate: m,
                    loop: !0,
                    preventDefaultIfHandled: !0,
                    stopPropagationIfHandled: !1
                });
                return {
                    containerProps: (0, s.useMemo)(() => ({
                        onKeyDown: f
                    }), [f]),
                    getItemProps: (0, s.useCallback)(e => ({
                        tabIndex: u(e) ? 0 : -1,
                        disabled: e.disabled,
                        onFocus: () => h(e),
                        onClick: () => m(e),
                        ref: (0, o.mergeRefs)([e.ref, t => {
                            void 0 !== e.id ? p(e.id, t) : p(e.value, t)
                        }])
                    }), [u, h, m, p])
                }
            }
        },
        647375(e, t, n) {
            "use strict";
            n.d(t, {
                SegmentedControl: () => E
            });
            var s = n(413274),
                o = n(779474),
                i = n(756067),
                r = n(77080),
                a = n(21596),
                l = n(190276),
                c = n(652832),
                d = n(914487),
                u = n.n(d);
            const h = {
                    xsmall: "xsmall-Wsyc2cnT",
                    small: "small-Wsyc2cnT",
                    medium: "medium-Wsyc2cnT",
                    segmentedControlBase: "segmentedControlBase-Wsyc2cnT",
                    disabled: "disabled-Wsyc2cnT",
                    checked: "checked-Wsyc2cnT",
                    surface: "surface-Wsyc2cnT"
                },
                p = (0, o.forwardRef)(function(e, t) {
                    const {
                        children: n,
                        size: o,
                        active: i,
                        onClick: r,
                        onMouseEnter: a,
                        onMouseLeave: l,
                        tabIndex: c,
                        onFocus: d,
                        onBlur: p,
                        role: m,
                        id: f,
                        ariaLabel: b,
                        ariaChecked: g,
                        ariaControls: v,
                        ariaSelected: _,
                        disabled: y,
                        dataQaId: C
                    } = e;
                    return (0, s.jsxs)("button", {
                        type: "button",
                        ref: t,
                        onClick: y ? void 0 : r,
                        onMouseEnter: a,
                        onMouseLeave: l,
                        onFocus: d,
                        onBlur: p,
                        tabIndex: c ? ? (y ? -1 : void 0),
                        role: m,
                        id: f,
                        className: u()(h.segmentedControlBase, o && h[o], i && h.checked, y && h.disabled),
                        "aria-disabled": y,
                        "aria-label": b,
                        "aria-checked": g,
                        "aria-controls": v,
                        "aria-selected": _,
                        "data-qa-id": C,
                        children: [(0, s.jsx)("span", {
                            className: u()(h.surface, i && h.checked),
                            "data-segmented-checked-surface": i || void 0
                        }), n]
                    })
                }),
                m = "contentWrap-_X6UjuEd",
                f = "disabled-_X6UjuEd",
                b = "contentOnly-_X6UjuEd",
                g = "gridCenterAll-_X6UjuEd",
                v = "startCol-_X6UjuEd",
                _ = "content-_X6UjuEd",
                y = "endCol-_X6UjuEd",
                C = "gridCenterOnly-_X6UjuEd",
                S = "startOverlay-_X6UjuEd",
                w = "endOverlay-_X6UjuEd",
                x = "hasStart-_X6UjuEd",
                O = "contentCenter-_X6UjuEd",
                k = (0, o.forwardRef)(function(e, t) {
                    const {
                        startSlot: n,
                        endSlot: o,
                        children: i,
                        alignContentCenter: r,
                        contentRef: a,
                        ellipsis: l = !0,
                        disabled: c,
                        ...d
                    } = e, h = !!n || !!o, k = h ? r ? g : C : b, E = r ? v : S, A = r ? y : w;
                    return (0, s.jsx)(p, {
                        ref: t,
                        ...d,
                        disabled: c,
                        children: (0, s.jsxs)("span", {
                            className: u()(m, k, c && f),
                            children: [h && n && (0, s.jsx)("span", {
                                className: E,
                                children: n
                            }), (0, s.jsx)("span", {
                                ref: a,
                                className: u()(_, !h && O),
                                children: i
                            }), h && o && (0, s.jsx)("span", {
                                className: u()(A, !!n && x),
                                children: o
                            })]
                        })
                    })
                }),
                E = (0, o.forwardRef)(function(e, t) {
                    const {
                        active: n,
                        onClick: d,
                        size: u,
                        iconOnly: h,
                        alignContentCenter: p,
                        id: m,
                        role: f,
                        tabIndex: b,
                        onFocus: g,
                        ariaSelected: v,
                        ariaChecked: _,
                        ariaControls: y,
                        disabled: C,
                        ariaLabel: S,
                        tooltip: w,
                        startSlot: x,
                        endSlot: O,
                        children: E,
                        dataQaId: A
                    } = e, [D, M] = (0, o.useState)(!1), [R, I] = (0, o.useState)(null), P = (0, o.useId)(), F = (0,
                        o.useRef)(null), N = (0, o.useRef)(null), T = (0, c.useMergedRefs)([N, t]), W = (0, a.useHasOverflow)(F, {
                        direction: "x",
                        scope: "self"
                    }), z = (0, o.useCallback)(() => "string" == typeof w ? {
                        content: w
                    } : w ? .content ? {
                        content: w.content,
                        endSlot: w.tooltipEndSlot,
                        placement: w.placement
                    } : !h && W() ? {
                        content: (0, l.getTextForTooltip)(E)
                    } : {
                        content: void 0
                    }, [w, E, h, W]);
                    (0, o.useLayoutEffect)(() => {
                        if (!D) return void I(null);
                        const e = z();
                        I(e.content ? e : null)
                    }, [D, z]);
                    const L = (0, o.useCallback)(e => M(e), []),
                        j = (0, o.useCallback)(e => {
                            g ? .(e), e.currentTarget.matches ? .(":focus-visible") && L(!0)
                        }, [g, L]),
                        B = (0, o.useCallback)(() => L(!1), [L]),
                        U = (0, o.useCallback)(() => {
                            i.mobiletouch || L(!0)
                        }, [L]),
                        V = (0, o.useCallback)(() => L(!1), [L]),
                        H = (0, o.useCallback)(() => {
                            L(!1), d ? .()
                        }, [d, L]);
                    return (0, s.jsxs)(s.Fragment, {
                        children: [(0, s.jsx)(r.TooltipStateless, {
                            id: P,
                            content: R ? .content,
                            endSlot: R ? .endSlot,
                            placement: R ? .placement,
                            open: !!R,
                            anchor: N,
                            onClose: V
                        }), (0, s.jsx)(k, {
                            ref: T,
                            id: m,
                            size: u,
                            active: n,
                            role: f,
                            onClick: H,
                            onMouseEnter: U,
                            onMouseLeave: V,
                            tabIndex: b,
                            onFocus: j,
                            onBlur: B,
                            startSlot: x,
                            endSlot: O,
                            alignContentCenter: p,
                            contentRef: F,
                            ellipsis: !0,
                            ariaSelected: v,
                            ariaChecked: _,
                            ariaControls: y,
                            disabled: C,
                            ariaLabel: S,
                            dataQaId: A,
                            children: E
                        })]
                    })
                })
        },
        407699(e, t, n) {
            "use strict";
            n.d(t, {
                SegmentedControlsContainer: () => h
            });
            var s = n(413274),
                o = n(779474),
                i = n(914487),
                r = n.n(i),
                a = n(809436);
            const l = parseFloat(a["motion-duration-200"]),
                c = a["motion-curve-in-out-strong"];
            var d = n(921261);
            const u = {
                xsmall: "xsmall-O9cSv1MO",
                small: "small-O9cSv1MO",
                medium: "medium-O9cSv1MO",
                segmentedControlsScope: "segmentedControlsScope-O9cSv1MO",
                segmentedControls: "segmentedControls-O9cSv1MO",
                iconOnly: "iconOnly-O9cSv1MO",
                shrink: "shrink-O9cSv1MO"
            };

            function h(e) {
                const {
                    columns: t,
                    iconOnly: n,
                    shrink: i,
                    children: a,
                    dataQaId: h,
                    size: p,
                    onKeyDown: m,
                    role: f,
                    ariaLabel: b,
                    ariaLabelledby: g,
                    ariaOrientation: v
                } = e;
                const _ = {
                        "--ui-lib-in-segmentedControls-columns": t
                    },
                    y = (0, o.useRef)(null),
                    C = (0, o.useRef)(null),
                    S = (0, o.useRef)(null);
                return (0, d.useIsomorphicLayoutEffect)(() => {
                    const e = y.current ? .querySelector("[data-segmented-checked-surface]") ? ? null,
                        t = C.current;
                    if (e === t) return;
                    const n = S.current;
                    C.current = e, S.current = null, null !== t && null !== e && (!0 === e.parentElement ? .contains(n) ? function(e, t) {
                        const n = t.getBoundingClientRect();
                        if (0 === n.width || "function" != typeof e.getAnimations) return;
                        e.getAnimations().forEach(e => e.cancel());
                        const s = e.getBoundingClientRect();
                        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || 0 === s.width || 0 === s.height) return;
                        const o = n.width / s.width,
                            i = n.height / s.height,
                            r = {
                                duration: l,
                                easing: c
                            };
                        if (e.animate([{
                                transform: `translate(${n.left-s.left}px, ${n.top-s.top}px) scale(${o}, ${i})`
                            }, {
                                transform: "none"
                            }], r), 1 === o && 1 === i) return;
                        const a = parseFloat(window.getComputedStyle(e).borderTopLeftRadius),
                            d = Array.from({
                                length: 9
                            }, (e, t) => {
                                const n = t / 8;
                                return {
                                    offset: n,
                                    borderRadius: `${a/(o+(1-o)*n)}px / ${a/(i+(1-i)*n)}px`
                                }
                            });
                        e.animate(d, r)
                    }(e, t) : function(e, t) {
                        if ("function" == typeof e.getAnimations)
                            for (const n of [e, e.parentElement, t.parentElement]) n ? .getAnimations().forEach(e => e.cancel())
                    }(e, t))
                }), (0, s.jsx)("div", {
                    className: u.segmentedControlsScope,
                    children: (0, s.jsx)("div", {
                        ref: y,
                        className: r()(u.segmentedControls, n && u.iconOnly, i && u.shrink, p && u[p]),
                        style: _,
                        "data-qa-id": h,
                        onKeyDown: m,
                        onPointerDown: function(e) {
                            S.current = e.target instanceof Node ? e.target : null
                        },
                        role: f,
                        "aria-label": b,
                        "aria-labelledby": g,
                        "aria-orientation": v,
                        children: a
                    })
                })
            }
        },
        260846(e, t, n) {
            "use strict";
            n.d(t, {
                SegmentedTabs: () => c
            });
            var s = n(413274),
                o = n(779474),
                i = n(407699),
                r = n(647375),
                a = n(557721),
                l = n(698752);

            function c(e) {
                const {
                    items: t,
                    isRtl: n,
                    dataQaId: c,
                    size: d = a.SegmentedControlSize.Medium,
                    iconOnly: u,
                    alignContentCenter: h = !0,
                    columns: p,
                    shrink: m = !1,
                    onActivate: f,
                    isActive: b,
                    ariaLabel: g,
                    ariaLabelledby: v
                } = e, {
                    containerProps: _,
                    getItemProps: y
                } = (0, l.useSegmentedBehavior)({
                    items: t,
                    isRtl: n,
                    isActive: b,
                    onActivate: f
                }), C = (0, o.useCallback)(e => e.tabpanelId, []), S = (0, o.useCallback)(e => e.ariaLabel, []), {
                    containerAria: w,
                    getItemAria: x
                } = function(e) {
                    const {
                        isActive: t,
                        getItemAriaControls: n,
                        getItemAriaLabel: s,
                        ariaLabel: i,
                        ariaLabelledby: r,
                        orientation: a = "horizontal"
                    } = e;
                    return {
                        containerAria: (0, o.useMemo)(() => ({
                            role: "tablist",
                            "aria-label": i,
                            "aria-labelledby": r,
                            "aria-orientation": a
                        }), [i, r, a]),
                        getItemAria: (0, o.useCallback)(e => ({
                            role: "tab",
                            "aria-selected": t(e),
                            "aria-controls": n(e),
                            "aria-label": s ? .(e)
                        }), [t, n, s])
                    }
                }({
                    isActive: b,
                    getItemAriaControls: C,
                    getItemAriaLabel: S,
                    ariaLabel: g,
                    ariaLabelledby: v
                }), O = (0, o.useMemo)(() => t.map(e => {
                    const t = x(e);
                    return (0, s.jsx)(r.SegmentedControl, {
                        id: e.id,
                        size: d,
                        iconOnly: u,
                        alignContentCenter: h,
                        active: b(e),
                        startSlot: e.startSlot,
                        endSlot: e.endSlot,
                        tooltip: e.tooltip,
                        children: e.children,
                        dataQaId: e.dataQaId,
                        ...y(e),
                        role: t.role,
                        ariaSelected: t["aria-selected"],
                        ariaControls: t["aria-controls"],
                        ariaLabel: t["aria-label"]
                    }, e.id)
                }), [t, b, d, u, h, y, x]);
                return (0, s.jsx)(i.SegmentedControlsContainer, {
                    columns: p,
                    iconOnly: u,
                    shrink: m,
                    dataQaId: c,
                    onKeyDown: _.onKeyDown,
                    role: w.role,
                    ariaLabel: w["aria-label"],
                    ariaLabelledby: w["aria-labelledby"],
                    ariaOrientation: w["aria-orientation"],
                    size: d,
                    children: O
                })
            }
        },
        557721(e, t, n) {
            "use strict";
            n.d(t, {
                SegmentedControlSize: () => s
            });
            var s = function(e) {
                return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e
            }({})
        },
        75894(e, t, n) {
            "use strict";
            n.d(t, {
                QuoteSessionSnapshoter: () => u
            });
            var s = n(722938),
                o = n(102352),
                i = n(946073),
                r = n(826408),
                a = n(77564),
                l = n(663472),
                c = n(567146);
            const d = new Map([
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
            class u {
                getSnapshotSync(e, t) {
                    const n = u.cache.get(e);
                    return n && this._isSnapshotReady(n, {
                        fields: t,
                        timestamp: null
                    }) ? n : null
                }
                getSnapshotsForAllSync(e, t) {
                    return e.map(e => this.getSnapshotSync(e, t))
                }
                getSnapshot(e, t, n) {
                    const s = n ? .signal ? ? null,
                        o = n ? .freshness,
                        a = void 0 !== o ? Date.now() - o : null;
                    return new Promise((n, o) => {
                        if (s && s.aborted) throw (0, i.createAbortError)();
                        const l = () => {
                                this._onSymbolData.unsubscribe(this, c), o((0, i.createAbortError)())
                            },
                            c = (o = e) => {
                                if (o !== e) return;
                                const i = u.cache.get(e);
                                i && this._isSnapshotReady(i, {
                                    timestamp: a,
                                    symbol: e,
                                    fields: t
                                }) && (this._onSymbolData.unsubscribe(this, c), s ? .removeEventListener("abort", l), n(i))
                            };
                        if (!(() => {
                                const s = u.cache.get(e);
                                if (!s) return !1;
                                const o = (0,
                                    r.ensureNotNull)(u.cache.getTimes(e));
                                return !!this._isSnapshotReady(s, {
                                    fields: t,
                                    symbol: e,
                                    timestamp: a,
                                    times: o
                                }) && (n(s), !0)
                            })() && (s ? .addEventListener("abort", l, {
                                once: !0
                            }), this._onSymbolData.subscribe(this, c), !this._incomplete.has(e))) {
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
                getSnapshotsForAll(e, t, n) {
                    return Promise.all(e.map(e => this.getSnapshot(e, t, n)))
                }
                static relax(e) {
                    return e
                }
                static isSuccess(e) {
                    return "error" !== e.status
                }
                static hasAllFields(e, t) {
                    for (const n of Array.from(t))
                        if (!e.hasOwnProperty(n)) return !1;
                    return !0
                }
                _isSnapshotReady(e, t) {
                    const {
                        fields: n,
                        timestamp: s,
                        times: o,
                        symbol: i
                    } = t;
                    return "error" === e.status || (null !== s && o ? this._isAllFieldsUpToDate(e, o, n, s) : null !== s && i ? this._isAllFieldsUpdated(e, i, n) : this._hasAllFields(e, n))
                }
                _isAllFieldsUpdated(e, t, n) {
                    if ("error" === e.status) return !0;
                    const s = this._updatedFields.get(t);
                    if (!s || !s.size) return !1;
                    for (const e of Array.from(n))
                        if (!s.has(e)) return !1;
                    return !0
                }
                _hasAllFields(e, t) {
                    return u.hasAllFields(e.values, Array.from(t))
                }
                _isAllFieldsUpToDate(e, t, n, s) {
                    if ("error" === e.status) return !0;
                    if (!t) return !1;
                    for (const e of Array.from(n)) {
                        const n = t.get(e);
                        if (!t.has(e) || void 0 === n) return !1;
                        if (n < s) return !1
                    }
                    return !0
                }
                _handleConnected() {
                    if (this._fields.size > 0) {
                        const e = [...this._fields].flatMap(e => {
                            const t = d.get(e);
                            return null !== t ? t ? ? e : []
                        });
                        this._session.quoteSetFields(e)
                    }
                    this._incomplete.size > 0 && this._session.quoteAddSymbols([...this._incomplete])
                }
                _handleCompleteData(e) {
                    const t = u.cache.get(e) ? ? {
                        symbolname: e,
                        status: "ok",
                        values: {}
                    };
                    u.cache.update(t, this._fields, !0), this._updatedFields.set(e, this._fields), this._session.quoteRemoveSymbols([e]), this._incomplete.delete(e), this._onSymbolData.fire(e)
                }
                _handleSymbolData(e) {
                    (0, a.normalizeUpdateMode)(e.values), u.cache.update(e, this._fields, !1);
                    const t = e.symbolname,
                        n = (0, r.ensureDefined)(this._updatedFields.get(t)),
                        s = new Set(n);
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
                        }, 0 === e.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: t = l.QuoteSession
                    } = e;
                    this._fields = new Set(e.fields), this._session = new t(e.api, ["snapshoter", e.name, (0, o.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
            }
            u.cache = c.QUOTE_FIELDS_CACHE
        },
        997874(e, t, n) {
            "use strict";
            n.d(t, {
                isRtl: () => s.isRtl
            });
            n(803718);
            var s = n(965735)
        },
        67291(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 8" width="16" height="8"><path fill="currentColor" d="M0 1.475l7.396 6.04.596.485.593-.49L16 1.39 14.807 0 7.393 6.122 8.58 6.12 1.186.08z"/></svg>'
        },
        926698(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M15 25h-1v-2h1zm0-4h-1v-2h1zm8-8h-1V9.707l-7.463 7.463-5-4-4.683 4.684-.708-.707 5.317-5.317 5 4L21.293 9H18V8h5zm-8 0h-1v-2h1zm0-4h-1V7h1zm0-4h-1V3h1z"/></svg>'
        },
        674905(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M4.5 22h-1v-3h1zm3 0h-1v-6h1zm3 0h-1v-8h1zm3 0h-1v-6h1zm3 0h-1v-4h1zm3 0h-1v-6h1zm3 0h-1v-8h1zm-.146-14.146-4.586 4.586a2.5 2.5 0 0 1-3.536 0l-3.171-3.172a1.5 1.5 0 0 0-2.122 0l-4.585 4.586-.708-.707L8.232 8.56a2.5 2.5 0 0 1 3.536 0l3.172 3.171a1.5 1.5 0 0 0 2.12 0l4.587-4.586z"/></svg>'
        }
    }
]);