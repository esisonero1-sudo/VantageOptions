(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [94052], {
        3873(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                button: "button-mLEhCrVw",
                iconOnly: "iconOnly-mLEhCrVw",
                withStartSlot: "withStartSlot-mLEhCrVw",
                withEndSlot: "withEndSlot-mLEhCrVw",
                startSlotWrap: "startSlotWrap-mLEhCrVw",
                endSlotWrap: "endSlotWrap-mLEhCrVw",
                xsmall: "xsmall-mLEhCrVw",
                small: "small-mLEhCrVw",
                medium: "medium-mLEhCrVw",
                large: "large-mLEhCrVw",
                xlarge: "xlarge-mLEhCrVw",
                content: "content-mLEhCrVw",
                link: "link-mLEhCrVw",
                blue: "blue-mLEhCrVw",
                primary: "primary-mLEhCrVw",
                secondary: "secondary-mLEhCrVw",
                gray: "gray-mLEhCrVw",
                green: "green-mLEhCrVw",
                red: "red-mLEhCrVw",
                black: "black-mLEhCrVw",
                slot: "slot-mLEhCrVw",
                stretch: "stretch-mLEhCrVw",
                grouped: "grouped-mLEhCrVw",
                adjustPosition: "adjustPosition-mLEhCrVw",
                firstRow: "firstRow-mLEhCrVw",
                firstCol: "firstCol-mLEhCrVw",
                "no-corner-top-left": "no-corner-top-left-mLEhCrVw",
                "no-corner-top-right": "no-corner-top-right-mLEhCrVw",
                "no-corner-bottom-right": "no-corner-bottom-right-mLEhCrVw",
                "no-corner-bottom-left": "no-corner-bottom-left-mLEhCrVw",
                textWrap: "textWrap-mLEhCrVw",
                multilineContent: "multilineContent-mLEhCrVw",
                primaryText: "primaryText-mLEhCrVw",
                secondaryText: "secondaryText-mLEhCrVw"
            }
        },
        270984(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                background: "background-NQom5I8Z",
                medium: "medium-NQom5I8Z",
                large: "large-NQom5I8Z",
                disabled: "disabled-NQom5I8Z",
                open: "open-NQom5I8Z",
                selected: "selected-NQom5I8Z",
                neutral: "neutral-NQom5I8Z",
                danger: "danger-NQom5I8Z"
            }
        },
        420784(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                ellipsis: "ellipsis-DazR85VA",
                withGaps: "withGaps-DazR85VA"
            }
        },
        412764(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                hotkey: "hotkey-Xc6ShpCq"
            }
        },
        509956(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                buttonContent: "buttonContent-VX4kpR9i",
                left: "left-VX4kpR9i"
            }
        },
        124946(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                button: "button-XNUivTou"
            }
        },
        235140(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                middle: "middle-FtwwRr7u",
                hasNoEndSlot: "hasNoEndSlot-FtwwRr7u",
                title: "title-FtwwRr7u",
                description: "description-FtwwRr7u",
                hasTitle: "hasTitle-FtwwRr7u",
                hasDescription: "hasDescription-FtwwRr7u"
            }
        },
        555300(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                right: "right-CGdjKa9Y",
                child: "child-CGdjKa9Y"
            }
        },
        669182(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                pkn: "pkn-cTp_unV8"
            }
        },
        769494(e, t, r) {
            "use strict";
            r.d(t, {
                default: () => o
            });
            const o = {
                eventWrapper: "eventWrapper-_E8UXVK1"
            }
        },
        921261(e, t, r) {
            "use strict";
            r.d(t, {
                useIsomorphicLayoutEffect: () => n
            });
            var o = r(779474);

            function n(e, t) {
                ("undefined" == typeof window ? o.useEffect : o.useLayoutEffect)(e, t)
            }
        },
        200923(e, t, r) {
            "use strict";
            r.d(t, {
                CloseButton: () => l
            });
            var o = r(413274),
                n = r(779474),
                a = r(425179),
                i = r(915090),
                s = r.n(i);
            const l = n.forwardRef((e, t) => (0, o.jsx)(a.NavButton, { ...e,
                ref: t,
                icon: s()
            }))
        },
        58752(e, t, r) {
            "use strict";
            r.d(t, {
                DEFAULT_ICON_BUTTON_VARIANT: () => a,
                IconButtonVariantContext: () => i,
                IconButtonVariantContextProvider: () => s
            });
            var o = r(413274),
                n = r(779474);
            const a = "primary",
                i = (0, n.createContext)({
                    variant: void 0
                });

            function s(e) {
                return (0, o.jsx)(i.Provider, {
                    value: {
                        variant: e.variant
                    },
                    children: e.children
                })
            }
        },
        425179(e, t, r) {
            "use strict";
            r.d(t, {
                NavButton: () => h
            });
            var o = r(413274),
                n = r(779474),
                a = r(914487),
                i = r.n(a),
                s = r(865308),
                l = r(158343);
            const c = {
                    navButton: "navButton-hbSJVxkQ",
                    link: "link-hbSJVxkQ",
                    preservePaddings: "preservePaddings-hbSJVxkQ",
                    background: "background-hbSJVxkQ",
                    quietPrimary: "quietPrimary-hbSJVxkQ",
                    lightGray: "lightGray-hbSJVxkQ",
                    blendMode: "blendMode-hbSJVxkQ",
                    gray: "gray-hbSJVxkQ",
                    primary: "primary-hbSJVxkQ",
                    icon: "icon-hbSJVxkQ",
                    flipIcon: "flipIcon-hbSJVxkQ",
                    large: "large-hbSJVxkQ",
                    medium: "medium-hbSJVxkQ",
                    small: "small-hbSJVxkQ",
                    xsmall: "xsmall-hbSJVxkQ",
                    xxsmall: "xxsmall-hbSJVxkQ",
                    visuallyHidden: "visuallyHidden-hbSJVxkQ"
                },
                d = {
                    "--ui-lib-private-navButton-blendMixLight": "color-burn",
                    "--ui-lib-private-navButton-blendMixDark": "color-dodge"
                },
                u = {
                    [l.ButtonVariant.QuietPrimary]: c.quietPrimary,
                    [l.ButtonVariant.Primary]: c.primary
                },
                p = {
                    [l.ButtonColor.LightGray]: c.lightGray,
                    [l.ButtonColor.Gray]: c.gray
                };

            function m(e) {
                const {
                    size: t = l.ButtonSize.Large,
                    variant: r = l.ButtonVariant.QuietPrimary,
                    color: o = l.ButtonColor.LightGray,
                    preservePaddings: n,
                    isLink: a,
                    flipIconOnRtl: s,
                    blendMode: d,
                    className: m
                } = e;
                return i()(c.navButton, c[t], u[r], p[o], n && c.preservePaddings, s && c.flipIcon, d && c.blendMode, a && c.link, m)
            }

            function f(e) {
                const {
                    children: t,
                    icon: r,
                    blendMode: n
                } = e;
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)("span", {
                        className: c.background,
                        style: n ? d : void 0
                    }), (0, o.jsx)(s.ScalableIcon, {
                        icon: r,
                        className: c.icon
                    }), t && (0, o.jsx)("span", {
                        className: c.visuallyHidden,
                        children: t
                    })]
                })
            }
            const h = (0, n.forwardRef)((e, t) => {
                const {
                    icon: r,
                    type: n = "button",
                    preservePaddings: a,
                    flipIconOnRtl: i,
                    size: s,
                    variant: l,
                    color: c,
                    blendMode: d,
                    ariaLabel: u,
                    ...p
                } = e;
                return (0, o.jsx)("button", { ...p,
                    className: m({ ...e,
                        children: u
                    }),
                    ref: t,
                    type: n,
                    children: (0, o.jsx)(f, {
                        icon: r,
                        blendMode: d,
                        children: u
                    })
                })
            });
            h.displayName = "NavButton"
        },
        637314(e, t, r) {
            "use strict";
            r.d(t, {
                SquareButtonContent: () => m,
                getSquareButtonClasses: () => u
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                a = r.n(n),
                i = r(22750),
                s = r(598230),
                l = r(158343),
                c = r(3873);
            const d = "apply-overflow-tooltip apply-overflow-tooltip--check-children-recursively apply-overflow-tooltip--allow-text apply-common-tooltip";

            function u(e) {
                const {
                    size: t = l.ButtonSize.Medium,
                    variant: r = l.ButtonVariant.Primary,
                    color: o = l.ButtonColor.Black,
                    stretch: n = !1,
                    startSlot: u,
                    endSlot: p,
                    iconOnly: m = !1,
                    className: f,
                    isGrouped: h,
                    cellState: C,
                    disablePositionAdjustment: v = !1,
                    primaryText: b,
                    secondaryText: x,
                    isAnchor: g = !1
                } = e, L = function(e) {
                    let t = "";
                    return 0 !== e && (e & s.ControlRemoveRoundBorder.TopLeft && (t = a()(t, c.default["no-corner-top-left"])), e & s.ControlRemoveRoundBorder.TopRight && (t = a()(t, c.default["no-corner-top-right"])), e & s.ControlRemoveRoundBorder.BottomRight && (t = a()(t, c.default["no-corner-bottom-right"])), e & s.ControlRemoveRoundBorder.BottomLeft && (t = a()(t, c.default["no-corner-bottom-left"]))), t
                }((0, i.getGroupCellRemoveRoundBorders)(C)), y = m && (u || p);
                return a()(f, c.default.button, c.default[t], c.default[o], c.default[r], n && c.default.stretch, u && c.default.withStartIcon, p && c.default.withEndIcon, y && c.default.iconOnly, L, h && c.default.grouped, h && !v && c.default.adjustPosition, h && C.isTop && c.default.firstRow, h && C.isLeft && c.default.firstCol, b && x && c.default.multilineContent, g && c.default.link, d)
            }

            function p(e) {
                return e.primaryText && e.secondaryText && (0, o.jsxs)("div", {
                    className: a()(c.default.textWrap, d),
                    children: [(0, o.jsxs)("span", {
                        className: c.default.primaryText,
                        children: [" ", e.primaryText, " "]
                    }), "string" == typeof e.secondaryText ? (0, o.jsxs)("span", {
                        className: c.default.secondaryText,
                        children: [" ", e.secondaryText, " "]
                    }) : (0, o.jsxs)("span", {
                        className: c.default.secondaryText,
                        children: [(0, o.jsx)("span", {
                            children: e.secondaryText.firstLine
                        }), (0, o.jsx)("span", {
                            children: e.secondaryText.secondLine
                        })]
                    })]
                })
            }

            function m(e) {
                const {
                    startSlot: t,
                    iconOnly: r,
                    children: n,
                    endSlot: i,
                    primaryText: s,
                    secondaryText: l
                } = e;
                if (t && i && r) return (0, o.jsx)("span", {
                    className: a()(c.default.slot, c.default.startSlotWrap),
                    children: t
                });
                const d = r && (t ? ? i),
                    u = !t && !i && !r && !n && s && l;
                return (0, o.jsxs)(o.Fragment, {
                    children: [t && (0, o.jsx)("span", {
                        className: a()(c.default.slot, c.default.startSlotWrap),
                        children: t
                    }), n && !d && (0, o.jsx)("span", {
                        className: c.default.content,
                        children: n
                    }), i && (0, o.jsx)("span", {
                        className: a()(c.default.slot, c.default.endSlotWrap),
                        children: i
                    }), u && !d && p(e)]
                })
            }
        },
        157101(e, t, r) {
            "use strict";
            r.d(t, {
                SquareButton: () => u
            });
            var o = r(413274),
                n = r(779474),
                a = r(190276),
                i = r(357228),
                s = r(715639);

            function l(e, t) {
                return r => {
                    if (t) return r.preventDefault(), void r.stopPropagation();
                    e ? .(r)
                }
            }
            var c = r(637314);

            function d(e) {
                const {
                    className: t,
                    color: r,
                    variant: o,
                    size: n,
                    stretch: a,
                    iconOnly: i,
                    startSlot: l,
                    endSlot: c,
                    primaryText: d,
                    secondaryText: u,
                    ...p
                } = e;
                return { ...p,
                    ...(0, s.filterDataProps)(e),
                    ...(0, s.filterAriaProps)(e)
                }
            }

            function u(e) {
                const {
                    reference: t,
                    tooltipText: r,
                    disabled: s,
                    onClick: u,
                    onMouseOver: p,
                    onMouseOut: m,
                    onMouseDown: f,
                    onMouseEnter: h,
                    ariaDisabled: C,
                    ...v
                } = e, {
                    isGrouped: b,
                    cellState: x,
                    disablePositionAdjustment: g
                } = (0, n.useContext)(i.ControlGroupContext), L = (0, c.getSquareButtonClasses)({ ...v,
                    isGrouped: b,
                    cellState: x,
                    disablePositionAdjustment: g
                }), y = r ? ? (e.primaryText ? [e.primaryText, e.secondaryText].join(" ") : (0, a.getTextForTooltip)(e.children));
                return (0, o.jsx)("button", { ...d(v),
                    "aria-disabled": s || C,
                    tabIndex: e.tabIndex ? ? (s ? -1 : 0),
                    className: L,
                    ref: t,
                    onClick: l(u, s),
                    onMouseDown: l(f, s),
                    onMouseOver: l(p, s),
                    onMouseOut: l(m, s),
                    onMouseEnter: l(h, s),
                    "data-overflow-tooltip-text": y,
                    children: (0, o.jsx)(c.SquareButtonContent, { ...v
                    })
                })
            }
        },
        22750(e, t, r) {
            "use strict";
            r.d(t, {
                getGroupCellRemoveRoundBorders: () => n
            });
            var o = r(598230);

            function n(e) {
                let t = 0;
                return e.isTop && e.isLeft || (t += o.ControlRemoveRoundBorder.TopLeft), e.isTop && e.isRight || (t += o.ControlRemoveRoundBorder.TopRight), e.isBottom && e.isLeft || (t += o.ControlRemoveRoundBorder.BottomLeft), e.isBottom && e.isRight || (t += o.ControlRemoveRoundBorder.BottomRight), t
            }
        },
        598230(e, t, r) {
            "use strict";
            r.d(t, {
                ControlBorderStyle: () => n,
                ControlIntent: () => a,
                ControlRemoveRoundBorder: () => i,
                ControlSize: () => o
            });
            var o = function(e) {
                    return e.XXSmall = "xxsmall",
                        e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e
                }({}),
                n = function(e) {
                    return e.None = "none", e.Thick = "thick", e.Thin = "thin", e
                }({}),
                a = function(e) {
                    return e.Default = "default", e.Primary = "primary", e.Success = "success", e.Warning = "warning", e.Danger = "danger", e
                }({}),
                i = function(e) {
                    return e[e.TopLeft = 1] = "TopLeft", e[e.TopRight = 2] = "TopRight", e[e.BottomRight = 4] = "BottomRight", e[e.BottomLeft = 8] = "BottomLeft", e[e.Left = 9] = "Left", e[e.Right = 6] = "Right", e[e.Top = 3] = "Top", e[e.Bottom = 12] = "Bottom", e[e.All = 15] = "All", e
                }({})
        },
        668806(e, t, r) {
            "use strict";
            r.d(t, {
                useFunctionalRefObject: () => a
            });
            var o = r(779474),
                n = r(921261);

            function a(e) {
                const t = (0, o.useMemo)(() => function(e) {
                        const t = r => {
                            e(r), t.current = r
                        };
                        return t.current = null, t
                    }(e => {
                        s.current(e)
                    }), []),
                    r = (0, o.useRef)(null),
                    a = t => {
                        if (null === t) return i(r.current, t), void(r.current = null);
                        r.current !== e && (r.current = e, i(r.current, t))
                    },
                    s = (0, o.useRef)(a);
                return s.current = a, (0, n.useIsomorphicLayoutEffect)(() => {
                    if (null !== t.current) return s.current(t.current), () => s.current(null)
                }, [e]), t
            }

            function i(e, t) {
                null !== e && ("function" == typeof e ? e(t) : e.current = t)
            }
        },
        286499(e, t, r) {
            "use strict";
            r.d(t, {
                CommonIcon: () => n
            });
            var o = r(413274);
            const n = r(779474).forwardRef((e, t) => {
                const {
                    className: r,
                    ariaLabel: n,
                    ariaLabelledby: a,
                    title: i,
                    icon: s = "",
                    ...l
                } = e, c = l, d = !(!n && !a);
                return (0, o.jsx)("span", {
                    "aria-label": n,
                    "aria-labelledby": a,
                    "aria-hidden": !d,
                    ref: t,
                    role: "img",
                    dangerouslySetInnerHTML: {
                        __html: s
                    },
                    className: r,
                    title: i,
                    ...c
                })
            })
        },
        867481(e, t, r) {
            "use strict";
            r.d(t, {
                Icon: () => n
            });
            var o = r(413274);
            const n = r(779474).forwardRef((e, t) => {
                const {
                    icon: r = "",
                    title: n,
                    ariaLabel: a,
                    ariaLabelledby: i,
                    ariaHidden: s,
                    ...l
                } = e, c = !!(n || a || i);
                return (0, o.jsx)("span", {
                    role: "img",
                    ...l,
                    ref: t,
                    "aria-label": a,
                    "aria-labelledby": i,
                    "aria-hidden": s || !c,
                    title: n,
                    dangerouslySetInnerHTML: {
                        __html: r
                    }
                })
            })
        },
        865308(e, t, r) {
            "use strict";
            r.d(t, {
                ScalableIcon: () => c
            });
            var o = r(413274),
                n = r(914487),
                a = r.n(n),
                i = r(779474),
                s = r(286499);
            const l = "scalableIcon-cj1bASf7",
                c = i.forwardRef((e, t) => {
                    const {
                        className: r,
                        ...n
                    } = e;
                    return (0, o.jsx)(s.CommonIcon, { ...n,
                        className: a()(r, l),
                        ref: t
                    })
                })
        },
        938016(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemHasDescriptionContext: () => o
            });
            const o = (0, r(779474).createContext)(false)
        },
        284586(e, t, r) {
            "use strict";
            r.d(t, {
                ListItem: () => u,
                ListItemIntent: () => d,
                ListItemSize: () => c
            });
            var o = r(413274),
                n = (r(779474), r(715639)),
                a = r(122916),
                i = r(621762),
                s = r(639224),
                l = r(938016),
                c = function(e) {
                    return e.Medium = "medium", e.Large = "large", e
                }({}),
                d = function(e) {
                    return e.Neutral = "neutral", e.Danger = "danger", e
                }({});

            function u(e) {
                const {
                    title: t,
                    description: r,
                    listItemRef: c,
                    listItemButtonRef: d,
                    isOpen: u,
                    selected: p,
                    disabled: m,
                    onClick: f,
                    href: h,
                    leftSlot: C,
                    rightSlot: v,
                    hotkey: b,
                    intent: x,
                    onMouseEnter: g,
                    onKeyDownListItemButton: L,
                    listItemButtonId: y,
                    ariaChecked: S,
                    ariaSelected: E,
                    ariaHaspopup: I,
                    ariaControls: R,
                    ariaExpanded: P,
                    ariaBusy: w,
                    ariaLabel: O,
                    ariaLevel: T,
                    role: k,
                    size: B,
                    ellipsis: V,
                    target: N,
                    outsideOfButtonSlot: A,
                    tabIndex: j,
                    rel: _,
                    dataQaId: D,
                    ...M
                } = e, W = (0, n.filterCheckedDataProps)(M);
                return (0, o.jsx)(l.ListItemHasDescriptionContext.Provider, {
                    value: !!r,
                    children: (0, o.jsxs)(a.ListItemPartBackground, {
                        size: B,
                        selected: p,
                        isOpen: u,
                        disabled: m,
                        listItemRef: c,
                        onMouseEnter: g,
                        ariaBusy: w,
                        intent: x,
                        children: [(0, o.jsx)(i.ListItemPartInteractiveElement, {
                            listItemButtonRef: d,
                            listItemButtonId: y,
                            onKeyDownListItemButton: L,
                            href: h,
                            target: N,
                            hotkey: b,
                            ariaChecked: S,
                            ariaSelected: E,
                            ariaHaspopup: I,
                            ariaControls: R,
                            ariaExpanded: P,
                            ariaLabel: O,
                            ariaLevel: T,
                            role: k,
                            disabled: m,
                            isOpen: u,
                            selected: p,
                            onClick: f,
                            dataQaId: D,
                            tabIndex: j,
                            rel: _,
                            ...W,
                            children: (0, o.jsx)(s.ListItemPartInteractiveContent, {
                                leftSlot: C,
                                rightSlot: v,
                                hotkey: b,
                                selected: p,
                                ellipsis: V,
                                title: t,
                                description: r
                            })
                        }), A]
                    })
                })
            }
        },
        122916(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemPartBackground: () => c
            });
            var o = r(413274),
                n = r(779474),
                a = r(914487),
                i = r.n(a),
                s = r(284586),
                l = r(270984);

            function c(e) {
                const t = (0, n.useRef)(null),
                    {
                        children: r,
                        listItemRef: a = t,
                        isOpen: c,
                        selected: d,
                        disabled: u,
                        onMouseEnter: p,
                        size: m = s.ListItemSize.Medium,
                        ariaBusy: f,
                        intent: h = s.ListItemIntent.Neutral,
                        dataQaId: C
                    } = e;
                return (0, o.jsx)("div", {
                    "data-qa-id": C,
                    className: i()(l.default.background, d && l.default.selected, c && l.default.open, u && l.default.disabled, l.default[m], l.default[h]),
                    ref: a,
                    onMouseEnter: p,
                    "aria-busy": f,
                    children: r
                })
            }
        },
        433828(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemPartEllipsableSlot: () => s
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                a = r.n(n),
                i = r(420784);

            function s(e) {
                const {
                    ellipsis: t,
                    text: r,
                    className: n
                } = e;
                return r ? (0, o.jsx)("div", {
                    className: a()(n, "string" == typeof r && t && i.default.ellipsis, "string" != typeof r && i.default.withGaps, t && "apply-overflow-tooltip"),
                    children: r
                }) : null
            }
        },
        659024(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemPartHotkey: () => i
            });
            var o = r(413274),
                n = (r(779474), r(375349)),
                a = r(412764);

            function i(e) {
                const {
                    hotkey: t
                } = e;
                return (0, o.jsx)("div", {
                    className: a.default.hotkey,
                    children: (r = t, Array.isArray(r) ? r.map(n.humanReadableHash).join(", ") : (0, n.humanReadableHash)(r))
                });
                var r
            }
        },
        639224(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemPartInteractiveContent: () => s
            });
            var o = r(413274),
                n = (r(779474), r(794440)),
                a = r(619608),
                i = r(509956);

            function s(e) {
                const {
                    leftSlot: t,
                    rightSlot: r,
                    hotkey: s,
                    selected: l,
                    ellipsis: c,
                    title: d,
                    description: u
                } = e, p = void 0 !== t && (0, o.jsx)("div", {
                    className: i.default.left,
                    style: {
                        "--ui-lib-private-listItem-leftSlotItemsNumber": Array.isArray(t) ? t.length : 1
                    },
                    children: t
                }), m = r || s ? (0, o.jsx)(n.ListItemPartRightSlot, {
                    rightSlot: r,
                    hotkey: s,
                    selected: l
                }) : null, f = (0, o.jsx)(a.ListItemPartMiddleSlot, {
                    ellipsis: c,
                    title: d,
                    description: u,
                    hasEndSlot: !!m
                });
                return (0, o.jsx)(o.Fragment, {
                    children: (0, o.jsxs)("div", {
                        className: i.default.buttonContent,
                        children: [p, f, m]
                    })
                })
            }
        },
        621762(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemPartInteractiveElement: () => u
            });
            var o = r(413274),
                n = r(779474),
                a = r(914487),
                i = r.n(a),
                s = r(668806),
                l = r(715639),
                c = r(375349),
                d = r(124946);

            function u(e) {
                const t = (0, n.useRef)(null),
                    {
                        children: r,
                        listItemButtonRef: a = t,
                        listItemButtonId: u,
                        onKeyDownListItemButton: p,
                        href: m,
                        target: f = "_blank",
                        hotkey: h,
                        ariaChecked: C,
                        ariaSelected: v,
                        ariaHaspopup: b,
                        ariaControls: x,
                        ariaExpanded: g,
                        ariaLabel: L,
                        ariaLevel: y,
                        role: S,
                        disabled: E,
                        isOpen: I,
                        selected: R,
                        onClick: P,
                        tabIndex: w = 0,
                        rel: O,
                        dataQaId: T,
                        ...k
                    } = e,
                    B = (0, l.filterCheckedDataProps)(k),
                    V = (0, s.useFunctionalRefObject)(a),
                    N = (0, n.useCallback)(e => {
                        if (V.current !== e.target) return;
                        p ? .(e);
                        const t = (0, c.hashFromEvent)(e);
                        32 !== t && 13 !== t || (void 0 !== m && window.open(m, f), P ? .(e), e.preventDefault(), e.stopPropagation())
                    }, [P, m, f, p, V]),
                    A = {
                        role: S,
                        "aria-keyshortcuts": h ? (j = h, Array.isArray(j) ? 1 === j.length ? (0, c.hotkeyHashToAriaKeyshortcuts)(j[0]) : void 0 : (0, c.hotkeyHashToAriaKeyshortcuts)(j)) : void 0,
                        "aria-expanded": g,
                        "aria-haspopup": b,
                        "aria-controls": x,
                        "aria-checked": C,
                        "aria-selected": v,
                        "aria-disabled": E,
                        "aria-label": L,
                        "aria-level": y,
                        className: i()(d.default.button, R && d.default.selected),
                        tabIndex: w,
                        ref: V,
                        onKeyDown: E ? void 0 : N,
                        onClick: E ? void 0 : P,
                        id: u,
                        "data-qa-id": T,
                        ...B
                    };
                var j;
                return (0, o.jsxs)(o.Fragment, {
                    children: [!m && (0, o.jsxs)("div", { ...A,
                        children: [" ", r, " "]
                    }), m && (0, o.jsx)("a", {
                        href: m,
                        target: f,
                        rel: O,
                        ...A,
                        children: r
                    })]
                })
            }
        },
        619608(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemPartMiddleSlot: () => l
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                a = r.n(n),
                i = r(433828),
                s = r(235140);

            function l(e) {
                const {
                    ellipsis: t = !0,
                    title: r,
                    description: n,
                    hasEndSlot: l
                } = e;
                return (0, o.jsxs)("div", {
                    className: a()(s.default.middle, r && s.default.hasTitle, n && s.default.hasDescription, !l && s.default.hasNoEndSlot),
                    children: [(0, o.jsx)(i.ListItemPartEllipsableSlot, {
                        className: s.default.title,
                        text: r,
                        ellipsis: t
                    }, "title"), (0, o.jsx)(i.ListItemPartEllipsableSlot, {
                        className: s.default.description,
                        text: n,
                        ellipsis: t
                    }, "description")]
                })
            }
        },
        794440(e, t, r) {
            "use strict";
            r.d(t, {
                ListItemPartRightSlot: () => s
            });
            var o = r(413274),
                n = (r(779474), r(58752)),
                a = r(659024),
                i = r(555300);

            function s(e) {
                const {
                    rightSlot: t,
                    hotkey: r,
                    selected: s
                } = e;
                return (0, o.jsx)("div", {
                    className: i.default.right,
                    children: (0, o.jsx)("div", {
                        className: i.default.child,
                        children: (0, o.jsxs)(n.IconButtonVariantContextProvider, {
                            variant: s ? "primary-special" : "primary",
                            children: [r && (0, o.jsx)(a.ListItemPartHotkey, {
                                hotkey: r
                            }), t]
                        })
                    })
                })
            }
        },
        402313(e, t, r) {
            "use strict";
            r.d(t, {
                ALWAYS_DRAWER_POPOVER_BREAKPOINT: () => n,
                ALWAYS_DROPDOWN_POPOVER_BREAKPOINT: () => a,
                DEFAULT_POPOVER_BREAKPOINT: () => i
            });
            var o = r(809436);
            const n = "all",
                a = "not all",
                i = o["media-show-drawer"]
        },
        161815(e, t, r) {
            "use strict";
            r.d(t, {
                PopoverItem: () => s,
                PopoverItemSize: () => i
            });
            var o = r(413274),
                n = (r(779474), r(284586)),
                a = r(356735),
                i = function(e) {
                    return e.Medium = "medium", e.Large = "large", e
                }({});

            function s(e) {
                const {
                    title: t,
                    description: r,
                    popoverItemRef: i,
                    popoverItemButtonRef: s,
                    isOpen: l,
                    selected: c,
                    disabled: d,
                    onClick: u,
                    href: p,
                    leftSlot: m,
                    rightSlot: f,
                    hotkey: h,
                    intent: C,
                    onMouseEnter: v,
                    onKeyDownPopoverItemButton: b,
                    popoverItemButtonId: x,
                    ariaChecked: g,
                    ariaSelected: L,
                    ariaHaspopup: y,
                    ariaControls: S,
                    ariaExpanded: E,
                    ariaBusy: I,
                    ariaLabel: R,
                    role: P,
                    size: w,
                    ellipsis: O,
                    target: T,
                    outsideOfButtonSlot: k,
                    tabIndex: B,
                    rel: V,
                    dataQaId: N
                } = e;
                return (0, o.jsx)(n.ListItem, {
                    title: t,
                    description: r,
                    listItemRef: i,
                    listItemButtonRef: s,
                    isOpen: l,
                    selected: c,
                    disabled: d,
                    onClick: u,
                    href: p,
                    leftSlot: m,
                    rightSlot: f,
                    hotkey: h,
                    intent: C,
                    onMouseEnter: v,
                    onKeyDownListItemButton: b,
                    listItemButtonId: x,
                    ariaChecked: g,
                    ariaSelected: L,
                    ariaHaspopup: y,
                    ariaControls: S,
                    ariaExpanded: E,
                    ariaBusy: I,
                    ariaLabel: R,
                    role: P,
                    size: w,
                    ellipsis: O,
                    target: T,
                    outsideOfButtonSlot: k,
                    tabIndex: B,
                    rel: V,
                    dataQaId: N,
                    [a.DATA_IS_POPOVER_ITEM_BUTTON]: "true"
                })
            }
        },
        221734(e, t, r) {
            "use strict";
            r.d(t, {
                PopoverKeyboardNavigator: () => f
            });
            var o = r(413274),
                n = r(779474),
                a = r(668806),
                i = r(930071),
                s = r(596499),
                l = r(652832),
                c = r(429142),
                d = r(80153),
                u = r(127861),
                p = r(565014),
                m = r(669182);

            function f(e) {
                const t = (0, n.useRef)(null),
                    {
                        width: r = i.POPOVER_DEFAULT_WIDTH,
                        height: f = i.POPOVER_DEFAULT_HEIGHT,
                        placementRules: h = i.POPOVER_DEFAULT_PLACEMENT_RULES,
                        onClose: C,
                        isOpen: v,
                        closeOnClickAway: b = i.POPOVER_DEFAULT_CLOSE_ON_CLICK_AWAY,
                        closeOnEscape: x = i.POPOVER_DEFAULT_CLOSE_ON_ESCAPE,
                        closeOnScrollOutside: g = i.POPOVER_DEFAULT_CLOSE_ON_SCROLL_OUTSIDE,
                        closeOnResizeWindow: L = i.POPOVER_DEFAULT_CLOSE_ON_RESIZE_WINDOW,
                        closeOnTab: y = i.POPOVER_DEFAULT_CLOSE_ON_TAB,
                        anchorPositionerCardAppearanceClassname: S,
                        children: E,
                        role: I,
                        ariaLabelledby: R,
                        idOfContentWrapperElement: P,
                        anchored: w,
                        ariaMultiselectable: O,
                        mobilePositionerSide: T,
                        mobilePositionerCardAppearanceClassname: k,
                        refToContentWrapperElement: B = t,
                        isRtl: V,
                        focusFirstItemOnOpen: N = !0,
                        repositionTriggers: A = [],
                        repositionDependencies: j,
                        fixedHeader: _,
                        fixedFooter: D,
                        onScroll: M,
                        scrollRef: W,
                        mobileBreakpoint: F,
                        contentResize: Q = d.PopoverContentResize.AllowVerticalGrow + d.PopoverContentResize.AllowVerticalShrink + d.PopoverContentResize.AllowHorizontalGrow,
                        mobilePositionerStretch: H,
                        keyDownThrottleMs: z,
                        dataQaId: K
                    } = e,
                    G = (0, n.useContext)(c.AppContext).isRtl,
                    U = V ? ? G,
                    J = (0, a.useFunctionalRefObject)(B),
                    q = (0, n.useId)(),
                    Z = P ? ? q,
                    {
                        repositionTriggers: X,
                        refToContentWrapperElement: Y
                    } = (0, s.usePopoverCloseBehavior)({
                        onClose: C,
                        isOpen: v,
                        closeOnClickAway: b,
                        closeOnEscape: x,
                        closeOnResizeWindow: L,
                        closeOnScrollOutside: g,
                        closeOnTab: y,
                        refToContentWrapperElement: J,
                        excludeArea: w.at
                    }),
                    {
                        onKeyDown: $,
                        refToContentWrapperElement: ee
                    } = (0, u.usePopoverKeyboardNavigation)(N, z),
                    te = (0, l.useMergedRefs)([ee, Y]);
                return (0, o.jsx)(p.PopoverScrollable, {
                    anchored: w,
                    isRtl: U,
                    onClose: C,
                    isOpen: v,
                    anchorPositionerCardAppearanceClassname: S,
                    role: I,
                    ariaLabelledby: R,
                    ariaMultiselectable: O,
                    idOfContentWrapperElement: Z,
                    refObjectToContentWrapperElement: te,
                    placementRules: h,
                    width: r,
                    height: f,
                    children: E,
                    mobilePositionerSide: T,
                    mobilePositionerCardAppearanceClassname: k,
                    repositionTriggers: [...X, ...A],
                    repositionDependencies: j,
                    fixedFooter: D,
                    fixedHeader: _,
                    onScroll: M,
                    scrollRef: W,
                    onKeyDown: $,
                    contentResize: Q,
                    mobilePositionerStretch: H,
                    mobileBreakpoint: F,
                    dataQaId: K,
                    contentWrapperClassname: m.default.pkn
                })
            }
        },
        565014(e, t, r) {
            "use strict";
            r.d(t, {
                PopoverScrollable: () => p
            });
            var o = r(413274),
                n = r(779474),
                a = r(914487),
                i = r.n(a),
                s = r(930071),
                l = r(652832),
                c = r(144233),
                d = r(648581),
                u = r(769494);

            function p(e) {
                const t = (0, n.useRef)(null),
                    {
                        width: r = s.POPOVER_DEFAULT_WIDTH,
                        height: a = s.POPOVER_DEFAULT_HEIGHT,
                        placementRules: p = s.POPOVER_DEFAULT_PLACEMENT_RULES,
                        onClose: m,
                        isOpen: f,
                        anchorPositionerCardAppearanceClassname: h,
                        children: C,
                        role: v,
                        ariaLabelledby: b,
                        idOfContentWrapperElement: x,
                        anchored: g,
                        ariaMultiselectable: L,
                        mobilePositionerSide: y,
                        mobilePositionerCardAppearanceClassname: S,
                        mobilePositionerStretch: E,
                        refObjectToContentWrapperElement: I = t,
                        isRtl: R,
                        repositionTriggers: P,
                        repositionDependencies: w,
                        fixedHeader: O,
                        fixedFooter: T,
                        onScroll: k,
                        scrollRef: B,
                        onKeyDown: V,
                        contentResize: N,
                        mobileBreakpoint: A,
                        dataQaId: j,
                        contentWrapperClassname: _
                    } = e,
                    D = (0, n.useId)(),
                    M = x ? ? D,
                    W = (0,
                        l.useMergedRefs)([I]),
                    F = (0, n.useRef)(null),
                    Q = (0, l.useMergedRefs)([B, F]),
                    H = (0, o.jsx)("div", {
                        onKeyDown: V,
                        className: i()(_, u.default.eventWrapper),
                        children: (0, o.jsx)(d.PopoverContentVertical, {
                            fixedHeader: O,
                            fixedFooter: T,
                            onScroll: k,
                            scrollRef: Q,
                            children: C
                        })
                    });
                return (0, o.jsx)(c.Popover, {
                    anchored: g,
                    isRtl: R,
                    onClose: m,
                    isOpen: f,
                    anchorPositionerCardAppearanceClassname: h,
                    role: v,
                    ariaLabelledby: b,
                    ariaMultiselectable: L,
                    idOfContentWrapperElement: M,
                    refToContentWrapperElement: W,
                    placementRules: p,
                    width: r,
                    height: a,
                    children: H,
                    mobilePositionerSide: y,
                    mobilePositionerCardAppearanceClassname: S,
                    mobilePositionerStretch: E,
                    repositionTriggers: P,
                    repositionDependencies: w,
                    mobileBreakpoint: A,
                    dataQaId: j,
                    contentResize: N,
                    scrollContainer: F
                })
            }
        },
        127861(e, t, r) {
            "use strict";
            r.d(t, {
                usePopoverKeyboardNavigation: () => d
            });
            var o = r(779474),
                n = r(587168),
                a = r(356735),
                i = r(804097),
                s = r(201181),
                l = r(375349);
            const c = (e, t) => {
                const r = e(t, {
                    preventScroll: !0
                });
                r && (0, i.scrollPopoverItemIntoView)(r)
            };

            function d(e, t = 0) {
                const {
                    focusPrevLoop: r,
                    focusNextLoop: i,
                    focusFirst: d,
                    focusLast: u
                } = (0, o.useMemo)(() => (0, s.getSelectorKeyboardNavigation)(`[${a.DATA_IS_POPOVER_ITEM_BUTTON}]`), []);
                const p = (0, o.useCallback)(t => {
                        e && t && d(t)
                    }, [d, e]),
                    m = (0, o.useMemo)(() => (0, n.default)(c, t, {
                        leading: !1,
                        trailing: !0
                    }), [t]);
                return {
                    onKeyDown: function(e) {
                        const o = (0, l.hashFromEvent)(e),
                            n = e.currentTarget,
                            a = function(e) {
                                switch (e) {
                                    case 38:
                                        return r;
                                    case 40:
                                        return i;
                                    case 36:
                                        return d;
                                    case 35:
                                        return u
                                }
                            }(o);
                        a && (e.stopPropagation(), e.preventDefault(), t ? m(a, n) : c(a, n))
                    },
                    refToContentWrapperElement: p
                }
            }
        },
        804097(e, t, r) {
            "use strict";
            r.d(t, {
                scrollPopoverItemIntoView: () => a
            });
            var o = r(356735),
                n = r(893084);

            function a(e) {
                const t = e.closest(`[${o.DATA_IS_POPOVER_SCROLL_CONTAINER}]`);
                t ? new n.ScrollIntoViewHelper(t).scrollTo(e, {
                    duration: 0
                }) : e.scrollIntoView({
                    block: "nearest"
                })
            }
        },
        895549(e, t, r) {
            "use strict";
            r.d(t, {
                useNestedPopoverOpenState: () => l,
                useOnClosePopover: () => a,
                useRootPopoverOpenState: () => i
            });
            var o = r(779474),
                n = r(139081);

            function a(e, t) {
                return (0, o.useCallback)(r => {
                    t(), r && e.current ? .focus()
                }, [e, t])
            }

            function i(e) {
                const [t, r] = (0, o.useState)(!1), n = (0, o.useCallback)(() => {
                    r(!1)
                }, []);
                return {
                    isOpen: t,
                    onOpen: (0, o.useCallback)(() => {
                        r(!0)
                    }, []),
                    onClose: a(e, n)
                }
            }
            const s = new WeakMap;

            function l(e, t) {
                const [r, a] = (0, o.useState)(!1), i = (0, o.useCallback)((r, o = n.ClosePopoverLevelsMode.CurrentLevel) => {
                    a(!1), o === n.ClosePopoverLevelsMode.AllLevels ? t(r, o) : r && e.current ? .focus()
                }, [e, t]);
                (0, o.useEffect)(() => {
                    const e = s.get(t) ? ? new Set;
                    return e.add(i), s.set(t, e), () => {
                        const e = s.get(t);
                        e && (e.delete(i), 0 === e.size && s.delete(t))
                    }
                }, [i, t]);
                return {
                    isOpen: r,
                    onOpen: (0, o.useCallback)(() => {
                        const e = s.get(t);
                        if (e)
                            for (const t of e) t !== i && t(!1, n.ClosePopoverLevelsMode.CurrentLevel);
                        a(!0)
                    }, [t, i]),
                    onClose: i
                }
            }
        },
        201181(e, t, r) {
            "use strict";
            r.d(t, {
                getSelectorKeyboardNavigation: () => a
            });
            var o = r(448907),
                n = r(342126);

            function a(e, t) {
                const r = t => (r, a) => {
                        const i = document.activeElement || r,
                            s = (0, o.getSelectorTreeWalker)(r, e);
                        s.currentNode = i;
                        const l = t(s);
                        return l && (0, n.isHTMLOrSVGElement)(l) && l !== i ? (l.focus(a), l) : null
                    },
                    a = t ? e => e.previousNode() : o.getPreviousNonParent,
                    i = e => e.nextNode();
                return {
                    focusPrev: r(a),
                    focusNext: r(i),
                    focusFirst: r(o.getFirstDescendant),
                    focusLast: r(o.getLastDescendant),
                    focusPrevLoop: r(e => {
                        const t = a(e);
                        return t || (0, o.getLastDescendant)(e)
                    }),
                    focusNextLoop: r(e => {
                        const t = i(e);
                        return t || (0, o.getFirstDescendant)(e)
                    }),
                    focusIndex: (e, t, o) => r(e => {
                        e.currentNode = e.root;
                        for (let r = 0; r < t; r++) e.nextNode();
                        return e.nextNode()
                    })(e, o)
                }
            }
        },
        915090(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><path stroke="currentColor" stroke-width="1.2" d="m1.5 1.5 11 11m0-11-11 11" vector-effect="non-scaling-stroke"/></svg>'
        }
    }
]);