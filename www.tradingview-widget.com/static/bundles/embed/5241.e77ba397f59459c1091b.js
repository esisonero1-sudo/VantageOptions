(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [5241], {
        282668(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                "checkbox-size": "18px",
                box: "box-XfGkBBqf",
                unchecked: "unchecked-XfGkBBqf",
                checked: "checked-XfGkBBqf",
                mixed: "mixed-XfGkBBqf",
                disabled: "disabled-XfGkBBqf",
                checkedMark: "checkedMark-XfGkBBqf",
                mixedMark: "mixedMark-XfGkBBqf"
            }
        },
        189897(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                "checkbox-primary-default-bg": "var(--color-container-fill-primary-neutral-extra-bold)",
                "checkbox-danger-default-bg": "var(--color-container-fill-primary-danger-bold)",
                "checkbox-primary-fg": "var(--color-container-fill-quinary-inverse)",
                "checkbox-danger-fg": "var(--color-container-fill-quaternary-inverse)",
                primary: "primary-Y8oFT_PZ",
                danger: "danger-Y8oFT_PZ"
            }
        },
        388967(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                blockIcon: "blockIcon-gvOQViV7"
            }
        },
        595641(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                wrapper: "wrapper-Ty5O1WJQ",
                dirMatching: "dirMatching-Ty5O1WJQ"
            }
        },
        243692(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                wrap: "wrap-jPIaO8Hu"
            }
        },
        32268(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                customListItem: "customListItem-9Q9FHyrn",
                clickable: "clickable-9Q9FHyrn"
            }
        },
        568694(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                divider: "divider-Zd_tqucD",
                line: "line-Zd_tqucD"
            }
        },
        528194(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                wrapper: "wrapper-KUitstpJ",
                primaryTitleWrapper: "primaryTitleWrapper-KUitstpJ",
                secondaryTitleWrapper: "secondaryTitleWrapper-KUitstpJ",
                title: "title-KUitstpJ",
                content: "content-KUitstpJ",
                left: "left-KUitstpJ",
                withLeftSlot: "withLeftSlot-KUitstpJ",
                space: "space-KUitstpJ",
                icon: "icon-KUitstpJ"
            }
        },
        71826(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                contextActions: "contextActions-uBJhjUV8",
                hideIfNoHover: "hideIfNoHover-uBJhjUV8",
                someContextActionFocused: "someContextActionFocused-uBJhjUV8"
            }
        },
        143440(e, t, o) {
            "use strict";
            o.d(t, {
                ClickableIconButton: () => p
            });
            var i = o(413274),
                n = o(779474),
                a = o(914487),
                r = o.n(a),
                l = o(983065),
                s = function(e) {
                    return e.Square = "square", e.Round = "round", e
                }({}),
                c = o(715639),
                d = o(58752);
            const u = {
                    iconButton: "iconButton-HDDUYOBI",
                    square: "square-HDDUYOBI",
                    round: "round-HDDUYOBI",
                    primary: "primary-HDDUYOBI",
                    icon: "icon-HDDUYOBI",
                    secondary: "secondary-HDDUYOBI",
                    tertiary: "tertiary-HDDUYOBI",
                    "primary-special": "primary-special-HDDUYOBI"
                },
                p = (0, n.forwardRef)((e, t) => {
                    const o = (0, n.useContext)(d.IconButtonVariantContext).variant,
                        {
                            title: a,
                            onClick: p,
                            colorClassName: I,
                            icon: m,
                            variant: v = o ? ? d.DEFAULT_ICON_BUTTON_VARIANT,
                            shape: h = s.Square,
                            tabIndex: f,
                            role: C,
                            dataQaId: b,
                            disabled: x,
                            ...k
                        } = e,
                        g = (0, c.filterCheckedDataProps)(k, b);
                    return (0, i.jsx)("button", {
                        ref: t,
                        title: a,
                        type: "button",
                        role: C,
                        "aria-label": a,
                        onClick: p,
                        disabled: x,
                        tabIndex: f,
                        className: r()(u.iconButton, u[v], u[h], I, "apply-common-tooltip"),
                        ...g,
                        children: (0, i.jsx)(l.BlockIcon, {
                            icon: m,
                            className: u.icon,
                            "aria-hidden": "true"
                        })
                    })
                })
        },
        999572(e, t, o) {
            "use strict";
            o.d(t, {
                IconButton: () => l
            });
            var i = o(413274),
                n = o(779474),
                a = o(143440),
                r = o(359081);
            const l = (0, n.forwardRef)((e, t) => "onClick" in e ? (0, i.jsx)(a.ClickableIconButton, { ...e,
                ref: t
            }) : (0,
                i.jsx)(r.ToggleableIconButton, { ...e,
                ref: t
            }))
        },
        359081(e, t, o) {
            "use strict";
            o.d(t, {
                ToggleableIconButton: () => l
            });
            var i = o(413274),
                n = o(779474),
                a = o(715639),
                r = o(143440);
            const l = (0, n.forwardRef)((e, t) => {
                const {
                    onToggle: o,
                    isToggled: n,
                    toggledTitle: l,
                    toggledIcon: s,
                    toggledColorClassName: c,
                    untoggledTitle: d,
                    untoggledIcon: u,
                    untoggledColorClassName: p,
                    variant: I,
                    shape: m,
                    dataQaId: v,
                    tabIndex: h,
                    role: f,
                    disabled: C,
                    ...b
                } = e, x = (0, a.filterCheckedDataProps)(b);
                let k, g, O;
                return n ? (O = l, k = s, g = c) : (O = d, k = u, g = p), (0, i.jsx)(r.ClickableIconButton, {
                    title: O,
                    icon: k,
                    onClick: () => o(!n),
                    colorClassName: g,
                    variant: I,
                    shape: m,
                    ref: t,
                    dataQaId: v,
                    tabIndex: h,
                    role: f,
                    disabled: C,
                    ...x
                })
            })
        },
        614840(e, t, o) {
            "use strict";
            o.d(t, {
                CheckboxViewImpl: () => u
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                a = o.n(n),
                r = o(983065),
                l = o(813588),
                s = o(125897),
                c = o.n(s),
                d = o(282668);

            function u(e) {
                const {
                    checked: t,
                    disabled: o,
                    dataQaId: n
                } = e;
                return (0, i.jsxs)("div", {
                    className: a()(d.default.box, !0 === t && d.default.checked, !1 === t && d.default.unchecked, "mixed" === t && d.default.mixed, o && d.default.disabled),
                    "data-qa-id": (0, l.concatIfNotNull)(`${l.UI_LIB_DATA_QA_ID_PREFIX}checkbox-view-${t?"checked":"unchecked"}`, n),
                    children: [!0 === t && (0, i.jsx)(r.BlockIcon, {
                        icon: c(),
                        className: d.default.checkedMark
                    }), "mixed" === t && (0, i.jsx)("div", {
                        className: d.default.mixedMark
                    })]
                })
            }
        },
        266459(e, t, o) {
            "use strict";
            o.d(t, {
                CheckboxView: () => c
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                a = o.n(n),
                r = o(598230),
                l = o(614840),
                s = o(189897);

            function c(e) {
                const {
                    checked: t,
                    className: o,
                    disabled: n,
                    intent: c = r.ControlIntent.Primary,
                    dataQaId: d,
                    ...u
                } = e;
                return (0, i.jsx)("div", {
                    className: a()(s.default[c], e.className),
                    ...u,
                    children: (0, i.jsx)(l.CheckboxViewImpl, {
                        disabled: n,
                        checked: t,
                        dataQaId: d
                    })
                })
            }
        },
        983065(e, t, o) {
            "use strict";
            o.d(t, {
                BlockIcon: () => c
            });
            var i = o(413274),
                n = o(914487),
                a = o.n(n),
                r = o(779474),
                l = o(286499),
                s = o(388967);
            const c = r.forwardRef((e, t) => {
                const {
                    className: o,
                    icon: n,
                    ariaLabel: r,
                    ariaLabelledby: c,
                    title: d,
                    ...u
                } = e, p = u;
                return (0, i.jsx)(l.CommonIcon, {
                    className: a()(o, s.default.blockIcon),
                    ref: t,
                    icon: n,
                    ariaLabel: r,
                    ariaLabelledby: c,
                    title: d,
                    ...p
                })
            })
        },
        971989(e, t, o) {
            "use strict";
            o.d(t, {
                SpaceIconListItemPart: () => a
            });
            var i = o(413274),
                n = (o(779474), o(295375));

            function a(e) {
                return (0, i.jsx)(n.Wrapper, {})
            }
        },
        953641(e, t, o) {
            "use strict";
            o.d(t, {
                SvgIconListItemPart: () => r
            });
            var i = o(413274),
                n = (o(779474), o(983065)),
                a = o(295375);

            function r(e) {
                const {
                    iconSvg: t,
                    dirMatching: o
                } = e;
                return (0, i.jsx)(a.Wrapper, {
                    dirMatching: o,
                    children: (0, i.jsx)(n.BlockIcon, {
                        icon: t
                    })
                })
            }
        },
        743016(e, t, o) {
            "use strict";
            o.d(t, {
                UrlIconListItemPart: () => c
            });
            var i = o(413274),
                n = o(779474),
                a = o(295375),
                r = o(938016),
                l = o(950505),
                s = o(691266);

            function c(e) {
                const t = (0, n.useContext)(r.ListItemHasDescriptionContext),
                    {
                        iconUrl: o,
                        placeholderLetter: c,
                        dirMatching: d
                    } = e;
                return (0, i.jsx)(a.Wrapper, {
                    dirMatching: d,
                    children: (0, i.jsx)(l.CircleLogo, {
                        size: t ? s.CircleLogoSize.XSmall : s.CircleLogoSize.XXXSmall,
                        logoUrl: o,
                        placeholderLetter: c
                    })
                })
            }
        },
        295375(e, t, o) {
            "use strict";
            o.d(t, {
                Wrapper: () => l
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                a = o.n(n),
                r = o(595641);

            function l(e) {
                return (0, i.jsx)("div", {
                    className: a()(r.default.wrapper, e.dirMatching && r.default.dirMatching),
                    inert: e.inert ? "true" : void 0,
                    children: e.children
                })
            }
        },
        742956(e, t, o) {
            "use strict";
            o.d(t, {
                CheckboxListItem: () => d
            });
            var i = o(413274),
                n = o(779474),
                a = o(266459),
                r = o(887638),
                l = o(715639),
                s = o(284586),
                c = o(243692);

            function d(e) {
                const {
                    listItemRef: t,
                    listItemButtonRef: o,
                    listItemButtonId: d,
                    role: u,
                    title: p,
                    description: I,
                    checked: m,
                    onClick: v,
                    ariaChecked: h,
                    leftSlot: f,
                    rightSlot: C,
                    disabled: b,
                    tabIndex: x,
                    dataQaId: k,
                    ellipsis: g,
                    ...O
                } = e, L = (0, l.filterCheckedDataProps)(O), S = Array.isArray(f) ? f : [f];
                return (0, i.jsx)(s.ListItem, {
                    listItemRef: t,
                    listItemButtonRef: o,
                    listItemButtonId: d,
                    ariaChecked: h,
                    role: u,
                    title: p,
                    description: I,
                    disabled: b,
                    leftSlot: [(0, i.jsx)("div", {
                        className: c.default.wrap,
                        children: (0, i.jsx)(a.CheckboxView, {
                            checked: m
                        })
                    }, "checkbox"), ...S.filter(r.isExistent).map((e, t) => (0, i.jsx)(n.Fragment, {
                        children: e
                    }, t))],
                    rightSlot: C,
                    onClick: v,
                    tabIndex: x,
                    dataQaId: k,
                    ellipsis: g,
                    ...L
                })
            }
        },
        218204(e, t, o) {
            "use strict";
            o.d(t, {
                CustomListItem: () => c
            });
            var i = o(413274),
                n = o(779474),
                a = o(914487),
                r = o.n(a),
                l = o(715639),
                s = o(32268);
            const c = (0, n.forwardRef)((e, t) => {
                const {
                    id: o,
                    children: n,
                    onClick: a,
                    disabled: c,
                    focusable: d,
                    role: u,
                    ariaLabel: p,
                    ariaExpanded: I,
                    ariaControls: m,
                    ariaHaspopup: v,
                    ariaLevel: h,
                    dataQaId: f,
                    ...C
                } = e, b = (0, l.filterCheckedDataProps)(C), x = a ? "button" : "div", k = d || a, g = c ? void 0 : a;
                return (0, i.jsx)(x, {
                    id: o,
                    className: r()(s.default.customListItem, g && s.default.clickable),
                    onClick: g,
                    "aria-disabled": c,
                    "aria-label": p,
                    "aria-expanded": I,
                    "aria-controls": m,
                    "aria-haspopup": v,
                    "aria-level": h,
                    role: u,
                    tabIndex: k ? 0 : void 0,
                    ref: t,
                    ...b,
                    "data-qa-id": f,
                    children: (0, i.jsx)("div", {
                        inert: c ? "true" : void 0,
                        children: n
                    })
                })
            })
        },
        514362(e, t, o) {
            "use strict";
            o.d(t, {
                DividerListItem: () => a
            });
            var i = o(413274),
                n = (o(779474), o(568694));

            function a(e) {
                const {
                    role: t
                } = e;
                return (0, i.jsx)("div", {
                    className: n.default.divider,
                    role: t,
                    children: (0, i.jsx)("div", {
                        className: n.default.line
                    })
                })
            }
        },
        113646(e, t, o) {
            "use strict";
            o.d(t, {
                SectionListItem: () => s
            });
            var i = o(413274),
                n = o(779474),
                a = o(575702),
                r = o(813588),
                l = o(715639);

            function s(e) {
                const {
                    id: t,
                    title: o,
                    children: s,
                    itemRole: c,
                    ariaLabel: d,
                    groupAriaLabel: u,
                    rightSlot: p,
                    rightSlotAriaLabelledby: I,
                    dataQaId: m,
                    onClick: v,
                    onKeyDown: h,
                    isWrapped: f,
                    ...C
                } = e, b = (0, l.filterCheckedDataProps)(C), x = (0, n.useId)(), k = (0, n.useId)(), g = void 0 !== o;
                return (0, i.jsxs)(i.Fragment, {
                    children: [g && (0, i.jsx)(a.TitleListItem, {
                        dataQaId: (0, r.concatIfNotNull)(`${r.UI_LIB_DATA_QA_ID_PREFIX}list-section-title`, m),
                        id: t,
                        title: o,
                        role: c,
                        rightSlot: p,
                        rightSlotAriaLabelledby: I,
                        ariaLabel: d,
                        variant: a.TitleListItemVariant.Secondary,
                        ariaControls: void 0 !== f ? k : void 0,
                        titleId: x,
                        wrapped: f,
                        onClick: v,
                        onKeyDown: h,
                        ...b
                    }), (0, i.jsx)("div", {
                        role: "group",
                        "aria-labelledby": void 0 === u ? x : void 0,
                        "aria-label": u,
                        id: k,
                        "data-qa-id": (0, r.concatIfNotNull)(`${r.UI_LIB_DATA_QA_ID_PREFIX}list-section-content`, m),
                        children: !f && s
                    })]
                })
            }
        },
        575702(e, t, o) {
            "use strict";
            o.d(t, {
                TitleListItem: () => v,
                TitleListItemVariant: () => m
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                a = o.n(n),
                r = o(867481),
                l = o(715639),
                s = o(277610),
                c = o(194648),
                d = o.n(c),
                u = o(543339),
                p = o.n(u),
                I = o(528194),
                m = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e
                }({});

            function v(e) {
                const {
                    id: t,
                    role: o,
                    leftSlot: n,
                    title: c,
                    onClick: u,
                    ariaLabel: m,
                    rightSlot: v,
                    rightSlotAriaLabelledby: h,
                    listItemButtonRef: f,
                    variant: C = "primary",
                    ariaControls: b,
                    ariaLevel: x,
                    titleId: k,
                    wrapped: g,
                    dataQaId: O,
                    onKeyDown: L,
                    nestedListsAriaOwns: S,
                    nestedListAriaHidden: A,
                    ...j
                } = e, w = (0, l.filterCheckedDataProps)(j), T = void 0 !== g;
                return (0, i.jsxs)(s.TitleSectionListItem, {
                    dataQaId: O,
                    id: t,
                    role: o,
                    onClick: u,
                    onKeyDown: L,
                    rightSlot: v,
                    rightSlotAriaLabelledby: h,
                    ariaLabel: m,
                    className: a()(I.default.wrapper, n && I.default.withLeftSlot, I.default[`${C}TitleWrapper`]),
                    listItemButtonRef: f,
                    focusable: T,
                    ariaExpanded: T ? !g : void 0,
                    ariaControls: b,
                    ariaLevel: x,
                    nestedListsAriaOwns: S,
                    nestedListAriaHidden: A,
                    ...w,
                    children: [(0, i.jsxs)("div", {
                        className: I.default.content,
                        children: [n && (0, i.jsx)("div", {
                            className: I.default.left,
                            children: n
                        }), (0, i.jsx)("div", {
                            className: I.default.title,
                            id: k,
                            children: c
                        })]
                    }), T && (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)("div", {
                            className: I.default.space
                        }), (0, i.jsx)(r.Icon, {
                            className: I.default.icon,
                            icon: g ? d() : p()
                        })]
                    })]
                })
            }
        },
        277610(e, t, o) {
            "use strict";
            o.d(t, {
                TitleSectionListItem: () => s
            });
            var i = o(413274),
                n = o(779474),
                a = o(813588),
                r = o(715639),
                l = o(218204);

            function s(e) {
                const {
                    id: t,
                    role: o,
                    onClick: s,
                    rightSlot: c,
                    rightSlotAriaLabelledby: d,
                    focusable: u,
                    ariaExpanded: p,
                    ariaControls: I,
                    ariaHaspopup: m,
                    ariaLevel: v,
                    ariaLabel: h,
                    children: f,
                    className: C,
                    listItemButtonRef: b,
                    dataQaId: x,
                    onKeyDown: k,
                    nestedListsAriaOwns: g,
                    nestedListAriaHidden: O,
                    ...L
                } = e, S = (0, r.filterCheckedDataProps)(L), A = (0, n.useId)();
                return (0, i.jsxs)("div", {
                    "data-qa-id": x,
                    onKeyDown: k,
                    children: [(0, i.jsx)(l.CustomListItem, {
                        id: t,
                        role: o,
                        onClick: s,
                        focusable: u || !!c,
                        ref: b,
                        ariaExpanded: p ? ? (!!c || void 0),
                        ariaControls: I ? ? (c ? A : void 0),
                        ariaHaspopup: m ? ? (c ? "menu" : void 0),
                        ariaLevel: v,
                        ariaLabel: h,
                        dataQaId: `${a.UI_LIB_DATA_QA_ID_PREFIX}title-list-item`,
                        ...S,
                        children: (0, i.jsxs)("div", {
                            className: C,
                            children: [f, c]
                        })
                    }), (0, i.jsx)("div", {
                        id: A,
                        role: "menu",
                        "aria-labelledby": d,
                        "aria-orientation": "horizontal",
                        "aria-owns": g,
                        "aria-hidden": O
                    })]
                })
            }
        },
        771469(e, t, o) {
            "use strict";
            o.d(t, {
                MenuContextProvider: () => r,
                useMenuContext: () => l
            });
            var i = o(413274),
                n = o(779474);
            const a = (0, n.createContext)(void 0);

            function r(e) {
                const {
                    defaultCloseOnClick: t,
                    children: o
                } = e;
                return (0, i.jsx)(a.Provider, {
                    value: t,
                    children: o
                })
            }

            function l() {
                return (0, n.useContext)(a)
            }
        },
        205241(e, t, o) {
            "use strict";
            o.d(t, {
                MenuPopover: () => ze
            });
            var i = o(413274),
                n = o(779474),
                a = o(161815),
                r = o(221734),
                l = o(769263),
                s = o(356735),
                c = o(668806),
                d = o(930071),
                u = o(814624),
                p = o(139081),
                I = o(261578),
                m = o(895549),
                v = o(983065),
                h = o(201181),
                f = o(633965),
                C = o(813588),
                b = o(380250),
                x = o(375349),
                k = o(990443),
                g = o(773603),
                O = o(583069),
                L = o(969233);
            const S = (0, g.windowEvent)("mousemove");
            var A = o(236146),
                j = o.n(A);
            const w = "right-OIBkk3gK",
                T = "arrow-OIBkk3gK";
            var y = function(e) {
                return e.Click = "click", e.Hover = "hover", e
            }({});
            const B = "hover",
                N = 300,
                P = `${C.UI_LIB_DATA_QA_ID_PREFIX}nested-popover`;

            function R(e) {
                const t = (0, n.useId)(),
                    o = (0, n.useRef)(null),
                    u = (0, n.useRef)(null),
                    g = (0,
                        n.useId)(),
                    {
                        children: A,
                        popoverItemRef: y = o,
                        popoverItemButtonId: R = g,
                        popoverItemButtonRef: D = u,
                        nestedPopoverRole: E,
                        role: M,
                        leftSlot: H,
                        openOn: F = B,
                        closeOnHoverAwayDelayMs: W = N,
                        closeOnScrollOutside: U,
                        closeOnResizeWindow: $,
                        disabled: K,
                        title: V,
                        idOfContentWrapperElement: z = t,
                        selected: J,
                        description: q,
                        rightSlot: X,
                        fixedHeader: G,
                        fixedFooter: Y,
                        placementRules: Z = _.placementRules,
                        width: ee = Q,
                        dataQaId: te
                    } = e,
                    oe = (0, c.useFunctionalRefObject)(D),
                    ie = (0, c.useFunctionalRefObject)(y),
                    {
                        focusFirst: ne
                    } = (0, n.useMemo)(() => (0, h.getSelectorKeyboardNavigation)(`[${s.DATA_IS_POPOVER_ITEM_BUTTON}]`), []),
                    {
                        isRtl: ae,
                        closePopover: re
                    } = (0, I.usePopoverContext)(),
                    {
                        isMobilePositioner: le
                    } = (0, b.usePositionerContext)(),
                    se = le ? "click" : F,
                    ce = (0, f.flipArrowsOnRtl)(37, ae),
                    de = (0, f.flipArrowsOnRtl)(39, ae),
                    {
                        isOpen: ue,
                        onOpen: pe,
                        onClose: Ie
                    } = (0, m.useNestedPopoverOpenState)(oe, re),
                    me = (0, n.useRef)(null),
                    ve = (0, n.useCallback)(() => {
                        if (ue) Ie(!0);
                        else {
                            pe();
                            const e = me.current;
                            e && ne(e)
                        }
                    }, [ue, Ie, pe, ne]),
                    he = (0, n.useCallback)(e => {
                        (0, x.hashFromEvent)(e) !== de || ve()
                    }, [de, ve]);
                ! function(e, t, o = 0, i, n) {
                    (0, O.useConditionalEffect)(e, () => {
                        let e = !1,
                            a = -1;
                        return S(r => {
                            const l = {
                                    x: r.clientX,
                                    y: r.clientY
                                },
                                s = i.current,
                                c = (0, L.isInExcludedArea)(l, n) || s && (0, k.isXYInsideElementThroughPortals)(s, l.x, l.y) || !1;
                            c !== e && (clearTimeout(a), e = c, a = setTimeout(() => {
                                e || t(!1, p.ClosePopoverLevelsMode.CurrentLevel)
                            }, o))
                        })
                    }, [i, o, n, t])
                }("hover" === se && void 0 !== W, Ie, W, me, ie);
                const fe = "hover" === se && void 0 !== W ? pe : void 0;
                return (0, i.jsxs)(i.Fragment, {
                    children: [(0, i.jsx)(a.PopoverItem, {
                        leftSlot: H,
                        title: V,
                        description: q,
                        role: M,
                        popoverItemRef: ie,
                        popoverItemButtonRef: oe,
                        onClick: e => {
                            "button" in e && "click" !== se || ve()
                        },
                        onKeyDownPopoverItemButton: he,
                        rightSlot: (0, i.jsxs)("div", {
                            className: w,
                            children: [X, (0, i.jsx)(v.BlockIcon, {
                                icon: j(),
                                className: T
                            })]
                        }),
                        isOpen: ue,
                        ariaHaspopup: E,
                        ariaExpanded: ue,
                        ariaControls: z,
                        popoverItemButtonId: R,
                        selected: J,
                        disabled: K,
                        onMouseEnter: fe,
                        dataQaId: (0, C.concatIfNotNull)(`${P}-open-button`, te)
                    }), (0, i.jsxs)(r.PopoverKeyboardNavigator, {
                        idOfContentWrapperElement: z,
                        role: E,
                        anchored: {
                            type: "element",
                            at: ie
                        },
                        isOpen: ue,
                        onClose: Ie,
                        placementRules: Z,
                        width: ee,
                        height: d.POPOVER_DEFAULT_HEIGHT,
                        isRtl: ae,
                        refToContentWrapperElement: me,
                        ariaLabelledby: R,
                        fixedHeader: G,
                        fixedFooter: Y,
                        closeOnScrollOutside: U,
                        closeOnResizeWindow: $,
                        dataQaId: (0, C.concatIfNotNull)(`${P}-popover`, te),
                        children: [le && (0, i.jsx)(l.BackPopoverItem, {
                            title: V,
                            onClick: () => Ie(!0, p.ClosePopoverLevelsMode.CurrentLevel),
                            dataQaId: (0, C.concatIfNotNull)(`${P}-close-button`, te)
                        }), (0, i.jsx)("div", {
                            onKeyDown: e => {
                                const t = e.currentTarget,
                                    o = document.activeElement,
                                    i = (0, x.hashFromEvent)(e),
                                    n = o && t.contains(o) && "true" !== o.getAttribute(s.DATA_NESTED_POPOVER_OPEN);
                                if (i === ce && n) return Ie(!0, p.ClosePopoverLevelsMode.CurrentLevel), void e.stopPropagation()
                            },
                            children: A
                        })]
                    })]
                })
            }
            const Q = [{
                    by: "content"
                }],
                _ = {
                    placementRules: [{ ...u.PLACEMENT_RIGHT_ALIGN_TOP,
                        offset: {
                            x: 0,
                            y: -6
                        }
                    }, { ...u.PLACEMENT_LEFT_ALIGN_TOP,
                        offset: {
                            x: 0,
                            y: -6
                        }
                    }, { ...u.PLACEMENT_RIGHT_ALIGN_BOTTOM,
                        offset: {
                            x: 0,
                            y: 6
                        }
                    }, { ...u.PLACEMENT_LEFT_ALIGN_BOTTOM,
                        offset: {
                            x: 0,
                            y: 6
                        }
                    }]
                };
            var D = o(469177);

            function E(e) {
                return {
                    title: e.title,
                    description: e.description,
                    leftSlot: (0, D.iconPart)(e)
                }
            }
            var M = o(35869);

            function H(e) {
                return t => {
                    const {
                        isAnchorPositioner: o,
                        isMobilePositioner: n
                    } = (0, I.usePopoverContext)(), {
                        visible: a = M.MenuItemVisible.Always,
                        ...r
                    } = t;
                    return a === M.MenuItemVisible.Always || o && a === M.MenuItemVisible.DesktopOnly || n && a === M.MenuItemVisible.MobileOnly ? (0, i.jsx)(e, { ...r
                    }) : null
                }
            }
            var F = o(771469);

            function W(e) {
                const t = (0, F.useMenuContext)(),
                    {
                        closePopover: o
                    } = (0, I.usePopoverContext)(),
                    {
                        onClick: i,
                        closeOnClick: a = t ? ? M.DEFAULT_CLOSE_ON_CLICK
                    } = e;
                return (0, n.useCallback)((...e) => {
                    i ? .(...e), a !== M.CloseOnClick.DoNotClose && o(!0, {
                        [M.CloseOnClick.CurrentLevel]: p.ClosePopoverLevelsMode.CurrentLevel,
                        [M.CloseOnClick.AllLevels]: p.ClosePopoverLevelsMode.AllLevels
                    }[a])
                }, [i, a, o])
            }
            const U = H(e => {
                const t = W(e);
                return (0, i.jsx)(a.PopoverItem, { ...E(e),
                    title: e.endTitleSlot ? (0, i.jsxs)(i.Fragment, {
                        children: [e.title, e.endTitleSlot]
                    }) : e.title,
                    disabled: e.disabled,
                    hotkey: e.hotkey,
                    onClick: t,
                    role: void 0 !== e.selected ? "menuitemcheckbox" : "menuitem",
                    ariaLabel: e.title,
                    ellipsis: e.ellipsis,
                    selected: e.selected,
                    ariaChecked: e.selected ? ? void 0,
                    rightSlot: e.rightText,
                    intent: e.intent,
                    dataQaId: e.dataQaId
                })
            });
            var $ = o(12296),
                K = o.n($);

            function V(e) {
                const {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: n,
                    role: r,
                    ariaHaspopup: l,
                    ariaControls: s,
                    ariaExpanded: c,
                    ariaLabel: d,
                    leftSlot: u,
                    title: p,
                    description: I,
                    selected: m,
                    href: h,
                    onClick: f,
                    rel: C,
                    target: b = "_blank",
                    disableNewTabIcon: x,
                    dataQaId: k
                } = e, g = "_blank" === b;
                return (0, i.jsx)(a.PopoverItem, {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: n,
                    role: r,
                    ariaHaspopup: l,
                    ariaControls: s,
                    ariaExpanded: c,
                    ariaLabel: d,
                    leftSlot: u,
                    title: p,
                    description: I,
                    href: h,
                    rightSlot: g && !x ? (0, i.jsx)(v.BlockIcon, {
                        icon: K()
                    }) : void 0,
                    selected: m,
                    onClick: f,
                    rel: C,
                    target: b,
                    dataQaId: k
                })
            }
            const z = H(e => {
                const t = W(e);
                return (0, i.jsx)(V, { ...E(e),
                    onClick: t,
                    href: e.href,
                    role: "menuitem",
                    ariaLabel: e.title,
                    selected: e.selected,
                    rel: e.rel,
                    target: e.target,
                    disableNewTabIcon: e.disableNewTabIcon,
                    dataQaId: e.dataQaId
                })
            });
            var J = o(811757);
            const q = "button-OwbGVya3",
                X = "text-OwbGVya3",
                G = `${C.UI_LIB_DATA_QA_ID_PREFIX}header-nested-popover`;

            function Y(e) {
                const {
                    title: t,
                    children: o,
                    buttonRole: a,
                    buttonAriaHaspopup: l,
                    popoverRole: s,
                    fixedFooter: c,
                    fixedHeader: d,
                    closeOnScrollOutside: u,
                    closeOnResizeWindow: p,
                    dataQaId: v
                } = e, h = (0, n.useRef)(null), f = (0, n.useRef)(null), b = (0, n.useId)(), x = (0, n.useId)(), {
                    closePopover: k
                } = (0, I.usePopoverContext)(), {
                    isOpen: g,
                    onOpen: O,
                    onClose: L
                } = (0, m.useNestedPopoverOpenState)(h, k), S = (0, n.useCallback)(() => {
                    g ? L(!0) : O()
                }, [g, O, L]);
                return (0, i.jsxs)(i.Fragment, {
                    children: [(0, i.jsx)("button", {
                        id: b,
                        className: q,
                        onClick: S,
                        ref: h,
                        role: a,
                        "aria-haspopup": l,
                        "aria-controls": x,
                        "aria-label": t,
                        "data-qa-id": (0, C.concatIfNotNull)(`${G}-open-button`, v),
                        children: (0, i.jsx)("div", {
                            className: X,
                            children: t
                        })
                    }), (0, i.jsx)(r.PopoverKeyboardNavigator, {
                        role: s,
                        isOpen: g,
                        onClose: L,
                        anchored: {
                            at: h,
                            type: "element"
                        },
                        refToContentWrapperElement: f,
                        idOfContentWrapperElement: x,
                        ariaLabelledby: b,
                        fixedFooter: c,
                        fixedHeader: d,
                        closeOnScrollOutside: u,
                        closeOnResizeWindow: p,
                        dataQaId: (0, C.concatIfNotNull)(`${G}-popover`, v),
                        children: o
                    })]
                })
            }
            var Z = o(835446);

            function ee(e) {
                return e.submenus ? (0, i.jsx)(i.Fragment, {
                    children: e.submenus.map((t, o) => (0, i.jsx)(Z.ContextAction, {
                        dataQaId: t.dataQaId,
                        children: (0, i.jsx)(Y, {
                            title: t.title,
                            ...e.splitItems(t.items, e.submenuOptions),
                            closeOnResizeWindow: e.submenuOptions.closeOnResizeWindow,
                            closeOnScrollOutside: e.submenuOptions.closeOnScrollOutside
                        })
                    }, `${t.title}:${o}`))
                }) : null
            }
            var te = o(675316),
                oe = o(736537),
                ie = o(136369);

            function ne(e) {
                const t = e.action,
                    {
                        closePopover: o
                    } = (0, I.usePopoverContext)(),
                    n = e.action.onClick;
                return (0, i.jsx)(Z.ContextAction, {
                    children: (0, i.jsx)(te.Tooltip, {
                        content: t.title ? ? "Hello",
                        trigger: [te.Trigger.Hover, te.Trigger.Focus, ...n ? [] : [te.Trigger.Click]],
                        placement: [oe.TooltipPlacements.Top, oe.TooltipPlacements.Bottom],
                        children: (0, i.jsx)(ie.IconQuestionInformationButton, {
                            icon: t.icon,
                            intent: t.intent,
                            ariaLabel: t.title,
                            onClick: n ? () => {
                                o(!1, p.ClosePopoverLevelsMode.AllLevels), n()
                            } : void 0
                        })
                    })
                })
            }
            const ae = "titleWithInfo-NJhFzvam",
                re = "titleText-NJhFzvam",
                le = "info-NJhFzvam",
                se = H(e => {
                    const t = (0, n.useId)();
                    return (0, i.jsx)(J.TitlePopoverItem, {
                        id: t,
                        title: e.infoTitle ? (0, i.jsxs)("span", {
                            className: ae,
                            children: [(0, i.jsx)("span", {
                                className: re,
                                children: e.title
                            }), (0, i.jsx)("span", {
                                className: le,
                                children: (0, i.jsx)(ne, {
                                    action: {
                                        kind: M.MenuContextActionKind.iqi,
                                        icon: e.infoIcon,
                                        title: e.infoTitle,
                                        onClick: e.infoOnClick
                                    }
                                })
                            })]
                        }) : e.title,
                        role: e.submenus ? .length ? "menuitem" : void 0,
                        ariaLabel: e.title,
                        rightSlot: (0, i.jsx)(ee, {
                            submenus: e.submenus,
                            submenuOptions: e.submenuOptions,
                            splitItems: e.splitItems
                        }),
                        dataQaId: e.dataQaId,
                        variant: e.variant
                    })
                });
            var ce = o(514362);
            const de = H(e => (0, i.jsx)(ce.DividerListItem, {
                role: "separator"
            }));
            var ue = o(728667);
            const pe = H(e => {
                const t = W({
                    closeOnClick: e.closeOnClick ? ? M.CloseOnClick.DoNotClose,
                    onClick: e.onClick
                });
                return (0, i.jsx)(ue.CheckboxPopoverItem, { ...E(e),
                    rightSlot: e.rightText,
                    onClick: t,
                    checked: e.checked,
                    ariaChecked: e.checked,
                    role: "menuitemcheckbox",
                    dataQaId: e.dataQaId
                })
            });
            var Ie = o(551243);
            const me = H(e => {
                const t = W({
                    closeOnClick: e.closeOnClick ? ? M.CloseOnClick.DoNotClose,
                    onClick: e.onClick
                });
                return (0, i.jsx)(Ie.SwitchPopoverItem, { ...E(e),
                    onClick: t,
                    checked: e.checked,
                    ariaChecked: e.checked,
                    role: "menuitemcheckbox",
                    dataQaId: e.dataQaId
                })
            });
            var ve = o(845809);
            const he = "wrap-PoXacDpX";

            function fe(e) {
                const {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: n,
                    role: r,
                    title: l,
                    description: s,
                    checked: c,
                    disabled: d,
                    onClick: u,
                    ariaChecked: p,
                    tabIndex: I,
                    rightSlot: m,
                    size: v,
                    dataQaId: h
                } = e;
                return (0, i.jsx)(a.PopoverItem, {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: n,
                    ariaChecked: p,
                    role: r,
                    title: l,
                    description: s,
                    leftSlot: (0, i.jsx)("div", {
                        className: he,
                        children: (0, i.jsx)(ve.RadioButtonView, {
                            checked: c
                        })
                    }),
                    rightSlot: m,
                    onClick: u,
                    tabIndex: I,
                    size: v,
                    disabled: d,
                    dataQaId: h
                })
            }
            const Ce = H(e => {
                const t = W({
                    closeOnClick: e.closeOnClick ? ? M.CloseOnClick.DoNotClose,
                    onClick: () => e.onClick(!e.checked)
                });
                return (0, i.jsx)(fe, {
                    title: e.title,
                    description: e.description,
                    onClick: t,
                    checked: e.checked,
                    ariaChecked: e.checked,
                    role: "menuitemradio",
                    disabled: e.disabled,
                    dataQaId: e.dataQaId
                })
            });
            var be = o(953641),
                xe = o(971989),
                ke = o(263570),
                ge = o.n(ke);

            function Oe(e) {
                const {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: n,
                    role: r,
                    title: l,
                    checked: s,
                    onClick: c,
                    ariaChecked: d,
                    hotkey: u,
                    disabled: p,
                    tabIndex: I,
                    dataQaId: m
                } = e;
                return (0, i.jsx)(a.PopoverItem, {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: n,
                    ariaChecked: d,
                    role: r,
                    title: l,
                    leftSlot: s ? (0, i.jsx)(be.SvgIconListItemPart, {
                        iconSvg: ge()
                    }) : (0, i.jsx)(xe.SpaceIconListItemPart, {}),
                    onClick: c,
                    hotkey: u,
                    disabled: p,
                    tabIndex: I,
                    dataQaId: m
                })
            }
            const Le = H(e => {
                const t = e.behavior === M.CheckmarkMenuItemBehavior.Radio,
                    o = W({
                        closeOnClick: e.closeOnClick ? ? M.CloseOnClick.DoNotClose,
                        onClick: () => e.onClick(!!t || !e.checked)
                    });
                return (0, i.jsx)(Oe, {
                    title: e.title,
                    checked: e.checked,
                    ariaChecked: e.checked,
                    role: t ? "menuitemradio" : "menuitemcheckbox",
                    onClick: o,
                    hotkey: e.hotkey,
                    disabled: e.disabled,
                    dataQaId: e.dataQaId
                })
            });
            var Se = o(130923);
            const Ae = H(e => {
                const t = (0, n.useId)();
                return (0, i.jsx)(Se.SectionPopoverItem, {
                    id: t,
                    title: e.title,
                    itemRole: e.wrappable ? "menuitemcheckbox" : e.submenus ? .length ? "menuitem" : void 0,
                    wrappable: e.wrappable,
                    defaultWrapped: e.defaultWrapped,
                    ariaLabel: e.title,
                    groupAriaLabel: e.groupAriaLabel,
                    rightSlotAriaLabelledby: t,
                    rightSlot: e.submenus ? .length ? (0, i.jsx)(ee, {
                        submenus: e.submenus,
                        submenuOptions: e.submenuOptions,
                        splitItems: e.splitItems
                    }) : void 0,
                    dataQaId: e.dataQaId,
                    children: e.items.map((t, o) => e.pickMenuItem(t, o, e.submenuOptions))
                })
            });
            var je = o(361807);
            const we = H(e => {
                    const {
                        children: t,
                        label: o,
                        dataQaId: n
                    } = e;
                    return (0, i.jsx)(je.CustomPopoverItem, {
                        disabled: !0,
                        role: "menuitem",
                        ariaLabel: o,
                        focusable: !0,
                        dataQaId: n,
                        children: t
                    })
                }),
                Te = H(e => {
                    const {
                        items: t,
                        submenuOptions: o,
                        pickMenuItem: n
                    } = e;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [(0, i.jsx)(ce.DividerListItem, {
                            role: "separator"
                        }), t.map((e, t) => n(e, t, o))]
                    })
                }),
                ye = H(e => {
                    const {
                        items: t,
                        submenuOptions: o,
                        pickMenuItem: n
                    } = e;
                    return (0, i.jsxs)(i.Fragment, {
                        children: [t.map((e, t) => n(e, t, o)), (0, i.jsx)(ce.DividerListItem, {
                            role: "separator"
                        })]
                    })
                }),
                Be = H(e => (0, i.jsx)(R, { ...E(e),
                    role: "menuitem",
                    nestedPopoverRole: "menu",
                    openOn: e.openSubmenuOn,
                    closeOnScrollOutside: e.closeOnScrollOutside,
                    closeOnResizeWindow: e.closeOnResizeWindow,
                    rightSlot: e.rightText,
                    dataQaId: e.dataQaId,
                    placementRules: e.placementRules,
                    width: e.submenuWidth,
                    closeOnHoverAwayDelayMs: e.closeOnHoverAwayDelayMs,
                    ...e.splitItems(e.submenu, {
                        openSubmenuOn: e.openSubmenuOn,
                        closeOnScrollOutside: e.closeOnScrollOutside,
                        closeOnResizeWindow: e.closeOnResizeWindow
                    })
                }));
            var Ne = o(999572),
                Pe = o(362330),
                Re = o(59821),
                Qe = o(297018);

            function _e(e) {
                const {
                    id: t,
                    ariaLabelledby: o,
                    ariaOwns: n
                } = e;
                return (0, i.jsx)("div", {
                    id: t,
                    role: "menu",
                    "aria-labelledby": o,
                    "aria-orientation": "horizontal",
                    "aria-owns": n.join(" "),
                    "aria-hidden": 0 === n.length
                })
            }

            function De(e) {
                const t = (0, n.useRef)(null),
                    o = (0, n.useRef)(null),
                    {
                        popoverItemRef: r = t,
                        popoverItemButtonRef: l = o,
                        popoverItemButtonId: s,
                        role: d,
                        ariaControls: u,
                        ariaLabel: p,
                        leftSlot: I,
                        title: m,
                        description: v,
                        rightSlot: h,
                        isOpen: f,
                        selected: C,
                        disabled: b,
                        hotkey: x,
                        onClick: k,
                        ariaHaspopup: g,
                        hideContextActionsIfNoHover: O,
                        dataQaId: L,
                        ellipsis: S
                    } = e,
                    A = (0, c.useFunctionalRefObject)(r),
                    j = (0, c.useFunctionalRefObject)(l),
                    {
                        onFocus: w,
                        onKeyDown: T
                    } = (0, Pe.useHorizontalMenuKeyboardNavigation)(),
                    [y, B] = (0,
                        n.useState)([]),
                    N = (0, Qe.useIsFirstRender)(),
                    P = (0, Re.useWrappedIntoContextActionsContext)(h, B, O),
                    R = (0, Re.useWrappedIntoContextActionsContext)(m, B, O);
                return (0, i.jsx)("div", {
                    onFocus: w,
                    onKeyDown: T,
                    children: (0, i.jsx)(a.PopoverItem, {
                        popoverItemButtonId: s,
                        leftSlot: I,
                        title: R,
                        description: v,
                        rightSlot: P,
                        isOpen: f,
                        selected: C,
                        disabled: b,
                        hotkey: x,
                        onClick: k,
                        popoverItemRef: A,
                        popoverItemButtonRef: j,
                        role: d,
                        ariaHaspopup: g,
                        ariaControls: u,
                        ariaExpanded: !0,
                        ariaLabel: p,
                        ariaBusy: N,
                        outsideOfButtonSlot: (0, i.jsx)(_e, {
                            id: u,
                            ariaLabelledby: s,
                            ariaOwns: y
                        }),
                        dataQaId: L,
                        ellipsis: S
                    })
                })
            }
            const Ee = H(e => {
                const t = W(e),
                    o = (0, n.useId)();
                return (0, i.jsx)(De, { ...E(e),
                    title: (0, i.jsxs)(i.Fragment, {
                        children: [e.title, e.infoTitle && (0, i.jsx)(ne, {
                            action: {
                                kind: M.MenuContextActionKind.iqi,
                                onClick: e.infoOnClick,
                                icon: e.infoIcon,
                                intent: e.infoIntent,
                                title: e.infoTitle
                            }
                        })]
                    }),
                    popoverItemButtonId: o,
                    hotkey: e.hotkey,
                    ariaHaspopup: "menu",
                    role: "menuitem",
                    rightSlot: (0, i.jsx)(i.Fragment, {
                        children: e.contextActions ? .map((e, t) => (0, i.jsx)(Me, {
                            action: e
                        }, t))
                    }),
                    onClick: t,
                    selected: e.selected,
                    dataQaId: e.dataQaId
                })
            });

            function Me(e) {
                const t = e.action;
                switch (t.kind) {
                    case M.MenuContextActionKind.iconButton:
                        return (0, i.jsx)(He, {
                            action: t
                        });
                    case M.MenuContextActionKind.iqi:
                        return (0, i.jsx)(ne, {
                            action: t
                        });
                    case M.MenuContextActionKind.custom:
                        return (0, i.jsx)(Fe, {
                            action: t
                        })
                }
            }

            function He(e) {
                const t = e.action;
                return (0, i.jsx)(Z.ContextAction, {
                    dataQaId: t.dataQaId,
                    children: (0, i.jsx)(Ne.IconButton, {
                        role: "menuitem",
                        onClick: t.onClick,
                        title: t.title,
                        icon: t.iconSvg
                    })
                })
            }

            function Fe(e) {
                const t = e.action;
                return (0, i.jsx)(Z.ContextAction, {
                    preventClickPropagation: t.preventClickPropagation,
                    children: t.children
                })
            }
            var We = o(887638);
            const Ue = (e, t, o) => {
                if (!e) return null;
                switch (e.type) {
                    case void 0:
                    case "basic":
                        return (0, i.jsx)(U, {
                            iconSvg: e.iconSvg,
                            iconUrl: e.iconUrl,
                            iconJsx: e.iconJsx,
                            iconSpace: e.iconSpace,
                            title: e.title,
                            endTitleSlot: e.endTitleSlot,
                            description: e.description,
                            onClick: e.onClick,
                            hotkey: e.hotkey,
                            disabled: e.disabled,
                            ellipsis: e.ellipsis,
                            closeOnClick: e.closeOnClick,
                            selected: e.selected,
                            visible: e.visible,
                            rightText: e.rightText,
                            dataQaId: e.dataQaId,
                            intent: e.intent
                        }, `basic-${e.title}:${e.description}:${e.id}`);
                    case "link":
                        return (0, i.jsx)(z, {
                            iconSvg: e.iconSvg,
                            iconUrl: e.iconUrl,
                            iconJsx: e.iconJsx,
                            iconSpace: e.iconSpace,
                            title: e.title,
                            description: e.description,
                            href: e.href,
                            selected: e.selected,
                            closeOnClick: e.closeOnClick,
                            visible: e.visible,
                            onClick: e.onClick,
                            dataQaId: e.dataQaId,
                            rel: e.rel,
                            target: e.target,
                            disableNewTabIcon: e.disableNewTabIcon
                        }, `link-${e.title}:${e.description}:${e.id}`);
                    case "title":
                        return (0, i.jsx)(se, {
                            title: e.title,
                            infoTitle: e.infoTitle,
                            infoIcon: e.infoIcon,
                            infoOnClick: e.infoOnClick,
                            visible: e.visible,
                            submenus: e.submenus,
                            submenuOptions: o,
                            dataQaId: e.dataQaId,
                            variant: e.variant,
                            splitItems: Ve
                        }, `title-${e.title}`);
                    case "contextActions":
                        return (0, i.jsx)(Ee, {
                            iconSvg: e.iconSvg,
                            iconUrl: e.iconUrl,
                            iconJsx: e.iconJsx,
                            iconSpace: e.iconSpace,
                            title: e.title,
                            description: e.description,
                            contextActions: e.contextActions,
                            onClick: e.onClick,
                            hotkey: e.hotkey,
                            selected: e.selected,
                            closeOnClick: e.closeOnClick,
                            visible: e.visible,
                            dataQaId: e.dataQaId,
                            infoOnClick: e.infoOnClick,
                            infoIcon: e.infoIcon,
                            infoIntent: e.infoIntent,
                            infoTitle: e.infoTitle
                        }, `contextActions-${e.title}:${e.description}:${e.id}`);
                    case "subMenu":
                        return (0, i.jsx)(Be, {
                            iconSvg: e.iconSvg,
                            iconUrl: e.iconUrl,
                            iconJsx: e.iconJsx,
                            iconSpace: e.iconSpace,
                            title: e.title,
                            description: e.description,
                            submenu: e.submenu,
                            ...o,
                            visible: e.visible,
                            rightText: e.rightText,
                            dataQaId: e.dataQaId,
                            placementRules: e.placementRules,
                            submenuWidth: e.submenuWidth,
                            closeOnHoverAwayDelayMs: e.closeOnHoverAwayDelayMs,
                            splitItems: Ve
                        }, `subMenu-${e.title}:${e.description}:${e.id}`);
                    case "divider":
                        return (0, i.jsx)(de, {
                            visible: e.visible
                        }, `divider-${t}:${e.id}`);
                    case "checkbox":
                        return (0, i.jsx)(pe, {
                            title: e.title,
                            description: e.description,
                            iconJsx: e.iconJsx,
                            rightText: e.rightText,
                            onClick: e.onClick,
                            checked: e.checked,
                            visible: e.visible,
                            closeOnClick: e.closeOnClick,
                            dataQaId: e.dataQaId
                        }, `checkbox-${t}:${e.id}`);
                    case "switch":
                        return (0, i.jsx)(me, {
                            title: e.title,
                            description: e.description,
                            iconSvg: e.iconSvg,
                            iconUrl: e.iconUrl,
                            iconJsx: e.iconJsx,
                            iconSpace: e.iconSpace,
                            onClick: e.onClick,
                            checked: e.checked,
                            visible: e.visible,
                            closeOnClick: e.closeOnClick,
                            dataQaId: e.dataQaId
                        }, `checkbox-${t}:${e.id}`);
                    case "radio":
                        return (0, i.jsx)(Ce, {
                            title: e.title,
                            description: e.description,
                            onClick: e.onClick,
                            checked: e.checked,
                            visible: e.visible,
                            disabled: e.disabled,
                            closeOnClick: e.closeOnClick,
                            dataQaId: e.dataQaId
                        }, `checkbox-${t}:${e.id}`);
                    case "checkmark":
                        return (0, i.jsx)(Le, {
                            title: e.title,
                            checked: e.checked,
                            behavior: e.behavior,
                            onClick: e.onClick,
                            hotkey: e.hotkey,
                            disabled: e.disabled,
                            visible: e.visible,
                            closeOnClick: e.closeOnClick,
                            dataQaId: e.dataQaId
                        }, `checkmark-${t}:${e.id}`);
                    case "section":
                        return (0, i.jsx)(Ae, {
                            title: "title" in e ? e.title : void 0,
                            groupAriaLabel: e.groupAriaLabel,
                            items: e.items,
                            wrappable: e.wrappable,
                            defaultWrapped: e.defaultWrapped,
                            visible: e.visible,
                            submenus: e.submenus,
                            submenuOptions: o,
                            dataQaId: e.dataQaId,
                            pickMenuItem: Ue,
                            splitItems: Ve
                        }, `section-${"title"in e?e.title:e.groupAriaLabel}:${e.id}`);
                    case "header":
                        return (0, i.jsx)(ye, {
                            items: e.items,
                            visible: e.visible,
                            submenuOptions: o,
                            pickMenuItem: Ue
                        }, "header");
                    case "footer":
                        return (0, i.jsx)(Te, {
                            items: e.items,
                            visible: e.visible,
                            submenuOptions: o,
                            pickMenuItem: Ue
                        }, "footer");
                    case "nonInteractive":
                        return (0, i.jsx)(we, {
                            label: e.label,
                            children: e.children,
                            dataQaId: e.dataQaId
                        }, "nonInteractive-" + t)
                }
            };

            function $e(e) {
                return !(!e || "footer" !== e.type)
            }

            function Ke(e) {
                return !(!e || "header" !== e.type)
            }
            const Ve = (e, t) => {
                const o = (e, o) => Ue(e, o, t),
                    [i, n, a] = function(e, ...t) {
                        const o = t.map(() => []);
                        return o.push([]), e.forEach(e => {
                            const i = t.findIndex(t => t(e)),
                                n = (o.length + i) % o.length;
                            o[n].push(e)
                        }), o
                    }(e, Ke, $e),
                    r = i.map(o).filter(We.isExistent),
                    l = n.map(o).filter(We.isExistent),
                    s = a.map(o).filter(We.isExistent);
                return {
                    fixedHeader: r.length > 0 ? r : null,
                    children: s.length > 0 ? s : null,
                    fixedFooter: l.length > 0 ? l : null
                }
            };

            function ze(e) {
                const {
                    items: t,
                    anchorId: o,
                    anchorButtonRef: a,
                    contentId: l,
                    isOpen: s,
                    onClose: c,
                    placementRules: d,
                    width: u,
                    height: p,
                    refToContentWrapperElement: I,
                    repositionTriggers: m,
                    openSubmenuOn: v = y.Hover,
                    mobileBreakpoint: h,
                    closeOnScrollOutside: f,
                    closeOnResizeWindow: C,
                    dataQaId: b
                } = e, x = (0,
                    n.useMemo)(() => "function" != typeof t ? t : s ? t() : [], [t, s]), k = (0, n.useMemo)(() => Ve(x, {
                    openSubmenuOn: v,
                    closeOnResizeWindow: C,
                    closeOnScrollOutside: f
                }), [C, f, v, x]);
                return (0, i.jsx)(r.PopoverKeyboardNavigator, {
                    role: "menu",
                    ariaLabelledby: o,
                    isOpen: s,
                    onClose: c,
                    anchored: {
                        type: "element",
                        at: a
                    },
                    idOfContentWrapperElement: l,
                    placementRules: d,
                    width: u,
                    height: p,
                    refToContentWrapperElement: I,
                    repositionTriggers: m,
                    mobileBreakpoint: h,
                    closeOnScrollOutside: f,
                    closeOnResizeWindow: C,
                    dataQaId: b,
                    ...k
                })
            }
        },
        35869(e, t, o) {
            "use strict";
            o.d(t, {
                CheckmarkMenuItemBehavior: () => s,
                CloseOnClick: () => n,
                DEFAULT_CLOSE_ON_CLICK: () => a,
                MenuContextActionKind: () => l,
                MenuItemVisible: () => r
            });
            var i = o(139081),
                n = function(e) {
                    return e[e.AllLevels = i.ClosePopoverLevelsMode.AllLevels] = "AllLevels", e[e.CurrentLevel = i.ClosePopoverLevelsMode.CurrentLevel] = "CurrentLevel", e.DoNotClose = "doNotClose", e
                }({});
            const a = n.CurrentLevel;
            var r = function(e) {
                    return e.DesktopOnly = "desktopOnly", e.MobileOnly = "mobileOnly", e.Always = "always", e
                }({}),
                l = function(e) {
                    return e.iconButton = "iconButton", e.iqi = "iqi", e.custom = "custom", e
                }({}),
                s = function(e) {
                    return e.Checkbox = "checkbox", e.Radio = "radio", e
                }({})
        },
        362330(e, t, o) {
            "use strict";
            o.d(t, {
                useHorizontalMenuKeyboardNavigation: () => c
            });
            var i = o(356735),
                n = o(261578),
                a = o(835446),
                r = o(411921);
            const l = `[${i.DATA_IS_CONTEXT_ACTION}]`,
                s = a.CONTEXT_ACTION_FOCUSABLE_TAGS.map(e => `${l} ${e}`).join(","),
                c = () => {
                    const {
                        isRtl: e
                    } = (0, n.usePopoverContext)();
                    return (0, r.getLinearKeyboardNavigation)(s + `,[${i.DATA_IS_POPOVER_ITEM_BUTTON}]`, {
                        horizontal: !0,
                        isRtl: e,
                        allowNestedFocusable: !0
                    })
                }
        },
        469177(e, t, o) {
            "use strict";
            o.d(t, {
                iconPart: () => c
            });
            var i = o(413274),
                n = (o(779474), o(295375));

            function a(e) {
                const {
                    children: t
                } = e;
                return (0, i.jsx)(n.Wrapper, {
                    inert: !0,
                    children: t
                })
            }
            var r = o(953641),
                l = o(743016),
                s = o(971989);

            function c(e) {
                return e.iconJsx ? (0, i.jsx)(a, {
                    children: e.iconJsx
                }) : e.iconSvg ? (0, i.jsx)(r.SvgIconListItemPart, {
                    iconSvg: e.iconSvg
                }) : e.iconUrl ? (0, i.jsx)(l.UrlIconListItemPart, {
                    iconUrl: e.iconUrl
                }) : e.iconSpace ? (0, i.jsx)(s.SpaceIconListItemPart, {}) : void 0
            }
        },
        769263(e, t, o) {
            "use strict";
            o.d(t, {
                BackPopoverItem: () => s
            });
            var i = o(413274),
                n = (o(779474), o(811757)),
                a = o(953641),
                r = o(273677),
                l = o.n(r);

            function s(e) {
                const {
                    title: t,
                    onClick: o,
                    popoverItemButtonRef: r,
                    dataQaId: s
                } = e;
                return (0, i.jsx)(n.TitlePopoverItem, {
                    title: t,
                    onClick: o,
                    leftSlot: (0, i.jsx)(a.SvgIconListItemPart, {
                        iconSvg: l(),
                        dirMatching: !0
                    }),
                    popoverItemButtonRef: r,
                    dataQaId: s
                })
            }
        },
        728667(e, t, o) {
            "use strict";
            o.d(t, {
                CheckboxPopoverItem: () => l
            });
            var i = o(413274),
                n = o(779474),
                a = o(742956),
                r = o(356735);

            function l(e) {
                const {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: l,
                    role: s,
                    title: c,
                    description: d,
                    checked: u,
                    onClick: p,
                    ariaChecked: I,
                    leftSlot: m,
                    rightSlot: v,
                    disabled: h,
                    tabIndex: f,
                    dataQaId: C
                } = e, b = (0, n.useCallback)(() => {
                    p ? .(!u)
                }, [u, p]);
                return (0, i.jsx)(a.CheckboxListItem, {
                    listItemRef: t,
                    listItemButtonRef: o,
                    listItemButtonId: l,
                    ariaChecked: I,
                    role: s,
                    title: c,
                    description: d,
                    checked: u,
                    onClick: b,
                    leftSlot: m,
                    rightSlot: v,
                    disabled: h,
                    tabIndex: f,
                    dataQaId: C,
                    [r.DATA_IS_POPOVER_ITEM_BUTTON]: "true"
                })
            }
        },
        835446(e, t, o) {
            "use strict";
            o.d(t, {
                CONTEXT_ACTION_FOCUSABLE_TAGS: () => u,
                ContextAction: () => I
            });
            var i = o(413274),
                n = o(779474),
                a = o(914487),
                r = o.n(a),
                l = o(59821),
                s = o(356735),
                c = o(71826);
            const d = {
                    [s.DATA_IS_CONTEXT_ACTION]: !0
                },
                u = ["a[href]", "button:not(:disabled)", "input:not(:disabled)", '[role="button"]'],
                p = u.join(",");

            function I(e) {
                const {
                    children: t,
                    dataQaId: o,
                    preventClickPropagation: a = !0
                } = e, {
                    id: s,
                    hideContextActionsIfNoHover: u,
                    focusedContextActionsCounter: I,
                    setFocusedContextActionsCounter: m
                } = (0, l.useContextAction)(), v = (0, n.useRef)(null);
                return (0, n.useEffect)(() => {
                    const e = v.current;
                    if (!e) return;
                    const t = e.querySelector(p);
                    return t ? function(e, t) {
                        const o = () => {
                                t(e => e + 1)
                            },
                            i = () => {
                                t(e => e - 1)
                            };
                        return e.addEventListener("focus", o), e.addEventListener("blur", i), () => {
                            e.removeEventListener("focus", o), e.removeEventListener("blur", i)
                        }
                    }(t, m) : void 0
                }, [t, m]), (0, i.jsx)("span", { ...d,
                    id: s,
                    ref: v,
                    onClick: e => {
                        a && e.stopPropagation()
                    },
                    className: r()(c.default.contextActions, u && c.default.hideIfNoHover, I > 0 && c.default.someContextActionFocused),
                    "data-qa-id": o,
                    children: t
                })
            }
        },
        59821(e, t, o) {
            "use strict";
            o.d(t, {
                useContextAction: () => s,
                useWrappedIntoContextActionsContext: () => l
            });
            var i = o(413274),
                n = o(779474);
            const a = {
                    setIds: () => {},
                    hideContextActionsIfNoHover: !1,
                    focusedContextActionsCounter: 0,
                    setFocusedContextActionsCounter: () => {}
                },
                r = (0, n.createContext)(a);

            function l(e, t, o) {
                const [a, l] = (0, n.useState)(0), s = (0, n.useMemo)(() => ({
                    focusedContextActionsCounter: a,
                    setFocusedContextActionsCounter: l,
                    setIds: t,
                    hideContextActionsIfNoHover: !!o
                }), [a, l, t, o]);
                return (0, n.useMemo)(() => e ? (0, i.jsx)(r.Provider, {
                    value: s,
                    children: e
                }) : void 0, [e, s])
            }

            function s() {
                const {
                    setIds: e,
                    hideContextActionsIfNoHover: t,
                    focusedContextActionsCounter: o,
                    setFocusedContextActionsCounter: i
                } = (0, n.useContext)(r), a = (0, n.useId)();
                return (0, n.useEffect)(() => (e(e => [...e, a]), () => {
                    e(e => e.filter(e => e !== a))
                }), [e, a]), {
                    id: a,
                    hideContextActionsIfNoHover: t,
                    focusedContextActionsCounter: o,
                    setFocusedContextActionsCounter: i
                }
            }
        },
        361807(e, t, o) {
            "use strict";
            o.d(t, {
                CustomPopoverItem: () => l
            });
            var i = o(413274),
                n = o(779474),
                a = o(356735),
                r = o(218204);
            const l = (0, n.forwardRef)((e, t) => {
                const {
                    id: o,
                    children: n,
                    onClick: l,
                    disabled: s,
                    focusable: c,
                    role: d,
                    ariaLabel: u,
                    ariaExpanded: p,
                    ariaControls: I,
                    ariaHaspopup: m,
                    dataQaId: v
                } = e;
                return (0, i.jsx)(r.CustomListItem, {
                    id: o,
                    onClick: l,
                    focusable: c,
                    ref: t,
                    role: d,
                    ariaLabel: u,
                    ariaExpanded: p,
                    ariaControls: I,
                    ariaHaspopup: m,
                    disabled: s,
                    dataQaId: v,
                    [a.DATA_IS_POPOVER_ITEM_BUTTON]: c || l ? "true" : void 0,
                    children: n
                })
            })
        },
        130923(e, t, o) {
            "use strict";
            o.d(t, {
                SectionPopoverItem: () => c
            });
            var i = o(413274),
                n = o(779474),
                a = o(261578),
                r = o(113646),
                l = o(356735),
                s = o(362330);

            function c(e) {
                const {
                    id: t,
                    title: o,
                    children: c,
                    itemRole: d,
                    wrappable: u,
                    defaultWrapped: p,
                    onWrappedChanged: I,
                    ariaLabel: m,
                    groupAriaLabel: v,
                    rightSlot: h,
                    rightSlotAriaLabelledby: f,
                    dataQaId: C
                } = e, [b, x] = (0, n.useState)(p ? ? !1), {
                    onKeyDown: k
                } = (0, s.useHorizontalMenuKeyboardNavigation)(), g = o || void 0, {
                    onPopoverContentResize: O
                } = (0, a.usePopoverContext)();
                (0, n.useLayoutEffect)(() => {
                    O ? .()
                }, [O, b]);
                const L = (0, n.useCallback)(() => {
                    x(e => {
                        const t = !e;
                        return I ? .(t), t
                    })
                }, [I]);
                return (0, i.jsx)(i.Fragment, {
                    children: (0, i.jsx)(r.SectionListItem, {
                        id: t,
                        title: g,
                        children: c,
                        itemRole: d,
                        ariaLabel: m,
                        groupAriaLabel: v,
                        rightSlot: h,
                        rightSlotAriaLabelledby: f,
                        dataQaId: C,
                        isWrapped: u ? b : void 0,
                        onClick: u ? L : void 0,
                        onKeyDown: k,
                        [l.DATA_IS_POPOVER_ITEM_BUTTON]: u || h ? "true" : void 0
                    })
                })
            }
        },
        551243(e, t, o) {
            "use strict";
            o.d(t, {
                SwitchPopoverItem: () => l
            });
            var i = o(413274),
                n = o(779474),
                a = o(161815),
                r = o(975776);

            function l(e) {
                const {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: l,
                    role: s,
                    title: c,
                    description: d,
                    checked: u,
                    onClick: p,
                    ariaChecked: I,
                    leftSlot: m,
                    dataQaId: v
                } = e, h = (0, n.useCallback)(() => {
                    p ? .(!u)
                }, [p, u]);
                return (0, i.jsx)(a.PopoverItem, {
                    popoverItemRef: t,
                    popoverItemButtonRef: o,
                    popoverItemButtonId: l,
                    ariaChecked: I,
                    leftSlot: m,
                    role: s,
                    title: c,
                    description: d,
                    rightSlot: (0, i.jsx)(r.SwitchView, {
                        checked: u
                    }),
                    onClick: h,
                    dataQaId: v
                })
            }
        },
        811757(e, t, o) {
            "use strict";
            o.d(t, {
                TitlePopoverItem: () => d,
                TitlePopoverItemVariant: () => c
            });
            var i = o(413274),
                n = o(779474),
                a = o(356735),
                r = o(575702),
                l = o(362330),
                s = o(59821),
                c = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e
                }({});

            function d(e) {
                const {
                    id: t,
                    role: o,
                    leftSlot: c,
                    title: d,
                    onClick: u,
                    ariaLabel: p,
                    rightSlot: I,
                    rightSlotAriaLabelledby: m,
                    popoverItemButtonRef: v,
                    variant: h,
                    ariaControls: f,
                    titleId: C,
                    wrappable: b,
                    wrapped: x,
                    dataQaId: k
                } = e, {
                    onKeyDown: g
                } = (0, l.useHorizontalMenuKeyboardNavigation)(), [O, L] = (0, n.useState)([]), S = (0, s.useWrappedIntoContextActionsContext)(I, L), A = (0, s.useWrappedIntoContextActionsContext)(d, L);
                return (0, i.jsx)(r.TitleListItem, {
                    id: t,
                    role: o,
                    leftSlot: c,
                    title: A,
                    onClick: u,
                    ariaLabel: p,
                    rightSlot: S,
                    rightSlotAriaLabelledby: m,
                    listItemButtonRef: v,
                    variant: h,
                    ariaControls: f,
                    titleId: C,
                    wrapped: b ? x : void 0,
                    dataQaId: k,
                    onKeyDown: g,
                    nestedListsAriaOwns: O.length > 0 ? O.join(" ") : void 0,
                    nestedListAriaHidden: 0 === O.length,
                    [a.DATA_IS_POPOVER_ITEM_BUTTON]: b || u || I ? "true" : void 0
                })
            }
        },
        845809(e, t, o) {
            "use strict";
            o.d(t, {
                RadioButtonView: () => c
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                a = o.n(n);
            const r = "radioButtonView-OLXZQxub",
                l = "checked-OLXZQxub",
                s = "disabled-OLXZQxub";

            function c(e) {
                const {
                    disabled: t,
                    checked: o
                } = e;
                return (0, i.jsx)("span", {
                    className: a()(r, t && s, o && l)
                })
            }
        },
        975776(e, t, o) {
            "use strict";
            o.d(t, {
                SwitchView: () => l
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                a = o.n(n);
            const r = {
                small: "small-tWDICTay",
                medium: "medium-tWDICTay",
                large: "large-tWDICTay",
                switchView: "switchView-tWDICTay",
                checked: "checked-tWDICTay",
                disabled: "disabled-tWDICTay",
                track: "track-tWDICTay",
                thumb: "thumb-tWDICTay"
            };

            function l(e) {
                const {
                    size: t = "small",
                    checked: o,
                    disabled: n
                } = e;
                return (0, i.jsxs)("span", {
                    className: a()(r.switchView, r[t], n && r.disabled, o && r.checked),
                    children: [(0, i.jsx)("span", {
                        className: r.track
                    }), (0, i.jsx)("span", {
                        className: r.thumb
                    })]
                })
            }
        },
        543339(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m4.67 10.62.66.76L9 8.16l3.67 3.22.66-.76L9 6.84l-4.33 3.78Z"/></svg>'
        },
        12296(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M4.5 3A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15h9a1.5 1.5 0 0 0 1.5-1.5V10h-1v3.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5H8V3H4.5zM11 4h2.3L9.14 8.15l.7.7L14 4.71V7h1V3h-4v1z"/></svg>'
        },
        273677(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="m16.47 7.47 1.06 1.06L12.06 14l5.47 5.47-1.06 1.06L9.94 14l6.53-6.53Z"/></svg>'
        },
        263570(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M22.001 8.697 10.993 20.001l-4.997-5.35.73-.651 4.283 4.552L21.284 8z"/></svg>'
        },
        125897(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 9" width="11" height="9" fill="none"><path stroke="currentColor" stroke-width="2" d="M0.999878 4L3.99988 7L9.99988 1"/></svg>'
        }
    }
]);