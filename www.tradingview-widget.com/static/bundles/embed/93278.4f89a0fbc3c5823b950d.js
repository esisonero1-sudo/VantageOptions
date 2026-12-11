"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [37769, 93278], {
        45537(e, t, n) {
            n.d(t, {
                default: () => o
            });
            const o = {
                "tablet-small-breakpoint": "(max-width: 440px)",
                item: "item-Mi0_t5uN",
                hovered: "hovered-Mi0_t5uN",
                isDisabled: "isDisabled-Mi0_t5uN",
                isActive: "isActive-Mi0_t5uN",
                shortcut: "shortcut-Mi0_t5uN",
                toolbox: "toolbox-Mi0_t5uN",
                withIcon: "withIcon-Mi0_t5uN",
                "round-icon": "round-icon-Mi0_t5uN",
                icon: "icon-Mi0_t5uN",
                startSlot: "startSlot-Mi0_t5uN",
                labelRow: "labelRow-Mi0_t5uN",
                label: "label-Mi0_t5uN",
                showOnHover: "showOnHover-Mi0_t5uN",
                "disclosure-item-circle-logo": "disclosure-item-circle-logo-Mi0_t5uN",
                showOnFocus: "showOnFocus-Mi0_t5uN"
            }
        },
        566159(e, t, n) {
            n.d(t, {
                MenuContext: () => o
            });
            const o = n(779474).createContext(null)
        },
        701412(e, t, n) {
            n.d(t, {
                DEFAULT_MENU_THEME: () => C,
                Menu: () => _
            });
            var o = n(413274),
                i = n(779474),
                r = n(914487),
                l = n.n(r),
                s = n(826408),
                a = n(128163),
                c = n(375605),
                u = n(592055),
                d = n(468382),
                h = n(263694),
                p = n(708718),
                f = n(181281),
                m = n(86854),
                g = n(880912),
                b = n(566159);
            const v = {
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
                C = 94819 != n.j ? v : null;
            class _ extends i.PureComponent {
                componentDidMount() {
                    this._handleMeasure({
                        callback: this.props.onOpen
                    });
                    const {
                        customCloseDelegate: e = g.globalCloseDelegate,
                        customRemeasureDelegate: t
                    } = this.props;
                    e.subscribe(this, this._handleGlobalClose), t ? .subscribe(null, this._handleCustomRemeasureDelegate), window.addEventListener("resize", this._resize);
                    const n = null !== this.context;
                    this._hotkeys || n || (this._hotkeys = m.createGroup({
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
                        customCloseDelegate: e = g.globalCloseDelegate,
                        customRemeasureDelegate: t
                    } = this.props;
                    e.unsubscribe(this, this._handleGlobalClose), t ? .unsubscribe(null, this._handleCustomRemeasureDelegate), window.removeEventListener("resize", this._resize), window.removeEventListener("scroll", this._handleScrollOutside, {
                        capture: !0
                    }), this._hotkeys && (this._hotkeys.destroy(), this._hotkeys = null), null !== this._raf && (cancelAnimationFrame(this._raf), this._raf = null), null !== this._scrollRaf && (cancelAnimationFrame(this._scrollRaf), this._scrollRaf = null), this._scrollTimeout && clearTimeout(this._scrollTimeout)
                }
                render() {
                    const {
                        id: e,
                        role: t,
                        "aria-label": n,
                        "aria-labelledby": i,
                        "aria-activedescendant": r,
                        "aria-hidden": s,
                        "aria-describedby": c,
                        "aria-invalid": p,
                        children: m,
                        minWidth: g,
                        theme: C = v,
                        glass: _ = !0,
                        className: y,
                        maxHeight: M,
                        onMouseOver: S,
                        onMouseOut: w,
                        onKeyDown: R,
                        onFocus: E,
                        onBlur: N
                    } = this.props, {
                        appearingMenuHeight: O,
                        appearingMenuWidth: L,
                        appearingPosition: I,
                        appearingOrigin: T,
                        isMeasureValid: k
                    } = this.state, H = null !== this.context, z = {
                        "--ui-kit-menu-max-width": `${I&&I.x}px`,
                        maxWidth: "calc(100vw - var(--ui-kit-menu-max-width) - 6px)"
                    };
                    return (0, o.jsx)(b.MenuContext.Provider, {
                        value: this,
                        children: (0, o.jsxs)(h.SubmenuHandler, {
                            children: [(0, o.jsx)(a.SlotContext.Provider, {
                                value: this._manager,
                                children: (0, o.jsx)(d.GlassSurfaceContext.Consumer, {
                                    children: a => (0, o.jsx)("div", {
                                        id: e,
                                        role: t,
                                        "aria-label": n,
                                        "aria-labelledby": i,
                                        "aria-activedescendant": r,
                                        "aria-hidden": s,
                                        "aria-describedby": c,
                                        "aria-invalid": p,
                                        className: l()(y, C.menuWrap, _ && !(0, u.isGlassDisabled)() && (a ? v.onGlass : v.glass), !k && C.isMeasuring, !H && v.appearing),
                                        style: {
                                            height: O,
                                            left: I && I.x,
                                            minWidth: g,
                                            position: "fixed",
                                            top: I && I.y,
                                            width: L,
                                            transformOrigin: T,
                                            ...this.props.limitMaxWidth && z
                                        },
                                        "data-name": this.props["data-name"],
                                        "data-qa-id": this.props.dataQaId,
                                        "data-tooltip-show-on-focus": this.props["data-tooltip-show-on-focus"],
                                        ref: this._handleContainerRef,
                                        onScrollCapture: this.props.onScroll,
                                        onContextMenu: f.preventDefaultForContextMenu,
                                        tabIndex: this.props.tabIndex,
                                        onMouseOver: S,
                                        onMouseOut: w,
                                        onKeyDown: R,
                                        onFocus: E,
                                        onBlur: N,
                                        children: (0, o.jsx)("div", {
                                            className: l()(C.scrollWrap, !this.props.noMomentumBasedScroll && C.momentumBased),
                                            style: {
                                                overflowY: void 0 !== O ? "scroll" : "auto",
                                                maxHeight: M
                                            },
                                            onScrollCapture: this._handleScroll,
                                            ref: this._handleScrollWrapRef,
                                            children: (0, o.jsx)(x, {
                                                className: C.menuBox,
                                                children: m
                                            })
                                        })
                                    })
                                })
                            }), (0, o.jsx)(a.Slot, {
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
                            position: n
                        } = this.props, o = (0, s.ensureNotNull)(this._containerRef);
                        let i = o.getBoundingClientRect();
                        const r = document.documentElement.clientHeight,
                            l = document.documentElement.clientWidth,
                            a = this.props.closeOnScrollOutsideOffset ? ? 0;
                        let c = r - 0 - a;
                        const u = i.height > c;
                        if (u) {
                            (0, s.ensureNotNull)(this._scrollWrapRef).style.overflowY = "scroll",
                                i = o.getBoundingClientRect()
                        }
                        const {
                            width: d,
                            height: h
                        } = i, f = "function" == typeof n ? n({
                            contentWidth: d,
                            contentHeight: h,
                            availableWidth: l,
                            availableHeight: r
                        }) : n, m = f ? .indentFromWindow ? .left ? ? 0, g = l - (f.overrideWidth ? ? d) - (f ? .indentFromWindow ? .right ? ? 0), b = (0, p.clamp)(f.x, m, Math.max(m, g)), v = (f ? .indentFromWindow ? .top ? ? 0) + a, C = r - (f.overrideHeight ? ? h) - (f ? .indentFromWindow ? .bottom ? ? 0);
                        let _ = (0, p.clamp)(f.y, v, Math.max(v, C));
                        if (f.forbidCorrectYCoord && _ < f.y && (c -= f.y - _, _ = f.y), t && void 0 !== this.props.closeOnScrollOutsideOffset && f.y <= this.props.closeOnScrollOutsideOffset) return void this._handleGlobalClose(!0);
                        const x = f.overrideHeight ? ? (u ? c : void 0),
                            y = function(e, t) {
                                const n = (0, p.clamp)(e.x - t.x, 0, t.width),
                                    o = (0, p.clamp)(e.y - t.y, 0, t.height);
                                return `${Math.round(n)}px ${Math.round(o)}px`
                            }(f.origin ? ? f, {
                                x: b,
                                y: _,
                                width: f.overrideWidth ? ? d,
                                height: x ? ? h
                            });
                        this.setState({
                            appearingMenuHeight: t ? this.state.appearingMenuHeight : x,
                            appearingMenuWidth: t ? this.state.appearingMenuWidth : f.overrideWidth,
                            appearingPosition: {
                                x: b,
                                y: _
                            },
                            appearingOrigin: y,
                            isMeasureValid: !0
                        }, () => {
                            this.props.doNotRestorePosition || this._restoreScrollPosition(), e && e()
                        })
                    }, this._restoreScrollPosition = () => {
                        const e = (0, s.ensureNotNull)(this._scrollWrapRef);
                        e.scrollTop = this._scroll;
                        const t = document.activeElement,
                            n = (0, s.ensureNotNull)(this._containerRef);
                        if (t instanceof HTMLElement && n.contains(t) && !this._isElementFullyVisible(t, e)) try {
                            t.scrollIntoView()
                        } catch (e) {}
                    }, this._isElementFullyVisible = (e, t) => {
                        const n = e.getBoundingClientRect(),
                            o = t.getBoundingClientRect();
                        return n.top >= o.top && n.bottom <= o.bottom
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
                        this._scroll = (0, s.ensureNotNull)(this._scrollWrapRef).scrollTop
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

            function x(e) {
                const t = (0, s.ensureNotNull)((0, i.useContext)(h.SubmenuContext)),
                    n = i.useRef(null);
                return (0, o.jsx)("div", {
                    ref: n,
                    className: e.className,
                    onMouseOver: function(e) {
                        if (!(null !== t.current && e.target instanceof Node && (o = e.target, n.current ? .contains(o)))) return;
                        var o;
                        t.isSubmenuNode(e.target) || t.setCurrent(null)
                    },
                    "data-qa-id": "menu-inner",
                    children: e.children
                })
            }
            _.contextType = h.SubmenuContext
        },
        820619(e, t, n) {
            n.d(t, {
                DEFAULT_POPUP_MENU_ITEM_THEME: () => h,
                PopupMenuItem: () => f
            });
            var o = n(413274),
                i = n(779474),
                r = n(914487),
                l = n.n(r),
                s = n(950505),
                a = n(691266),
                c = n(752033),
                u = n(880912),
                d = n(45537);
            const h = 79795 == n.j ? d.default : null;

            function p(e) {
                e.stopPropagation()
            }

            function f(e) {
                const {
                    id: t,
                    role: n,
                    className: r,
                    title: h,
                    labelRowClassName: f,
                    labelClassName: m,
                    toolboxClassName: g,
                    shortcut: b,
                    forceShowShortcuts: v,
                    icon: C,
                    iconClassname: _,
                    isActive: x,
                    isDisabled: y,
                    isHovered: M,
                    appearAsDisabled: S,
                    label: w,
                    link: R,
                    showToolboxOnHover: E,
                    showToolboxOnFocus: N,
                    target: O,
                    rel: L,
                    toolbox: I,
                    toolboxRole: T,
                    reference: k,
                    onMouseOut: H,
                    onMouseOver: z,
                    onKeyDown: A,
                    suppressToolboxClick: W = !0,
                    theme: D = d.default,
                    tabIndex: P,
                    tagName: B,
                    renderComponent: F,
                    roundedIcon: j,
                    iconAriaProps: K,
                    circleLogo: U,
                    dontClosePopup: X,
                    onClick: V,
                    onClickArg: G,
                    onContextMenu: q,
                    onMouseUp: Q,
                    startSlot: $,
                    dataQaId: Y,
                    ...J
                } = e, Z = (0, i.useRef)(null), ee = (0, i.useMemo)(() => function(e) {
                    function t(t) {
                        const {
                            reference: n,
                            ...i
                        } = t, r = e ? ? (i.href ? "a" : "div"), l = "a" === r ? i : function(e) {
                            const {
                                download: t,
                                href: n,
                                hrefLang: o,
                                media: i,
                                ping: r,
                                rel: l,
                                target: s,
                                type: a,
                                referrerPolicy: c,
                                ...u
                            } = e;
                            return u
                        }(i);
                        return (0, o.jsx)(r, { ...l,
                            ref: n
                        })
                    }
                    return t.displayName = `DefaultComponent(${e})`, t
                }(B), [B]), te = F ? ? ee;
                return (0, o.jsxs)(te, { ...J,
                    id: t,
                    role: n,
                    className: l()(r, D.item, C && D.withIcon, {
                        [D.isActive]: x,
                        [D.isDisabled]: y || S,
                        [D.hovered]: M
                    }),
                    title: h,
                    href: R,
                    target: O,
                    rel: L,
                    reference: function(e) {
                        Z.current = e, "function" == typeof k && k(e);
                        "object" == typeof k && (k.current = e)
                    },
                    onClick: function(e) {
                        if (y) return;
                        V && V(G, e);
                        X || (e.currentTarget.dispatchEvent(new CustomEvent("popup-menu-close-event", {
                            bubbles: !0,
                            detail: {
                                clickType: (0, c.isKeyboardClick)(e) ? "keyboard" : "mouse"
                            }
                        })), (0, u.globalCloseMenu)())
                    },
                    onContextMenu: q,
                    onMouseUp: Q,
                    onMouseOver: z,
                    onMouseOut: H,
                    onKeyDown: A,
                    tabIndex: P,
                    "data-qa-id": Y,
                    children: [U && (0, o.jsx)(s.CircleLogo, { ...K,
                        className: d.default["disclosure-item-circle-logo"],
                        size: a.CircleLogoSize.XXXSmall,
                        logoUrl: U.logoUrl,
                        placeholderLetter: "placeholderLetter" in U ? U.placeholderLetter : void 0
                    }), $ && (0, o.jsx)("span", {
                        className: D.startSlot,
                        children: $
                    }), C && (0, o.jsx)("span", {
                        "aria-label": K && K["aria-label"],
                        "aria-hidden": K && Boolean(K["aria-hidden"]),
                        className: l()(D.icon, j && d.default["round-icon"], _),
                        dangerouslySetInnerHTML: {
                            __html: C
                        }
                    }), (0, o.jsx)("span", {
                        className: l()(D.labelRow, f),
                        children: (0, o.jsx)("span", {
                            className: l()(D.label, m),
                            children: w
                        })
                    }), (void 0 !== b || v) && (0, o.jsx)("span", {
                        className: D.shortcut,
                        children: (ne = b, ne && ne.split("+").join(" + "))
                    }), void 0 !== I && (0, o.jsx)("span", {
                        role: T,
                        onClick: W ? p : void 0,
                        className: l()(g, D.toolbox, {
                            [D.showOnHover]: E,
                            [D.showOnFocus]: N
                        }),
                        children: I
                    })]
                });
                var ne
            }
        },
        397745(e, t, n) {
            n.d(t, {
                CloseDelegateContext: () => r
            });
            var o = n(779474),
                i = n(880912);
            const r = o.createContext(i.globalCloseDelegate)
        },
        737769(e, t, n) {
            n.d(t, {
                PopupMenu: () => p
            });
            var o = n(413274),
                i = n(779474),
                r = n(214041),
                l = n(928132),
                s = n(5151),
                a = n(750644),
                c = n(661736),
                u = n(701412),
                d = n(397745);
            const h = i.createContext(void 0);

            function p(e) {
                const {
                    controller: t,
                    children: n,
                    isOpened: p,
                    closeOnClickOutside: f = !0,
                    doNotCloseOn: m,
                    onClickOutside: g,
                    onClose: b,
                    onKeyboardClose: v,
                    dataQaId: C = "popup-menu-container",
                    closeOnScrollOutsideOffset: _,
                    ...x
                } = e, y = (0, i.useContext)(d.CloseDelegateContext), M = i.useContext(c.MenuWidthContext), S = (0, i.useContext)(h), w = (0, a.useOutsideEvent)({
                    handler: function(e) {
                        g && g(e);
                        if (!f) return;
                        const t = (0, l.default)(m) ? m() : null == m ? [] : [m];
                        if (t.length > 0 && e.target instanceof Node)
                            for (const n of t) {
                                const t = r.findDOMNode(n);
                                if (t instanceof Node && t.contains(e.target)) return
                            }
                        b()
                    },
                    mouseDown: !0,
                    touchStart: !0
                });
                return p ? (0, o.jsx)(s.Portal, {
                    top: "0",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    pointerEvents: "none",
                    children: (0, o.jsx)("span", {
                        ref: w,
                        style: {
                            pointerEvents: "auto"
                        },
                        children: (0, o.jsx)(u.Menu, { ...x,
                            onClose: b,
                            onKeyboardClose: v,
                            onScroll: function(t) {
                                const {
                                    onScroll: n
                                } = e;
                                n && n(t)
                            },
                            customCloseDelegate: y,
                            customRemeasureDelegate: S,
                            ref: t,
                            dataQaId: C,
                            limitMaxWidth: M.setMenuMaxWidth,
                            "data-tooltip-show-on-focus": "true",
                            closeOnScrollOutsideOffset: _,
                            children: n
                        })
                    })
                }) : null
            }
        },
        950505(e, t, n) {
            n.d(t, {
                CircleLogo: () => a,
                hiddenCircleLogoClass: () => s
            });
            var o = n(413274),
                i = n(779474),
                r = n(691266),
                l = n(743694);
            const s = n(799895).default.hidden;

            function a(e) {
                const t = (0, l.isCircleLogoWithUrlProps)(e),
                    [n, s] = (0, i.useState)(r.CircleLogoLifeCycle.Pre),
                    a = (0, i.useRef)(null),
                    c = (0, l.getStyleClasses)(e.size, n, e.className),
                    u = e.alt ? ? e.title ? ? "",
                    d = t ? u[0] : e.placeholderLetter;
                return (0, i.useEffect)(() => s(a.current ? .complete ? ? !t ? r.CircleLogoLifeCycle.Complete : r.CircleLogoLifeCycle.Loading), [t]), t && n !== r.CircleLogoLifeCycle.Error ? (0, o.jsx)("img", {
                    ref: a,
                    className: c,
                    crossOrigin: "",
                    src: e.logoUrl,
                    alt: u,
                    title: e.title,
                    loading: e.loading,
                    onLoad: () => s(r.CircleLogoLifeCycle.Complete),
                    onError: () => s(r.CircleLogoLifeCycle.Error),
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }) : (0, o.jsx)("span", {
                    className: c,
                    title: e.title,
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"],
                    children: d
                })
            }
        },
        691266(e, t, n) {
            n.d(t, {
                CircleLogoLifeCycle: () => i,
                CircleLogoSize: () => o
            });
            var o = function(e) {
                    return e.XXCeptionallySmallDoNotUse_BRV1023 = "xxceptionallysmalldonotusebrv1023", e.XXXXSmall = "xxxxsmall", e.XXXSmall = "xxxsmall", e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e.XXXLarge = "xxxlarge", e
                }({}),
                i = function(e) {
                    return e[e.Pre = 0] = "Pre", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e
                }({})
        },
        743694(e, t, n) {
            n.d(t, {
                getStyleClasses: () => a,
                isCircleLogoWithUrlProps: () => c
            });
            var o = n(914487),
                i = n.n(o),
                r = n(689755),
                l = n(691266),
                s = n(799895);

            function a(e, t = l.CircleLogoLifeCycle.Complete, n) {
                return i()(s.default.logo, s.default[e], n, t === l.CircleLogoLifeCycle.Pre || t === l.CircleLogoLifeCycle.Loading ? i()(r.skeletonTheme.wrapper, s.default.skeleton) : s.default.letter, t === l.CircleLogoLifeCycle.Loading && r.skeletonTheme.animated)
            }

            function c(e) {
                return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
            }
        },
        297018(e, t, n) {
            n.d(t, {
                useIsFirstRender: () => i,
                useIsNonFirstRender: () => r
            });
            var o = n(779474);

            function i() {
                const [e, t] = (0, o.useState)(!0);
                return (0, o.useEffect)(() => {
                    t(!1)
                }, []), e
            }

            function r() {
                return !i()
            }
        },
        209082(e, t, n) {
            n.d(t, {
                useComposedKeyboardActionHandlers: () => a,
                useKeyboardActionHandler: () => s,
                useKeyboardActivate: () => u,
                useKeyboardClose: () => h,
                useKeyboardEventHandler: () => c,
                useKeyboardOpen: () => p,
                useKeyboardToggle: () => d
            });
            var o = n(779474),
                i = n(732630),
                r = n(375349);
            const l = () => !0;

            function s(e, t, n = l, r) {
                return (0, o.useCallback)(o => {
                    if (r) {
                        if (r === i.TabsOrientation.Horizontal && (40 === o || 38 === o)) return;
                        if (r === i.TabsOrientation.Vertical && (37 === o || 39 === o)) return
                    }
                    const l = e.map(e => "function" == typeof e ? e() : e);
                    return !(!n(o) || !l.includes(o)) && (t(o), !0)
                }, [...e, t, n])
            }

            function a(...e) {
                return (0, o.useCallback)(t => {
                    for (const n of e)
                        if (n(t)) return !0;
                    return !1
                }, [...e])
            }

            function c(e, t = !0, n = !1) {
                const i = a(...e);
                return (0, o.useCallback)(e => {
                    const o = i((0, r.hashFromEvent)(e));
                    o && t && e.preventDefault(), o && n && e.stopPropagation()
                }, [i])
            }

            function u(e, t) {
                return s([13, 32], t, (0, o.useCallback)(() => !e, [e]))
            }

            function d(e, t = !0) {
                return s([13, 32], e, function(e) {
                    if (13 === e) return t;
                    return !0
                })
            }

            function h(e, t) {
                return s([9, (0, o.useCallback)(() => r.Modifiers.Shift + 9, []), 27], t, (0, o.useCallback)(() => e, [e]))
            }

            function p(e, t) {
                return s([40, 38], t, (0, o.useCallback)(() => !e, [e]))
            }
        },
        3378(e, t, n) {
            n.d(t, {
                ItemsNavigationAction: () => r,
                useItemsKeyboardNavigation: () => s
            });
            var o = n(779474),
                i = n(209082),
                r = function(e) {
                    return e.Next = "next", e.Previous = "previous", e.First = "first", e.Last = "last", e
                }({});

            function l(e, t) {
                return e >= 0 ? e % t : (t - Math.abs(e) % t) % t
            }

            function s(e, t, n, r, s, a, c = {}, u, d) {
                const h = (0, o.useCallback)(e => {
                        const t = n.findIndex(r);
                        if (t === n.length - 1 && !a) return void(u ? .onFailNext && u.onFailNext(e));
                        const o = l(t + 1, n.length);
                        s && s(n[o], "next")
                    }, [n, r, s, a]),
                    p = (0, o.useCallback)(e => {
                        const t = n.findIndex(r);
                        if (0 === t && !a) return void(u ? .onFailPrev && u.onFailPrev(e));
                        const o = l(t - 1, n.length);
                        s && s(n[o], "previous")
                    }, [n, r, s, a]),
                    f = (0, o.useCallback)(() => {
                        s && s(n[0], "first")
                    }, [s, n]),
                    m = (0, o.useCallback)(() => {
                        s && s(n[n.length - 1], "last")
                    }, [s, n]),
                    g = (0, o.useMemo)(() => (e => ({
                        next: [40, () => e() ? 37 : 39],
                        previous: [38, () => e() ? 39 : 37],
                        first: [33, () => e() ? 35 : 36],
                        last: [34, () => e() ? 36 : 35]
                    }))(t), [t]),
                    {
                        next: b = g.next,
                        previous: v = g.previous,
                        first: C = g.first,
                        last: _ = g.last
                    } = c;
                return (0, i.useComposedKeyboardActionHandlers)((0, i.useKeyboardActionHandler)(b, h, d ? .next ? ? (() => !0), e), (0, i.useKeyboardActionHandler)(v, p, d ? .previous ? ? (() => !0), e), (0, i.useKeyboardActionHandler)(C, f, () => !0, e), (0, i.useKeyboardActionHandler)(_, m, () => !0, e))
            }
        },
        614312(e, t, n) {
            function o(e, t, n, o, i) {
                function r(i) {
                    if (e > i.timeStamp) return;
                    const r = i.target;
                    void 0 !== n && null !== t && null !== r && r.ownerDocument === o && (t.contains(r) || n(i))
                }
                return i.click && o.addEventListener("click", r, !1), i.mouseDown && o.addEventListener("mousedown", r, !1), i.touchEnd && o.addEventListener("touchend", r, !1), i.touchStart && o.addEventListener("touchstart", r, !1), () => {
                    o.removeEventListener("click", r, !1), o.removeEventListener("mousedown", r, !1), o.removeEventListener("touchend", r, !1), o.removeEventListener("touchstart", r, !1)
                }
            }
            n.d(t, {
                addOutsideEventListener: () => o
            })
        },
        750644(e, t, n) {
            n.d(t, {
                useOutsideEvent: () => l
            });
            var o = n(779474),
                i = n(921261),
                r = n(614312);

            function l(e) {
                const {
                    click: t,
                    mouseDown: n,
                    touchEnd: l,
                    touchStart: s,
                    handler: a,
                    reference: c
                } = e, u = (0, o.useRef)(null), d = (0, o.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, i.useIsomorphicLayoutEffect)(() => {
                    const e = {
                            click: t,
                            mouseDown: n,
                            touchEnd: l,
                            touchStart: s
                        },
                        o = c ? c.current : u.current;
                    return (0, r.addOutsideEventListener)(d.current, o, a, document, e)
                }, [t, n, l, s, a]), c || u
            }
        },
        628904(e, t, n) {
            n.d(t, {
                useRefsMap: () => i
            });
            var o = n(779474);

            function i() {
                const e = (0, o.useRef)(new Map),
                    t = (0, o.useCallback)(t => n => {
                        null !== n ? e.current.set(t, n) : e.current.delete(t)
                    }, [e]);
                return [e, t]
            }
        },
        839537(e, t, n) {
            n.d(t, {
                useTabsKeyboardNavigation: () => u
            });
            var o = n(779474),
                i = n(826408),
                r = n(732630),
                l = n(209082),
                s = n(3378);

            function a() {
                return !1
            }

            function c(e, t) {
                return {
                    next: () => t !== e.length - 1,
                    previous: () => 0 !== t
                }
            }

            function u(e) {
                const {
                    activationType: t = r.TabsActivationType.Manual
                } = e, n = (0, o.useMemo)(() => t, []);
                return (0, i.assert)(t === n, "Activation type must be invariant."), t === r.TabsActivationType.Automatic ? function(e) {
                    const {
                        isRtl: t,
                        items: n,
                        preventDefaultIfHandled: i = !0,
                        stopPropagationIfHandled: r = !1,
                        loop: u = !0,
                        isHighlighted: d,
                        onHighlight: h,
                        onActivate: p,
                        isCollapsed: f = a,
                        orientation: m
                    } = e, g = (0, o.useCallback)(e => {
                        h(e), f(e) || p(e)
                    }, [h, p, f]), b = !u && r ? c(n, n.findIndex(d)) : void 0;
                    return (0, l.useKeyboardEventHandler)([(0, s.useItemsKeyboardNavigation)(m, t, n, d, g, u, {}, void 0, b)], i, r)
                }(e) : function(e) {
                    const {
                        isRtl: t,
                        items: n,
                        preventDefaultIfHandled: i = !0,
                        stopPropagationIfHandled: r = !1,
                        loop: a = !0,
                        isHighlighted: u,
                        onHighlight: d,
                        onActivate: h,
                        orientation: p
                    } = e, f = n.findIndex(u), m = n[f], g = (0, o.useCallback)(() => {
                        void 0 !== m && h(m)
                    }, [m, h]), b = !a && r ? c(n, f) : void 0, v = (0, o.useCallback)(e => d(e), [d]), C = (0, s.useItemsKeyboardNavigation)(p, t, n, u, v, a, {}, void 0, b), _ = (0, l.useKeyboardActionHandler)([13, 32], g);
                    return (0, l.useKeyboardEventHandler)([C, _], i, r)
                }(e)
            }
        },
        661736(e, t, n) {
            n.d(t, {
                MenuWidthContext: () => o
            });
            const o = n(779474).createContext({
                setMenuMaxWidth: !1
            })
        },
        263694(e, t, n) {
            n.d(t, {
                SubmenuContext: () => r,
                SubmenuHandler: () => l
            });
            var o = n(413274),
                i = n(779474);
            const r = i.createContext(null);

            function l(e) {
                const [t, n] = (0, i.useState)(null), l = (0, i.useRef)(null), s = (0, i.useRef)(new Map);
                return (0, i.useEffect)(() => () => {
                    null !== l.current && clearTimeout(l.current)
                }, []), (0, o.jsx)(r.Provider, {
                    value: {
                        current: t,
                        setCurrent: function(e) {
                            null !== l.current && (clearTimeout(l.current), l.current = null);
                            null === t ? n(e) : l.current = setTimeout(() => {
                                l.current = null, n(e)
                            }, 100)
                        },
                        registerSubmenu: function(e, t) {
                            return s.current.set(e, t), () => {
                                s.current.delete(e)
                            }
                        },
                        isSubmenuNode: function(e) {
                            return Array.from(s.current.values()).some(t => t(e))
                        }
                    },
                    children: e.children
                })
            }
        },
        689755(e, t, n) {
            n.d(t, {
                skeletonTheme: () => o
            });
            const o = n(187499).default
        },
        306895(e, t, n) {
            if (n.d(t, {
                    getTabAttributes: () => l,
                    getTabListAttributes: () => r,
                    getTabpanelId: () => s
                }), 79795 == n.j) var o = n(308278);
            var i = n(732630);

            function r(e, t = i.TabsOrientation.Horizontal, n, o, r, l) {
                return {
                    id: e,
                    role: l ? "radiogroup" : "tablist",
                    "aria-orientation": t,
                    "aria-label": r,
                    "aria-labelledby": o,
                    "aria-disabled": n
                }
            }

            function l(e, t, n, o, i, r, l, s) {
                return {
                    id: e,
                    role: r ? "radio" : "tab",
                    tabIndex: t ? s ? .tabIndex ? ? 0 : -1,
                    disabled: i,
                    "aria-selected": r ? void 0 : n,
                    "aria-checked": r ? n : void 0,
                    "aria-controls": o,
                    "aria-disabled": i,
                    "aria-label": l,
                    "data-focus-manager": void 0 !== s ? s["data-focus-manager"] : void 0
                }
            }

            function s(e, t) {
                return (0, o.createDomId)(e, "tabpanel", t)
            }
        },
        732630(e, t, n) {
            n.d(t, {
                DefaultKeyboardFocus: () => o,
                TabNames: () => s,
                TabsActivationType: () => r,
                TabsOrientation: () => i,
                TabsOverflowBehaviour: () => l
            });
            var o = function(e) {
                    return e[e.Active = 0] = "Active", e[e.Edges = 1] = "Edges", e
                }({}),
                i = function(e) {
                    return e.Horizontal = "horizontal", e.Vertical = "vertical", e
                }({}),
                r = function(e) {
                    return e.Automatic = "automatic", e.Manual = "manual", e
                }({}),
                l = function(e) {
                    return e.Collapse = "collapse", e.Scroll = "scroll", e.Wrap = "wrap", e.None = "none", e
                }({}),
                s = function(e) {
                    return e.SquareButtonTabs = "square-button-tabs", e.UnderlineButtonTabs = "underline-button-tabs", e.UnderlineAnchorTabs = "underline-anchor-tabs", e.RoundAnchorTabs = "round-anchor-tabs", e.RoundButtonTabs = "round-button-tabs", e.LightButtonTabs = "light-button-tabs", e
                }({})
        },
        715639(e, t, n) {
            function o(e) {
                return r(e, l)
            }

            function i(e) {
                return r(e, s)
            }

            function r(e, t) {
                const n = Object.entries(e).filter(t),
                    o = {};
                for (const [e, t] of n) o[e] = t;
                return o
            }

            function l(e) {
                const [t, n] = e;
                return 0 === t.indexOf("data-") && "string" == typeof n
            }

            function s(e) {
                return 0 === e[0].indexOf("aria-")
            }

            function a(e, t) {
                const n = o(e);
                return t && (n["data-qa-id"] = t), n
            }
            n.d(t, {
                filterAriaProps: () => i,
                filterCheckedDataProps: () => a,
                filterDataProps: () => o,
                filterProps: () => r,
                isAriaAttribute: () => s,
                isDataAttribute: () => l
            })
        },
        308278(e, t, n) {
            n.d(t, {
                createDomId: () => a,
                joinDomIds: () => c
            });
            const o = /\s/g;

            function i(e) {
                return "string" == typeof e
            }

            function r(e) {
                switch (typeof e) {
                    case "string":
                        return e;
                    case "number":
                    case "bigint":
                        return e.toString(10);
                    case "boolean":
                    case "symbol":
                        return e.toString();
                    default:
                        return null
                }
            }

            function l(e) {
                return e.trim().length > 0
            }

            function s(e) {
                return e.replace(o, "-")
            }

            function a(...e) {
                const t = e.map(r).filter(i).filter(l).map(s);
                return (t.length > 0 && t[0].startsWith("id_") ? t : ["id", ...t]).join("_")
            }

            function c(...e) {
                return e.map(r).filter(i).filter(l).join(" ")
            }
        },
        762927(e, t, n) {
            function o(e, t, n = 0) {
                const o = e.getBoundingClientRect(),
                    i = t.getBoundingClientRect();
                return o.top - i.top >= 0 && i.bottom - o.bottom >= 0 && o.left - i.left >= n && i.right - o.right >= n
            }
            n.d(t, {
                isElementInView: () => o
            })
        },
        580149(e, t, n) {
            function o(e) {
                return t => {
                    e.forEach(e => {
                        "function" == typeof e ? e(t) : null != e && (e.current = t)
                    })
                }
            }

            function i(e) {
                return o([e])
            }
            n.d(t, {
                isomorphicRef: () => i,
                mergeRefs: () => o
            })
        },
        893084(e, t, n) {
            n.d(t, {
                ScrollIntoViewHelper: () => c
            });
            var o = n(774791),
                i = n(762927);
            const r = {
                    duration: 200,
                    additionalScroll: 0
                },
                l = {
                    vertical: {
                        scrollSize: "scrollHeight",
                        clientSize: "clientHeight",
                        start: "top",
                        end: "bottom",
                        size: "height"
                    },
                    horizontal: {
                        scrollSize: "scrollWidth",
                        clientSize: "clientWidth",
                        start: "left",
                        end: "right",
                        size: "width"
                    }
                };

            function s(e, t) {
                const n = l[e];
                return t[n.scrollSize] > t[n.clientSize]
            }

            function a(e, t, n, i, r, s) {
                const a = function(e, t, n, o = 0) {
                    const i = l[e];
                    return {
                        start: -1 * o,
                        middle: -1 * (Math.floor(n[i.size] / 2) - Math.floor(t[i.size] / 2)),
                        end: -1 * (n[i.size] - t[i.size]) + o
                    }
                }(e, i, r, s.additionalScroll);
                let c = 0;
                if (s.snapToMiddle || function(e, t, n) {
                        const o = l[e];
                        return t[o.start] < n[o.start] - n[o.size] / 2 || t[o.end] > n[o.end] + n[o.size] / 2
                    }(e, i, r)) c = a.middle;
                else {
                    const t = function(e, t, n, o = 0) {
                            const i = l[e],
                                r = t[i.start] + Math.floor(t[i.size] / 2),
                                s = n[i.start] + Math.floor(n[i.size] / 2);
                            return {
                                start: t[i.start] - n[i.start] - o,
                                middle: r - s,
                                end: t[i.end] - n[i.end] + o
                            }
                        }(e, i, r, s.additionalScroll),
                        n = function(e) {
                            const {
                                start: t,
                                middle: n,
                                end: o
                            } = e, i = new Map([
                                [Math.abs(t), {
                                    key: "start",
                                    value: Math.sign(t)
                                }],
                                [Math.abs(n), {
                                    key: "middle",
                                    value: Math.sign(n)
                                }],
                                [Math.abs(o), {
                                    key: "end",
                                    value: Math.sign(o)
                                }]
                            ]), r = Math.min(...i.keys());
                            return i.get(r)
                        }(t);
                    c = void 0 !== n ? a[n.key] : 0
                }
                return s.align && (c = a[s.align]), (0, o.scrollTo)({ ...s,
                    target: t,
                    targetRect: i,
                    wrap: n,
                    wrapRect: r,
                    additionalScroll: c,
                    direction: e
                })
            }
            class c {
                scrollTo(e, t = r) {
                    if (null !== this._container && null !== e && !(0, i.isElementInView)(e, this._container, t.visibilityDetectionOffsetInline)) {
                        const n = e.getBoundingClientRect(),
                            o = this._container.getBoundingClientRect();
                        this.stopScroll(), s("vertical", this._container) && (this._stopVerticalScroll = a("vertical", e, this._container, n, o, this._modifyOptions("vertical", t))), s("horizontal", this._container) && (this._stopHorizontalScroll = a("horizontal", e, this._container, n, o, this._modifyOptions("horizontal", t)))
                    }
                    this._lastScrolledElement = e
                }
                scrollToLastElement(e) {
                    this.scrollTo(this._lastScrolledElement, e)
                }
                stopScroll() {
                    null !== this._stopVerticalScroll && this._stopVerticalScroll(), null !== this._stopHorizontalScroll && this._stopHorizontalScroll()
                }
                getContainer() {
                    return this._container
                }
                setContainer(e) {
                    this._container = e, this._container ? .contains(this._lastScrolledElement) || (this._lastScrolledElement = null)
                }
                destroy() {
                    this.stopScroll(), this._container = null, this._lastScrolledElement = null
                }
                _handleScrollEnd(e) {
                    "vertical" === e ? this._stopVerticalScroll = null : this._stopHorizontalScroll = null
                }
                _modifyOptions(e, t) {
                    return Object.assign({}, t, {
                        onScrollEnd: () => {
                            this._handleScrollEnd(e), void 0 !== t.onScrollEnd && t.onScrollEnd()
                        }
                    })
                }
                constructor(e = null) {
                    this._container = null, this._lastScrolledElement = null, this._stopVerticalScroll = null, this._stopHorizontalScroll = null, this._container = e
                }
            }
        },
        774791(e, t, n) {
            n.d(t, {
                scrollTo: () => i
            });
            var o = n(289237);

            function i(e) {
                const {
                    additionalScroll: t = 0,
                    duration: n = o.dur,
                    func: i = o.easingFunc.easeInOutCubic,
                    onScrollEnd: r,
                    target: l,
                    wrap: s,
                    direction: a = "vertical"
                } = e;
                let {
                    targetRect: c,
                    wrapRect: u
                } = e;
                c = c ? ? l.getBoundingClientRect(), u = u ? ? s.getBoundingClientRect();
                const d = ("vertical" === a ? c.top - u.top : c.left - u.left) + t,
                    h = "vertical" === a ? "scrollTop" : "scrollLeft",
                    p = s ? s[h] : 0;
                let f, m = 0;
                return m = window.requestAnimationFrame(function e(t) {
                        let o;
                        if (f ? o = t - f : (o = 0, f = t), o >= n) return s[h] = p + d, void(r && r());
                        const l = p + d * i(o / n);
                        s[h] = Math.floor(l), m = window.requestAnimationFrame(e)
                    }),
                    function() {
                        window.cancelAnimationFrame(m), r && r()
                    }
            }
        }
    }
]);