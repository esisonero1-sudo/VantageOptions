(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [28103], {
        14287(e, t, s) {
            "use strict";
            s.d(t, {
                trackContextMenuAction: () => i
            });
            var n = s(25085);

            function i(e) {
                (0, n.getTracker)().then(t => {
                    t ? .trackSelfDesc("iglu:com.tradingview/chart_context_menus_10_percentages/jsonschema/1-0-0", {
                        primary_menu: e.menuName,
                        menu_item: e.actionName,
                        sub_menu: e.submenuName ? ? null
                    })
                })
            }
        },
        604146(e, t, s) {
            "use strict";
            s.d(t, {
                ContextMenuMode: () => n
            });
            var n = function(e) {
                return e.Drawer = "drawer", e.Menu = "menu", e
            }({})
        },
        658893(e, t, s) {
            "use strict";
            s.d(t, {
                ContextMenu: () => w,
                OverlapContextMenu: () => y
            });
            var n = s(413274),
                i = s(779474),
                r = s(914487),
                o = s.n(r),
                a = s(608289),
                l = s(701412),
                c = s(205008),
                u = s(454449),
                h = s(465053),
                d = s(604146),
                p = s(180189),
                m = s(840297),
                f = s(804125),
                _ = s(712480),
                x = s(45420),
                b = s(185810),
                v = s(762304);
            const g = "menu-IqFTXspI",
                C = "menuCard-IqFTXspI";
            class w extends i.PureComponent {
                render() {
                    const {
                        isOpened: e,
                        onClose: t,
                        items: s,
                        doNotCloseOn: i,
                        menuStatName: r,
                        parentStatName: a,
                        takeFocus: d,
                        maxItemWidth: w,
                        ...y
                    } = this.props;
                    return e && s.length > 0 ? (0, n.jsxs)(p.DrawerManager, {
                        children: [(0, n.jsx)(u.KeyboardDocumentListener, {
                            keyCode: 27,
                            eventType: "keyup",
                            handler: this._handleClose
                        }), (0, n.jsx)(m.MatchMedia, {
                            rule: "(max-width: 440px)",
                            children: t => this._isDrawer(t) ? (0, n.jsx)(x.ContextMenuContext.Provider, {
                                value: {
                                    type: "drawer"
                                },
                                children: (0, n.jsx)(_.Drawer, {
                                    onClose: this._handleClose,
                                    position: _.DrawerPosition.Bottom,
                                    "data-name": y["data-name"],
                                    children: (0, n.jsx)(f.ContextMenuList, {
                                        items: s
                                    })
                                })
                            }) : (0, n.jsx)(x.ContextMenuContext.Provider, {
                                value: {
                                    type: "menu",
                                    maxItemWidth: w
                                },
                                children: (0, n.jsx)(c.OutsideEvent, {
                                    handler: this._handleOutsideClickClose,
                                    mouseDown: !0,
                                    touchStart: !0,
                                    reference: this.props.menuElementReference,
                                    children: t => (0, n.jsx)(l.Menu, { ...y,
                                        reference: t,
                                        className: o()(g, (0, v.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && C, "context-menu"),
                                        onClose: this._handleClose,
                                        noMomentumBasedScroll: !0,
                                        ref: this._menuRef,
                                        tabIndex: d ? -1 : void 0,
                                        onOpen: this._handleFocusOnOpen,
                                        onFocus: this._handleFocus,
                                        onKeyDown: b.handleAccessibleMenuKeyDown,
                                        children: (0, n.jsx)(h.ActionsTable, {
                                            items: s,
                                            menuStatName: r,
                                            parentStatName: a,
                                            parentIsOpened: e,
                                            onRequestUpdate: this._handleRequestUpdate
                                        })
                                    })
                                })
                            })
                        })]
                    }) : null
                }
                update() {
                    this._menuRef.current && this._menuRef.current.update(), this.props.isKeyboardEvent && this.props.menuElementReference ? .current && document.activeElement === this.props.menuElementReference.current && (0, b.focusFirstMenuItem)(this.props.menuElementReference.current)
                }
                _isDrawer(e) {
                    return void 0 === this.props.mode ? e : this.props.mode === d.ContextMenuMode.Drawer
                }
                constructor(e) {
                    super(e), this._menuRef = i.createRef(), this._handleRequestUpdate = () => {
                        this.update()
                    }, this._handleClose = () => {
                        this.props.onClose && this.props.onClose()
                    }, this._handleOutsideClickClose = e => {
                        const {
                            doNotCloseOn: t,
                            onClose: s
                        } = this.props;
                        !s || void 0 !== t && t.contains(e.target) || s()
                    }, this._handleFocusOnOpen = () => {
                        this.props.menuElementReference ? .current && this.props.takeFocus && this.props.menuElementReference ? .current.focus({
                            preventScroll: !0
                        })
                    }, this._handleFocus = e => {
                        this.props.isKeyboardEvent && e.target && (0, b.focusFirstMenuItem)(e.target)
                    }, this.state = {}
                }
            }
            const y = (0, a.makeOverlapable)(w)
        },
        465053(e, t, s) {
            "use strict";
            s.r(t), s.d(t, {
                ActionsTable: () => Y
            });
            var n = s(413274),
                i = s(779474),
                r = s(284352),
                o = s(514362),
                a = s(762304);
            const l = "row-tEFkH1Rx",
                c = "line-tEFkH1Rx",
                u = "hint-tEFkH1Rx";

            function h(e) {
                return (0, n.jsxs)("tr", {
                    className: l,
                    children: [(0, n.jsx)("td", {
                        children: (0, n.jsx)("div", {
                            className: c
                        })
                    }), (0, n.jsxs)("td", {
                        children: [(0, n.jsx)("div", {
                            className: c
                        }), e.hint ? (0, n.jsx)("div", {
                            className: u,
                            children: e.hint
                        }) : null]
                    })]
                })
            }
            var d = s(826408),
                p = s(715639),
                m = s(263694),
                f = s(880912),
                _ = s(914487),
                x = s.n(_),
                b = s(128292),
                v = s(623253),
                g = s(756067),
                C = s(95475),
                w = s(153825),
                y = s(495966),
                M = s(499880),
                S = s(45420),
                I = s(344464),
                R = s(462704),
                k = s.n(R),
                N = s(392398),
                T = s.n(N),
                E = s(256713),
                O = s.n(E),
                j = s(82132);
            class D extends i.PureComponent {
                render() {
                    const {
                        hasSubItems: e,
                        shortcutHint: t,
                        hint: s,
                        invisibleHotkey: i,
                        favourite: o,
                        theme: a = j.default,
                        size: l = r.ActionSize.Normal,
                        onKeyDown: c
                    } = this.props, u = this.props.checkable && this.props.checkboxInput ? "label" : "div";
                    return (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsxs)("tr", { ...(0, p.filterDataProps)(this.props),
                            ...(0, p.filterAriaProps)(this.props),
                            id: this.props.id,
                            className: x()(this.props.className, a.item, !this.props.noInteractive && a.interactive, this.props.hovered && a.hovered, this.props.disabled && a.disabled, this.props.active && a.active, this.props.selected && a.selected, a[l]),
                            onClick: this.props.onClick,
                            onMouseOver: this._handleMouseOver,
                            ref: this.props.reference,
                            "data-action-name": this.props.actionName,
                            title: this.props.fullLabel,
                            "aria-label": this.props.fullLabel,
                            tabIndex: this.props.tabIndex,
                            onKeyDown: c,
                            children: [void 0 !== o && (0, n.jsx)("td", {
                                className: a.favoriteActionCell,
                                children: (0, n.jsx)(y.FavoriteButton, {
                                    id: `${this.props.id}-favorite`,
                                    className: x()(a.favourite, o && a.filled),
                                    isFilled: o,
                                    onClick: this.props.onFavouriteClick,
                                    "data-role": "list-item-action"
                                })
                            }), (0, n.jsx)("td", {
                                className: x()(a.iconCell),
                                "data-icon-cell": !0,
                                children: this._icon(a)
                            }), (0, n.jsx)("td", {
                                className: a.contentCell,
                                children: (0, n.jsxs)(u, {
                                    className: a.content,
                                    style: void 0 !== this.context ? .maxItemWidth ? {
                                        maxWidth: this.context.maxItemWidth
                                    } : void 0,
                                    children: [(0, n.jsx)("span", {
                                        className: x()(a.label, this.props.checked && a.checked),
                                        "data-label": !0,
                                        children: (0, I.renderItemLabel)(this.props)
                                    }), this._toolbox(a), e && (0, n.jsx)("span", {
                                        className: a.arrowIcon,
                                        dangerouslySetInnerHTML: {
                                            __html: O()
                                        },
                                        "data-submenu-arrow": !0
                                    }), !e && t && !g.isAnyMobile && (0, n.jsx)(M.Hint, {
                                        className: x()(i && a.invisibleHotkey),
                                        text: t
                                    }), !e && !t && s && (0, n.jsx)(M.Hint, {
                                        text: s
                                    })]
                                })
                            })]
                        }), (0, n.jsx)("tr", {
                            className: a.subMenu,
                            children: (0, n.jsx)("td", {
                                children: this.props.children
                            })
                        })]
                    })
                }
                _icon(e) {
                    if (this.props.checkable) {
                        if (this.props.checkboxInput) return (0, n.jsx)(v.CheckboxInput, {
                            className: x()(e.checkboxInput),
                            checked: !!this.props.checked
                        });
                        if (this.props.checked) {
                            const t = !this.props.icon && !this.props.iconChecked,
                                s = (0, I.getCheckedIcon)(this.props, T());
                            return (0, n.jsx)("span", {
                                className: e.icon,
                                dangerouslySetInnerHTML: {
                                    __html: s
                                },
                                "data-icon-checkmark": t
                            })
                        }
                        return this.props.icon ? (0, n.jsx)("span", {
                            className: e.icon,
                            dangerouslySetInnerHTML: {
                                __html: this.props.icon
                            }
                        }) : (0, n.jsx)("span", {
                            className: e.icon
                        })
                    }
                    return this.props.icon ? (0, n.jsx)("span", {
                        className: e.icon,
                        dangerouslySetInnerHTML: {
                            __html: this.props.icon
                        }
                    }) : null
                }
                _toolbox(e) {
                    return this.props.onDelete ? (0, n.jsx)("span", {
                        className: x()(e.toolbox, this.props.showToolboxOnHover && e.showToolboxOnHover),
                        onClick: this._handleClickToolbox,
                        "data-toolbox": !0,
                        children: this._renderToolboxContent()
                    }) : null
                }
                _renderToolboxContent() {
                    return this.props.onDelete ? (0, n.jsx)(w.RemoveButton, {
                        icon: k(),
                        onClick: this.props.onDelete
                    }) : null
                }
                constructor(...e) {
                    super(...e), this._handleMouseOver = e => {
                        (0, C.isTouchEvent)(e.nativeEvent) || this.props.onMouseOver && this.props.onMouseOver()
                    }, this._handleClickToolbox = e => {
                        e.stopPropagation(), this.props.onClickToolbox && this.props.onClickToolbox()
                    }
                }
            }
            D.contextType = S.ContextMenuContext;
            const W = {
                loaderWrap: "loaderWrap-jqSiUtMd",
                big: "big-jqSiUtMd",
                loader: "loader-jqSiUtMd"
            };

            function A(e) {
                const {
                    size: t = r.ActionSize.Normal
                } = e;
                return (0, n.jsx)(D, {
                    size: t,
                    jsxLabel: (0, n.jsx)("div", {
                        className: x()(W.loaderWrap, W[t]),
                        children: (0, n.jsx)(b.Loader, {
                            className: W.loader
                        })
                    }),
                    noInteractive: !0,
                    onMouseOver: e.onMouseOver
                })
            }
            var L = s(375349),
                P = s(258551);
            const F = "accessible-JcN4DqBB",
                B = (0, i.forwardRef)(function(e, t) {
                    const {
                        className: s,
                        ...i
                    } = e, [r, o] = (0, P.useRovingTabindexElement)(t);
                    return (0, n.jsx)(D, { ...i,
                        className: x()(F, s),
                        reference: r,
                        tabIndex: o,
                        onKeyDown: function(e) {
                            if (e.target !== e.currentTarget) return;
                            const t = (0, L.hashFromEvent)(e);
                            13 !== t && 32 !== t || (e.preventDefault(), r.current instanceof HTMLElement && r.current.click())
                        },
                        "data-role": "menuitem",
                        "aria-disabled": e.disabled || void 0
                    })
                });
            var z = s(335829),
                H = s(965735);
            var U = s(14287),
                K = s(694177),
                q = s(136809),
                G = s(117746),
                V = s(658893);
            class Q extends i.PureComponent {
                componentDidMount() {
                    this.props.action.onUpdate().subscribe(this, this._updateState), this.state.subItems.length && (this._unsubscribe = this._registerSubmenu()), "new" !== this.props.viewMode && this.props.reference && (this._itemRef = this.props.reference.current)
                }
                componentDidUpdate(e, t) {
                    t.loading !== this.state.loading && this.props.onRequestUpdate ? .(), 0 === t.subItems.length && this.state.subItems.length > 0 && (this._unsubscribe = this._registerSubmenu()), t.subItems.length > 0 && 0 === this.state.subItems.length && this._unsubscribe ? .(), t.subItems !== this.state.subItems && null !== this._menuRef && this._menuRef.update()
                }
                componentWillUnmount() {
                    this.props.action.onUpdate().unsubscribe(this, this._updateState), this._unsubscribe && this._unsubscribe()
                }
                render() {
                    const e = this.context ? .current ? this.context.current === this.props.action.id : this.props.isSubMenuOpened;
                    if ("new" === this.props.viewMode) return (0, n.jsx)(z.ContextMenuListItem, { ...this.state,
                        listItemRef: this._setItemRef,
                        hasIconColumn: this.props.hasIconColumn,
                        hasSubItems: this._hasSubItems(),
                        isSubmenuOpened: e,
                        onClick: this._handleClick,
                        onMouseOver: this._handleItemMouseOver,
                        children: this._renderSubMenu(e)
                    });
                    const t = "new" === this.props.viewMode ? {} : this.props;
                    return this.state.loading ? (0, n.jsx)(A, {
                        size: this.state.size
                    }) : (0, n.jsx)(B, { ...(0, p.filterDataProps)(this.props),
                        theme: t.theme,
                        ref: t.reference ? ? this._setItemRef,
                        onClick: this._handleClick,
                        onClickToolbox: this._handleClickToolbox,
                        onMouseOver: this._handleItemMouseOver,
                        hovered: e,
                        hasSubItems: this._hasSubItems(),
                        actionName: this.state.name,
                        checkboxInput: t.checkboxInput,
                        selected: t.selected,
                        className: t.className,
                        ...this.state,
                        children: this._renderSubMenu(e)
                    })
                }
                _renderSubMenu(e) {
                    return (0, n.jsx)(V.ContextMenu, {
                        isOpened: e,
                        items: this.state.subItems,
                        position: this._calcSubMenuPos,
                        menuStatName: this.props.menuStatName,
                        parentStatName: this._getStatName(),
                        menuElementReference: this._menuElementRef,
                        onMouseOver: this.state.subItems.length ? this._handleMenuMouseOver : void 0,
                        ref: this._handleMenuRef
                    })
                }
                _setCurrentContextValue() {
                    this.state.subItems.length && this.context ? .setCurrent(this.props.action.id)
                }
                _hasSubItems() {
                    return this.state.subItems.length > 0
                }
                _trackEvent() {
                    const e = this._getStatName();
                    (0, G.trackEvent)("ContextMenuClick", this.props.menuStatName || "", e), this.props.menuStatName && this.state.statName && (0, K.shouldAffectUser)("ContextMenuTracking", q.sparseUsersTrackingCoefficient) && (0, U.trackContextMenuAction)({
                        menuName: this.props.menuStatName,
                        submenuName: this.props.parentStatName,
                        actionName: this.state.statName
                    })
                }
                _getStatName() {
                    return [this.props.parentStatName, this.state.statName].filter(e => Boolean(e)).join(".")
                }
                constructor(e) {
                    super(e), this._itemRef = null, this._menuElementRef = i.createRef(), this._menuRef = null, this._handleClick = e => {
                        e.isDefaultPrevented() || this.state.disabled || (this._hasSubItems() ? this._showSubMenu() : (this.state.doNotCloseOnClick || (0, f.globalCloseMenu)(), this.props.action.execute(), this._trackEvent(), this.props.onExecute && this.props.onExecute(this.props.action)))
                    }, this._handleClickToolbox = () => {
                        (0, f.globalCloseMenu)()
                    }, this._handleItemMouseOver = () => {
                        this._showSubMenu(), this._setCurrentContextValue()
                    }, this._handleMenuMouseOver = () => {
                        this._setCurrentContextValue()
                    }, this._showSubMenu = () => {
                        this.props.onShowSubMenu(this.props.action)
                    }, this._calcSubMenuPos = e => {
                        const t = function(e, t, s = {
                            x: 0,
                            y: 10
                        }) {
                            if (t) {
                                const {
                                    left: s,
                                    right: n,
                                    top: i
                                } = t.getBoundingClientRect(), r = document.documentElement.clientWidth, o = {
                                    x: s - e,
                                    y: i
                                }, a = {
                                    x: n,
                                    y: i
                                };
                                return (0, H.isRtl)() ? s <= e ? a : o : r - n >= e ? a : o
                            }
                            return s
                        }(e.contentWidth, this._itemRef);
                        return "new" === this.props.viewMode ? { ...t,
                            y: t.y - 6
                        } : t
                    }, this._updateState = e => {
                        this.setState(e.getState())
                    }, this._setItemRef = e => {
                        this._itemRef = e
                    }, this._handleMenuRef = e => {
                        this._menuRef = e
                    }, this._registerSubmenu = () => this.context ? .registerSubmenu(this.props.action.id, e => (0, d.ensureNotNull)(this._itemRef).contains(e) || null !== this._menuElementRef.current && this._menuElementRef.current.contains(e)), this.state = { ...this.props.action.getState()
                    }
                }
            }
            Q.contextType = m.SubmenuContext;
            var $ = s(62425);
            const X = "list-_GJF8sbu";
            class Y extends i.PureComponent {
                render() {
                    const e = (0, a.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus"),
                        t = e ? {
                            viewMode: "new",
                            hasIconColumn: (0, $.menuHasIcons)(this.props.items)
                        } : {
                            viewMode: "legacy"
                        },
                        s = this.props.items.map(e => this._item(e, t));
                    return e ? (0, n.jsx)("div", {
                        role: "treegrid",
                        className: X,
                        children: s
                    }) : (0, n.jsx)("table", {
                        children: (0, n.jsx)("tbody", {
                            children: s
                        })
                    })
                }
                static getDerivedStateFromProps(e, t) {
                    return !e.parentIsOpened && t.showSubMenuOf ? {
                        showSubMenuOf: void 0
                    } : null
                }
                _item(e, t) {
                    switch (e.type) {
                        case r.MenuItemType.Separator:
                            return "new" === t.viewMode ? (0, n.jsx)(o.DividerListItem, {
                                role: "separator"
                            }, e.id) : (0, n.jsx)(h, {
                                hint: e.getHint()
                            }, e.id);
                        case r.MenuItemType.Action:
                            const s = (0, $.getShownAction)(e);
                            return (0, n.jsx)(Q, {
                                action: s,
                                onShowSubMenu: this._handleShowSubMenu,
                                isSubMenuOpened: this.state.showSubMenuOf === s,
                                menuStatName: this.props.menuStatName,
                                parentStatName: this.props.parentStatName,
                                onRequestUpdate: this.props.onRequestUpdate,
                                ...t
                            }, s.id)
                    }
                }
                constructor(e) {
                    super(e), this._handleShowSubMenu = e => {
                        const t = e.getState();
                        this.setState({
                            showSubMenuOf: t.subItems.length ? e : void 0
                        })
                    }, this.state = {}
                }
            }
        },
        921261(e, t, s) {
            "use strict";
            s.d(t, {
                useIsomorphicLayoutEffect: () => i
            });
            var n = s(779474);

            function i(e, t) {
                ("undefined" == typeof window ? n.useEffect : n.useLayoutEffect)(e, t)
            }
        },
        454449(e, t, s) {
            "use strict";
            s.d(t, {
                KeyboardDocumentListener: () => i
            });
            var n = s(779474);
            class i extends n.PureComponent {
                componentDidMount() {
                    document.addEventListener(this.props.eventType || "keydown", this._handleKeyDown, !1)
                }
                componentWillUnmount() {
                    document.removeEventListener(this.props.eventType || "keydown", this._handleKeyDown, !1)
                }
                render() {
                    return null
                }
                constructor(...e) {
                    super(...e), this._handleKeyDown = e => {
                        e.keyCode === this.props.keyCode && this.props.handler(e)
                    }
                }
            }
        },
        566159(e, t, s) {
            "use strict";
            s.d(t, {
                MenuContext: () => n
            });
            const n = s(779474).createContext(null)
        },
        701412(e, t, s) {
            "use strict";
            s.d(t, {
                DEFAULT_MENU_THEME: () => v,
                Menu: () => g
            });
            var n = s(413274),
                i = s(779474),
                r = s(914487),
                o = s.n(r),
                a = s(826408),
                l = s(128163),
                c = s(375605),
                u = s(592055),
                h = s(468382),
                d = s(263694),
                p = s(708718),
                m = s(181281),
                f = s(86854),
                _ = s(880912),
                x = s(566159);
            const b = {
                    menuWrap: "menuWrap-lBIxIwtz",
                    glass: "glass-lBIxIwtz",
                    onGlass: "onGlass-lBIxIwtz",
                    appearing: "appearing-lBIxIwtz",
                    motionAppearFade: "motionAppearFade-lBIxIwtz",
                    motionAppearGrow: "motionAppearGrow-lBIxIwtz",
                    isMeasuring: "isMeasuring-lBIxIwtz",
                    scrollWrap: "scrollWrap-lBIxIwtz",
                    momentumBased: "momentumBased-lBIxIwtz",
                    menuBox: "menuBox-lBIxIwtz",
                    isHidden: "isHidden-lBIxIwtz"
                },
                v = b;
            class g extends i.PureComponent {
                componentDidMount() {
                    this._handleMeasure({
                        callback: this.props.onOpen
                    });
                    const {
                        customCloseDelegate: e = _.globalCloseDelegate,
                        customRemeasureDelegate: t
                    } = this.props;
                    e.subscribe(this, this._handleGlobalClose), t ? .subscribe(null, this._handleCustomRemeasureDelegate), window.addEventListener("resize", this._resize);
                    const s = null !== this.context;
                    this._hotkeys || s || (this._hotkeys = f.createGroup({
                        desc: "Popup menu"
                    }), this._hotkeys.add({
                        desc: "Close",
                        hotkey: 27,
                        handler: () => {
                            this.props.onKeyboardClose && this.props.onKeyboardClose(), this._handleGlobalClose()
                        }
                    })), this.props.repositionOnScroll && window.addEventListener("scroll", this._handleScrollOutside, {
                        capture: !0
                    })
                }
                componentDidUpdate() {
                    this._handleMeasure()
                }
                componentWillUnmount() {
                    const {
                        customCloseDelegate: e = _.globalCloseDelegate,
                        customRemeasureDelegate: t
                    } = this.props;
                    e.unsubscribe(this, this._handleGlobalClose), t ? .unsubscribe(null, this._handleCustomRemeasureDelegate), window.removeEventListener("resize", this._resize), window.removeEventListener("scroll", this._handleScrollOutside, {
                        capture: !0
                    }), this._hotkeys && (this._hotkeys.destroy(),
                        this._hotkeys = null), null !== this._raf && (cancelAnimationFrame(this._raf), this._raf = null), null !== this._scrollRaf && (cancelAnimationFrame(this._scrollRaf), this._scrollRaf = null), this._scrollTimeout && clearTimeout(this._scrollTimeout)
                }
                render() {
                    const {
                        id: e,
                        role: t,
                        "aria-label": s,
                        "aria-labelledby": i,
                        "aria-activedescendant": r,
                        "aria-hidden": a,
                        "aria-describedby": c,
                        "aria-invalid": p,
                        children: f,
                        minWidth: _,
                        theme: v = b,
                        glass: g = !0,
                        className: w,
                        maxHeight: y,
                        onMouseOver: M,
                        onMouseOut: S,
                        onKeyDown: I,
                        onFocus: R,
                        onBlur: k
                    } = this.props, {
                        appearingMenuHeight: N,
                        appearingMenuWidth: T,
                        appearingPosition: E,
                        appearingOrigin: O,
                        isMeasureValid: j
                    } = this.state, D = null !== this.context, W = {
                        "--ui-kit-menu-max-width": `${E&&E.x}px`,
                        maxWidth: "calc(100vw - var(--ui-kit-menu-max-width) - 6px)"
                    };
                    return (0, n.jsx)(x.MenuContext.Provider, {
                        value: this,
                        children: (0, n.jsxs)(d.SubmenuHandler, {
                            children: [(0, n.jsx)(l.SlotContext.Provider, {
                                value: this._manager,
                                children: (0, n.jsx)(h.GlassSurfaceContext.Consumer, {
                                    children: l => (0, n.jsx)("div", {
                                        id: e,
                                        role: t,
                                        "aria-label": s,
                                        "aria-labelledby": i,
                                        "aria-activedescendant": r,
                                        "aria-hidden": a,
                                        "aria-describedby": c,
                                        "aria-invalid": p,
                                        className: o()(w, v.menuWrap, g && !(0, u.isGlassDisabled)() && (l ? b.onGlass : b.glass), !j && v.isMeasuring, !D && b.appearing),
                                        style: {
                                            height: N,
                                            left: E && E.x,
                                            minWidth: _,
                                            position: "fixed",
                                            top: E && E.y,
                                            width: T,
                                            transformOrigin: O,
                                            ...this.props.limitMaxWidth && W
                                        },
                                        "data-name": this.props["data-name"],
                                        "data-qa-id": this.props.dataQaId,
                                        "data-tooltip-show-on-focus": this.props["data-tooltip-show-on-focus"],
                                        ref: this._handleContainerRef,
                                        onScrollCapture: this.props.onScroll,
                                        onContextMenu: m.preventDefaultForContextMenu,
                                        tabIndex: this.props.tabIndex,
                                        onMouseOver: M,
                                        onMouseOut: S,
                                        onKeyDown: I,
                                        onFocus: R,
                                        onBlur: k,
                                        children: (0, n.jsx)("div", {
                                            className: o()(v.scrollWrap, !this.props.noMomentumBasedScroll && v.momentumBased),
                                            style: {
                                                overflowY: void 0 !== N ? "scroll" : "auto",
                                                maxHeight: y
                                            },
                                            onScrollCapture: this._handleScroll,
                                            ref: this._handleScrollWrapRef,
                                            children: (0, n.jsx)(C, {
                                                className: v.menuBox,
                                                children: f
                                            })
                                        })
                                    })
                                })
                            }), (0, n.jsx)(l.Slot, {
                                reference: this._handleSlot
                            })]
                        })
                    })
                }
                update(e) {
                    e ? this._resizeForced() : this._resize()
                }
                focus(e) {
                    this._containerRef ? .focus(e)
                }
                blur() {
                    this._containerRef ? .blur()
                }
                constructor(e) {
                    super(e), this._containerRef = null, this._scrollWrapRef = null, this._raf = null, this._scrollRaf = null, this._scrollTimeout = void 0, this._manager = new c.OverlapManager, this._hotkeys = null, this._scroll = 0, this._handleContainerRef = e => {
                        this._containerRef = e, this.props.reference && ("function" == typeof this.props.reference && this.props.reference(e), "object" == typeof this.props.reference && (this.props.reference.current = e))
                    }, this._handleScrollWrapRef = e => {
                        this._scrollWrapRef = e, "function" == typeof this.props.scrollWrapReference && this.props.scrollWrapReference(e), "object" == typeof this.props.scrollWrapReference && (this.props.scrollWrapReference.current = e)
                    }, this._handleCustomRemeasureDelegate = () => {
                        this._resizeForced(), this._handleMeasure()
                    }, this._handleMeasure = ({
                        callback: e,
                        forceRecalcPosition: t
                    } = {}) => {
                        if (this.state.isMeasureValid && !t) return;
                        const {
                            position: s
                        } = this.props, n = (0, a.ensureNotNull)(this._containerRef);
                        let i = n.getBoundingClientRect();
                        const r = document.documentElement.clientHeight,
                            o = document.documentElement.clientWidth,
                            l = this.props.closeOnScrollOutsideOffset ? ? 0;
                        let c = r - 0 - l;
                        const u = i.height > c;
                        if (u) {
                            (0, a.ensureNotNull)(this._scrollWrapRef).style.overflowY = "scroll", i = n.getBoundingClientRect()
                        }
                        const {
                            width: h,
                            height: d
                        } = i, m = "function" == typeof s ? s({
                            contentWidth: h,
                            contentHeight: d,
                            availableWidth: o,
                            availableHeight: r
                        }) : s, f = m ? .indentFromWindow ? .left ? ? 0, _ = o - (m.overrideWidth ? ? h) - (m ? .indentFromWindow ? .right ? ? 0), x = (0, p.clamp)(m.x, f, Math.max(f, _)), b = (m ? .indentFromWindow ? .top ? ? 0) + l, v = r - (m.overrideHeight ? ? d) - (m ? .indentFromWindow ? .bottom ? ? 0);
                        let g = (0, p.clamp)(m.y, b, Math.max(b, v));
                        if (m.forbidCorrectYCoord && g < m.y && (c -= m.y - g, g = m.y), t && void 0 !== this.props.closeOnScrollOutsideOffset && m.y <= this.props.closeOnScrollOutsideOffset) return void this._handleGlobalClose(!0);
                        const C = m.overrideHeight ? ? (u ? c : void 0),
                            w = function(e, t) {
                                const s = (0, p.clamp)(e.x - t.x, 0, t.width),
                                    n = (0, p.clamp)(e.y - t.y, 0, t.height);
                                return `${Math.round(s)}px ${Math.round(n)}px`
                            }(m.origin ? ? m, {
                                x,
                                y: g,
                                width: m.overrideWidth ? ? h,
                                height: C ? ? d
                            });
                        this.setState({
                            appearingMenuHeight: t ? this.state.appearingMenuHeight : C,
                            appearingMenuWidth: t ? this.state.appearingMenuWidth : m.overrideWidth,
                            appearingPosition: {
                                x,
                                y: g
                            },
                            appearingOrigin: w,
                            isMeasureValid: !0
                        }, () => {
                            this.props.doNotRestorePosition || this._restoreScrollPosition(), e && e()
                        })
                    }, this._restoreScrollPosition = () => {
                        const e = (0, a.ensureNotNull)(this._scrollWrapRef);
                        e.scrollTop = this._scroll;
                        const t = document.activeElement,
                            s = (0, a.ensureNotNull)(this._containerRef);
                        if (t instanceof HTMLElement && s.contains(t) && !this._isElementFullyVisible(t, e)) try {
                            t.scrollIntoView()
                        } catch (e) {}
                    }, this._isElementFullyVisible = (e, t) => {
                        const s = e.getBoundingClientRect(),
                            n = t.getBoundingClientRect();
                        return s.top >= n.top && s.bottom <= n.bottom
                    }, this._resizeForced = () => {
                        this.setState({
                            appearingMenuHeight: void 0,
                            appearingMenuWidth: void 0,
                            appearingPosition: void 0,
                            isMeasureValid: void 0
                        })
                    }, this._resize = () => {
                        null === this._raf && (this._raf = requestAnimationFrame(() => {
                            this.setState({
                                appearingMenuHeight: void 0,
                                appearingMenuWidth: void 0,
                                appearingPosition: void 0,
                                isMeasureValid: void 0
                            }), this._raf = null
                        }))
                    }, this._handleGlobalClose = e => {
                        this.props.onClose(e)
                    }, this._handleSlot = e => {
                        this._manager.setContainer(e)
                    }, this._handleScroll = () => {
                        this._scroll = (0, a.ensureNotNull)(this._scrollWrapRef).scrollTop
                    }, this._handleScrollOutsideEnd = () => {
                        clearTimeout(this._scrollTimeout), this._scrollTimeout = setTimeout(() => {
                            this._handleMeasure({
                                forceRecalcPosition: !0
                            })
                        }, 80)
                    }, this._handleScrollOutside = e => {
                        e.target !== this._scrollWrapRef && (this._handleScrollOutsideEnd(), null === this._scrollRaf && (this._scrollRaf = requestAnimationFrame(() => {
                            this._handleMeasure({
                                forceRecalcPosition: !0
                            }), this._scrollRaf = null
                        })))
                    }, this.state = {}
                }
            }

            function C(e) {
                const t = (0, a.ensureNotNull)((0, i.useContext)(d.SubmenuContext)),
                    s = i.useRef(null);
                return (0, n.jsx)("div", {
                    ref: s,
                    className: e.className,
                    onMouseOver: function(e) {
                        if (!(null !== t.current && e.target instanceof Node && (n = e.target, s.current ? .contains(n)))) return;
                        var n;
                        t.isSubmenuNode(e.target) || t.setCurrent(null)
                    },
                    "data-qa-id": "menu-inner",
                    children: e.children
                })
            }
            g.contextType = d.SubmenuContext
        },
        397745(e, t, s) {
            "use strict";
            s.d(t, {
                CloseDelegateContext: () => r
            });
            var n = s(779474),
                i = s(880912);
            const r = n.createContext(i.globalCloseDelegate)
        },
        623253(e, t, s) {
            "use strict";
            s.d(t, {
                CheckboxInput: () => p,
                GroupedCheckboxInput: () => m
            });
            var n = s(413274),
                i = (s(779474), s(914487)),
                r = s.n(i),
                o = s(966823),
                a = s(598230),
                l = s(813588),
                c = s(715639),
                u = s(614840);
            const h = {
                    "checkbox-size": "18px",
                    "checkbox-primary-default-bg": "var(--color-container-fill-primary-neutral-extra-bold)",
                    "checkbox-primary-hover-bg": "var(--color-container-fill-primary-neutral-bold)",
                    "checkbox-primary-active-bg": "var(--color-container-fill-primary-neutral-medium)",
                    "checkbox-primary-fg": "var(--color-container-fill-quinary-inverse)",
                    "checkbox-danger-default-bg": "var(--color-container-fill-primary-danger-bold)",
                    "checkbox-danger-hover-bg": "var(--color-container-fill-primary-danger-semi-bold)",
                    "checkbox-danger-active-bg": "var(--color-container-fill-primary-danger)",
                    "checkbox-danger-fg": "var(--color-container-fill-quaternary-inverse)",
                    wrapper: "wrapper-sW87pQzK",
                    input: "input-sW87pQzK",
                    focusOutline: "focusOutline-sW87pQzK",
                    primary: "primary-sW87pQzK",
                    disabled: "disabled-sW87pQzK",
                    danger: "danger-sW87pQzK",
                    view: "view-sW87pQzK"
                },
                d = `${l.UI_LIB_DATA_QA_ID_PREFIX}checkbox-input`;

            function p(e) {
                const {
                    intent: t,
                    disabled: s,
                    className: i,
                    title: o,
                    style: l,
                    checked: p,
                    id: m,
                    tabIndex: f,
                    name: _,
                    value: x,
                    role: b,
                    onChange: v,
                    reference: g,
                    ariaRequired: C,
                    ariaDescribedby: w,
                    ariaInvalid: y,
                    dataQaId: M
                } = e, S = t ? ? a.ControlIntent.Primary;
                return (0, n.jsxs)("span", {
                    className: r()(h.wrapper, s && h.disabled, i),
                    title: o,
                    style: l,
                    "data-qa-id": M,
                    children: [(0, n.jsx)("span", {
                        className: r()(h.view, h[S]),
                        children: (0, n.jsx)(u.CheckboxViewImpl, {
                            checked: p,
                            disabled: s,
                            dataQaId: `${d}-view`
                        })
                    }), (0, n.jsx)("input", {
                        id: m,
                        tabIndex: f,
                        className: r()(h[S], h.input),
                        type: "checkbox",
                        name: _,
                        checked: !1 !== p,
                        disabled: s,
                        value: x,
                        role: b,
                        onChange: v,
                        ref: g,
                        "aria-checked": (() => {
                            switch (p) {
                                case !0:
                                    return "true";
                                case !1:
                                    return "false";
                                case "mixed":
                                    return "mixed"
                            }
                        })(),
                        "aria-required": C,
                        "aria-describedby": w,
                        "aria-invalid": y,
                        "data-qa-id": `${d}-input`,
                        ...(0, c.filterDataProps)(e)
                    }), (0, n.jsx)("div", {
                        className: h.focusOutline
                    })]
                })
            }
            const m = (0, o.makeSwitchGroupItem)(p)
        },
        668806(e, t, s) {
            "use strict";
            s.d(t, {
                useFunctionalRefObject: () => r
            });
            var n = s(779474),
                i = s(921261);

            function r(e) {
                const t = (0, n.useMemo)(() => function(e) {
                        const t = s => {
                            e(s), t.current = s
                        };
                        return t.current = null, t
                    }(e => {
                        a.current(e)
                    }), []),
                    s = (0, n.useRef)(null),
                    r = t => {
                        if (null === t) return o(s.current, t), void(s.current = null);
                        s.current !== e && (s.current = e, o(s.current, t))
                    },
                    a = (0, n.useRef)(r);
                return a.current = r, (0, i.useIsomorphicLayoutEffect)(() => {
                    if (null !== t.current) return a.current(t.current), () => a.current(null)
                }, [e]), t
            }

            function o(e, t) {
                null !== e && ("function" == typeof e ? e(t) : e.current = t)
            }
        },
        614312(e, t, s) {
            "use strict";

            function n(e, t, s, n, i) {
                function r(i) {
                    if (e > i.timeStamp) return;
                    const r = i.target;
                    void 0 !== s && null !== t && null !== r && r.ownerDocument === n && (t.contains(r) || s(i))
                }
                return i.click && n.addEventListener("click", r, !1), i.mouseDown && n.addEventListener("mousedown", r, !1),
                    i.touchEnd && n.addEventListener("touchend", r, !1), i.touchStart && n.addEventListener("touchstart", r, !1), () => {
                        n.removeEventListener("click", r, !1), n.removeEventListener("mousedown", r, !1), n.removeEventListener("touchend", r, !1), n.removeEventListener("touchstart", r, !1)
                    }
            }
            s.d(t, {
                addOutsideEventListener: () => n
            })
        },
        750644(e, t, s) {
            "use strict";
            s.d(t, {
                useOutsideEvent: () => o
            });
            var n = s(779474),
                i = s(921261),
                r = s(614312);

            function o(e) {
                const {
                    click: t,
                    mouseDown: s,
                    touchEnd: o,
                    touchStart: a,
                    handler: l,
                    reference: c
                } = e, u = (0, n.useRef)(null), h = (0, n.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, i.useIsomorphicLayoutEffect)(() => {
                    const e = {
                            click: t,
                            mouseDown: s,
                            touchEnd: o,
                            touchStart: a
                        },
                        n = c ? c.current : u.current;
                    return (0, r.addOutsideEventListener)(h.current, n, l, document, e)
                }, [t, s, o, a, l]), c || u
            }
        },
        286499(e, t, s) {
            "use strict";
            s.d(t, {
                CommonIcon: () => i
            });
            var n = s(413274);
            const i = s(779474).forwardRef((e, t) => {
                const {
                    className: s,
                    ariaLabel: i,
                    ariaLabelledby: r,
                    title: o,
                    icon: a = "",
                    ...l
                } = e, c = l, u = !(!i && !r);
                return (0, n.jsx)("span", {
                    "aria-label": i,
                    "aria-labelledby": r,
                    "aria-hidden": !u,
                    ref: t,
                    role: "img",
                    dangerouslySetInnerHTML: {
                        __html: a
                    },
                    className: s,
                    title: o,
                    ...c
                })
            })
        },
        867481(e, t, s) {
            "use strict";
            s.d(t, {
                Icon: () => i
            });
            var n = s(413274);
            const i = s(779474).forwardRef((e, t) => {
                const {
                    icon: s = "",
                    title: i,
                    ariaLabel: r,
                    ariaLabelledby: o,
                    ariaHidden: a,
                    ...l
                } = e, c = !!(i || r || o);
                return (0, n.jsx)("span", {
                    role: "img",
                    ...l,
                    ref: t,
                    "aria-label": r,
                    "aria-labelledby": o,
                    "aria-hidden": a || !c,
                    title: i,
                    dangerouslySetInnerHTML: {
                        __html: s
                    }
                })
            })
        },
        263694(e, t, s) {
            "use strict";
            s.d(t, {
                SubmenuContext: () => r,
                SubmenuHandler: () => o
            });
            var n = s(413274),
                i = s(779474);
            const r = i.createContext(null);

            function o(e) {
                const [t, s] = (0, i.useState)(null), o = (0, i.useRef)(null), a = (0, i.useRef)(new Map);
                return (0, i.useEffect)(() => () => {
                    null !== o.current && clearTimeout(o.current)
                }, []), (0, n.jsx)(r.Provider, {
                    value: {
                        current: t,
                        setCurrent: function(e) {
                            null !== o.current && (clearTimeout(o.current), o.current = null);
                            null === t ? s(e) : o.current = setTimeout(() => {
                                o.current = null, s(e)
                            }, 100)
                        },
                        registerSubmenu: function(e, t) {
                            return a.current.set(e, t), () => {
                                a.current.delete(e)
                            }
                        },
                        isSubmenuNode: function(e) {
                            return Array.from(a.current.values()).some(t => t(e))
                        }
                    },
                    children: e.children
                })
            }
        },
        811757(e, t, s) {
            "use strict";
            s.d(t, {
                TitlePopoverItem: () => u,
                TitlePopoverItemVariant: () => c
            });
            var n = s(413274),
                i = s(779474),
                r = s(356735),
                o = s(575702),
                a = s(362330),
                l = s(59821),
                c = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e
                }({});

            function u(e) {
                const {
                    id: t,
                    role: s,
                    leftSlot: c,
                    title: u,
                    onClick: h,
                    ariaLabel: d,
                    rightSlot: p,
                    rightSlotAriaLabelledby: m,
                    popoverItemButtonRef: f,
                    variant: _,
                    ariaControls: x,
                    titleId: b,
                    wrappable: v,
                    wrapped: g,
                    dataQaId: C
                } = e, {
                    onKeyDown: w
                } = (0, a.useHorizontalMenuKeyboardNavigation)(), [y, M] = (0, i.useState)([]), S = (0, l.useWrappedIntoContextActionsContext)(p, M), I = (0, l.useWrappedIntoContextActionsContext)(u, M);
                return (0, n.jsx)(o.TitleListItem, {
                    id: t,
                    role: s,
                    leftSlot: c,
                    title: I,
                    onClick: h,
                    ariaLabel: d,
                    rightSlot: S,
                    rightSlotAriaLabelledby: m,
                    listItemButtonRef: f,
                    variant: _,
                    ariaControls: x,
                    titleId: b,
                    wrapped: v ? g : void 0,
                    dataQaId: C,
                    onKeyDown: w,
                    nestedListsAriaOwns: y.length > 0 ? y.join(" ") : void 0,
                    nestedListAriaHidden: 0 === y.length,
                    [r.DATA_IS_POPOVER_ITEM_BUTTON]: v || h || p ? "true" : void 0
                })
            }
        },
        5151(e, t, s) {
            "use strict";
            s.d(t, {
                Portal: () => u,
                PortalContext: () => h
            });
            var n = s(413274),
                i = s(779474),
                r = s(214041),
                o = s(528761),
                a = s(375605),
                l = s(435920),
                c = s(128163);
            class u extends i.PureComponent {
                componentWillUnmount() {
                    this._manager().removeWindow(this._uuid)
                }
                render() {
                    const e = this._manager().ensureWindow(this._uuid, this.props.layerOptions);
                    e.style.top = this.props.top || "", e.style.bottom = this.props.bottom || "", e.style.left = this.props.left || "", e.style.right = this.props.right || "", e.style.pointerEvents = this.props.pointerEvents || "";
                    const t = this.props.className;
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)), this.props.shouldTrapFocus && !e.hasAttribute(l.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(l.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), r.createPortal((0, n.jsx)(h.Provider, {
                        value: this,
                        children: this.props.children
                    }), e)
                }
                moveToTop() {
                    this._manager().moveToTop(this._uuid)
                }
                _manager() {
                    return null === this.context ? (0, a.getRootOverlapManager)() : this.context
                }
                constructor(...e) {
                    super(...e), this._uuid = (0, o.nanoid)()
                }
            }
            u.contextType = c.SlotContext;
            const h = i.createContext(null)
        },
        128163(e, t, s) {
            "use strict";
            s.d(t, {
                Slot: () => r,
                SlotContext: () => o
            });
            var n = s(413274),
                i = s(779474);
            class r extends i.Component {
                shouldComponentUpdate() {
                    return !1
                }
                render() {
                    return (0, n.jsx)("div", {
                        style: {
                            position: "fixed",
                            zIndex: 150,
                            left: 0,
                            top: 0
                        },
                        ref: this.props.reference
                    })
                }
            }
            const o = i.createContext(null)
        },
        715639(e, t, s) {
            "use strict";

            function n(e) {
                return r(e, o)
            }

            function i(e) {
                return r(e, a)
            }

            function r(e, t) {
                const s = Object.entries(e).filter(t),
                    n = {};
                for (const [e, t] of s) n[e] = t;
                return n
            }

            function o(e) {
                const [t, s] = e;
                return 0 === t.indexOf("data-") && "string" == typeof s
            }

            function a(e) {
                return 0 === e[0].indexOf("aria-")
            }

            function l(e, t) {
                const s = n(e);
                return t && (s["data-qa-id"] = t), s
            }
            s.d(t, {
                filterAriaProps: () => i,
                filterCheckedDataProps: () => l,
                filterDataProps: () => n,
                filterProps: () => r,
                isAriaAttribute: () => a,
                isDataAttribute: () => o
            })
        },
        468382(e, t, s) {
            "use strict";
            s.d(t, {
                GlassSurfaceContext: () => n
            });
            const n = (0, s(779474).createContext)(!1)
        },
        375605(e, t, s) {
            "use strict";
            s.d(t, {
                OverlapManager: () => o,
                getRootOverlapManager: () => l
            });
            var n = s(435920),
                i = s(826408);
            class r {
                add(e) {
                    this._storage.push(e)
                }
                remove(e) {
                    this._storage = this._storage.filter(t => e !== t)
                }
                has(e) {
                    return this._storage.includes(e)
                }
                getItems() {
                    return this._storage
                }
                constructor() {
                    this._storage = []
                }
            }
            class o {
                setContainer(e) {
                    const t = this._container,
                        s = null === e ? this._document.createDocumentFragment() : e;
                    ! function(e, t) {
                        Array.from(e.childNodes).forEach(e => {
                            e.nodeType === Node.ELEMENT_NODE && t.appendChild(e)
                        })
                    }(t, s), this._container = s
                }
                registerWindow(e) {
                    this._storage.has(e) || this._storage.add(e)
                }
                ensureWindow(e, t = {
                    position: "fixed",
                    direction: "normal"
                }) {
                    const s = this._windows.get(e);
                    if (void 0 !== s) return s;
                    this.registerWindow(e);
                    const n = this._document.createElement("div");
                    if (n.style.position = t.position, n.style.zIndex = this._index.toString(), n.dataset.id = e, void 0 !== t.index) {
                        const e = this._container.childNodes.length;
                        if (t.index >= e) this._container.appendChild(n);
                        else if (t.index <= 0) this._container.insertBefore(n, this._container.firstChild);
                        else {
                            const e = this._container.childNodes[t.index];
                            this._container.insertBefore(n, e)
                        }
                    } else "reverse" === t.direction ? this._container.insertBefore(n, this._container.firstChild) : this._container.appendChild(n);
                    return this._windows.set(e, n), ++this._index, n
                }
                unregisterWindow(e) {
                    this._storage.remove(e);
                    const t = this._windows.get(e);
                    void 0 !== t && (null !== t.parentElement && t.parentElement.removeChild(t), this._windows.delete(e))
                }
                getZindex(e) {
                    const t = this.ensureWindow(e);
                    return parseInt(t.style.zIndex || "0")
                }
                moveLastWindowToTop() {
                    const e = this._storage.getItems(),
                        t = e[e.length - 1];
                    t && this.moveToTop(t)
                }
                moveToTop(e) {
                    if (this.getZindex(e) !== this._index) {
                        const t = this.ensureWindow(e);
                        this._windows.forEach((e, s) => {
                            e.hasAttribute(n.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(n.FOCUS_TRAP_DATA_ATTRIBUTE, e === t ? "true" : "false")
                        }), t.style.zIndex = (++this._index).toString()
                    }
                }
                removeWindow(e) {
                    this.unregisterWindow(e)
                }
                constructor(e = document) {
                    this._storage = new r, this._windows = new Map, this._index = 0, this._document = e, this._container = e.createDocumentFragment()
                }
            }
            const a = new WeakMap;

            function l(e = document) {
                const t = e.getElementById("overlap-manager-root");
                if (null !== t) return (0, i.ensureDefined)(a.get(t)); {
                    const t = new o(e),
                        s = function(e) {
                            const t = e.createElement("div");
                            return t.style.position = "absolute", t.style.zIndex = 150..toString(), t.style.top = "0px", t.style.left = "0px", t.id = "overlap-manager-root", t.dataset.qaId = "overlap-manager-root", t
                        }(e);
                    return a.set(s, t), t.setContainer(s), e.body.appendChild(s), t
                }
            }
        },
        256713(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 16" width="10" height="16"><path d="M.6 1.4l1.4-1.4 8 8-8 8-1.4-1.4 6.389-6.532-6.389-6.668z"/></svg>'
        }
    }
]);