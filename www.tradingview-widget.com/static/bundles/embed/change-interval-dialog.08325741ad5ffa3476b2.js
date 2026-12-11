(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [46772, 57239], {
        914487(e, t) {
            var n;
            ! function() {
                "use strict";
                var o = {}.hasOwnProperty;

                function r() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var n = arguments[t];
                        if (n) {
                            var s = typeof n;
                            if ("string" === s || "number" === s) e.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var i = r.apply(null, n);
                                i && e.push(i)
                            } else if ("object" === s)
                                for (var a in n) o.call(n, a) && n[a] && e.push(a)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (r.default = r, e.exports = r) : void 0 === (n = function() {
                    return r
                }.apply(t, [])) || (e.exports = n)
            }()
        },
        884554(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            const o = {
                "inner-slot": "inner-slot-NbGptD5j",
                interactive: "interactive-NbGptD5j",
                icon: "icon-NbGptD5j",
                "inner-middle-slot": "inner-middle-slot-NbGptD5j",
                "before-slot": "before-slot-NbGptD5j",
                "after-slot": "after-slot-NbGptD5j"
            }
        },
        914505(e, t, n) {
            "use strict";
            n.d(t, {
                dialogLocks: () => o
            });
            const o = (0, n(537502).createSoftLocks)()
        },
        537502(e, t, n) {
            "use strict";

            function o() {
                const e = new Map;
                return {
                    acquire(t, n) {
                        if (e.has(t)) return null;
                        const o = {
                            key: t,
                            value: n,
                            release() {
                                e.get(t) === o && e.delete(t)
                            }
                        };
                        return e.set(t, o), o
                    },
                    isLocked: t => e.has(t),
                    peek: t => e.get(t) ? .value
                }
            }
            n.d(t, {
                createSoftLocks: () => o
            })
        },
        846511(e, t, n) {
            "use strict";
            n.d(t, {
                TVAppContextProvider: () => c
            });
            var o = n(413274),
                r = n(779474),
                s = n(965735),
                i = n(429142),
                a = n(897222);
            const l = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function c(e) {
                const [t] = (0, r.useState)({
                    isOnMobileAppPage: e => (0, a.isOnMobileAppPage)(l[e]),
                    isRtl: (0, s.isRtl)(),
                    locale: window.locale,
                    renderMode: e.renderMode ? ? "legacy"
                });
                return (0, o.jsx)(i.AppContext.Provider, {
                    value: t,
                    children: e.children
                })
            }
        },
        457239(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                createReactRoot: () => a
            });
            var o = n(413274),
                r = (n(779474), n(214041)),
                s = n(979682),
                i = n(846511);

            function a(e, t, n = "legacy") {
                const a = (0, o.jsx)(i.TVAppContextProvider, {
                    renderMode: n,
                    children: e
                });
                if ("modern" === n) {
                    const e = (0, s.createRoot)(t);
                    return e.render(a), {
                        render(t) {
                            e.render((0, o.jsx)(i.TVAppContextProvider, {
                                renderMode: n,
                                children: t
                            }))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                return r.render(a, t), {
                    render(e) {
                        r.render((0, o.jsx)(i.TVAppContextProvider, {
                            renderMode: n,
                            children: e
                        }), t)
                    },
                    unmount() {
                        r.unmountComponentAtNode(t)
                    }
                }
            }
        },
        559038(e, t, n) {
            "use strict";
            n.d(t, {
                CHANGE_INTERVAL_DIALOG_ID: () => o
            });
            const o = "chart.changeInterval"
        },
        15151(e, t, n) {
            "use strict";
            n.d(t, {
                SYMBOL_SEARCH_DIALOG_ID: () => o
            });
            const o = "symbolSearch"
        },
        569272(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                showChangeIntervalDialog: () => z
            });
            var o = n(413274),
                r = n(779474),
                s = n(742986),
                i = n(914487),
                a = n.n(i),
                l = n(93738),
                c = n(945857),
                u = n(852367),
                d = n(598230),
                f = n(580293),
                h = n(867481),
                p = n(371948),
                m = n.n(p);
            const g = l.t(null, void 0, n(487763)),
                v = l.t(null, void 0, n(21205));

            function x(e) {
                const {
                    className: t,
                    isSecondsEnabled: n
                } = e;
                return (0, o.jsx)(h.Icon, {
                    icon: m(),
                    className: a()("apply-common-tooltip", t),
                    title: n ? v : g
                })
            }
            var C = n(395953),
                S = n(613923);
            var _ = n(54842);
            const y = "dialog-yWGN5P58",
                N = "dialogInner-yWGN5P58",
                R = "titleWrapper-yWGN5P58",
                w = "title-yWGN5P58",
                b = "infoHint-yWGN5P58",
                I = "form-yWGN5P58",
                L = "inputWrapper-yWGN5P58",
                E = "input-yWGN5P58",
                A = "hint-yWGN5P58",
                G = "error-yWGN5P58";

            function T(e) {
                const {
                    initVal: t,
                    selectOnInit: i,
                    onClose: h
                } = e, p = (0, r.useRef)(null), [m, g] = (0, r.useState)(t.toUpperCase()), v = (0, r.useMemo)(() => S.Interval.parse(m), [m]), T = function(e, t) {
                    return (0, r.useMemo)(() => {
                        if (!t.isValid() || !(0, C.intervalIsSupported)(e, s.linking)) return !1;
                        const n = S.Interval.normalize(e);
                        return null !== n && (0, C.isResolutionMultiplierValid)(n)
                    }, [e, t])
                }(m, v), D = (0, r.useMemo)(() => {
                    if (!T) return null;
                    return (0, _.getTranslatedResolutionModel)(v.value()).hint
                }, [T, v]);
                return (0, r.useLayoutEffect)(() => {
                    i ? p.current ? .select() : p.current ? .focus()
                }, [i]), (0, o.jsx)(f.PopupDialog, {
                    className: y,
                    "data-dialog-name": "change-interval-dialog",
                    isOpened: !0,
                    onClickOutside: h,
                    onFocus: function() {
                        p.current ? .focus()
                    },
                    onKeyDown: function(e) {
                        27 === e.keyCode && h ? .()
                    },
                    children: (0, o.jsxs)("div", {
                        className: N,
                        children: [(0, o.jsxs)("div", {
                            className: R,
                            children: [(0, o.jsx)("div", {
                                className: w,
                                children: l.t(null, void 0, n(597770))
                            }), (0, o.jsx)(x, {
                                className: b,
                                isSecondsEnabled: (0, C.isSecondsEnabled)()
                            })]
                        }), (0, o.jsx)("form", {
                            className: I,
                            onSubmit: function(e) {
                                e.preventDefault();
                                const t = s.linking.interval.value(),
                                    n = S.Interval.normalize(m);
                                n && t !== n && T && s.linking.setIntervalAndLogInitiator(n, "Change interval dialog");
                                h ? .()
                            },
                            children: (0, o.jsx)(c.InputControl, {
                                className: a()(L, u.InputClasses.FontSizeLarge),
                                inputClassName: E,
                                type: "text",
                                size: d.ControlSize.Large,
                                reference: p,
                                value: m,
                                maxLength: 8,
                                intent: T ? void 0 : d.ControlIntent.Danger,
                                onChange: function(e) {
                                    const {
                                        value: t
                                    } = e.target;
                                    g(t.toUpperCase())
                                }
                            })
                        }), T ? (0, o.jsx)("div", {
                            className: A,
                            "data-qa-id": "change-interval-hint",
                            children: D
                        }) : (0, o.jsx)("div", {
                            className: a()(A, G),
                            "data-qa-id": "change-interval-error",
                            children: l.t(null, void 0, n(143412))
                        })]
                    })
                })
            }
            var D = n(559038),
                M = n(15151),
                B = n(914505),
                O = n(457239);

            function z(e) {
                if (B.dialogLocks.isLocked(D.CHANGE_INTERVAL_DIALOG_ID) || B.dialogLocks.isLocked(M.SYMBOL_SEARCH_DIALOG_ID)) return;
                const t = document.createElement("div"),
                    {
                        initVal: n,
                        selectOnInit: r,
                        onClose: s
                    } = e,
                    i = (0, o.jsx)(T, {
                        initVal: n,
                        selectOnInit: r,
                        onClose: function() {
                            a.unmount(), l ? .release(), s ? .()
                        }
                    }),
                    a = (0, O.createReactRoot)(i, t),
                    l = B.dialogLocks.acquire(D.CHANGE_INTERVAL_DIALOG_ID)
            }
        },
        921261(e, t, n) {
            "use strict";
            n.d(t, {
                useIsomorphicLayoutEffect: () => r
            });
            var o = n(779474);

            function r(e, t) {
                ("undefined" == typeof window ? o.useEffect : o.useLayoutEffect)(e, t)
            }
        },
        429142(e, t, n) {
            "use strict";
            n.d(t, {
                AppContext: () => o
            });
            const o = (0, n(779474).createContext)({
                isOnMobileAppPage: () => !1,
                isRtl: !1,
                locale: "en",
                renderMode: "legacy"
            })
        },
        357228(e, t, n) {
            "use strict";
            n.d(t, {
                ControlGroupContext: () => o
            });
            const o = n(779474).createContext({
                isGrouped: !1,
                cellState: {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                }
            })
        },
        22750(e, t, n) {
            "use strict";
            n.d(t, {
                getGroupCellRemoveRoundBorders: () => r
            });
            var o = n(598230);

            function r(e) {
                let t = 0;
                return e.isTop && e.isLeft || (t += o.ControlRemoveRoundBorder.TopLeft), e.isTop && e.isRight || (t += o.ControlRemoveRoundBorder.TopRight), e.isBottom && e.isLeft || (t += o.ControlRemoveRoundBorder.BottomLeft), e.isBottom && e.isRight || (t += o.ControlRemoveRoundBorder.BottomRight), t
            }
        },
        852367(e, t, n) {
            "use strict";
            n.d(t, {
                ControlSkeleton: () => S,
                InputClasses: () => v
            });
            var o = n(413274),
                r = n(779474),
                s = n(914487),
                i = n.n(s),
                a = n(826408),
                l = n(652832),
                c = n(715639),
                u = n(598230),
                d = n(357228),
                f = n(22750);
            const h = {
                container: "container-N84XScGn",
                "container-xxsmall": "container-xxsmall-N84XScGn",
                "container-xsmall": "container-xsmall-N84XScGn",
                "container-small": "container-small-N84XScGn",
                "container-medium": "container-medium-N84XScGn",
                "container-large": "container-large-N84XScGn",
                "intent-default": "intent-default-N84XScGn",
                focused: "focused-N84XScGn",
                readonly: "readonly-N84XScGn",
                disabled: "disabled-N84XScGn",
                "with-highlight": "with-highlight-N84XScGn",
                grouped: "grouped-N84XScGn",
                "adjust-position": "adjust-position-N84XScGn",
                "first-row": "first-row-N84XScGn",
                "first-col": "first-col-N84XScGn",
                stretch: "stretch-N84XScGn",
                "font-size-medium": "font-size-medium-N84XScGn",
                "font-size-large": "font-size-large-N84XScGn",
                "no-corner-top-left": "no-corner-top-left-N84XScGn",
                "no-corner-top-right": "no-corner-top-right-N84XScGn",
                "no-corner-bottom-right": "no-corner-bottom-right-N84XScGn",
                "no-corner-bottom-left": "no-corner-bottom-left-N84XScGn",
                "size-xxsmall": "size-xxsmall-N84XScGn",
                "size-xsmall": "size-xsmall-N84XScGn",
                "size-small": "size-small-N84XScGn",
                "size-medium": "size-medium-N84XScGn",
                "size-large": "size-large-N84XScGn",
                "intent-success": "intent-success-N84XScGn",
                "intent-warning": "intent-warning-N84XScGn",
                "intent-danger": "intent-danger-N84XScGn",
                "intent-primary": "intent-primary-N84XScGn",
                "border-none": "border-none-N84XScGn",
                "border-thin": "border-thin-N84XScGn",
                "border-thick": "border-thick-N84XScGn",
                highlight: "highlight-N84XScGn",
                shown: "shown-N84XScGn"
            };

            function p(e) {
                let t = "";
                return 0 !== e && (e & u.ControlRemoveRoundBorder.TopLeft && (t = i()(t, h["no-corner-top-left"])), e & u.ControlRemoveRoundBorder.TopRight && (t = i()(t, h["no-corner-top-right"])), e & u.ControlRemoveRoundBorder.BottomRight && (t = i()(t, h["no-corner-bottom-right"])), e & u.ControlRemoveRoundBorder.BottomLeft && (t = i()(t, h["no-corner-bottom-left"]))), t
            }

            function m(e, t, n, o) {
                const {
                    removeRoundBorder: r,
                    className: s,
                    intent: a = u.ControlIntent.Default,
                    borderStyle: l = u.ControlBorderStyle.Thin,
                    size: c,
                    highlight: d,
                    disabled: m,
                    readonly: g,
                    stretch: v,
                    noReadonlyStyles: x,
                    isFocused: C
                } = e, S = p(r ? ? (0, f.getGroupCellRemoveRoundBorders)(n));
                return i()(h.container, h[`container-${c}`], h[`intent-${a}`], h[`border-${l}`], c && h[`size-${c}`], S, d && h["with-highlight"], m && h.disabled, g && !x && h.readonly, C && h.focused, v && h.stretch, t && h.grouped, !o && h["adjust-position"], n.isTop && h["first-row"], n.isLeft && h["first-col"], s)
            }

            function g(e, t, n) {
                const {
                    highlight: o,
                    highlightRemoveRoundBorder: r
                } = e;
                if (!o) return h.highlight;
                const s = p(r ? ? (0, f.getGroupCellRemoveRoundBorders)(t));
                return i()(h.highlight, h.shown, h[`size-${n}`], s)
            }
            const v = {
                    FontSizeMedium: (0, a.ensureDefined)(h["font-size-medium"]),
                    FontSizeLarge: (0, a.ensureDefined)(h["font-size-large"])
                },
                x = {
                    passive: !1
                };

            function C(e, t) {
                const {
                    style: n,
                    id: s,
                    role: i,
                    onFocus: a,
                    onBlur: u,
                    onMouseOver: f,
                    onMouseOut: h,
                    onMouseEnter: p,
                    onMouseLeave: v,
                    onMouseDown: C,
                    onMouseUp: S,
                    onKeyDown: _,
                    onClick: y,
                    tabIndex: N,
                    startSlot: R,
                    middleSlot: w,
                    endSlot: b,
                    onWheel: I,
                    onWheelNoPassive: L = null,
                    size: E,
                    tag: A = "span",
                    type: G
                } = e, {
                    isGrouped: T,
                    cellState: D,
                    disablePositionAdjustment: M = !1
                } = (0, r.useContext)(d.ControlGroupContext), B = function(e, t = null, n) {
                    const o = (0, r.useRef)(null),
                        s = (0, r.useRef)(null),
                        i = (0, r.useCallback)(() => {
                            if (null === o.current || null === s.current) return;
                            const [e, t, n] = s.current;
                            null !== t && o.current.addEventListener(e, t, n)
                        }, []),
                        a = (0, r.useCallback)(() => {
                            if (null === o.current || null === s.current) return;
                            const [e, t, n] = s.current;
                            null !== t && o.current.removeEventListener(e, t, n)
                        }, []),
                        l = (0, r.useCallback)(e => {
                            a(), o.current = e, i()
                        }, []);
                    return (0, r.useEffect)(() => (s.current = [e, t, n], i(), a), [e, t, n]), l
                }("wheel", L, x), O = A;
                return (0, o.jsxs)(O, {
                    type: G,
                    style: n,
                    id: s,
                    role: i,
                    className: m(e, T, D, M),
                    tabIndex: N,
                    ref: (0, l.useMergedRefs)([t, B]),
                    onFocus: a,
                    onBlur: u,
                    onMouseOver: f,
                    onMouseOut: h,
                    onMouseEnter: p,
                    onMouseLeave: v,
                    onMouseDown: C,
                    onMouseUp: S,
                    onKeyDown: _,
                    onClick: y,
                    onWheel: I,
                    ...(0, c.filterDataProps)(e),
                    ...(0, c.filterAriaProps)(e),
                    children: [R, w, b, (0, o.jsx)("span", {
                        className: g(e, D, E)
                    })]
                })
            }
            C.displayName = "ControlSkeleton";
            const S = r.forwardRef(C)
        },
        859478(e, t, n) {
            "use strict";
            n.d(t, {
                AfterSlot: () => d,
                BeforeSlot: () => a,
                EndSlot: () => u,
                MiddleSlot: () => c,
                StartSlot: () => l
            });
            var o = n(413274),
                r = (n(779474), n(914487)),
                s = n.n(r),
                i = n(884554);

            function a(e) {
                const {
                    className: t,
                    children: n
                } = e;
                return (0, o.jsx)("span", {
                    className: s()(i.default["before-slot"], t),
                    children: n
                })
            }

            function l(e) {
                const {
                    className: t,
                    interactive: n = !0,
                    icon: r = !1,
                    children: a
                } = e;
                return (0, o.jsx)("span", {
                    className: s()(i.default["inner-slot"], n && i.default.interactive, r && i.default.icon, t),
                    children: a
                })
            }

            function c(e) {
                const {
                    className: t,
                    children: n
                } = e;
                return (0, o.jsx)("span", {
                    className: s()(i.default["inner-slot"], i.default["inner-middle-slot"], t),
                    children: n
                })
            }

            function u(e) {
                const {
                    className: t,
                    interactive: n = !0,
                    icon: r = !1,
                    children: a,
                    dataQaId: l
                } = e;
                return (0, o.jsx)("span", {
                    className: s()(i.default["inner-slot"], n && i.default.interactive, r && i.default.icon, t),
                    "data-qa-id": l,
                    children: a
                })
            }

            function d(e) {
                const {
                    className: t,
                    children: n,
                    dataQaId: r
                } = e;
                return (0, o.jsx)("span", {
                    className: s()(i.default["after-slot"], t),
                    "data-qa-id": r,
                    children: n
                })
            }
        },
        598230(e, t, n) {
            "use strict";
            n.d(t, {
                ControlBorderStyle: () => r,
                ControlIntent: () => s,
                ControlRemoveRoundBorder: () => i,
                ControlSize: () => o
            });
            var o = function(e) {
                    return e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e
                }({}),
                r = function(e) {
                    return e.None = "none", e.Thick = "thick", e.Thin = "thin", e
                }({}),
                s = function(e) {
                    return e.Default = "default", e.Primary = "primary", e.Success = "success", e.Warning = "warning", e.Danger = "danger", e
                }({}),
                i = function(e) {
                    return e[e.TopLeft = 1] = "TopLeft", e[e.TopRight = 2] = "TopRight", e[e.BottomRight = 4] = "BottomRight", e[e.BottomLeft = 8] = "BottomLeft", e[e.Left = 9] = "Left", e[e.Right = 6] = "Right", e[e.Top = 3] = "Top", e[e.Bottom = 12] = "Bottom", e[e.All = 15] = "All", e
                }({})
        },
        945857(e, t, n) {
            "use strict";
            n.d(t, {
                Input: () => S,
                InputControl: () => _
            });
            var o = n(413274),
                r = n(779474),
                s = n(914487),
                i = n.n(s),
                a = n(813588),
                l = n(715639),
                c = n(696896),
                u = n(454460),
                d = n(652832),
                f = n(765228),
                h = n(55417),
                p = n(553292),
                m = n(852367),
                g = n(859478),
                v = n(598230);
            const x = {
                input: "input-H0xdCnFS",
                "size-xxsmall": "size-xxsmall-H0xdCnFS",
                "size-xsmall": "size-xsmall-H0xdCnFS",
                "size-small": "size-small-H0xdCnFS",
                "size-medium": "size-medium-H0xdCnFS",
                "size-large": "size-large-H0xdCnFS",
                "with-start-slot": "with-start-slot-H0xdCnFS",
                "with-end-slot": "with-end-slot-H0xdCnFS"
            };

            function C(e) {
                return !(0, l.isAriaAttribute)(e) && !(0, l.isDataAttribute)(e)
            }

            function S(e) {
                const {
                    id: t,
                    title: n,
                    role: r,
                    tabIndex: s,
                    placeholder: c,
                    name: u,
                    type: d,
                    value: f,
                    defaultValue: h,
                    draggable: p,
                    autoComplete: S,
                    autoFocus: _,
                    autoCapitalize: y,
                    autoCorrect: N,
                    maxLength: R,
                    min: w,
                    max: b,
                    step: I,
                    pattern: L,
                    inputMode: E,
                    onSelect: A,
                    onFocus: G,
                    onBlur: T,
                    onKeyDown: D,
                    onKeyUp: M,
                    onKeyPress: B,
                    onChange: O,
                    onDragStart: z,
                    size: k = v.ControlSize.Small,
                    className: j,
                    inputClassName: P,
                    disabled: F,
                    readonly: X,
                    containerTabIndex: W,
                    startSlot: H,
                    endSlot: U,
                    reference: V,
                    containerReference: K,
                    onContainerFocus: q,
                    dataQaId: Q,
                    ...$
                } = e, Y = (0, l.filterProps)($, C), Z = { ...(0, l.filterAriaProps)($),
                    ...(0, l.filterDataProps)($),
                    id: t,
                    title: n,
                    role: r,
                    tabIndex: s,
                    placeholder: c,
                    name: u,
                    type: d,
                    value: f,
                    defaultValue: h,
                    draggable: p,
                    autoComplete: S,
                    autoFocus: _,
                    autoCapitalize: y,
                    autoCorrect: N,
                    maxLength: R,
                    min: w,
                    max: b,
                    step: I,
                    pattern: L,
                    inputMode: E,
                    onSelect: A,
                    onFocus: G,
                    onBlur: T,
                    onKeyDown: D,
                    onKeyUp: M,
                    onKeyPress: B,
                    onChange: O,
                    onDragStart: z
                };
                return (0, o.jsx)(m.ControlSkeleton, { ...Y,
                    disabled: F,
                    readonly: X,
                    tabIndex: W,
                    className: j,
                    size: k,
                    ref: K,
                    onFocus: q,
                    startSlot: H,
                    middleSlot: (0, o.jsx)(g.MiddleSlot, {
                        children: (0, o.jsx)("input", { ...Z,
                            className: i()(x.input, x[`size-${k}`], P, H && x["with-start-slot"], U && x["with-end-slot"]),
                            disabled: F,
                            readOnly: X,
                            ref: V,
                            "data-qa-id": (0, a.dataQaIds)("ui-lib-Input-input", Q ? `${Q}-input` : void 0)
                        })
                    }),
                    endSlot: U,
                    "data-qa-id": (0, a.dataQaIds)("ui-lib-Input", Q)
                })
            }

            function _(e) {
                e = (0, f.useControl)(e);
                const {
                    disabled: t,
                    autoSelectOnFocus: n,
                    tabIndex: s = 0,
                    onFocus: i,
                    onBlur: a,
                    reference: l,
                    containerReference: m = null,
                    dataQaId: g
                } = e, v = (0, r.useRef)(null), x = (0, r.useRef)(null), [C, _] = (0, h.useFocus)(), y = t ? void 0 : C ? -1 : s, N = t ? void 0 : C ? s : -1, {
                    isMouseDown: R,
                    handleMouseDown: w,
                    handleMouseUp: b
                } = (0, p.useIsMouseDown)(), I = (0, c.createSafeMulticastEventHandler)(_.onFocus, function(e) {
                    n && !R.current && (0, u.selectAllContent)(e.currentTarget)
                }, i), L = (0, c.createSafeMulticastEventHandler)(_.onBlur, a), E = (0, r.useCallback)(e => {
                    v.current = e, l && ("function" == typeof l && l(e), "object" == typeof l && (l.current = e))
                }, [v, l]);
                return (0, o.jsx)(S, { ...e,
                    isFocused: C,
                    containerTabIndex: y,
                    tabIndex: N,
                    onContainerFocus: function(e) {
                        x.current === e.target && null !== v.current && v.current.focus()
                    },
                    onFocus: I,
                    onBlur: L,
                    reference: E,
                    containerReference: (0, d.useMergedRefs)([x, m]),
                    onMouseDown: w,
                    onMouseUp: b,
                    dataQaId: g
                })
            }
        },
        765228(e, t, n) {
            "use strict";
            n.d(t, {
                useControl: () => i
            });
            var o = n(598230),
                r = n(696896),
                s = n(55417);

            function i(e) {
                const {
                    onFocus: t,
                    onBlur: n,
                    intent: i,
                    highlight: a,
                    disabled: l
                } = e, [c, u] = (0, s.useFocus)(void 0, l), d = (0, r.createSafeMulticastEventHandler)(l ? void 0 : u.onFocus, t), f = (0,
                    r.createSafeMulticastEventHandler)(l ? void 0 : u.onBlur, n);
                return { ...e,
                    intent: i || (c ? o.ControlIntent.Primary : o.ControlIntent.Default),
                    highlight: a ? ? c,
                    onFocus: d,
                    onBlur: f
                }
            }
        },
        55417(e, t, n) {
            "use strict";
            n.d(t, {
                useFocus: () => r
            });
            var o = n(779474);

            function r(e, t) {
                const [n, r] = (0, o.useState)(!1);
                (0, o.useEffect)(() => {
                    t && n && r(!1)
                }, [t, n]);
                const s = {
                    onFocus: (0, o.useCallback)(function(t) {
                        void 0 !== e && e.current !== t.target || r(!0)
                    }, [e]),
                    onBlur: (0, o.useCallback)(function(t) {
                        void 0 !== e && e.current !== t.target || r(!1)
                    }, [e])
                };
                return [n, s]
            }
        },
        553292(e, t, n) {
            "use strict";
            n.d(t, {
                useIsMouseDown: () => r
            });
            var o = n(779474);

            function r() {
                const e = (0, o.useRef)(!1),
                    t = (0, o.useCallback)(() => {
                        e.current = !0
                    }, [e]),
                    n = (0, o.useCallback)(() => {
                        e.current = !1
                    }, [e]);
                return {
                    isMouseDown: e,
                    handleMouseDown: t,
                    handleMouseUp: n
                }
            }
        },
        652832(e, t, n) {
            "use strict";
            n.d(t, {
                useMergedRefs: () => s
            });
            var o = n(779474),
                r = n(580149);

            function s(e) {
                return (0, o.useCallback)((0, r.mergeRefs)(e), e)
            }
        },
        614312(e, t, n) {
            "use strict";

            function o(e, t, n, o, r) {
                function s(r) {
                    if (e > r.timeStamp) return;
                    const s = r.target;
                    void 0 !== n && null !== t && null !== s && s.ownerDocument === o && (t.contains(s) || n(r))
                }
                return r.click && o.addEventListener("click", s, !1), r.mouseDown && o.addEventListener("mousedown", s, !1), r.touchEnd && o.addEventListener("touchend", s, !1), r.touchStart && o.addEventListener("touchstart", s, !1), () => {
                    o.removeEventListener("click", s, !1), o.removeEventListener("mousedown", s, !1), o.removeEventListener("touchend", s, !1), o.removeEventListener("touchstart", s, !1)
                }
            }
            n.d(t, {
                addOutsideEventListener: () => o
            })
        },
        750644(e, t, n) {
            "use strict";
            n.d(t, {
                useOutsideEvent: () => i
            });
            var o = n(779474),
                r = n(921261),
                s = n(614312);

            function i(e) {
                const {
                    click: t,
                    mouseDown: n,
                    touchEnd: i,
                    touchStart: a,
                    handler: l,
                    reference: c
                } = e, u = (0, o.useRef)(null), d = (0, o.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, r.useIsomorphicLayoutEffect)(() => {
                    const e = {
                            click: t,
                            mouseDown: n,
                            touchEnd: i,
                            touchStart: a
                        },
                        o = c ? c.current : u.current;
                    return (0, s.addOutsideEventListener)(d.current, o, l, document, e)
                }, [t, n, i, a, l]), c || u
            }
        },
        867481(e, t, n) {
            "use strict";
            n.d(t, {
                Icon: () => r
            });
            var o = n(413274);
            const r = n(779474).forwardRef((e, t) => {
                const {
                    icon: n = "",
                    title: r,
                    ariaLabel: s,
                    ariaLabelledby: i,
                    ariaHidden: a,
                    ...l
                } = e, c = !!(r || s || i);
                return (0, o.jsx)("span", {
                    role: "img",
                    ...l,
                    ref: t,
                    "aria-label": s,
                    "aria-labelledby": i,
                    "aria-hidden": a || !c,
                    title: r,
                    dangerouslySetInnerHTML: {
                        __html: n
                    }
                })
            })
        },
        608289(e, t, n) {
            "use strict";
            n.d(t, {
                makeOverlapable: () => i
            });
            var o = n(413274),
                r = n(779474),
                s = n(5151);

            function i(e, t) {
                return class extends r.PureComponent {
                    render() {
                        const {
                            isOpened: n,
                            root: r
                        } = this.props;
                        if (!n) return null;
                        const i = (0, o.jsx)(e, { ...this.props,
                            ref: this.props.componentRef,
                            zIndex: 150
                        });
                        return "parent" === r ? i : (0, o.jsx)(s.Portal, {
                            shouldTrapFocus: t,
                            children: i
                        })
                    }
                }
            }
        },
        5151(e, t, n) {
            "use strict";
            n.d(t, {
                Portal: () => u,
                PortalContext: () => d
            });
            var o = n(413274),
                r = n(779474),
                s = n(214041),
                i = n(528761),
                a = n(375605),
                l = n(435920),
                c = n(128163);
            class u extends r.PureComponent {
                componentWillUnmount() {
                    this._manager().removeWindow(this._uuid)
                }
                render() {
                    const e = this._manager().ensureWindow(this._uuid, this.props.layerOptions);
                    e.style.top = this.props.top || "",
                        e.style.bottom = this.props.bottom || "", e.style.left = this.props.left || "", e.style.right = this.props.right || "", e.style.pointerEvents = this.props.pointerEvents || "";
                    const t = this.props.className;
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)), this.props.shouldTrapFocus && !e.hasAttribute(l.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(l.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), s.createPortal((0, o.jsx)(d.Provider, {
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
                    super(...e), this._uuid = (0, i.nanoid)()
                }
            }
            u.contextType = c.SlotContext;
            const d = r.createContext(null)
        },
        128163(e, t, n) {
            "use strict";
            n.d(t, {
                Slot: () => s,
                SlotContext: () => i
            });
            var o = n(413274),
                r = n(779474);
            class s extends r.Component {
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
            const i = r.createContext(null)
        },
        715639(e, t, n) {
            "use strict";

            function o(e) {
                return s(e, i)
            }

            function r(e) {
                return s(e, a)
            }

            function s(e, t) {
                const n = Object.entries(e).filter(t),
                    o = {};
                for (const [e, t] of n) o[e] = t;
                return o
            }

            function i(e) {
                const [t, n] = e;
                return 0 === t.indexOf("data-") && "string" == typeof n
            }

            function a(e) {
                return 0 === e[0].indexOf("aria-")
            }

            function l(e, t) {
                const n = o(e);
                return t && (n["data-qa-id"] = t), n
            }
            n.d(t, {
                filterAriaProps: () => r,
                filterCheckedDataProps: () => l,
                filterDataProps: () => o,
                filterProps: () => s,
                isAriaAttribute: () => a,
                isDataAttribute: () => i
            })
        },
        813588(e, t, n) {
            "use strict";
            n.d(t, {
                UI_LIB_DATA_QA_ID_PREFIX: () => i,
                concatIfNotNull: () => s,
                dataQaIds: () => r
            });
            var o = n(887638);

            function r(e, t) {
                return [e, t].filter(o.isExistent).join(" ")
            }

            function s(e, t) {
                if ((0, o.isExistent)(t)) return [e, t].join(" ")
            }
            const i = "ui-lib-"
        },
        468382(e, t, n) {
            "use strict";
            n.d(t, {
                GlassSurfaceContext: () => o
            });
            const o = (0, n(779474).createContext)(!1)
        },
        454460(e, t, n) {
            "use strict";

            function o(e) {
                null !== e && e.setSelectionRange(0, e.value.length)
            }
            n.d(t, {
                selectAllContent: () => o
            })
        },
        580149(e, t, n) {
            "use strict";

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
            "use strict";
            n.d(t, {
                OverlapManager: () => i,
                getRootOverlapManager: () => l
            });
            var o = n(435920),
                r = n(826408);
            class s {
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
            class i {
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
                    if (o.style.position = t.position,
                        o.style.zIndex = this._index.toString(), o.dataset.id = e, void 0 !== t.index) {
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
                        }), t.style.zIndex = (++this._index).toString()
                    }
                }
                removeWindow(e) {
                    this.unregisterWindow(e)
                }
                constructor(e = document) {
                    this._storage = new s, this._windows = new Map, this._index = 0, this._document = e, this._container = e.createDocumentFragment()
                }
            }
            const a = new WeakMap;

            function l(e = document) {
                const t = e.getElementById("overlap-manager-root");
                if (null !== t) return (0, r.ensureDefined)(a.get(t)); {
                    const t = new i(e),
                        n = function(e) {
                            const t = e.createElement("div");
                            return t.style.position = "absolute", t.style.zIndex = 150..toString(), t.style.top = "0px", t.style.left = "0px", t.id = "overlap-manager-root", t.dataset.qaId = "overlap-manager-root", t
                        }(e);
                    return a.set(n, t), t.setContainer(n), e.body.appendChild(n), t
                }
            }
        },
        696896(e, t, n) {
            "use strict";

            function o(...e) {
                return t => {
                    for (const n of e) void 0 !== n && n(t)
                }
            }
            n.d(t, {
                createSafeMulticastEventHandler: () => o
            })
        },
        887638(e, t, n) {
            "use strict";

            function o(e) {
                return null != e
            }
            n.d(t, {
                isExistent: () => o
            })
        },
        979682(e, t, n) {
            "use strict";
            var o = n(214041);
            t.createRoot = o.createRoot, o.hydrateRoot
        },
        214041(e, t, n) {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = n(591951)
        },
        371948(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M8 8.5h1.5V14"/><circle fill="currentColor" cx="9" cy="5" r="1"/><path stroke="currentColor" d="M16.5 9a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z"/></svg>'
        },
        528761(e, t, n) {
            "use strict";
            n.d(t, {
                nanoid: () => o
            });
            let o = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce((e, t) => e += (t &= 63) < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_", "")
        }
    }
]);