"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [84195], {
        84681(e, t, n) {
            n.d(t, {
                default: () => o
            });
            const o = {
                "icon-wrapper": "icon-wrapper-a2PlGdL1",
                "with-link": "with-link-a2PlGdL1",
                "with-tooltip": "with-tooltip-a2PlGdL1",
                "no-active-state": "no-active-state-a2PlGdL1"
            }
        },
        3873(e, t, n) {
            n.d(t, {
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
        321079(e, t, n) {
            n.d(t, {
                default: () => o
            });
            const o = {
                positioner: "positioner-hBVkaP2P",
                noHorizontalShrink: "noHorizontalShrink-hBVkaP2P",
                noHorizontalGrow: "noHorizontalGrow-hBVkaP2P",
                noVerticalShrink: "noVerticalShrink-hBVkaP2P",
                noVerticalGrow: "noVerticalGrow-hBVkaP2P",
                invisible: "invisible-hBVkaP2P",
                portal: "portal-hBVkaP2P"
            }
        },
        27015(e, t, n) {
            n.d(t, {
                buildSupportUrl: () => c
            });
            var o = n(48580),
                r = n(737316),
                i = n(439402),
                a = n(457903),
                s = n(308860);
            const l = (0, o.getLogger)("Support.Url");

            function c(e) {
                return `${(0,s.getSupportDeps)().siteOrigin}${a.SUPPORT_ROOT}${function(e){if(void 0===e)return a.SECTION_PATHS.root;switch(e.kind){case"solution":return u("solutions",e.solution,e.slug);case"folder":return u("folders",e.folder,e.slug);case"category":return`/categories/${e.category}/`;case"ticket":return`/tickets/${e.ticketId}/`;case"section":return a.SECTION_PATHS[e.section]}}(e)}`
            }

            function u(e, t, n) {
                return (0, i.isHelpCenterId)(t) ? `/${e}/${void 0===n?t:(0,r.generateUrlId)(String(t),n,"en")}/` : (l.logWarn(`Support ${e} id ${t} is not the eleven digits the Help Center route serves — opening the Help Center root instead`), a.SECTION_PATHS.root)
            }
        },
        287250(e, t, n) {
            n.d(t, {
                HintButton: () => l
            });
            var o = n(413274),
                r = (n(779474), n(93738)),
                i = n(74955),
                a = n(136369),
                s = n(27015);

            function l(e) {
                const {
                    solutionId: t,
                    title: l = r.t(null, void 0, n(349501)),
                    ariaLabel: c = l,
                    icon: u = a.IconQuestionInformationIcon.Question,
                    size: d,
                    className: h,
                    tabIndex: f
                } = e;
                return (0, o.jsx)(i.IconQuestionInformationLink, {
                    icon: u,
                    ariaLabel: c,
                    tooltip: l,
                    size: d,
                    className: h,
                    href: (0, s.buildSupportUrl)({
                        kind: "solution",
                        solution: t
                    }),
                    tabIndex: f
                })
            }
        },
        153543(e, t, n) {
            n.d(t, {
                FullTooltipsPopup: () => B
            });
            var o = n(413274),
                r = n(779474),
                i = n(429142),
                a = n(661737),
                s = n(144233),
                l = n(648581),
                c = n(814624),
                u = n(596499),
                d = n(880912),
                h = n(482514),
                f = n(914487),
                p = n.n(f),
                m = n(826408),
                x = n(867481),
                g = n(158343),
                v = n(157101),
                w = n(421347),
                C = n(235832),
                P = n(944739),
                b = n(478243),
                y = n(102352),
                S = n(878540),
                E = n(287250),
                T = n(33277),
                L = n(268971);
            const N = {
                    "css-value-small-size": "18px",
                    "css-value-medium-size": "22px",
                    "css-value-large-size": "28px",
                    "css-value-border-radius-small-size": "9px",
                    "css-value-border-radius-medium-size": "11px",
                    "css-value-border-radius-large-size": "8px",
                    "css-value-vertical-padding-size": "16px",
                    "css-value-horizontal-padding-size": "16px",
                    "css-value-vertical-padding-size-first": "11px",
                    "css-value-vertical-padding-size-last": "10px",
                    popupWidgetWrapper: "popupWidgetWrapper-OjNGlYa7",
                    icon: "icon-OjNGlYa7",
                    iconPlace: "iconPlace-OjNGlYa7",
                    popupWidgetWidth: "popupWidgetWidth-OjNGlYa7",
                    popupWidget: "popupWidget-OjNGlYa7",
                    large: "large-OjNGlYa7",
                    mobile: "mobile-OjNGlYa7",
                    desc: "desc-OjNGlYa7",
                    small: "small-OjNGlYa7",
                    medium: "medium-OjNGlYa7",
                    title: "title-OjNGlYa7",
                    text: "text-OjNGlYa7",
                    item: "item-OjNGlYa7",
                    boldItem: "boldItem-OjNGlYa7",
                    action: "action-OjNGlYa7",
                    actionBtn: "actionBtn-OjNGlYa7",
                    skeleton: "skeleton-OjNGlYa7",
                    skeletonLine: "skeletonLine-OjNGlYa7",
                    skeletonLineShort: "skeletonLineShort-OjNGlYa7",
                    skeletonButton: "skeletonButton-OjNGlYa7",
                    revealed: "revealed-OjNGlYa7",
                    reveal: "reveal-OjNGlYa7",
                    actions: "actions-OjNGlYa7",
                    additionalWidget: "additionalWidget-OjNGlYa7"
                },
                j = new WeakMap,
                k = new WeakMap;

            function V(e) {
                null === e || e.parentElement ? .contains(document.activeElement) || e.focus({
                    preventScroll: !0
                })
            }

            function O(e) {
                return (0, o.jsxs)(T.Skeleton, {
                    className: p()(N.skeleton, N[e.size]),
                    children: [(0, o.jsx)(T.Skeleton.Rectangle, {
                        className: N.skeletonLine
                    }), (0, o.jsx)(T.Skeleton.Rectangle, {
                        className: N.skeletonLine
                    }), (0, o.jsx)(T.Skeleton.Rectangle, {
                        className: p()(N.skeletonLine, N.skeletonLineShort)
                    }), (0, o.jsx)(T.Skeleton.Rectangle, {
                        className: N.skeletonButton
                    })]
                })
            }
            const M = [];

            function R(e) {
                const t = (0, h.useWatchedValueReadonly)({
                        watchedValue: e.info
                    }),
                    n = function(e) {
                        const [t, n] = (0, r.useState)({
                            info: e,
                            revealed: M
                        });
                        if (t.info === e) return t.revealed;
                        const o = (e ? ? []).map((e, n) => !e.isLoading && !0 === t.info ? .[n] ? .isLoading);
                        return n({
                            info: e,
                            revealed: o
                        }), o
                    }(t),
                    i = (0, S.usePromise)(() => e.preliminaryJob ? ? Promise.resolve(), void 0, []);
                if (!t || e.preliminaryJob && null === i) return null;
                const a = t.map((t, i) => {
                    const {
                        title: a,
                        titleColor: l,
                        icon: c,
                        iconClassName: u,
                        html: d,
                        action: h,
                        secondaryAction: f,
                        badgeLabel: g,
                        size: v,
                        solutionId: w,
                        isLoading: S
                    } = t, T = !0 === n[i];
                    j.has(t) || j.set(t, (0, y.randomHash)());
                    let M = [];
                    return void 0 !== e.additionalWidgets && (M = e.additionalWidgets.map(t => (k.has(t) || k.set(t, (0, y.randomHash)()), t.renderer((0, m.ensureDefined)(k.get(t)), N.additionalWidget, e.onClose)))), (0, o.jsxs)("div", {
                        className: p()(N.popupWidget, N[v], e.isMobile && N.mobile),
                        "data-qa-id": t.dataQaId,
                        tabIndex: 0,
                        ref: V,
                        children: [c && (0, o.jsx)(x.Icon, {
                            className: p()(N.icon, L.default.statusItem, u, L.default[v], N[v]),
                            style: void 0,
                            icon: c
                        }), !c && (0, o.jsx)("span", {
                            className: p()(N.icon, N.iconPlace, N[v]),
                            "aria-hidden": !0
                        }), (0, o.jsxs)("div", {
                            className: N.desc,
                            "aria-busy": S || void 0,
                            children: [(0, o.jsxs)("span", {
                                style: {
                                    color: l || void 0
                                },
                                className: p()(N.title, N[v]),
                                children: [(0, o.jsx)("span", {
                                    children: a
                                }), g && (0, o.jsx)(C.Badge, {
                                    size: P.BadgeSize.Small,
                                    children: g
                                }), w && (0, o.jsx)(E.HintButton, {
                                    solutionId: w
                                })]
                            }), S && (0, o.jsx)(O, {
                                size: v
                            }), !S && d && (0, o.jsx)("p", {
                                className: p()(N.text, N[v], T && N.revealed),
                                children: d.map((e, t) => {
                                    const n = `html_item_${t}`;
                                    if (r.isValidElement(e)) return (0, o.jsx)("span", {
                                        className: N.item,
                                        children: e
                                    }, n);
                                    if ((0, b.isObject)(e) && "text" in e) {
                                        const t = e;
                                        return (0, o.jsx)("span", {
                                            className: p()(N.item, t.bold && N.boldItem),
                                            dangerouslySetInnerHTML: {
                                                __html: t.text
                                            }
                                        }, n)
                                    }
                                    return (0, o.jsx)("span", {
                                        className: N.item,
                                        dangerouslySetInnerHTML: {
                                            __html: e
                                        }
                                    }, n)
                                })
                            }), !S && h && (0, o.jsxs)("div", {
                                className: p()(N.actions, T && N.revealed),
                                children: [s(h, "primary-action"), f && s(f, "secondary-action")]
                            }), M]
                        })]
                    }, j.get(t))
                });
                return (0, o.jsx)(r.Fragment, {
                    children: a
                });

                function s(t, n) {
                    const r = t.color || g.ButtonColor.Gray,
                        i = (a = r, [g.ButtonColor.Gray, g.ButtonColor.Green, g.ButtonColor.Red, g.ButtonColor.Blue].includes(a) ? w.LightButton : v.SquareButton);
                    var a;
                    return (0, o.jsx)(i, {
                        className: p()(N.actionBtn, t.className),
                        onClick: () => {
                            e.onClose(), t.onClick()
                        },
                        color: r,
                        variant: t.variant,
                        size: g.ButtonSize.XSmall,
                        tooltipText: t.tooltip,
                        children: t.text
                    }, n)
                }
            }

            function B(e) {
                const t = (0, r.useContext)(i.AppContext).isRtl,
                    {
                        anchored: n,
                        offsetPosition: f,
                        overflowVertical: p,
                        overflowHorizontal: m,
                        statuses: x,
                        isOpen: g,
                        onClose: v,
                        isRtl: w = t,
                        mobileBreakpoint: C = "all and (max-width: 440px)",
                        placementRules: P = [{ ...c.PLACEMENT_BOTTOM_ALIGN_LEFT,
                            offset: f,
                            overflowVertical: p ? ? c.PLACEMENT_BOTTOM_ALIGN_LEFT.overflowVertical,
                            overflowHorizontal: m ? ? c.PLACEMENT_BOTTOM_ALIGN_LEFT.overflowHorizontal
                        }]
                    } = e,
                    b = (0, h.useWatchedValueReadonly)({
                        watchedValue: x
                    }),
                    y = (0, r.useCallback)(() => v(!1), [v]);
                (0, r.useEffect)(() => (d.globalCloseDelegate.subscribe(null, y), () => {
                    d.globalCloseDelegate.unsubscribe(null, y)
                }), [y]);
                const {
                    refToContentWrapperElement: S,
                    repositionTriggers: E
                } = (0, u.usePopoverCloseBehavior)({
                    isOpen: g,
                    onClose: v,
                    excludeArea: n.at,
                    closeOnEscape: !0,
                    closeOnClickAway: !0,
                    closeOnScrollOutside: !0,
                    closeOnResizeWindow: !0,
                    closeOnTab: !0
                }), T = (0, a.useMatchMedia)(C);
                return (0, o.jsx)(s.Popover, {
                    isOpen: g,
                    onClose: v,
                    isRtl: w,
                    anchored: n,
                    width: {
                        by: "content"
                    },
                    height: {
                        by: "content"
                    },
                    placementRules: P,
                    mobileBreakpoint: C,
                    mobilePositionerStretch: !1,
                    anchorPositionerCardAppearanceClassname: N.popupWidgetWrapper,
                    mobilePositionerCardAppearanceClassname: N.popupWidgetWrapper,
                    dataQaId: "chart-statuses-popup",
                    refToContentWrapperElement: S,
                    repositionTriggers: E,
                    children: (0, o.jsx)(l.PopoverContentVertical, {
                        children: b.map((e, t) => (0, o.jsx)(R, {
                            info: e.model.fullInfo(),
                            additionalWidgets: e.additionalWidgets,
                            preliminaryJob: e.preliminaryJob,
                            onClose: y,
                            isMobile: T
                        }, `FullTooltipWidget${t}`))
                    })
                })
            }
        },
        921261(e, t, n) {
            n.d(t, {
                useIsomorphicLayoutEffect: () => r
            });
            var o = n(779474);

            function r(e, t) {
                ("undefined" == typeof window ? o.useEffect : o.useLayoutEffect)(e, t)
            }
        },
        878540(e, t, n) {
            n.d(t, {
                usePromise: () => i
            });
            var o = n(779474),
                r = n(946073);

            function i(e, t, n) {
                const [i, a] = (0, o.useState)(null);
                return (0, o.useEffect)(() => {
                    const n = new AbortController;
                    let o = null;
                    return (0, r.respectAbort)(n.signal, e()).then(e => a(() => o = e)).catch(r.skipAbortError), () => {
                        n.abort(), o && t && t(o)
                    }
                }, n ? [...n] : void 0), i
            }
        },
        482514(e, t, n) {
            n.d(t, {
                useWatchedValueReadonly: () => i
            });
            var o = n(779474),
                r = n(921261);
            const i = (e, t = !1, n = []) => {
                const i = "watchedValue" in e ? e.watchedValue : void 0,
                    a = "defaultValue" in e ? e.defaultValue : e.watchedValue.value(),
                    [s, l] = (0, o.useState)(i ? i.value() : a);
                return (t ? r.useIsomorphicLayoutEffect : o.useEffect)(() => {
                    if (i) {
                        l(i.value());
                        const e = e => l(e);
                        return i.subscribe(e), () => i.unsubscribe(e)
                    }
                    return () => {}
                }, [i, ...n]), s
            }
        },
        737316(e, t, n) {
            function o(e, t = "", n) {
                if ("en" !== n) return e;
                let o = t.toLowerCase();
                const r = new RegExp("[^a-zA-Z0-9]+", "ug");
                return o = o.replace(r, "-"), o = o.replace(/-+/g, "-"), o = o.replace(/^-/g, ""), o = o.replace(/-$/g, ""), `${e}-${o}`
            }
            n.d(t, {
                generateUrlId: () => o
            })
        },
        235832(e, t, n) {
            n.d(t, {
                Badge: () => l
            });
            var o = n(413274),
                r = (n(779474), n(914487)),
                i = n.n(r);
            const a = {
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

            function s({
                href: e,
                onClick: t,
                reference: n,
                ...r
            }) {
                return e ? (0, o.jsx)("a", {
                    href: e,
                    onClick: t,
                    target: "_blank",
                    ref: n,
                    ...r
                }) : t ? (0, o.jsx)("button", {
                    onClick: t,
                    ref: n,
                    ...r
                }) : (0, o.jsx)("span", {
                    ref: n,
                    ...r
                })
            }

            function l({
                className: e,
                size: t,
                leftSlot: n,
                rightSlot: r,
                children: l,
                ...c
            }) {
                const u = i()(e, a.badge, t && a[t], l && a.hasChildren);
                return (0, o.jsxs)(s, {
                    className: u,
                    ...c,
                    children: [n && (0, o.jsx)("div", {
                        className: a.slot,
                        children: n
                    }), l && (0, o.jsx)("span", {
                        className: a.content,
                        children: l
                    }), r && (0, o.jsx)("div", {
                        className: a.slot,
                        children: r
                    })]
                })
            }
        },
        944739(e, t, n) {
            n.d(t, {
                BadgeSize: () => o
            });
            var o = function(e) {
                return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e
            }({})
        },
        637314(e, t, n) {
            n.d(t, {
                SquareButtonContent: () => f,
                getSquareButtonClasses: () => d
            });
            var o = n(413274),
                r = (n(779474), n(914487)),
                i = n.n(r),
                a = n(22750),
                s = n(598230),
                l = n(158343),
                c = n(3873);
            const u = "apply-overflow-tooltip apply-overflow-tooltip--check-children-recursively apply-overflow-tooltip--allow-text apply-common-tooltip";

            function d(e) {
                const {
                    size: t = l.ButtonSize.Medium,
                    variant: n = l.ButtonVariant.Primary,
                    color: o = l.ButtonColor.Black,
                    stretch: r = !1,
                    startSlot: d,
                    endSlot: h,
                    iconOnly: f = !1,
                    className: p,
                    isGrouped: m,
                    cellState: x,
                    disablePositionAdjustment: g = !1,
                    primaryText: v,
                    secondaryText: w,
                    isAnchor: C = !1
                } = e, P = function(e) {
                    let t = "";
                    return 0 !== e && (e & s.ControlRemoveRoundBorder.TopLeft && (t = i()(t, c.default["no-corner-top-left"])), e & s.ControlRemoveRoundBorder.TopRight && (t = i()(t, c.default["no-corner-top-right"])), e & s.ControlRemoveRoundBorder.BottomRight && (t = i()(t, c.default["no-corner-bottom-right"])), e & s.ControlRemoveRoundBorder.BottomLeft && (t = i()(t, c.default["no-corner-bottom-left"]))), t
                }((0, a.getGroupCellRemoveRoundBorders)(x)), b = f && (d || h);
                return i()(p, c.default.button, c.default[t], c.default[o], c.default[n], r && c.default.stretch, d && c.default.withStartIcon, h && c.default.withEndIcon, b && c.default.iconOnly, P, m && c.default.grouped, m && !g && c.default.adjustPosition, m && x.isTop && c.default.firstRow, m && x.isLeft && c.default.firstCol, v && w && c.default.multilineContent, C && c.default.link, u)
            }

            function h(e) {
                return e.primaryText && e.secondaryText && (0, o.jsxs)("div", {
                    className: i()(c.default.textWrap, u),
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

            function f(e) {
                const {
                    startSlot: t,
                    iconOnly: n,
                    children: r,
                    endSlot: a,
                    primaryText: s,
                    secondaryText: l
                } = e;
                if (t && a && n) return (0, o.jsx)("span", {
                    className: i()(c.default.slot, c.default.startSlotWrap),
                    children: t
                });
                const u = n && (t ? ? a),
                    d = !t && !a && !n && !r && s && l;
                return (0, o.jsxs)(o.Fragment, {
                    children: [t && (0, o.jsx)("span", {
                        className: i()(c.default.slot, c.default.startSlotWrap),
                        children: t
                    }), r && !u && (0, o.jsx)("span", {
                        className: c.default.content,
                        children: r
                    }), a && (0, o.jsx)("span", {
                        className: i()(c.default.slot, c.default.endSlotWrap),
                        children: a
                    }), d && !u && h(e)]
                })
            }
        },
        157101(e, t, n) {
            n.d(t, {
                SquareButton: () => d
            });
            var o = n(413274),
                r = n(779474),
                i = n(190276),
                a = n(357228),
                s = n(715639);

            function l(e, t) {
                return n => {
                    if (t) return n.preventDefault(), void n.stopPropagation();
                    e ? .(n)
                }
            }
            var c = n(637314);

            function u(e) {
                const {
                    className: t,
                    color: n,
                    variant: o,
                    size: r,
                    stretch: i,
                    iconOnly: a,
                    startSlot: l,
                    endSlot: c,
                    primaryText: u,
                    secondaryText: d,
                    ...h
                } = e;
                return { ...h,
                    ...(0, s.filterDataProps)(e),
                    ...(0, s.filterAriaProps)(e)
                }
            }

            function d(e) {
                const {
                    reference: t,
                    tooltipText: n,
                    disabled: s,
                    onClick: d,
                    onMouseOver: h,
                    onMouseOut: f,
                    onMouseDown: p,
                    onMouseEnter: m,
                    ariaDisabled: x,
                    ...g
                } = e, {
                    isGrouped: v,
                    cellState: w,
                    disablePositionAdjustment: C
                } = (0, r.useContext)(a.ControlGroupContext), P = (0, c.getSquareButtonClasses)({ ...g,
                    isGrouped: v,
                    cellState: w,
                    disablePositionAdjustment: C
                }), b = n ? ? (e.primaryText ? [e.primaryText, e.secondaryText].join(" ") : (0, i.getTextForTooltip)(e.children));
                return (0, o.jsx)("button", { ...u(g),
                    "aria-disabled": s || x,
                    tabIndex: e.tabIndex ? ? (s ? -1 : 0),
                    className: P,
                    ref: t,
                    onClick: l(d, s),
                    onMouseDown: l(p, s),
                    onMouseOver: l(h, s),
                    onMouseOut: l(f, s),
                    onMouseEnter: l(m, s),
                    "data-overflow-tooltip-text": b,
                    children: (0, o.jsx)(c.SquareButtonContent, { ...g
                    })
                })
            }
        },
        22750(e, t, n) {
            n.d(t, {
                getGroupCellRemoveRoundBorders: () => r
            });
            var o = n(598230);

            function r(e) {
                let t = 0;
                return e.isTop && e.isLeft || (t += o.ControlRemoveRoundBorder.TopLeft), e.isTop && e.isRight || (t += o.ControlRemoveRoundBorder.TopRight), e.isBottom && e.isLeft || (t += o.ControlRemoveRoundBorder.BottomLeft), e.isBottom && e.isRight || (t += o.ControlRemoveRoundBorder.BottomRight), t
            }
        },
        668806(e, t, n) {
            n.d(t, {
                useFunctionalRefObject: () => i
            });
            var o = n(779474),
                r = n(921261);

            function i(e) {
                const t = (0, o.useMemo)(() => function(e) {
                        const t = n => {
                            e(n), t.current = n
                        };
                        return t.current = null, t
                    }(e => {
                        s.current(e)
                    }), []),
                    n = (0, o.useRef)(null),
                    i = t => {
                        if (null === t) return a(n.current, t), void(n.current = null);
                        n.current !== e && (n.current = e, a(n.current, t))
                    },
                    s = (0, o.useRef)(i);
                return s.current = i, (0, r.useIsomorphicLayoutEffect)(() => {
                    if (null !== t.current) return s.current(t.current), () => s.current(null)
                }, [e]), t
            }

            function a(e, t) {
                null !== e && ("function" == typeof e ? e(t) : e.current = t)
            }
        },
        652832(e, t, n) {
            n.d(t, {
                useMergedRefs: () => i
            });
            var o = n(779474),
                r = n(580149);

            function i(e) {
                return (0, o.useCallback)((0, r.mergeRefs)(e), e)
            }
        },
        359988(e, t, n) {
            n.d(t, {
                useSafeMobileTouch: () => i
            });
            var o = n(779474),
                r = n(756067);

            function i() {
                const [e, t] = (0, o.useState)(!1);
                return (0, o.useEffect)(() => {
                    t(r.mobiletouch)
                }, []), e
            }
        },
        769159(e, t, n) {
            n.d(t, {
                useTooltip: () => a
            });
            var o = n(779474),
                r = n(359988),
                i = n(668806);

            function a(e, t = null) {
                const {
                    showTooltip: n,
                    hideTooltip: a,
                    onClick: s,
                    doNotShowTooltipOnTouch: l = !1
                } = e, c = (0, i.useFunctionalRefObject)(t), u = (0, r.useSafeMobileTouch)(), d = u && l ? void 0 : e.tooltip;
                (0, o.useEffect)(() => {
                    const e = () => a && a();
                    return document.addEventListener("scroll", e, !0), () => document.removeEventListener("scroll", e, !0)
                }, [c, a]);
                return {
                    onBlur: (0, o.useCallback)(e => {
                        a && a()
                    }, [a]),
                    onFocus: (0, o.useCallback)(e => {
                        !e.target.matches(":hover") && n && e.target.matches(":focus-visible") && n(e.currentTarget, {
                            tooltipDelay: 200
                        })
                    }, [n]),
                    onClick: (0, o.useCallback)(e => {
                        u && c ? .current ? .focus(), s && s(e)
                    }, [s, c, u]),
                    tooltip: d,
                    className: void 0 !== d ? "apply-common-tooltip" : void 0,
                    ref: c
                }
            }
        },
        789702(e, t, n) {
            n.d(t, {
                useRefRect: () => a
            });
            var o = n(779474),
                r = n(127369);

            function i(e) {
                if (!e) return;
                const {
                    x: t,
                    y: n,
                    width: o,
                    height: r
                } = e.getBoundingClientRect();
                return {
                    x: t,
                    y: n,
                    width: o,
                    height: r
                }
            }

            function a(e, t, n = [], a = []) {
                const [s, l] = (0, o.useState)();
                return (0, o.useLayoutEffect)(() => {
                    if (!t) return;
                    const o = () => {
                            l(function(e) {
                                return i(e.current)
                            }(e))
                        },
                        a = n.map(e => (e.subscribe(o), () => e.unsubscribe(o)));
                    return (0, r.forkFn)(...a)
                }, [e, t, ...n]), (0, o.useLayoutEffect)(() => {
                    l(t ? i(e.current) : void 0)
                }, [e, t, ...a]), s
            }
        },
        647351(e, t, n) {
            function o() {
                return {
                    x: 0,
                    y: 0,
                    width: document.documentElement.clientWidth,
                    height: document.documentElement.clientHeight
                }
            }
            n.d(t, {
                getWindowRect: () => o
            })
        },
        780782(e, t, n) {
            function o(e) {
                return {
                    x: 1 - e.x,
                    y: e.y
                }
            }

            function r(e) {
                return e.map(e => function(e) {
                    return { ...e,
                        name: e.rtlName || e.name,
                        anchorPoint: o(e.anchorPoint),
                        contentPoint: o(e.contentPoint),
                        offset: e.offset ? (t = e.offset, {
                            x: -t.x,
                            y: t.y
                        }) : void 0
                    };
                    var t
                }(e))
            }

            function i(e) {
                return {
                    left: e.x,
                    right: e.x + e.width,
                    top: e.y,
                    bottom: e.y + e.height
                }
            }

            function a(e, t, n) {
                return (1 - e) * t + e * n
            }

            function s(e, t, n, o, r, i, a, s, l, u) {
                const {
                    anchoredAtPx: d,
                    contentPoint: h,
                    contentStart: f,
                    contentEnd: p
                } = function(e, t, n, o, r, i, a, s) {
                    let l = r,
                        c = i;
                    const u = s - a,
                        d = e - l + n;
                    0 < d && (l += d, c += d / u);
                    const h = e - o + l;
                    0 < h && (l -= h, c -= h / u);
                    const f = t - c * u;
                    0 < f && (l += f, c += f / u);
                    const p = t - (1 - c) * u;
                    0 < p && (l -= p, c -= p / u);
                    return {
                        anchoredAtPx: l,
                        contentPoint: c,
                        contentStart: a,
                        contentEnd: s
                    }
                }(e, t, n, o, r, s, l, u);
                return c(e, t, o, d, i, h, f, p) || ((m = c(e, t, -n, -d, -a, 1 - h, -p, -f)) ? {
                    contentPointFraction: 1 - m.contentPointFraction,
                    anchoredPx: -m.anchoredPx,
                    slide: m.slide
                } : void 0) || {
                    contentPointFraction: h,
                    anchoredPx: d,
                    slide: 0
                };
                var m
            }

            function l(e, t, n) {
                return {
                    contentPointFraction: a(e, t.contentPointFraction, n.contentPointFraction),
                    anchoredPx: a(e, t.anchoredPx, n.anchoredPx),
                    slide: a(e, t.slide, n.slide)
                }
            }

            function c(e, t, n, o, r, i, a, s) {
                const c = s - a,
                    u = a + i * c - t,
                    d = n - e - t,
                    h = c * i - t,
                    f = {
                        contentPointFraction: t / c,
                        anchoredPx: o,
                        slide: h
                    },
                    p = {
                        contentPointFraction: t / c,
                        anchoredPx: n - e,
                        slide: h + (n - o - e)
                    };
                if (!(a >= r)) return u >= r ? l((r - a) / (u - a), {
                    contentPointFraction: i,
                    anchoredPx: o,
                    slide: 0
                }, f) : d >= r ? l((r - u) / (d - u), f, p) : p
            }

            function u(e, t, n, o, r, a, s) {
                const l = { ...o,
                        ...i(o)
                    },
                    c = function(e, t) {
                        return {
                            x: e.x + t.anchorPoint.x * e.width + (t.offset ? .x ? ? 0),
                            y: e.y + t.anchorPoint.y * e.height + (t.offset ? .y ? ? 0)
                        }
                    }(e, r),
                    u = n.width,
                    f = h(r.overflowHorizontal, c.x, l.left, l.right, r.contentPoint.x, u),
                    p = Math.min(u, f ? ? 1 / 0),
                    m = s && void 0 !== f && p < u;
                m && t.style.setProperty(a, `${f}px`);
                const x = m ? t.clientHeight : n.height,
                    g = h(r.overflowVertical, c.y, l.top, l.bottom, r.contentPoint.y, x),
                    v = Math.min(x, g ? ? 1 / 0);
                m && t.style.removeProperty(a);
                const w = c.x - r.contentPoint.x * u,
                    C = c.x + (1 - r.contentPoint.x) * u,
                    P = d(r.overflowHorizontal, e.x, e.x + e.width, c.x, l.left, l.right, r.contentPoint.x, w, C),
                    b = c.y - r.contentPoint.y * x,
                    y = c.y + (1 - r.contentPoint.y) * x,
                    S = d(r.overflowVertical, e.y, e.y + e.height, c.y, l.top, l.bottom, r.contentPoint.y, b, y);
                return {
                    anchoredPx: {
                        x: P.anchoredPx,
                        y: S.anchoredPx
                    },
                    contentPointFraction: {
                        x: P.contentPointFraction,
                        y: S.contentPointFraction
                    },
                    rule: r,
                    initialContentSizePx: {
                        width: n.width,
                        height: n.height
                    },
                    contentSizeAfterWidthRestrictionPx: {
                        width: p,
                        height: x
                    },
                    contentSizePx: {
                        width: p,
                        height: v
                    },
                    maxContentSizePx: {
                        width: f,
                        height: g
                    },
                    slide: {
                        x: P.slide,
                        y: S.slide
                    }
                }
            }

            function d(e, t, n, o, r, i, a, l, c) {
                const u = r - l,
                    d = c - i;
                if ("slide" === e || "crop" === e) {
                    if (c - l > i - r || u > 0) return {
                        contentPointFraction: 0,
                        anchoredPx: r,
                        slide: Math.max(0, u)
                    };
                    if (d > 0) return {
                        contentPointFraction: 1,
                        anchoredPx: i,
                        slide: Math.max(0, d)
                    }
                }
                if ("cropSlide" === e) {
                    const e = r - o,
                        t = o - i;
                    if (e > 0 || u > 0) return {
                        contentPointFraction: 0,
                        anchoredPx: r,
                        slide: Math.max(0, e)
                    };
                    if (t > 0 || d > 0) return {
                        contentPointFraction: 1,
                        anchoredPx: i,
                        slide: Math.max(0, t)
                    }
                }
                if ("cropOverflow" === e) {
                    if (u > 0) return {
                        contentPointFraction: 0,
                        anchoredPx: Math.min(r, o),
                        slide: 0
                    };
                    if (d > 0) return {
                        contentPointFraction: 1,
                        anchoredPx: Math.max(i, o),
                        slide: 0
                    }
                }
                return f(e) ? s(e.anchorSafeSpace, e.positionerSafeSpace, t, n, o, r, i, a, l, c) : {
                    contentPointFraction: a,
                    anchoredPx: o,
                    slide: 0
                }
            }

            function h(e, t, n, o, r, i) {
                return "crop" === e ? function(e, t, n, o, r) {
                    const i = e - t >= 0 && n - e >= 0;
                    if (i && (1 === o || 0 === o)) return function(e, t, n, o) {
                        return 0 === o ? n - e : e - t
                    }(e, t, n, o);
                    const {
                        availableSpaceStart: a,
                        availableSpaceEnd: s
                    } = m(o, r, e, t, n);
                    return a + s
                }(t, n, o, r, i) : "cropOverflow" === e ? p(t, n, o, r, i) : "slide" === e ? o - n : "cropSlide" === e ? Math.min(o - n, p(t, n, o, r, i)) : "keepNonFitting" !== e && f(e) ? t < n ? o - t : t > o ? t - n : void 0 : void 0
            }

            function f(e) {
                return "object" == typeof e && "slideOverflow" === e.kind
            }

            function p(e, t, n, o, r) {
                if (o >= 1 || o <= 0) return function(e, t, n, o) {
                    const r = Math.max(0, e - t),
                        i = Math.max(0, n - e),
                        a = o > 0 ? r / o : Number.POSITIVE_INFINITY,
                        s = o < 1 ? i / (1 - o) : Number.POSITIVE_INFINITY;
                    return Math.min(a, s)
                }(e, t, n, o);
                const {
                    availableSpaceStart: i,
                    availableSpaceEnd: a
                } = m(o, r, e, t, n);
                return Math.max(0, i) + Math.max(0, a)
            }

            function m(e, t, n, o, r) {
                const i = t * Math.max(e, 0),
                    a = t * Math.max(1 - e, 0);
                return {
                    availableSpaceStart: Math.min(n - o, i),
                    availableSpaceEnd: Math.min(r - n, a)
                }
            }

            function x(e) {
                return e.initialContentSizePx.width - e.contentSizePx.width
            }

            function g(e) {
                return e.contentSizeAfterWidthRestrictionPx.height - e.contentSizePx.height
            }

            function v(e) {
                return e.slide.x + e.slide.y
            }

            function w(e, t) {
                const n = function(e, t) {
                    const n = i({
                            x: e.anchoredPx.x - e.contentPointFraction.x * e.contentSizePx.width,
                            y: e.anchoredPx.y - e.contentPointFraction.y * e.contentSizePx.height,
                            width: e.contentSizePx.width,
                            height: e.contentSizePx.height
                        }),
                        o = i(t);
                    return {
                        left: Math.max(0, o.left - n.left),
                        right: Math.max(0, n.right - o.right),
                        top: Math.max(0, o.top - n.top),
                        bottom: Math.max(0, n.bottom - o.bottom)
                    }
                }(e, t);
                return (1 + n.left + n.right) * (1 + n.top + n.bottom) - 1
            }

            function C(e, t) {
                return {
                    rule: e,
                    overflow: w(e, t),
                    widthDiff: x(e),
                    heightDiff: g(e),
                    slide: v(e)
                }
            }

            function P(e) {
                return 0 === e.overflow && 0 === e.widthDiff && 0 === e.heightDiff && 0 === e.slide
            }

            function b(e, t, n, o, i) {
                const {
                    rtl: a,
                    scrollContainer: s,
                    maxWidthCssProperty: l = "max-width",
                    maxHeightCssProperty: c = "max-height",
                    contentOverflowWrap: d = !0
                } = i || {}, h = a ? r(o) : o, f = function(e) {
                    if (!e) return;
                    const t = e.scrollTop;
                    return () => {
                        e.scrollTop = t
                    }
                }(s), p = function(e, t) {
                    const n = t.map(t => [t, e.style.getPropertyValue(t)]);
                    return n.forEach(([t, n]) => {
                        n && e.style.removeProperty(t)
                    }), () => {
                        n.forEach(([t, n]) => {
                            e.style.setProperty(t, n)
                        })
                    }
                }(t, [l, c]), m = t.getBoundingClientRect();
                const x = function() {
                    const o = [];
                    for (const r of h) {
                        const i = u(e, t, m, n, { ...r
                            }, l, d),
                            a = C(i, n);
                        if (P(a)) return i;
                        o.push(a)
                    }
                    return 1 === (r = o).length ? r[0].rule : r.slice().sort((e, t) => e.overflow !== t.overflow ? e.overflow - t.overflow : e.widthDiff !== t.widthDiff ? e.widthDiff - t.widthDiff : e.heightDiff !== t.heightDiff ? e.heightDiff - t.heightDiff : e.slide - t.slide)[0].rule;
                    var r
                }();
                return p(), f ? .(), x
            }
            n.d(t, {
                chosePosition: () => b
            })
        },
        676792(e, t, n) {
            function o(e, t) {
                return !isFinite(t) || t <= 0 ? e : Math.round(e * t) / t
            }
            n.d(t, {
                snapToDevicePixels: () => o
            })
        },
        793023(e, t, n) {
            function o(e, t, n, o) {
                return {
                    role: o,
                    "aria-labelledby": t,
                    "aria-multiselectable": n,
                    id: e
                }
            }
            n.d(t, {
                contentProps: () => o
            })
        },
        139081(e, t, n) {
            n.d(t, {
                ClosePopoverLevelsMode: () => o
            });
            var o = function(e) {
                return e.AllLevels = "allLevels", e.CurrentLevel = "currentLevel", e
            }({})
        },
        773603(e, t, n) {
            function o(e) {
                return (t, n) => (window.addEventListener(e, t, n), () => {
                    window.removeEventListener(e, t, n)
                })
            }
            n.d(t, {
                windowEvent: () => o
            })
        },
        256416(e, t, n) {
            n.d(t, {
                useCloseRepositionOnScrollOutside: () => u
            });
            var o = n(779474),
                r = n(681344),
                i = n(139081),
                a = n(773603),
                s = n(583069),
                l = n(990443);
            const c = (0, a.windowEvent)("scroll");

            function u(e, t, n, a) {
                const u = (0, o.useMemo)(() => (0, r.createSignal)(), []),
                    d = (0, o.useCallback)(() => {
                        n(!1, i.ClosePopoverLevelsMode.CurrentLevel)
                    }, [n]);
                return function(e, t, n) {
                    (0, s.useConditionalEffect)(e, () => c(e => {
                        const o = n.current;
                        if (!o) return;
                        const r = e.target;
                        r && ((0, l.isElementContainsElementThroughPortals)(o, r) || (0, l.isElementContainsElementThroughPortals)(r, o) && t())
                    }, !0), [t, n])
                }(e, t ? d : u.fire, a), u
            }
        },
        30482(e, t, n) {
            n.d(t, {
                useWindowResizeTrigger: () => s
            });
            var o = n(779474),
                r = n(681344),
                i = n(583069);

            function a(e, t, n) {
                const a = (0, o.useMemo)(() => (0, r.createSignal)(), []);
                return (0, i.useConditionalEffect)(e, () => (window.addEventListener(t, a.fire, n),
                    () => {
                        window.removeEventListener(t, a.fire, n)
                    }), [a]), a
            }
            const s = (e = !0) => a(e, "resize", !0)
        },
        583069(e, t, n) {
            n.d(t, {
                useConditionalEffect: () => r
            });
            var o = n(779474);

            function r(e, t, n) {
                (0, o.useEffect)(() => {
                    if (e) return t()
                }, [...n, e])
            }
        },
        323084(e, t, n) {
            n.d(t, {
                useTriggersToKey: () => i
            });
            var o = n(779474),
                r = n(127369);

            function i(e) {
                const [t, n] = (0, o.useState)(() => Symbol());
                return (0, o.useLayoutEffect)(() => {
                    const t = e.map(e => {
                        const t = () => {
                            n(Symbol())
                        };
                        return e.subscribe(t), () => e.unsubscribe(t)
                    });
                    return (0, r.forkFn)(...t)
                }, [...e]), t
            }
        },
        128163(e, t, n) {
            n.d(t, {
                Slot: () => i,
                SlotContext: () => a
            });
            var o = n(413274),
                r = n(779474);
            class i extends r.Component {
                shouldComponentUpdate() {
                    return !1
                }
                render() {
                    return (0, o.jsx)("div", {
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
            const a = r.createContext(null)
        },
        127369(e, t, n) {
            function o(...e) {
                return (...t) => {
                    e.forEach(e => e ? .(...t))
                }
            }
            n.d(t, {
                forkFn: () => o
            })
        },
        217325(e, t, n) {
            n.d(t, {
                ignoreOnSSR: () => i
            });
            var o = n(413274),
                r = (n(779474), n(297018));

            function i(e) {
                return t => (0, r.useIsNonFirstRender)() ? (0, o.jsx)(e, { ...t
                }) : null
            }
        },
        580149(e, t, n) {
            function o(e) {
                return t => {
                    e.forEach(e => {
                        "function" == typeof e ? e(t) : null != e && (e.current = t)
                    })
                }
            }

            function r(e) {
                return o([e])
            }
            n.d(t, {
                isomorphicRef: () => r,
                mergeRefs: () => o
            })
        },
        375605(e, t, n) {
            n.d(t, {
                OverlapManager: () => a,
                getRootOverlapManager: () => l
            });
            var o = n(435920),
                r = n(826408);
            class i {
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
            class a {
                setContainer(e) {
                    const t = this._container,
                        n = null === e ? this._document.createDocumentFragment() : e;
                    ! function(e, t) {
                        Array.from(e.childNodes).forEach(e => {
                            e.nodeType === Node.ELEMENT_NODE && t.appendChild(e)
                        })
                    }(t, n), this._container = n
                }
                registerWindow(e) {
                    this._storage.has(e) || this._storage.add(e)
                }
                ensureWindow(e, t = {
                    position: "fixed",
                    direction: "normal"
                }) {
                    const n = this._windows.get(e);
                    if (void 0 !== n) return n;
                    this.registerWindow(e);
                    const o = this._document.createElement("div");
                    if (o.style.position = t.position, o.style.zIndex = this._index.toString(), o.dataset.id = e, void 0 !== t.index) {
                        const e = this._container.childNodes.length;
                        if (t.index >= e) this._container.appendChild(o);
                        else if (t.index <= 0) this._container.insertBefore(o, this._container.firstChild);
                        else {
                            const e = this._container.childNodes[t.index];
                            this._container.insertBefore(o, e)
                        }
                    } else "reverse" === t.direction ? this._container.insertBefore(o, this._container.firstChild) : this._container.appendChild(o);
                    return this._windows.set(e, o), ++this._index, o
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
                        this._windows.forEach((e, n) => {
                                e.hasAttribute(o.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(o.FOCUS_TRAP_DATA_ATTRIBUTE, e === t ? "true" : "false")
                            }),
                            t.style.zIndex = (++this._index).toString()
                    }
                }
                removeWindow(e) {
                    this.unregisterWindow(e)
                }
                constructor(e = document) {
                    this._storage = new i, this._windows = new Map, this._index = 0, this._document = e, this._container = e.createDocumentFragment()
                }
            }
            const s = new WeakMap;

            function l(e = document) {
                const t = e.getElementById("overlap-manager-root");
                if (null !== t) return (0, r.ensureDefined)(s.get(t)); {
                    const t = new a(e),
                        n = function(e) {
                            const t = e.createElement("div");
                            return t.style.position = "absolute", t.style.zIndex = 150..toString(), t.style.top = "0px", t.style.left = "0px", t.id = "overlap-manager-root", t.dataset.qaId = "overlap-manager-root", t
                        }(e);
                    return s.set(n, t), t.setContainer(n), e.body.appendChild(n), t
                }
            }
        },
        681344(e, t, n) {
            function o() {
                const e = new Set;
                return {
                    subscribe: t => {
                        e.add(t)
                    },
                    unsubscribe: t => {
                        e.delete(t)
                    },
                    fire: () => {
                        e.forEach(e => e())
                    }
                }
            }
            n.d(t, {
                createSignal: () => o
            })
        },
        166114(e, t, n) {
            function o(e) {
                return void 0 !== e && isFinite(e) ? `${e}px` : void 0
            }
            n.d(t, {
                px: () => o
            })
        }
    }
]);