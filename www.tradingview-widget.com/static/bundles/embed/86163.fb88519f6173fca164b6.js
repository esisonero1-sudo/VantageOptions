(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [41328, 86163], {
        853336(e, t) {
            var i, n, a;
            n = [t], i = function(e) {
                "use strict";

                function t(e) {
                    if (Array.isArray(e)) {
                        for (var t = 0, i = Array(e.length); t < e.length; t++) i[t] = e[t];
                        return i
                    }
                    return Array.from(e)
                }
                Object.defineProperty(e, "__esModule", {
                    value: !0
                });
                var i = !1;
                if ("undefined" != typeof window) {
                    var n = {
                        get passive() {
                            i = !0
                        }
                    };
                    window.addEventListener("testPassive", null, n), window.removeEventListener("testPassive", null, n)
                }
                var a = "undefined" != typeof window && window.navigator && window.navigator.platform && /iP(ad|hone|od)/.test(window.navigator.platform),
                    s = [],
                    o = !1,
                    l = -1,
                    r = void 0,
                    d = void 0,
                    u = function(e) {
                        return s.some(function(t) {
                            return !(!t.options.allowTouchMove || !t.options.allowTouchMove(e))
                        })
                    },
                    c = function(e) {
                        var t = e || window.event;
                        return !!u(t.target) || 1 < t.touches.length || (t.preventDefault && t.preventDefault(), !1)
                    },
                    h = function() {
                        setTimeout(function() {
                            void 0 !== d && (document.body.style.paddingRight = d, d = void 0), void 0 !== r && (document.body.style.overflow = r, r = void 0)
                        })
                    };
                e.disableBodyScroll = function(e, n) {
                    if (a) {
                        if (!e) return void console.error("disableBodyScroll unsuccessful - targetElement must be provided when calling disableBodyScroll on IOS devices.");
                        if (e && !s.some(function(t) {
                                return t.targetElement === e
                            })) {
                            var h = {
                                targetElement: e,
                                options: n || {}
                            };
                            s = [].concat(t(s), [h]), e.ontouchstart = function(e) {
                                1 === e.targetTouches.length && (l = e.targetTouches[0].clientY)
                            }, e.ontouchmove = function(t) {
                                var i, n, a, s;
                                1 === t.targetTouches.length && (n = e, s = (i = t).targetTouches[0].clientY - l, !u(i.target) && (n && 0 === n.scrollTop && 0 < s || (a = n) && a.scrollHeight - a.scrollTop <= a.clientHeight && s < 0 ? c(i) : i.stopPropagation()))
                            }, o || (document.addEventListener("touchmove", c, i ? {
                                passive: !1
                            } : void 0), o = !0)
                        }
                    } else {
                        m = n, setTimeout(function() {
                            if (void 0 === d) {
                                var e = !!m && !0 === m.reserveScrollBarGap,
                                    t = window.innerWidth - document.documentElement.clientWidth;
                                e && 0 < t && (d = document.body.style.paddingRight, document.body.style.paddingRight = t + "px")
                            }
                            void 0 === r && (r = document.body.style.overflow, document.body.style.overflow = "hidden")
                        });
                        var v = {
                            targetElement: e,
                            options: n || {}
                        };
                        s = [].concat(t(s), [v])
                    }
                    var m
                }, e.clearAllBodyScrollLocks = function() {
                    a ? (s.forEach(function(e) {
                        e.targetElement.ontouchstart = null, e.targetElement.ontouchmove = null
                    }), o && (document.removeEventListener("touchmove", c, i ? {
                        passive: !1
                    } : void 0), o = !1), s = [], l = -1) : (h(), s = [])
                }, e.enableBodyScroll = function(e) {
                    if (a) {
                        if (!e) return void console.error("enableBodyScroll unsuccessful - targetElement must be provided when calling enableBodyScroll on IOS devices.");
                        e.ontouchstart = null, e.ontouchmove = null, s = s.filter(function(t) {
                            return t.targetElement !== e
                        }), o && 0 === s.length && (document.removeEventListener("touchmove", c, i ? {
                            passive: !1
                        } : void 0), o = !1)
                    } else 1 === s.length && s[0].targetElement === e ? (h(), s = []) : s = s.filter(function(t) {
                        return t.targetElement !== e
                    })
                }
            }, void 0 === (a = "function" == typeof i ? i.apply(t, n) : i) || (e.exports = a)
        },
        914487(e, t) {
            var i;
            ! function() {
                "use strict";
                var n = {}.hasOwnProperty;

                function a() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var i = arguments[t];
                        if (i) {
                            var s = typeof i;
                            if ("string" === s || "number" === s) e.push(i);
                            else if (Array.isArray(i) && i.length) {
                                var o = a.apply(null, i);
                                o && e.push(o)
                            } else if ("object" === s)
                                for (var l in i) n.call(i, l) && i[l] && e.push(l)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (a.default = a, e.exports = a) : void 0 === (i = function() {
                    return a
                }.apply(t, [])) || (e.exports = i)
            }()
        },
        113971(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => n
            });
            const n = {
                emojiWrap: "emojiWrap-q9fUdP9D",
                emoji: "emoji-q9fUdP9D",
                tooltipEmoji: "tooltipEmoji-q9fUdP9D",
                tooltipEmojiWrap: "tooltipEmojiWrap-q9fUdP9D"
            }
        },
        84681(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => n
            });
            const n = {
                "icon-wrapper": "icon-wrapper-a2PlGdL1",
                "with-link": "with-link-a2PlGdL1",
                "with-tooltip": "with-tooltip-a2PlGdL1",
                "no-active-state": "no-active-state-a2PlGdL1"
            }
        },
        960664(e, t, i) {
            "use strict";
            i.d(t, {
                getBaseToolSet: () => ld
            });
            var n = i(762304),
                a = i(413274),
                s = i(779474),
                o = i(742986),
                l = i(221896),
                r = i(914487),
                d = i.n(r),
                u = i(867481),
                c = i(514362),
                h = i(93738),
                v = i(23132),
                m = i(638418),
                p = i(790885),
                f = i(959391),
                g = i(222230);
            class b extends s.PureComponent {
                render() {
                    const {
                        className: e,
                        icon: t,
                        hint: i,
                        text: n,
                        isDisabled: s,
                        isActive: o,
                        onClick: l,
                        onClickArg: r,
                        ...d
                    } = this.props;
                    return (0, a.jsx)(g.ToolbarButton, { ...d,
                        icon: t,
                        text: n,
                        tooltip: i,
                        isDisabled: s,
                        isActive: o,
                        isGrouped: !0,
                        onClick: this._handleClick,
                        className: e
                    })
                }
                constructor(...e) {
                    super(...e), this._handleClick = () => {
                        const {
                            onClick: e,
                            onClickArg: t
                        } = this.props;
                        e && e(t)
                    }
                }
            }
            var x = i(927113),
                w = i(282880),
                C = i(840297),
                S = i(850423),
                y = i(512350),
                _ = i(102793),
                T = i(208756),
                M = i(341456),
                I = i(696896),
                A = i(375349),
                k = i(653868),
                H = i(342126);

            function F(e) {
                const {
                    orientation: t,
                    onKeyDown: i,
                    ...n
                } = e;
                return (0, a.jsx)("div", { ...n,
                    role: "radiogroup",
                    "aria-orientation": t,
                    onKeyDown: (0, I.createSafeMulticastEventHandler)(function(e) {
                        if (e.defaultPrevented) return;
                        if (!(document.activeElement instanceof HTMLElement)) return;
                        const i = (0, A.hashFromEvent)(e);
                        if ("vertical" !== t && 38 !== i && 40 !== i) return;
                        if ("vertical" === t && 37 !== i && 39 !== i) return;
                        const n = (a = e.currentTarget, Array.from(a.querySelectorAll('[role="radio"]:not([disabled]):not([aria-disabled="true" i])')).filter((0, H.createScopedVisibleElementFilter)(a))).sort(k.navigationOrderComparator);
                        var a;
                        if (0 === n.length) return;
                        const s = n.indexOf(document.activeElement);
                        if (-1 === s) return;
                        e.preventDefault();
                        const o = () => {
                                const e = (s + n.length - 1) % n.length;
                                n[s].dispatchEvent(new CustomEvent("roving-tabindex:secondary-element")), n[e].dispatchEvent(new CustomEvent("roving-tabindex:main-element")), n[e].focus()
                            },
                            l = () => {
                                const e = (s + n.length + 1) % n.length;
                                n[s].dispatchEvent(new CustomEvent("roving-tabindex:secondary-element")), n[e].dispatchEvent(new CustomEvent("roving-tabindex:main-element")), n[e].focus()
                            };
                        switch (i) {
                            case 38:
                                "vertical" !== t && o();
                                break;
                            case 40:
                                "vertical" !== t && l();
                                break;
                            case 37:
                                "vertical" === t && o();
                                break;
                            case 39:
                                "vertical" === t && l()
                        }
                    }, i)
                })
            }
            var E = i(713186),
                j = i(448797),
                N = i(953641),
                L = i(57909),
                R = i(738316),
                V = i(488915),
                B = i(284586),
                O = i(235832),
                D = i(944739),
                P = i(63470),
                z = i(770513);
            const Z = "button-tBSqohxx",
                W = "group-tBSqohxx",
                U = "menu-tBSqohxx",
                q = "betaBadge-tBSqohxx",
                K = "newBadge-tBSqohxx",
                Q = "label-tBSqohxx",
                G = "container-tBSqohxx",
                Y = "newView-tBSqohxx",
                $ = "desktop-tBSqohxx";

            function J(e) {
                const {
                    id: t,
                    icon: i,
                    name: n,
                    isBetaStyle: o,
                    isNewStyle: l,
                    isSelected: r,
                    isDisabled: d,
                    isFavorite: u,
                    isFavoritingAllowed: c,
                    solutionId: h,
                    onClick: m,
                    onClickFavorite: p,
                    ...f
                } = e, g = (0, s.useCallback)(() => p(t), [p, t]), b = (0, s.useCallback)(() => m(t), [m, t]), x = h ? (0, a.jsx)(V.ContextAction, {
                    hideIfNoHover: !0,
                    role: "gridcell",
                    children: (0, a.jsx)(z.MenuItemSolutionButton, {
                        solutionId: h
                    })
                }, "solution") : null, w = (x ? 1 : 0) + (c ? 1 : 0);
                return (0, a.jsx)(L.MenuItem, { ...f,
                    role: "row",
                    ariaLevel: 1,
                    size: B.ListItemSize.Large,
                    ariaSelected: r,
                    selected: r,
                    disabled: d,
                    ariaLabel: n,
                    onClick: b,
                    leftSlot: i ? (0, a.jsx)(N.SvgIconListItemPart, {
                        iconSvg: i
                    }) : null,
                    rightSlot: [x, c && (0, a.jsx)(V.ContextAction, {
                        hideIfNoHover: !u,
                        role: "gridcell",
                        children: (0, a.jsx)(R.FavoriteIconButton, {
                            isFavorite: !!u,
                            onClick: g
                        })
                    }, "favorite")],
                    title: (0, a.jsxs)("div", {
                        role: "gridcell",
                        "aria-colspan": 3 - w,
                        className: Q,
                        children: [n, o && (0, a.jsx)(O.Badge, {
                            className: q,
                            size: D.BadgeSize.XSmall,
                            children: "BETA"
                        }), l && (0, a.jsx)(P.BadgeNew, {
                            className: K
                        })]
                    }),
                    "data-value": v.STYLE_SHORT_NAMES[t],
                    "data-role": "menuitem",
                    dataQaId: "chart-style-menu-item"
                })
            }
            var X = i(834188),
                ee = i(694805),
                te = i(669569),
                ie = i(802774);
            const ne = {
                    [ie.ChartStyle.Bar]: te.solutionIds.BAR_CHARTS,
                    [ie.ChartStyle.Candle]: te.solutionIds.CANDLES_CHARTS,
                    [ie.ChartStyle.HollowCandle]: te.solutionIds.HOLLOW_CANDLES_CHARTS,
                    [ie.ChartStyle.VolCandle]: te.solutionIds.VOLUME_CANDLES,
                    [ie.ChartStyle.Line]: te.solutionIds.LINE_CHARTS,
                    [ie.ChartStyle.LineWithMarkers]: te.solutionIds.LINE_WITH_MARKERS_CHARTS,
                    [ie.ChartStyle.Stepline]: te.solutionIds.STEP_LINE_CHARTS,
                    [ie.ChartStyle.Area]: te.solutionIds.AREA_CHARTS,
                    [ie.ChartStyle.HLCArea]: te.solutionIds.HLC_AREA,
                    [ie.ChartStyle.Baseline]: te.solutionIds.BASELINE,
                    [ie.ChartStyle.Column]: te.solutionIds.COLUMNS,
                    [ie.ChartStyle.HiLo]: te.solutionIds.HIGH_LOW,
                    [ie.ChartStyle.VolFootprint]: te.solutionIds.VOLUME_FOOTPRINT,
                    [ie.ChartStyle.TPO]: te.solutionIds.TIME_PRICE_OPPORTUNITIES_CHARTS,
                    [ie.ChartStyle.SVP]: te.solutionIds.SESSION_VOLUME_PROFILE_CHARTS,
                    [ie.ChartStyle.HeikinAshi]: te.solutionIds.HEIKIN_ASHI,
                    [ie.ChartStyle.Renko]: te.solutionIds.RENKO,
                    [ie.ChartStyle.LineBreak]: te.solutionIds.LINE_BREAK,
                    [ie.ChartStyle.Kagi]: te.solutionIds.KAGI,
                    [ie.ChartStyle.PnF]: te.solutionIds.PNF,
                    [ie.ChartStyle.Range]: te.solutionIds.CUSTOM_RANGE_BARS,
                    [ie.ChartStyle.HLCBars]: void 0
                },
                ae = (0, _.registryContextType)();

            function se(e) {
                return !o.linking.supportedChartStyles.value() ? .includes(e)
            }
            const oe = "ITEMS_DIVIDER",
                le = [
                    [v.ChartStyle.Bar, v.ChartStyle.Candle, v.ChartStyle.HollowCandle, v.ChartStyle.VolCandle, v.ChartStyle.HLCBars],
                    [v.ChartStyle.Line, v.ChartStyle.LineWithMarkers, v.ChartStyle.Stepline],
                    [v.ChartStyle.Area, v.ChartStyle.HLCArea, v.ChartStyle.Baseline],
                    [v.ChartStyle.Column, v.ChartStyle.HiLo],
                    [v.ChartStyle.VolFootprint, v.ChartStyle.TPO, v.ChartStyle.SVP],
                    [v.ChartStyle.HeikinAshi, v.ChartStyle.Renko, v.ChartStyle.LineBreak, v.ChartStyle.Kagi, v.ChartStyle.PnF, v.ChartStyle.Range]
                ],
                re = new Set([]),
                de = new Set([]);
            class ue extends s.PureComponent {
                componentDidMount() {
                    const {
                        chartWidgetCollection: e,
                        favoriteChartStylesService: t
                    } = this.context;
                    e.activeChartStyle.subscribe(this._handleChangeStyle),
                        t.getOnChange().subscribe(this, this._handleChangeSettings), o.linking.supportedChartStyles.subscribe(this._boundForceUpdate)
                }
                componentWillUnmount() {
                    const {
                        chartWidgetCollection: e,
                        favoriteChartStylesService: t
                    } = this.context;
                    e.activeChartStyle.unsubscribe(this._handleChangeStyle), t.getOnChange().unsubscribe(this, this._handleChangeSettings), o.linking.supportedChartStyles.unsubscribe(this._boundForceUpdate)
                }
                render() {
                    const {
                        isShownQuicks: e,
                        displayMode: t = x.DisplayMode.Full,
                        id: s
                    } = this.props, {
                        activeStyle: o,
                        favorites: l,
                        styles: r,
                        lastSelectedNotFavorite: c
                    } = this.state, g = t !== x.DisplayMode.Small && e && 0 !== l.length, w = [...l];
                    w.includes(o) ? void 0 !== c && w.push(c) : w.push(o);
                    const y = g && w.length > 1;
                    return (0, a.jsx)(C.MatchMedia, {
                        rule: S.DialogBreakpoints.TabletSmall,
                        children: e => {
                            const t = r.map((t, i) => t === oe ? this._renderDivider(`separator-${i}`) : this._renderPopupMenuItem(t, t === o, e));
                            return (0, a.jsxs)(f.ToolWidgetRowWrap, {
                                id: s,
                                children: [y && (0, a.jsx)(F, {
                                    orientation: "horizontal",
                                    className: W,
                                    children: w.map((e, t) => (0, a.jsx)(b, {
                                        role: "radio",
                                        className: Z,
                                        icon: m.SERIES_ICONS[e],
                                        "aria-checked": g && o === e,
                                        isActive: g && o === e,
                                        isDisabled: se(e),
                                        hint: (0, M.getTranslatedChartStyleName)(e),
                                        onClick: g ? this._handleQuickClick : void 0,
                                        onClickArg: e,
                                        "data-value": v.STYLE_SHORT_NAMES[e]
                                    }, t))
                                }), (0, a.jsx)(p.ToolbarMenuButton, {
                                    arrow: Boolean(y),
                                    content: y ? void 0 : (0, a.jsx)(f.ToolWidgetRowWrap, {
                                        children: (0, a.jsx)(u.Icon, {
                                            icon: m.SERIES_ICONS[o]
                                        })
                                    }),
                                    tooltip: y ? h.t(null, void 0, i(833934)) : (0, M.getTranslatedChartStyleName)(o),
                                    className: U,
                                    isDrawer: e,
                                    onClick: this._trackClick,
                                    enableScrollCompensation: (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus"),
                                    menuRole: "treegrid",
                                    children: (0, a.jsx)("div", {
                                        className: d()(G, (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && Y, !e && $),
                                        children: t
                                    })
                                })]
                            })
                        }
                    })
                }
                _renderDivider(e) {
                    return (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, a.jsx)(c.DividerListItem, {
                        role: "separator"
                    }, e) : (0, a.jsx)(w.PopupMenuSeparator, {}, e)
                }
                _renderPopupMenuItem(e, t, i) {
                    const {
                        isFavoritingAllowed: s
                    } = this.props, o = this._isStyleFavorited(e), l = (0, n.isFeaturesetEnabled)("widget") ? void 0 : ne[e];
                    return (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, a.jsx)(J, {
                        id: e,
                        name: (0, M.getTranslatedChartStyleName)(e),
                        icon: m.SERIES_ICONS[e],
                        isDisabled: se(e),
                        isSelected: t,
                        isFavorite: o,
                        isBetaStyle: de.has(e),
                        isNewStyle: re.has(e),
                        isFavoritingAllowed: s,
                        solutionId: l,
                        onClick: this._handleSelectStyle,
                        onClickFavorite: this._handleClickFavorite,
                        "aria-selected": t
                    }, `chart-type-${e}`) : (0, a.jsx)(E.AccessibleMenuItem, {
                        role: "row",
                        theme: i ? y.multilineLabelWithIconAndToolboxTheme : void 0,
                        icon: m.SERIES_ICONS[e],
                        isActive: t,
                        "aria-selected": t,
                        isDisabled: se(e),
                        label: (0, a.jsxs)("div", {
                            className: Q,
                            children: [(0, M.getTranslatedChartStyleName)(e) || "", de.has(e) && (0, a.jsx)(O.Badge, {
                                className: q,
                                size: D.BadgeSize.XSmall,
                                children: "BETA"
                            }), re.has(e) && (0, a.jsx)(P.BadgeNew, {
                                className: K
                            }), l && (0, a.jsx)(V.ContextAction, {
                                hideIfNoHover: !0,
                                children: (0, a.jsx)(z.MenuItemSolutionButton, {
                                    solutionId: l
                                })
                            })]
                        }),
                        onClick: this._handleSelectStyle,
                        onClickArg: e,
                        showToolboxOnHover: !o,
                        showToolboxOnFocus: !0,
                        toolbox: s && (0, a.jsx)(j.MenuFavoriteButton, {
                            isActive: t,
                            isFilled: o,
                            onClick: () => this._handleClickFavorite(e)
                        }),
                        "data-value": v.STYLE_SHORT_NAMES[e]
                    }, `chart-type-${e}`)
                }
                _handleChangeSettings(e) {
                    this.setState({
                        lastSelectedNotFavorite: void 0,
                        favorites: e
                    })
                }
                _isStyleFavorited(e) {
                    return -1 !== this.state.favorites.indexOf(e)
                }
                _handleAddFavorite(e) {
                    const {
                        favorites: t
                    } = this.state, {
                        favoriteChartStylesService: i
                    } = this.context;
                    i.set([...t, e])
                }
                _handleRemoveFavorite(e) {
                    const {
                        favorites: t
                    } = this.state, {
                        favoriteChartStylesService: i
                    } = this.context;
                    i.set(t.filter(t => t !== e))
                }
                _trackClick() {
                    (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.ChartStyle)
                }
                constructor(e, t) {
                    super(e, t), this._handleChangeStyle = e => {
                        const {
                            favorites: t,
                            lastSelectedNotFavorite: i,
                            activeStyle: n
                        } = this.state;
                        this.setState({
                            activeStyle: e,
                            lastSelectedNotFavorite: t.includes(n) ? i : n
                        })
                    }, this._handleSelectStyle = e => {
                        const {
                            chartWidgetCollection: t
                        } = this.context;
                        e !== t.activeChartStyle.value() && t.setChartStyleToWidget(e)
                    }, this._handleClickFavorite = e => {
                        this._isStyleFavorited(e) ? this._handleRemoveFavorite(e) : this._handleAddFavorite(e)
                    }, this._boundForceUpdate = () => {
                        this.forceUpdate()
                    }, this._handleQuickClick = e => {
                        this._handleSelectStyle(e), this._trackClick()
                    }, (0, _.validateRegistry)(t, {
                        chartWidgetCollection: l.any.isRequired,
                        favoriteChartStylesService: l.any.isRequired
                    });
                    const {
                        chartWidgetCollection: i,
                        favoriteChartStylesService: n
                    } = t, a = i.activeChartStyle.value(), s = n.get(), o = new Set((0, T.allChartStyles)());
                    this.state = {
                        activeStyle: a,
                        favorites: s,
                        styles: le.reduce((e, t) => {
                            const i = t.filter(e => o.has(e));
                            return i.length && (e.length && i.unshift(oe), e.push(...i)), e
                        }, [])
                    }
                }
            }
            ue.contextType = ae;
            var ce = i(321436),
                he = i(117746),
                ve = i(752033),
                me = i(672270),
                pe = i.n(me);
            const fe = (0, _.registryContextType)();
            class ge extends s.PureComponent {
                componentDidMount() {
                    this._compareDialogRenderer ? .visible().subscribe(this._updateState)
                }
                componentWillUnmount() {
                    this._compareDialogRenderer ? .visible().unsubscribe(this._updateState)
                }
                render() {
                    const {
                        isActive: e
                    } = this.state;
                    return (0, a.jsx)(ce.ToolbarCollapsibleButton, { ...this.props,
                        icon: pe(),
                        isOpened: e,
                        onClick: this._handleClick,
                        collapseWhen: [x.DisplayMode.Full, x.DisplayMode.Medium, x.DisplayMode.Small],
                        tooltip: h.t(null, {
                            context: "toolbar_compare_symbols_tooltip"
                        }, i(873820)),
                        "aria-haspopup": "dialog"
                    })
                }
                constructor(e, t) {
                    super(e, t), this._updateState = e => {
                        this.setState({
                            isActive: e
                        })
                    }, this._handleClick = e => {
                        (0, he.trackEvent)(he.CategoryList.GUI, he.EventList.ChartHeaderToolbar, he.LabelList.Compare), (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.Compare), this._compareDialogRenderer ? .show({
                            shouldReturnFocus: (0, ve.isKeyboardClick)(e)
                        })
                    }, (0, _.validateRegistry)(t, {
                        chartWidgetCollection: l.any.isRequired
                    }), this.state = {
                        isActive: !1
                    }, this._compareDialogRenderer = this.context.chartWidgetCollection.getCompareDialogRenderer()
                }
            }
            ge.contextType = fe;
            var be = i(344611),
                xe = i(826408),
                we = i(185810),
                Ce = i(805712),
                Se = i(235976),
                ye = i(180255),
                _e = i(712480),
                Te = i(508956),
                Me = i(408586),
                Ie = i(157481),
                Ae = i(461165);
            class ke {
                destroy() {
                    this._studyTemplates.getOnChange().unsubscribe(this, this._handleTemplatesChange), this._recentStudyTemplatesService ? .getOnChange().unsubscribe(this, this._handleRecentsChange)
                }
                state() {
                    return this._state.readonly()
                }
                getSortedFavoritesStudyTemplates(e) {
                    return e.filter(e => null !== e.favorite_date).sort((e, t) => null !== e.favorite_date && null !== t.favorite_date && e.favorite_date > t.favorite_date ? 1 : -1)
                }
                getValidRecents(e) {
                    const t = e.reduce((e, t) => (e[t.id] = t, e), {});
                    return this._state.value().recents.map(e => t[e]).filter(e => void 0 !== e)
                }
                _setState(e) {
                    this._state.setValue({ ...this._state.value(),
                        ...e
                    })
                }
                _handleTemplatesChange() {
                    this._setState({
                        studyTemplatesList: this._studyTemplates.list()
                    })
                }
                _handleRecentsChange() {
                    this._setState({
                        recents: this._recentStudyTemplatesService ? .get() || []
                    })
                }
                _removeFavoriteTemplate(e, t) {
                    const i = t ? this._saveLoadBackend.favorStandardStudyTemplate : this._saveLoadBackend.favorStudyTemplate;
                    this._replaceOldFavoriteStudyTemplate(e, null, t), window.is_authenticated && i(e, !1)
                }
                _addFavoriteTemplate(e, t) {
                    const i = this.getSortedFavoritesStudyTemplates(this._state.value().studyTemplatesList),
                        n = i.length ? i[i.length - 1].favorite_date : 0,
                        a = window.is_authenticated ? Date.now() : n + 1,
                        s = t ? this._saveLoadBackend.favorStandardStudyTemplate : this._saveLoadBackend.favorStudyTemplate;
                    this._replaceOldFavoriteStudyTemplate(e, a, t), window.is_authenticated && s(e, !0)
                }
                _replaceOldFavoriteStudyTemplate(e, t, i) {
                    const n = this._state.value().studyTemplatesList.map(n => n.id === e && n.is_default === i ? { ...n,
                        favorite_date: t
                    } : n);
                    this._setState({
                        studyTemplatesList: n
                    })
                }
                constructor(e, t, a, s) {
                    this._isFavoriteEnabled = (0, n.isFeaturesetEnabled)("items_favoriting"), this.handleFavorTemplate = e => {
                        if (!this._isFavoriteEnabled) return;
                        const {
                            id: t,
                            is_default: i,
                            favorite_date: n
                        } = e;
                        null !== n ? this._removeFavoriteTemplate(t, i) : this._addFavoriteTemplate(t, i)
                    }, this.handleDropdownOpen = () => {
                        window.is_authenticated && (this._setState({
                            isLoading: !0
                        }), this._studyTemplates.invalidate(), this._studyTemplates.refreshStudyTemplateList(() => this._setState({
                            isLoading: !1
                        })))
                    }, this.handleApplyTemplate = (e, t) => {
                        this._studyTemplates.applyTemplate(e.name, t), this._recentStudyTemplatesService && this._recentStudyTemplatesService.add(e.id)
                    }, this.handleRemoveTemplate = (e, t, i) => {
                        this._studyTemplates.deleteStudyTemplate(e.name, t, i)
                    }, this.handleSaveTemplate = e => {
                        const t = this._chartWidgetCollection.activeChartWidget.value().model();
                        Promise.all([i.e(66741), i.e(3785), i.e(57817), i.e(63082), i.e(96066), i.e(61068), i.e(54562), i.e(77271), i.e(27611), i.e(94079), i.e(47361), i.e(88804), i.e(92543), i.e(88913), i.e(47285), i.e(71126), i.e(56438), i.e(12028), i.e(76467), i.e(46066)]).then(i.bind(i, 468312)).then(i => {
                            new i.StudyTemplateSaver({
                                controller: t,
                                saveLoadBackend: this._saveLoadBackend,
                                onSave: (e, t) => {
                                    t && this._recentStudyTemplatesService ? .add(t), this._studyTemplates.setList(e)
                                }
                            }).show(e)
                        })
                    }, this._studyTemplates = e, this._saveLoadBackend = t, this._chartWidgetCollection = a, this._recentStudyTemplatesService = s;
                    const o = this._recentStudyTemplatesService ? .get() || [],
                        l = this._studyTemplates.list();
                    this._state = new Ae.WatchedValue({
                        isLoading: !1,
                        studyTemplatesList: l,
                        recents: o
                    }), this._studyTemplates.getOnChange().subscribe(this, this._handleTemplatesChange), this._recentStudyTemplatesService ? .getOnChange().subscribe(this, this._handleRecentsChange), this._studyTemplates.refreshStudyTemplateList()
                }
            }
            var He = i(843493);
            const Fe = "item-hBfrc9OQ",
                Ee = "last-hBfrc9OQ";

            function je(e) {
                return (0, a.jsx)(s.Fragment, {
                    children: e.favorites.map((t, i, n) => (0, a.jsx)(He.FavoriteItem, {
                        item: t,
                        onApply: e.onTemplateSelect,
                        className: d()(Fe, i === n.length - 1 && Ee),
                        dataQaId: "favorite-indicator-template"
                    }, t.name))
                })
            }
            var Ne = i(820619),
                Le = i(10119),
                Re = i(22503);

            function Ve(e) {
                return e.info.localizedName || h.t(e.info.name, {
                    context: "study"
                }, i(884693))
            }
            var Be = i(441035),
                Oe = i(260846),
                De = i(557721),
                Pe = i(306895),
                ze = i(308278),
                Ze = i(997874),
                We = i(448232),
                Ue = i(566159),
                qe = i(482514);
            async function Ke(e) {
                (await Promise.all([i.e(78930), i.e(3785), i.e(57817), i.e(54562), i.e(22375), i.e(91953), i.e(54523), i.e(63457), i.e(76229), i.e(13050), i.e(83957), i.e(93256), i.e(14439), i.e(84196), i.e(56438), i.e(41387), i.e(29765)]).then(i.bind(i, 90904))).IndicatorTemplatesDialogRenderer.getInstance().show({
                    model: e
                })
            }
            var Qe = i(835936),
                Ge = i(647698);
            const Ye = "description-_tEJJmo1";

            function $e(e) {
                return (0, a.jsx)("div", {
                    className: d()(Ye, e.className),
                    children: e.children
                })
            }
            var Je = i(802603),
                Xe = i(631548),
                et = i(914301);
            const tt = "labelRow-tfawYCHE",
                it = "toolbox-tfawYCHE",
                nt = "description-tfawYCHE",
                at = "descriptionTabletSmall-tfawYCHE",
                st = "item-tfawYCHE",
                ot = "titleItem-tfawYCHE",
                lt = "remove-tfawYCHE",
                rt = "active-tfawYCHE",
                dt = "titleItemTabletSmall-tfawYCHE",
                ut = "itemTabletSmall-tfawYCHE",
                ct = "itemLabelTabletSmall-tfawYCHE",
                ht = "wrap-tfawYCHE";
            const vt = (0, Xe.mergeThemes)(Ne.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    labelRow: tt,
                    toolbox: it,
                    item: ot
                }),
                mt = (0, Xe.mergeThemes)(Ne.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    labelRow: tt,
                    toolbox: it,
                    item: dt
                }),
                pt = (0, Xe.mergeThemes)(Ne.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    item: st
                }),
                ft = (0, Xe.mergeThemes)(Ne.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    item: ut
                });

            function gt(e) {
                const {
                    role: t,
                    className: i,
                    item: n,
                    description: o,
                    favorite: l,
                    isFavoritingAllowed: r,
                    isTabletSmall: u,
                    onApply: c,
                    onRemove: h,
                    onFavor: v,
                    isActive: m,
                    descriptionDataName: p,
                    ...f
                } = e, g = f, [b, x] = (0, Je.useHoverDeprecated)(), w = u ? mt : vt, C = u ? ft : pt, S = (0, s.useCallback)(() => c(n), [c, n]), y = (0, s.useCallback)(e => h(n, e), [h, n]), _ = (0, s.useCallback)(() => {
                    v && v(n)
                }, [v, n]);
                return (0, a.jsxs)("div", { ...x,
                    ...g,
                    className: d()(i, ht),
                    children: [(0, a.jsx)(E.AccessibleMenuItem, {
                        role: t,
                        theme: w,
                        label: (0, a.jsx)(et.LeadingEmojiText, {
                            text: n.name
                        }),
                        labelRowClassName: d()(u && ct),
                        showToolboxOnHover: !l && !b,
                        showToolboxOnFocus: !0,
                        onClick: S,
                        isActive: m,
                        toolbox: (0, a.jsxs)(s.Fragment, {
                            children: [!n.isDefault && (0, a.jsx)(Ge.MenuRemoveButton, {
                                hidden: !Qe.touch && !b,
                                onClick: y,
                                className: d()(lt, m && rt)
                            }, "remove"), Boolean(v) && r && (0, a.jsx)(j.MenuFavoriteButton, {
                                isFilled: Boolean(l),
                                onClick: _
                            }, "favorite")]
                        })
                    }), o && (0, a.jsx)(Ne.PopupMenuItem, {
                        theme: C,
                        label: (0, a.jsx)($e, {
                            className: d()(nt, u && at),
                            children: o
                        }),
                        onClick: S,
                        isActive: m,
                        "data-name": p
                    })]
                })
            }
            var bt = i(50071),
                xt = i(581512),
                wt = i(462704),
                Ct = i.n(wt);

            function St(e) {
                const {
                    item: t,
                    onFavor: o,
                    onApply: l,
                    onRemove: r,
                    isRemovable: d,
                    isFavorable: u,
                    isFavorite: c,
                    isTabletSmall: v,
                    ...m
                } = e, p = t.meta_info, f = p ? (0, xt.getStudyTemplateDescString)(p.indicators) : void 0, g = (d ? 1 : 0) + (u ? 1 : 0), b = (0, s.useCallback)(() => o ? .(t), [o, t]), x = (0, s.useCallback)(e => r ? .(t, e), [r, t]), w = (0, s.useCallback)(() => l(t), [l, t]);
                return (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, a.jsx)(L.MenuItem, { ...m,
                    role: "row",
                    onClick: w,
                    ariaLevel: 2,
                    rightSlot: function() {
                        if (!u && !d) return null;
                        return [d && (0, a.jsx)(V.ContextAction, {
                            hideIfNoHover: !0,
                            role: "gridcell",
                            children: (0, a.jsx)(bt.IconButton, {
                                role: "button",
                                onClick: x,
                                title: h.t(null, {
                                    context: "header toolbar indicator templates menu item"
                                }, i(393273)),
                                icon: Ct(),
                                dataQaId: "remove-indicator-template-button"
                            })
                        }, "remove"), u && (0, a.jsx)(V.ContextAction, {
                            hideIfNoHover: !c,
                            role: "gridcell",
                            children: (0, a.jsx)(R.FavoriteIconButton, {
                                isFavorite: !!c,
                                onClick: b
                            })
                        }, "favorite")]
                    }(),
                    ariaLabel: t.name,
                    description: f,
                    ellipsis: !1,
                    title: (0, a.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": 3 - g,
                        children: (0, a.jsx)(et.LeadingEmojiText, {
                            text: t.name
                        })
                    }),
                    "data-role": "menuitem",
                    dataQaId: t.name
                }) : (0, a.jsx)(gt, { ...e,
                    role: "row",
                    isFavoritingAllowed: u,
                    favorite: c,
                    description: f,
                    item: { ...t,
                        isDefault: t.is_default
                    },
                    "data-name": t.name,
                    "data-id": t.id
                })
            }
            const yt = {
                    wrap: "wrap-ish6SMh8",
                    titleWrap: "titleWrap-ish6SMh8",
                    indicators: "indicators-ish6SMh8",
                    title: "title-ish6SMh8",
                    icon: "icon-ish6SMh8",
                    text: "text-ish6SMh8",
                    titleTabletSmall: "titleTabletSmall-ish6SMh8",
                    labelRow: "labelRow-ish6SMh8",
                    label: "label-ish6SMh8"
                },
                _t = (0, Xe.mergeThemes)(Ne.DEFAULT_POPUP_MENU_ITEM_THEME, yt);

            function Tt(e) {
                const {
                    onClick: t,
                    isTabletSmall: i,
                    className: s,
                    icon: o,
                    title: l,
                    ...r
                } = e;
                return (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, a.jsx)(L.MenuItem, { ...r,
                    role: "row",
                    onClick: () => t(),
                    leftSlot: o ? (0, a.jsx)(N.SvgIconListItemPart, {
                        iconSvg: o
                    }) : null,
                    title: (0, a.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": 3,
                        children: l
                    }),
                    ariaLabel: l,
                    ariaLevel: 1,
                    "data-role": "menuitem",
                    dataQaId: "indicators-action-menu-item"
                }) : (0, a.jsx)(E.AccessibleMenuItem, { ...r,
                    role: "row",
                    theme: _t,
                    className: d()(s, yt.wrap),
                    label: (0, a.jsx)("div", {
                        className: yt.titleWrap,
                        children: (0, a.jsxs)("div", {
                            className: d()(yt.title, i && yt.titleTabletSmall),
                            children: [(0, a.jsx)(u.Icon, {
                                className: yt.icon,
                                icon: o
                            }), (0, a.jsx)("div", {
                                className: yt.text,
                                children: l
                            })]
                        })
                    }),
                    onClick: t
                })
            }
            var Mt = i(258551),
                It = i(187119);
            const At = "accessible-bMdRMzvK";

            function kt(e) {
                const {
                    className: t,
                    ...i
                } = e, [n, s] = (0, Mt.useRovingTabindexElement)(null);
                return (0, a.jsx)(It.CollapsibleSection, { ...i,
                    ref: n,
                    tabIndex: s,
                    "data-role": "menuitem",
                    className: d()(At, t),
                    onKeyDown: function(e) {
                        const t = (0, A.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), n.current instanceof HTMLElement && n.current.click())
                    }
                })
            }
            var Ht = i(956426);
            const Ft = s.createContext(null);
            var Et = i(970049),
                jt = i(246662),
                Nt = i.n(jt),
                Lt = i(761971),
                Rt = i.n(Lt);
            const Vt = "menu-jnkgHUqA",
                Bt = "newView-jnkgHUqA",
                Ot = "desktop-jnkgHUqA",
                Dt = "menuSmallTablet-jnkgHUqA",
                Pt = "menuItemHeaderTabletSmall-jnkgHUqA",
                zt = "menuItemHeader-jnkgHUqA";

            function Zt(e) {
                const {
                    templates: t,
                    recents: o,
                    onTemplateSave: l,
                    onTemplateRemove: r,
                    onTemplateSelect: u,
                    onTemplateFavorite: c,
                    isTabletSmall: v,
                    isLoading: m,
                    onOpenTemplatesDialog: p
                } = e, f = (0, s.useMemo)(() => t.filter(e => e.is_default), [t]), g = (0, s.useMemo)(() => t.filter(e => !e.is_default), [t]), b = (0, s.useContext)(Ft), x = (0, s.useContext)(Ue.MenuContext), w = (0, Ht.useForceUpdate)();
                (0, s.useEffect)(() => {
                    if (null !== b) {
                        const e = {};
                        return b.getOnChange().subscribe(e, () => {
                            w(), x && x.update()
                        }), () => b.getOnChange().unsubscribeAll(e)
                    }
                    return () => {}
                }, []);
                const C = (e, t) => (0, a.jsx)(St, {
                    item: e,
                    isFavorable: Boolean(c),
                    isRemovable: !e.is_default,
                    isFavorite: null !== e.favorite_date,
                    onApply: e => u(e, function(e) {
                        if ("recent" === e) return "templates_recent";
                        return
                    }(t)),
                    onFavor: c,
                    onRemove: r,
                    isTabletSmall: v,
                    "data-group-name": t,
                    "data-is-default": e.is_default
                }, e.name);
                return (0, a.jsxs)("div", {
                    role: "treegrid",
                    className: d()(Vt, (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && Bt, v && Dt, !v && Ot),
                    children: [(0, a.jsx)(Tt, {
                        onClick: l,
                        isTabletSmall: v,
                        icon: Nt(),
                        title: (0, Et.appendEllipsis)(h.t(null, {
                            context: "toolbar_indicators_action_menu"
                        }, i(244080))),
                        "aria-haspopup": "dialog"
                    }), m && (0, a.jsxs)(s.Fragment, {
                        children: [(0, a.jsx)(Wt, {}), (0, a.jsx)(Le.ToolWidgetMenuSpinner, {})]
                    }), !m && ((0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, a.jsx)(Kt, {
                        defaults: f,
                        customs: g,
                        recents: o,
                        render: C,
                        state: v ? void 0 : b
                    }) : v ? (0, a.jsx)(Ut, {
                        defaults: f,
                        customs: g,
                        recents: o,
                        render: C
                    }) : (0, a.jsx)(qt, {
                        defaults: f,
                        customs: g,
                        recents: o,
                        render: C,
                        state: b
                    })), (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(Wt, {}), (0, a.jsx)(Tt, {
                            onClick: p,
                            isTabletSmall: v,
                            icon: Rt(),
                            title: (0, Et.appendEllipsis)(h.t(null, void 0, i(806636))),
                            "aria-haspopup": "dialog"
                        })]
                    })]
                })
            }

            function Wt() {
                return (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, a.jsx)(c.DividerListItem, {
                    role: "separator"
                }) : (0, a.jsx)(w.PopupMenuSeparator, {})
            }

            function Ut(e) {
                const {
                    defaults: t,
                    customs: n,
                    recents: o,
                    render: l
                } = e;
                return (0, a.jsx)(a.Fragment, {
                    children: o.length > 0 && (0, a.jsxs)(s.Fragment, {
                        children: [(0, a.jsx)(w.PopupMenuSeparator, {}), (0, a.jsx)(ye.ToolWidgetMenuSummary, {
                            className: Pt,
                            children: h.t(null, void 0, i(358291))
                        }), o.map(e => l(e, "recent"))]
                    })
                })
            }

            function qt(e) {
                const {
                    defaults: t,
                    customs: n,
                    recents: o,
                    render: l,
                    state: r
                } = e;
                return (0, a.jsx)(a.Fragment, {
                    children: o.length > 0 && (0, a.jsxs)(s.Fragment, {
                        children: [(0, a.jsx)(w.PopupMenuSeparator, {}), (0, a.jsx)(ye.ToolWidgetMenuSummary, {
                            className: zt,
                            children: h.t(null, void 0, i(358291))
                        }), o.map(e => l(e, "recent"))]
                    })
                })
            }

            function Kt(e) {
                const {
                    defaults: t,
                    customs: n,
                    recents: s,
                    render: o,
                    state: l
                } = e, r = (n.length > 0 && t.length, h.t(null, {
                    context: "header toolbar indicator template section item"
                }, i(518249)));
                h.t(null, {
                    context: "header toolbar indicator template section item"
                }, i(325910)), h.t(null, {
                    context: "header toolbar indicator template section item"
                }, i(427442));
                return (0, a.jsx)(a.Fragment, {
                    children: s.length > 0 && (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(c.DividerListItem, {
                            role: "separator"
                        }), (0, a.jsx)(Re.SectionListItem, {
                            title: (0, a.jsx)("span", {
                                role: "gridcell",
                                "aria-colspan": 3,
                                children: r
                            }),
                            ariaLabel: r,
                            groupRole: "rowgroup",
                            ariaLevel: 1,
                            children: s.map(e => o(e, "recent"))
                        })]
                    })
                })
            }

            function Qt(e) {
                const {
                    model: t,
                    isSmallWidth: i,
                    isFavoritingAllowed: n
                } = e, o = (0, qe.useWatchedValueReadonly)({
                    watchedValue: t.state()
                }), l = t.getValidRecents(o.studyTemplatesList), r = (0, s.useCallback)(e => t.handleRemoveTemplate(e), [t]), d = (0, s.useCallback)(() => Ke(t), [t]);
                return (0, a.jsx)(Zt, {
                    templates: o.studyTemplatesList,
                    recents: l,
                    isTabletSmall: i,
                    onTemplateSave: t.handleSaveTemplate,
                    onTemplateSelect: t.handleApplyTemplate,
                    onTemplateRemove: r,
                    onTemplateFavorite: n ? t.handleFavorTemplate : void 0,
                    onOpenTemplatesDialog: d
                })
            }
            const Gt = {
                    dropdown: "dropdown-IOEfnZTE",
                    newView: "newView-IOEfnZTE",
                    smallWidthWrapper: "smallWidthWrapper-IOEfnZTE",
                    menu: "menu-IOEfnZTE",
                    extended: "extended-IOEfnZTE",
                    label: "label-IOEfnZTE",
                    divider: "divider-IOEfnZTE",
                    smallWidthTitle: "smallWidthTitle-IOEfnZTE",
                    smallWidthMenuItem: "smallWidthMenuItem-IOEfnZTE",
                    content: "content-IOEfnZTE",
                    tabs: "tabs-IOEfnZTE",
                    empty: "empty-IOEfnZTE"
                },
                Yt = "favorite-indicators-menu-tabs",
                $t = [{
                    id: (0, ze.createDomId)(Yt, "tab", "favorites"),
                    tabpanelId: (0, Pe.getTabpanelId)(Yt, "favorites"),
                    value: "favorites",
                    children: h.t(null, {
                        context: "indicators_menu_tab"
                    }, i(99390))
                }, {
                    id: (0, ze.createDomId)(Yt, "tab", "templates"),
                    tabpanelId: (0, Pe.getTabpanelId)(Yt, "templates"),
                    value: "templates",
                    children: h.t(null, {
                        context: "indicators_menu_tab"
                    }, i(305391)),
                    dataQaId: "indicator-templates-tab"
                }];

            function Jt(e) {
                const {
                    favorites: t,
                    isSmallWidth: i,
                    model: n,
                    isFavoritingAllowed: o
                } = e, [l, r] = (0, s.useState)(() => {
                    const e = Be.getValue(We.WorkspaceContainersSettingsKey.IndicatorsMenuSavedTab);
                    return $t.find(t => t.value === e) ? ? $t[0]
                }), u = (0, s.useCallback)(e => e === l, [l]), c = "templates" === l.value, h = (0, s.useContext)(Ue.MenuContext);
                return (0, s.useEffect)(() => h ? .update(), [h, l]), (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("div", {
                        className: Gt.tabs,
                        "data-role": "menuitem",
                        tabIndex: -1,
                        onFocus: function(e) {
                            if (e.target !== e.currentTarget) return;
                            e.currentTarget.querySelector('[role="tab"][aria-selected="true"]') ? .focus()
                        },
                        children: (0, a.jsx)(Oe.SegmentedTabs, {
                            size: i ? De.SegmentedControlSize.Small : De.SegmentedControlSize.XSmall,
                            isRtl: (0, Ze.isRtl)(),
                            isActive: u,
                            onActivate: function(e) {
                                r(e), Be.setValue(We.WorkspaceContainersSettingsKey.IndicatorsMenuSavedTab, e.value)
                            },
                            items: $t
                        })
                    }), (0, a.jsx)("div", {
                        role: "tabpanel",
                        id: l.tabpanelId,
                        "aria-labelledby": l.id,
                        "data-qa-id": c ? "indicator-templates-tabpanel" : "favorite-indicators-tabpanel",
                        className: d()(!c && Gt.content),
                        children: c ? (0, a.jsx)(Qt, {
                            model: n,
                            isFavoritingAllowed: o,
                            isSmallWidth: i
                        }) : t
                    })]
                })
            }
            const Xt = [Me.PineKind.Study, Me.PineKind.Strategy, Me.PineKind.Library];

            function ei(e) {
                const {
                    isNewView: t,
                    isSmallWidth: n,
                    isLoading: o,
                    isRequested: l,
                    favorites: r,
                    onSelectIndicator: d,
                    templatesModel: u,
                    isFavoritingAllowed: v
                } = e;
                if (!t) return (0, a.jsx)(a.Fragment, {
                    children: f(r)
                });
                const m = function() {
                    if (o) return p(Me.PineKind.Study, f(r));
                    if (0 === r.length) return f(r);
                    if (Ie.isTemplatesTabEnabled) return Xt.map(e => {
                        const t = r.filter(t => t.info.kind === e);
                        return 0 === t.length ? null : p(e, f(t))
                    });
                    return p(Me.PineKind.Study, f(r))
                }();
                return null !== u ? (0, a.jsx)(Jt, {
                    isSmallWidth: n,
                    favorites: m,
                    model: u,
                    isFavoritingAllowed: v
                }) : null === m ? null : (0, a.jsx)("div", {
                    className: Gt.content,
                    children: m
                });

                function p(e, t) {
                    if (null === t) return null;
                    const n = function(e) {
                        switch (e) {
                            case Me.PineKind.Strategy:
                                return h.t(null, {
                                    context: "indicators_menu"
                                }, i(954883));
                            case Me.PineKind.Library:
                                return h.t(null, {
                                    context: "indicators_menu"
                                }, i(119370));
                            default:
                                return h.t(null, {
                                    context: "indicators_menu"
                                }, i(629384))
                        }
                    }(e);
                    return (0, a.jsxs)(s.Fragment, {
                        children: [(0, a.jsx)("div", {
                            className: Gt.divider,
                            children: (0, a.jsx)(c.DividerListItem, {
                                role: "separator"
                            })
                        }), (0, a.jsx)(Re.SectionListItem, {
                            title: n,
                            ariaLabel: n,
                            groupRole: "group",
                            children: t
                        })]
                    }, e)
                }

                function f(e) {
                    return o ? (0, a.jsx)(Le.ToolWidgetMenuSpinner, {}) : e.length > 0 ? e.map(e => (0, a.jsx)(ti, {
                        favorite: e,
                        isNewView: t,
                        isSmallWidth: n,
                        onSelect: d
                    }, "java" === e.item.type ? e.item.studyId : e.item.pineId)) : l ? t ? (0, a.jsx)("div", {
                        className: Gt.empty,
                        children: h.t(null, void 0, i(928143))
                    }) : (0, a.jsx)(Ne.PopupMenuItem, {
                        isDisabled: !0,
                        label: h.t(null, {
                            context: "indicators_menu"
                        }, i(434076))
                    }) : null
                }
            }

            function ti(e) {
                const {
                    favorite: t,
                    isNewView: i,
                    isSmallWidth: n,
                    onSelect: o
                } = e, l = Ve(t), r = (0, s.useCallback)(() => o(t), [o, t]);
                return i ? (0, a.jsx)(L.MenuItem, {
                    role: "menuitem",
                    onClick: r,
                    title: l,
                    ariaLabel: l,
                    "data-role": "menuitem",
                    ellipsis: !n
                }) : (0, a.jsx)(E.AccessibleMenuItem, {
                    role: "menuitem",
                    className: d()(n && Gt.smallWidthMenuItem),
                    theme: n ? y.multilineLabelWithIconAndToolboxTheme : void 0,
                    onClick: r,
                    label: (0, a.jsx)("span", {
                        className: d()(!n && Gt.label, n && Gt.smallWidthLabel, "apply-overflow-tooltip"),
                        children: l
                    })
                })
            }
            var ii = i(531495),
                ni = i(543439),
                ai = i(415376),
                si = i(711071),
                oi = i(750885),
                li = i(792680),
                ri = i(336938),
                di = i(229913),
                ui = i(368973),
                ci = i(217527),
                hi = i(428658),
                vi = i(173067),
                mi = i(644996),
                pi = i(153855);
            const fi = {
                    ioScripts: vi.ProductFeatures.IO_SCRIPTS,
                    privateIoScripts: vi.ProductFeatures.PRIVATE_IO_SCRIPTS
                },
                gi = {
                    ioScripts: ui.PAYWALL_IO_SCRIPTS,
                    privateIoScripts: ci.PAYWALL_PRIVATE_IO_SCRIPTS
                };

            function bi(e, t, i) {
                ! function(e, t, i, n = {}) {
                    if (e === ii.StudiesKeys.VolumeProfile) {
                        let e = vi.ProductFeatures.TV_VOLUMEBYPRICE,
                            n = di.PAYWALL_VOLUME_PROFILE;
                        const [a] = t.split("@");
                        return ["TPOPeriodic", "TPOSessions"].includes(a) && (e = vi.ProductFeatures.TPO_PERIODIC, n = ri.PAYWALL_TPO_PERIODIC), void(0, ai.runOrGoPro)(n, i, e)
                    }
                    if (e === ii.StudiesKeys.OptionStudies) {
                        const [e] = t.split("@");
                        return void(0, ai.runOrGoPro)("OptionsVolumeProfile" === e ? li.PAYWALL_OPTIONS_VOLUME_PROFILE : oi.PAYWALL_OPTIONS_STUDIES, i, vi.ProductFeatures.TV_OPTIONSTUDIES)
                    }
                    if (e === ii.StudiesKeys.OldChartPatterns) return void(0, ai.runOrGoPro)(si.PAYWALL_CHART_PATTERNS, i, vi.ProductFeatures.TV_PROSTUDIES);
                    if (e === ii.StudiesKeys.ChartPatterns) return void(0, ai.runOrGoPro)(si.PAYWALL_CHART_PATTERNS, i, vi.ProductFeatures.CHART_PATTERNS);
                    const a = function(e) {
                        const {
                            isInviteOnly: t,
                            isPrivate: i,
                            isPaidSpacePurchased: n,
                            allScriptsToggle: a,
                            privateScriptsToggle: s
                        } = e;
                        return t ? n ? null : a ? "ioScripts" : i && s ? "privateIoScripts" : null : null
                    }({
                        isInviteOnly: n.isInviteOnly ? ? !1,
                        isPrivate: n.isPrivate ? ? !1,
                        isPaidSpacePurchased: n.isPaidSpacePurchased ? ? !1,
                        allScriptsToggle: (0, pi.isFeatureEnabled)("close_all_io_scripts_for_free"),
                        privateScriptsToggle: (0,
                            pi.isFeatureEnabled)("close_private_io_scripts_for_free")
                    });
                    null === a ? (0, mi.runOrSignInWithWall)(hi.REGWALL_INDICATORS, i, {
                        source: "study-market-apply-study"
                    }) : (0, ai.runOrGoPro)(gi[a], i, fi[a])
                }((0, ni.getStudyPackageName)(e, t), e, i)
            }
            var xi = i(238182),
                wi = i(324768),
                Ci = function(e) {
                    return e[e.Indicator = 1] = "Indicator", e[e.Strategy = 2] = "Strategy", e[e.Library = 3] = "Library", e
                }({}),
                Si = i(231111),
                yi = i(665217);
            const _i = (0, i(48580).getLogger)("FavoritesInfo");

            function Ti(e, t, i) {
                if (0 === e.length) return Promise.resolve([]);
                _i.logNormal("Requesting favorites info");
                const n = [],
                    a = new Map,
                    s = new Map,
                    o = new Map;
                return e.forEach(e => {
                    switch (e.type) {
                        case "java":
                            o.set(e.studyId, e);
                            break;
                        case "pine":
                            (0, yi.isPublishedPineId)(e.pineId) ? a.set(e.pineId, e): s.set(e.pineId, e);
                            break;
                        default:
                            (0, xe.assert)(!1, `unknown favorite type ${JSON.stringify(e)}`)
                    }
                }), 0 !== o.size && n.push(i().then(e => {
                    const t = new Map;
                    for (const i of e) !i.is_hidden_study && o.has(i.id) && t.set(i.id, {
                        name: i.description,
                        localizedName: i.description_localized,
                        kind: Ii(i),
                        extra: i.extra,
                        studyMarketShittyObject: i
                    });
                    return t
                }).then(e => {
                    const t = Mi(o, e);
                    if (0 !== t.notFoundItems.length) {
                        const e = t.notFoundItems.map(e => e.studyId);
                        _i.logWarn(`Cannot find java scripts: ${JSON.stringify(e)}`)
                    }
                    return t.items
                })), n.push(function(e, t) {
                    const i = new Map;
                    if (0 === e.length || null === t) return Promise.resolve(i);
                    return t(e).then(e => {
                        for (const t of e) i.set(t.scriptIdPart, {
                            name: t.scriptName,
                            kind: Ai(t),
                            extra: t.extra,
                            agreeCount: t.agreeCount,
                            authorUsername: t.author.username,
                            studyMarketShittyObject: t
                        });
                        return i
                    })
                }(Array.from(a.keys()), t).then(e => {
                    const t = Mi(a, e);
                    if (0 !== t.notFoundItems.length) {
                        const e = t.notFoundItems.map(e => e.pineId);
                        _i.logWarn(`Cannot find pub scripts: ${JSON.stringify(e)}`)
                    }
                    return t.items
                })), n.push(function(e) {
                    const t = new Map;
                    return new Promise(i => {
                        (function(e) {
                            if (0 === e.length) return Promise.resolve(e);
                            return Promise.resolve(function(e) {
                                return e.filter(e => (0, yi.isStandardPineId)(e) || (0, yi.isCustomPineId)(e))
                            }(e))
                        })(e).then(e => {
                            if (0 === e.length) return i(t);
                            (function(e) {
                                const t = e => (0, wi.pineFacadeFetch)({
                                    urlPath: "list",
                                    urlParams: {
                                        filter: e
                                    }
                                });
                                return Promise.all([t("saved"), t("standard"), t("candlestick")]).then(t => t.flat().filter(t => e.includes(t.scriptIdPart)))
                            })(e).then(n => {
                                const a = new Set(e);
                                for (const e of n) a.has(e.scriptIdPart) && t.set(e.scriptIdPart, {
                                    name: e.scriptName,
                                    kind: e.extra.kind,
                                    extra: e.extra,
                                    studyMarketShittyObject: e
                                });
                                i(t)
                            })
                        })
                    })
                }(Array.from(s.keys())).then(e => {
                    const t = Mi(s, e);
                    if (0 !== t.notFoundItems.length) {
                        const e = t.notFoundItems.map(e => e.pineId);
                        _i.logWarn(`Cannot find pine scripts: ${JSON.stringify(e)}`)
                    }
                    return t.items
                })), Promise.all(n).then(e => (_i.logNormal("Requesting favorites info finished"), e.reduce((e, t) => e.concat(t), [])))
            }

            function Mi(e, t) {
                const i = {
                    items: [],
                    notFoundItems: []
                };
                return e.forEach((e, n) => {
                    const a = t.get(n);
                    void 0 !== a ? i.items.push({
                        item: e,
                        info: a
                    }) : i.notFoundItems.push(e)
                }), i
            }

            function Ii(e) {
                return void 0 !== e.extra ? .kind ? e.extra.kind : xi.StudyMetaInfo.isScriptStrategy(e) ? Me.PineKind.Strategy : Me.PineKind.Study
            }

            function Ai(e) {
                if (void 0 !== e.extra ? .kind) return e.extra.kind;
                switch (e.scriptType) {
                    case Ci.Strategy:
                        return Me.PineKind.Strategy;
                    case Ci.Library:
                        return Me.PineKind.Library
                }
                return e.scriptSource && (0, Si.isStrategy)(e.scriptSource) ? Me.PineKind.Strategy : Me.PineKind.Study
            }
            var ki = i(390412),
                Hi = i(284421),
                Fi = i(960475),
                Ei = i(307866);

            function ji(e) {
                let t = h.t(e.scriptName || "", {
                    context: "study"
                }, i(884693));
                const n = e.extra.financialPeriod;
                return n && !(0, Ei.isNoAggregatedFinancialPeriod)(n) && (t += ` · ${(0,Fi.financialPeriodToString)(n)}`), t
            }
            var Ni = i(506366),
                Li = i.n(Ni);
            const Ri = (0, Ce.hotKeySerialize)({
                    keys: ["/"],
                    text: "{0}"
                }),
                Vi = (0, _.registryContextType)();
            class Bi extends s.PureComponent {
                componentDidMount() {
                    const {
                        studyMarket: e
                    } = this.props, {
                        favoriteScriptsModel: t,
                        chartWidgetCollection: i
                    } = this.context;
                    e.visible().subscribe(this._setActiveState), this._templatesModel ? .state().subscribe(this._handleTemplatesStateChange), void 0 !== t && (t.favoritesChanged().subscribe(this, this._handleFavoriteIndicatorsChange), i.activeChartWidget.subscribe(this._handleChangeActiveWidget)), this._favoriteFundamentalsModel ? .favoritesChanged().subscribe(this, this._handleFavoriteFundamentalsChange), Te.on("TVScriptRenamed", this._handleScriptRenamed, null)
                }
                componentWillUnmount() {
                    const {
                        studyMarket: e
                    } = this.props, {
                        favoriteScriptsModel: t,
                        chartWidgetCollection: i
                    } = this.context;
                    e.visible().unsubscribe(this._setActiveState), this._templatesModel ? .state().unsubscribe(this._handleTemplatesStateChange), this._templatesModel ? .destroy(), void 0 !== t && (t.favoritesChanged().unsubscribe(this, this._handleFavoriteIndicatorsChange), i.activeChartWidget.unsubscribe(this._handleChangeActiveWidget)), this._favoriteFundamentalsModel ? .favoritesChanged().unsubscribe(this, this._handleFavoriteFundamentalsChange), Te.unsubscribe("TVScriptRenamed", this._handleScriptRenamed, null), this._promise = null
                }
                render() {
                    const {
                        isActive: e,
                        favorites: t,
                        favoriteFundamentals: s,
                        isLoading: o,
                        infos: l
                    } = this.state, {
                        className: r,
                        displayMode: u,
                        id: c,
                        isShownQuicks: v,
                        isFavoritingAllowed: m
                    } = this.props, {
                        chartWidgetCollection: g
                    } = this.context, b = (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus"), w = this._templatesModel, S = v && u !== x.DisplayMode.Small ? this.state.favoriteTemplates : [];
                    return (0, a.jsx)(a.Fragment, {
                        children: (0, a.jsxs)(f.ToolWidgetRowWrap, {
                            id: c,
                            onMouseEnter: this._handleMouseEnter,
                            onClick: this._handleWrapClick,
                            children: [(0, a.jsx)(ce.ToolbarCollapsibleButton, {
                                displayMode: u,
                                className: r,
                                icon: Li(),
                                isOpened: e,
                                onClick: this._handleClick,
                                text: h.t(null, void 0, i(848394)),
                                "data-role": "button",
                                "data-name": "open-indicators-dialog",
                                tooltip: h.t(null, void 0, i(174482)),
                                "data-tooltip-hotkey": Ri,
                                collapseWhen: (0, n.isFeaturesetEnabled)("header_indicators_icon_only") ? [x.DisplayMode.Full] : void 0
                            }), Boolean(t.length > 0 || s ? .size || null !== w) && (0, a.jsx)(C.MatchMedia, {
                                rule: "(max-width: 440px)",
                                children: e => (0, a.jsx)(p.ToolbarMenuButton, {
                                    arrow: !0,
                                    closeOnClickOutside: !0,
                                    isDrawer: e,
                                    drawerPosition: _e.DrawerPosition.Bottom,
                                    ref: this._menu,
                                    menuReference: this._menuItemsContainer,
                                    onClick: this._handleFavoriteMenuClick,
                                    onOpen: this._handleFavoriteMenuOpen,
                                    "data-qa-id": "favorite-indicators-menu-button",
                                    tooltip: Ie.isTemplatesTabEnabled ? h.t(null, {
                                        context: "toolbar_favorite_indicators_tooltip"
                                    }, i(327376)) : h.t(null, {
                                        context: "toolbar_favorite_indicators_tooltip"
                                    }, i(13397)),
                                    menuRole: "menu",
                                    menuClassName: d()(Gt.menu, Ie.isTemplatesTabEnabled && Gt.extended),
                                    enableScrollCompensation: b,
                                    children: (0, a.jsxs)("div", {
                                        className: d()(Gt.dropdown, e && Gt.smallWidthWrapper, b && Gt.newView),
                                        children: [!b && (0, a.jsx)(ye.ToolWidgetMenuSummary, {
                                            className: e && Gt.smallWidthTitle,
                                            children: h.t(null, {
                                                context: "indicators_menu"
                                            }, i(629384))
                                        }), (0, a.jsx)(ei, {
                                            isNewView: b,
                                            isSmallWidth: e,
                                            isLoading: o,
                                            isRequested: null !== this._promise || !window.is_authenticated,
                                            favorites: l,
                                            onSelectIndicator: this._handleSelectIndicator,
                                            templatesModel: w,
                                            isFavoritingAllowed: m
                                        })]
                                    })
                                }, g.activeChartWidget.value().id())
                            }), S.length > 0 && (0, a.jsx)(je, {
                                favorites: S,
                                onTemplateSelect: this._handleApplyFavoriteTemplate
                            })]
                        })
                    })
                }
                _getFavoriteTemplates(e) {
                    return this._templatesList = e, this._templatesModel ? .getSortedFavoritesStudyTemplates(e) ? ? []
                }
                _prefetchFavorites() {
                    const {
                        chartWidgetCollection: e
                    } = this.context;
                    if (null !== this._promise || !window.is_authenticated) return;
                    const t = e.activeChartWidget.value();
                    if (!t.hasModel()) return;
                    this.setState({
                        isLoading: !0
                    });
                    const i = this.state.favoriteFundamentals,
                        n = this._promise = Promise.all([Ti(this.state.favorites, t.options().externalServices.community.getPublishedScriptsInfo, (0, xe.ensureDefined)(this.context.javaStudiesProvider)), i ? Promise.resolve((0, Hi.requestFundamentalScripts)()) : void 0]).then(e => {
                            if (n !== this._promise) return;
                            const [t, i] = e;
                            let a = [...t];
                            if (i) {
                                const e = i.filter(e => this.state.favoriteFundamentals ? .has(e.scriptIdPart)).map(this._mapFundamentalToFavoriteItemInfo);
                                a.push(...e)
                            }
                            a = [...a].sort((e, t) => Ve(e).localeCompare(Ve(t))), this.setState({
                                infos: a,
                                isLoading: !1
                            }, () => {
                                this._menu.current ? .update(), this._menuItemsContainer.current && document.activeElement === this._menuItemsContainer.current && (0, we.focusFirstMenuItem)(this._menuItemsContainer.current)
                            })
                        })
                }
                _trackClick() {
                    (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.Indicators, void 0, !0)
                }
                _trackFavoriteAction(e) {
                    (0, he.trackEvent)("GUI", "Chart Header Toolbar", e)
                }
                _mapFundamentalToFavoriteItemInfo(e) {
                    return {
                        item: {
                            type: "pine",
                            pineId: e.scriptIdPart
                        },
                        info: {
                            name: e.scriptName,
                            localizedName: ji(e),
                            kind: Me.PineKind.Study,
                            studyMarketShittyObject: void 0
                        }
                    }
                }
                constructor(e, t) {
                    super(e, t), this._promise = null, this._menu = s.createRef(), this._menuItemsContainer = s.createRef(), this._favoriteFundamentalsModel = ki.FavoriteFundamentals.getInstance(), this._templatesList = [], this._setActiveState = e => {
                        this.setState({
                            isActive: e
                        })
                    }, this._handleClick = e => {
                        const {
                            studyMarket: t
                        } = this.props;
                        this.setState({
                            isActive: !0
                        }, () => {
                            t.visible().value() ? t.hide() : t.show({
                                shouldReturnFocus: (0, ve.isKeyboardClick)(e)
                            })
                        }), this._trackClick()
                    }, this._handleSelectIndicator = e => {
                        e = (0, xe.ensureDefined)(e), this._trackFavoriteAction("Favorite indicator from toolbar");
                        bi("java" === e.item.type ? e.item.studyId : e.item.pineId, e.info.extra, async () => {
                            e = (0, xe.ensureDefined)(e);
                            const {
                                chartWidgetCollection: t,
                                ungatedToolActivation: i
                            } = this.context;
                            if ("java" === e.item.type) {
                                const t = (0,
                                    Se.tryFindStudyLineToolNameByStudyId)(e.item.studyId);
                                if (null !== t) return await (0, Se.initLineTool)(t), void i.activateToolUngated(t)
                            }
                            t.activeChartWidget.value().insertStudy(e.item, [], {
                                eventSource: "toolbar_favorites"
                            })
                        })
                    }, this._handleFavoriteIndicatorsChange = () => {
                        const {
                            favoriteScriptsModel: e
                        } = this.context, t = [...(0, xe.ensureDefined)(e).favorites()];
                        this.setState({
                            favorites: t
                        }), this._clearCache()
                    }, this._handleFavoriteFundamentalsChange = () => {
                        const e = new Set(this._favoriteFundamentalsModel ? .favorites() || []);
                        this.setState({
                            favoriteFundamentals: e
                        }), this._clearCache()
                    }, this._handleMouseEnter = () => {
                        this._prefetchFavorites()
                    }, this._handleTemplatesStateChange = e => {
                        e.studyTemplatesList !== this._templatesList && this.setState({
                            favoriteTemplates: this._getFavoriteTemplates(e.studyTemplatesList)
                        })
                    }, this._handleFavoriteMenuOpen = () => {
                        this._prefetchFavorites(), this._templatesModel ? .handleDropdownOpen()
                    }, this._handleApplyFavoriteTemplate = e => {
                        this._templatesModel ? .handleApplyTemplate(e, "templates_favorites"), (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.IndicatorTemplates)
                    }, this._handleWrapClick = () => {
                        this._prefetchFavorites()
                    }, this._handleChangeActiveWidget = () => {
                        this._clearCache()
                    }, this._clearCache = () => {
                        this._promise = null, this.setState({
                            infos: []
                        })
                    }, this._handleScriptRenamed = e => {
                        const {
                            favoriteScriptsModel: t
                        } = this.context;
                        void 0 !== t && t.isFav(e.scriptIdPart) && this._clearCache()
                    }, this._handleFavoriteMenuClick = () => {
                        this._trackClick(), this._trackFavoriteAction("Select favorite indicators dropdown")
                    }, (0, _.validateRegistry)(t, {
                        favoriteScriptsModel: l.any,
                        javaStudiesProvider: l.any,
                        chartWidgetCollection: l.any.isRequired,
                        ungatedToolActivation: l.any.isRequired,
                        studyTemplates: l.any,
                        studyTemplatesBackend: l.any,
                        recentStudyTemplatesService: l.any
                    });
                    const {
                        favoriteScriptsModel: i,
                        studyTemplates: n,
                        studyTemplatesBackend: a,
                        recentStudyTemplatesService: o,
                        chartWidgetCollection: r
                    } = t, d = void 0 !== i ? i.favorites() : [];
                    this._templatesModel = Ie.isTemplatesTabEnabled && void 0 !== n ? new ke(n, (0, xe.ensureDefined)(a), r, o) : null, this.state = {
                        isActive: !1,
                        isLoading: !1,
                        favorites: d,
                        favoriteFundamentals: new Set(this._favoriteFundamentalsModel ? .favorites()),
                        infos: [],
                        favoriteTemplates: this._getFavoriteTemplates(this._templatesModel ? .state().value().studyTemplatesList ? ? [])
                    }
                }
            }
            Bi.contextType = Vi;
            var Oi = i(274007),
                Di = i(395953),
                Pi = i(54842),
                zi = i(613923);
            const Zi = "value-EzLGe8ai",
                Wi = "selected-EzLGe8ai";

            function Ui(e) {
                return (0, a.jsxs)("div", {
                    className: d()(Zi, {
                        [Wi]: e.isSelected
                    }),
                    children: [e.value, e.metric]
                })
            }
            var qi = i(722938),
                Ki = i(397745),
                Qi = i(880912);

            function Gi(e) {
                const {
                    interval: t,
                    hint: n,
                    ariaLevel: o,
                    isSelected: l,
                    isDisabled: r,
                    isFavorite: d,
                    isRemovable: u,
                    isFavoritingAllowed: c,
                    isSignaling: v,
                    onClick: m,
                    onClickRemove: p,
                    onClickFavorite: f,
                    scrollContainerRef: g
                } = e, b = (0, s.useCallback)(e => p(t, e), [p, t]), x = (0, s.useCallback)(() => f(t), [f, t]), w = (0, s.useCallback)(() => m(t), [m, t]), C = 3 - ((u ? 1 : 0) + (c ? 1 : 0)), S = (0, s.useRef)(null);
                return (0, s.useEffect)(() => {
                    if (v) {
                        const e = S.current;
                        if (e && g.current) {
                            const t = e.getBoundingClientRect(),
                                i = g.current.getBoundingClientRect();
                            (i.top > t.top || i.bottom < t.bottom) && e.scrollIntoView()
                        }
                    }
                }, [v, g]), (0, a.jsx)(L.MenuItem, {
                    role: "row",
                    ariaLevel: o,
                    ariaSelected: l,
                    selected: l,
                    disabled: r,
                    onClick: w,
                    rightSlot: function() {
                        if (!u && !c) return null;
                        return [u && (0, a.jsx)(V.ContextAction, {
                            hideIfNoHover: !0,
                            role: "gridcell",
                            children: (0, a.jsx)(bt.IconButton, {
                                role: "button",
                                onClick: b,
                                title: h.t(null, {
                                    context: "header toolbar intervals menu item"
                                }, i(440251)),
                                icon: Ct(),
                                dataQaId: "remove-interval-button"
                            })
                        }, "remove"), c && (0, a.jsx)(V.ContextAction, {
                            hideIfNoHover: !d,
                            role: "gridcell",
                            children: (0, a.jsx)(R.FavoriteIconButton, {
                                isFavorite: !!d,
                                onClick: x
                            })
                        }, "favorite")]
                    }(),
                    title: (0, a.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": C,
                        children: n
                    }),
                    ariaLabel: n,
                    "data-value": t,
                    "data-role": "menuitem",
                    listItemRef: S,
                    dataQaId: "interval-menu-item"
                })
            }
            var Yi = i(756067);
            const $i = "smallWidthMenuItem-kZpvITxf",
                Ji = "menuItem-kZpvITxf",
                Xi = "remove-kZpvITxf",
                en = "signal-kZpvITxf";

            function tn(e) {
                const {
                    role: t,
                    interval: i,
                    hint: n,
                    isActive: o,
                    isDisabled: l,
                    isFavorite: r,
                    isRemovable: u,
                    isFavoritingAllowed: c,
                    isSignaling: h,
                    onClick: v,
                    onClickRemove: m,
                    onClickFavorite: p,
                    isSmallTablet: f,
                    scrollContainerRef: g,
                    ...b
                } = e, [x, w] = (0, Je.useHoverDeprecated)(), C = s.useCallback(e => m(i, e), [m, i]), S = s.useCallback(() => p(i), [p, i]), _ = (0, s.useRef)(null);
                return (0, s.useEffect)(() => {
                    if (h) {
                        const e = _.current;
                        if (e && g.current) {
                            const t = e.getBoundingClientRect(),
                                i = g.current.getBoundingClientRect();
                            (i.top > t.top || i.bottom < t.bottom) && e.scrollIntoView()
                        }
                    }
                }, [h, g]), (0, a.jsx)("div", { ...w,
                    ref: _,
                    children: (0, a.jsx)(E.AccessibleMenuItem, { ...b,
                        role: t,
                        className: d()(Ji, f && $i, h && en),
                        theme: f ? y.multilineLabelWithIconAndToolboxTheme : void 0,
                        isActive: o,
                        isDisabled: l,
                        onClick: v,
                        onClickArg: i,
                        toolbox: function() {
                            const e = (0, a.jsx)(Ge.MenuRemoveButton, {
                                    isActive: o,
                                    hidden: !Yi.touch && !x,
                                    onClick: C,
                                    className: Xi,
                                    dataQaId: "remove-interval-button"
                                }, "remove"),
                                t = (0, a.jsx)(j.MenuFavoriteButton, {
                                    isActive: o,
                                    isFilled: r,
                                    onClick: S
                                }, "favorite");
                            return [u && e, c && t]
                        }(),
                        showToolboxOnHover: !r,
                        showToolboxOnFocus: !0,
                        label: n,
                        dataQaId: "interval-menu-item"
                    })
                })
            }
            const nn = {
                [zi.ResolutionKind.Ticks]: h.t(null, {
                    context: "interval_group_name"
                }, i(870301)),
                [zi.ResolutionKind.Seconds]: h.t(null, {
                    context: "interval_group_name"
                }, i(752700)),
                [zi.ResolutionKind.Minutes]: h.t(null, {
                    context: "interval_group_name"
                }, i(230909)),
                [zi.SpecialResolutionKind.Hours]: h.t(null, {
                    context: "interval_group_name"
                }, i(126917)),
                [zi.ResolutionKind.Days]: h.t(null, {
                    context: "interval_group_name"
                }, i(202891)),
                [zi.ResolutionKind.Weeks]: h.t(null, {
                    context: "interval_group_name"
                }, i(433994)),
                [zi.ResolutionKind.Months]: h.t(null, {
                    context: "interval_group_name"
                }, i(344747)),
                [zi.ResolutionKind.Range]: h.t(null, {
                    context: "interval_group_name"
                }, i(288034)),
                [zi.ResolutionKind.Invalid]: ""
            };

            function an(e) {
                const t = sn(zi.ResolutionKind.Ticks),
                    i = sn(zi.ResolutionKind.Seconds),
                    n = sn(zi.ResolutionKind.Minutes),
                    a = sn(zi.SpecialResolutionKind.Hours),
                    s = sn(zi.ResolutionKind.Days),
                    o = sn(zi.ResolutionKind.Range);
                e.forEach(e => {
                    const l = zi.Interval.parse(e);
                    l.isMinuteHours() ? a.items.push(e) : l.isMinutes() ? (0,
                        zi.isHour)(Number(l.multiplier())) ? a.items.push(e) : n.items.push(e) : l.isSeconds() ? i.items.push(e) : l.isDWM() ? s.items.push(e) : l.isRange() ? o.items.push(e) : l.isTicks() && t.items.push(e)
                });
                return [t, i, n, a, s, o].filter(e => 0 !== e.items.length)
            }

            function sn(e) {
                return {
                    id: e,
                    name: nn[e],
                    items: []
                }
            }
            const on = "smallTabletSectionTitle-bomKrWcX";

            function ln(e) {
                const {
                    children: t,
                    title: i,
                    className: n
                } = e;
                return (0, a.jsxs)("div", {
                    className: n,
                    children: [(0, a.jsx)("div", {
                        className: on,
                        role: "heading",
                        "aria-level": 2,
                        children: i
                    }), t]
                })
            }
            const rn = "section-vigyTdy1",
                dn = "addCustomInterval-vigyTdy1",
                un = "addCustomIntervalDesktop-vigyTdy1";
            var cn = i(266100),
                hn = i.n(cn);

            function vn(e) {
                const {
                    intervals: t,
                    isCustomIntervalsEnabled: n,
                    isFavoritingAllowed: s,
                    activeInterval: o,
                    lastAddedInterval: l,
                    menuViewState: r,
                    intervalsMenuViewStateService: u,
                    scrollContainerRef: v,
                    onOpenAddIntervalDialog: m,
                    onSelectInterval: p,
                    onRemoveInterval: f,
                    onClickFavorite: g,
                    onSectionStateChange: b,
                    isIntervalFavorite: x,
                    isIntervalDefault: C,
                    isSmallTablet: S,
                    viewMode: y
                } = e, _ = an(t), T = n ? 1 : 0, M = _.length + T;
                return (0, a.jsxs)(a.Fragment, {
                    children: [function() {
                        if (!n) return [];
                        const e = h.t(null, {
                            context: "header toolbar intervals menu item"
                        }, i(572239));
                        if ("legacy" === y) return [(0, a.jsx)(E.AccessibleMenuItem, {
                            role: "row",
                            "aria-haspopup": "dialog",
                            "aria-level": 1,
                            "aria-posinset": 1,
                            "aria-setsize": M,
                            className: d()(dn, !S && un),
                            onClick: m,
                            label: (0, Et.appendEllipsis)(e),
                            icon: hn(),
                            dontClosePopup: !0,
                            dataQaId: "add-custom-interval-button"
                        }, "add-dialog"), I("custom-interval-separator")];
                        return [(0, a.jsx)(L.MenuItem, {
                            role: "row",
                            ariaHaspopup: "dialog",
                            ariaLabel: e,
                            ariaLevel: 1,
                            title: (0, a.jsx)("span", {
                                role: "gridcell",
                                "aria-colspan": 3,
                                children: (0, Et.appendEllipsis)(e)
                            }),
                            leftSlot: (0, a.jsx)(N.SvgIconListItemPart, {
                                iconSvg: hn()
                            }),
                            onClick: m,
                            dontClosePopup: !0,
                            "data-role": "menuitem",
                            dataQaId: "add-custom-interval-button"
                        }, "add-dialog"), I("custom-interval-divider")]
                    }(), function() {
                        const t = 1 === _.length,
                            i = _.map((i, n) => function(t) {
                                const {
                                    group: i,
                                    isSingle: n,
                                    ariaPosInSet: d,
                                    ariaSetSize: c
                                } = t, h = [], m = n ? 1 : 2, w = i.items.map((t, n) => function(t) {
                                    const {
                                        interval: i,
                                        ariaLevel: n,
                                        ariaPosInSet: r,
                                        ariaSetSize: d
                                    } = t, u = i === o;
                                    if ("legacy" === y) return (0, a.jsx)(tn, {
                                        role: "row",
                                        "aria-level": n,
                                        "aria-posinset": r,
                                        "aria-setsize": d,
                                        "aria-selected": u,
                                        isSmallTablet: S,
                                        interval: i,
                                        hint: (0, Pi.getTranslatedResolutionModel)(i).hint,
                                        isSignaling: l === i,
                                        isFavoritingAllowed: s,
                                        isDisabled: !(0, Di.isAvailable)(i, e.linking),
                                        isFavorite: x(i),
                                        isRemovable: !C(i),
                                        isActive: u,
                                        onClick: p,
                                        onClickRemove: f,
                                        onClickFavorite: g,
                                        scrollContainerRef: v,
                                        "data-value": i
                                    }, i);
                                    return (0, a.jsx)(Gi, {
                                        interval: i,
                                        ariaLevel: n,
                                        hint: (0, Pi.getTranslatedResolutionModel)(i).hint,
                                        isSignaling: l === i,
                                        isFavoritingAllowed: s,
                                        isDisabled: !(0, Di.isAvailable)(i, e.linking),
                                        isFavorite: x(i),
                                        isRemovable: !C(i),
                                        isSelected: u,
                                        onClick: p,
                                        onClickRemove: f,
                                        onClickFavorite: g,
                                        scrollContainerRef: v
                                    }, i)
                                }({
                                    interval: t,
                                    ariaLevel: m,
                                    ariaPosInSet: n + 1,
                                    ariaSetSize: i.items.length
                                }));
                                if (n) h.push(...w);
                                else if ("legacy" === y && S) h.push((0, a.jsx)(ln, {
                                    title: i.name,
                                    children: w
                                }, i.id));
                                else if ("legacy" === y) {
                                    if (!u.isAllowed(i.id)) return [];
                                    h.push((0, a.jsx)(kt, {
                                        role: "row",
                                        "aria-posinset": d,
                                        "aria-setsize": c,
                                        "aria-level": 1,
                                        className: rn,
                                        summary: i.name,
                                        open: !r[i.id],
                                        onStateChange: b(i.id),
                                        children: w
                                    }, i.id))
                                } else {
                                    if (!u.isAllowed(i.id)) return [];
                                    const e = i.id,
                                        t = !S,
                                        n = r[e] ? ? !1,
                                        s = t ? () => b(e)(n) : void 0;
                                    h.push((0, a.jsx)(Re.SectionListItem, {
                                        title: (0, a.jsx)("span", {
                                            role: "gridcell",
                                            "aria-colspan": 3,
                                            children: i.name
                                        }),
                                        ariaLabel: i.name,
                                        isWrapped: t ? n : void 0,
                                        onClick: t ? s : void 0,
                                        itemRole: "row",
                                        "data-role": "menuitem",
                                        groupRole: "rowgroup",
                                        ariaLevel: 1,
                                        children: w
                                    }, e))
                                }
                                return h.unshift(I(`begin-${i.name}`)), h.push(I(`end-${i.name}`)), h
                            }({
                                group: i,
                                isSingle: t,
                                ariaPosInSet: n + 1 + T,
                                ariaSetSize: M
                            }));
                        return function(e) {
                            let t = !1;
                            return e.filter((e, i, n) => {
                                let a = !0;
                                const s = e.type === w.PopupMenuSeparator || e.type === c.DividerListItem;
                                return s && (0 !== i && i !== n.length - 1 || (a = !1), t && (a = !1)), t = s, a
                            })
                        }([].concat(...i))
                    }()]
                });

                function I(e) {
                    return "legacy" === y ? (0, a.jsx)(w.PopupMenuSeparator, {}, e) : (0, a.jsx)(c.DividerListItem, {
                        role: "separator"
                    }, e)
                }
            }
            const mn = (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && (0, pi.isFeatureEnabled)("intervals_menu_new_design");
            var pn = i(983065),
                fn = i(665347),
                gn = i(158343),
                bn = i(575702),
                xn = i(87081),
                wn = i(625698);

            function Cn(e, t, i) {
                const n = t.intervals.includes(e);
                return {
                    interval: e,
                    isCurrent: e === t.current,
                    isFavorite: void 0 !== t.favorites && t.favorites.includes(e),
                    isAvailable: (0, Di.isAvailable)(e, i),
                    isListed: n,
                    isLocked: t.defaultIntervals.includes(e) || !n && !t.isCustomIntervalsEnabled
                }
            }

            function Sn(e, t, i) {
                return function(e) {
                    const t = e.filter(e => e.id === zi.ResolutionKind.Ticks),
                        i = e.filter(e => e.id !== zi.ResolutionKind.Ticks),
                        n = i.findIndex(e => e.id === zi.ResolutionKind.Range);
                    return n < 0 ? [...i, ...t] : [...i.slice(0, n), ...t, ...i.slice(n)]
                }(an(e)).map(e => {
                    const n = [...e.items].sort(Tn).map(e => Cn(e, t, i));
                    return {
                        id: e.id,
                        name: e.name,
                        items: n,
                        rows: yn(n)
                    }
                })
            }

            function yn(e) {
                const t = [];
                for (let i = 0; i < e.length; i += 4) t.push(e.slice(i, i + 4));
                return t
            }

            function _n(e) {
                return (0, Pi.getTranslatedResolutionModel)(e).hint
            }

            function Tn(e, t) {
                const i = zi.Interval.parse(e),
                    n = zi.Interval.parse(t);
                return i.isTicks() || i.isRange() ? i.multiplier() - n.multiplier() : i.inMilliseconds(0) - n.inMilliseconds(0)
            }
            const Mn = [{
                aliases: ["m", "min", "mins", "minute", "minutes"],
                toResolution: e => `${e}`
            }, {
                aliases: ["s", "sec", "secs", "second", "seconds"],
                toResolution: e => `${e}S`
            }, {
                aliases: ["h", "hr", "hrs", "hour", "hours"],
                toResolution: e => "" + 60 * e
            }, {
                aliases: ["d", "day", "days"],
                toResolution: e => `${e}D`
            }, {
                aliases: ["w", "wk", "wks", "week", "weeks"],
                toResolution: e => `${e}W`
            }, {
                aliases: ["M", "mo", "mos", "mon", "month", "months"],
                toResolution: e => `${e}M`
            }, {
                aliases: ["t", "tick", "ticks"],
                toResolution: e => `${e}T`
            }, {
                aliases: ["r", "range", "ranges"],
                toResolution: e => `${e}R`
            }];

            function In(e, t) {
                if ("" === t) return 2;
                if (e.aliases.includes(t)) return 0;
                const i = t.toLowerCase();
                return e.aliases.some(e => e.toLowerCase() === i) ? 1 : e.aliases.some(e => e.toLowerCase().startsWith(i)) ? 2 : null
            }

            function An(e, t) {
                const i = /^(\d+)\s*([a-zA-Z]*)$/.exec(e.trim());
                if (null === i || !t.startsWith(i[1])) return [{
                    highlight: !1,
                    text: t
                }];
                const [, n, a] = i, s = t.slice(n.length), o = s.trimStart(), l = s.slice(0, s.length - o.length), r = "" !== a && o.toLowerCase().startsWith(a.toLowerCase()) ? a.length : 0;
                if (0 === r) return [{
                    highlight: !0,
                    text: n
                }, {
                    highlight: !1,
                    text: s
                }].filter(e => "" !== e.text);
                return [{
                    highlight: !0,
                    text: n
                }, {
                    highlight: !1,
                    text: l
                }, {
                    highlight: !0,
                    text: o.slice(0, r)
                }, {
                    highlight: !1,
                    text: o.slice(r)
                }].filter(e => "" !== e.text)
            }
            var kn = i(421347),
                Hn = i(859478),
                Fn = i(775428),
                En = i(295315),
                jn = i(394197),
                Nn = i(565965),
                Ln = i(254285);

            function Rn(e) {
                const {
                    item: t,
                    id: i,
                    title: n,
                    onFavorite: s,
                    onSelect: o
                } = e;
                return (0, a.jsx)(L.MenuItem, {
                    dataQaId: "interval-search-result",
                    "data-role": "menuitem",
                    title: n,
                    listItemButtonId: i,
                    selected: t.isCurrent,
                    disabled: !t.isAvailable,
                    rightSlot: (0, a.jsx)(On, {
                        item: t,
                        onFavorite: s
                    }),
                    dontClosePopup: !0,
                    onClick: () => o(t.interval)
                })
            }

            function Vn(e) {
                const {
                    item: t,
                    id: i,
                    title: n,
                    ariaLevel: s,
                    onFavorite: o,
                    onToggleListed: l
                } = e, r = 2 - (void 0 !== o && t.isListed ? 1 : 0);
                return (0, a.jsx)(Ln.MenuCheckboxItem, {
                    dataQaId: "interval-list-item",
                    "data-role": "menuitem",
                    role: "row",
                    ariaLevel: s,
                    checked: t.isListed,
                    checkboxDisabled: t.isLocked,
                    title: (0, a.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": r,
                        children: n
                    }),
                    listItemButtonId: i,
                    rightSlot: (0, a.jsx)(On, {
                        item: t,
                        role: "gridcell",
                        onFavorite: o
                    }),
                    onClick: t.isLocked ? void 0 : () => l(t.interval, t.isListed)
                })
            }

            function Bn(e, t) {
                const [i] = (0, we.queryMenuElements)(e.currentTarget), n = t.current;
                if (38 === (0, A.hashFromEvent)(e) && void 0 !== i && null !== n && i.contains(e.target)) return e.preventDefault(), void n.focus();
                (0, we.handleAccessibleMenuKeyDown)(e)
            }

            function On(e) {
                const {
                    item: t,
                    role: i,
                    onFavorite: n
                } = e;
                return void 0 !== n && t.isListed ? (0, a.jsx)(V.ContextAction, {
                    hideIfNoHover: !t.isFavorite,
                    role: i,
                    children: (0, a.jsx)(R.FavoriteIconButton, {
                        isFavorite: t.isFavorite,
                        onClick: () => n(t.interval)
                    })
                }) : null
            }
            var Dn = i(576493),
                Pn = i.n(Dn);
            const zn = "field-RpIu9eMJ",
                Zn = "notApplicable-RpIu9eMJ",
                Wn = "results-RpIu9eMJ",
                Un = "resultsContent-RpIu9eMJ",
                qn = "suggestions-RpIu9eMJ",
                Kn = "enterTarget-RpIu9eMJ",
                Qn = "match-RpIu9eMJ";

            function Gn(e) {
                const {
                    linking: t,
                    isCustomIntervalsEnabled: n,
                    isMobile: o,
                    menuLabelledby: l,
                    text: r,
                    fieldRef: c,
                    isValidInterval: v,
                    onTextChange: m,
                    onSelect: p,
                    onToggleListed: f,
                    onFavorite: g,
                    onArrowDownFromEmptyField: b,
                    children: x
                } = e, w = (0, s.useRef)(null), C = (0, s.useId)(), S = (0, s.useId)(), y = void 0 !== f, _ = "" !== r.trim(), T = _ ? function(e, t) {
                    const i = e.trim().match(/^(\d+)\s*([a-zA-Z]*)$/);
                    if (!i) return [];
                    const n = Number(i[1]);
                    if (0 === n) return [];
                    const a = i[2];
                    return Mn.map((e, t) => ({
                        unit: e,
                        order: t,
                        score: In(e, a)
                    })).filter(e => null !== e.score).sort((e, t) => (e.score ? ? 0) - (t.score ? ? 0) || e.order - t.order).map(e => zi.Interval.parse(e.unit.toResolution(n))).filter(e => e.isValid() && t(e.value())).map(e => e.value())
                }(r, v).filter(t => n || e.intervals.includes(t)).map(i => Cn(i, e, t)) : [], M = _ && 0 === T.length, I = _ ? function(e, t) {
                    const i = /^\d+$/.exec(e.trim());
                    if (null === i) return t[0];
                    const n = String(Number(i[0]));
                    return t.includes(n) ? n : void 0
                }(r, T.filter(e => y ? !e.isLocked : e.isAvailable).map(e => e.interval)) : void 0;
                return (0, a.jsxs)(a.Fragment, {
                    children: [(0, a.jsx)("div", {
                        className: zn,
                        "data-qa-id": "interval-search-field",
                        children: (0, a.jsx)(Fn.Input, {
                            size: o ? Fn.InputSize.Medium : Fn.InputSize.Small,
                            value: r,
                            intent: M ? En.TextboxViewBoxIntent.Danger : En.TextboxViewBoxIntent.Default,
                            placeholder: n ? h.t(null, {
                                replace: {
                                    examples: "5m, 2h, 1D"
                                }
                            }, i(323913)) : h.t(null, {
                                replace: {
                                    examples: "5m, 2h, 1D"
                                },
                                context: "interval dropdown field"
                            }, i(778391)),
                            ariaLabel: h.t(null, {
                                context: "interval dropdown field"
                            }, i(104670)),
                            autoComplete: "off",
                            disableFocusRing: !0,
                            blinkingCaret: !0,
                            inputRef: c,
                            ariaControls: T.length > 0 ? S : void 0,
                            ariaActivedescendant: void 0 === I ? void 0 : k(I),
                            endSlot: "" === r ? void 0 : (0, a.jsx)(Hn.EndSlot, {
                                icon: !0,
                                children: (0, a.jsx)(Fn.InputInteractiveWrapper, {
                                    children: (0, a.jsx)(kn.LightButton, {
                                        dataQaId: "clear-interval-search-button",
                                        className: "apply-common-tooltip",
                                        size: o ? gn.ButtonSize.Small : gn.ButtonSize.XSmall,
                                        variant: gn.ButtonVariant.Ghost,
                                        startSlot: (0, a.jsx)(u.Icon, {
                                            icon: Pn()
                                        }),
                                        title: h.t(null, {
                                            context: "search button"
                                        }, i(627684)),
                                        tabIndex: -1,
                                        iconOnly: !0,
                                        onClick: function() {
                                            m("");
                                            const e = c.current;
                                            null !== e && e.focus()
                                        }
                                    })
                                })
                            }),
                            onChange: function(e) {
                                m(e.target.value)
                            },
                            inputOnKeyDown: function(t) {
                                const i = (0, A.hashFromEvent)(t);
                                if (13 === i && _) {
                                    if (t.preventDefault(), void 0 === I) return;
                                    return void(y ? f(I, e.intervals.includes(I)) : p(I))
                                }
                                if (40 !== i) return;
                                if (!_) return void(void 0 !== b && (t.preventDefault(), b()));
                                t.preventDefault();
                                const n = void 0 === I ? null : document.getElementById(k(I));
                                if (null !== n) return void n.focus();
                                null !== w.current && (0, we.focusFirstMenuItem)(w.current)
                            }
                        })
                    }), M && (0, a.jsx)("div", {
                        className: Zn,
                        "data-qa-id": "interval-search-not-applicable",
                        children: h.t(null, void 0, i(143412))
                    }), !M && (0, a.jsxs)(Nn.OverlayScrollWrapper, {
                        className: Wn,
                        wrapperClassName: Un,
                        children: [!_ && x, _ && y && (0, a.jsx)("div", {
                            ref: w,
                            role: "treegrid",
                            "aria-labelledby": l,
                            onKeyDown: F,
                            children: (0, a.jsx)("div", {
                                id: S,
                                className: qn,
                                role: "rowgroup",
                                "aria-label": h.t(null, {
                                    context: "interval dropdown"
                                }, i(834320)),
                                children: T.map(e => (0, a.jsx)("div", {
                                    className: d()(e.interval === I && Kn),
                                    children: (0, a.jsx)(Vn, {
                                        item: e,
                                        id: k(e.interval),
                                        title: H(e.interval),
                                        ariaLevel: 1,
                                        onFavorite: g,
                                        onToggleListed: f
                                    })
                                }, e.interval))
                            })
                        }), _ && !y && (0, a.jsx)("div", {
                            ref: w,
                            role: "menu",
                            "aria-labelledby": l,
                            onKeyDown: F,
                            children: (0, a.jsx)("div", {
                                id: S,
                                className: qn,
                                role: "group",
                                "aria-label": h.t(null, {
                                    context: "interval dropdown"
                                }, i(834320)),
                                children: T.map(e => (0, a.jsx)("div", {
                                    className: d()(e.interval === I && Kn),
                                    children: (0, a.jsx)(Rn, {
                                        item: e,
                                        id: k(e.interval),
                                        title: H(e.interval),
                                        onFavorite: g,
                                        onSelect: p
                                    })
                                }, e.interval))
                            })
                        })]
                    })]
                });

                function k(e) {
                    return `${C}-${e}`
                }

                function H(e) {
                    return (0, a.jsx)("span", {
                        children: (0, a.jsx)(jn.HighlightedText, {
                            hightlightedParts: An(r, _n(e)),
                            highlightClassname: Qn
                        })
                    })
                }

                function F(e) {
                    Bn(e, c)
                }
            }
            var Yn = i(205241),
                $n = i(42114);
            const Jn = "reset-C_j4DgGv",
                Xn = "wrap-C_j4DgGv",
                ea = "slot-C_j4DgGv",
                ta = "hideable-C_j4DgGv",
                ia = ["startSlot", "endSlot"],
                na = ["children"];
            const aa = "toggleButtonAdaptiveLayout-BCtrRFY7",
                sa = "reset-BCtrRFY7",
                oa = function(e, t) {
                    const {
                        visibleContentProps: i = [],
                        hideableContentProps: n = []
                    } = t || {
                        visibleContentProps: ia,
                        hideableContentProps: na
                    }, s = [...i, ...n], o = s ? e => {
                        const t = {};
                        return s.forEach(i => {
                            i in e && void 0 !== e[i] && (t[i] = (0, a.jsxs)("div", {
                                className: ta,
                                children: [" ", e[i], " "]
                            }))
                        }), t
                    } : () => ({});
                    return function(t) {
                        const n = i.find(e => t[e]),
                            s = n ? {
                                [n]: (0, a.jsx)("div", {
                                    className: ea,
                                    children: t[n]
                                })
                            } : {},
                            l = o(t);
                        return (0, a.jsx)("div", {
                            className: Jn,
                            children: (0, a.jsx)("div", {
                                className: Xn,
                                children: (0, a.jsx)(e, { ...t,
                                    ...l,
                                    ...s
                                })
                            })
                        })
                    }
                }($n.ToggleButtonLayoutDetailed, {
                    visibleContentProps: ["startSlot"],
                    hideableContentProps: ["children"]
                });

            function la(e) {
                return (0, a.jsx)("div", {
                    className: sa,
                    children: (0, a.jsx)("div", {
                        className: aa,
                        children: (0, a.jsx)(oa, { ...e
                        })
                    })
                })
            }
            var ra = i(59001);

            function da(e) {
                const {
                    children: t,
                    startSlot: i,
                    pressed: n,
                    size: s,
                    variant: o,
                    onClick: l,
                    stretch: r,
                    ellipsis: d,
                    dataQaId: u,
                    disabled: c
                } = e;
                return (0, a.jsx)(ra.ToggleButtonBase, {
                    pressed: n,
                    size: s,
                    variant: o,
                    onClick: l,
                    stretch: r,
                    shrink: d,
                    enableOverflowTooltip: !0,
                    dataQaId: u,
                    disabled: c,
                    children: (0, a.jsx)(la, {
                        ellipsis: d,
                        startSlot: i,
                        children: t
                    })
                })
            }
            var ua = i(59975),
                ca = i.n(ua),
                ha = i(230686),
                va = i.n(ha);
            const ma = "grid-L8sBGVaC",
                pa = "row-L8sBGVaC",
                fa = "cell-L8sBGVaC",
                ga = "favoriteMark-L8sBGVaC",
                ba = "favoriteMarkOn-L8sBGVaC",
                xa = "markHalo-L8sBGVaC",
                wa = '[data-qa-id~="interval-chip"]',
                Ca = '[data-role="row"]';

            function Sa(e) {
                const {
                    groups: t,
                    isMobile: n,
                    isFavoritingAllowed: o,
                    fieldRef: l,
                    onSelect: r,
                    onToggleFavorite: c,
                    onRemove: v
                } = e, [m, p] = (0, s.useState)(null), f = (0, s.useRef)(null), g = (0, s.useRef)(null), b = (0, s.useId)(), x = (0, s.useId)();
                return (0, a.jsxs)("div", {
                    ref: f,
                    onKeyDown: function(e) {
                        const t = f.current;
                        if (null === t) return;
                        const i = Array.from(t.querySelectorAll(wa)),
                            n = e.target,
                            a = i.indexOf(n);
                        if (a < 0) return;
                        const s = (0, A.hashFromEvent)(e);
                        let o = null;
                        if (36 === s) o = i[0];
                        else if (35 === s) o = i[i.length - 1];
                        else switch ((0, k.mapKeyCodeToDirection)(s)) {
                            case k.NavigationDirection.InlinePrev:
                                o = a > 0 ? i[a - 1] : null;
                                break;
                            case k.NavigationDirection.InlineNext:
                                o = a < i.length - 1 ? i[a + 1] : null;
                                break;
                            case k.NavigationDirection.BlockNext:
                                o = _a(t, n, 1);
                                break;
                            case k.NavigationDirection.BlockPrev:
                                o = _a(t, n, -1), null === o && (o = l.current);
                                break;
                            default:
                                return
                        }
                        e.preventDefault(), ya(o)
                    },
                    children: [t.map(e => (0, a.jsx)(Re.SectionListItem, {
                        title: e.name,
                        ariaLabel: e.name,
                        children: (0, a.jsx)("div", {
                            className: ma,
                            role: "group",
                            "aria-label": e.name,
                            children: e.rows.map(e => (0, a.jsx)("div", {
                                className: pa,
                                "data-role": "row",
                                children: e.map(e => {
                                    return (0, a.jsxs)("div", {
                                        className: d()(fa, "apply-common-tooltip"),
                                        title: _n(e.interval),
                                        "data-interval": e.interval,
                                        onContextMenu: t => function(e, t) {
                                            if (!o && t.isLocked) return;
                                            e.preventDefault(), g.current = e.currentTarget, p(t)
                                        }(t, e),
                                        children: [(0, a.jsx)(da, {
                                            size: n ? ra.ToggleButtonBaseSize.Small : ra.ToggleButtonBaseSize.XSmall,
                                            variant: ra.ToggleButtonBaseVariant.Filled,
                                            dataQaId: "interval-chip",
                                            pressed: e.isCurrent,
                                            disabled: !e.isAvailable,
                                            stretch: !0,
                                            onClick: () => r(e.interval),
                                            children: (t = e.interval, (0, Pi.getTranslatedResolution)(t))
                                        }), o && (0, a.jsxs)("span", {
                                            className: d()(ga, e.isFavorite && ba),
                                            children: [(0, a.jsx)("span", {
                                                className: xa,
                                                children: (0, a.jsx)(u.Icon, {
                                                    icon: ca()
                                                })
                                            }), (0, a.jsx)(R.FavoriteIconButton, {
                                                isFavorite: e.isFavorite,
                                                onClick: () => c(e.interval)
                                            })]
                                        })]
                                    }, e.interval);
                                    var t
                                })
                            }, e[0].interval))
                        })
                    }, e.id)), null !== m && (0, a.jsx)(Yn.MenuPopover, {
                        isOpen: !0,
                        anchorId: b,
                        anchorButtonRef: g,
                        contentId: x,
                        onClose: w,
                        items: function(e) {
                            const t = [];
                            o && t.push({
                                title: e.isFavorite ? h.t(null, {
                                    context: "interval dropdown"
                                }, i(525770)) : h.t(null, {
                                    context: "interval dropdown"
                                }, i(281078)),
                                iconSvg: e.isFavorite ? ca() : va(),
                                onClick: () => {
                                    c(e.interval), w()
                                }
                            });
                            e.isLocked || t.push({
                                title: h.t(null, {
                                    context: "action"
                                }, i(108)),
                                iconSvg: Ct(),
                                onClick: () => {
                                    v(e.interval), p(null), ya(l.current)
                                }
                            });
                            return t
                        }(m)
                    })]
                });

                function w() {
                    p(null);
                    const e = g.current;
                    null !== e && ya(e.querySelector(wa))
                }
            }

            function ya(e) {
                null !== e && e.focus()
            }

            function _a(e, t, i) {
                const n = t.closest(Ca);
                if (null === n) return null;
                const a = Array.from(e.querySelectorAll(Ca)),
                    s = a[a.indexOf(n) + i];
                if (void 0 === s) return null;
                const o = Array.from(n.children).findIndex(e => e.contains(t)),
                    l = Array.from(s.querySelectorAll(wa));
                return l[Math.min(o, l.length - 1)]
            }
            const Ta = "list-v8Qb6uOr";

            function Ma(e) {
                const {
                    groups: t,
                    labelledby: i,
                    fieldRef: n,
                    onFavorite: o,
                    onToggleListed: l
                } = e, r = (0, s.useId)();
                return (0, a.jsx)("div", {
                    role: "treegrid",
                    "aria-labelledby": i,
                    onKeyDown: function(e) {
                        Bn(e, n)
                    },
                    children: t.map(e => (0, a.jsx)(Re.SectionListItem, {
                        title: (0, a.jsx)("span", {
                            role: "gridcell",
                            "aria-colspan": 3,
                            children: e.name
                        }),
                        ariaLabel: e.name,
                        itemRole: "row",
                        groupRole: "rowgroup",
                        ariaLevel: 1,
                        children: (0, a.jsx)("div", {
                            className: Ta,
                            children: e.items.map(e => (0, a.jsx)(Vn, {
                                item: e,
                                id: `${r}-${e.interval}`,
                                title: _n(e.interval),
                                ariaLevel: 1 === t.length ? 1 : 2,
                                onFavorite: o,
                                onToggleListed: l
                            }, e.interval))
                        })
                    }, e.id))
                })
            }
            var Ia = i(20839),
                Aa = i.n(Ia);
            const ka = "menu-tnnpdsYI",
                Ha = "mobile-tnnpdsYI",
                Fa = "header-tnnpdsYI",
                Ea = "title-tnnpdsYI",
                ja = "headerActions-tnnpdsYI",
                Na = "doneAction-tnnpdsYI",
                La = "editHintPlaceholder-tnnpdsYI";

            function Ra(e) {
                const {
                    intervals: t,
                    defaultIntervals: n,
                    current: o,
                    favorites: l,
                    linking: r,
                    isCustomIntervalsEnabled: u,
                    isFavoritingAllowed: c,
                    isMobile: v,
                    fieldRef: m,
                    isValidInterval: p,
                    onSelect: f,
                    onAdd: g,
                    onRemove: b,
                    onToggleFavorite: x
                } = e, [w, C] = (0, s.useState)(""), [S, y] = (0, s.useState)(!1), [_, T] = (0, s.useState)(!v), [M, I] = (0, s.useState)([]), A = (0, s.useRef)(null), k = (0, s.useId)(), H = (0, s.useContext)(Ue.MenuContext);
                (0, s.useEffect)(() => {
                    null !== H && H.update()
                }, [H, w, S]);
                const F = {
                    intervals: t,
                    defaultIntervals: n,
                    current: o,
                    favorites: l,
                    isCustomIntervalsEnabled: u
                };
                return (0, a.jsxs)("div", {
                    ref: A,
                    className: d()(ka, v && Ha),
                    children: [S ? (0, a.jsxs)("div", {
                        className: Fa,
                        children: [(0, a.jsx)("div", {
                            className: Ea,
                            children: (0, a.jsx)(bn.TitleListItem, {
                                title: h.t(null, {
                                    context: "interval dropdown header"
                                }, i(481501)),
                                titleId: k
                            })
                        }), (0, a.jsx)("div", {
                            className: d()(ja, Na),
                            children: (0, a.jsx)(fn.TextButton, {
                                dataQaId: "done-editing-interval-list-button",
                                color: gn.ButtonColor.Brand,
                                size: gn.ButtonSize.Small,
                                onClick: function() {
                                    I([]), C(""), y(!1)
                                },
                                children: h.t(null, {
                                    context: "finish editing a list"
                                }, i(744130))
                            })
                        })]
                    }) : (0, a.jsxs)("div", {
                        className: Fa,
                        children: [(0, a.jsx)("div", {
                            className: Ea,
                            children: (0, a.jsx)(bn.TitleListItem, {
                                title: h.t(null, {
                                    context: "interval dropdown header"
                                }, i(768825)),
                                titleId: k
                            })
                        }), (u || c) && (0, a.jsxs)("div", {
                            className: ja,
                            children: [(0, a.jsx)(fn.TextButton, {
                                className: "apply-common-tooltip",
                                title: h.t(null, {
                                    context: "interval dropdown header"
                                }, i(481501)),
                                "data-tooltip-show-on-focus": "true",
                                color: gn.ButtonColor.Gray,
                                size: gn.ButtonSize.Small,
                                iconOnly: !0,
                                ariaLabel: h.t(null, {
                                    context: "interval dropdown header"
                                }, i(481501)),
                                dataQaId: "edit-interval-list-button",
                                onClick: function() {
                                    _ && (wn.defaultHintStateHandler.setHintState(We.WorkspaceContainersSettingsKey.IntervalPickerEditHint), T(!1));
                                    y(!0)
                                },
                                children: (0, a.jsx)(pn.BlockIcon, {
                                    icon: Aa()
                                })
                            }), _ && (0, a.jsx)(xn.HintReferenceable, {
                                placement: "right",
                                enableFlip: !1,
                                title: h.t(null, {
                                    context: "interval dropdown hint title"
                                }, i(965900)),
                                text: h.t(null, {
                                    context: "interval dropdown hint"
                                }, i(694479)),
                                buttonText: h.t(null, {
                                    context: "hint_action"
                                }, i(66596)),
                                placeHolderClassName: La,
                                settingsHintKey: We.WorkspaceContainersSettingsKey.IntervalPickerEditHint,
                                showUntil: "2027-01-02",
                                hintStateHandler: wn.defaultHintStateHandler
                            })]
                        })]
                    }), (0, a.jsx)(Gn, { ...F,
                        linking: r,
                        isMobile: v,
                        menuLabelledby: k,
                        text: w,
                        fieldRef: m,
                        isValidInterval: p,
                        onTextChange: C,
                        onSelect: f,
                        onToggleListed: S ? E : void 0,
                        onFavorite: c ? x : void 0,
                        onArrowDownFromEmptyField: function() {
                            const e = A.current;
                            if (null === e) return;
                            if (S) return void(0, we.focusFirstMenuItem)(e);
                            let t = e.querySelector(`[data-interval="${o}"] button`);
                            null === t && (t = e.querySelector("[data-interval] button"));
                            null !== t && t.focus()
                        },
                        children: S ? (0, a.jsx)(Ma, {
                            groups: Sn((0, Di.mergeResolutions)(t, M), F, r),
                            labelledby: k,
                            fieldRef: m,
                            onFavorite: c ? x : void 0,
                            onToggleListed: E
                        }) : (0, a.jsx)(Sa, {
                            groups: Sn(t, F, r),
                            isMobile: v,
                            isFavoritingAllowed: c,
                            fieldRef: m,
                            onSelect: f,
                            onToggleFavorite: x,
                            onRemove: b
                        })
                    })]
                });

                function E(e, t) {
                    if (t) return b(e), void I(t => [...t, e]);
                    g(e)
                }
            }
            const Va = "button-HNxWMF1j",
                Ba = "menuBtn-HNxWMF1j",
                Oa = "dropdown-HNxWMF1j",
                Da = "newView-HNxWMF1j",
                Pa = "desktop-HNxWMF1j",
                za = "picker-HNxWMF1j",
                Za = "menuContent-HNxWMF1j",
                Wa = "group-HNxWMF1j",
                Ua = {
                    timeInterval: h.t(null, void 0, i(694637))
                },
                qa = (0, Ce.hotKeySerialize)({
                    keys: [","],
                    text: h.t(null, void 0, i(548690))
                }),
                Ka = (0, _.registryContextType)(),
                Qa = new qi.Delegate,
                Ga = s.lazy(async () => ({
                    default: (await Promise.all([i.e(82306), i.e(3785), i.e(57817), i.e(63082), i.e(96066), i.e(54562), i.e(62598), i.e(27611), i.e(71026), i.e(88804), i.e(69446), i.e(56438), i.e(76467), i.e(51686)]).then(i.bind(i, 232213))).ToolWidgetIntervalsAddDialog
                }));
            class Ya extends s.PureComponent {
                componentDidMount() {
                    const {
                        favoriteIntervalsService: e,
                        intervalService: t,
                        intervalsMenuViewStateService: i,
                        linking: n
                    } = this.context;
                    e.getOnChange().subscribe(this, this._handleChangeFavorites), i.getOnChange().subscribe(this, this._handleChangeMenuViewState), t.getOnChange().subscribe(this, this._handleChangeCustoms), n.interval.subscribe(this._handleChangeInterval), n.intraday.subscribe(this._bindedForceUpdate), n.seconds.subscribe(this._bindedForceUpdate), n.ticks.subscribe(this._bindedForceUpdate), n.range.subscribe(this._bindedForceUpdate), n.supportedResolutions.subscribe(this._handleChangeSupportedResolutions), n.dataFrequencyResolution.subscribe(this._bindedForceUpdate), Qi.globalCloseDelegate.subscribe(this, this._handleGlobalClose)
                }
                componentWillUnmount() {
                    const {
                        favoriteIntervalsService: e,
                        intervalService: t,
                        intervalsMenuViewStateService: i,
                        linking: n
                    } = this.context;
                    e.getOnChange().unsubscribe(this, this._handleChangeFavorites), i.getOnChange().unsubscribe(this, this._handleChangeMenuViewState), t.getOnChange().unsubscribe(this, this._handleChangeCustoms), n.interval.unsubscribe(this._handleChangeInterval),
                        n.intraday.unsubscribe(this._bindedForceUpdate), n.seconds.unsubscribe(this._bindedForceUpdate), n.ticks.unsubscribe(this._bindedForceUpdate), n.range.unsubscribe(this._bindedForceUpdate), n.supportedResolutions.unsubscribe(this._handleChangeSupportedResolutions), n.dataFrequencyResolution.unsubscribe(this._bindedForceUpdate), Qi.globalCloseDelegate.unsubscribe(this, this._handleGlobalClose)
                }
                componentDidUpdate(e, t) {
                    this.state.lastAddedInterval && setTimeout(() => this.setState({
                        lastAddedInterval: void 0
                    }), 1600)
                }
                render() {
                    const {
                        isShownQuicks: e,
                        id: t
                    } = this.props, {
                        activeInterval: i,
                        customs: o,
                        lastNotQuicked: l,
                        isAddIntervalDialogOpened: r
                    } = this.state, u = this._getQuicks(), c = (0, Pi.sortResolutions)([...u]);
                    void 0 !== i && c.includes(i) ? void 0 !== l && c.push(l) : void 0 !== i && c.push(i);
                    const h = (!(!e || 0 === u.length) || void 0) && c.length > 1,
                        v = {},
                        m = (0, Di.mergeResolutions)(this._defaultIntervals, o),
                        g = void 0 !== i ? m.concat(i) : m;
                    (void 0 !== l ? g.concat(l) : g).filter(e => (0, Di.isAvailable)(e, this.context.linking)).forEach(e => v[e] = !0);
                    const x = void 0 !== i ? (0, Pi.getTranslatedResolutionModel)(i) : null;
                    return (0, a.jsxs)(f.ToolWidgetRowWrap, {
                        id: t,
                        children: [h && (0, a.jsx)(F, {
                            className: Wa,
                            orientation: "horizontal",
                            children: c.map((e, t) => {
                                const n = (0, Pi.getTranslatedResolutionModel)(e);
                                return (0, a.jsx)(b, {
                                    role: "radio",
                                    className: Va,
                                    text: (0, a.jsx)(Ui, {
                                        value: n.mayOmitMultiplier ? void 0 : n.multiplier,
                                        metric: n.shortKind
                                    }),
                                    hint: n.hint,
                                    "aria-checked": i === e,
                                    isActive: i === e,
                                    isDisabled: !v[e],
                                    onClick: this._handeQuickClick,
                                    onClickArg: e,
                                    "data-value": e
                                }, t)
                            })
                        }), (0, a.jsx)(C.MatchMedia, {
                            rule: S.DialogBreakpoints.TabletSmall,
                            children: e => (0, a.jsxs)(s.Fragment, {
                                children: [(0, a.jsx)(Ki.CloseDelegateContext.Provider, {
                                    value: Qa,
                                    children: (0, a.jsx)(p.ToolbarMenuButton, {
                                        arrow: Boolean(h),
                                        closeOnClickOutside: !r,
                                        content: h || null === x ? void 0 : (0, a.jsx)(f.ToolWidgetRowWrap, {
                                            className: Za,
                                            children: (0, a.jsx)(Ui, {
                                                value: x.mayOmitMultiplier ? void 0 : x.multiplier,
                                                metric: x.shortKind
                                            })
                                        }),
                                        hotKey: h ? qa : void 0,
                                        className: Ba,
                                        ref: this._menu,
                                        isDrawer: e,
                                        onClick: this._trackClick,
                                        tooltip: h || null === x ? Ua.timeInterval : x.hint,
                                        menuReference: this._menuItemsContainerRef,
                                        menuRole: mn ? void 0 : "treegrid",
                                        drawerReference: this._drawerContainerRef,
                                        enableScrollCompensation: (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus"),
                                        onMenuFocus: mn ? this._handlePickerMenuFocus : void 0,
                                        children: mn ? (0, a.jsx)("div", {
                                            className: za,
                                            "data-qa-id": "interval-picker",
                                            children: (0, a.jsx)(Ra, {
                                                intervals: m,
                                                defaultIntervals: this._defaultIntervals,
                                                current: i,
                                                favorites: this.state.favorites,
                                                linking: this.context.linking,
                                                isCustomIntervalsEnabled: this._customIntervals,
                                                isFavoritingAllowed: Boolean(this.props.isFavoritingAllowed),
                                                isMobile: e,
                                                fieldRef: this._pickerFieldRef,
                                                isValidInterval: Di.isResolutionMultiplierValid,
                                                onSelect: this._handlePickerSelect,
                                                onAdd: this._handlePickerAdd,
                                                onRemove: this._handleRemoveInterval,
                                                onToggleFavorite: this._handleClickFavorite
                                            })
                                        }) : (0, a.jsx)("div", {
                                            className: d()(Oa, (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && Da, !e && Pa),
                                            children: (0, a.jsx)(vn, {
                                                linking: this.context.linking,
                                                intervals: m,
                                                isCustomIntervalsEnabled: this._customIntervals,
                                                isFavoritingAllowed: this.props.isFavoritingAllowed,
                                                activeInterval: this.state.activeInterval,
                                                lastAddedInterval: this.state.lastAddedInterval,
                                                menuViewState: this.state.menuViewState,
                                                intervalsMenuViewStateService: this.context.intervalsMenuViewStateService,
                                                scrollContainerRef: e ? this._drawerContainerRef : this._menuItemsContainerRef,
                                                onOpenAddIntervalDialog: this._handleOpenAddIntervalDialog,
                                                onSelectInterval: this._handleSelectInterval,
                                                onRemoveInterval: this._handleRemoveInterval,
                                                onClickFavorite: this._handleClickFavorite,
                                                onSectionStateChange: this._getHandleSectionStateChange,
                                                isIntervalFavorite: this._isIntervalFavorite,
                                                isIntervalDefault: this._isIntervalDefault,
                                                isSmallTablet: e,
                                                viewMode: (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? "new" : "legacy"
                                            })
                                        })
                                    })
                                }), r && (0, a.jsx)(s.Suspense, {
                                    fallback: null,
                                    children: (0, a.jsx)(Ga, {
                                        onAdd: this._handleAddInterval,
                                        onClose: this._handleCloseAddIntervalDialog,
                                        onUnmount: this._handleCloseAddIntervalDialog,
                                        intervalService: this.context.intervalService,
                                        isSmallTablet: e
                                    })
                                })]
                            })
                        })]
                    })
                }
                _updateDefaultIntervals() {
                    this._defaultIntervals = this.context.chartApiInstance.defaultResolutions().filter(Di.isIntervalEnabled).map(Oi.normalizeIntervalString)
                }
                _handleChangeFavorites(e) {
                    this.setState({
                        lastNotQuicked: void 0,
                        favorites: e
                    })
                }
                _handleChangeCustoms(e) {
                    this.setState({
                        customs: e
                    })
                }
                _handleChangeMenuViewState(e) {
                    this.setState({
                        menuViewState: e
                    }, () => {
                        this._menu.current && this._menu.current.update()
                    })
                }
                _getQuicks(e) {
                    return this.props.isShownQuicks && this.props.displayMode !== x.DisplayMode.Small ? void 0 === e ? this.state.favorites : e : []
                }
                _trackClick() {
                    (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.Interval)
                }
                constructor(e, t) {
                    super(e, t), this._defaultIntervals = [], this._menu = s.createRef(), this._menuItemsContainerRef = s.createRef(), this._drawerContainerRef = s.createRef(), this._pickerFieldRef = s.createRef(), this._handleChangeInterval = () => {
                        const e = this.context.linking.interval.value(),
                            {
                                activeInterval: t,
                                lastNotQuicked: i
                            } = this.state,
                            n = this._getQuicks();
                        this.setState({
                            activeInterval: (0, Oi.normalizeIntervalString)(e),
                            lastNotQuicked: void 0 === t || n.includes(t) ? i : t
                        })
                    }, this._handleChangeSupportedResolutions = e => {
                        this._updateDefaultIntervals(), this.forceUpdate()
                    }, this._bindedForceUpdate = () => {
                        this.forceUpdate()
                    }, this._isIntervalDefault = e => this._defaultIntervals.includes(e), this._isIntervalFavorite = e => this.state.favorites.includes(e), this._handleSelectInterval = (e, t, i) => {
                        const n = this.context.linking.interval.value();
                        void 0 === e || zi.Interval.isEqual(e, n) || this.context.linking.setIntervalAndLogInitiator(e, i ? ? "Header toolbar"), e && (0, he.trackEvent)(he.CategoryList.GUI, he.EventList.TimeInterval, e)
                    }, this._handleClickFavorite = e => {
                        e = (0, xe.ensureDefined)(e), this._isIntervalFavorite(e) ? this._handleRemoveFavorite(e) : this._handleAddFavorite(e)
                    }, this._handleAddFavorite = e => {
                        const {
                            favorites: t
                        } = this.state;
                        this.context.favoriteIntervalsService.set([...t, e])
                    }, this._handleRemoveFavorite = e => {
                        const {
                            favorites: t
                        } = this.state;
                        this.context.favoriteIntervalsService.set(t.filter(t => t !== e))
                    }, this._handleAddInterval = (e, t) => {
                        const {
                            intervalService: i,
                            intervalsMenuViewStateService: n
                        } = this.context, {
                            menuViewState: a
                        } = this.state, s = i.add(e, t);
                        if (s) {
                            this.setState({
                                lastAddedInterval: s
                            });
                            const e = zi.Interval.parseExt(s);
                            if (e.interval.isMinuteHours()) return void n.set({ ...a,
                                [zi.SpecialResolutionKind.Hours]: !1
                            });
                            const t = e.guiResolutionKind;
                            if (t === zi.ResolutionKind.Days || t === zi.ResolutionKind.Weeks || t === zi.ResolutionKind.Months) return void n.set({ ...a,
                                [zi.ResolutionKind.Days]: !1
                            });
                            n.set({ ...a,
                                [t]: !1
                            })
                        }
                    }, this._handleRemoveInterval = (e, t) => {
                        const {
                            intervalService: i
                        } = this.context, n = this._menuItemsContainerRef.current;
                        if (e) {
                            if (t && (0, ve.isKeyboardClick)(t) && n) {
                                const t = (0, we.queryMenuElements)(n),
                                    i = t.findIndex(t => t.matches(`[data-value="${e}"]`));
                                if (-1 !== i) {
                                    const e = t[i + 1] ? ? t[i - 1];
                                    e ? e.focus() : (0, we.focusFirstMenuItem)(n)
                                }
                            }
                            i.remove(e), this._handleRemoveFavorite(e)
                        }
                    }, this._getHandleSectionStateChange = e => t => {
                        const {
                            menuViewState: i
                        } = this.state, {
                            intervalsMenuViewStateService: n
                        } = this.context;
                        n.set({ ...i,
                            [e]: !t
                        })
                    }, this._handlePickerMenuFocus = e => {
                        const t = this._pickerFieldRef.current;
                        e.target === e.currentTarget && null !== t && t.focus()
                    }, this._handlePickerSelect = e => {
                        this._handleSelectInterval(e), Qa.fire()
                    }, this._handlePickerAdd = e => {
                        const t = zi.Interval.parse(e);
                        t.isValid() && this._handleAddInterval(String(t.multiplier()), t.letter())
                    }, this._handleOpenAddIntervalDialog = () => {
                        this.setState({
                            isAddIntervalDialogOpened: !0
                        })
                    }, this._handleCloseAddIntervalDialog = () => {
                        this.setState({
                            isAddIntervalDialogOpened: !1
                        })
                    }, this._handleGlobalClose = () => {
                        const {
                            isFake: e
                        } = this.props, {
                            isAddIntervalDialogOpened: t
                        } = this.state;
                        e || t || Qa.fire()
                    }, this._handeQuickClick = e => {
                        this._handleSelectInterval(e, void 0, "Favorites"), this._trackClick()
                    }, (0, _.validateRegistry)(t, {
                        chartApiInstance: l.any.isRequired,
                        favoriteIntervalsService: l.any.isRequired,
                        intervalService: l.any.isRequired,
                        intervalsMenuViewStateService: l.any.isRequired,
                        linking: l.any.isRequired
                    });
                    const {
                        favoriteIntervalsService: i,
                        intervalService: a,
                        intervalsMenuViewStateService: o,
                        linking: r
                    } = t;
                    this._customIntervals = (0, n.isFeaturesetEnabled)("custom_resolutions");
                    const d = r.interval.value(),
                        u = d && (0, Oi.normalizeIntervalString)(d),
                        c = i.get(),
                        h = a.getCustomIntervals(),
                        v = o.get();
                    this._updateDefaultIntervals(), this.state = {
                        activeInterval: u,
                        favorites: c,
                        customs: h,
                        menuViewState: v,
                        isAddIntervalDialogOpened: !1
                    }
                }
            }
            Ya.contextType = Ka;
            var $a = i(192468);
            const Ja = "button-wCu5nNUT";
            var Xa = i(777826),
                es = i.n(Xa);
            const ts = (0, _.registryContextType)();
            class is extends s.PureComponent {
                render() {
                    const {
                        className: e
                    } = this.props;
                    return (0, a.jsx)($a.ToolbarIconButton, {
                        className: d()(e, Ja),
                        icon: es(),
                        onClick: this._handleClick,
                        tooltip: h.t(null, void 0, i(756009))
                    })
                }
                constructor(e, t) {
                    super(e, t), this._handleClick = () => {
                        const {
                            chartWidgetCollection: e,
                            windowMessageService: t,
                            isFundamental: i
                        } = this.context, n = e.activeChartWidget.value();
                        const a = function() {
                            const e = new URL(window.location.href),
                                t = JSON.parse(decodeURIComponent(e.hash.slice(1)));
                            return delete t.show_popup_button, e.hash = `#${encodeURIComponent(JSON.stringify(t))}`, e.toString()
                        }();
                        n.withModel(null, () => {
                            t.post(parent, "openChartInPopup", {
                                symbol: n.model().mainSeries().actualSymbol(),
                                interval: n.model().mainSeries().interval(),
                                fundamental: i,
                                url: a
                            })
                        })
                    }, (0, _.validateRegistry)(t, {
                        isFundamental: l.any,
                        chartWidgetCollection: l.any.isRequired,
                        windowMessageService: l.any.isRequired
                    })
                }
            }
            is.contextType = ts;
            var ns = i(946942),
                as = i.n(ns);
            const ss = (0, _.registryContextType)();
            class os extends s.PureComponent {
                componentDidMount() {
                    this.context.chartSettingsDialogOpener.isChartSettingsOpen().subscribe(this._updateState)
                }
                componentWillUnmount() {
                    this.context.chartSettingsDialogOpener.isChartSettingsOpen().unsubscribe(this._updateState)
                }
                render() {
                    const {
                        isOpened: e
                    } = this.state;
                    return (0, a.jsx)($a.ToolbarIconButton, { ...this.props,
                        icon: as(),
                        isOpened: e,
                        onClick: this._handleClick,
                        tooltip: h.t(null, void 0, i(730586))
                    })
                }
                constructor(e, t) {
                    super(e, t), this._updateState = e => {
                        this.setState({
                            isOpened: e
                        })
                    }, this._handleClick = e => {
                        (0, he.trackEvent)(he.CategoryList.GUI, he.EventList.ChartHeaderToolbar, he.LabelList.ChartProperties), (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.ChartSettings), this.context.chartSettingsDialogOpener.showChartSettings({
                            shouldReturnFocus: (0, ve.isKeyboardClick)(e)
                        })
                    }, (0, _.validateRegistry)(t, {
                        chartSettingsDialogOpener: l.any.isRequired
                    }), this.state = {
                        isOpened: !1
                    }
                }
            }
            os.contextType = ss;
            var ls = i(86854),
                rs = i(755382),
                ds = i(577268);
            const us = (0, _.registryContextType)();
            class cs extends s.PureComponent {
                componentDidMount() {
                    const {
                        chartSaver: e,
                        isFake: t,
                        stateSyncEmitter: n
                    } = this.props, {
                        chartWidgetCollection: a,
                        layoutPersistence: s,
                        layoutSharing: o
                    } = this.context;
                    t ? n.on("change", this._syncState) : (s.hasChanges().subscribe(this._onChangeHasChanges), s.autoSaveEnabled().subscribe(this._onChangeAutoSaveEnabled), o ? .sharingEnabled().subscribe(this._onChangeSharingEnabled), a.metaInfo.name.subscribe(this._onChangeTitle), a.metaInfo.id.subscribe(this._onChangeId), this._hotkeys = (0, ls.createGroup)({
                        desc: "Save/Load"
                    }), this._hotkeys.add({
                        desc: h.t(null, void 0, i(242913)),
                        handler: this._handleHotkey,
                        hotkey: 190
                    }), e.chartSaved().subscribe(this, this._onChartSaved), e.chartAboutToBeSaved().subscribe(this, this._onChartAboutToBeSaved), window.loginStateChange.subscribe(this, this._onLoginStateChange), s.isSaveDialogVisible().subscribe(this._onSaveDialogVisibleChange), this._layoutsListState.subscribe(this._updateState), ds.showFavoriteLayouts && s.refresh())
                }
                componentDidUpdate(e, t) {
                    this.props.isFake || t !== this.state && this.props.stateSyncEmitter.emit("change", this.state)
                }
                componentWillUnmount() {
                    const {
                        chartSaver: e,
                        isFake: t,
                        stateSyncEmitter: i
                    } = this.props, {
                        chartWidgetCollection: n,
                        layoutPersistence: a,
                        layoutSharing: s
                    } = this.context;
                    t ? i.off("change", this._syncState) : (a.hasChanges().unsubscribe(this._onChangeHasChanges), a.autoSaveEnabled().unsubscribe(this._onChangeAutoSaveEnabled), s ? .sharingEnabled().unsubscribe(this._onChangeSharingEnabled), n.metaInfo.name.unsubscribe(this._onChangeTitle), n.metaInfo.id.unsubscribe(this._onChangeId), (0, xe.ensureDefined)(this._hotkeys).destroy(), e.chartSaved().unsubscribe(this, this._onChartSaved), e.chartAboutToBeSaved().unsubscribe(this, this._onChartAboutToBeSaved),
                        window.loginStateChange.unsubscribe(this, this._onLoginStateChange), this._recentLayoutsAbortController ? .abort(), a.isSaveDialogVisible().unsubscribe(this._onSaveDialogVisibleChange), this._layoutsListState.unsubscribe(this._updateState))
                }
                render() {
                    const {
                        isReadOnly: e,
                        displayMode: t,
                        id: i,
                        isFake: s
                    } = this.props, {
                        isProcessing: o,
                        isAuthenticated: l,
                        title: r,
                        id: d,
                        wasChanges: u,
                        isAutoSaveEnabled: c,
                        isSharingEnabled: h,
                        isSaveDialogOpened: v,
                        favorites: m,
                        chartList: p,
                        recents: f
                    } = this.state, g = {
                        displayMode: t,
                        isReadOnly: e,
                        isAuthenticated: l,
                        isProcessing: o,
                        wasChanges: u,
                        title: r,
                        id: i,
                        isSaveDialogOpened: v,
                        favorites: m,
                        chartList: p,
                        chartId: null !== d ? d : void 0,
                        dataNameSaveMenu: s ? void 0 : "save-load-menu",
                        onCloneChart: this._handleClickClone,
                        onSaveChart: this._handleClickSave,
                        onSaveChartFromMenu: this._handleClickSaveFromMenu,
                        onRenameChart: this._handleClickRename,
                        onSaveAsChart: this._handleClickSaveAs,
                        onLoadChart: this._handleClickLoad,
                        isNewView: (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus")
                    };
                    return g.onNewChart = this._handleClickNew, g.onExportData = this._handleExportData, g.onAutoSaveChanged = this._handleAutoSaveEnabled, g.isAutoSaveEnabled = c, void 0 !== this.context.layoutSharing && (g.onSharingChanged = this._handleSharingEnabled, g.isSharingEnabled = h), g.recentItems = f, g.onOpenMenu = this._handleOpenMenu, g.autoSaveId = s ? void 0 : "chart-auto-save", (0, a.jsx)(C.MatchMedia, {
                        rule: S.DialogBreakpoints.TabletSmall,
                        children: e => (0, a.jsx)(rs.ToolWidgetSaveLoadView, { ...g,
                            isTabletSmall: e
                        })
                    })
                }
                _onLoginStateChange() {
                    const e = window.is_authenticated;
                    this.setState({
                        isAuthenticated: e
                    }), ds.showFavoriteLayouts && this.context.layoutPersistence.refresh()
                }
                _trackEvent(e) {
                    (0, he.trackEvent)("GUI", "Manage chart layout", e)
                }
                constructor(e, t) {
                    super(e, t), this._exportDialogPromise = null, this._recentLayoutsAbortController = null, this._requestRecentLayouts = () => {
                        if (this._recentLayoutsAbortController ? .abort(), !this.state.isAuthenticated) return;
                        const {
                            layoutPersistence: e
                        } = this.context;
                        this._recentLayoutsAbortController = new AbortController, e.refreshRecents(this._recentLayoutsAbortController.signal)
                    }, this._updateState = e => {
                        this.setState(t => ({ ...t,
                            ...e
                        }))
                    }, this._handleExportData = () => {
                        {
                            const e = this._exportDialogPromise = this.context.chartDataExportDialogOpener.loadChartDataExportDialog().then(t => {
                                this._exportDialogPromise === e && t(() => this._trackEvent("Export chart data"))
                            })
                        }
                    }, this._onSaveDialogVisibleChange = e => {
                        this.setState({
                            isSaveDialogOpened: e
                        })
                    }, this._syncState = e => {
                        this.setState(e)
                    }, this._onChangeHasChanges = e => {
                        this.state.wasChanges !== e && this.setState({
                            wasChanges: e
                        })
                    }, this._onChangeAutoSaveEnabled = e => {
                        this.setState({
                            isAutoSaveEnabled: e
                        })
                    }, this._onChangeSharingEnabled = e => {
                        this.setState({
                            isSharingEnabled: e
                        })
                    }, this._onChangeTitle = e => {
                        this.setState({
                            title: e
                        })
                    }, this._onChangeId = e => {
                        this.setState({
                            id: e
                        })
                    }, this._onChartAboutToBeSaved = () => {
                        this.setState({
                            isProcessing: !0
                        })
                    }, this._onChartSaved = () => {
                        this.setState({
                            isProcessing: !1
                        })
                    }, this._handleAutoSaveEnabled = e => {
                        (0, he.trackEvent)("Autosave", e ? "On" : "Off"), this.context.layoutPersistence.setAutoSaveEnabled(e)
                    }, this._handleSharingEnabled = e => {
                        if (this.context.layoutSharing) {
                            const t = e ? "on" : "off";
                            (0, he.trackEvent)("GUI", `Turn sharing chart ${t}`), this.context.layoutSharing.setSharingEnabled(e)
                        }
                    }, this._handleClickSave = () => {
                        this.context.layoutPersistence.save(), this._trackEvent("Save click")
                    }, this._handleOpenMenu = () => {
                        this._requestRecentLayouts()
                    }, this._handleClickSaveFromMenu = () => {
                        this.context.layoutPersistence.save(), this._trackEvent("Save From Menu")
                    }, this._handleClickClone = () => {
                        this.context.layoutPersistence.clone()
                    }, this._handleClickSaveAs = () => {
                        this.context.layoutPersistence.saveAs(), this._trackEvent("Make a copy")
                    }, this._handleClickNew = () => {
                        this.context.layoutPersistence.createEmpty(), this._trackEvent("New chart layout")
                    }, this._handleClickLoad = () => {
                        this.context.layoutPersistence.showLoadDialog(), this._trackEvent(he.LabelList.LoadChartLayout)
                    }, this._handleHotkey = () => {
                        this.context.layoutPersistence.showLoadDialog()
                    }, this._handleClickRename = () => {
                        this.context.layoutPersistence.rename(), this._trackEvent("Rename")
                    }, (0, _.validateRegistry)(t, {
                        chartWidgetCollection: l.any.isRequired,
                        layoutPersistence: l.any.isRequired,
                        layoutSharing: l.any,
                        chartDataExportDialogOpener: l.any.isRequired
                    });
                    const {
                        chartWidgetCollection: i,
                        layoutPersistence: n,
                        layoutSharing: a
                    } = t;
                    this._layoutsListState = n.state(), this.state = {
                        isAuthenticated: window.is_authenticated,
                        isProcessing: !1,
                        id: i.metaInfo.id.value(),
                        title: i.metaInfo.name.value(),
                        wasChanges: n.hasChanges().value(),
                        isAutoSaveEnabled: n.autoSaveEnabled().value(),
                        isSharingEnabled: !!a && a.sharingEnabled().value(),
                        recentLayouts: [],
                        iconHovered: !1,
                        isSaveDialogOpened: !1,
                        ...this._layoutsListState.value()
                    }
                }
            }
            cs.contextType = us;
            var hs = i(624642),
                vs = i(791746),
                ms = i(854975),
                ps = i(897222),
                fs = i(828912);

            function gs(e) {
                const [t, i] = (0, s.useState)(!1), n = (0, fs.useIsMounted)(), o = (0, s.useCallback)(async () => {
                    i(!0), await e.serverSnapshot(), n.current && i(!1)
                }, [e.serverSnapshot]);
                return (0, a.jsx)(ms.ToolWidgetButton, {
                    id: e.id,
                    className: e.className,
                    isDisabled: t,
                    onClick: o,
                    title: e.tooltip,
                    icon: e.icon
                })
            }
            var bs = i(183251),
                xs = i.n(bs);
            const ws = "newView-JtLSHPw_",
                Cs = "desktop-JtLSHPw_";
            const Ss = (0, hs.bindScreenshot)(function(e) {
                return (0, ps.isOnMobileAppPage)("any") ? (0, a.jsx)(gs, { ...e,
                    icon: xs()
                }) : (0, a.jsx)(p.ToolbarMenuButton, {
                    content: (0, a.jsx)(ms.ToolWidgetButton, {
                        tag: "div",
                        id: e.id,
                        className: e.className,
                        icon: xs()
                    }),
                    drawerBreakpoint: S.DialogBreakpoints.TabletSmall,
                    arrow: !1,
                    onClick: function() {
                        (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.Snapshot)
                    },
                    tooltip: e.tooltip,
                    enableScrollCompensation: (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus"),
                    menuRole: "treegrid",
                    children: ({
                        isDrawer: t
                    }) => (0, a.jsx)("div", {
                        className: d()((0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && ws, !t && Cs),
                        children: (0, a.jsx)(vs.ToolWidgetScreenshotContent, { ...e
                        })
                    })
                })
            });
            var ys = i(250580),
                _s = i(237547),
                Ts = i(931485),
                Ms = i(178674),
                Is = i(339502),
                As = i(31591);
            const ks = "container-eTD3FKHQ",
                Hs = "button-eTD3FKHQ",
                Fs = "value-eTD3FKHQ",
                Es = "action-eTD3FKHQ",
                js = "icon-eTD3FKHQ";

            function Ns(e) {
                const {
                    id: t,
                    className: i,
                    tooltip: n,
                    value: s,
                    onClick: o,
                    onPointerEnter: l,
                    action: r
                } = e, [c, h] = (0,
                    Mt.useRovingTabindexElement)(null), [v, m] = (0, Mt.useRovingTabindexElement)(r.reference ? ? null);
                return (0, a.jsxs)("div", {
                    className: d()(ks, i),
                    children: [(0, a.jsx)("button", {
                        id: t,
                        ref: c,
                        tabIndex: h,
                        className: d()(Hs, "apply-common-tooltip"),
                        title: n,
                        onClick: function(e) {
                            if (e.defaultPrevented) return;
                            e.preventDefault(), o(e)
                        },
                        onPointerEnter: l,
                        children: (0, a.jsx)("span", {
                            className: Fs,
                            children: s
                        })
                    }), (0, a.jsx)("button", {
                        id: r.id,
                        ref: v,
                        tabIndex: m,
                        className: d()(Es, "apply-common-tooltip"),
                        title: r.tooltip,
                        onClick: function(e) {
                            if (e.defaultPrevented) return;
                            e.preventDefault(), r.onClick(e)
                        },
                        children: (0, a.jsx)(u.Icon, {
                            className: js,
                            icon: r.icon
                        })
                    })]
                })
            }
            var Ls = i(727516),
                Rs = i(428329),
                Vs = i(130506),
                Bs = i(900434),
                Os = i(913164),
                Ds = i(929035),
                Ps = i(608996),
                zs = i(292970),
                Zs = i(245098),
                Ws = i(869015),
                Us = i(568559);
            const qs = (0, s.forwardRef)(function(e, t) {
                const {
                    scannerClient: i,
                    ...n
                } = e, o = function(e) {
                    const {
                        symbol: t,
                        providerLabel: i,
                        scannerClient: n
                    } = e, [a, o] = (0, s.useState)({}), l = (0, Us.useDialogActions)();
                    return (0, s.useEffect)(() => {
                        const e = new Zs.DetailsDataProvider({
                            symbol: t,
                            quoteSessionMultiplexerInstance: (0, Ds.getQuoteSessionInstance)(),
                            scannerClient: n,
                            label: i
                        });
                        return e.setHandler(function(t) {
                            if (t) {
                                if ("error" === t.status) return o({}), void e.destroy();
                                if (t.bondsComplete && t.complete) {
                                    const e = Boolean(t.values.aggregated.bonds && t.values.aggregated.bonds.length > 0 && (0, Ps.isYield)({
                                        typespecs: t.values.quotes.typespecs
                                    }));
                                    o(t => ({ ...t,
                                        hasYieldCurve: e
                                    }))
                                }
                                if (t.futuresComplete) {
                                    const e = Boolean(t.values.aggregated.futures && t.values.aggregated.futures.length > 0);
                                    o(t => ({ ...t,
                                        hasContracts: e,
                                        hasForwardCurve: e
                                    }))
                                }
                                if (t.cryptoDerivativeComplete) {
                                    const e = Boolean(t.values.aggregated.crypto_derivative_data && !0);
                                    o(t => ({ ...t,
                                        hasDerivatives: e
                                    }))
                                }
                                if (t.complete) {
                                    const e = t.values.quotes;
                                    o(t => ({ ...t,
                                        hasCryptoFinancials: (0, Ws.hasCryptoFinancials)(e),
                                        hasCryptoNetwork: (0, Ws.hasCryptoNetwork)(e),
                                        hasCryptoOwnership: (0, Ws.hasCryptoOwnership)(e),
                                        hasCryptoSocial: (0, Ws.hasCryptoSocial)(e),
                                        listedExchange: e.listed_exchange,
                                        type: e.type,
                                        pricescale: e.pricescale,
                                        typespecs: e.typespecs,
                                        hasFinancials: (0, zs.hasFinancialsByAvailabilityFlags)({
                                            financials_availability: e.financials_availability,
                                            dividends_availability: e.dividends_availability,
                                            earnings_availability: e.earnings_availability
                                        }, e.type, e.typespecs)
                                    }))
                                }
                                if (t.complete && t.completeScreener) {
                                    const e = t.values.screener ? .["Recommend.All"],
                                        i = t.values.quotes;
                                    o(t => ({ ...t,
                                        hasTechnicals: Boolean(null != e && i.description && i.listed_exchange && i.type)
                                    }))
                                }
                                t.futuresComplete && t.bondsComplete && t.cryptoDerivativeComplete && t.complete && t.completeScreener && e.destroy()
                            }
                        }), () => {
                            e.destroy()
                        }
                    }, [t]), { ...a,
                        ...l
                    }
                }({
                    symbol: e.symbol,
                    providerLabel: e.providerLabel,
                    scannerClient: i
                });
                return (0, a.jsx)(Os.ContentMenu, { ...n,
                    ref: t,
                    data: o
                })
            });
            var Ks = i(241350),
                Qs = i.n(Ks),
                Gs = i(604912),
                Ys = i.n(Gs);
            const $s = {
                    button: "button-THN4hfbZ",
                    smallLeftPadding: "smallLeftPadding-THN4hfbZ",
                    text: "text-THN4hfbZ",
                    searchButton: "searchButton-THN4hfbZ",
                    menuOpened: "menuOpened-THN4hfbZ",
                    uppercase: "uppercase-THN4hfbZ"
                },
                Js = (0, Xe.mergeThemes)(g.DEFAULT_TOOLBAR_BUTTON_THEME, $s),
                Xs = (0, _.registryContextType)(),
                eo = !(0,
                    n.isFeaturesetEnabled)("widget");
            class to extends s.PureComponent {
                componentDidMount() {
                    if (o.linking.proSymbol.subscribe(this._onSymbolChanged), eo && this._actualContent ? .subscribe(this._onActualContentChanged), (0, n.isFeaturesetEnabled)("use_symbol_name_for_header_toolbar")) {
                        const e = o.linking.activeWidget();
                        e && e.withModel(null, () => {
                            e.model().mainSeries().symbolResolved().subscribe(null, this._onSymbolInfoResolved, !1)
                        })
                    }
                    this.context.symbolSearchUI.preload(), this._updateQuotes(o.linking.proSymbol.value())
                }
                componentWillUnmount() {
                    if (o.linking.proSymbol.unsubscribe(this._onSymbolChanged), eo && this._actualContent ? .unsubscribe(this._onActualContentChanged), (0, n.isFeaturesetEnabled)("use_symbol_name_for_header_toolbar")) {
                        const e = o.linking.activeWidget();
                        e ? .hasModel() && e.model().mainSeries().symbolResolved().unsubscribe(null, this._onSymbolInfoResolved)
                    }
                }
                render() {
                    const {
                        id: e,
                        className: t,
                        isFake: s
                    } = this.props;
                    if (!eo) return (0, a.jsx)(g.ToolbarButton, {
                        id: e,
                        className: d()(t, (0, n.isFeaturesetEnabled)("uppercase_instrument_names") && $s.uppercase, $s.smallLeftPadding),
                        theme: Js,
                        icon: Ys(),
                        isOpened: this.state.isSSOpened,
                        text: this.state.shortName,
                        onClick: this._openSymbolSearchDialog,
                        onPointerEnter: this._preconnectSymbolSearch,
                        tooltip: h.t(null, {
                            context: "symbol_search"
                        }, i(60401))
                    });
                    const {
                        chartWidgetCollection: o,
                        detailsScannerClient: l
                    } = this.context, r = o ? .activeChartWidget, u = r ? .value().options().showFinancialsEnabled;
                    return (0, a.jsxs)(a.Fragment, {
                        children: [(0, a.jsx)(Ns, {
                            id: e,
                            className: d()($s.searchButton, this.state.isContentMenuOpened && $s.menuOpened),
                            tooltip: h.t(null, {
                                context: "symbol_search"
                            }, i(60401)),
                            action: {
                                id: s ? void 0 : "header-toolbar-switch-data-type",
                                icon: this.state.actualContentId ? Vs.CONTENT_BUTTON_ICONS[this.state.actualContentId] ? ? Qs() : Qs(),
                                onClick: this._toggleContentMenu,
                                reference: this._contentMenuButtonRef,
                                tooltip: h.t(null, {
                                    context: "symbol_search"
                                }, i(475028))
                            },
                            onClick: this._openSymbolSearchDialog,
                            onPointerEnter: this._preconnectSymbolSearch,
                            value: this.state.shortName
                        }), !s && (0, a.jsx)(qs, {
                            scannerClient: (0, xe.ensureNotNull)(l),
                            symbol: this.state.symbol,
                            providerLabel: Bs.LabelProduct.SymbolSearchButton,
                            trackingData: {
                                source: "chart_toolbar",
                                primary_menu: "ContentMenu"
                            },
                            placementRules: [{
                                anchorPoint: {
                                    x: 0,
                                    y: 1
                                },
                                contentPoint: {
                                    x: 0,
                                    y: 0
                                },
                                offset: {
                                    x: 2,
                                    y: 5
                                },
                                overflowHorizontal: "slide",
                                overflowVertical: "cropSlide"
                            }],
                            showFinancials: u,
                            onClose: this._onContentMenuClose,
                            anchored: {
                                type: "element",
                                at: this._contentMenuButtonRef
                            },
                            isOpen: this.state.isContentMenuOpened,
                            actualContentId: this.state.actualContentId,
                            ref: this._menuRef,
                            showChart: !0
                        })]
                    })
                }
                async _updateQuotes(e) {
                    if (!e) return;
                    const t = await (0, Ls.snapshoter)().getSnapshot(e, new Set(["short_name"]));
                    if (e === o.linking.proSymbol.value())
                        if ("error" === t.status) this.setState({
                            symbol: e,
                            shortName: io()
                        });
                        else {
                            const {
                                values: i
                            } = t;
                            this.setState({
                                symbol: e,
                                shortName: i.short_name || io()
                            })
                        }
                }
                constructor(e, t) {
                    super(e, t), this._contentMenuButtonRef = s.createRef(), this._menuRef = s.createRef(), this._isContentMenuOpenedByKeyboard = !1, this._actualContent = (0, Ms.serviceOrNull)(Is.PAGE_LAYOUT_SERVICE) ? .actualContent(), this._onContentMenuClose = () => {
                        this._isContentMenuOpenedByKeyboard && null !== this._menuRef.current && this._menuRef.current.contains(document.activeElement) && this._contentMenuButtonRef.current ? .focus(), this.setState({
                            isContentMenuOpened: !1
                        })
                    }, this._preconnectSymbolSearch = () => {
                        this.context.symbolSearchUI.preconnect()
                    }, this._toggleContentMenu = e => {
                        const t = !this.state.isContentMenuOpened;
                        t && (this._isContentMenuOpenedByKeyboard = (0, ve.isKeyboardClick)(e)), this.setState({
                            isContentMenuOpened: t
                        })
                    }, this._openSymbolSearchDialog = async e => {
                        if ((0, A.modifiersFromEvent)(e) === A.Modifiers.Alt) return void(0, _s.getClipboard)().writeText(this.state.symbol);
                        if (this.state.isSSOpened) return;
                        const {
                            chartWidgetCollection: t
                        } = this.context, i = t ? .activeChartWidget.value().model().model(), a = i ? .mainSeries().symbolInfo(), s = "option" === a ? .type;
                        try {
                            (0, he.trackEvent)("GUI", "SS", "main search"), (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.SymbolSearch);
                            let t = this._isSpread(this.state.symbol) ? this.state.symbol : this.state.shortName;
                            if ((0, n.isFeaturesetEnabled)("symbol_search_option_chain_selector") && s) {
                                const e = await (0, Ls.resolveUnderlyingSymbol)(this.state.symbol);
                                e && (t = {
                                    type: "option",
                                    value: this.state.symbol,
                                    underlying: e
                                })
                            }
                            await this.context.symbolSearchUI.show({
                                trackResultsOptions: {
                                    trackResults: !(0, n.isFeaturesetEnabled)("widget"),
                                    emptySearchType: ys.EmptySearchType.EmptyResultChart
                                },
                                onClose: () => {
                                    this.setState({
                                        isSSOpened: !1
                                    })
                                },
                                onOpen: () => {
                                    this.setState({
                                        isSSOpened: !0
                                    })
                                },
                                shouldReturnFocus: (0, ve.isKeyboardClick)(e),
                                defaultValue: t,
                                showSpreadActions: (0, Ts.canShowSpreadOperators)() && this.props.isActionsVisible,
                                source: "searchBar",
                                enableOptionsChain: (0, n.isFeaturesetEnabled)("symbol_search_option_chain_selector"),
                                searchType: "supercharts"
                            })
                        } catch (e) {}
                    }, this._isSpread = e => {
                        const t = (0, As.tokenize)(e);
                        return (0, As.isSpread)(t)
                    }, this._onSymbolInfoResolved = () => {
                        const e = o.linking.proSymbol.value();
                        this.setState({
                            symbol: e,
                            shortName: io()
                        })
                    }, this._onActualContentChanged = () => {
                        this.setState({
                            actualContentId: this._actualContent ? .value() ? ? null
                        })
                    }, this._onSymbolChanged = () => {
                        const e = o.linking.proSymbol.value();
                        e === this.state.symbol ? this.setState({
                            symbol: e,
                            shortName: io()
                        }) : this._updateQuotes(e)
                    }, (0, _.validateRegistry)(t, {
                        chartWidgetCollection: l.any.isRequired,
                        symbolSearchUI: l.any.isRequired,
                        detailsScannerClient: l.any
                    }), this.state = {
                        symbol: o.linking.proSymbol.value(),
                        shortName: io(),
                        actualContentId: eo ? this._actualContent ? .value() ? ? null : null,
                        isSSOpened: !1,
                        isContentMenuOpened: !1
                    }
                }
            }

            function io() {
                const e = o.linking.proSymbol.value();
                return (0, Rs.safeShortName)(e)
            }
            to.contextType = Xs;
            var no = i(769092),
                ao = i(159877),
                so = i.n(ao);
            const oo = "buttonWithFavorites-lWNhHUS3",
                lo = (0, _.registryContextType)();
            class ro extends s.PureComponent {
                componentDidMount() {
                    this._model.state().subscribe(this._updateState)
                }
                componentWillUnmount() {
                    this._model.state().unsubscribe(this._updateState), this._model.destroy()
                }
                render() {
                    const {
                        studyTemplatesList: e
                    } = this.state, {
                        isShownQuicks: t,
                        className: i,
                        displayMode: n,
                        id: s
                    } = this.props, o = this._model.getSortedFavoritesStudyTemplates(e), l = this._model.getValidRecents(e);
                    return (0,
                        a.jsx)(Ft.Provider, {
                        value: this.context.templatesMenuViewStateService || null,
                        children: (0, a.jsx)(uo, {
                            id: s,
                            className: i,
                            mode: n,
                            templates: e,
                            favorites: o,
                            recents: l,
                            onMenuOpen: this._model.handleDropdownOpen,
                            onTemplateFavorite: t ? this._model.handleFavorTemplate : void 0,
                            onTemplateSelect: this._handleApplyTemplate,
                            onTemplateRemove: this._handleRemoveTemplate,
                            onTemplateSave: this._model.handleSaveTemplate,
                            onOpenTemplatesDialog: this._handleOpenTemplatesDialog
                        })
                    })
                }
                constructor(e, t) {
                    super(e, t), this._updateState = e => {
                        this.setState({ ...e,
                            isActive: this.state.isActive
                        })
                    }, this._handleApplyTemplate = (e, t) => {
                        this._handleClose(), this._model.handleApplyTemplate(e, t)
                    }, this._handleRemoveTemplate = (e, t, i) => {
                        this._handleClose(), this._model.handleRemoveTemplate(e, t, i)
                    }, this._handleClose = () => {
                        this._handleToggleDropdown(!1)
                    }, this._handleToggleDropdown = e => {
                        const {
                            isActive: t
                        } = this.state, i = "boolean" == typeof e ? e : !t;
                        this.setState({
                            isActive: i
                        })
                    }, this._handleOpenTemplatesDialog = () => {
                        Ke(this._model)
                    }, (0, _.validateRegistry)(t, {
                        studyTemplates: l.any.isRequired,
                        studyTemplatesBackend: l.any.isRequired,
                        chartWidgetCollection: l.any.isRequired,
                        templatesMenuViewStateService: l.any,
                        recentStudyTemplatesService: l.any
                    });
                    const {
                        recentStudyTemplatesService: i,
                        studyTemplates: n,
                        studyTemplatesBackend: a,
                        chartWidgetCollection: s
                    } = t;
                    this._model = new ke(n, a, s, i), this.state = { ...this._model.state().value(),
                        isActive: !1
                    }
                }
            }

            function uo(e) {
                const {
                    id: t,
                    className: o,
                    mode: l,
                    templates: r,
                    favorites: u,
                    recents: c,
                    isMenuOpen: v,
                    onTemplateSelect: m,
                    onTemplateSave: g,
                    onTemplateFavorite: b,
                    onTemplateRemove: w,
                    onOpenTemplatesDialog: y
                } = e, _ = (0, s.useRef)(null), T = (0, s.useRef)(null), M = l !== x.DisplayMode.Small && b && u.length > 0;
                return (0, a.jsxs)(f.ToolWidgetRowWrap, {
                    id: t,
                    className: o,
                    children: [(0, a.jsx)(C.MatchMedia, {
                        rule: S.DialogBreakpoints.TabletSmall,
                        children: t => (0, a.jsx)(p.ToolbarMenuButton, {
                            ref: _,
                            menuReference: T,
                            onOpen: e.onMenuOpen,
                            isDrawer: t,
                            drawerPosition: _e.DrawerPosition.Bottom,
                            arrow: !1,
                            content: (0, a.jsx)(no.ToolWidgetCollapsibleButton, {
                                tag: "div",
                                className: d()(M && oo),
                                displayMode: l,
                                isOpened: v,
                                icon: so(),
                                forceInteractive: !0,
                                collapseWhen: [x.DisplayMode.Full, x.DisplayMode.Medium, x.DisplayMode.Small]
                            }),
                            onClick: A,
                            tooltip: h.t(null, void 0, i(6169)),
                            enableScrollCompensation: (0, n.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus"),
                            menuDataName: "indicator-templates-menu",
                            children: (0, a.jsx)(Zt, {
                                onTemplateSave: g,
                                onTemplateSelect: m,
                                onTemplateRemove: I,
                                onTemplateFavorite: b,
                                templates: r,
                                recents: c,
                                isTabletSmall: t,
                                onOpenTemplatesDialog: y
                            })
                        })
                    }), M && (0, a.jsx)(je, {
                        favorites: u,
                        onTemplateSelect: function(e) {
                            m(e, "templates_favorites"), A()
                        }
                    })]
                });

                function I(e, t) {
                    if (t && (0, ve.isKeyboardClick)(t) && T.current) {
                        const t = (0, we.queryMenuElements)(T.current),
                            i = t.findIndex(t => null !== t.closest(`[data-id="${e.id}"]`));
                        w(e, null, () => {
                            if (-1 !== i && T.current) {
                                const e = t[i + 1] ? ? t[i - 1];
                                e ? e.focus() : (0, we.focusFirstMenuItem)(T.current), _.current ? .update()
                            }
                        })
                    } else w(e)
                }

                function A() {
                    (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.IndicatorTemplates)
                }
            }
            ro.contextType = lo;
            var co = i(140897),
                ho = i(762279),
                vo = i.n(ho),
                mo = i(726005),
                po = i.n(mo);
            const fo = {
                    undoHotKey: (0, Ce.hotKeySerialize)({
                        keys: [(0, A.humanReadableModifiers)(A.Modifiers.Mod, !1), "Z"],
                        text: "{0} + {1}"
                    }),
                    redoHotKey: (0, Ce.hotKeySerialize)({
                        keys: [(0, A.humanReadableModifiers)(A.Modifiers.Mod, !1), "Y"],
                        text: "{0} + {1}"
                    })
                },
                go = (0, A.hotkeyHashToAriaKeyshortcuts)(A.Modifiers.Mod + 90),
                bo = (0, A.hotkeyHashToAriaKeyshortcuts)(A.Modifiers.Mod + 89),
                xo = (0, Xe.mergeThemes)(g.DEFAULT_TOOLBAR_BUTTON_THEME, {
                    icon: "icon-Jv2YPQJj"
                }),
                wo = (0, _.registryContextType)();
            class Co extends s.PureComponent {
                componentDidMount() {
                    const {
                        activeChartCommands: e
                    } = this.context;
                    e.undoText().subscribe(this._onUndoTextChange, {
                        callWithLast: !0
                    }), e.redoText().subscribe(this._onRedoTextChange, {
                        callWithLast: !0
                    })
                }
                componentWillUnmount() {
                    const {
                        activeChartCommands: e
                    } = this.context;
                    e.undoText().unsubscribe(this._onUndoTextChange), e.redoText().unsubscribe(this._onRedoTextChange)
                }
                render() {
                    const {
                        id: e
                    } = this.props, {
                        undoText: t,
                        redoText: n
                    } = this.state;
                    let s, o, l, r, d = h.t(null, void 0, i(74133)),
                        u = h.t(null, void 0, i(798307));
                    return null !== t && (s = (0, co.capitalizeFirstLetter)(h.t(null, {
                        replace: {
                            hint: t
                        },
                        context: "undo command text"
                    }, i(731649))), o = fo.undoHotKey, d = s), null !== n && (l = (0, co.capitalizeFirstLetter)(h.t(null, {
                        replace: {
                            hint: n
                        },
                        context: "undo command text"
                    }, i(453263))), r = fo.redoHotKey, u = l), (0, a.jsxs)(f.ToolWidgetRowWrap, {
                        id: e,
                        children: [(0, a.jsx)(g.ToolbarButton, {
                            icon: vo(),
                            isDisabled: null === t,
                            onClick: this._handleClickUndo,
                            theme: xo,
                            tooltip: s,
                            "aria-label": d,
                            "aria-keyshortcuts": go,
                            "data-tooltip-hotkey": o
                        }), (0, a.jsx)(g.ToolbarButton, {
                            icon: po(),
                            isDisabled: null === n,
                            onClick: this._handleClickRedo,
                            theme: xo,
                            tooltip: l,
                            "aria-label": u,
                            "aria-keyshortcuts": bo,
                            "data-tooltip-hotkey": r
                        })]
                    })
                }
                constructor(e, t) {
                    super(e, t), this._onUndoTextChange = e => {
                        this.setState({
                            undoText: e
                        })
                    }, this._onRedoTextChange = e => {
                        this.setState({
                            redoText: e
                        })
                    }, this._handleClickUndo = () => {
                        (0, he.trackEvent)("GUI", "Undo"), (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.Undo), this.context.activeChartCommands.undo()
                    }, this._handleClickRedo = () => {
                        (0, he.trackEvent)("GUI", "Redo"), (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.Redo), this.context.activeChartCommands.redo()
                    }, (0, _.validateRegistry)(t, {
                        activeChartCommands: l.any.isRequired
                    });
                    const {
                        activeChartCommands: i
                    } = this.context;
                    this.state = {
                        undoText: i.undoText().value(),
                        redoText: i.redoText().value()
                    }
                }
            }
            Co.contextType = wo;
            var So = i(156824),
                yo = i(954451);
            const _o = "row-RLufNh8B",
                To = "rowInner-RLufNh8B",
                Mo = "smallRow-RLufNh8B",
                Io = "rowButtons-RLufNh8B",
                Ao = "rowLabel-RLufNh8B",
                ko = "smallRowLabel-RLufNh8B",
                Ho = "layoutButtonWrap-RLufNh8B",
                Fo = "accessible-RLufNh8B",
                Eo = "smallWidth-RLufNh8B",
                jo = "layoutButton-RLufNh8B",
                No = "isActive-RLufNh8B",
                Lo = "smallWidthLayoutButton-RLufNh8B";

            function Ro(e) {
                const {
                    title: t,
                    children: i,
                    isSmallWidth: n,
                    separator: s,
                    className: o
                } = e;
                return (0, a.jsxs)("div", {
                    role: "group",
                    className: d()(o, _o, n && Mo),
                    children: [(0, a.jsxs)("div", {
                        className: To,
                        children: [(0, a.jsx)("div", {
                            className: d()(Ao, n && ko),
                            children: t
                        }), (0, a.jsx)("div", {
                            className: Io,
                            "data-role": "row",
                            children: i
                        })]
                    }), s]
                })
            }

            function Vo(e) {
                const {
                    isActive: t,
                    icon: i,
                    isSmallWidth: n,
                    className: s,
                    layout: o,
                    onClick: l,
                    isFirstItemInRow: r,
                    ...c
                } = e, h = c, [v, m] = (0, Mt.useRovingTabindexElement)(null);
                return (0, a.jsx)("button", {
                    role: "menuitemradio",
                    className: d()(s, Ho, n && Eo, Fo),
                    type: "button",
                    "aria-checked": t,
                    "aria-label": o,
                    "data-role": r ? "menuitem" : void 0,
                    ref: v,
                    tabIndex: m,
                    onClick: function() {
                        l(o)
                    },
                    ...h,
                    children: (0, a.jsx)("div", {
                        className: d()(jo, t && No, n && Lo),
                        children: (0, a.jsx)(u.Icon, {
                            icon: i
                        })
                    })
                })
            }
            var Bo = i(146573),
                Oo = i.n(Bo),
                Do = i(829388),
                Po = i.n(Do),
                zo = i(90570),
                Zo = i.n(zo),
                Wo = i(914383),
                Uo = i.n(Wo),
                qo = i(657353),
                Ko = i.n(qo),
                Qo = i(599172),
                Go = i.n(Qo),
                Yo = i(850341),
                $o = i.n(Yo),
                Jo = i(510114),
                Xo = i.n(Jo),
                el = i(825914),
                tl = i.n(el),
                il = i(21602),
                nl = i.n(il),
                al = i(972592),
                sl = i.n(al),
                ol = i(295686),
                ll = i.n(ol),
                rl = i(692605),
                dl = i.n(rl),
                ul = i(851034),
                cl = i.n(ul),
                hl = i(219787),
                vl = i.n(hl),
                ml = i(313087),
                pl = i.n(ml),
                fl = i(931646),
                gl = i.n(fl),
                bl = i(49304),
                xl = i.n(bl),
                wl = i(190513),
                Cl = i.n(wl),
                Sl = i(52196),
                yl = i.n(Sl),
                _l = i(611297),
                Tl = i.n(_l),
                Ml = i(748599),
                Il = i.n(Ml),
                Al = i(967866),
                kl = i.n(Al),
                Hl = i(511117),
                Fl = i.n(Hl),
                El = i(233600),
                jl = i.n(El),
                Nl = i(134060),
                Ll = i.n(Nl),
                Rl = i(62048),
                Vl = i.n(Rl),
                Bl = i(235803),
                Ol = i.n(Bl),
                Dl = i(229549),
                Pl = i.n(Dl),
                zl = i(261440),
                Zl = i.n(zl),
                Wl = i(11416),
                Ul = i.n(Wl),
                ql = i(426643),
                Kl = i.n(ql),
                Ql = i(62975),
                Gl = i.n(Ql),
                Yl = i(932947),
                $l = i.n(Yl),
                Jl = i(970306),
                Xl = i.n(Jl),
                er = i(403846),
                tr = i.n(er),
                ir = i(143305),
                nr = i.n(ir),
                ar = i(571942),
                sr = i.n(ar),
                or = i(875640),
                lr = i.n(or),
                rr = i(602081),
                dr = i.n(rr),
                ur = i(82684),
                cr = i.n(ur),
                hr = i(99134),
                vr = i.n(hr),
                mr = i(953114),
                pr = i.n(mr),
                fr = i(941819),
                gr = i.n(fr),
                br = i(685749),
                xr = i.n(br),
                wr = i(791458),
                Cr = i.n(wr),
                Sr = i(566273),
                yr = i.n(Sr);
            const _r = {
                s: Oo(),
                "2h": Po(),
                "2v": Zo(),
                "3h": Uo(),
                "3v": Ko(),
                "3s": Go(),
                "3r": $o(),
                "2-1": Xo(),
                "1-2": tl(),
                4: nl(),
                "4v": sl(),
                "4h": ll(),
                "4s": dl(),
                "4s-l": cl(),
                "1-3": vl(),
                "3-1": pl(),
                "2-2-l": gl(),
                "2-2-r": xl(),
                "2-2": Cl(),
                "1-4": yl(),
                "5h": Tl(),
                "5v": Il(),
                "5s": kl(),
                "5s-l": Fl(),
                "2-3": jl(),
                "3-2": Ll(),
                "4-1": Vl(),
                "2-3-l": Ol(),
                "2-3-r": Pl(),
                6: Zl(),
                "6h": Ul(),
                "6v": gr(),
                "6c": Kl(),
                "2-4": Gl(),
                "4-2": $l(),
                "4-3": Xl(),
                "7h": xr(),
                "7s": yr(),
                8: tr(),
                "8c": nr(),
                "8h": xr(),
                "8v": gr(),
                "9s": sr(),
                "5-4": lr(),
                "9h": xr(),
                "9v": gr(),
                "10c5": dr(),
                "10h": xr(),
                "10v": gr(),
                "12c6": cr(),
                "12c4": vr(),
                "12h": xr(),
                "14c7": Cr(),
                "16c8": Cr(),
                "16c4": pr()
            };
            var Tr = i(197697),
                Mr = i(712948);
            const Ir = (0, Xe.mergeThemes)(Mr.menuItemSwitcherMobileTheme, {
                label: "switcherLabel-dPpZjDRY"
            });
            class Ar extends s.PureComponent {
                componentDidMount() {
                    this.props.watchedValue.subscribe(this._onChange)
                }
                componentWillUnmount() {
                    this.props.watchedValue.unsubscribe(this._onChange)
                }
                render() {
                    const {
                        role: e,
                        label: t,
                        value: i,
                        className: n
                    } = this.props, {
                        isChecked: s
                    } = this.state;
                    return (0, a.jsx)(Tr.MenuItemSwitcher, {
                        role: e,
                        theme: Ir,
                        label: t,
                        checked: s,
                        value: i,
                        onChange: this._handleClick,
                        className: n
                    })
                }
                constructor(e) {
                    super(e), this._onChange = () => {
                        this.setState({
                            isChecked: this.props.watchedValue.value()
                        })
                    }, this._handleClick = () => {
                        const {
                            onClick: e,
                            value: t
                        } = this.props;
                        e(t)
                    }, this.state = {
                        isChecked: this.props.watchedValue.value()
                    }
                }
            }
            var kr = i(256489),
                Hr = i(527219),
                Fr = i.n(Hr);
            const Er = "button-j6Tj5pnD",
                jr = "dropdown-j6Tj5pnD",
                Nr = "syncCharts-j6Tj5pnD",
                Lr = "mobile-j6Tj5pnD",
                Rr = "icon-j6Tj5pnD",
                Vr = "syncListWrapper-j6Tj5pnD",
                Br = "switcher-j6Tj5pnD",
                Or = "switchLabelWrap-j6Tj5pnD",
                Dr = "switchLabel-j6Tj5pnD",
                Pr = "iconWrap-j6Tj5pnD",
                zr = "infoIcon-j6Tj5pnD",
                Zr = "accessibleLabel-j6Tj5pnD";
            let Wr = [{
                layouts: ["s"],
                title: "1"
            }, {
                layouts: ["2h", "2v"],
                title: "2"
            }, {
                layouts: ["3h", "3v", "3s", "3r", "2-1", "1-2"],
                title: "3"
            }, {
                layouts: ["4", "4v", "4h", "4s", "4s-l", "1-3", "3-1", "2-2-l", "2-2-r", "2-2"],
                title: "4"
            }, {
                layouts: ["1-4", "5h", "5v", "5s", "5s-l", "2-3", "3-2", "4-1", "2-3-l", "2-3-r"],
                title: "5"
            }, {
                layouts: ["6", "6h", "6v", "6c", "2-4", "4-2"],
                title: "6"
            }, {
                layouts: ["4-3", "7h", "7s"],
                title: "7"
            }, {
                layouts: ["8", "8c", "8h", "8v"],
                title: "8"
            }];
            Wr = [...Wr, {
                layouts: ["9s", "5-4", "9h", "9v"],
                title: "9"
            }, {
                layouts: ["10c5", "10h", "10v"],
                title: "10"
            }, {
                layouts: ["12c6", "12c4", "12h"],
                title: "12"
            }, {
                layouts: ["14c7"],
                title: "14"
            }, {
                layouts: ["16c8", "16c4"],
                title: "16"
            }];
            const Ur = {
                layoutType: h.t(null, void 0, i(927705)),
                syncGroupTitle: h.t(null, void 0, i(739936)),
                syncCrosshairLabel: h.t(null, void 0, i(737215)),
                syncCrosshairHint: h.t(null, void 0, i(12478)),
                syncIntervalLabel: h.t(null, void 0, i(127569)),
                syncIntervalHint: h.t(null, void 0, i(405946)),
                syncDateRangeLabel: h.t(null, void 0, i(427494)),
                syncDateRangeHint: h.t(null, void 0, i(104559)),
                syncSymbolLabel: h.t(null, void 0, i(613163)),
                syncSymbolHint: h.t(null, void 0, i(482225)),
                syncTrackLabel: h.t(null, void 0, i(862119)),
                syncTrackHint: h.t(null, void 0, i(520387))
            };

            function qr(e) {
                const {
                    chartLayout: t,
                    isSmallWidth: i
                } = e, [n, o] = (0, s.useState)("s"), [l, r] = (0, kr.useRowsNavigation)(!0);
                return (0, s.useEffect)(() => {
                    function e(e) {
                        o(e || t.layout().value())
                    }
                    return t.layout().subscribe(e, {
                        callWithLast: !0
                    }), () => t.layout().unsubscribe(e)
                }, [t]), (0, a.jsxs)("div", {
                    className: jr,
                    children: [(0, a.jsx)("div", {
                        children: (0, a.jsxs)("div", {
                            ref: l,
                            role: "menu",
                            onKeyDown: r,
                            "data-name": "layouts-list",
                            children: [i && (0, a.jsx)(yo.ToolTitle, {
                                text: Ur.layoutType
                            }), Wr.map((e, t) => (0, a.jsx)(Ro, {
                                isSmallWidth: i,
                                title: e.title,
                                separator: t !== Wr.length - 1 && (0, a.jsx)(w.PopupMenuSeparator, {}),
                                children: e.layouts.map((e, t) => (0, a.jsx)(Vo, {
                                    layout: e,
                                    icon: _r[e],
                                    onClick: c,
                                    isActive: e === n,
                                    isSmallWidth: i,
                                    isFirstItemInRow: 0 === t,
                                    "data-qa-id": `layouts-list-item-${e}`
                                }, e))
                            }, e.title))]
                        })
                    }), (0, a.jsx)("div", {
                        children: i && (0, a.jsx)(w.PopupMenuSeparator, {
                            size: w.SeparatorSize.Normal
                        })
                    }), (0, a.jsxs)("div", {
                        children: [(0, a.jsx)(yo.ToolTitle, {
                            text: Ur.syncGroupTitle,
                            className: d()(Nr, i && Lr)
                        }), function() {
                            const e = d()(Br, i && Lr);
                            return (0, a.jsxs)("div", {
                                role: "grid",
                                "aria-multiselectable": !0,
                                className: Vr,
                                children: [(0, a.jsx)(Ar, {
                                    role: "row",
                                    label: (0, a.jsx)(Kr, {
                                        title: Ur.syncSymbolLabel,
                                        hint: Ur.syncSymbolHint,
                                        isSmallWidth: i
                                    }),
                                    onClick: u,
                                    value: "symbol",
                                    watchedValue: t.isSynced("symbol"),
                                    className: e
                                }), (0, a.jsx)(Ar, {
                                    role: "row",
                                    label: (0, a.jsx)(Kr, {
                                        title: Ur.syncIntervalLabel,
                                        hint: Ur.syncIntervalHint,
                                        isSmallWidth: i
                                    }),
                                    onClick: u,
                                    value: "interval",
                                    watchedValue: t.isSynced("interval"),
                                    className: e
                                }), (0, a.jsx)(Ar, {
                                    role: "row",
                                    label: (0, a.jsx)(Kr, {
                                        title: Ur.syncCrosshairLabel,
                                        hint: Ur.syncCrosshairHint,
                                        isSmallWidth: i
                                    }),
                                    watchedValue: t.isSynced("crosshair"),
                                    value: "crosshair",
                                    onClick: u,
                                    className: e
                                }), (0, a.jsx)(Ar, {
                                    role: "row",
                                    label: (0, a.jsx)(Kr, {
                                        title: Ur.syncTrackLabel,
                                        hint: Ur.syncTrackHint,
                                        isSmallWidth: i
                                    }),
                                    watchedValue: t.isSynced("time"),
                                    value: "time",
                                    onClick: u,
                                    className: e
                                }), (0, a.jsx)(Ar, {
                                    role: "row",
                                    label: (0, a.jsx)(Kr, {
                                        title: Ur.syncDateRangeLabel,
                                        hint: Ur.syncDateRangeHint,
                                        isSmallWidth: i
                                    }),
                                    onClick: u,
                                    value: "date-range",
                                    watchedValue: t.isSynced("date-range"),
                                    className: e
                                })]
                            })
                        }()]
                    })]
                });

                function u(e) {
                    t.setSynced(e, !t.isSynced(e).value())
                }

                function c(e) {
                    (0, Qi.globalCloseMenu)(), t.setLayout(e)
                }
            }

            function Kr(e) {
                const {
                    title: t,
                    hint: i,
                    isSmallWidth: n
                } = e, [s, o] = (0, Mt.useRovingTabindexElement)(null);
                return (0, a.jsxs)("div", {
                    className: Or,
                    children: [(0, a.jsx)("span", {
                        role: "rowheader",
                        className: Dr,
                        children: t
                    }), !n && (0, a.jsx)("span", {
                        role: "cell",
                        className: d()(Pr, "apply-common-tooltip", Zr),
                        title: i,
                        "aria-label": i,
                        onFocus: () => (0, So.showOnElement)((0, xe.ensureNotNull)(s.current)),
                        onBlur: () => (0, So.hide)(),
                        tabIndex: o,
                        ref: s,
                        children: (0, a.jsx)(u.Icon, {
                            className: zr,
                            icon: Fr()
                        })
                    })]
                })
            }
            const Qr = (0, _.registryContextType)();
            class Gr extends s.PureComponent {
                componentDidMount() {
                    const {
                        chartLayoutHost: e
                    } = this.context;
                    e.layout().subscribe(this._onUpdateLayout, {
                        callWithLast: !0
                    })
                }
                componentWillUnmount() {
                    const {
                        chartLayoutHost: e
                    } = this.context;
                    e.layout().unsubscribe(this._onUpdateLayout)
                }
                render() {
                    const {
                        chartLayoutHost: e
                    } = this.context, {
                        className: t,
                        id: n
                    } = this.props, {
                        currentId: s
                    } = this.state;
                    return (0, a.jsx)(C.MatchMedia, {
                        rule: S.DialogBreakpoints.TabletSmall,
                        children: o => (0, a.jsx)(p.ToolbarMenuButton, {
                            id: n,
                            arrow: !1,
                            content: (0, a.jsx)(u.Icon, {
                                className: Rr,
                                icon: _r[s]
                            }),
                            className: d()(t, Er),
                            isDrawer: o,
                            drawerPosition: _e.DrawerPosition.Bottom,
                            onOpen: this._handleOpenLayout,
                            tooltip: h.t(null, void 0, i(974214)),
                            "data-qa-id": "string" == typeof n ? "layouts-menu-button" : void 0,
                            children: (0, a.jsx)(qr, {
                                chartLayout: e,
                                isSmallWidth: o
                            })
                        })
                    })
                }
                constructor(e, t) {
                    super(e, t), this._onUpdateLayout = e => {
                        const {
                            chartLayoutHost: t
                        } = this.context;
                        this.setState({
                            currentId: e || t.layout().value()
                        })
                    }, this._handleOpenLayout = () => {
                        (0, he.trackEvent)(he.CategoryList.GUI, he.EventList.ChartHeaderToolbar, he.LabelList.SelectLayout), (0, X.trackButtonClick)(ee.ToolbarClickArea.TopToolbar, ee.ToolbarClickButton.LayoutType)
                    }, (0, _.validateRegistry)(t, {
                        chartLayoutHost: l.any.isRequired
                    }), this.state = {
                        currentId: "s"
                    }
                }
            }
            Gr.contextType = Qr;
            const Yr = e => {
                if ((e => "http://www.w3.org/1999/xhtml" === e ? .namespaceURI)(e) && "true" !== e.dataset.internalAllowKeyboardNavigation) {
                    e.tabIndex = -1, e.ariaDisabled = "true";
                    for (let t = 0; t < e.children.length; t++) Yr(e.children.item(t))
                }
            };
            class $r extends s.PureComponent {
                componentDidMount() {
                    const {
                        element: e,
                        isFake: t,
                        width: i
                    } = this.props;
                    !t && this._wrapperElement ? (this._resizeObserver = new ResizeObserver(this._handleMeasure), this._mutationObserver = new MutationObserver(this._handleMutation), this._wrapperElement.appendChild(e), this._resizeObserver.observe(this._wrapperElement), this._mutationObserver.observe(e, {
                        subtree: !0,
                        childList: !0
                    })) : i.subscribe(this._update)
                }
                componentWillUnmount() {
                    const {
                        width: e,
                        isFake: t
                    } = this.props;
                    t && e.unsubscribe(this._update),
                        this._resizeObserver && this._wrapperElement && this._resizeObserver.unobserve(this._wrapperElement), this._mutationObserver && (this._mutationObserver.disconnect(), this._mutationObserver = null)
                }
                render() {
                    const {
                        isFake: e = !1,
                        width: t
                    } = this.props;
                    return (0, a.jsx)(f.ToolWidgetRowWrap, {
                        ref: this._setRef,
                        style: e ? {
                            width: t.value()
                        } : void 0,
                        "data-is-custom-header-element": !0
                    })
                }
                constructor(...e) {
                    super(...e), this._wrapperElement = null, this._resizeObserver = null, this._mutationObserver = null, this._update = () => {
                        this.forceUpdate()
                    }, this._setRef = e => {
                        this._wrapperElement = e
                    }, this._handleMeasure = ([e]) => {
                        this.props.width.setValue(e.contentRect.width)
                    }, this._handleMutation = ([e]) => {
                        "childList" === e.type && Yr(this.props.element)
                    }
                }
            }

            function Jr(e) {
                const {
                    displayMode: t,
                    params: i
                } = e;
                return (0, a.jsx)(p.ToolbarMenuButton, {
                    content: (0, a.jsx)(no.ToolWidgetCollapsibleButton, {
                        collapseWhen: void 0 !== i.icon ? void 0 : [],
                        displayMode: t,
                        icon: i.icon,
                        text: i.title,
                        "data-name": "dropdown",
                        "data-is-custom-header-element": !0
                    }),
                    drawerPosition: _e.DrawerPosition.Bottom,
                    drawerBreakpoint: S.DialogBreakpoints.TabletSmall,
                    arrow: !1,
                    tooltip: i.tooltip,
                    children: i.items.map((e, t) => (0, a.jsx)(Ne.PopupMenuItem, {
                        label: e.title,
                        icon: e.icon,
                        onClick: () => e.onSelect(),
                        "data-name": "dropdown-item"
                    }, t))
                })
            }
            const Xr = "customTradingViewStyleButton-YiOrm7Gf",
                ed = "withoutIcon-YiOrm7Gf";

            function td(e) {
                const {
                    className: t,
                    title: i,
                    ...n
                } = e;
                return (0, a.jsx)(ce.ToolbarCollapsibleButton, { ...n,
                    className: d()(t, Xr, ed),
                    collapseWhen: [],
                    "data-name": "custom-tradingview-styled-button",
                    tooltip: i
                })
            }
            var id = i(609534),
                nd = i.n(id);
            const ad = (0, Ce.hotKeySerialize)({
                    keys: [(0, A.humanReadableModifiers)(A.Modifiers.Mod, !1), "K"],
                    text: "{0} + {1}"
                }),
                sd = (0, _.registryContextType)();
            class od extends s.PureComponent {
                componentWillUnmount() {
                    this._dialog ? .visible().unsubscribe(this._updateState)
                }
                render() {
                    return (0, a.jsx)($a.ToolbarIconButton, { ...this.props,
                        icon: nd(),
                        isOpened: this.state.isOpened,
                        onClick: this._handleClick,
                        "data-tooltip-hotkey": ad,
                        tooltip: h.t(null, {
                            context: "toolbar_quick_search_tooltip"
                        }, i(909847))
                    })
                }
                constructor(e, t) {
                    super(e), this._dialog = null, this._updateState = e => {
                        this.setState({
                            isOpened: e
                        })
                    }, this._handleClick = e => {
                        const {
                            openGlobalSearch: t
                        } = this.context;
                        t({
                            shouldReturnFocus: (0, ve.isKeyboardClick)(e)
                        }).then(e => {
                            this._dialog ? .visible().unsubscribe(this._updateState), this._dialog = e, e.visible().subscribe(this._updateState)
                        })
                    }, (0, _.validateRegistry)(t, {
                        openGlobalSearch: l.any.isRequired
                    }), this.state = {
                        isOpened: !1
                    }
                }
            }

            function ld() {
                let e;
                return e = (0, n.isFeaturesetEnabled)("header_layouttoggle") ? Gr : void 0, {
                    Bars: (0, n.isFeaturesetEnabled)("header_chart_type") ? ue : void 0,
                    Compare: (0, n.isFeaturesetEnabled)("header_compare") ? ge : void 0,
                    Custom: $r,
                    CustomTradingViewStyledButton: td,
                    Fullscreen: (0, n.isFeaturesetEnabled)("header_fullscreen_button") && (Yi.isAnyMobile && !(0, pi.isFeatureEnabled)("hide_fullscreen_mode_on_mobile") || !Yi.isAnyMobile) ? be.ToolWidgetFullscreen : void 0,
                    Indicators: (0, n.isFeaturesetEnabled)("header_indicators") ? Bi : void 0,
                    Intervals: (0, n.isFeaturesetEnabled)("header_resolutions") ? Ya : void 0,
                    OpenPopup: is,
                    Properties: (0,
                        n.isFeaturesetEnabled)("header_settings") && (0, n.isFeaturesetEnabled)("show_chart_property_page") ? os : void 0,
                    SaveLoad: (0, n.isFeaturesetEnabled)("header_saveload") ? cs : void 0,
                    Screenshot: (0, n.isFeaturesetEnabled)("header_screenshot") ? Ss : void 0,
                    SymbolSearch: (0, n.isFeaturesetEnabled)("header_symbol_search") ? to : void 0,
                    Templates: (0, n.isFeaturesetEnabled)("study_templates") ? ro : void 0,
                    Dropdown: Jr,
                    UndoRedo: (0, n.isFeaturesetEnabled)("header_undo_redo") ? Co : void 0,
                    Layout: e,
                    QuickSearch: Yi.isAnyMobile || (0, ps.isOnMobileAppPage)("any") || (0, n.isFeaturesetEnabled)("widget") || !(0, n.isFeaturesetEnabled)("header_quick_search") ? void 0 : od
                }
            }
            od.contextType = sd
        },
        448260(e, t, i) {
            "use strict";
            i.d(t, {
                generateChartUrl: () => a
            });
            var n = i(897222);

            function a(e) {
                const t = e.chartId ? `/chart/${e.chartId}/` : "/chart/",
                    i = new URL(t, location.href);
                return e.symbol && i.searchParams.append("symbol", e.symbol), e.interval && i.searchParams.append("interval", e.interval), e.style && i.searchParams.append("style", e.style), (0, n.urlWithMobileAppParams)(i.href)
            }
        },
        638418(e, t, i) {
            "use strict";
            i.d(t, {
                SERIES_ICONS: () => q
            });
            var n = i(350184),
                a = i.n(n),
                s = i(212611),
                o = i.n(s),
                l = i(643842),
                r = i.n(l),
                d = i(135703),
                u = i.n(d),
                c = i(455188),
                h = i.n(c),
                v = i(204616),
                m = i.n(v),
                p = i(766397),
                f = i.n(p),
                g = i(391079),
                b = i.n(g),
                x = i(539562),
                w = i.n(x),
                C = i(234944),
                S = i.n(C),
                y = i(522946),
                _ = i.n(y),
                T = i(992541),
                M = i.n(T),
                I = i(916053),
                A = i.n(I),
                k = i(413542),
                H = i.n(k),
                F = i(381940),
                E = i.n(F),
                j = i(419985),
                N = i.n(j),
                L = i(815488),
                R = i.n(L),
                V = i(330547),
                B = i.n(V),
                O = i(165986),
                D = i.n(O),
                P = i(360137),
                z = i.n(P),
                Z = i(559584),
                W = i.n(Z),
                U = i(802774);
            const q = {
                [U.ChartStyle.Area]: S(),
                [U.ChartStyle.HLCArea]: _(),
                [U.ChartStyle.Bar]: M(),
                [U.ChartStyle.Candle]: A(),
                [U.ChartStyle.HeikinAshi]: H(),
                [U.ChartStyle.HollowCandle]: E(),
                [U.ChartStyle.Line]: N(),
                [U.ChartStyle.LineWithMarkers]: R(),
                [U.ChartStyle.Stepline]: B(),
                [U.ChartStyle.Baseline]: D(),
                [U.ChartStyle.HiLo]: z(),
                [U.ChartStyle.Column]: W()
            };
            q[U.ChartStyle.Renko] = a(), q[U.ChartStyle.PnF] = o(), q[U.ChartStyle.LineBreak] = r(), q[U.ChartStyle.Kagi] = u(), q[U.ChartStyle.VolCandle] = h(), q[U.ChartStyle.SVP] = m(), q[U.ChartStyle.Range] = f(), q[U.ChartStyle.VolFootprint] = b(), q[U.ChartStyle.TPO] = w()
        },
        581512(e, t, i) {
            "use strict";
            i.d(t, {
                getStudyTemplateDescString: () => o,
                getStudyTemplateMetaInfo: () => a,
                getStudyTemplateSaveData: () => s
            });
            var n = i(546798);

            function a(e, t) {
                return {
                    indicators: e.allStudies(!0).map(e => ({
                        id: e.metaInfo().id,
                        description: e.title(n.TitleDisplayTarget.StatusLine, !0, void 0, !0)
                    })),
                    interval: t
                }
            }

            function s(e, t, i, n) {
                const s = t.studyTemplate(i, n);
                return {
                    name: e,
                    content: JSON.stringify(s),
                    meta_info: a(t, s.interval)
                }
            }

            function o(e) {
                const t = new Map;
                return e.forEach(e => {
                    const [i, n] = t.get(e.id) || [e.description, 0];
                    t.set(e.id, [i, n + 1])
                }), Array.from(t.values()).map(([e, t]) => `${e}${t>1?` x ${t}`:""}`).join(", ")
            }
        },
        960475(e, t, i) {
            "use strict";
            i.d(t, {
                financialPeriodToShortString: () => o,
                financialPeriodToString: () => s
            });
            var n = i(826408),
                a = i(93738);

            function s(e) {
                switch (e) {
                    case "FQ":
                    case "NFQ":
                    case "N4FQ":
                        return a.t(null, {
                            context: "financial period"
                        }, i(233856));
                    case "FY":
                    case "NFY":
                    case "N4FY":
                        return a.t(null, {
                            context: "financial period"
                        }, i(346421));
                    case "FH":
                    case "NFH":
                    case "N4FH":
                        return a.t(null, {
                            context: "financial period"
                        }, i(611640));
                    case "TTM":
                        return a.t(null, {
                            context: "financial period"
                        }, i(588221));
                    case "NTM":
                        return a.t(null, {
                            context: "financial period"
                        }, i(442511));
                    case "AGG":
                        return a.t(null, {
                            context: "financial metric aggregated data"
                        }, i(193728));
                    case "NOAGG":
                        return a.t(null, {
                            context: "financial metric non-aggregated data"
                        }, i(360820))
                }(0, n.ensureNever)(e)
            }

            function o(e) {
                switch (e) {
                    case "FQ":
                        return a.t(null, {
                            context: "financial period"
                        }, i(295288));
                    case "FY":
                        return a.t(null, {
                            context: "financial period"
                        }, i(324614));
                    case "FH":
                        return a.t(null, {
                            context: "financial period"
                        }, i(679991));
                    case "TTM":
                        return a.t(null, {
                            context: "financial period"
                        }, i(588221));
                    case "NTM":
                        return a.t(null, {
                            context: "financial period"
                        }, i(287949));
                    case "AGG":
                        return a.t(null, {
                            context: "financial metric aggregated data"
                        }, i(784910));
                    case "NOAGG":
                        return a.t(null, {
                            context: "financial metric non-aggregated data"
                        }, i(730966));
                    case "NFY":
                        return a.t(null, {
                            context: "financial period"
                        }, i(587882));
                    case "NFH":
                        return a.t(null, {
                            context: "financial period"
                        }, i(334929));
                    case "NFQ":
                        return a.t(null, {
                            context: "financial period"
                        }, i(866050));
                    case "N4FQ":
                        return a.t(null, {
                            context: "financial period"
                        }, i(571040));
                    case "N4FY":
                        return a.t(null, {
                            context: "financial period"
                        }, i(197930));
                    case "N4FH":
                        return a.t(null, {
                            context: "financial period"
                        }, i(900582))
                }(0, n.ensureNever)(e)
            }
        },
        554003(e, t, i) {
            "use strict";
            i.d(t, {
                showContractsDialog: () => s
            });
            var n = i(178674),
                a = i(339502);

            function s(e) {
                (0, n.serviceOrNull)(a.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("contracts", e)
            }
        },
        913164(e, t, i) {
            "use strict";
            i.d(t, {
                ContentMenu: () => w
            });
            var n = i(413274),
                a = i(779474),
                s = i(93738),
                o = i(221734),
                l = i(130923),
                r = i(161815),
                d = i(514362),
                u = i(867481),
                c = i(178674),
                h = i(339502),
                v = i(949382),
                m = i(562229),
                p = i(130506);
            const f = a.createContext(null);
            var g = i(346731),
                b = i.n(g);
            const x = "menu-o1XGAtkS",
                w = (0, a.forwardRef)(function(e, t) {
                    const {
                        data: l,
                        symbol: v,
                        isOpen: m,
                        onClose: g,
                        anchored: w,
                        trackingData: S,
                        placementRules: y,
                        actualContentId: _,
                        showFinancials: T = !1,
                        showChart: M = !1
                    } = e, I = (0, p.useMenuGroups)({
                        data: l,
                        trackingData: S,
                        showFinancials: T
                    });
                    return (0, n.jsx)(f.Provider, {
                        value: {
                            symbol: v,
                            symbolType: l.type,
                            trackingData: S,
                            onSelect: g
                        },
                        children: (0, n.jsx)(o.PopoverKeyboardNavigator, {
                            isOpen: m,
                            placementRules: y,
                            onClose: g,
                            anchored: w,
                            width: [{
                                by: "class",
                                className: x
                            }, {
                                by: "content"
                            }],
                            children: (0, n.jsxs)("div", {
                                style: {
                                    display: "contents"
                                },
                                ref: t,
                                children: [M && (0, n.jsxs)(n.Fragment, {
                                    children: [(0, n.jsx)(r.PopoverItem, {
                                        title: s.t(null, {
                                            context: "content_menu"
                                        }, i(681921)),
                                        selected: !(_ && p.CONTENT_BUTTON_ICONS[_]),
                                        leftSlot: (0, n.jsx)(u.Icon, {
                                            icon: b()
                                        }),
                                        onClick: () => {
                                            g(), (0, c.serviceOrNull)(h.PAGE_LAYOUT_SERVICE) ? .actualContent().setValue(null)
                                        }
                                    }), Boolean(I.length) && (0, n.jsx)(d.DividerListItem, {})]
                                }), I.map((e, t) => (0, n.jsxs)(a.Fragment, {
                                    children: [(0, n.jsx)(C, { ...e
                                    }), t !== I.length - 1 && (0, n.jsx)(d.DividerListItem, {})]
                                }, e.analyticsSubMenu))]
                            })
                        })
                    })
                });

            function C(e) {
                const {
                    symbol: t,
                    symbolType: i,
                    trackingData: a,
                    onSelect: s
                } = (0, m.useEnsuredContext)(f);
                return (0, n.jsx)(l.SectionPopoverItem, {
                    title: e.title,
                    children: e.items.map(o => (0, n.jsx)(r.PopoverItem, {
                        title: o.title,
                        selected: o.isSelected,
                        leftSlot: (0,
                            n.jsx)(u.Icon, {
                            icon: o.icon
                        }),
                        onClick: () => {
                            o.isSelected || ((0, v.trackMetricsMenuAction)({ ...a,
                                symbol_type: i ? ? null,
                                symbol: t,
                                sub_menu: e.analyticsSubMenu,
                                menu_item: o.analyticsName
                            }), s(), o.onClick())
                        }
                    }, o.id))
                })
            }
        },
        568559(e, t, i) {
            "use strict";
            i.d(t, {
                useDialogActions: () => S
            });
            var n = i(779474),
                a = i(705984),
                s = i(315301);

            function o(e) {
                const [t, i] = (0, n.useState)(() => e ? .isDisabled() ? ? !0);
                return (0, n.useEffect)(() => {
                    if (!e) return void i(!0);
                    const t = () => i(e.isDisabled());
                    return e.onUpdate().subscribe(null, t), () => {
                        e.onUpdate().unsubscribe(null, t)
                    }
                }, [e]), t
            }
            var l = i(345383),
                r = i(85406),
                d = i(681191),
                u = i(852540),
                c = i(765373),
                h = i(93738),
                v = i(242936),
                m = i(935028),
                p = i(970049),
                f = i(22597),
                g = i(69810),
                b = i(390386);
            class x extends f.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            (0, b.showCommunityDialog)()
                        }
                    })
                }
                static createAction() {
                    return new x
                }
                _isDisabled(e) {
                    return !(e && "ok" === e.status)
                }
                constructor() {
                    const e = (0, g.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, v.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, p.appendEllipsis)(h.t(null, {
                            replace: {
                                symbol: t
                            },
                            context: "Community posts dialog"
                        }, i(994016))),
                        id: "Community Dialog",
                        icon: i(844641),
                        category: m.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const n = (0, g.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(n)
                    }), this.updateExecute()
                }
            }
            var w = i(878942),
                C = i(633404);

            function S() {
                const e = (0, n.useMemo)(() => w.SeasonalsAction.createAction(), []);
                o(e);
                const t = (0, n.useMemo)(() => C.AnalysisAction.createAction(), []);
                o(t);
                const i = (0, n.useMemo)(() => a.ForecastAction.createAction(), []);
                o(i);
                const h = (0, n.useMemo)(() => u.OptionsAction.createAction(), []);
                o(h);
                const v = (0, n.useMemo)(() => s.EconomyIndicatorsAction.createAction(), []);
                o(v);
                const m = (0, n.useMemo)(() => r.StockBondsAction.createAction(), []);
                o(m);
                const p = (0, n.useMemo)(() => d.DocumentsAction.createAction(), []);
                o(p);
                const f = (0, n.useMemo)(() => c.NewsAction.createAction(), []);
                o(f);
                const g = (0, n.useMemo)(() => l.EtfsAction.createAction(), []);
                o(g);
                const b = (0, n.useMemo)(() => x.createAction(), []);
                return o(b), {
                    seasonalsAction: e,
                    forecastAction: i,
                    analysisAction: t,
                    optionsAction: h,
                    economyIndicatorsAction: v,
                    stockBondsAction: m,
                    documentsAction: p,
                    etfsAction: g,
                    newsAction: f,
                    communityAction: b
                }
            }
        },
        130506(e, t, i) {
            "use strict";
            i.d(t, {
                CONTENT_BUTTON_ICONS: () => ne,
                useMenuGroups: () => oe
            });
            var n = i(93738),
                a = i(826408),
                s = i(919755),
                o = i(859582),
                l = i(981474),
                r = i(554003),
                d = i(178674),
                u = i(339502),
                c = i(142642),
                h = i(929046),
                v = i(731666),
                m = i(651580),
                p = i(482514),
                f = i(898377),
                g = i.n(f),
                b = i(902829),
                x = i.n(b),
                w = i(275835),
                C = i.n(w),
                S = i(391182),
                y = i.n(S),
                _ = i(957846),
                T = i.n(_),
                M = i(989558),
                I = i.n(M),
                A = i(981557),
                k = i.n(A),
                H = i(93519),
                F = i.n(H),
                E = i(302529),
                j = i.n(E),
                N = i(244887),
                L = i.n(N),
                R = i(505709),
                V = i.n(R),
                B = i(874755),
                O = i.n(B),
                D = i(608200),
                P = i.n(D),
                z = i(448418),
                Z = i.n(z),
                W = i(705254),
                U = i.n(W),
                q = i(878868),
                K = i.n(q),
                Q = i(667092),
                G = i.n(Q),
                Y = i(759224),
                $ = i.n(Y),
                J = i(310927),
                X = i.n(J),
                ee = i(755294),
                te = i.n(ee),
                ie = function(e) {
                    return e[e.Financials = h.FINANCIALS_VIEW_ID] = "Financials", e.Documents = "documents", e.Analysis = "analysis",
                        e[e.CryptoFundamentalsFinancials = v.CRYPTO_FUNDAMENTALS_FINANCIALS_VIEW_ID] = "CryptoFundamentalsFinancials", e[e.CryptoFundamentalsNetwork = v.CRYPTO_FUNDAMENTALS_NETWORK_VIEW_ID] = "CryptoFundamentalsNetwork", e[e.CryptoFundamentalsDerivatives = v.CRYPTO_FUNDAMENTALS_DERIVATIVES_VIEW_ID] = "CryptoFundamentalsDerivatives", e[e.CryptoFundamentalsOwnership = v.CRYPTO_FUNDAMENTALS_OWNERSHIP_VIEW_ID] = "CryptoFundamentalsOwnership", e[e.CryptoFundamentalsSocial = v.CRYPTO_FUNDAMENTALS_SOCIAL_VIEW_ID] = "CryptoFundamentalsSocial", e[e.Technicals = c.TECHNICALS_VIEW_ID] = "Technicals", e.Seasonals = "seasonals", e.ForwardCurve = "forward-curve", e.YieldCurve = "yield-curve", e.News = "news", e.Forecast = "forecast", e.EconomyIndicators = "economy-indicators", e.Community = "community", e.Contracts = "contracts", e.Options = "options", e.Bonds = "bonds", e.Etfs = "etfs", e
                }({});
            const ne = {
                    financials: I(),
                    documents: k(),
                    news: F(),
                    seasonals: j(),
                    analysis: L(),
                    "crypto-fundamentals-financials": (0, m.getCryptoFundamentalsSubtabDescriptor)("financials").iconMini,
                    "crypto-fundamentals-network": (0, m.getCryptoFundamentalsSubtabDescriptor)("network").iconMini,
                    "crypto-fundamentals-derivatives": (0, m.getCryptoFundamentalsSubtabDescriptor)("derivatives").iconMini,
                    "crypto-fundamentals-ownership": (0, m.getCryptoFundamentalsSubtabDescriptor)("ownership").iconMini,
                    "crypto-fundamentals-social": (0, m.getCryptoFundamentalsSubtabDescriptor)("social").iconMini,
                    technicals: V(),
                    forecast: X(),
                    "forward-curve": O(),
                    contracts: P(),
                    "yield-curve": Z(),
                    "economy-indicators": U(),
                    options: K(),
                    bonds: G(),
                    etfs: $(),
                    community: te()
                },
                ae = {
                    financials: e => Boolean(e.hasCryptoFinancials),
                    network: e => Boolean(e.hasCryptoNetwork),
                    derivatives: e => Boolean(e.hasDerivatives),
                    ownership: e => Boolean(e.hasCryptoOwnership),
                    social: e => Boolean(e.hasCryptoSocial)
                };

            function se(e, t, i, n) {
                return m.CRYPTO_FUNDAMENTALS_SUBTAB_DESCRIPTORS.map(({
                    subtab: a,
                    viewId: s,
                    title: o,
                    analyticsName: l,
                    icon: r
                }) => ({
                    id: s,
                    title: o(),
                    analyticsName: l,
                    icon: r,
                    onClick: () => e.showAnalysisView(s, {
                        source: n
                    }),
                    hidden: !ae[a](t),
                    isSelected: i === s
                }))
            }

            function oe(e) {
                const {
                    data: t,
                    trackingData: c,
                    showFinancials: h
                } = e, v = (0, d.service)(u.PAGE_LAYOUT_SERVICE), m = (0, p.useWatchedValueReadonly)({
                    watchedValue: v.actualContent()
                });
                return [{
                    title: n.t(null, {
                        context: "content_menu"
                    }, i(995602)),
                    analyticsSubMenu: "Fundamentals",
                    items: le(v, [{
                        id: ie.Financials,
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(380158)),
                        analyticsName: "Financials",
                        icon: g(),
                        onClick: () => (0, s.showFinancialsDialog)(),
                        hidden: !(h && t.hasFinancials),
                        isSelected: m === ie.Financials
                    }, {
                        id: "documents",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(139893)),
                        analyticsName: "Documents",
                        icon: t.documentsAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.documentsAction).execute(),
                        hidden: t.documentsAction ? .isDisabled() ? ? !0,
                        isSelected: "documents" === m
                    }, {
                        id: "analysis",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(921642)),
                        analyticsName: "Profile",
                        icon: t.analysisAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.analysisAction).execute(),
                        hidden: t.analysisAction ? .isDisabled() ? ? !0,
                        isSelected: "analysis" === m
                    }, ...se(v, t, m, c.source)])
                }, {
                    title: n.t(null, {
                        context: "content_menu"
                    }, i(334415)),
                    analyticsSubMenu: "Analysis",
                    items: le(v, [{
                        id: ie.Technicals,
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(121270)),
                        analyticsName: "Technicals",
                        icon: T(),
                        onClick: () => v.showAnalysisView(ie.Technicals, {
                            snapshot: t.listedExchange && t.type ? {
                                listed_exchange: t.listedExchange,
                                type: t.type,
                                typespecs: t.typespecs,
                                pricescale: t.pricescale
                            } : void 0,
                            shouldForceFocus: !1
                        }),
                        hidden: !t.hasTechnicals,
                        isSelected: m === ie.Technicals
                    }, {
                        id: "seasonals",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(378750)),
                        analyticsName: "Seasonals",
                        icon: t.seasonalsAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.seasonalsAction).execute(),
                        hidden: t.seasonalsAction ? .isDisabled() ? ? !0,
                        isSelected: "seasonals" === m
                    }, {
                        id: "forward-curve",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(668680)),
                        analyticsName: "Forward curve",
                        icon: y(),
                        onClick: () => (0, o.showForwardCurveDialog)(),
                        hidden: !t.hasForwardCurve,
                        isSelected: "forward-curve" === m
                    }, {
                        id: "yield-curve",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(616180)),
                        analyticsName: "Yield curve",
                        icon: x(),
                        onClick: () => (0, l.showBondYieldCurveDialog)(),
                        hidden: !t.hasYieldCurve,
                        isSelected: "yield-curve" === m
                    }, {
                        id: "news",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(843520)),
                        analyticsName: "News",
                        icon: t.newsAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.newsAction).execute(),
                        hidden: t.newsAction ? .isDisabled() ? ? !0,
                        isSelected: "news" === m
                    }, {
                        id: "forecast",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(534027)),
                        analyticsName: "Forecast",
                        icon: t.forecastAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.forecastAction).execute(),
                        hidden: t.forecastAction ? .isDisabled() ? ? !0,
                        isSelected: "forecast" === m
                    }, {
                        id: "economy-indicators",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(388786)),
                        analyticsName: "Economy indicators",
                        icon: t.economyIndicatorsAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.economyIndicatorsAction).execute(),
                        hidden: t.economyIndicatorsAction ? .isDisabled() ? ? !0,
                        isSelected: "economy-indicators" === m
                    }, {
                        id: "community",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(713905)),
                        analyticsName: "Community",
                        icon: t.communityAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.communityAction).execute(),
                        hidden: t.communityAction ? .isDisabled() ? ? !0,
                        isSelected: "community" === m
                    }])
                }, {
                    title: n.t(null, {
                        context: "content_menu"
                    }, i(61255)),
                    analyticsSubMenu: "Instruments",
                    items: le(v, [{
                        id: "contracts",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(245147)),
                        analyticsName: "Contracts",
                        icon: C(),
                        onClick: () => (0, r.showContractsDialog)(),
                        hidden: !t.hasContracts,
                        isSelected: "contracts" === m
                    }, {
                        id: "options",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(954111)),
                        analyticsName: "Options",
                        icon: t.optionsAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.optionsAction).execute(),
                        hidden: t.optionsAction ? .isDisabled() ? ? !0,
                        isSelected: "options" === m
                    }, {
                        id: "bonds",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(602113)),
                        analyticsName: "Bonds",
                        icon: t.stockBondsAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.stockBondsAction).execute(),
                        hidden: t.stockBondsAction ? .isDisabled() ? ? !0,
                        isSelected: "bonds" === m
                    }, {
                        id: "etfs",
                        title: n.t(null, {
                            context: "content_menu"
                        }, i(92789)),
                        analyticsName: "ETFs",
                        icon: t.etfsAction ? .getState().icon,
                        onClick: () => (0, a.ensureNotNull)(t.etfsAction).execute(),
                        hidden: t.etfsAction ? .isDisabled() ? ? !0,
                        isSelected: "etfs" === m
                    }])
                }].filter(e => e.items.length)
            }

            function le(e, t) {
                return t.filter(t => (e ? .hasAnalysisView(t.id) ? ? !1) && (!t.hidden || t.isSelected))
            }
        },
        681191(e, t, i) {
            "use strict";
            i.d(t, {
                DocumentsAction: () => c
            });
            var n = i(93738),
                a = i(242936),
                s = i(935028),
                o = i(970049),
                l = i(22597),
                r = i(69810),
                d = i(178674),
                u = i(339502);
            class c extends l.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            var e;
                            (0, d.serviceOrNull)(u.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("documents", e)
                        }
                    })
                }
                static createAction() {
                    return new c
                }
                static checkAvailability(e) {
                    return 1 === e
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !c.checkAvailability(t.documents)
                    }
                    return !0
                }
                constructor() {
                    const e = (0, r.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, a.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, o.appendEllipsis)(n.t(null, {
                            replace: {
                                symbol: t
                            },
                            context: "documents_dialog"
                        }, i(960657))),
                        id: "Documents",
                        icon: i(228958),
                        category: s.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const l = (0, r.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(l)
                    }), this.updateExecute()
                }
            }
        },
        345383(e, t, i) {
            "use strict";
            i.d(t, {
                EtfsAction: () => c
            });
            var n = i(93738),
                a = i(242936),
                s = i(935028),
                o = i(970049),
                l = i(22597),
                r = i(69810),
                d = i(178674),
                u = i(339502);
            class c extends l.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            var e;
                            (0, d.serviceOrNull)(u.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("etfs", e)
                        }
                    })
                }
                static createAction() {
                    return new c
                }
                static checkAvailability(e) {
                    return Boolean(e.has_etf_ownership && e.symbol_primary_listing) || Boolean("spot" === e.type && e.short_name && ["BTCUSD", "BITCOIN", "ETHUSD", "ETHEREUM"].includes(e.short_name))
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !c.checkAvailability(t)
                    }
                    return !0
                }
                constructor() {
                    const e = (0, r.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, a.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, o.appendEllipsis)(n.t(null, {
                            replace: {
                                symbol: t
                            },
                            context: "etfs_dialog"
                        }, i(5271))),
                        id: "ETFs",
                        icon: i(187147),
                        category: s.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const l = (0, r.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(l)
                    }), this.updateExecute()
                }
            }
        },
        765373(e, t, i) {
            "use strict";
            i.d(t, {
                NewsAction: () => c
            });
            var n = i(93738),
                a = i(242936),
                s = i(935028),
                o = i(970049),
                l = i(22597),
                r = i(69810),
                d = i(667476);
            const u = !(0, i(762304).isFeaturesetEnabled)("widget");
            class c extends l.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            (0, d.showNewsDialog)()
                        }
                    })
                }
                static createAction() {
                    return new c
                }
                static checkAvailability(e) {
                    return u && void 0 !== e
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !c.checkAvailability(t.type)
                    }
                    return !0
                }
                constructor() {
                    const e = (0, r.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, a.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, o.appendEllipsis)(n.t(null, {
                            replace: {
                                symbol: t
                            },
                            context: "news_dialog"
                        }, i(101435))),
                        id: "News Dialog",
                        icon: i(374600),
                        category: s.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const l = (0,
                        r.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(l)
                    }), this.updateExecute()
                }
            }
        },
        284421(e, t, i) {
            "use strict";
            i.d(t, {
                requestFundamentalScripts: () => u,
                requestScriptInfo: () => d
            });
            var n = i(48580),
                a = (i(103387), i(462204)),
                s = i(117746),
                o = i(324768);
            const l = (0, n.getLogger)("Chart.Study.Versioning");
            new a.SingleRequestCache;
            let r = null;

            function d(e) {
                return (0, s.trackEvent)("Pine", "ScriptLib.requestScriptInfo"), (0, o.pineFacadeFetch)({
                    urlPath: "get_script_info/",
                    urlParams: {
                        pine_id: e
                    }
                })
            }

            function u() {
                if (null !== r && r.time + 6e5 > Date.now()) return l.logNormal("Return fundamentals from cache"), r.request;
                l.logNormal("Request fundamental scripts");
                const e = (0, o.pineFacadeFetch)({
                    urlPath: "list",
                    urlParams: {
                        filter: "fundamental"
                    }
                }).then(e => (l.logNormal("Request fundamental scripts finished"), e)).catch(e => {
                    throw l.logWarn("Request fundamental scripts finished with fail, resetting cache"), r = null, e
                });
                return r = {
                    time: Date.now(),
                    request: e
                }, e
            }
        },
        390412(e, t, i) {
            "use strict";
            i.d(t, {
                FavoriteFundamentals: () => r
            });
            var n = i(441035),
                a = i(960048),
                s = i(722938);
            const o = "fundamentals.favorites";
            let l = null;
            class r {
                isFav(e) {
                    return -1 !== this._findFavIndex(e)
                }
                toggleFavorite(e) {
                    this.isFav(e) ? this.removeFavorite(e) : this.addFavorite(e)
                }
                toggleFavoriteArray(e) {
                    const t = e.some(e => this.isFav(e));
                    e.forEach(e => {
                        if (t) {
                            const t = this._findFavIndex(e); - 1 !== t && this._favorites.splice(t, 1)
                        } else this._favorites.push(e)
                    }), this._favoritesChanged.fire(), this._saveFavs()
                }
                addFavorite(e) {
                    this._favorites.push(e), this._favoritesChanged.fire(), this._saveFavs()
                }
                removeFavorite(e) {
                    const t = this._findFavIndex(e); - 1 !== t && (this._favorites.splice(t, 1), this._favoritesChanged.fire()), this._saveFavs()
                }
                favorites() {
                    return this._favorites
                }
                favoritesChanged() {
                    return this._favoritesChanged
                }
                static getInstance() {
                    return null === l && (l = new r), l
                }
                _loadFavs() {
                    const e = n.getJSON(o, []);
                    this._loadFromState(e)
                }
                _saveFavs() {
                    n.setJSON(o, this._favorites, {
                        forceFlush: !0
                    }), a.TVXWindowEvents.emit("FundFavoritesChanged", JSON.stringify(this._favorites))
                }
                _loadFromState(e) {
                    this._favorites = e, this._favoritesChanged.fire()
                }
                _findFavIndex(e) {
                    return this._favorites.indexOf(e)
                }
                constructor() {
                    this._favorites = [], this._favoritesChanged = new s.Delegate, a.TVXWindowEvents.on("FundFavoritesChanged", e => {
                        const t = JSON.parse(e);
                        this._loadFromState(t || [])
                    }), n.onSync.subscribe(this, this._loadFavs), this._loadFavs()
                }
            }
        },
        543439(e, t, i) {
            "use strict";
            i.d(t, {
                getStudyPackageName: () => o
            });
            var n = i(531495),
                a = i(238182),
                s = i(665217);

            function o(e, t) {
                if (t ? .isChartPattern) return n.StudiesKeys.ChartPatterns;
                if (t ? .isAuto) return n.StudiesKeys.AutoStandard;
                if (! function(e) {
                        return (0, s.isPineIdString)(e)
                    }(e)) return a.StudyMetaInfo.getPackageName(e);
                const i = (0, s.extractPineId)(e);
                if (i && (0, s.isCustomPineId)(i)) return n.StudiesKeys.User;
                if (i && (0, s.isPublishedPineId)(i)) return n.StudiesKeys.Public;
                if (i && (0, s.isCandleStickId)(i)) return n.StudiesKeys.CandlestickPatterns;
                if (i && (0, s.isStandardPineId)(i)) return n.StudiesKeys.Standard;
                const [o] = e.split("@");
                if (o.includes("_")) {
                    const e = "Script$",
                        [t] = o.split("_");
                    return t.includes(e) ? t : e + t
                }
                return o
            }
        },
        368973(e, t, i) {
            "use strict";
            i.d(t, {
                PAYWALL_IO_SCRIPTS: () => n
            });
            const n = (0, i(39883).createPaywallDescriptor)("ioScripts")
        },
        217527(e, t, i) {
            "use strict";
            i.d(t, {
                PAYWALL_PRIVATE_IO_SCRIPTS: () => n
            });
            const n = (0, i(39883).createPaywallDescriptor)("privateIoScripts")
        },
        428658(e, t, i) {
            "use strict";
            i.d(t, {
                REGWALL_INDICATORS: () => n
            });
            const n = (0, i(39883).createRegwallDescriptor)("indicators")
        },
        931485(e, t, i) {
            "use strict";
            i.d(t, {
                canShowSpreadOperators: () => a
            });
            var n = i(862087);
            i(762304);

            function a() {
                let e = !1; {
                    const t = (0, n.embedWidgetCustomer)();
                    e = "cme" !== t && "bovespa" !== t
                }
                return e
            }
        },
        344611(e, t, i) {
            "use strict";
            i.d(t, {
                ToolWidgetFullscreen: () => C
            });
            var n = i(413274),
                a = i(779474),
                s = i(221896),
                o = i(914487),
                l = i.n(o),
                r = i(93738),
                d = i(192468),
                u = i(102793),
                c = i(805712),
                h = i(375349),
                v = i(834188),
                m = i(694805),
                p = i(434037),
                f = i.n(p),
                g = i(175467),
                b = i.n(g);
            const x = (0, c.hotKeySerialize)({
                    keys: [(0, h.humanReadableModifiers)(h.Modifiers.Shift, !1), "F"],
                    text: "{0} + {1}"
                }),
                w = (0, u.registryContextType)();
            class C extends a.PureComponent {
                render() {
                    const {
                        className: e,
                        id: t,
                        isActive: a
                    } = this.props, {
                        isFullscreen: s
                    } = this.state;
                    return (0, n.jsx)(d.ToolbarIconButton, {
                        id: t,
                        icon: s ? b() : f(),
                        onClick: this._handleClick,
                        className: l()(e),
                        tooltip: r.t(null, void 0, i(522911)),
                        "data-tooltip-hotkey": x,
                        isActive: a
                    })
                }
                componentWillUnmount() {
                    this._unsubscribe()
                }
                _subscribe() {
                    this.context.chartLayoutHost.isFullscreen().subscribe(this._updateState)
                }
                _unsubscribe() {
                    this.context.chartLayoutHost.isFullscreen().unsubscribe(this._updateState)
                }
                constructor(e, t) {
                    super(e, t), this._updateState = () => {
                        this.setState({
                            isFullscreen: this.context.chartLayoutHost.isFullscreen().value()
                        })
                    }, this._handleClick = () => {
                        const {
                            chartLayoutHost: e
                        } = this.context, {
                            clickArea: t
                        } = this.props;
                        e.setFullscreen(!e.isFullscreen().value()), t && (0, v.trackButtonClick)(t, m.ToolbarClickButton.FullscreenMode)
                    }, (0, u.validateRegistry)(t, {
                        chartLayoutHost: s.any.isRequired
                    }), this.state = {
                        isFullscreen: this.context.chartLayoutHost.isFullscreen().value()
                    }, this._subscribe()
                }
            }
            C.contextType = w
        },
        157481(e, t, i) {
            "use strict";
            i.d(t, {
                isTemplatesTabEnabled: () => n
            });
            const n = (0, i(762304).isFeaturesetEnabled)("show_new_menu_items_in_chart_menus")
        },
        755382(e, t, i) {
            "use strict";
            i.d(t, {
                ToolWidgetSaveLoadView: () => lt
            });
            var n = i(413274),
                a = i(93738),
                s = i(779474),
                o = i(914487),
                l = i.n(o),
                r = i(237547),
                d = i(762304),
                u = i(375349),
                c = i(76295),
                h = i(820619),
                v = i(713186),
                m = i(282880),
                p = i(959391),
                f = i(321436),
                g = i(790885),
                b = i(712480),
                x = i(631548),
                w = i(914301),
                C = i(514362),
                S = i(57909),
                y = i(866127),
                _ = i(22503),
                T = i(953641),
                M = i(197697),
                I = i(221896),
                A = i(102793),
                k = i(843493),
                H = i(448260);
            const F = (0, A.registryContextType)();
            class E extends s.PureComponent {
                componentDidMount() {
                    this.context.chartWidgetCollection ? .metaInfo.id.subscribe(this._handleActive)
                }
                componentWillUnmount() {
                    this.context.chartWidgetCollection ? .metaInfo.id.unsubscribe(this._handleActive)
                }
                render() {
                    const {
                        isActive: e
                    } = this.state, {
                        item: t,
                        className: i
                    } = this.props, a = t.url ? (0, H.generateChartUrl)({
                        chartId: t.url
                    }) : void 0;
                    return (0, n.jsx)(k.FavoriteItem, {
                        item: t,
                        isActive: e,
                        target: "_self",
                        href: a,
                        onApply: this._handleApply,
                        className: i
                    })
                }
                constructor(e, t) {
                    super(e, t), this._handleActive = e => {
                        this.setState({
                            isActive: this.props.item.id === e
                        })
                    }, this._handleApply = () => {
                        this.props.item.openAction(!1)
                    }, (0, A.validateRegistry)(t, {
                        chartWidgetCollection: I.any.isRequired
                    }), this.state = {
                        isActive: e.item.active()
                    }
                }
            }
            E.contextType = F;
            var j = i(927113);
            const N = {
                full: "full-x8WlyOvI",
                last: "last-x8WlyOvI",
                medium: "medium-x8WlyOvI"
            };

            function L(e) {
                const {
                    favorites: t,
                    displayMode: i
                } = e;
                return (0, n.jsx)(s.Fragment, {
                    children: t.map((e, t, a) => (0, n.jsx)(E, {
                        item: e,
                        className: l()({
                            [N.full]: i === j.DisplayMode.Full,
                            [N.medium]: i === j.DisplayMode.Medium,
                            [N.first]: 0 === t,
                            [N.last]: t === a.length - 1
                        })
                    }, e.id))
                })
            }
            var R = i(805712),
                V = i(867481),
                B = i(854975),
                O = i(712948),
                D = i(512350),
                P = i(970049),
                z = i(128292);
            const Z = "stateTitle-HVUOghkg",
                W = "hidden-HVUOghkg",
                U = "loader-HVUOghkg";

            function q(e) {
                const {
                    isVisible: t,
                    isLoading: i,
                    label: a,
                    className: s
                } = e;
                return (0, n.jsx)("span", {
                    className: l()(Z, !t && !i && W, s),
                    children: i ? (0, n.jsx)(z.Loader, {
                        className: U,
                        size: z.LoaderSize.Small,
                        staticPosition: !0
                    }) : a
                })
            }
            var K = i(577268),
                Q = i(738316),
                G = i(488915),
                Y = i(448797);
            const $ = {
                    popupItemRowTabletSmall: "popupItemRowTabletSmall-hU7hBpm0",
                    layoutItem: "layoutItem-hU7hBpm0",
                    layoutMeta: "layoutMeta-hU7hBpm0",
                    toolbox: "toolbox-hU7hBpm0",
                    toolboxSmall: "toolboxSmall-hU7hBpm0",
                    layoutTitle: "layoutTitle-hU7hBpm0",
                    layoutItemWrap: "layoutItemWrap-hU7hBpm0",
                    layoutItemWrapSmall: "layoutItemWrapSmall-hU7hBpm0",
                    layoutTitleSmall: "layoutTitleSmall-hU7hBpm0",
                    ellipsis: "ellipsis-hU7hBpm0"
                },
                J = (0, x.mergeThemes)(h.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    toolbox: $.toolbox
                }),
                X = (0, x.mergeThemes)(h.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    toolbox: $.toolboxSmall
                });

            function ee(e) {
                const {
                    layout: t,
                    chartId: i,
                    favorites: a,
                    isTabletSmall: s,
                    isNewView: o
                } = e, r = Number(t.id) === i, d = Boolean(a ? .[t.id]), c = `/chart/${t.url}${window.location.search}`, h = Boolean(K.showFavoriteLayouts && a), m = h ? 1 : 0;
                return o ? (0, n.jsx)(S.MenuItem, {
                    role: "row",
                    title: (0, n.jsx)("span", {
                        className: l()(!s && $.ellipsis, "apply-overflow-tooltip"),
                        role: "gridcell",
                        "aria-colspan": 2 - m,
                        children: (0, n.jsx)(w.LeadingEmojiText, {
                            text: t.name
                        })
                    }),
                    description: `${t.symbol}, ${t.interval}`,
                    "data-role": "menuitem",
                    ellipsis: !s,
                    dataQaId: "save-load-menu-item-recent",
                    onClick: e => f(r, e),
                    selected: r,
                    href: r ? void 0 : c,
                    rightSlot: h ? (0, n.jsx)(G.ContextAction, {
                        hideIfNoHover: !d,
                        role: "gridcell",
                        children: (0, n.jsx)(Q.FavoriteIconButton, {
                            isFavorite: d,
                            onClick: p
                        })
                    }, "favorite") : void 0
                }, t.id) : (0, n.jsx)(v.AccessibleMenuItem, {
                    role: "row",
                    className: l()($.layoutItemWrap, s && $.layoutItemWrapSmall, r && $.active),
                    isActive: r,
                    labelRowClassName: l()($.labelRow, s && $.popupItemRowTabletSmall),
                    link: r ? void 0 : c,
                    onClick: f,
                    onClickArg: r,
                    label: (0, n.jsxs)("div", {
                        className: $.layoutItem,
                        children: [(0, n.jsx)("div", {
                            className: l()($.layoutTitle, s && $.layoutTitleSmall),
                            children: (0, n.jsx)(w.LeadingEmojiText, {
                                text: t.name
                            })
                        }), (0, n.jsxs)("div", {
                            className: $.layoutMeta,
                            children: [t.symbol, ", ", t.interval]
                        })]
                    }),
                    toolbox: h ? (0, n.jsx)(Y.MenuFavoriteButton, {
                        isActive: r,
                        isFilled: d,
                        onClick: p
                    }) : void 0,
                    theme: s ? X : J,
                    showToolboxOnFocus: !0,
                    showToolboxOnHover: !d
                }, t.id);

                function p(e) {
                    e ? .preventDefault(), t.favoriteAction()
                }

                function f(e, i) {
                    r || (0,
                        u.modifiersFromEvent)(i) !== u.Modifiers.None || "button" in i && 1 === i.button || (i.preventDefault(), t.openAction(!1))
                }
            }
            var te = i(826408),
                ie = i(897222),
                ne = i(258551),
                ae = i(74955),
                se = i(136369),
                oe = i(156824),
                le = i(372238),
                re = i.n(le);
            const de = "sharingLabelWrap-yFydNROP",
                ue = "titleSharingLabel-yFydNROP",
                ce = "iconWrap-yFydNROP",
                he = "infoIcon-yFydNROP",
                ve = "accessibleLabel-yFydNROP",
                me = "hint-yFydNROP";

            function pe({
                isTabletSmall: e,
                isNewView: t
            }) {
                const [s, o] = (0, ne.useRovingTabindexElement)(null), r = a.t(null, void 0, i(666944));
                return t ? (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)("span", {
                        role: "rowheader",
                        className: ue,
                        children: a.t(null, {
                            context: "menu_item"
                        }, i(22489))
                    }), !e && !(0, ie.isOnMobileAppPage)("any") && (0, n.jsx)("span", {
                        role: "gridcell",
                        className: me,
                        children: (0, n.jsx)(ae.IconQuestionInformation, {
                            icon: se.IconQuestionInformationIcon.Info,
                            ariaLabel: r,
                            tooltip: r,
                            ref: s,
                            tabIndex: o
                        })
                    })]
                }) : (0, n.jsxs)("div", {
                    className: de,
                    children: [(0, n.jsx)("span", {
                        role: "rowheader",
                        className: ue,
                        children: a.t(null, {
                            context: "menu_item"
                        }, i(745676))
                    }), !e && !(0, ie.isOnMobileAppPage)("any") && (0, n.jsx)("span", {
                        role: "gridcell",
                        className: l()(ce, "apply-common-tooltip", ve),
                        title: r,
                        "aria-label": r,
                        onFocus: () => (0, oe.showOnElement)((0, te.ensureNotNull)(s.current)),
                        onBlur: () => (0, oe.hide)(),
                        tabIndex: o,
                        ref: s,
                        children: (0, n.jsx)(V.Icon, {
                            className: he,
                            icon: re()
                        })
                    })]
                })
            }
            var fe = i(834188),
                ge = i(954451),
                be = i(646817),
                xe = i(215292),
                we = i.n(xe),
                Ce = i(112665),
                Se = i.n(Ce),
                ye = i(4793),
                _e = i.n(ye),
                Te = i(694805);
            const Me = "copyLink-ZFOd6itV",
                Ie = "copyLinkMobile-ZFOd6itV",
                Ae = "accessibleLabel-ZFOd6itV",
                ke = (0, s.forwardRef)((e, t) => {
                    const {
                        role: s,
                        isSmall: o,
                        onClick: r
                    } = e, [d, c] = (0, ne.useRovingTabindexElement)(t);
                    return (0, n.jsx)("div", {
                        ref: d,
                        role: s,
                        className: l()(Me, o && Ie, Ae),
                        onClick: r,
                        tabIndex: c,
                        onKeyDown: function(e) {
                            if (e.target !== e.currentTarget) return;
                            const t = (0, u.hashFromEvent)(e);
                            13 !== t && 32 !== t || (e.preventDefault(), d.current instanceof HTMLElement && d.current.click())
                        },
                        "data-role": "menuitem",
                        children: a.t(null, void 0, i(608992))
                    })
                });
            var He = i(347973),
                Fe = i.n(He),
                Ee = i(761971),
                je = i.n(Ee),
                Ne = i(148387),
                Le = i.n(Ne);
            const Re = "menuBtnWrap-OjWQ1m5F",
                Ve = "menu-OjWQ1m5F",
                Be = "newMenuWrapper-OjWQ1m5F",
                Oe = "desktop-OjWQ1m5F",
                De = "autoSaveWrapper-OjWQ1m5F",
                Pe = "sharingWrapper-OjWQ1m5F",
                ze = "button-OjWQ1m5F",
                Ze = "buttonSmallPadding-OjWQ1m5F",
                We = "popupItemRowTabletSmall-OjWQ1m5F",
                Ue = "shortcut-OjWQ1m5F",
                qe = "toolTitle-OjWQ1m5F",
                Ke = "toolTitleMobile-OjWQ1m5F",
                Qe = "textWrap-OjWQ1m5F",
                Ge = "text-OjWQ1m5F",
                Ye = "withIcon-OjWQ1m5F",
                $e = "switcherLabel-OjWQ1m5F",
                Je = "ellipsis-OjWQ1m5F";
            var Xe = i(878895);
            const et = (0, d.isFeaturesetEnabled)("widget"),
                tt = ((0, d.isFeaturesetEnabled)("save_shortcut"), (0, x.mergeThemes)(B.DEFAULT_TOOL_WIDGET_BUTTON_THEME, {
                    button: "button-qeqsnzwC",
                    isDisabled: "isDisabled-qeqsnzwC"
                })),
                it = (0, x.mergeThemes)(h.DEFAULT_POPUP_MENU_ITEM_THEME, {
                    shortcut: Ue,
                    withIcon: Ye
                }),
                nt = a.t(null, void 0, i(618039)),
                at = a.t(null, void 0, i(939074)),
                st = [],
                ot = (0, R.hotKeySerialize)({
                    keys: [(0, u.humanReadableModifiers)(u.Modifiers.Mod, !1), "S"],
                    text: "{0} + {1}"
                });
            class lt extends s.PureComponent {
                componentDidUpdate(e, t) {
                    e.isProcessing && !this.props.isProcessing && (clearTimeout(this._timeout), this._timeout = void 0, this.setState({
                        isSaving: !1
                    })), (!e.recentItems ? .length && this.props.recentItems ? .length || e.isSharingEnabled !== this.props.isSharingEnabled) && this._menuRef.current ? .update(), !e.isProcessing && this.props.isProcessing && (this._timeout = setTimeout(() => {
                        this.setState({
                            isSaving: !0
                        })
                    }, 1e3))
                }
                componentWillUnmount() {
                    this._timeout && clearTimeout(this._timeout)
                }
                render() {
                    const {
                        id: e,
                        isReadOnly: t,
                        displayMode: s,
                        isProcessing: o,
                        title: r,
                        wasChanges: d,
                        hideMenu: u,
                        isTabletSmall: c,
                        onOpenMenu: h,
                        dataNameSaveMenu: v,
                        isSaveDialogOpened: m,
                        chartList: x,
                        favorites: C,
                        isNewView: S
                    } = this.props, y = !t && !u, _ = "string" == typeof e ? "save-load-button" : void 0;
                    let T = [];
                    K.showFavoriteLayouts && x && C && (T = x.filter(e => C[e.id]).sort((e, t) => e.name.localeCompare(t.name)));
                    const M = !(d || !r || this.state.isSaving),
                        I = (0, n.jsxs)("div", {
                            className: Qe,
                            children: [(0, n.jsx)("span", {
                                className: Ge,
                                children: (0, n.jsx)(w.LeadingEmojiText, {
                                    text: r || a.t(null, void 0, i(612655))
                                })
                            }), (0, n.jsx)(q, {
                                isLoading: this.state.isSaving,
                                isVisible: d,
                                label: a.t(null, {
                                    context: "save_button"
                                }, i(473782))
                            })]
                        });
                    return (0, n.jsx)(p.ToolWidgetRowWrap, {
                        id: e,
                        children: t ? (0, n.jsx)(f.ToolbarCollapsibleButton, {
                            "data-qa-id": _,
                            displayMode: s,
                            icon: (0, n.jsx)(V.Icon, {
                                icon: Fe()
                            }),
                            isDisabled: o,
                            onClick: this._handleCloneClick,
                            text: a.t(null, {
                                context: "copy_button"
                            }, i(625394)),
                            collapseWhen: st,
                            tooltip: nt
                        }) : (0, n.jsxs)(n.Fragment, {
                            children: [(0, n.jsx)(f.ToolbarCollapsibleButton, {
                                "data-qa-id": _,
                                className: l()(ze, y && Ze),
                                displayMode: s,
                                "aria-disabled": !!M || void 0,
                                isDisabled: o,
                                onClick: M ? void 0 : this._handleSaveClick,
                                text: I,
                                theme: tt,
                                collapseWhen: st,
                                isOpened: m,
                                tooltip: M ? a.t(null, void 0, i(3939)) : a.t(null, void 0, i(8203)),
                                "data-tooltip-hotkey": et || M ? "" : ot
                            }), y && (0, n.jsx)("div", {
                                className: Re,
                                children: (0, n.jsx)(g.ToolbarMenuButton, {
                                    "data-name": v,
                                    arrow: !0,
                                    ref: this._menuRef,
                                    isDrawer: c,
                                    drawerPosition: b.DrawerPosition.Bottom,
                                    onClick: this._trackClick,
                                    onOpen: h,
                                    tooltip: a.t(null, void 0, i(236660)),
                                    menuClassName: Ve,
                                    menuRole: "grid",
                                    enableScrollCompensation: S,
                                    children: (0, n.jsx)("div", {
                                        className: l()(!c && Oe, S && Be),
                                        children: this._renderMenuItems(Boolean(c), S)
                                    })
                                })
                            }), T.length > 0 && (0, n.jsx)(L, {
                                displayMode: s,
                                favorites: T
                            })]
                        })
                    })
                }
                _renderSeparator(e, t) {
                    return t ? (0, n.jsx)(C.DividerListItem, {
                        role: "separator"
                    }, e) : (0, n.jsx)(m.PopupMenuSeparator, {}, e)
                }
                _renderOverflowTitle(e, t) {
                    return (0, n.jsx)("span", {
                        className: l()(!t && Je, "apply-overflow-tooltip"),
                        role: "gridcell",
                        "aria-colspan": 2,
                        children: e
                    })
                }
                _renderActionItem(e, t, s) {
                    const o = t ? D.multilineLabelWithIconAndToolboxTheme : it,
                        r = e.withEllipsis ? (0, P.appendEllipsis)(e.label) : e.label;
                    if (!s) {
                        const s = e.hotkey ? 190 === e.hotkey ? a.t(null, {
                            context: "hotkey"
                        }, i(910476)) : (0, u.humanReadableHash)(e.hotkey) : void 0;
                        return (0, n.jsx)(v.AccessibleMenuItem, {
                            role: "row",
                            isDisabled: e.isDisabled,
                            icon: e.icon,
                            label: r,
                            onClick: e.onClick,
                            labelRowClassName: l()(t && We),
                            theme: o,
                            shortcut: s,
                            "data-name": e.dataQaId,
                            "aria-haspopup": e.ariaHaspopup,
                            dontClosePopup: e.dontClosePopup,
                            reference: e.ref
                        }, e.key)
                    }
                    return (0, n.jsx)(S.MenuItem, {
                        role: "row",
                        disabled: e.isDisabled,
                        ariaHaspopup: e.ariaHaspopup,
                        leftSlot: e.icon ? (0, n.jsx)(T.SvgIconListItemPart, {
                            iconSvg: e.icon
                        }) : void 0,
                        onClick: e.onClick,
                        title: this._renderOverflowTitle(r, t),
                        ariaLabel: e.label,
                        hotkey: e.hotkey,
                        "data-role": "menuitem",
                        ellipsis: !t,
                        dataQaId: e.dataQaId,
                        dontClosePopup: e.dontClosePopup,
                        listItemRef: e.ref
                    }, e.key)
                }
                _renderMenuItems(e, t) {
                    const {
                        wasChanges: o,
                        isProcessing: r,
                        chartId: d,
                        onSaveChartFromMenu: h,
                        onRenameChart: v,
                        onLoadChart: m,
                        onNewChart: p,
                        isAutoSaveEnabled: f,
                        autoSaveId: g,
                        sharingId: b,
                        onAutoSaveChanged: w,
                        isSharingEnabled: C,
                        onSharingChanged: S,
                        recentItems: T,
                        onExportData: I,
                        isAuthenticated: A,
                        favorites: k
                    } = this.props, H = e ? O.menuItemSwitcherMobileTheme : Xe.default, F = [], E = A && T && T.length > 0 ? t ? [(0, n.jsx)(_.SectionListItem, {
                        title: this._renderOverflowTitle(a.t(null, {
                            context: "menu_item"
                        }, i(623244)), e),
                        ariaLabel: a.t(null, {
                            context: "menu_item"
                        }, i(623244)),
                        groupRole: "rowgroup",
                        itemRole: "row",
                        children: T.map(i => (0, n.jsx)(ee, {
                            layout: i,
                            chartId: d,
                            favorites: k,
                            isTabletSmall: e,
                            isNewView: t
                        }, i.id))
                    }, "recently-used")] : [(0, n.jsx)(ge.ToolTitle, {
                        className: l()(qe, e && Ke),
                        text: a.t(null, {
                            context: "menu_item"
                        }, i(623244))
                    }, "recently-used"), ...T.map(i => (0, n.jsx)(ee, {
                        layout: i,
                        chartId: d,
                        favorites: k,
                        isTabletSmall: e,
                        isNewView: t
                    }, i.id))] : null;
                    F.push(this._renderActionItem({
                        key: "save",
                        isDisabled: Boolean(r || !o && d),
                        label: at,
                        onClick: h,
                        hotkey: e ? void 0 : u.Modifiers.Mod + 83,
                        dataQaId: "save-load-menu-item-save",
                        withEllipsis: !1
                    }, e, t)); {
                        const s = d,
                            o = () => void 0 !== f && void 0 !== w && s ? t ? (0, n.jsx)(y.MenuSwitcherItem, {
                                role: "row",
                                value: f,
                                onClick: () => w(!f),
                                title: this._renderOverflowTitle(a.t(null, {
                                    context: "menu_item"
                                }, i(47971)), e),
                                ariaLabel: a.t(null, {
                                    context: "menu_item"
                                }, i(47971)),
                                "data-role": "menuitem",
                                ellipsis: !e,
                                dataQaId: "save-load-menu-item-auto-save"
                            }, "auto-save") : (0, n.jsx)(M.MenuItemSwitcher, {
                                role: "row",
                                checked: f,
                                onChange: w,
                                className: l()(!e && De),
                                id: g,
                                theme: H,
                                label: a.t(null, void 0, i(556399)),
                                value: "autoSaveSwitcher"
                            }, "auto-save") : null;
                        F.push(o())
                    }
                    if (void 0 !== d) {
                        if (void 0 !== C && void 0 !== S && !(0, c.isSymphonyEmbed)()) {
                            const o = (0, n.jsx)(pe, {
                                isTabletSmall: e,
                                isNewView: t
                            });
                            if (t) F.push((0, n.jsx)(y.MenuSwitcherItem, {
                                role: "row",
                                value: C,
                                onClick: () => S(!C),
                                title: o,
                                ariaLabel: a.t(null, {
                                    context: "menu_item"
                                }, i(22489)),
                                "data-role": "menuitem",
                                ellipsis: !e,
                                dataQaId: "save-load-menu-item-sharing"
                            }, "sharing")), C && F.push(this._renderActionItem({
                                key: "copy-link",
                                icon: Le(),
                                label: a.t(null, {
                                    context: "menu_item"
                                }, i(590884)),
                                onClick: this._handleCopyLinkClick,
                                dataQaId: "save-load-menu-item-copy-link",
                                withEllipsis: !0,
                                dontClosePopup: !0,
                                ref: this._copyElRef
                            }, e, t));
                            else {
                                const t = (0, x.mergeThemes)(H, {
                                    label: $e
                                });
                                F.push((0, n.jsxs)(s.Fragment, {
                                    children: [(0, n.jsx)(M.MenuItemSwitcher, {
                                        role: "row",
                                        checked: C,
                                        onChange: S,
                                        className: l()(!e && Pe),
                                        id: b,
                                        theme: t,
                                        label: o,
                                        value: "sharingSwitcher"
                                    }), C && (0, n.jsx)(ke, {
                                        role: "row",
                                        isSmall: e,
                                        onClick: this._handleCopyLinkClick,
                                        ref: this._copyElRef
                                    })]
                                }, "sharing"))
                            }
                        }
                        F.push(this._renderActionItem({
                            key: "save-as",
                            icon: Fe(),
                            label: nt,
                            onClick: this._handleSaveAsClick,
                            dataQaId: "save-load-menu-item-clone",
                            ariaHaspopup: "dialog",
                            withEllipsis: !0
                        }, e, t), this._renderActionItem({
                            key: "rename",
                            icon: we(),
                            label: a.t(null, {
                                context: "menu_item"
                            }, i(565451)),
                            onClick: v,
                            dataQaId: "save-load-menu-item-rename",
                            ariaHaspopup: "dialog",
                            withEllipsis: !0
                        }, e, t))
                    }
                    return (0, ie.isOnMobileAppPage)("any") || F.push(this._renderActionItem({
                        key: "export-chart-data",
                        icon: Se(),
                        label: a.t(null, {
                            context: "export chart's data"
                        }, i(763934)),
                        onClick: I,
                        ariaHaspopup: "dialog",
                        dataQaId: "save-load-menu-item-download",
                        withEllipsis: !0
                    }, e, t)), F.push(this._renderSeparator("new-chart-separator", t), this._renderActionItem({
                        key: "new-chart",
                        icon: _e(),
                        label: a.t(null, {
                            context: "menu_item"
                        }, i(938497)),
                        onClick: p,
                        ariaHaspopup: "dialog",
                        dataQaId: "save-load-menu-item-create",
                        withEllipsis: !0
                    }, e, t)), E && F.push(this._renderSeparator("recent-layouts", t), ...E), F.push(this._renderSeparator("all-layouts-separator", t), this._renderActionItem({
                        key: "all-layouts",
                        label: a.t(null, {
                            context: "menu_item"
                        }, i(613516)),
                        onClick: m,
                        icon: je(),
                        hotkey: e ? void 0 : 190,
                        dataQaId: "save-load-menu-item-load",
                        ariaHaspopup: "dialog",
                        withEllipsis: !0
                    }, e, t)), F
                }
                _trackClick() {
                    (0, fe.trackButtonClick)(Te.ToolbarClickArea.TopToolbar, Te.ToolbarClickButton.ManageLayouts)
                }
                constructor(e) {
                    super(e), this._copyElRef = s.createRef(), this._menuRef = s.createRef(), this._handleCopyLinkClick = () => {
                        const e = window.location.href;
                        return (0, r.getClipboard)().writeText(e).then(() => {
                            this._copyElRef.current && ((0, be.showTooltip)(this._copyElRef.current, {
                                initialDelay: 0,
                                leaveOnMouseOut: !0
                            }), (0, be.debounceHideTooltip)())
                        })
                    }, this._handleCloneClick = () => {
                        this.props.onCloneChart ? .(), (0, fe.trackButtonClick)(Te.ToolbarClickArea.TopToolbar, Te.ToolbarClickButton.Copy, void 0, !0)
                    }, this._handleSaveClick = () => {
                        this.props.onSaveChart ? .(), this._trackClick()
                    }, this._handleSaveAsClick = () => {
                        this.props.onSaveAsChart ? .(), (0, fe.trackButtonClick)(Te.ToolbarClickArea.ManageLayout, Te.ToolbarClickButton.MakeACopy, void 0, !0)
                    }, this.state = {
                        isSaving: !1
                    }
                }
            }
        },
        577268(e, t, i) {
            "use strict";
            i.d(t, {
                showFavoriteLayouts: () => n
            });
            const n = (0, i(153855).isFeatureEnabled)("show_favorite_layouts")
        },
        375249(e, t, i) {
            "use strict";
            i.d(t, {
                AccessibleIconButton: () => o
            });
            var n = i(413274),
                a = i(779474),
                s = i(167561);
            const o = (0, a.forwardRef)(function(e, t) {
                const {
                    tooltip: i,
                    ...a
                } = e;
                return (0, n.jsx)(s.ToolWidgetIconButton, {
                    "aria-label": i,
                    ...a,
                    tag: "button",
                    ref: t,
                    "data-tooltip": i,
                    "data-tooltip-show-on-focus": "true"
                })
            })
        },
        313041(e, t, i) {
            "use strict";
            i.d(t, {
                AccessibleMenuButton: () => r
            });
            var n = i(413274),
                a = i(779474),
                s = i(668806),
                o = i(396492),
                l = i(185810);
            const r = (0, a.forwardRef)(function(e, t) {
                const {
                    tooltip: i,
                    tag: a,
                    buttonRef: r,
                    reference: d,
                    onMenuFocus: u,
                    ...c
                } = e, h = (0, s.useFunctionalRefObject)(d ? ? null);
                return (0, n.jsx)(o.ToolWidgetMenu, {
                    "aria-label": i,
                    ...c,
                    ref: t,
                    tag: a ? ? "button",
                    reference: r ? ? h,
                    "data-tooltip": i,
                    onMenuKeyDown: l.handleAccessibleMenuKeyDown,
                    onMenuFocus: u ? ? (e => (0, l.handleAccessibleMenuFocus)(e, r ? ? h))
                })
            })
        },
        187119(e, t, i) {
            "use strict";
            i.d(t, {
                CollapsibleSection: () => u
            });
            var n = i(413274),
                a = i(779474),
                s = i(914487),
                o = i.n(s),
                l = i(420955);
            const r = "summary-qShN6Wd_",
                d = "caret-qShN6Wd_";
            const u = (0, a.forwardRef)(function(e, t) {
                const {
                    open: i,
                    summary: s,
                    children: u,
                    onStateChange: c,
                    tabIndex: h,
                    className: v,
                    ...m
                } = e;
                return (0, n.jsxs)(a.Fragment, {
                    children: [(0, n.jsxs)("div", { ...m,
                        className: o()(v, r),
                        onClick: function() {
                            c && c(!i)
                        },
                        "data-open": i,
                        "aria-expanded": i,
                        ref: t,
                        tabIndex: h,
                        children: [s, (0, n.jsx)(l.ToolWidgetCaret, {
                            className: d,
                            dropped: Boolean(i)
                        })]
                    }), i && u]
                })
            })
        },
        57909(e, t, i) {
            "use strict";
            i.d(t, {
                MenuItem: () => l
            });
            var n = i(413274),
                a = (i(779474), i(284586)),
                s = i(258551),
                o = i(880912);

            function l(e) {
                const {
                    listItemButtonRef: t,
                    role: i = "menuitem",
                    onClick: l,
                    dontClosePopup: r,
                    ...d
                } = e, [u, c] = (0, s.useRovingTabindexElement)(t ? ? null);
                return (0, n.jsx)(a.ListItem, { ...d,
                    role: i,
                    listItemButtonRef: u,
                    tabIndex: c,
                    onClick: function(e) {
                        l ? .(e), r || (e.currentTarget.dispatchEvent(new CustomEvent("popup-menu-close-event", {
                            bubbles: !0,
                            detail: {
                                clickType: e.nativeEvent instanceof KeyboardEvent ? "keyboard" : "mouse"
                            }
                        })), (0, o.globalCloseMenu)())
                    }
                })
            }
        },
        647698(e, t, i) {
            "use strict";
            i.d(t, {
                MenuRemoveButton: () => v
            });
            var n = i(413274),
                a = (i(779474), i(914487)),
                s = i.n(a),
                o = i(93738),
                l = i(258551),
                r = i(153825),
                d = i(462704),
                u = i.n(d);
            const c = "button-BL32PHHs",
                h = "active-BL32PHHs";

            function v(e) {
                const {
                    onClick: t,
                    isActive: a,
                    onKeyDown: d,
                    ...v
                } = e, [m, p] = (0, l.useRovingTabindexElement)(null);
                return (0, n.jsx)("button", {
                    ref: m,
                    tabIndex: p,
                    onClick: t,
                    onKeyDown: d,
                    className: s()(c, a && h, "apply-common-tooltip"),
                    "aria-label": o.t(null, void 0, i(91126)),
                    "data-tooltip": o.t(null, void 0, i(91126)),
                    type: "button",
                    children: (0, n.jsx)(r.RemoveButton, { ...v,
                        isActive: a,
                        title: "",
                        icon: u()
                    })
                })
            }
        },
        790885(e, t, i) {
            "use strict";
            i.d(t, {
                ToolbarMenuButton: () => d
            });
            var n = i(413274),
                a = i(779474),
                s = i(668806),
                o = i(258551),
                l = i(823034),
                r = i(313041);
            const d = (0, a.forwardRef)(function(e, t) {
                const {
                    tooltip: i,
                    menuReference: a = null,
                    ...d
                } = e, [u, c] = (0, o.useRovingTabindexElement)(null), h = (0, s.useFunctionalRefObject)(a);
                return (0, n.jsx)(r.AccessibleMenuButton, {
                    "aria-label": i,
                    "aria-haspopup": "menu",
                    ...l.MouseClickAutoBlurHandler.attributes(),
                    ...d,
                    ref: t,
                    tag: "button",
                    buttonRef: u,
                    tabIndex: c,
                    menuReference: h,
                    tooltip: i
                })
            })
        },
        843493(e, t, i) {
            "use strict";
            i.d(t, {
                FavoriteItem: () => m
            });
            var n = i(413274),
                a = (i(779474), i(914487)),
                s = i.n(a),
                o = i(375349),
                l = i(258551),
                r = i(241335),
                d = i(914301);
            const u = "item-lCDMqEi_",
                c = "accessible-lCDMqEi_",
                h = "round-lCDMqEi_",
                v = "active-lCDMqEi_";

            function m(e) {
                const {
                    className: t,
                    children: i,
                    item: a,
                    onApply: m,
                    isActive: p,
                    href: f,
                    target: g,
                    dataQaId: b
                } = e, x = a.name ? .trim() ? ? " ", [w, C] = (0, l.useRovingTabindexElement)(null), S = f ? "a" : m ? "button" : "div", y = a.tooltip ? ? x, _ = (0, r.getLeadingEmojiHtml)(y);
                return (0, n.jsx)(S, {
                    ref: w,
                    type: m && !f ? "button" : void 0,
                    className: s()(t, u, c, "apply-common-tooltip", "common-tooltip-html"),
                    onClick: function(e) {
                        if (e.stopPropagation(), m && f) {
                            if ((0, o.modifiersFromEvent)(e) !== o.Modifiers.None || 1 === e.button) return;
                            e.preventDefault()
                        }
                        m ? .(a)
                    },
                    onKeyDown: "a" === S ? function(e) {
                        32 === (0, o.hashFromEvent)(e) && (e.preventDefault(), w.current ? .click())
                    } : void 0,
                    "data-tooltip": _,
                    "aria-label": y,
                    tabIndex: C,
                    href: "a" === S ? f : void 0,
                    target: "a" === S ? g : void 0,
                    "data-qa-id": b,
                    children: (0, n.jsx)("div", {
                        className: s()(h, p && v),
                        children: i || (0, n.jsx)(d.LeadingEmojiText, {
                            text: x,
                            firstSegmentOnly: !0
                        })
                    })
                })
            }
        },
        954451(e, t, i) {
            "use strict";
            i.d(t, {
                ToolTitle: () => l
            });
            var n = i(413274),
                a = (i(779474), i(914487)),
                s = i.n(a);
            const o = "title-jEp2d8ek";

            function l(e) {
                const {
                    className: t,
                    text: i,
                    id: a,
                    role: l,
                    ariaHidden: r
                } = e;
                return (0,
                    n.jsx)("div", {
                    className: s()(o, t),
                    id: a,
                    role: l,
                    "aria-hidden": r,
                    children: i
                })
            }
        },
        769092(e, t, i) {
            "use strict";
            i.d(t, {
                ToolWidgetCollapsibleButton: () => v
            });
            var n = i(413274),
                a = i(779474),
                s = i(914487),
                o = i.n(s),
                l = i(927113),
                r = i(854975);
            const d = "button-vxmgjera",
                u = "withText-vxmgjera",
                c = "withoutText-vxmgjera",
                h = [l.DisplayMode.Medium, l.DisplayMode.Small],
                v = (0, a.forwardRef)(function(e, t) {
                    const {
                        text: i,
                        className: a,
                        displayMode: s,
                        collapseWhen: l = h,
                        ...v
                    } = e, m = !l.includes(s);
                    return (0, n.jsx)(r.ToolWidgetButton, { ...v,
                        ref: t,
                        text: m ? i : void 0,
                        className: o()(a, d, m ? u : c)
                    })
                })
        },
        10119(e, t, i) {
            "use strict";
            i.d(t, {
                ToolWidgetMenuSpinner: () => r
            });
            var n = i(413274),
                a = (i(779474), i(914487)),
                s = i.n(a),
                o = i(128292);
            const l = "spinnerWrap-dfKQ1bHO";

            function r(e) {
                const {
                    className: t
                } = e;
                return (0, n.jsx)("div", {
                    className: s()(l, t),
                    children: (0, n.jsx)(o.Loader, {})
                })
            }
        },
        959391(e, t, i) {
            "use strict";
            i.d(t, {
                ToolWidgetRowWrap: () => r
            });
            var n = i(413274),
                a = i(779474),
                s = i(914487),
                o = i.n(s);
            const l = "wrap-S_Zv8xTq",
                r = a.forwardRef((e, t) => {
                    const {
                        children: i,
                        className: a,
                        ...s
                    } = e;
                    return (0, n.jsx)("div", {
                        className: o()(a, l),
                        ref: t,
                        ...s,
                        children: i
                    })
                })
        },
        222230(e, t, i) {
            "use strict";
            i.d(t, {
                DEFAULT_TOOLBAR_BUTTON_THEME: () => l,
                ToolbarButton: () => r
            });
            var n = i(413274),
                a = i(779474),
                s = i(854975),
                o = i(258551);
            const l = s.DEFAULT_TOOL_WIDGET_BUTTON_THEME,
                r = (0, a.forwardRef)(function(e, t) {
                    const {
                        tooltip: i,
                        ...a
                    } = e, [l, r] = (0, o.useRovingTabindexElement)(t);
                    return (0, n.jsx)(s.ToolWidgetButton, {
                        "aria-label": i,
                        ...a,
                        tag: "button",
                        ref: l,
                        tabIndex: r,
                        "data-tooltip": i
                    })
                })
        },
        321436(e, t, i) {
            "use strict";
            i.d(t, {
                ToolbarCollapsibleButton: () => o
            });
            var n = i(413274),
                a = (i(779474), i(258551)),
                s = i(769092);

            function o(e) {
                const {
                    tooltip: t,
                    ...i
                } = e, [o, l] = (0, a.useRovingTabindexElement)(null);
                return (0, n.jsx)(s.ToolWidgetCollapsibleButton, {
                    "aria-label": t,
                    ...i,
                    tag: "button",
                    tabIndex: l,
                    ref: o,
                    "data-tooltip": t
                })
            }
        },
        192468(e, t, i) {
            "use strict";
            i.d(t, {
                ToolbarIconButton: () => l
            });
            var n = i(413274),
                a = i(779474),
                s = i(258551),
                o = i(375249);
            const l = (0, a.forwardRef)(function(e, t) {
                const [i, a] = (0, s.useRovingTabindexElement)(t);
                return (0, n.jsx)(o.AccessibleIconButton, { ...e,
                    ref: i,
                    tabIndex: a
                })
            })
        },
        488915(e, t, i) {
            "use strict";
            i.d(t, {
                ContextAction: () => u
            });
            var n = i(413274),
                a = (i(779474), i(914487)),
                s = i.n(a),
                o = i(356735);
            const l = "action-CbvKGEBF",
                r = "showOnHover-CbvKGEBF",
                d = {
                    [o.DATA_IS_CONTEXT_ACTION]: !0
                };

            function u(e) {
                const {
                    children: t,
                    className: i,
                    hideIfNoHover: a,
                    ...o
                } = e;
                return (0, n.jsx)("span", { ...o,
                    ...d,
                    className: s()(l, a && r, i),
                    onClick: e => {
                        e.preventDefault(), e.stopPropagation()
                    },
                    children: t
                })
            }
        },
        50071(e, t, i) {
            "use strict";
            i.d(t, {
                IconButton: () => o
            });
            var n = i(413274),
                a = (i(779474), i(143440)),
                s = i(258551);

            function o(e) {
                const [t, i] = (0, s.useRovingTabindexElement)(null);
                return (0, n.jsx)(a.ClickableIconButton, { ...e,
                    ref: t,
                    tabIndex: i
                })
            }
        },
        254285(e, t, i) {
            "use strict";
            i.d(t, {
                MenuCheckboxItem: () => l
            });
            var n = i(413274),
                a = (i(779474), i(266459)),
                s = i(57909);
            const o = "wrap-yZHbeavn";

            function l(e) {
                const {
                    checked: t,
                    checkboxDisabled: i,
                    ...l
                } = e;
                return (0, n.jsx)(s.MenuItem, { ...l,
                    leftSlot: (0, n.jsx)("div", {
                        role: "gridcell",
                        className: o,
                        children: (0, n.jsx)(a.CheckboxView, {
                            checked: t,
                            disabled: i
                        })
                    }),
                    ariaChecked: t,
                    dontClosePopup: !0
                })
            }
        },
        914301(e, t, i) {
            "use strict";
            i.d(t, {
                LeadingEmojiText: () => r
            });
            var n = i(413274),
                a = i(779474),
                s = i(241335),
                o = i(395105),
                l = i(113971);

            function r(e) {
                const {
                    text: t,
                    textRender: i,
                    firstSegmentOnly: r = !1,
                    spaceAfterEmoji: d = !0
                } = e, {
                    leadingEmoji: u,
                    processedText: c
                } = (0, a.useMemo)(() => (0, s.processTextWithLeadingEmoji)({
                    text: t,
                    textRender: i,
                    firstSegmentOnly: r
                }), [t, i, r]);
                return u ? (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsxs)("span", {
                        className: l.default.emojiWrap,
                        children: [" ", (0, n.jsx)(o.EmojiItem, {
                            className: l.default.emoji,
                            emoji: u
                        })]
                    }), "" !== c && (0, n.jsxs)(n.Fragment, {
                        children: [d && (0, n.jsx)(n.Fragment, {
                            children: " "
                        }), c]
                    })]
                }) : (0, n.jsx)(n.Fragment, {
                    children: c
                })
            }
        },
        241335(e, t, i) {
            "use strict";
            i.d(t, {
                getLeadingEmojiHtml: () => u,
                processTextWithLeadingEmoji: () => d
            });
            var n = i(452938),
                a = i(455641),
                s = i(488586),
                o = i(36952),
                l = i(139429),
                r = i(113971);

            function d(e) {
                const {
                    text: t,
                    textRender: i = e => e,
                    firstSegmentOnly: o = !1
                } = e, r = (0, n.getFirstSegmentOrCodePointString)(t), d = null !== r && (0, a.isSupportedEmoji)(r) ? r : s.EMPTY_EMOJI, u = o ? r || "" : t;
                if (!(0, l.isAdvancedEmojiInTitlesEnabled)() || d === s.EMPTY_EMOJI) return {
                    leadingEmoji: "",
                    processedText: i(u)
                };
                return {
                    leadingEmoji: d,
                    processedText: i(u.replace(d, ""))
                }
            }

            function u(e) {
                const {
                    processedText: t,
                    leadingEmoji: i
                } = d({
                    text: e
                }), a = (0, n.htmlEscape)(t);
                if (!i) return a;
                return `${function(e){const t=(0,o.getTwemojiUrl)(e,"png");return`<span class=${r.default.tooltipEmojiWrap}>&nbsp<img class=${r.default.tooltipEmoji} src=${t} decoding="async" width="12" height="12" alt="" draggable="false"/></span>`}(i)}&nbsp;${a}`
            }
        },
        74955(e, t, i) {
            "use strict";
            i.d(t, {
                IconQuestionInformation: () => v,
                IconQuestionInformationButton: () => p,
                IconQuestionInformationLink: () => m
            });
            var n = i(413274),
                a = i(779474),
                s = i(914487),
                o = i.n(s),
                l = i(136369),
                r = i(769159),
                d = i(156824),
                u = i(84681);

            function c() {
                document.removeEventListener("scroll", c), document.removeEventListener("touchstart", c), document.removeEventListener("mouseout", c), (0, d.hide)()
            }
            const h = e => {
                    (0, d.showOnElement)(e.currentTarget, {
                        tooltipDelay: 0
                    }), document.addEventListener("scroll", c), document.addEventListener("touchstart", c), document.addEventListener("mouseout", c)
                },
                v = (0, a.forwardRef)((e, t) => {
                    const {
                        className: i,
                        onClick: a = h,
                        doNotShowTooltipOnTouch: s,
                        size: c,
                        ...v
                    } = e, {
                        tooltip: m,
                        className: p,
                        ...f
                    } = (0, r.useTooltip)({
                        tooltip: e.tooltip,
                        doNotShowTooltipOnTouch: !1,
                        showTooltip: d.showOnElement,
                        hideTooltip: d.hide,
                        onClick: a
                    }, t);
                    return (0, n.jsx)(l.IconQuestionInformation, {
                        className: o()(i, u.default["icon-wrapper"], m && u.default["with-tooltip"], p),
                        tooltip: m,
                        size: c,
                        ...v,
                        ...f
                    })
                }),
                m = (0, a.forwardRef)((e, t) => {
                    const {
                        className: i,
                        href: s,
                        rel: l,
                        target: r,
                        ...d
                    } = e, c = (0, a.useMemo)(() => (0, a.forwardRef)((e, t) => (0, n.jsx)("a", {
                        href: s,
                        rel: l,
                        target: r,
                        ref: t,
                        ...e
                    })), [s, l, r]);
                    return (0, n.jsx)(v, { ...d,
                        className: o()(i, u.default["with-link"]),
                        renderComponent: c,
                        ref: t,
                        doNotShowTooltipOnTouch: !0
                    })
                }),
                p = (0, a.forwardRef)((e, t) => {
                    const {
                        className: i,
                        withActiveState: s,
                        ...l
                    } = e, r = (0, a.useMemo)(() => (0, a.forwardRef)((e, t) => (0, n.jsx)("button", { ...e,
                        ref: t,
                        type: "button"
                    })), []);
                    return (0, n.jsx)(v, { ...l,
                        className: o()(i, !s && u.default["no-active-state"]),
                        renderComponent: r,
                        ref: t
                    })
                })
        },
        859478(e, t, i) {
            "use strict";
            i.d(t, {
                AfterSlot: () => c,
                BeforeSlot: () => l,
                EndSlot: () => u,
                MiddleSlot: () => d,
                StartSlot: () => r
            });
            var n = i(413274),
                a = (i(779474), i(914487)),
                s = i.n(a),
                o = i(884554);

            function l(e) {
                const {
                    className: t,
                    children: i
                } = e;
                return (0, n.jsx)("span", {
                    className: s()(o.default["before-slot"], t),
                    children: i
                })
            }

            function r(e) {
                const {
                    className: t,
                    interactive: i = !0,
                    icon: a = !1,
                    children: l
                } = e;
                return (0, n.jsx)("span", {
                    className: s()(o.default["inner-slot"], i && o.default.interactive, a && o.default.icon, t),
                    children: l
                })
            }

            function d(e) {
                const {
                    className: t,
                    children: i
                } = e;
                return (0, n.jsx)("span", {
                    className: s()(o.default["inner-slot"], o.default["inner-middle-slot"], t),
                    children: i
                })
            }

            function u(e) {
                const {
                    className: t,
                    interactive: i = !0,
                    icon: a = !1,
                    children: l,
                    dataQaId: r
                } = e;
                return (0, n.jsx)("span", {
                    className: s()(o.default["inner-slot"], i && o.default.interactive, a && o.default.icon, t),
                    "data-qa-id": r,
                    children: l
                })
            }

            function c(e) {
                const {
                    className: t,
                    children: i,
                    dataQaId: a
                } = e;
                return (0, n.jsx)("span", {
                    className: s()(o.default["after-slot"], t),
                    "data-qa-id": a,
                    children: i
                })
            }
        },
        956426(e, t, i) {
            "use strict";
            i.d(t, {
                useForceUpdate: () => a
            });
            var n = i(779474);
            const a = () => {
                const [, e] = (0, n.useReducer)(e => e + 1, 0);
                return e
            }
        },
        769159(e, t, i) {
            "use strict";
            i.d(t, {
                useTooltip: () => o
            });
            var n = i(779474),
                a = i(359988),
                s = i(668806);

            function o(e, t = null) {
                const {
                    showTooltip: i,
                    hideTooltip: o,
                    onClick: l,
                    doNotShowTooltipOnTouch: r = !1
                } = e, d = (0, s.useFunctionalRefObject)(t), u = (0, a.useSafeMobileTouch)(), c = u && r ? void 0 : e.tooltip;
                (0, n.useEffect)(() => {
                    const e = () => o && o();
                    return document.addEventListener("scroll", e, !0), () => document.removeEventListener("scroll", e, !0)
                }, [d, o]);
                return {
                    onBlur: (0, n.useCallback)(e => {
                        o && o()
                    }, [o]),
                    onFocus: (0, n.useCallback)(e => {
                        !e.target.matches(":hover") && i && e.target.matches(":focus-visible") && i(e.currentTarget, {
                            tooltipDelay: 200
                        })
                    }, [i]),
                    onClick: (0, n.useCallback)(e => {
                        u && d ? .current ? .focus(), l && l(e)
                    }, [l, d, u]),
                    tooltip: c,
                    className: void 0 !== c ? "apply-common-tooltip" : void 0,
                    ref: d
                }
            }
        },
        775428(e, t, i) {
            "use strict";
            i.d(t, {
                Input: () => p,
                InputInteractiveWrapper: () => v,
                InputSize: () => m
            });
            var n = i(413274),
                a = i(779474),
                s = i(914487),
                o = i.n(s),
                l = i(738715),
                r = i(498773),
                d = i(807002),
                u = i(295315),
                c = i(449872),
                h = i(767696);
            const v = d.TextboxCoreInteractiveWrapper;
            var m = function(e) {
                return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e
            }({});

            function p(e) {
                const {
                    startSlot: t,
                    endSlot: i,
                    adjustForStartSlot: s = !!t,
                    adjustForEndSlot: d = !!i,
                    showNativeControls: v,
                    disableStretch: m,
                    disableFocusRing: p,
                    blinkingCaret: f,
                    size: g = "medium",
                    intent: b = u.TextboxViewBoxIntent.Default,
                    borderStyle: x = u.TextboxViewBoxBorderStyle.Default,
                    readOnly: w,
                    disabled: C,
                    inputRef: S,
                    containerRef: y,
                    id: _,
                    tabIndex: T,
                    dataAttributes: M,
                    placeholder: I,
                    value: A,
                    name: k,
                    form: H,
                    type: F,
                    inputMode: E,
                    autoFocus: j,
                    autoComplete: N,
                    autoCapitalize: L,
                    autoCorrect: R,
                    maxLength: V,
                    pattern: B,
                    required: O,
                    min: D,
                    max: P,
                    step: z,
                    onChange: Z,
                    inputOnFocus: W,
                    inputOnBlur: U,
                    inputOnSelect: q,
                    inputOnKeyDown: K,
                    inputOnKeyUp: Q,
                    containerOnClick: G,
                    containerOnMouseDown: Y,
                    containerOnMouseUp: $,
                    containerOnMouseEnter: J,
                    containerOnMouseLeave: X,
                    role: ee,
                    ariaLabelledby: te,
                    ariaLabel: ie,
                    ariaDescribedby: ne,
                    ariaActivedescendant: ae,
                    ariaRequired: se,
                    ariaReadonly: oe,
                    ariaInvalid: le,
                    ariaErrormessage: re,
                    ariaDisabled: de,
                    ariaControls: ue,
                    ariaAutocomplete: ce,
                    ariaHaspopup: he,
                    ariaExpanded: ve,
                    ...me
                } = e;
                (0, c.checkNoExtraProps)(me);
                const [pe, fe] = (0, a.useState)(!1);
                return (0, n.jsx)(l.TextboxCoreBox, {
                    className: o()(h.default.inputBox, C && h.default.disabled, h.default[g], m ? h.default.naturalSize : h.default.stretch),
                    ref: y,
                    onClick: G,
                    onMouseDown: Y,
                    onMouseUp: $,
                    onMouseEnter: J,
                    onMouseLeave: X,
                    children: (0, n.jsx)(u.TextboxViewBox, {
                        focused: !p && pe,
                        intent: b,
                        readOnly: w,
                        disabled: C,
                        borderStyle: x,
                        children: (0, n.jsxs)("div", {
                            className: h.default.layout,
                            children: [(0, n.jsx)("div", {
                                className: h.default.start,
                                children: t
                            }), (0, n.jsx)("div", {
                                className: h.default.inputContainer,
                                children: (0, n.jsx)(r.TextboxCoreInput, {
                                    className: o()(h.default.input, s && h.default.startSlot, p && !f && h.default.caretFocus, d && h.default.endSlot, !v && h.default.hideNativeControls),
                                    value: A,
                                    onChange: Z,
                                    type: F,
                                    ref: S,
                                    onFocus: e => {
                                        W ? .(e), fe(!0)
                                    },
                                    onBlur: e => {
                                        U ? .(e), fe(!1)
                                    },
                                    disabled: C,
                                    placeholder: I,
                                    readOnly: w,
                                    id: _,
                                    tabIndex: T,
                                    name: k,
                                    form: H,
                                    inputMode: E,
                                    autoFocus: j,
                                    autoComplete: N,
                                    autoCapitalize: L,
                                    autoCorrect: R,
                                    maxLength: V,
                                    pattern: B,
                                    required: O,
                                    min: D,
                                    max: P,
                                    step: z,
                                    role: ee,
                                    "aria-activedescendant": ae,
                                    "aria-labelledby": te,
                                    "aria-label": ie,
                                    "aria-describedby": ne,
                                    "aria-required": se,
                                    "aria-readonly": oe,
                                    "aria-invalid": le,
                                    "aria-errormessage": re,
                                    "aria-disabled": de,
                                    "aria-controls": ue,
                                    "aria-autocomplete": ce,
                                    "aria-haspopup": he,
                                    "aria-expanded": ve,
                                    onSelect: q,
                                    onKeyDown: K,
                                    onKeyUp: Q,
                                    ...M
                                })
                            }), (0, n.jsx)("div", {
                                className: h.default.end,
                                children: i
                            })]
                        })
                    })
                })
            }
        },
        807002(e, t, i) {
            "use strict";
            i.d(t, {
                TextboxCoreInteractiveWrapper: () => o
            });
            var n = i(413274),
                a = (i(779474), i(715792));
            const s = "contents-VA2d_084";

            function o(e) {
                return (0, n.jsx)("div", {
                    className: s,
                    onMouseDown: e => {
                        e.target !== e.currentTarget && a.wrapperEvents.add(e.nativeEvent)
                    },
                    children: e.children
                })
            }
        },
        42114(e, t, i) {
            "use strict";
            i.d(t, {
                ToggleButtonLayoutDetailed: () => p
            });
            var n = i(413274),
                a = (i(779474), i(914487)),
                s = i.n(a);
            const o = "slottedContent-CLAMryUE",
                l = "slottedContentEllipsis-CLAMryUE",
                r = "text-CLAMryUE",
                d = "ellipsis-CLAMryUE",
                u = "slot-CLAMryUE";

            function c(e) {
                const {
                    startSlot: t,
                    endSlot: i,
                    children: a,
                    ellipsis: c
                } = e;
                return (0, n.jsxs)("div", {
                    className: s()(o, c && l),
                    children: [t && (0, n.jsx)("div", {
                        className: u,
                        children: t
                    }), a && (0, n.jsx)("div", {
                        className: s()(r, c && d),
                        children: a
                    }), i && (0, n.jsx)("div", {
                        className: u,
                        children: i
                    })]
                })
            }
            const h = "paddingWrap-kkthynti",
                v = "startSlot-kkthynti",
                m = "endSlot-kkthynti";

            function p(e) {
                const {
                    startSlot: t,
                    children: i,
                    ellipsis: a
                } = e;
                return (0, n.jsx)("div", {
                    className: h,
                    children: (0, n.jsx)(c, {
                        startSlot: (0, n.jsxs)("div", {
                            className: v,
                            children: [" ", t, " "]
                        }),
                        endSlot: (0, n.jsx)("div", {
                            className: m
                        }),
                        ellipsis: a,
                        children: i
                    })
                })
            }
        },
        59001(e, t, i) {
            "use strict";
            i.d(t, {
                ToggleButtonBase: () => m,
                ToggleButtonBaseSize: () => c,
                ToggleButtonBaseVariant: () => h
            });
            var n = i(413274),
                a = i(779474),
                s = i(914487),
                o = i.n(s),
                l = i(21596),
                r = i(675316),
                d = i(190276);
            const u = {
                toggleButton: "toggleButton-CJz2xSWT",
                border: "border-CJz2xSWT",
                disabled: "disabled-CJz2xSWT",
                pressed: "pressed-CJz2xSWT",
                filled: "filled-CJz2xSWT",
                xsmall: "xsmall-CJz2xSWT",
                small: "small-CJz2xSWT",
                medium: "medium-CJz2xSWT",
                content: "content-CJz2xSWT",
                stretch: "stretch-CJz2xSWT",
                shrink: "shrink-CJz2xSWT"
            };
            var c = function(e) {
                    return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e
                }({}),
                h = function(e) {
                    return e.Outline = "outline", e.Filled = "filled", e
                }({});
            const v = [r.Trigger.Hover, r.Trigger.Focus];

            function m(e) {
                const {
                    pressed: t,
                    children: i,
                    size: s = "medium",
                    variant: c = "outline",
                    onClick: h,
                    tooltip: m,
                    enableOverflowTooltip: p,
                    stretch: f,
                    shrink: g,
                    dataQaId: b,
                    disabled: x
                } = e, w = (0, a.useRef)(null), C = (0, l.useHasOverflow)(w, {
                    scope: "deep"
                }), [S, y] = (0, a.useState)(!1), _ = p ? () => y(C()) : void 0;
                return (0, n.jsx)(r.Tooltip, {
                    content: p && S ? (0, d.getTextForTooltip)(i) : void 0,
                    trigger: v,
                    children: (0, n.jsxs)("button", {
                        type: "button",
                        "aria-pressed": t ? "true" : "false",
                        "aria-disabled": x || void 0,
                        className: o()(m && "apply-common-tooltip", u.toggleButton, t && u.pressed, u[s], u[c], f && u.stretch, g && u.shrink, x && u.disabled),
                        title: m,
                        onClick: x ? void 0 : h,
                        onPointerEnter: _,
                        onFocus: _,
                        "data-tooltip-show-on-focus": "true",
                        "data-qa-id": b,
                        children: [(0, n.jsx)("div", {
                            ref: w,
                            className: u.content,
                            children: i
                        }), (0, n.jsx)("div", {
                            className: u.border
                        })]
                    })
                })
            }
        },
        994178(e, t, i) {
            "use strict";
            var n = i(967121);

            function a() {}

            function s() {}
            s.resetWarningCache = a, e.exports = function() {
                function e(e, t, i, a, s, o) {
                    if (o !== n) {
                        var l = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                        throw l.name = "Invariant Violation", l
                    }
                }

                function t() {
                    return e
                }
                e.isRequired = e;
                var i = {
                    array: e,
                    bool: e,
                    func: e,
                    number: e,
                    object: e,
                    string: e,
                    symbol: e,
                    any: e,
                    arrayOf: t,
                    element: e,
                    elementType: e,
                    instanceOf: t,
                    node: e,
                    objectOf: t,
                    oneOf: t,
                    oneOfType: t,
                    shape: t,
                    exact: t,
                    checkPropTypes: s,
                    resetWarningCache: a
                };
                return i.PropTypes = i, i
            }
        },
        221896(e, t, i) {
            e.exports = i(994178)()
        },
        967121(e) {
            "use strict";
            e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
        },
        214041(e, t, i) {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = i(591951)
        },
        234944(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="m25.35 5.35-9.5 9.5-.35.36-.35-.36-4.65-4.64-8.15 8.14-.7-.7 8.5-8.5.35-.36.35.36 4.65 4.64 9.15-9.14.7.7ZM2 21h1v1H2v-1Zm2-1H3v1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1V9h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v1H9v1H8v1H7v1H6v1H5v1H4v1Zm1 0v1H4v-1h1Zm1 0H5v-1h1v1Zm1 0v1H6v-1h1Zm0-1H6v-1h1v1Zm1 0H7v1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v1h1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v1H9v1H8v1H7v1h1v1Zm1 0v1H8v-1h1Zm0-1H8v-1h1v1Zm1 0H9v1h1v1h1v-1h1v1h1v-1h1v1h1v-1h-1v-1h-1v-1h-1v-1h-1v-1h-1v1H9v1h1v1Zm1 0v1h-1v-1h1Zm0-1v-1h-1v1h1Zm0 0v1h1v1h1v-1h-1v-1h-1Zm6 2v-1h1v1h-1Zm2 0v1h-1v-1h1Zm0-1h-1v-1h1v1Zm1 0h-1v1h1v1h1v-1h1v1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v1h-1v1h-1v1h-1v1h1v1Zm1 0h-1v1h1v-1Zm0-1h1v1h-1v-1Zm0-1h1v-1h-1v1Zm0 0v1h-1v-1h1Zm-4 3v1h-1v-1h1Z"/></svg>'
        },
        992541(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M19 6h-1v7h-3v1h3v8h1v-3h3v-1h-3V6ZM11 7h-1v13H7v1h3v2h1V10h3V9h-3V7Z"/></svg>'
        },
        165986(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="m10.49 7.55-.42.7-2.1 3.5.86.5 1.68-2.8 1.8 2.82.84-.54-2.23-3.5-.43-.68Zm12.32 4.72-.84-.54 2.61-4 .84.54-2.61 4Zm-5.3 6.3 1.2-1.84.84.54-1.63 2.5-.43.65-.41-.65-1.6-2.5.85-.54 1.17 1.85ZM4.96 16.75l.86.52-2.4 4-.86-.52 2.4-4ZM3 14v1h1v-1H3Zm2 0h1v1H5v-1Zm2 0v1h1v-1H7Zm2 0h1v1H9v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Zm2 0v1h1v-1h-1Zm2 0h1v1h-1v-1Z"/></svg>'
        },
        766397(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><g fill="none" stroke="currentColor"><path d="M10.5 9v12M7 18.5h3.5M14 9.5h-3.5M19.5 3v12M16 6.5h3.5M23 14.5h-3.5M18.5 19.5h2a1 1 0 1 0 0-2h-2V22v-2.5zM21.5 22L20 19.5"/></g></svg>'
        },
        559584(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M12 7v14h5V7h-5Zm4 1h-3v12h3V8ZM19 15v6h5v-6h-5Zm4 1h-3v4h3v-4ZM5 12h5v9H5v-9Zm1 1h3v7H6v-7Z"/></svg>'
        },
        413542(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M9 8v12h3V8H9zm-1-.502C8 7.223 8.215 7 8.498 7h4.004c.275 0 .498.22.498.498v13.004a.493.493 0 0 1-.498.498H8.498A.496.496 0 0 1 8 20.502V7.498z"/><path d="M10 4h1v3.5h-1z"/><path d="M17 6v6h3V6h-3zm-1-.5c0-.276.215-.5.498-.5h4.004c.275 0 .498.23.498.5v7c0 .276-.215.5-.498.5h-4.004a.503.503 0 0 1-.498-.5v-7z"/><path d="M18 2h1v3.5h-1z"/></svg>'
        },
        360137(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M7.5 7H7v14h5V7H7.5zM8 20V8h3v12H8zm7.5-11H15v10h5V9h-4.5zm.5 9v-8h3v8h-3z"/></svg>'
        },
        381940(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M17 11v6h3v-6h-3zm-.5-1h4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5z"/><path d="M18 7h1v3.5h-1zm0 10.5h1V21h-1z"/><path d="M9 8v11h3V8H9zm-.5-1h4a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-12a.5.5 0 0 1 .5-.5z"/><path d="M10 4h1v5h-1zm0 14h1v5h-1zM8.5 9H10v1H8.5zM11 9h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11zm-1 1h1v1h-1zm-1.5 1H10v1H8.5zm2.5 0h1.5v1H11z"/></svg>'
        },
        135703(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M11 5h3v12h5V8h3v13h1V7h-5v9h-3V4h-5v18H7v-5H6v6h5z"/></svg>'
        },
        815488(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path fill-rule="evenodd" d="m18.43 15.91 6.96-8.6-.78-.62-6.96 8.6a2.49 2.49 0 0 0-2.63.2l-2.21-2.02A2.5 2.5 0 0 0 10.5 10a2.5 2.5 0 1 0 1.73 4.3l2.12 1.92a2.5 2.5 0 1 0 4.08-.31ZM10.5 14a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm7.5 3.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"/><path d="M8.37 13.8c.17.3.4.54.68.74l-5.67 6.78-.76-.64 5.75-6.88Z"/></svg>'
        },
        419985(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="m25.39 7.31-8.83 10.92-6.02-5.47-7.16 8.56-.76-.64 7.82-9.36 6 5.45L24.61 6.7l.78.62Z"/></svg>'
        },
        643842(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18 24h3V12h-3v12zm-1-13h5v14h-5V11zm-4-8v7h3V3h-3zm-1-1h5v9h-5V2zM8 19h3v-7H8v7zm-1-8h5v9H7v-9z"/></svg>'
        },
        212611(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M14.5 16a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0-1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm0 7a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm0-1a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm3.293-15.5l4.707 4.707.707-.707L18.5 4.793z"/><path d="M18.5 10.207L23.207 5.5l-.707-.707L17.793 9.5zm-.707 1.293l4.707 4.707.707-.707-4.707-4.707z"/><path d="M18.5 16.207l4.707-4.707-.707-.707-4.707 4.707zM5.793 17.5l4.707 4.707.707-.707L6.5 16.793z"/><path d="M6.5 22.207l4.707-4.707-.707-.707L5.793 21.5zM5.793 5.5l4.707 4.707.707-.707L6.5 4.793z"/><path d="M6.5 10.207L11.207 5.5l-.707-.707L5.793 9.5zM5.793 11.5l4.707 4.707.707-.707L6.5 10.793z"/><path d="M6.5 16.207l4.707-4.707-.707-.707L5.793 15.5z"/></svg>'
        },
        350184(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18 5v5h3V5h-3zm-1-1h5v7h-5V4zm-4 13h3v-5h-3v5zm-1-6h5v7h-5v-7zM8 24h3v-5H8v5zm-1-6h5v7H7v-7z"/></svg>'
        },
        330547(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M19 5h5v1h-4v13h-6v-7h-4v12H5v-1h4V11h6v7h4V5Z"/></svg>'
        },
        204616(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M6 5h6v4h4v4h7v5h-5v4H6V5Zm1 1h4v3H7V6Zm0 4v3h8v-3H7Zm15 4v3H7v-3h15Zm-5 7v-3H7v3h10Z"/></svg>'
        },
        539562(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M11 9h8v4h4v5h-4v4H6V5h5v4Zm-1-3H7v3h3V6Zm8 12v3h-3v-3h3Zm1-4v3h3v-3h-3Zm-1-1v-3h-3v3h3Zm-3 1h3v3h-3v-3Zm-1 0v3h-3v-3h3Zm0 4v3h-3v-3h3Zm0-5h-3v-3h3v3Zm-4 8v-3H7v3h3Zm0-4H7v-3h3v3Zm0-7v3H7v-3h3Z"/></svg>'
        },
        455188(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M18 4h1v3h3.5c.28 0 .5.22.5.5v13a.5.5 0 0 1-.5.5H19v3h-1v-3h-3.5a.5.5 0 0 1-.5-.5v-13c0-.28.22-.5.5-.5H18V4Zm-3 16h7V8h-7v12ZM10 7H9v3H7.5a.5.5 0 0 0-.5.5v8c0 .28.22.5.5.5H9v3h1v-3h1.5a.5.5 0 0 0 .5-.5v-8a.5.5 0 0 0-.5-.5H10V7Zm-1 4H8v7h3v-7H9Z"/></svg>'
        },
        391079(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M9 4H8v3H6.5a.5.5 0 0 0-.5.5v12a.5.5 0 0 0 .5.5H8v3h1v-3h1.5a.5.5 0 0 0 .5-.5v-12a.5.5 0 0 0-.5-.5H9V4ZM7 8v11h3V8H7Zm7-1h9v1h-9V7Zm9 4h-9v1h9v-1Zm-9 4h9v1h-9v-1Zm9 4h-9v1h9v-1Z"/></svg>'
        },
        825914(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H9V9H1Zm9 7h6.5c.83 0 1.5-.67 1.5-1.5V9h-8v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        219787(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        52196(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H4V9H1Zm4 7h4V9H5v7Zm5 0h4V9h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V9h-3v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        602081(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H4v7H2V3.5ZM2 10v5.5c0 .83.67 1.5 1.5 1.5H4v-7H2Zm3 7h3v-7H5v7Zm4 0h3v-7H9v7Zm4 0h3v-7h-3v7Zm4 0h.5c.83 0 1.5-.67 1.5-1.5V10h-2v7Zm2-8V3.5c0-.83-.67-1.5-1.5-1.5H17v7h2Zm-3-7h-3v7h3V2Zm-4 0H9v7h3V2ZM8 2H5v7h3V2ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        99134(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H7v3H2v1h5v3H2v1h5v3H2v1h5v3H3.5A1.5 1.5 0 0 1 2 15.5v-12ZM8 14v3h5v-3H8Zm6 0v3h3.5c.83 0 1.5-.67 1.5-1.5V14h-5Zm5-1h-5v-3h5v3Zm-6 0H8v-3h5v3ZM8 9h5V6H8v3Zm6 0h5V6h-5v3Zm-1-4H8V2h5v3Zm1 13H3.5A2.5 2.5 0 0 1 1 15.5v-12A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5H14Zm0-13V2h3.5c.83 0 1.5.67 1.5 1.5V5h-5Z"/></svg>'
        },
        82684(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H4v7H2V3.5ZM2 10v5.5c0 .83.67 1.5 1.5 1.5H4v-7H2Zm3 7h2v-7H5v7Zm3 0h2v-7H8v7Zm3 0h2v-7h-2v7Zm3 0h2v-7h-2v7Zm3 0h.5c.83 0 1.5-.67 1.5-1.5V10h-2v7Zm2-8V3.5c0-.83-.67-1.5-1.5-1.5H17v7h2Zm-3-7h-2v7h2V2Zm-3 0h-2v7h2V2Zm-3 0H8v7h2V2ZM7 2H5v7h2V2ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        953114(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M3.5 2C2.67 2 2 2.67 2 3.5v12c0 .83.67 1.5 1.5 1.5H5v-3H2v-1h3v-3H2V9h3V6H2V5h3V2H3.5ZM6 14v3h4v-3H6Zm4-1H6v-3h4v3Zm1 1v3h4v-3h-4Zm4-1h-4v-3h4v3Zm1 1v3h1.5c.83 0 1.5-.67 1.5-1.5V14h-3Zm3-1h-3v-3h3v3Zm-8-4h4V6h-4v3Zm5-3v3h3V6h-3ZM6 9h4V6H6v3Zm0-4h4V2H6v3Zm10 13H3.5A2.5 2.5 0 0 1 1 15.5v-12A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5H16Zm0-13V2h1.5c.83 0 1.5.67 1.5 1.5V5h-3Zm-1-3h-4v3h4V2Z"/></svg>'
        },
        510114(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V9H1Zm17-1V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        931646(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M2.5 1C1.67 1 1 1.67 1 2.5v12c0 .83.67 1.5 1.5 1.5H5V1zM10 16H6V1h4v15m1 0h5.5c.83 0 1.5-.67 1.5-1.5V9h-7zm7-8V2.5c0-.83-.67-1.5-1.5-1.5H11v7zM0 2.5A2.5 2.5 0 0 1 2.5 0h14A2.5 2.5 0 0 1 19 2.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 0 14.5z"/></svg>'
        },
        49304(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M16.5 1H14v15h2.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5M9 1h4v15H9V1M8 1H2.5C1.67 1 1 1.67 1 2.5V8h7zM1 9v5.5c0 .83.67 1.5 1.5 1.5H8V9zm1.5-9A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        190513(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v3h17V9H1Zm17-1V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8Zm0 5H1v1.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V13ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        235803(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M10 1H6v15h4V1m1 0v4h7V2.5c0-.83-.67-1.5-1.5-1.5zm7 5h-7v5h7zm0 6h-7v4h5.5c.83 0 1.5-.67 1.5-1.5zM2.5 1H5v15H2.5A1.5 1.5 0 0 1 1 14.5v-12C1 1.67 1.67 1 2.5 1m0-1A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        229549(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M16.5 1H14v15h2.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5M9 1h4v15H9V1M8 1H2.5C1.67 1 1 1.67 1 2.5V5h7zM1 6v5h7V6zm0 6v2.5c0 .83.67 1.5 1.5 1.5H8v-4zM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        233600(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7Zm5-8V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        62975(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 3.5A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 1 15.5v-12ZM11 2h6.5c.83 0 1.5.67 1.5 1.5V9h-8V2Zm-1 0H3.5C2.67 2 2 2.67 2 3.5V9h8V2Zm-8 8v5.5c0 .83.67 1.5 1.5 1.5H5v-7H2Zm4 7h4v-7H6v7Zm5 0h4v-7h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V10h-3v7Z"/></svg>'
        },
        829388(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H10v15ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        90570(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V9H1Zm1.5-9A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        313087(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19" transform="matrix(1,0,0,-1,0,0)" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        134060(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H7v7H2V3.5ZM2 10v5.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V10h-8v7h-1v-7H2Zm17-1V3.5c0-.83-.67-1.5-1.5-1.5H14v7h5Zm-6-7H8v7h5V2ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        914383(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H6v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM7 16h5V1H7v15Zm6-15v15h3.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H13ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        850341(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H9V9H1Zm9 7h6.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H10v15ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        599172(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V9h-8v7Zm8-8V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        657353(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V5H1V2.5ZM1 6v5h17V6H1Zm17 6H1v2.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V12ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        62048(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19" transform="matrix(-1,0,0,-1,0,0)" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V8H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H4V9H1Zm4 7h4V9H5v7Zm5 0h4V9h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V9h-3v7ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        932947(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M15 1h1.5c.83 0 1.5.67 1.5 1.5v5h-3zm-1 0h-4v6.5h4zM9 1H5v6.5h4zM4 1H2.5C1.67 1 1 1.67 1 2.5v5h3zM1 8.5v6c0 .83.67 1.5 1.5 1.5H9V8.5H1m9 7.5h6.5c.83 0 1.5-.67 1.5-1.5v-6h-8zM0 2.5A2.5 2.5 0 0 1 2.5 0h14A2.5 2.5 0 0 1 19 2.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 0 14.5z"/></svg>'
        },
        970306(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M14 1h-4v7h4zm1 8h-2v7h3.5c.83 0 1.5-.67 1.5-1.5V9zm-3 7V9H7v7zM5 9h1v7H2.5A1.5 1.5 0 0 1 1 14.5V9h4m13-1V2.5c0-.83-.67-1.5-1.5-1.5H15v7zM1 8h3V1H2.5C1.67 1 1 1.67 1 2.5zm4 0h4V1H5zM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        21602(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H9V9H1Zm9 7h6.5c.83 0 1.5-.67 1.5-1.5V9h-8v7Zm8-8V2.5c0-.83-.67-1.5-1.5-1.5H10v7h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        295686(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H4v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM5 16h4V1H5v15Zm5-15v15h4V1h-4Zm5 0v15h1.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H15ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        851034(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H11v4H2V3.5ZM2 7v5h9V7H2Zm0 6v2.5c0 .83.67 1.5 1.5 1.5H11v-4H2Zm10 4h5.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H12v15ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        692605(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V12h-8v4Zm8-5V6h-8v5h8Zm0-6V2.5c0-.83-.67-1.5-1.5-1.5H10v4h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        972592(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1h14c.83 0 1.5.67 1.5 1.5V4H1V2.5ZM1 5v3h17V5H1Zm17 4H1v3h17V9Zm0 4H1v1.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V13ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        875640(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17"><path fill="currentColor" fill-rule="evenodd" d="M7 1H4v7h3zm1 0v7h3V1zm4 0v7h3V1zm0 8h-2v7h4V9zm3 0h3v5.5c0 .83-.67 1.5-1.5 1.5H15zm1-8v7h2V2.5c0-.83-.67-1.5-1.5-1.5zM8 9H5v7h4V9zM2.5 1H3v7H1V2.5C1 1.67 1.67 1 2.5 1M1 9h3v7H2.5A1.5 1.5 0 0 1 1 14.5zm1.5-9A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/></svg>'
        },
        611297(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M19 3.5c0-.83-.67-1.5-1.5-1.5H17v15h.5c.83 0 1.5-.67 1.5-1.5v-12Zm-17 12c0 .83.67 1.5 1.5 1.5H4V2h-.5C2.67 2 2 2.67 2 3.5v12ZM1.01 3.24A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 1 15.5v-12l.01-.26ZM5 17h3V2H5v15Zm11 0h-3V2h3v15ZM12 2v15H9V2h3Z"/></svg>'
        },
        511117(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19" transform="matrix(-1,0,0,-1,0,0)" version="1.1" xmlns:xlink="http://www.w3.org/1999/xlink"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V13h-8v3Zm8-4V9h-8v3h8Zm0-4V5h-8v3h8Zm0-4V2.5c0-.83-.67-1.5-1.5-1.5H10v3h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        967866(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v15H2.5A1.5 1.5 0 0 1 1 14.5v-12ZM10 16h6.5c.83 0 1.5-.67 1.5-1.5V13h-8v3Zm8-4V9h-8v3h8Zm0-4V5h-8v3h8Zm0-4V2.5c0-.83-.67-1.5-1.5-1.5H10v3h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        748599(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 3.5A2.5 2.5 0 0 1 3.5 1h14A2.5 2.5 0 0 1 20 3.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 1 15.5v-12ZM3.5 2h14c.83 0 1.5.67 1.5 1.5V4H2v-.5C2 2.67 2.67 2 3.5 2ZM2 5v2h17V5H2Zm17 3H2v3h17V8Zm0 4H2v2h17v-2Zm0 3H2v.5c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5V15Z"/></svg>'
        },
        261440(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H6v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H6V9H1Zm6 7h5V9H7v7Zm6 0h3.5c.83 0 1.5-.67 1.5-1.5V9h-5v7Zm5-8V2.5c0-.83-.67-1.5-1.5-1.5H13v7h5Zm-6-7H7v7h5V1ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        426643(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v4H1V2.5ZM1 6v5h8V6H1Zm0 6v2.5c0 .83.67 1.5 1.5 1.5H9v-4H1Zm9 4h6.5c.83 0 1.5-.67 1.5-1.5V12h-8v4Zm8-5V6h-8v5h8Zm0-6V2.5c0-.83-.67-1.5-1.5-1.5H10v4h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        11416(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M2 3.5C2 2.67 2.67 2 3.5 2H4v15h-.5A1.5 1.5 0 0 1 2 15.5v-12ZM5 17h2V2H5v15ZM8 2v15h2V2H8Zm3 0v15h2V2h-2Zm3 0v15h2V2h-2Zm3 0v15h.5c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5H17ZM3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14Z"/></svg>'
        },
        403846(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H4v7H1V2.5ZM1 9v5.5c0 .83.67 1.5 1.5 1.5H4V9H1Zm4 7h4V9H5v7Zm5 0h4V9h-4v7Zm5 0h1.5c.83 0 1.5-.67 1.5-1.5V9h-3v7Zm3-8V2.5c0-.83-.67-1.5-1.5-1.5H15v7h3Zm-4-7h-4v7h4V1ZM9 1H5v7h4V1ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        143305(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M1 2.5C1 1.67 1.67 1 2.5 1H9v3H1V2.5ZM1 5v3h8V5H1Zm0 4v3h8V9H1Zm0 4v1.5c0 .83.67 1.5 1.5 1.5H9v-3H1Zm9 3h6.5c.83 0 1.5-.67 1.5-1.5V13h-8v3Zm8-4V9h-8v3h8Zm0-4V5h-8v3h8Zm0-4V2.5c0-.83-.67-1.5-1.5-1.5H10v3h8ZM2.5 0A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0h-14Z"/></svg>'
        },
        571942(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19"><path fill="currentColor" fill-rule="evenodd" d="M3.5 1A2.5 2.5 0 0 0 1 3.5v12A2.5 2.5 0 0 0 3.5 18h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 17.5 1h-14ZM7 2H3.5C2.67 2 2 2.67 2 3.5V6h5V2Zm1 0v4h5V2H8Zm0 5h5v5H8V7Zm-1 5V7H2v5h5Zm-5 1h5v4H3.5A1.5 1.5 0 0 1 2 15.5V13Zm6 0h5v4H8v-4Zm6 0v4h3.5c.83 0 1.5-.67 1.5-1.5V13h-5Zm5-1V7h-5v5h5ZM14 2v4h5V3.5c0-.83-.67-1.5-1.5-1.5H14Z"/></svg>'
        },
        791458(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19" fill="none"><rect width="18" height="16" stroke="currentColor" rx="2" x="1.5" y="1.5"/><path fill="currentColor" d="M19 10H2V9h17v1Z"/><path fill="currentColor" d="M4 17V2h1v15H4Z"/><path fill="currentColor" d="M7 17V2h1v15H7Z" opacity=".85"/><path fill="currentColor" d="M10 17V2h1v15h-1Z" opacity=".65"/><path fill="currentColor" d="M13 17V2h1v15h-1Z" opacity=".25"/><path fill="currentColor" d="M16 18V2h1v16h-1Z" opacity=".05"/></svg>'
        },
        685749(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19" fill="none"><rect width="18" height="16" stroke="currentColor" rx="2" x="1.5" y="1.5"/><path fill="currentColor" d="M4 17V2h1v15H4Z"/><path fill="currentColor" d="M7 17V2h1v15H7Z" opacity=".85"/><path fill="currentColor" d="M10 17V2h1v15h-1Z" opacity=".65"/><path fill="currentColor" d="M13 17V2h1v15h-1Z" opacity=".25"/><path fill="currentColor" d="M16 17V2h1v15h-1Z" opacity=".05"/></svg>'
        },
        941819(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 19" width="21" height="19" fill="none"><rect width="18" height="16" stroke="currentColor" rx="2" x="1.5" y="1.5"/><path fill="currentColor" d="M1.5 4h18v1h-18V4Z"/><path fill="currentColor" d="M2 7h18v1H2V7Z" opacity=".65"/><path fill="currentColor" d="M1.5 10h18v1h-18v-1Z" opacity=".25"/><path fill="currentColor" d="M1.5 13h18v1h-18v-1Z" opacity=".05"/></svg>'
        },
        566273(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 19 17" width="19" height="17" fill="currentColor"><path fill-rule="evenodd" d="M16.5 1h-14C1.67 1 1 1.67 1 2.5v12c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5m-14-1A2.5 2.5 0 0 0 0 2.5v12A2.5 2.5 0 0 0 2.5 17h14a2.5 2.5 0 0 0 2.5-2.5v-12A2.5 2.5 0 0 0 16.5 0z"/><path d="M9 3h9v1H9z"/><path d="M9 17V1h1v16z"/><path d="M9 6h9v1H9z" opacity=".65"/><path d="M9 9h9v1H9z" opacity=".25"/><path d="M9 12h9v1H9z" opacity=".05"/></svg>'
        },
        146573(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 21 19" width="21" height="19"><path fill="currentColor" d="M2.5 1C1.67 1 1 1.67 1 2.5v12c0 .83.67 1.5 1.5 1.5h14c.83 0 1.5-.67 1.5-1.5v-12c0-.83-.67-1.5-1.5-1.5h-14ZM0 2.5A2.5 2.5 0 0 1 2.5 0h14A2.5 2.5 0 0 1 19 2.5v12a2.5 2.5 0 0 1-2.5 2.5h-14A2.5 2.5 0 0 1 0 14.5v-12Z"/></svg>'
        },
        667092(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 15H4V3h10zm-9-1h8V4H5zm4.5-8a2 2 0 0 1 2 2h-1a1 1 0 0 0-1-1H8.25a.75.75 0 0 0 0 1.5h1.5a1.75 1.75 0 1 1 0 3.5H9.5v1h-1v-1a2 2 0 0 1-2-2h1a1 1 0 0 0 1 1h1.25a.75.75 0 0 0 0-1.5h-1.5a1.75 1.75 0 1 1 0-3.5h.25V5h1z"/></svg>'
        },
        608200(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 15H4V3h10zm-9-1h8V4H5zm7-3.29-2.33 2.3L8 11.6l.65-.77.96.81L11.3 10zM9 9H6V8h3zm3-2H6V6h6z"/></svg>'
        },
        981557(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 6.5V15H4V3h6.5zM5 14h8V6.91L10.09 4H5zm4-3H6v-1h3zm3-2H6V8h6z"/></svg>'
        },
        759224(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m11.05 6.17 1.07 1A6 6 0 0 1 14 11.55V14a2 2 0 0 1-1.8 1.99L12 16H6l-.2-.01A2 2 0 0 1 4 14v-2.46A6 6 0 0 1 5.66 7.4l.22-.22 1.07-1.01L6 3h6zM6.57 7.9A5 5 0 0 0 5 11.54V14a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.46a5 5 0 0 0-1.57-3.63L10.48 7H7.52zM7.94 6h2.12l.6-2H7.34z"/></svg>'
        },
        989558(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 14H4V9h3V7h3V4h4zm-9-1h2v-3H5zm3 0h2V8H8zm3 0h2V5h-2z"/></svg>'
        },
        244887(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M6.5 4c.89 0 1.72.18 2.35.5.6.29 1.15.8 1.15 1.5v2.58l.16-.09C10.78 8.18 11.6 8 12.5 8s1.72.18 2.35.5c.6.29 1.15.8 1.15 1.5v2.1c0 .7-.59 1.17-1.17 1.44-.62.3-1.45.46-2.33.46s-1.71-.17-2.33-.46C9.59 13.27 9 12.8 9 12.1v-.64l-.17.08c-.62.3-1.45.46-2.33.46s-1.71-.17-2.33-.46C3.58 11.27 3 10.8 3 10.1V6c0-.7.56-1.21 1.16-1.5C4.78 4.17 5.6 4 6.5 4m3.5 8.1c0 .08.09.3.59.53.46.22 1.14.37 1.91.37s1.45-.15 1.91-.37c.5-.23.59-.45.59-.53v-.68l-.15.09c-.63.31-1.46.49-2.35.49s-1.72-.18-2.34-.5l-.16-.08zM12.5 9c-.77 0-1.44.16-1.9.39-.49.24-.6.49-.6.61s.11.37.6.61c.46.23 1.13.39 1.9.39s1.44-.16 1.9-.39c.48-.24.6-.48.6-.6V10c0-.12-.11-.37-.6-.61A4.4 4.4 0 0 0 12.5 9m-3.67.54c-.62.3-1.45.46-2.33.46A6 6 0 0 1 4 9.46v.64c0 .08.09.3.59.53.46.22 1.14.37 1.91.37s1.45-.15 1.91-.37c.5-.23.59-.45.59-.53v-.64zM4 8.1c0 .08.09.3.59.53.46.22 1.14.37 1.91.37s1.45-.15 1.91-.37c.5-.23.59-.45.59-.53v-.68l-.15.09C8.22 7.82 7.39 8 6.5 8s-1.72-.18-2.34-.5L4 7.43zM6.5 5c-.77 0-1.44.16-1.9.39-.49.24-.6.49-.6.61s.11.37.6.61c.46.23 1.13.39 1.9.39s1.44-.16 1.9-.39c.48-.24.6-.48.6-.6V6c0-.12-.11-.37-.6-.61A4.4 4.4 0 0 0 6.5 5"/></svg>'
        },
        93519(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 9h2v4a2 2 0 0 1-2 2H5l-.2-.01A2 2 0 0 1 3 13.2L3 13V3h11zM4 13a1 1 0 0 0 1 1h8V4H4zm10 1a1 1 0 0 0 1-1v-3h-1zm-2-2H5v-1h7zM8 9H5V6h3zm4 0H9V8h3zM6 8h1V7H6zm6-1H9V6h3z"/></svg>'
        },
        878868(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5 8h5.43l2.7-4.98.89.48-5.03 9.24a.5.5 0 0 1-.44.26H5v3H4V2h1zm0 4h3.25l1.63-3H5zm11-3h-3.87l.57-1H16z"/></svg>'
        },
        302529(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m13.04 6.44.2.4c.46.94.58 2 .36 3 .65-.1 1.25 0 1.9.21l.5.16-.18.48a4.4 4.4 0 0 1-2.3 2.45q.32.45.52.86l.24.43-.44.24q-.63.34-1.3.33c-.8.01-1.6-.3-2.2-.83L10 15l-.93-.37.31-.76a3.1 3.1 0 0 1-2.97-1.81l-.19-.46.46-.2q.4-.17.88-.31a4 4 0 0 1-.17-3.32l.16-.45.45.14c.65.2 1.24.48 1.7.99a5 5 0 0 1 2.2-2.02l.48-.23.44-.2zm-.88.98a4 4 0 0 0-1.88 2.1l-.05.14-.45 1.15-.48-1.13a2 2 0 0 0-1.1-1.09c-.22.95-.03 1.82.6 2.53l.74.83h-1.1q-.42.02-.83.17c.55.65 1.56.93 2.42.64l.37-.13.21.33a2.3 2.3 0 0 0 2.27 1.01 2 2 0 0 0-.56-.62l-1.01-.65 1.17-.25c.8-.18 1.67-.77 2.16-1.6a3 3 0 0 0-1.61.16l-1.1.43.46-1.08.05-.13c.39-.94.36-2-.08-2.91zM8 4.04q.91.13 1.61.67l1.42-1.42.7.7-1.42 1.43-.72.72a2.5 2.5 0 1 0-3.5 3.43l-1.05 1.1-.66.66-.48.48-.7-.7L4.7 9.6q-.52-.7-.66-1.6H2V7h2.04q.13-.84.6-1.51l-1.5-1.5.7-.7 1.48 1.47A3.5 3.5 0 0 1 7 4.04V2h1z"/></svg>'
        },
        505709(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 3a7.02 7.02 0 0 1 6.52 9.6l-.15.4-2.36-.54.22-.98 1.5.35a6 6 0 0 0-.17-4.07l-1.18.68-.5-.87 1.22-.7a6 6 0 0 0-4.6-2.85V5.5h-1V4.02a6 6 0 0 0-4.6 2.85l1.22.7-.5.87-1.18-.68a6 6 0 0 0-.17 4.07l1.5-.35.12.49.11.49-1.95.44-.42.1-.15-.4A7.06 7.06 0 0 1 9 3m3 3.57-2.1 3A1 1 0 0 1 9 11a1 1 0 1 1 .08-2l2.1-3z"/></svg>'
        },
        705254(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5 14H4v-3h1zm3 0H7V9h1zm3 0h-1v-3h1zm3 0h-1V9h1zm1-9.18L10.38 8 6.99 5.6 3.62 8.03 3 7.2l4-2.84 3.39 2.42L14.45 4z"/></svg>'
        },
        874755(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5 12h11v1H5v3H4V2h1zm9-8c0 2.76-.51 4.53-1.44 5.61-.94 1.1-2.23 1.38-3.5 1.38-.88 0-2.07-.2-3.06-.76l.5-.87c.8.45 1.8.63 2.57.63 1.13 0 2.06-.24 2.73-1.03.7-.8 1.2-2.28 1.2-4.96z"/></svg>'
        },
        448418(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5 16H4V2h1zM15 5.5l-2.66 2.49-.68-.73L12.9 6.1A7 7 0 0 0 8.27 9a7 7 0 0 0 4.64 2.91l-1.25-1.17.68-.73L15 12.5 12.34 15l-.68-.74 1.4-1.32a8 8 0 0 1-5.34-3A7 7 0 0 0 7 13.02V14H6v-.97c0-4.11 3.09-7.5 7.06-7.97l-1.4-1.32.68-.74zM7 4v.96q0 1.1.31 2.1-.39.42-.73.9a8 8 0 0 1-.58-3V4z"/></svg>'
        },
        916053(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M17 11v6h3v-6h-3zm-.5-1h4a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5z"/><path d="M18 7h1v3.5h-1zm0 10.5h1V21h-1z"/><path d="M9 8v12h3V8H9zm-.5-1h4a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-13a.5.5 0 0 1 .5-.5z"/><path d="M10 4h1v3.5h-1zm0 16.5h1V24h-1z"/></svg>'
        },
        246662(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><g fill="none"><path stroke="currentColor" d="M11 20.5H7.5a5 5 0 1 1 .42-9.98 7.5 7.5 0 0 1 14.57 2.1 4 4 0 0 1-1 7.877H18"/><path stroke="currentColor" d="M14.5 24V12.5M11 16l3.5-3.5L18 16"/></g></svg>'
        },
        672270(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M13.5 6a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM4 14.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="currentColor" d="M9 14h4v-4h1v4h4v1h-4v4h-1v-4H9v-1z"/></svg>'
        },
        506366(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M6 12l4.8-4.8a1 1 0 0 1 1.4 0l2.7 2.7a1 1 0 0 0 1.3.1L23 5"/><path fill="currentColor" fill-rule="evenodd" d="M19 12a1 1 0 0 0-1 1v4h-3v-1a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v2H7a1 1 0 0 0-1 1v4h17V13a1 1 0 0 0-1-1h-3zm0 10h3v-9h-3v9zm-1 0v-4h-3v4h3zm-4-4.5V22h-3v-6h3v1.5zM10 22v-3H7v3h3z"/></svg>'
        },
        777826(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" width="21" height="21"><g fill="none" stroke="currentColor"><path d="M18.5 11v5.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2H9"/><path stroke-linecap="square" d="M18 2l-8.5 8.5m4-9h5v5"/></g></svg>'
        },
        726005(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M18.293 13l-2.647 2.646.707.708 3.854-3.854-3.854-3.854-.707.708L18.293 12H12.5A5.5 5.5 0 0 0 7 17.5V19h1v-1.5a4.5 4.5 0 0 1 4.5-4.5h5.793z"/></svg>'
        },
        762279(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M8.707 13l2.647 2.646-.707.708L6.792 12.5l3.853-3.854.708.708L8.707 12H14.5a5.5 5.5 0 0 1 5.5 5.5V19h-1v-1.5a4.5 4.5 0 0 0-4.5-4.5H8.707z"/></svg>'
        },
        4793(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M13.9 14.1V22h1.2v-7.9H23v-1.2h-7.9V5h-1.2v7.9H6v1.2h7.9z"/></svg>'
        },
        604912(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M3.5 8a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM8 2a6 6 0 1 0 3.65 10.76l3.58 3.58 1.06-1.06-3.57-3.57A6 6 0 0 0 8 2Z"/></svg>'
        },
        462704(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M12 4h3v1h-1.04l-.88 9.64a1.5 1.5 0 0 1-1.5 1.36H6.42a1.5 1.5 0 0 1-1.5-1.36L4.05 5H3V4h3v-.5C6 2.67 6.67 2 7.5 2h3c.83 0 1.5.67 1.5 1.5V4ZM7.5 3a.5.5 0 0 0-.5.5V4h4v-.5a.5.5 0 0 0-.5-.5h-3ZM5.05 5l.87 9.55a.5.5 0 0 0 .5.45h5.17a.5.5 0 0 0 .5-.45L12.94 5h-7.9Z"/></svg>'
        },
        576493(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm0-9.04L6.04 5 5 6.04 7.96 9 5 11.96 6.04 13 9 10.04 11.96 13 13 11.96 10.04 9 13 6.04 11.96 5 9 7.96Z"/></svg>'
        },
        522946(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M22 5h1v1h-1zm-1 2V6h1v1zm-1 1V7h1v1zm-1 1V8h1v1zm-1 1V9h1v1zm-1 1v-1h1v1zm-1 1v-1h1v1zm-1 0h1v1h-1zm-1-1h1v1h-1zm-1-1h1v1h-1zm-1-1h1v1h-1zm-1-1h1v1h-1zm-1 0V7h1v1zM9 9V8h1v1zm-1 1V9h1v1zm-1 1v-1h1v1zm-1 1v-1h1v1zm-1 1v-1h1v1zm0 0v1H4v-1z"/><path d="M23.34 10.37 15.5 17.7l-5-5-5.15 4.67-.68-.74 5.86-5.32 5 5 7.14-6.67zM6 21H5v1h1zm1-1v1H6v-1zm1-1H7v1h1zm1-1v1H8v-1z"/><path d="M10 17H9v1h1zm1 0h-1v-1h1zm1 1h-1v-1h1zm1 1v-1h-1v1zm1 1h-1v-1h1zm1 1v-1h-1v1zm1 0v1h-1v-1zm1-1v1h-1v-1zm1-1v1h-1v-1zm1-1h-1v1h1zm1-1v1h-1v-1zm1-1h-1v1h1zm1-1v1h-1v-1zm1-1h-1v1h1zm0 0h1v-1h-1z"/></svg>'
        },
        761971(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M5 7.5C5 6.67 5.67 6 6.5 6h4.2l2 2h8.8c.83 0 1.5.67 1.5 1.5v10c0 .83-.67 1.5-1.5 1.5h-15A1.5 1.5 0 0 1 5 19.5v-12ZM6.5 7a.5.5 0 0 0-.5.5V11h16V9.5a.5.5 0 0 0-.5-.5h-9.2l-2-2H6.5ZM22 12H6v7.5c0 .28.22.5.5.5h15a.5.5 0 0 0 .5-.5V12Z"/></svg>'
        },
        215292(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M16.73 6.56a2.5 2.5 0 0 1 3.54 0l1.17 1.17a2.5 2.5 0 0 1 0 3.54l-.59.58-9 9-1 1-.14.15H6v-4.7l.15-.15 1-1 9-9 .58-.59Zm2.83.7a1.5 1.5 0 0 0-2.12 0l-.23.24 3.29 3.3.23-.24a1.5 1.5 0 0 0 0-2.12l-1.17-1.17Zm.23 4.24L16.5 8.2l-8.3 8.3 3.3 3.3 8.3-8.3Zm-9 9L7.5 17.2l-.5.5V21h3.3l.5-.5Z"/></svg>'
        },
        609534(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><path d="M17 4v4h2a1 1 0 0 1 .83 1.55l-4 6A1 1 0 0 1 14 15v-4h-2a1 1 0 0 1-.83-1.55l4-6A1 1 0 0 1 17 4m-2 11 4-6h-3V4l-4 6h3z"/><path d="M5 13.5a7.5 7.5 0 0 1 6-7.35v1.02A6.5 6.5 0 1 0 18.98 13h1l.02.5a7.47 7.47 0 0 1-1.85 4.94L23 23.29l-.71.7-4.85-4.84A7.5 7.5 0 0 1 5 13.5"/></svg>'
        },
        159877(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M8 7h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zM6 8c0-1.1.9-2 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V8zm11-1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm-2 1c0-1.1.9-2 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V8zm-4 8H8a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zm-3-1a2 2 0 0 0-2 2v3c0 1.1.9 2 2 2h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H8zm9 1h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1zm-2 1c0-1.1.9-2 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3z"/></svg>'
        },
        755294(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M7 10a3 3 0 0 1 3 3H9a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2H1a3 3 0 0 1 3-3zm7 0a3 3 0 0 1 3 3h-1a2 2 0 0 0-2-2h-4v-1zM5.857 4.005a2.3 2.3 0 0 1 2.138 2.138C8 6.22 8 6.315 8 6.5s0 .28-.005.357l-.024.212a2.3 2.3 0 0 1-2.114 1.926L5.5 9l-.357-.005A2.3 2.3 0 0 1 3.029 7.07l-.024-.212C3 6.78 3 6.685 3 6.5s0-.28.005-.357a2.3 2.3 0 0 1 2.138-2.138C5.22 4 5.315 4 5.5 4s.28 0 .357.005m7 0a2.3 2.3 0 0 1 2.138 2.138C15 6.22 15 6.315 15 6.5s0 .28-.005.357l-.024.212a2.3 2.3 0 0 1-2.114 1.926L12.5 9l-.357-.005a2.3 2.3 0 0 1-2.114-1.926l-.024-.212C10 6.78 10 6.685 10 6.5s0-.28.005-.357a2.3 2.3 0 0 1 2.138-2.138C12.22 4 12.315 4 12.5 4s.28 0 .357.005m-7.646.998A1.3 1.3 0 0 0 4.003 6.21 6 6 0 0 0 4 6.5c0 .201 0 .253.003.29a1.3 1.3 0 0 0 1.208 1.207C5.247 8 5.298 8 5.5 8s.253 0 .29-.003A1.3 1.3 0 0 0 6.996 6.79C7 6.753 7 6.701 7 6.5s0-.253-.003-.29A1.3 1.3 0 0 0 5.79 5.004 6 6 0 0 0 5.5 5a6 6 0 0 0-.29.003m7 0a1.3 1.3 0 0 0-1.208 1.208A6 6 0 0 0 11 6.5c0 .201 0 .253.003.29a1.3 1.3 0 0 0 1.208 1.207c.036.003.087.003.289.003s.253 0 .29-.003a1.3 1.3 0 0 0 1.207-1.208C14 6.753 14 6.701 14 6.5s0-.253-.003-.29a1.3 1.3 0 0 0-1.208-1.207A6 6 0 0 0 12.5 5c-.202 0-.253 0-.29.003"/></svg>'
        },
        844641(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M12 16a5 5 0 0 1 5 5h-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4H3a5 5 0 0 1 5-5zm9 1a4 4 0 0 1 4 4h-1a3 3 0 0 0-3-3h-3v-1zm-1.5-9c.464 0 .697 0 .892.025a3 3 0 0 1 2.583 2.583c.025.195.025.428.025.892s0 .697-.025.891l-.044.25a3 3 0 0 1-2.54 2.333l-.156.015c-.169.01-.387.01-.735.01s-.566 0-.735-.01l-.157-.015a3 3 0 0 1-2.539-2.334l-.044-.249C16 12.197 16 11.964 16 11.5s0-.697.025-.892a3 3 0 0 1 2.583-2.583C18.803 8 19.036 8 19.5 8M10 6c.464 0 .696 0 .892.022a3.5 3.5 0 0 1 3.085 3.086C14 9.303 14 9.536 14 10s0 .696-.023.891a3.5 3.5 0 0 1-3.085 3.086C10.696 14 10.464 14 10 14c-.348 0-.566 0-.735-.01l-.157-.013a3.5 3.5 0 0 1-3.039-2.785l-.047-.3C6.001 10.695 6 10.463 6 10c0-.348 0-.566.01-.736l.012-.156A3.5 3.5 0 0 1 8.808 6.07l.3-.047C9.304 6 9.536 6 10 6m9.5 3c-.496 0-.647.002-.76.017a2 2 0 0 0-1.722 1.722c-.015.114-.018.265-.018.76 0 .496.003.648.018.761a2 2 0 0 0 1.721 1.722c.114.015.265.018.761.018s.647-.003.76-.018a2 2 0 0 0 1.722-1.721c.015-.114.018-.266.018-.761 0-.496-.003-.647-.018-.761a2 2 0 0 0-1.721-1.722C20.147 9.002 19.996 9 19.5 9M10 7c-.492 0-.655.001-.78.015A2.5 2.5 0 0 0 7.016 9.22C7 9.345 7 9.51 7 10c0 .492.002.656.016.781a2.5 2.5 0 0 0 2.204 2.204c.125.014.288.016.78.016s.655-.002.78-.016a2.5 2.5 0 0 0 2.204-2.204c.014-.125.016-.289.016-.78s-.002-.655-.016-.78a2.5 2.5 0 0 0-2.204-2.205C10.655 7.001 10.492 7 10 7"/></svg>'
        },
        275835(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M22 24H6V4h16zM7 23h14V5H7zm12-5.335L15.863 21l-2.129-1.531.579-.816 1.418 1.008L18.254 17zM15 14H9v-1h6zm4-3H9v-1h10zm0-3H9V7h10z"/></svg>'
        },
        241350(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M6 5h1a1 1 0 0 1 1 1v7a1 1 0 0 1-.897.995L7 14H6v2H5v-2H4l-.103-.005a1 1 0 0 1-.892-.893L3 13V6a1 1 0 0 1 1-1h1V3h1zm7 1h1a1 1 0 0 1 1 1v5l-.005.102a1 1 0 0 1-.893.893L14 13h-1v2h-1v-2h-1l-.102-.005a1 1 0 0 1-.893-.893L10 12V7a1 1 0 0 1 1-1h1V4h1zm-9 7h3V6H4zm7-1h3V7h-3z"/></svg>'
        },
        346731(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M10 9h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-1v3H9v-3H8l-.103-.005A1 1 0 0 1 7 19v-9a1 1 0 0 1 1-1h1V6h1zm8 1h1l.102.005A1 1 0 0 1 20 11v7l-.005.102a1 1 0 0 1-.893.893L19 19h-1v3h-1v-3h-1l-.102-.005a1 1 0 0 1-.893-.893L15 18v-7a1 1 0 0 1 1-1h1V7h1zM8 19h3v-9H8zm8-1h3v-7h-3z"/></svg>'
        },
        228958(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M22 10.5V24H6V4h10.5zM7 23h14V11h-5V5H7zm12-4H9v-1h10zm0-4H9v-1h10zm-6-4H9v-1h4zm4-1h3.267L17 6.139z"/></svg>'
        },
        112665(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M7 17v4.5a.5.5 0 0 0 .5.5h14a.5.5 0 0 0 .5-.5V17h1v4.5a1.5 1.5 0 0 1-1.5 1.5h-14A1.5 1.5 0 0 1 6 21.5V17zm8-11v11.293l3.146-3.146.707.707-4.353 4.353-4.353-4.353.707-.707L14 17.293V6z"/></svg>'
        },
        187147(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="m17.394 6.014.212.153A13 13 0 0 1 23 16.709V23l-.004.154a3 3 0 0 1-2.842 2.842L20 26H8a3 3 0 0 1-2.996-2.846L5 23v-6.291A13 13 0 0 1 10.08 6.4l.314-.233.211-.153L9 2h10zM10.949 7A12 12 0 0 0 6 16.709V23a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6.291A12 12 0 0 0 17.05 7zM11 17H9v1h1.743v1H9v1h2v1H8v-5h3zm5 0h-1.482v4h-1.033v-4H12v-1h4zm4 0h-2v1h1.771v1H18v2h-1v-5h3zM11.677 6h4.646l1.2-3h-7.046z"/></svg>'
        },
        310927(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M10 15H9v-2h1zm6.001-6h-1V6.648l-5.324 4.956-.334-.25-3.317-2.477L2.682 12 2 11.27l3.956-3.694 3.65 2.727L14.23 6H12V5h4.001zM10 8H9V6h1zm0-4H9V2h1z"/></svg>'
        },
        148387(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M9.554 12.508 6.23 15.83a4.2 4.2 0 0 0 5.939 5.94l3.323-3.324.707.707-3.323 3.324a5.2 5.2 0 1 1-7.353-7.354l3.323-3.322zm7.754-1.108L11.4 17.308l-.707-.707 5.908-5.908zm-2.184-5.876a5.2 5.2 0 0 1 7.353 7.353L19.155 16.2l-.707-.707 3.323-3.322a4.2 4.2 0 0 0-5.939-5.94l-3.323 3.324-.707-.707z"/></svg>'
        },
        374600(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M21 13h3v8.5l-.013.256a2.5 2.5 0 0 1-2.231 2.231L21.5 24h-15a2.5 2.5 0 0 1-2.487-2.244L4 21.5V5h17zM5 21.5A1.5 1.5 0 0 0 6.5 23H20V6H5zM21 23h.5a1.5 1.5 0 0 0 1.5-1.5V14h-2zm-9-3H7v-1h5zm6-4H7v-1h11zm-7-3H7V9h4zm-3-1h2v-2H8zm10-1h-5v-1h5z"/></svg>'
        },
        20839(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M12.174 3c.39-.004.781.148 1.079.445l1.303 1.299c.292.291.443.682.444 1.065.001.384-.148.76-.44 1.055L13.378 8.05l-6.513 6.507a1.5 1.5 0 0 1-1.06.438H3.003v-2.801a1.5 1.5 0 0 1 .438-1.06L9.95 4.621l1.187-1.18a1.5 1.5 0 0 1 1.038-.44M4.15 11.842a.5.5 0 0 0-.146.354v1.801h1.802a.5.5 0 0 0 .353-.145l6.157-6.153-2.013-2.015zm8.398-7.69a.5.5 0 0 0-.706 0l-.831.826 2.013 2.014.828-.832a.5.5 0 0 0-.002-.707z"/></svg>'
        },
        957846(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M14 6c6.075 0 11 4.925 11 11 0 1.41-.266 2.76-.75 4l-.144.368-.391-.054-2.284-.319.138-.99 1.885.263A10 10 0 0 0 24 17c0-1.35-.267-2.639-.753-3.815l-1.523.762-.448-.894 1.543-.772A10 10 0 0 0 14 7v2h-1V7.05a10 10 0 0 0-7.82 5.231l1.544.772-.448.894-1.523-.761A10 10 0 0 0 4 17c0 1.145.192 2.244.546 3.268l1.885-.263.138.99-2.284.319-.391.054L3.75 21C3.266 19.76 3 18.41 3 17 3 10.925 7.925 6 14 6m4.416 5.277-2.926 4.389a2 2 0 1 1-.832-.555l2.926-4.388z"/></svg>'
        },
        391182(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M8 20h15v1H8v4H7V3h1zM22.005 5c0 4.903-.83 8.15-2.235 10.182C18.34 17.249 16.357 18 14.241 18c-1.456 0-2.962-.38-4.239-1.136l.51-.861c1.112.658 2.44.997 3.73.997 1.847 0 3.495-.636 4.706-2.387 1.236-1.786 2.057-4.79 2.057-9.613z"/></svg>'
        },
        902829(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M5 26H4V2h1zM23 8.501l-3.328 3.001-.335-.371-.335-.372L20.952 9H20.5c-3.938 0-7.413 1.98-9.485 4.998 2.072 3.019 5.545 5 9.483 5.001h.452L19 17.242l.67-.742 3.328 3-3.328 3.002-.67-.744L20.95 20h-.452a12.48 12.48 0 0 1-10.056-5.078A11.45 11.45 0 0 0 9 20.5V23H8v-2.499c0-6.903 5.597-12.5 12.5-12.5h.452l-1.95-1.758.67-.743zM8.998 7.502c0 1.635.344 3.189.959 4.597q-.355.452-.667.936a12.45 12.45 0 0 1-1.292-5.533v-2.5h.5l.5-.001z"/></svg>'
        },
        372238(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM8 6a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm1 2c.49 0 1 .59 1 1v3.01c0 .42-.51.99-1 .99s-1-.57-1-.99V9c0-.41.51-1 1-1Z"/></svg>'
        },
        260603(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => n
            });
            const n = function() {
                var e = {
                        base: "https://twemoji.maxcdn.com/v/13.0.1/",
                        ext: ".png",
                        size: "72x72",
                        className: "emoji",
                        convert: {
                            fromCodePoint: function(e) {
                                var t = "string" == typeof e ? parseInt(e, 16) : e;
                                if (t < 65536) return l(t);
                                return l(55296 + ((t -= 65536) >> 10), 56320 + (1023 & t))
                            },
                            toCodePoint: b
                        },
                        onerror: function() {
                            this.parentNode && this.parentNode.replaceChild(r(this.alt, !1), this)
                        },
                        parse: function(t, i) {
                            i && "function" != typeof i || (i = {
                                callback: i
                            });
                            return ("string" == typeof t ? m : v)(t, {
                                callback: i.callback || u,
                                attributes: "function" == typeof i.attributes ? i.attributes : f,
                                base: "string" == typeof i.base ? i.base : e.base,
                                ext: i.ext || e.ext,
                                size: i.folder || (n = i.size || e.size, "number" == typeof n ? n + "x" + n : n),
                                className: i.className || e.className,
                                onerror: i.onerror || e.onerror
                            });
                            var n
                        },
                        replace: g,
                        test: function(e) {
                            i.lastIndex = 0;
                            var t = i.test(e);
                            return i.lastIndex = 0, t
                        }
                    },
                    t = {
                        "&": "&amp;",
                        "<": "&lt;",
                        ">": "&gt;",
                        "'": "&#39;",
                        '"': "&quot;"
                    },
                    i = /(?:\ud83d\udc68\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc68\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc68\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc68\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc68\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffc-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffd-\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb\udffc\udffe\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffd\udfff]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc68\ud83c[\udffb-\udffe]|\ud83d\udc69\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83d\udc69\ud83c[\udffb-\udffe]|\ud83e\uddd1\ud83c\udffb\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffc\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffd\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udffe\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\ud83c\udfff\u200d\ud83e\udd1d\u200d\ud83e\uddd1\ud83c[\udffb-\udfff]|\ud83e\uddd1\u200d\ud83e\udd1d\u200d\ud83e\uddd1|\ud83d\udc6b\ud83c[\udffb-\udfff]|\ud83d\udc6c\ud83c[\udffb-\udfff]|\ud83d\udc6d\ud83c[\udffb-\udfff]|\ud83d[\udc6b-\udc6d])|(?:\ud83d[\udc68\udc69]|\ud83e\uddd1)(?:\ud83c[\udffb-\udfff])?\u200d(?:\u2695\ufe0f|\u2696\ufe0f|\u2708\ufe0f|\ud83c[\udf3e\udf73\udf7c\udf84\udf93\udfa4\udfa8\udfeb\udfed]|\ud83d[\udcbb\udcbc\udd27\udd2c\ude80\ude92]|\ud83e[\uddaf-\uddb3\uddbc\uddbd])|(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75]|\u26f9)((?:\ud83c[\udffb-\udfff]|\ufe0f)\u200d[\u2640\u2642]\ufe0f)|(?:\ud83c[\udfc3\udfc4\udfca]|\ud83d[\udc6e\udc70\udc71\udc73\udc77\udc81\udc82\udc86\udc87\ude45-\ude47\ude4b\ude4d\ude4e\udea3\udeb4-\udeb6]|\ud83e[\udd26\udd35\udd37-\udd39\udd3d\udd3e\uddb8\uddb9\uddcd-\uddcf\uddd6-\udddd])(?:\ud83c[\udffb-\udfff])?\u200d[\u2640\u2642]\ufe0f|(?:\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d\udc8b\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\u2764\ufe0f\u200d\ud83d\udc68|\ud83d\udc68\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc68\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc68\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\u2764\ufe0f\u200d\ud83d[\udc68\udc69]|\ud83d\udc69\u200d\ud83d\udc66\u200d\ud83d\udc66|\ud83d\udc69\u200d\ud83d\udc67\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83c\udff3\ufe0f\u200d\u26a7\ufe0f|\ud83c\udff3\ufe0f\u200d\ud83c\udf08|\ud83c\udff4\u200d\u2620\ufe0f|\ud83d\udc15\u200d\ud83e\uddba|\ud83d\udc3b\u200d\u2744\ufe0f|\ud83d\udc41\u200d\ud83d\udde8|\ud83d\udc68\u200d\ud83d[\udc66\udc67]|\ud83d\udc69\u200d\ud83d[\udc66\udc67]|\ud83d\udc6f\u200d\u2640\ufe0f|\ud83d\udc6f\u200d\u2642\ufe0f|\ud83e\udd3c\u200d\u2640\ufe0f|\ud83e\udd3c\u200d\u2642\ufe0f|\ud83e\uddde\u200d\u2640\ufe0f|\ud83e\uddde\u200d\u2642\ufe0f|\ud83e\udddf\u200d\u2640\ufe0f|\ud83e\udddf\u200d\u2642\ufe0f|\ud83d\udc08\u200d\u2b1b)|[#*0-9]\ufe0f?\u20e3|(?:[©®\u2122\u265f]\ufe0f)|(?:\ud83c[\udc04\udd70\udd71\udd7e\udd7f\ude02\ude1a\ude2f\ude37\udf21\udf24-\udf2c\udf36\udf7d\udf96\udf97\udf99-\udf9b\udf9e\udf9f\udfcd\udfce\udfd4-\udfdf\udff3\udff5\udff7]|\ud83d[\udc3f\udc41\udcfd\udd49\udd4a\udd6f\udd70\udd73\udd76-\udd79\udd87\udd8a-\udd8d\udda5\udda8\uddb1\uddb2\uddbc\uddc2-\uddc4\uddd1-\uddd3\udddc-\uddde\udde1\udde3\udde8\uddef\uddf3\uddfa\udecb\udecd-\udecf\udee0-\udee5\udee9\udef0\udef3]|[\u203c\u2049\u2139\u2194-\u2199\u21a9\u21aa\u231a\u231b\u2328\u23cf\u23ed-\u23ef\u23f1\u23f2\u23f8-\u23fa\u24c2\u25aa\u25ab\u25b6\u25c0\u25fb-\u25fe\u2600-\u2604\u260e\u2611\u2614\u2615\u2618\u2620\u2622\u2623\u2626\u262a\u262e\u262f\u2638-\u263a\u2640\u2642\u2648-\u2653\u2660\u2663\u2665\u2666\u2668\u267b\u267f\u2692-\u2697\u2699\u269b\u269c\u26a0\u26a1\u26a7\u26aa\u26ab\u26b0\u26b1\u26bd\u26be\u26c4\u26c5\u26c8\u26cf\u26d1\u26d3\u26d4\u26e9\u26ea\u26f0-\u26f5\u26f8\u26fa\u26fd\u2702\u2708\u2709\u270f\u2712\u2714\u2716\u271d\u2721\u2733\u2734\u2744\u2747\u2757\u2763\u2764\u27a1\u2934\u2935\u2b05-\u2b07\u2b1b\u2b1c\u2b50\u2b55\u3030\u303d\u3297\u3299])(?:\ufe0f|(?!\ufe0e))|(?:(?:\ud83c[\udfcb\udfcc]|\ud83d[\udd74\udd75\udd90]|[\u261d\u26f7\u26f9\u270c\u270d])(?:\ufe0f|(?!\ufe0e))|(?:\ud83c[\udf85\udfc2-\udfc4\udfc7\udfca]|\ud83d[\udc42\udc43\udc46-\udc50\udc66-\udc69\udc6e\udc70-\udc78\udc7c\udc81-\udc83\udc85-\udc87\udcaa\udd7a\udd95\udd96\ude45-\ude47\ude4b-\ude4f\udea3\udeb4-\udeb6\udec0\udecc]|\ud83e[\udd0c\udd0f\udd18-\udd1c\udd1e\udd1f\udd26\udd30-\udd39\udd3d\udd3e\udd77\uddb5\uddb6\uddb8\uddb9\uddbb\uddcd-\uddcf\uddd1-\udddd]|[\u270a\u270b]))(?:\ud83c[\udffb-\udfff])?|(?:\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc73\udb40\udc63\udb40\udc74\udb40\udc7f|\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc77\udb40\udc6c\udb40\udc73\udb40\udc7f|\ud83c\udde6\ud83c[\udde8-\uddec\uddee\uddf1\uddf2\uddf4\uddf6-\uddfa\uddfc\uddfd\uddff]|\ud83c\udde7\ud83c[\udde6\udde7\udde9-\uddef\uddf1-\uddf4\uddf6-\uddf9\uddfb\uddfc\uddfe\uddff]|\ud83c\udde8\ud83c[\udde6\udde8\udde9\uddeb-\uddee\uddf0-\uddf5\uddf7\uddfa-\uddff]|\ud83c\udde9\ud83c[\uddea\uddec\uddef\uddf0\uddf2\uddf4\uddff]|\ud83c\uddea\ud83c[\udde6\udde8\uddea\uddec\udded\uddf7-\uddfa]|\ud83c\uddeb\ud83c[\uddee-\uddf0\uddf2\uddf4\uddf7]|\ud83c\uddec\ud83c[\udde6\udde7\udde9-\uddee\uddf1-\uddf3\uddf5-\uddfa\uddfc\uddfe]|\ud83c\udded\ud83c[\uddf0\uddf2\uddf3\uddf7\uddf9\uddfa]|\ud83c\uddee\ud83c[\udde8-\uddea\uddf1-\uddf4\uddf6-\uddf9]|\ud83c\uddef\ud83c[\uddea\uddf2\uddf4\uddf5]|\ud83c\uddf0\ud83c[\uddea\uddec-\uddee\uddf2\uddf3\uddf5\uddf7\uddfc\uddfe\uddff]|\ud83c\uddf1\ud83c[\udde6-\udde8\uddee\uddf0\uddf7-\uddfb\uddfe]|\ud83c\uddf2\ud83c[\udde6\udde8-\udded\uddf0-\uddff]|\ud83c\uddf3\ud83c[\udde6\udde8\uddea-\uddec\uddee\uddf1\uddf4\uddf5\uddf7\uddfa\uddff]|\ud83c\uddf4\ud83c\uddf2|\ud83c\uddf5\ud83c[\udde6\uddea-\udded\uddf0-\uddf3\uddf7-\uddf9\uddfc\uddfe]|\ud83c\uddf6\ud83c\udde6|\ud83c\uddf7\ud83c[\uddea\uddf4\uddf8\uddfa\uddfc]|\ud83c\uddf8\ud83c[\udde6-\uddea\uddec-\uddf4\uddf7-\uddf9\uddfb\uddfd-\uddff]|\ud83c\uddf9\ud83c[\udde6\udde8\udde9\uddeb-\udded\uddef-\uddf4\uddf7\uddf9\uddfb\uddfc\uddff]|\ud83c\uddfa\ud83c[\udde6\uddec\uddf2\uddf3\uddf8\uddfe\uddff]|\ud83c\uddfb\ud83c[\udde6\udde8\uddea\uddec\uddee\uddf3\uddfa]|\ud83c\uddfc\ud83c[\uddeb\uddf8]|\ud83c\uddfd\ud83c\uddf0|\ud83c\uddfe\ud83c[\uddea\uddf9]|\ud83c\uddff\ud83c[\udde6\uddf2\uddfc]|\ud83c[\udccf\udd8e\udd91-\udd9a\udde6-\uddff\ude01\ude32-\ude36\ude38-\ude3a\ude50\ude51\udf00-\udf20\udf2d-\udf35\udf37-\udf7c\udf7e-\udf84\udf86-\udf93\udfa0-\udfc1\udfc5\udfc6\udfc8\udfc9\udfcf-\udfd3\udfe0-\udff0\udff4\udff8-\udfff]|\ud83d[\udc00-\udc3e\udc40\udc44\udc45\udc51-\udc65\udc6a\udc6f\udc79-\udc7b\udc7d-\udc80\udc84\udc88-\udca9\udcab-\udcfc\udcff-\udd3d\udd4b-\udd4e\udd50-\udd67\udda4\uddfb-\ude44\ude48-\ude4a\ude80-\udea2\udea4-\udeb3\udeb7-\udebf\udec1-\udec5\uded0-\uded2\uded5-\uded7\udeeb\udeec\udef4-\udefc\udfe0-\udfeb]|\ud83e[\udd0d\udd0e\udd10-\udd17\udd1d\udd20-\udd25\udd27-\udd2f\udd3a\udd3c\udd3f-\udd45\udd47-\udd76\udd78\udd7a-\uddb4\uddb7\uddba\uddbc-\uddcb\uddd0\uddde-\uddff\ude70-\ude74\ude78-\ude7a\ude80-\ude86\ude90-\udea8\udeb0-\udeb6\udec0-\udec2\uded0-\uded6]|[\u23e9-\u23ec\u23f0\u23f3\u267e\u26ce\u2705\u2728\u274c\u274e\u2753-\u2755\u2795-\u2797\u27b0\u27bf\ue50a])|\ufe0f/g,
                    n = /\uFE0F/g,
                    a = String.fromCharCode(8205),
                    s = /[&<>'"]/g,
                    o = /^(?:iframe|noframes|noscript|script|select|style|textarea)$/,
                    l = String.fromCharCode;
                return e;

                function r(e, t) {
                    return document.createTextNode(t ? e.replace(n, "") : e)
                }

                function d(e) {
                    return e.replace(s, p)
                }

                function u(e, t) {
                    return "".concat(t.base, t.size, "/", e, t.ext)
                }

                function c(e, t) {
                    for (var i, n, a = e.childNodes, s = a.length; s--;) 3 === (n = (i = a[s]).nodeType) ? t.push(i) : 1 !== n || "ownerSVGElement" in i || o.test(i.nodeName.toLowerCase()) || c(i, t);
                    return t
                }

                function h(e) {
                    return b(e.indexOf(a) < 0 ? e.replace(n, "") : e)
                }

                function v(e, t) {
                    for (var n, a, s, o, l, d, u, v, m, p, f, g, b, x = c(e, []), w = x.length; w--;) {
                        for (s = !1, o = document.createDocumentFragment(), d = (l = x[w]).nodeValue, v = 0; u = i.exec(d);) {
                            if ((m = u.index) !== v && o.appendChild(r(d.slice(v, m), !0)), g = h(f = u[0]), v = m + f.length, b = t.callback(g, t), g && b) {
                                for (a in (p = new Image).onerror = t.onerror, p.setAttribute("draggable", "false"), n = t.attributes(f, g)) n.hasOwnProperty(a) && 0 !== a.indexOf("on") && !p.hasAttribute(a) && p.setAttribute(a, n[a]);
                                p.className = t.className, p.alt = f, p.src = b, s = !0, o.appendChild(p)
                            }
                            p || o.appendChild(r(f, !1)), p = null
                        }
                        s && (v < d.length && o.appendChild(r(d.slice(v), !0)), l.parentNode.replaceChild(o, l))
                    }
                    return e
                }

                function m(e, t) {
                    return g(e, function(e) {
                        var i, n, a = e,
                            s = h(e),
                            o = t.callback(s, t);
                        if (s && o) {
                            for (n in a = "<img ".concat('class="', t.className, '" ', 'draggable="false" ', 'alt="', e, '"', ' src="', o, '"'), i = t.attributes(e, s)) i.hasOwnProperty(n) && 0 !== n.indexOf("on") && -1 === a.indexOf(" " + n + "=") && (a = a.concat(" ", n, '="', d(i[n]), '"'));
                            a = a.concat("/>")
                        }
                        return a
                    })
                }

                function p(e) {
                    return t[e]
                }

                function f() {
                    return null
                }

                function g(e, t) {
                    return String(e).replace(i, t)
                }

                function b(e, t) {
                    for (var i = [], n = 0, a = 0, s = 0; s < e.length;) n = e.charCodeAt(s++), a ? (i.push((65536 + (a - 55296 << 10) + (n - 56320)).toString(16)), a = 0) : 55296 <= n && n <= 56319 ? a = n : i.push(n.toString(16));
                    return i.join(t || "-")
                }
            }()
        },
        528761(e, t, i) {
            "use strict";
            i.d(t, {
                nanoid: () => n
            });
            let n = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce((e, t) => e += (t &= 63) < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_", "")
        }
    }
]);