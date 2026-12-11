(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [23826], {
        757831(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => n
            });
            const n = {
                primary: "primary-IeQwPjcZ",
                gray: "gray-IeQwPjcZ",
                selected: "selected-IeQwPjcZ",
                grouped: "grouped-IeQwPjcZ",
                active: "active-IeQwPjcZ",
                disableActiveOnTouch: "disableActiveOnTouch-IeQwPjcZ",
                disableActiveStateStyles: "disableActiveStateStyles-IeQwPjcZ",
                withGrouped: "withGrouped-IeQwPjcZ",
                "quiet-primary": "quiet-primary-IeQwPjcZ",
                green: "green-IeQwPjcZ",
                red: "red-IeQwPjcZ",
                blue: "blue-IeQwPjcZ",
                secondary: "secondary-IeQwPjcZ",
                ghost: "ghost-IeQwPjcZ"
            }
        },
        674673(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => n
            });
            const n = {
                lightButton: "lightButton-kjRfTlfx",
                link: "link-kjRfTlfx",
                ltr: "ltr-kjRfTlfx",
                rtl: "rtl-kjRfTlfx",
                "typography-regular16px": "typography-regular16px-kjRfTlfx",
                "typography-medium16px": "typography-medium16px-kjRfTlfx",
                "typography-regular14px": "typography-regular14px-kjRfTlfx",
                "typography-semibold14px": "typography-semibold14px-kjRfTlfx",
                "typography-semibold16px": "typography-semibold16px-kjRfTlfx",
                content: "content-kjRfTlfx",
                nowrap: "nowrap-kjRfTlfx",
                ellipsisContainer: "ellipsisContainer-kjRfTlfx",
                textWrapContainer: "textWrapContainer-kjRfTlfx",
                textWrapWithEllipsis: "textWrapWithEllipsis-kjRfTlfx",
                slot: "slot-kjRfTlfx",
                caret: "caret-kjRfTlfx",
                activeCaret: "activeCaret-kjRfTlfx",
                xsmall: "xsmall-kjRfTlfx",
                withStartSlot: "withStartSlot-kjRfTlfx",
                withEndSlot: "withEndSlot-kjRfTlfx",
                noContent: "noContent-kjRfTlfx",
                wrap: "wrap-kjRfTlfx",
                small: "small-kjRfTlfx",
                medium: "medium-kjRfTlfx"
            }
        },
        187499(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => n
            });
            const n = {
                wrapper: "wrapper-hct2yJvK",
                animated: "animated-hct2yJvK",
                pulsation: "pulsation-hct2yJvK"
            }
        },
        429142(e, t, o) {
            "use strict";
            o.d(t, {
                AppContext: () => n
            });
            const n = (0, o(779474).createContext)({
                isOnMobileAppPage: () => !1,
                isRtl: !1,
                locale: "en",
                renderMode: "legacy"
            })
        },
        819720(e, t, o) {
            "use strict";

            function n(e, t) {
                return t || null == e || ("string" == typeof e || Array.isArray(e)) && 0 === e.length
            }
            o.d(t, {
                isIconOnly: () => n
            })
        },
        287368(e, t, o) {
            "use strict";
            o.d(t, {
                useLightButtonClasses: () => d
            });
            var n = o(779474),
                i = o(914487),
                r = o.n(i),
                s = o(158343),
                a = o(144797),
                l = o(819720),
                c = o(357228);
            const u = n.createContext({
                    isInButtonGroup: !1,
                    isGroupPrimary: !1
                }),
                d = (e, t, o) => {
                    const i = (0, n.useContext)(a.CustomBehaviourContext),
                        {
                            className: d,
                            isSelected: p,
                            children: h,
                            showCaret: f,
                            forceDirection: x,
                            iconOnly: C,
                            color: m = s.ButtonColor.Gray,
                            variant: g = s.ButtonVariant.Primary,
                            size: v = s.ButtonSize.Medium,
                            enableActiveStateStyles: P = i.enableActiveStateStyles,
                            typography: R,
                            isLink: b = !1,
                            textWrap: O,
                            isActive: E,
                            startSlot: y,
                            endSlot: A
                        } = t,
                        T = e[`typography-${((e,t)=>{if(t)return t;switch(e){case s.ButtonSize.XSmall:return s.ButtonTypography.Regular14px;case s.ButtonSize.Small:case s.ButtonSize.Medium:return s.ButtonTypography.Regular16px;default:return""}})(v,R||void 0)}`],
                        w = (0, n.useContext)(c.ControlGroupContext),
                        {
                            isInButtonGroup: S,
                            isGroupPrimary: L
                        } = (0, n.useContext)(u);
                    return r()(d, e.lightButton, b && e.link, E && e.active, p && e.selected, (0,
                        l.isIconOnly)(h, C) && e.noContent, !!y && e.withStartSlot, (f || !!A) && e.withEndSlot, o && e.withGrouped, x && e[x], e[L ? "primary" : g], e[L ? "gray" : m], e[v], T, !P && e.disableActiveStateStyles, w.isGrouped && e.grouped, O && e.wrap, S && e.disableActiveOnTouch)
                }
        },
        675267(e, t, o) {
            "use strict";
            o.d(t, {
                LightButtonContent: () => C
            });
            var n = o(413274),
                i = (o(779474), o(914487)),
                r = o.n(i),
                s = o(190276),
                a = o(819720),
                l = o(867481),
                c = o(158343),
                u = o(9351),
                d = o.n(u),
                p = o(194648),
                h = o.n(p),
                f = o(674673);
            const x = (e, t) => (0, n.jsx)(l.Icon, {
                className: r()(f.default.caret, e && f.default.activeCaret),
                icon: t === c.ButtonSize.XSmall ? h() : d()
            });

            function C(e) {
                const {
                    showCaret: t,
                    iconOnly: o,
                    ellipsis: i = !0,
                    textWrap: l,
                    tooltipText: c,
                    children: u,
                    endSlot: d,
                    startSlot: p,
                    isActiveCaret: h,
                    size: C
                } = e;
                [d, t].filter(e => !!e);
                return (0, n.jsxs)(n.Fragment, {
                    children: [p && (0, n.jsx)("span", {
                        className: r()(f.default.slot, f.default.startSlot),
                        children: p
                    }), !(0, a.isIconOnly)(u, o) && (0, n.jsx)("span", {
                        className: r()(f.default.content, !l && f.default.nowrap, "apply-overflow-tooltip", "apply-overflow-tooltip--check-children-recursively", "apply-overflow-tooltip--allow-text"),
                        "data-overflow-tooltip-text": c ? ? (0, s.getTextForTooltip)(u),
                        children: l || i ? (0, n.jsx)("span", {
                            className: r()(!l && i && f.default.ellipsisContainer, l && f.default.textWrapContainer, l && i && f.default.textWrapWithEllipsis),
                            children: u
                        }) : u
                    }), d && (0, n.jsx)("span", {
                        className: r()(f.default.slot, f.default.endSlot),
                        children: d
                    }), t && x(h, C)]
                })
            }
        },
        421347(e, t, o) {
            "use strict";
            o.d(t, {
                LightButton: () => d
            });
            var n = o(413274),
                i = o(779474),
                r = o(357228),
                s = o(715639),
                a = o(287368),
                l = o(675267),
                c = o(674673),
                u = o(757831);

            function d(e) {
                const {
                    isGrouped: t
                } = i.useContext(r.ControlGroupContext), {
                    reference: o,
                    className: d,
                    isSelected: p,
                    children: h,
                    iconOnly: f,
                    ellipsis: x,
                    showCaret: C,
                    forceDirection: m,
                    endSlot: g,
                    startSlot: v,
                    color: P,
                    variant: R,
                    size: b,
                    enableActiveStateStyles: O,
                    typography: E,
                    textWrap: y = !1,
                    maxLines: A,
                    style: T = {},
                    isActive: w,
                    tooltipText: S,
                    role: L,
                    dataQaId: _,
                    ariaLabel: j,
                    name: N,
                    onFocus: I,
                    onBlur: M,
                    onMouseEnter: W,
                    onMouseLeave: D,
                    onMouseOver: k,
                    onMouseOut: F,
                    onClick: B,
                    onAnimationEnd: z,
                    onPointerOver: V,
                    onPointerOut: Q,
                    onKeyDown: G,
                    autoFocus: H,
                    isActiveCaret: Z,
                    id: U,
                    disabled: X,
                    tabIndex: K,
                    value: Y,
                    title: q,
                    type: J,
                    ...$
                } = e, ee = (0, s.filterDataProps)($), te = (0, s.filterAriaProps)($), oe = y ? A ? ? 2 : 1, ne = oe > 0 ? { ...T,
                    "--ui-lib-light-button-content-max-lines": oe
                } : T;
                return (0, n.jsx)("button", {
                    name: N,
                    onFocus: I,
                    onBlur: M,
                    onMouseEnter: W,
                    onMouseLeave: D,
                    onMouseOver: k,
                    onMouseOut: F,
                    onClick: B,
                    onAnimationEnd: z,
                    onPointerOver: V,
                    onPointerOut: Q,
                    onKeyDown: G,
                    autoFocus: H,
                    id: U,
                    disabled: X,
                    tabIndex: K,
                    value: Y,
                    title: q,
                    type: J,
                    "data-qa-id": _,
                    "aria-label": j,
                    ...ee,
                    ...te,
                    className: (0, a.useLightButtonClasses)({ ...u.default,
                        ...c.default
                    }, {
                        className: d,
                        isSelected: p,
                        children: h,
                        iconOnly: f,
                        showCaret: C,
                        forceDirection: m,
                        endSlot: g,
                        startSlot: v,
                        color: P,
                        variant: R,
                        size: b,
                        enableActiveStateStyles: O,
                        typography: E,
                        textWrap: y,
                        isActive: w
                    }, t),
                    ref: o,
                    style: ne,
                    role: L,
                    children: (0, n.jsx)(l.LightButtonContent, {
                        showCaret: C,
                        size: b,
                        isActiveCaret: C && (w || p || Z),
                        iconOnly: f,
                        ellipsis: x,
                        textWrap: y,
                        tooltipText: S,
                        endSlot: g,
                        startSlot: v,
                        children: h
                    })
                })
            }
        },
        357228(e, t, o) {
            "use strict";
            o.d(t, {
                ControlGroupContext: () => n
            });
            const n = o(779474).createContext({
                isGrouped: !1,
                cellState: {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                }
            })
        },
        144797(e, t, o) {
            "use strict";
            o.d(t, {
                CustomBehaviourContext: () => n
            });
            const n = (0, o(779474).createContext)({
                enableActiveStateStyles: !0
            });
            n.displayName = "CustomBehaviourContext"
        },
        661737(e, t, o) {
            "use strict";
            o.d(t, {
                useMatchMedia: () => r,
                useSafeMatchMedia: () => i
            });
            var n = o(779474);

            function i(e, t = !1) {
                const [o, i] = (0, n.useState)(t);
                return (0, n.useEffect)(() => {
                    const t = window.matchMedia(e);

                    function o() {
                        i(t.matches)
                    }
                    return o(), t.addEventListener("change", o), () => {
                        t.removeEventListener("change", o)
                    }
                }, [e]), o
            }

            function r(e) {
                const t = (0, n.useMemo)(() => window.matchMedia(e).matches, []);
                return i(e, t)
            }
        },
        356735(e, t, o) {
            "use strict";
            o.d(t, {
                DATA_IS_CONTEXT_ACTION: () => r,
                DATA_IS_POPOVER_ITEM_BUTTON: () => i,
                DATA_IS_POPOVER_SCROLL_CONTAINER: () => s,
                DATA_NESTED_POPOVER_OPEN: () => n
            });
            const n = "data-nested-popover-open",
                i = "data-is-popover-item-button",
                r = "data-is-popover-context-action",
                s = "data-is-popover-scroll-container"
        },
        930071(e, t, o) {
            "use strict";
            o.d(t, {
                POPOVER_DEFAULT_CLOSE_ON_CLICK_AWAY: () => l,
                POPOVER_DEFAULT_CLOSE_ON_ESCAPE: () => a,
                POPOVER_DEFAULT_CLOSE_ON_RESIZE_WINDOW: () => u,
                POPOVER_DEFAULT_CLOSE_ON_SCROLL_OUTSIDE: () => c,
                POPOVER_DEFAULT_CLOSE_ON_TAB: () => d,
                POPOVER_DEFAULT_HEIGHT: () => r,
                POPOVER_DEFAULT_PLACEMENT_RULES: () => s,
                POPOVER_DEFAULT_WIDTH: () => i
            });
            var n = o(814624);
            const i = [{
                    by: "anchor",
                    type: "min"
                }, {
                    by: "content"
                }],
                r = [],
                s = [n.PLACEMENT_BOTTOM_ALIGN_LEFT, n.PLACEMENT_TOP_ALIGN_LEFT, n.PLACEMENT_BOTTOM_ALIGN_RIGHT, n.PLACEMENT_TOP_ALIGN_RIGHT],
                a = !0,
                l = "pointerdown",
                c = !0,
                u = !0,
                d = !0
        },
        648581(e, t, o) {
            "use strict";
            o.d(t, {
                PopoverContentVertical: () => g
            });
            var n = o(413274),
                i = o(779474),
                r = o(914487),
                s = o.n(r),
                a = o(356735);
            const l = "scrollContainer-zG2CqDe2";
            const c = "flex-go0ZeNQF",
                u = "fixedHeader-go0ZeNQF",
                d = "fixedFooter-go0ZeNQF",
                p = "mainScrollWrapper-go0ZeNQF",
                h = "fixedHeaderContent-go0ZeNQF",
                f = "fixedFooterContent-go0ZeNQF",
                x = "noScroll-go0ZeNQF",
                C = "main-go0ZeNQF",
                m = "mainContent-go0ZeNQF";

            function g(e) {
                const {
                    children: t,
                    fixedHeader: o,
                    fixedFooter: r,
                    onScroll: g,
                    scrollRef: v,
                    dataQaId: P
                } = e, {
                    scrollCompensation: R,
                    scrollPaddingContainer: b
                } = function() {
                    const [e, t] = (0, i.useState)(void 0), o = (0, i.useCallback)(e => {
                        e && t(t => t || e.offsetWidth - e.clientWidth)
                    }, []);
                    return {
                        scrollCompensation: void 0 !== e ? -e + "px" : void 0,
                        scrollPaddingContainer: (0, n.jsx)("div", {
                            className: l,
                            ref: o
                        })
                    }
                }();
                return (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsxs)("div", {
                        "data-qa-id": P,
                        className: c,
                        children: [(0, n.jsx)("div", {
                            className: s()(u, o && h),
                            children: o
                        }), (0, n.jsx)("div", {
                            className: s()(p, void 0 === R && x),
                            onScroll: g,
                            ref: v,
                            [a.DATA_IS_POPOVER_SCROLL_CONTAINER]: "true",
                            style: {
                                "--ui-lib-private-popoverContentVertical-scroll-compensation": R
                            },
                            children: (0, n.jsx)("div", {
                                className: s()(C, t && m),
                                children: t
                            })
                        }), (0, n.jsx)("div", {
                            className: s()(d, r && f),
                            children: r
                        })]
                    }), b]
                })
            }
        },
        261578(e, t, o) {
            "use strict";
            o.d(t, {
                PopoverContextProvider: () => l,
                usePopoverContext: () => c
            });
            var n = o(413274),
                i = o(779474),
                r = o(380250);
            const s = {
                    closePopover: () => {},
                    isRtl: !1,
                    isInPopover: !1,
                    isAnchorPositioner: !1,
                    isMobilePositioner: !1
                },
                a = (0, i.createContext)(s);

            function l(e) {
                const {
                    positioner: t,
                    onClose: o,
                    isRtl: s,
                    children: l,
                    onPopoverContentResize: c
                } = e, u = (0, i.useMemo)(() => ({
                    closePopover: o,
                    isRtl: s,
                    isInPopover: !0,
                    onPopoverContentResize: c,
                    isAnchorPositioner: t === r.PositionerContextValue.Anchor,
                    isMobilePositioner: t === r.PositionerContextValue.Mobile
                }), [o, s, c, t]);
                return (0, n.jsx)(a.Provider, {
                    value: u,
                    children: (0, n.jsx)(r.PositionerContextProvider, {
                        positioner: t,
                        children: l
                    })
                })
            }

            function c() {
                return (0, i.useContext)(a)
            }
        },
        144233(e, t, o) {
            "use strict";
            o.d(t, {
                Popover: () => z
            });
            var n = o(413274),
                i = o(779474),
                r = o(914487),
                s = o.n(r),
                a = o(990443),
                l = o(5151),
                c = o(668806),
                u = o(813588),
                d = o(587168),
                p = o(652832),
                h = o(756067);
            const f = "bodyNoScroll-fOIRKAtH";

            function x(e = !0) {
                const t = window.innerWidth - document.body.clientWidth;
                var o, n;
                if (e || !h.isSafari || 0 === t) return document.body.style.setProperty("--ui-lib-private-scrollTrap-scroll-width", `${t}px`), o = document.body, n = f, o.className = [o.className, n].join(" "), () => {
                    ! function(e, t) {
                        const o = e.className.replace(t, ""),
                            n = o.split(" ").filter(Boolean).join(" ");
                        e.className = n
                    }(document.body, f), document.body.classList.contains(f) || document.body.style.removeProperty("--ui-lib-private-scrollTrap-scroll-width")
                }
            }
            const C = "scrollTrap-Ln0AIW4F",
                m = "scrollTrapContent-Ln0AIW4F",
                g = e => {
                    e && v(e)
                };

            function v(e) {
                e.scrollTop = 5e3, e.scrollLeft = 5e3
            }

            function P(e) {
                const {
                    reference: t,
                    disableSafariScrollbars: o = !0
                } = e, r = (0, p.useMergedRefs)([g, t]), s = function() {
                    const e = (0, i.useMemo)(() => (0, d.default)(v, 100), []);
                    return (0, i.useEffect)(() => () => e.cancel(), [e]), t => e(t.currentTarget)
                }();
                return (0, i.useLayoutEffect)(() => x(o), [o]), (0, n.jsxs)("div", {
                    className: C,
                    ref: r,
                    onScroll: s,
                    children: [e.children, (0, n.jsx)("div", {
                        className: m
                    })]
                })
            }
            var R = o(793023),
                b = o(214041);
            const O = "stub-IuhOjouY";

            function E() {
                return h.isSafari && h.isIOS ? (0, n.jsx)(n.Fragment, {
                    children: (0, b.createPortal)((0, n.jsx)("div", {
                        className: O
                    }), document.body)
                }) : null
            }
            const y = {
                content: "content-af0LCgy5",
                stretch: "stretch-af0LCgy5",
                begin: "begin-af0LCgy5",
                end: "end-af0LCgy5",
                top: "top-af0LCgy5",
                bottom: "bottom-af0LCgy5",
                backdrop: "backdrop-af0LCgy5"
            };
            var A = function(e) {
                return e.SideBegin = "begin", e.SideEnd = "end", e.Top = "top", e.Bottom = "bottom", e
            }({});

            function T(e) {
                const t = (0, i.useRef)(null),
                    {
                        isOpen: o,
                        onClose: r,
                        children: d,
                        cardAppearanceClassname: p,
                        anchoredAt: h,
                        refToContentWrapperElement: f = t,
                        side: x = "bottom",
                        idOfContentWrapperElement: C,
                        ariaLabelledby: m,
                        ariaMultiselectable: g,
                        role: v,
                        stretch: b,
                        dataQaId: O
                    } = e,
                    A = (0, c.useFunctionalRefObject)(f);
                return (0, a.useAnchorPortalPair)(h, A), o ? (0, n.jsxs)(n.Fragment, {
                    children: [(0, n.jsx)(l.Portal, {
                        children: (0, n.jsxs)(P, {
                            reference: A,
                            disableSafariScrollbars: !1,
                            children: [(0, n.jsx)("div", { ...(0, R.contentProps)(C, m, g, v),
                                "data-qa-id": O,
                                className: s()(y.content, y[x], p, b && y.stretch),
                                children: d
                            }), (0, n.jsx)("div", {
                                role: "presentation",
                                "data-qa-id": (0, u.dataQaIds)(`${u.UI_LIB_DATA_QA_ID_PREFIX}mobile-positioner-backdrop`, O),
                                className: y.backdrop,
                                onClick: () => {
                                    r(!1)
                                },
                                onPointerDown: e => {
                                    e.stopPropagation()
                                }
                            })]
                        })
                    }), "bottom" === x && (0, n.jsx)(E, {})]
                }) : null
            }
            var w = o(661737),
                S = o(261578),
                L = o(217325),
                _ = o(402313),
                j = o(681344),
                N = o(592055),
                I = o(468382),
                M = o(380250),
                W = o(80153),
                D = o(789702);

            function k(e) {
                const t = (0, i.useRef)(null),
                    {
                        anchoredAt: o,
                        isOpen: r,
                        refObjectToContentWrapperElement: s = t,
                        width: l,
                        height: c,
                        isRtl: u,
                        placementRules: d,
                        anchorPositionerCardAppearanceClassname: p,
                        children: h,
                        role: f,
                        ariaLabelledby: x,
                        ariaMultiselectable: C,
                        idOfContentWrapperElement: m,
                        onPlacementRuleSelected: g,
                        getRootRect: v,
                        repositionTriggers: P,
                        contentResize: R,
                        repositionDependencies: b,
                        dataQaId: O,
                        scrollContainer: E
                    } = e,
                    y = (0, D.useRefRect)(o, r, P, b);
                return (0, a.useAnchorPortalPair)(o, s), y ? (0, n.jsx)(W.RectanglePositioner, {
                    width: l,
                    height: c,
                    isRtl: u,
                    isOpen: r,
                    placementRules: d,
                    anchorPositionerCardAppearanceClassname: p,
                    children: h,
                    role: f,
                    ariaLabelledby: x,
                    ariaMultiselectable: C,
                    idOfContentWrapperElement: m,
                    refObjectToContentWrapperElement: s,
                    anchoredAt: y,
                    onPlacementRuleSelected: g,
                    getRootRect: v,
                    contentResize: R,
                    repositionTriggers: P,
                    repositionDependencies: b,
                    dataQaId: O,
                    scrollContainer: E
                }) : null
            }

            function F(e) {
                const t = (0, i.useRef)(null),
                    {
                        anchored: o,
                        placementRules: r,
                        width: s,
                        height: a,
                        isOpen: l,
                        isRtl: u,
                        anchorPositionerCardAppearanceClassname: d,
                        refToContentWrapperElement: p = t,
                        idOfContentWrapperElement: h,
                        ariaLabelledby: f,
                        ariaMultiselectable: x,
                        role: C,
                        children: m,
                        getRootRect: g,
                        repositionTriggers: v,
                        repositionDependencies: P,
                        contentResize: R,
                        dataQaId: b,
                        scrollContainer: O
                    } = e,
                    E = (0, c.useFunctionalRefObject)(p);
                switch (o.type) {
                    case "element":
                        return (0, n.jsx)(k, {
                            placementRules: r,
                            width: s,
                            height: a,
                            isOpen: l,
                            isRtl: u,
                            anchorPositionerCardAppearanceClassname: d,
                            refObjectToContentWrapperElement: E,
                            idOfContentWrapperElement: h,
                            ariaLabelledby: f,
                            ariaMultiselectable: x,
                            role: C,
                            children: m,
                            anchoredAt: o.at,
                            getRootRect: g,
                            repositionTriggers: v,
                            contentResize: R,
                            repositionDependencies: P,
                            dataQaId: b,
                            scrollContainer: O
                        });
                    case "rectangle":
                        return (0, n.jsx)(W.RectanglePositioner, {
                            placementRules: r,
                            width: s,
                            height: a,
                            isOpen: l,
                            isRtl: u,
                            anchorPositionerCardAppearanceClassname: d,
                            refObjectToContentWrapperElement: E,
                            idOfContentWrapperElement: h,
                            ariaLabelledby: f,
                            ariaMultiselectable: x,
                            role: C,
                            children: m,
                            anchoredAt: o.at,
                            getRootRect: g,
                            contentResize: R,
                            repositionDependencies: P,
                            repositionTriggers: v,
                            dataQaId: b,
                            scrollContainer: O
                        })
                }
            }
            const B = {
                    contentDefaultAppearanceMobile: "contentDefaultAppearanceMobile-g8RohgNX",
                    begin: "begin-g8RohgNX",
                    end: "end-g8RohgNX",
                    top: "top-g8RohgNX",
                    bottom: "bottom-g8RohgNX",
                    contentDefaultAppearance: "contentDefaultAppearance-g8RohgNX",
                    glass: "glass-g8RohgNX",
                    onGlass: "onGlass-g8RohgNX",
                    appearing: "appearing-g8RohgNX",
                    motionAppearFade: "motionAppearFade-g8RohgNX",
                    motionAppearGrow: "motionAppearGrow-g8RohgNX"
                },
                z = (0, L.ignoreOnSSR)(function(e) {
                    const {
                        isRtl: t
                    } = (0, S.usePopoverContext)(), o = (0, i.useContext)(I.GlassSurfaceContext), {
                        isOpen: r,
                        onClose: a,
                        mobilePositionerSide: l = A.Bottom,
                        mobilePositionerCardAppearanceClassname: c = s()(B.contentDefaultAppearanceMobile, B[l]),
                        refToContentWrapperElement: u,
                        isRtl: d = t,
                        children: p,
                        anchorPositionerCardAppearanceClassname: h = s()(B.contentDefaultAppearance, !(0,
                            N.isGlassDisabled)() && (o ? B.onGlass : B.glass)),
                        role: f,
                        ariaLabelledby: x,
                        ariaMultiselectable: C,
                        idOfContentWrapperElement: m,
                        placementRules: g,
                        width: v,
                        height: P,
                        anchored: R,
                        getRootRect: b,
                        mobilePositionerStretch: O,
                        repositionTriggers: E = [],
                        repositionDependencies: y,
                        mobileBreakpoint: L,
                        contentResize: W,
                        dataQaId: D,
                        scrollContainer: k
                    } = e, {
                        isInPopover: z
                    } = (0, S.usePopoverContext)(), {
                        isMobilePositioner: V
                    } = (0, M.usePositionerContext)(), Q = (0, w.useMatchMedia)(L ? ? _.DEFAULT_POPOVER_BREAKPOINT), G = (0, i.useMemo)(j.createSignal, []);
                    return (void 0 === L && z ? V : Q) ? (0, n.jsx)(T, {
                        isOpen: r,
                        onClose: a,
                        cardAppearanceClassname: c,
                        refToContentWrapperElement: u,
                        idOfContentWrapperElement: m,
                        anchoredAt: "element" === R.type ? R.at : void 0,
                        children: (0, n.jsx)(S.PopoverContextProvider, {
                            positioner: M.PositionerContextValue.Mobile,
                            onClose: a,
                            isRtl: d,
                            children: p
                        }),
                        role: f,
                        ariaLabelledby: x,
                        ariaMultiselectable: C,
                        side: l,
                        stretch: O,
                        dataQaId: D
                    }) : (0, n.jsx)(F, {
                        anchored: R,
                        isRtl: d,
                        isOpen: r,
                        anchorPositionerCardAppearanceClassname: s()(h, B.appearing),
                        role: f,
                        ariaLabelledby: x,
                        ariaMultiselectable: C,
                        idOfContentWrapperElement: m,
                        refToContentWrapperElement: u,
                        placementRules: g,
                        getRootRect: b,
                        width: v,
                        height: P,
                        children: (0, n.jsx)(S.PopoverContextProvider, {
                            positioner: M.PositionerContextValue.Anchor,
                            onClose: a,
                            isRtl: d,
                            onPopoverContentResize: G.fire,
                            children: p
                        }),
                        repositionTriggers: [...E, G],
                        repositionDependencies: y,
                        contentResize: W,
                        dataQaId: D,
                        scrollContainer: k
                    })
                })
        },
        507478(e, t, o) {
            "use strict";

            function n(e, t) {
                return t.x <= e.x && e.x <= t.x + t.width && t.y <= e.y && e.y <= t.y + t.height
            }
            o.d(t, {
                isInRect: () => n
            })
        },
        80153(e, t, o) {
            "use strict";
            o.d(t, {
                PopoverContentResize: () => g,
                RectanglePositioner: () => v
            });
            var n = o(413274),
                i = o(779474),
                r = o(914487),
                s = o.n(r),
                a = o(887638),
                l = o(5151),
                c = o(780782),
                u = o(647351),
                d = o(652832),
                p = o(478243),
                h = o(323084),
                f = o(793023),
                x = o(166114),
                C = o(676792),
                m = o(321079),
                g = function(e) {
                    return e[e.AllowHorizontalShrink = 1] = "AllowHorizontalShrink", e[e.AllowHorizontalGrow = 2] = "AllowHorizontalGrow", e[e.AllowVerticalShrink = 4] = "AllowVerticalShrink", e[e.AllowVerticalGrow = 8] = "AllowVerticalGrow", e
                }({});

            function v(e) {
                const {
                    isRtl: t,
                    anchoredAt: o,
                    isOpen: r,
                    placementRules: g,
                    anchorPositionerCardAppearanceClassname: v,
                    refObjectToContentWrapperElement: R,
                    children: b,
                    onPlacementRuleSelected: O,
                    getRootRect: E = u.getWindowRect,
                    idOfContentWrapperElement: y,
                    ariaLabelledby: A,
                    ariaMultiselectable: T,
                    role: w,
                    width: S,
                    height: L,
                    repositionTriggers: _ = [],
                    repositionDependencies: j = [],
                    contentResize: N = 15,
                    dataQaId: I,
                    scrollContainer: M,
                    assumeNoContentWrap: W
                } = e, D = (0, i.useMemo)(() => (0, p.isArray)(g) ? g : [g], [g]), k = (0, i.useRef)(null), [F, B] = (0, i.useState)(void 0), z = (0, h.useTriggersToKey)(_);
                (0, i.useLayoutEffect)(() => {
                    if (!r || !k.current) return void B(void 0);
                    const e = (0, c.chosePosition)(o, k.current, E(), D, {
                        rtl: !!t,
                        scrollContainer: M ? .current,
                        maxHeightCssProperty: "--ui-lib-private-positioner-screenRestrictionMaxHeight",
                        maxWidthCssProperty: "--ui-lib-private-positioner-screenRestrictionMaxWidth",
                        contentOverflowWrap: !W
                    });
                    B({ ...e,
                        anchoredPx: {
                            x: (0, C.snapToDevicePixels)(e.anchoredPx.x, window.devicePixelRatio),
                            y: (0, C.snapToDevicePixels)(e.anchoredPx.y, window.devicePixelRatio)
                        }
                    })
                }, [o, k, E, D, r, z, t, M, W, ...j]),
                (0, i.useEffect)(() => {
                    if (F ? .rule && O) return O(F.rule)
                }, [F ? .rule, O]);
                const V = (0, d.useMergedRefs)([R, k]);
                if (!r) return null;
                const {
                    classnames: Q,
                    style: G
                } = function(e, t, o) {
                    const n = [],
                        i = {},
                        r = {
                            width: t,
                            height: o
                        };
                    for (const t of ["width", "height"]) {
                        const o = r[t];
                        (Array.isArray(o) ? o : [o]).filter(a.isExistent).forEach(o => {
                            switch (o.by) {
                                case "content":
                                    return;
                                case "class":
                                    return void n.push(o.className);
                                case "anchor":
                                    {
                                        const n = o.type ? ? "exact";i[P[t][n]] = (0, x.px)(e[t])
                                    }
                            }
                        })
                    }
                    return {
                        classnames: n,
                        style: i
                    }
                }(o, S, L), H = [v, m.default.positioner], Z = !(1 & N), U = !(2 & N), X = !(4 & N), K = !(8 & N), Y = s()(Z && m.default.noHorizontalShrink, U && m.default.noHorizontalGrow, X && m.default.noVerticalShrink, K && m.default.noVerticalGrow), q = { ...G,
                    "--ui-lib-out-positioner-anchorWidth": (0, x.px)(o.width),
                    "--ui-lib-out-positioner-anchorHeight": (0, x.px)(o.height),
                    "--ui-lib-out-positioner-anchorTop": (0, x.px)(o.y),
                    "--ui-lib-out-positioner-anchorLeft": (0, x.px)(o.x)
                };
                return (0, n.jsx)(l.Portal, {
                    className: m.default.portal,
                    children: void 0 === F ? (0, n.jsx)("div", {
                        className: s()(m.default.invisible, ...Q, ...H, Y),
                        style: q,
                        ref: V,
                        "data-qa-id": I,
                        children: b
                    }) : (0, n.jsx)("div", {
                        className: s()(...H, ...Q, Y),
                        style: {
                            "--ui-lib-out-positioner-contentPointX": F.contentPointFraction.x,
                            "--ui-lib-out-positioner-contentPointY": F.contentPointFraction.y,
                            "--ui-lib-out-positioner-anchoredX": (0, x.px)(F.anchoredPx.x),
                            "--ui-lib-out-positioner-anchoredY": (0, x.px)(F.anchoredPx.y),
                            "--ui-lib-private-positioner-screenRestrictionMaxWidth": (0, x.px)(F.maxContentSizePx.width),
                            "--ui-lib-private-positioner-screenRestrictionMaxHeight": (0, x.px)(F.maxContentSizePx.height),
                            "--ui-lib-out-positioner-contentHeight": (0, x.px)(F.contentSizePx.height),
                            "--ui-lib-out-positioner-contentWidth": (0, x.px)(F.contentSizePx.width),
                            ...q
                        },
                        ...(0, f.contentProps)(y, A, T, w),
                        ref: V,
                        "data-qa-id": I,
                        children: b
                    })
                })
            }
            const P = {
                height: {
                    exact: "--ui-lib-private-positioner-anchorExactHeight",
                    max: "--ui-lib-private-positioner-anchorMaxHeight",
                    min: "--ui-lib-private-positioner-anchorMinHeight"
                },
                width: {
                    exact: "--ui-lib-private-positioner-anchorExactWidth",
                    max: "--ui-lib-private-positioner-anchorMaxWidth",
                    min: "--ui-lib-private-positioner-anchorMinWidth"
                }
            }
        },
        990443(e, t, o) {
            "use strict";
            o.d(t, {
                isElementContainsElementThroughPortals: () => d,
                isXYInsideElementThroughPortals: () => u,
                useAnchorPortalPair: () => c
            });
            var n = o(779474),
                i = o(826408),
                r = o(507478);
            const s = new Map;
            let a = 0;

            function l(e) {
                const t = (0, n.useCallback)(() => {
                    const t = (0, i.ensure)(e);
                    return "current" in t ? t.current : t()
                }, [e]);
                if (e) return t
            }

            function c(e, t) {
                const o = l(e),
                    i = l(t);
                (0, n.useEffect)(() => {
                    if (o && i) return function(e, t) {
                        const o = a++;
                        return s.set(o, [e, t]), () => {
                            s.delete(o)
                        }
                    }(o, i)
                }, [o, i])
            }

            function u(e, t, o) {
                if (function(e, t, o) {
                        return (0, r.isInRect)({
                            x: t,
                            y: o
                        }, e.getBoundingClientRect())
                    }(e, t, o)) return !0;
                for (const n of s.values()) {
                    const i = n[0](),
                        r = n[1]();
                    if (i && r && e.contains(i) && u(r, t, o)) return !0
                }
                return !1
            }

            function d(e, t) {
                if (e.contains(t)) return !0;
                for (const o of s.values()) {
                    const n = o[0](),
                        i = o[1]();
                    if (n && i && e.contains(n) && d(i, t)) return !0
                }
                return !1
            }
        },
        380250(e, t, o) {
            "use strict";
            o.d(t, {
                PositionerContextProvider: () => u,
                PositionerContextValue: () => c,
                usePositionerContext: () => d
            });
            var n = o(413274),
                i = o(779474);
            const r = "mobileContext-Vxn4LhYL",
                s = "anchorContext-Vxn4LhYL",
                a = {
                    isAnchorPositioner: !1,
                    isMobilePositioner: !1
                },
                l = (0, i.createContext)(a);
            var c = function(e) {
                return e.Anchor = "anchor", e.Mobile = "mobile", e
            }({});

            function u(e) {
                const {
                    positioner: t,
                    children: o
                } = e, a = (0, i.useMemo)(() => ({
                    isAnchorPositioner: "anchor" === t,
                    isMobilePositioner: "mobile" === t
                }), [t]);
                return (0, n.jsx)(l.Provider, {
                    value: a,
                    children: (0, n.jsx)("div", {
                        className: "mobile" === t ? r : s,
                        children: o
                    })
                })
            }

            function d() {
                return (0, i.useContext)(l)
            }
        },
        969233(e, t, o) {
            "use strict";
            o.d(t, {
                isInExcludedArea: () => i
            });
            var n = o(507478);

            function i(e, t) {
                if (!t) return !1;
                const o = "current" in t ? t.current ? .getBoundingClientRect() : t;
                return !!o && (0, n.isInRect)(e, o)
            }
        },
        596499(e, t, o) {
            "use strict";
            o.d(t, {
                usePopoverCloseBehavior: () => g
            });
            var n = o(779474),
                i = o(668806),
                r = o(930071),
                s = o(30482),
                a = o(139081),
                l = o(583069),
                c = function(e) {
                    return e[e.None = 0] = "None", e[e.Horizontal = 1] = "Horizontal", e[e.Vertical = 2] = "Vertical", e[e.Both = 3] = "Both", e
                }({});
            var u = o(256416);

            function d(e, t, o) {
                const i = (0, s.useWindowResizeTrigger)(!o.closeOnResizeWindow && e);
                ! function(e, t, o) {
                    const i = (0, n.useRef)({
                            clientWidth: void 0,
                            clientHeight: void 0
                        }),
                        r = (0, n.useMemo)(() => function(e) {
                            const t = [];
                            return 1 & e && t.push("clientWidth"), 2 & e && t.push("clientHeight"), t
                        }(o), [o]);
                    (0, l.useConditionalEffect)(e && 0 !== o, () => {
                        const e = () => {
                            r.forEach(e => {
                                const o = document.documentElement[e];
                                void 0 !== i.current[e] ? i.current[e] !== o && (t(!0, a.ClosePopoverLevelsMode.CurrentLevel), i.current[e] = o) : i.current[e] = o
                            })
                        };
                        return e(), window.addEventListener("resize", e, !0), () => {
                            window.removeEventListener("resize", e, !0), i.current = {
                                clientWidth: void 0,
                                clientHeight: void 0
                            }
                        }
                    }, [t, r])
                }(!!o.closeOnResizeWindow && e, t, c.Both);
                return [i, (0, u.useCloseRepositionOnScrollOutside)(e, !!o.closeOnScrollOutside, t, o.ref)]
            }
            var p = o(990443),
                h = o(773603),
                f = o(969233);
            var x = o(652832),
                C = o(375349);
            const m = (0, h.windowEvent)("keydown");

            function g(e) {
                const t = (0, n.useRef)(null),
                    {
                        onClose: o,
                        isOpen: s,
                        refToContentWrapperElement: c = t,
                        closeOnClickAway: u = r.POPOVER_DEFAULT_CLOSE_ON_CLICK_AWAY,
                        closeOnEscape: g = r.POPOVER_DEFAULT_CLOSE_ON_ESCAPE,
                        closeOnScrollOutside: v = r.POPOVER_DEFAULT_CLOSE_ON_SCROLL_OUTSIDE,
                        closeOnResizeWindow: P = r.POPOVER_DEFAULT_CLOSE_ON_RESIZE_WINDOW,
                        closeOnTab: R = r.POPOVER_DEFAULT_CLOSE_ON_TAB,
                        excludeArea: b
                    } = e;
                let O = (0, i.useFunctionalRefObject)(c);
                const E = d(s, o, {
                    closeOnResizeWindow: P,
                    closeOnScrollOutside: v,
                    ref: O
                });
                return O = function(e, t, o) {
                        const r = (0, n.useCallback)(n => {
                            e && n && n.addEventListener("keydown", e => {
                                if (27 !== (0, C.hashFromEvent)(e)) return;
                                const n = o.current;
                                if (!n) return;
                                const i = e.target;
                                i instanceof HTMLElement && n.contains(i) && !e.defaultPrevented && (e.preventDefault(), e.stopPropagation(), t(!0, a.ClosePopoverLevelsMode.CurrentLevel))
                            }, {
                                capture: !1
                            })
                        }, [e]);
                        return (0, i.useFunctionalRefObject)((0, x.useMergedRefs)([o, r]))
                    }(g && s, o, O),
                    function(e, t, o) {
                        (0, l.useConditionalEffect)(!!e, () => m(e => {
                            const o = (0, C.hashFromEvent)(e);
                            9 !== o && o !== 9 + C.Modifiers.Shift || t(!0, a.ClosePopoverLevelsMode.CurrentLevel)
                        }, !0), [t, o])
                    }(R && s, o, O),
                    function(e, t, o, n, i) {
                        const s = "boolean" == typeof n ? r.POPOVER_DEFAULT_CLOSE_ON_CLICK_AWAY : n;
                        (0, l.useConditionalEffect)(!!e, () => (0, h.windowEvent)(s)(e => {
                            const n = {
                                    x: e.clientX,
                                    y: e.clientY
                                },
                                r = o.current;
                            (0, f.isInExcludedArea)(n, i) || r && (0, p.isXYInsideElementThroughPortals)(r, n.x, n.y) || t(!1, a.ClosePopoverLevelsMode.CurrentLevel)
                        }), [t, i, o, s])
                    }(u && s, o, O, u, b), {
                        repositionTriggers: E,
                        refToContentWrapperElement: O
                    }
            }
        },
        813588(e, t, o) {
            "use strict";
            o.d(t, {
                UI_LIB_DATA_QA_ID_PREFIX: () => s,
                concatIfNotNull: () => r,
                dataQaIds: () => i
            });
            var n = o(887638);

            function i(e, t) {
                return [e, t].filter(n.isExistent).join(" ")
            }

            function r(e, t) {
                if ((0, n.isExistent)(t)) return [e, t].join(" ")
            }
            const s = "ui-lib-"
        },
        190276(e, t, o) {
            "use strict";
            o.d(t, {
                getTextForTooltip: () => s
            });
            var n = o(779474);
            const i = e => (0, n.isValidElement)(e) && Boolean(e.props.children),
                r = (e, t = !0) => null == e || "boolean" == typeof e || "{}" === JSON.stringify(e) ? "" : e.toString() + (t ? " " : ""),
                s = e => Array.isArray(e) || (0, n.isValidElement)(e) ? n.Children.toArray(e).reduce((e, t) => {
                    let o = "";
                    return o = (0, n.isValidElement)(t) && i(t) ? s(t.props.children) : (0, n.isValidElement)(t) && !i(t) ? "" : r(t), e.concat(o)
                }, "").trim() : r(e, !1)
        },
        468382(e, t, o) {
            "use strict";
            o.d(t, {
                GlassSurfaceContext: () => n
            });
            const n = (0, o(779474).createContext)(!1)
        },
        887638(e, t, o) {
            "use strict";

            function n(e) {
                return null != e
            }
            o.d(t, {
                isExistent: () => n
            })
        },
        9351(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M3.92 7.83 9 12.29l5.08-4.46-1-1.13L9 10.29l-4.09-3.6-.99 1.14Z"/></svg>'
        },
        194648(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m4.67 7.38.66-.76L9 9.84l3.67-3.22.66.76L9 11.16 4.67 7.38Z"/></svg>'
        }
    }
]);