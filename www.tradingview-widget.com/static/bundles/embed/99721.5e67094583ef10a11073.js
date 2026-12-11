(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [99721], {
        143071(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = {
                scrollWrap: "scrollWrap-XotDuGP8",
                scrollWrap_visible: "scrollWrap_visible-XotDuGP8"
            }
        },
        475935(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = {
                container: "container-lsWhLUbQ",
                overlayScrollWrap: "overlayScrollWrap-lsWhLUbQ",
                wrapper: "wrapper-lsWhLUbQ"
            }
        },
        403827(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = {
                wrap: "wrap-U20ukBUl",
                "wrap--horizontal": "wrap--horizontal-U20ukBUl",
                bar: "bar-U20ukBUl",
                barInner: "barInner-U20ukBUl",
                "barInner--horizontal": "barInner--horizontal-U20ukBUl",
                "bar--horizontal": "bar--horizontal-U20ukBUl"
            }
        },
        881721(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = {
                brand: "brand-_C3FMGUx",
                hovered: "hovered-_C3FMGUx",
                background: "background-_C3FMGUx",
                "states-without-bg": "states-without-bg-_C3FMGUx",
                disableActiveStateStyles: "disableActiveStateStyles-_C3FMGUx",
                dimmed: "dimmed-_C3FMGUx",
                selected: "selected-_C3FMGUx",
                activated: "activated-_C3FMGUx",
                gray: "gray-_C3FMGUx",
                "light-gray": "light-gray-_C3FMGUx",
                xsmall: "xsmall-_C3FMGUx",
                small: "small-_C3FMGUx",
                medium: "medium-_C3FMGUx",
                large: "large-_C3FMGUx",
                textButton: "textButton-_C3FMGUx",
                link: "link-_C3FMGUx",
                content: "content-_C3FMGUx",
                withStartIcon: "withStartIcon-_C3FMGUx",
                "start-icon": "start-icon-_C3FMGUx",
                withEndIcon: "withEndIcon-_C3FMGUx",
                "end-icon": "end-icon-_C3FMGUx",
                iconOnly: "iconOnly-_C3FMGUx",
                caret: "caret-_C3FMGUx",
                semibold18px: "semibold18px-_C3FMGUx",
                semibold16px: "semibold16px-_C3FMGUx",
                semibold14px: "semibold14px-_C3FMGUx",
                regular12px: "regular12px-_C3FMGUx",
                regular14px: "regular14px-_C3FMGUx",
                regular16px: "regular16px-_C3FMGUx"
            }
        },
        799895(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = {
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
        884554(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = {
                "inner-slot": "inner-slot-NbGptD5j",
                interactive: "interactive-NbGptD5j",
                icon: "icon-NbGptD5j",
                "inner-middle-slot": "inner-middle-slot-NbGptD5j",
                "before-slot": "before-slot-NbGptD5j",
                "after-slot": "after-slot-NbGptD5j"
            }
        },
        767696(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            const r = {
                inputBox: "inputBox-ZUgKz8EH",
                disabled: "disabled-ZUgKz8EH",
                start: "start-ZUgKz8EH",
                end: "end-ZUgKz8EH",
                xsmall: "xsmall-ZUgKz8EH",
                small: "small-ZUgKz8EH",
                medium: "medium-ZUgKz8EH",
                large: "large-ZUgKz8EH",
                input: "input-ZUgKz8EH",
                caretFocus: "caretFocus-ZUgKz8EH",
                stretch: "stretch-ZUgKz8EH",
                inputContainer: "inputContainer-ZUgKz8EH",
                naturalSize: "naturalSize-ZUgKz8EH",
                startSlot: "startSlot-ZUgKz8EH",
                endSlot: "endSlot-ZUgKz8EH",
                hideNativeControls: "hideNativeControls-ZUgKz8EH",
                layout: "layout-ZUgKz8EH"
            }
        },
        577411(e, t, n) {
            "use strict";
            n.d(t, {
                getScreenerHost: () => o
            });
            var r = n(227868);

            function o() {
                return (0,
                    r.getEnvValue)("SCREENER_HOST") || "https://scanner.tradingview.com"
            }
        },
        482514(e, t, n) {
            "use strict";
            n.d(t, {
                useWatchedValueReadonly: () => s
            });
            var r = n(779474),
                o = n(921261);
            const s = (e, t = !1, n = []) => {
                const s = "watchedValue" in e ? e.watchedValue : void 0,
                    l = "defaultValue" in e ? e.defaultValue : e.watchedValue.value(),
                    [i, a] = (0, r.useState)(s ? s.value() : l);
                return (t ? o.useIsomorphicLayoutEffect : r.useEffect)(() => {
                    if (s) {
                        a(s.value());
                        const e = e => a(e);
                        return s.subscribe(e), () => s.unsubscribe(e)
                    }
                    return () => {}
                }, [s, ...n]), i
            }
        },
        309805(e, t, n) {
            "use strict";
            n.d(t, {
                OverlayScrollContainer: () => d
            });
            var r = n(413274),
                o = n(779474),
                s = n(914487),
                l = n.n(s),
                i = n(965735),
                a = n(694601),
                c = n(802603),
                u = n(143071);

            function d(e) {
                const {
                    reference: t,
                    className: n,
                    containerHeight: s = 0,
                    containerWidth: d = 0,
                    contentHeight: f = 0,
                    contentWidth: h = 0,
                    scrollPosTop: m = 0,
                    scrollPosLeft: p = 0,
                    onVerticalChange: v,
                    onHorizontalChange: g,
                    visible: x
                } = e, [C, b] = (0, c.useHoverDeprecated)(), [w, N] = (0, o.useState)(!1), y = s < f, S = d < h, z = y && S ? 8 : 0;
                return (0, r.jsxs)("div", { ...b,
                    ref: t,
                    className: l()(n, u.default.scrollWrap, (x || C || w) && u.default.scrollWrap_visible),
                    children: [y && (0, r.jsx)(a.OverlayScroll, {
                        size: s - z,
                        scrollSize: f - z,
                        clientSize: s - z,
                        scrollProgress: m,
                        onScrollProgressChange: function(e) {
                            v && v(e)
                        },
                        onDragStart: E,
                        onDragEnd: M,
                        scrollMode: a.ScrollMode.Vertical
                    }), S && (0, r.jsx)(a.OverlayScroll, {
                        size: d - z,
                        scrollSize: h - z,
                        clientSize: d - z,
                        scrollProgress: p,
                        onScrollProgressChange: function(e) {
                            g && g(e)
                        },
                        onDragStart: E,
                        onDragEnd: M,
                        scrollMode: (0, i.isRtl)() ? a.ScrollMode.HorizontalRtl : a.ScrollMode.Horizontal
                    })]
                });

                function E() {
                    N(!0)
                }

                function M() {
                    N(!1)
                }
            }
        },
        565965(e, t, n) {
            "use strict";
            n.d(t, {
                OverlayScrollWrapper: () => d
            });
            var r = n(413274),
                o = n(779474),
                s = n(914487),
                l = n.n(s),
                i = n(309805),
                a = n(556979),
                c = n(312617),
                u = n(475935);

            function d(e) {
                const {
                    children: t,
                    className: n,
                    wrapperClassName: s,
                    reference: d,
                    hasCustomTouchScrollAnimation: f,
                    scrollContainerRef: h,
                    isForceVisible: m,
                    tabIndex: p,
                    ...v
                } = e, [g, x, C, b] = (0, a.useOverlayScroll)(h, f);
                return (0, c.useCustomTouchScrollAnimation)({
                    scrollContainerRef: f ? C : void 0
                }), (0, o.useImperativeHandle)(d, () => ({
                    updateScrollState: b
                })), (0, r.jsxs)("div", { ...v,
                    ...x,
                    className: l()(u.default.container, n),
                    children: [(0, r.jsx)(i.OverlayScrollContainer, { ...g,
                        visible: m ? ? g.visible,
                        className: u.default.overlayScrollWrap
                    }), (0, r.jsx)("div", {
                        className: l()(u.default.wrapper, s),
                        tabIndex: p,
                        ref: C,
                        onScroll: b,
                        children: t
                    })]
                })
            }
        },
        694601(e, t, n) {
            "use strict";
            n.d(t, {
                OverlayScroll: () => h,
                ScrollMode: () => u
            });
            var r = n(413274),
                o = n(779474),
                s = n(914487),
                l = n.n(s),
                i = n(826408),
                a = n(708718);
            const c = n(403827).default;
            var u = function(e) {
                return e[e.Vertical = 0] = "Vertical", e[e.Horizontal = 1] = "Horizontal", e[e.HorizontalRtl = 2] = "HorizontalRtl", e
            }({});
            const d = {
                    0: {
                        isHorizontal: !1,
                        isNegative: !1,
                        sizePropName: "height",
                        minSizePropName: "minHeight",
                        startPointPropName: "top",
                        currentMousePointPropName: "clientY",
                        progressBarTransform: "translateY"
                    },
                    1: {
                        isHorizontal: !0,
                        isNegative: !1,
                        sizePropName: "width",
                        minSizePropName: "minWidth",
                        startPointPropName: "left",
                        currentMousePointPropName: "clientX",
                        progressBarTransform: "translateX"
                    },
                    2: {
                        isHorizontal: !0,
                        isNegative: !0,
                        sizePropName: "width",
                        minSizePropName: "minWidth",
                        startPointPropName: "right",
                        currentMousePointPropName: "clientX",
                        progressBarTransform: "translateX"
                    }
                },
                f = 40;

            function h(e) {
                const {
                    size: t,
                    scrollSize: n,
                    clientSize: s,
                    scrollProgress: u,
                    onScrollProgressChange: h,
                    scrollMode: m,
                    theme: p = c,
                    onDragStart: v,
                    onDragEnd: g,
                    minBarSize: x = f
                } = e, C = (0, o.useRef)(null), b = (0, o.useRef)(null), [w, N] = (0, o.useState)(!1), y = (0, o.useRef)(0), {
                    isHorizontal: S,
                    isNegative: z,
                    sizePropName: E,
                    minSizePropName: M,
                    startPointPropName: H,
                    currentMousePointPropName: A,
                    progressBarTransform: F
                } = d[m];
                (0, o.useEffect)(() => {
                    const e = (0, i.ensureNotNull)(C.current).ownerDocument;
                    return w ? (v && v(), e && (e.addEventListener("mousemove", K), e.addEventListener("mouseup", W))) : g && g(), () => {
                        e && (e.removeEventListener("mousemove", K), e.removeEventListener("mouseup", W))
                    }
                }, [w]);
                const U = t / n || 0,
                    T = s * U || 0,
                    P = Math.max(T, x),
                    I = (t - P) / (t - T),
                    k = n - t,
                    D = z ? -k : 0,
                    L = z ? 0 : k,
                    R = B((0, a.clamp)(u, D, L)) || 0;
                return (0, r.jsx)("div", {
                    ref: C,
                    className: l()(p.wrap, S && p["wrap--horizontal"]),
                    style: {
                        [E]: t
                    },
                    onMouseDown: function(e) {
                        if (e.isDefaultPrevented()) return;
                        e.preventDefault();
                        const t = V(e.nativeEvent, (0, i.ensureNotNull)(C.current)),
                            n = Math.sign(t),
                            r = (0, i.ensureNotNull)(b.current).getBoundingClientRect();
                        y.current = n * r[E] / 2;
                        let o = Math.abs(t) - Math.abs(y.current);
                        const s = B(k);
                        o < 0 ? (o = 0, y.current = t) : o > s && (o = s, y.current = t - n * s);
                        h(O(n * o)), N(!0)
                    },
                    children: (0, r.jsx)("div", {
                        ref: b,
                        className: l()(p.bar, S && p["bar--horizontal"]),
                        style: {
                            [M]: x,
                            [E]: P,
                            transform: `${F}(${R}px)`
                        },
                        onMouseDown: function(e) {
                            e.preventDefault(), y.current = V(e.nativeEvent, (0, i.ensureNotNull)(b.current)), N(!0)
                        },
                        children: (0, r.jsx)("div", {
                            className: l()(p.barInner, S && p["barInner--horizontal"])
                        })
                    })
                });

                function K(e) {
                    const t = V(e, (0, i.ensureNotNull)(C.current)) - y.current;
                    h(O(t))
                }

                function W() {
                    N(!1)
                }

                function V(e, t) {
                    const n = t.getBoundingClientRect()[H];
                    return e[A] - n
                }

                function B(e) {
                    return e * U * I
                }

                function O(e) {
                    return e / U / I
                }
            }
        },
        312617(e, t, n) {
            "use strict";
            n.d(t, {
                useCustomTouchScrollAnimation: () => l
            });
            var r = n(779474),
                o = n(826408),
                s = n(287849);

            function l(e) {
                const {
                    scrollContainerRef: t
                } = e;
                i({
                    scrollContainerRef: t,
                    direction: 0
                }), i({
                    scrollContainerRef: t,
                    direction: 1
                })
            }

            function i(e) {
                const {
                    scrollContainerRef: t,
                    direction: n
                } = e, s = (0, r.useRef)(null), l = (0, r.useRef)(null), i = (0, r.useRef)(a()), c = (0, r.useRef)(!1), u = (0, r.useRef)({
                    x: 0,
                    y: 0
                });

                function d(e) {
                    return 0 === n ? e.touches[0].clientY : e.touches[0].clientX
                }

                function f(e) {
                    return 0 === n ? e.scrollTop : e.scrollLeft
                }

                function h(e, t) {
                    0 === n ? e.scrollTop = t : e.scrollLeft = t
                }

                function m(e) {
                    return 0 === n ? e.scrollHeight - e.clientHeight : e.scrollWidth - e.clientWidth
                }

                function p(e) {
                    const n = (0, o.ensureNotNull)((0, o.ensureDefined)(t).current);
                    c.current = 0 === m(n), c.current || (s.current = d(e), u.current = {
                        x: e.touches[0].clientX,
                        y: e.touches[0].clientY
                    }, i.current = a())
                }

                function v(e) {
                    if (c.current) return;
                    if (function(e) {
                            const t = Math.atan2(e.touches[0].clientY - u.current.y, e.touches[0].clientX - u.current.x),
                                n = Math.abs(t);
                            return n > Math.PI / 4 && n < 3 * Math.PI / 4 ? 0 : 1
                        }(e) !== n) return void(c.current = !0);
                    e.preventDefault();
                    const r = (0, o.ensureNotNull)((0, o.ensureDefined)(t).current),
                        l = d(e),
                        a = l - (0, o.ensureNotNull)(s.current);
                    h(r, f(r) - a), s.current = l;
                    const m = performance.now();
                    (0,
                        o.ensureNotNull)(i.current).addPosition(f(r), m)
                }

                function g() {
                    if (c.current) return;
                    const e = performance.now(),
                        n = (0, o.ensureNotNull)((0, o.ensureDefined)(t).current);
                    i.current.start(f(n), e), i.current.finished(e) || (l.current = requestAnimationFrame(x)), s.current = null
                }

                function x(e) {
                    if (i.current.finished(e)) return void C();
                    const n = (0, o.ensureNotNull)((0, o.ensureDefined)(t).current),
                        r = i.current.getPosition(e);
                    h(n, r), r <= 0 || m(n) <= r ? C() : l.current = requestAnimationFrame(x)
                }

                function C() {
                    l.current && cancelAnimationFrame(l.current)
                }(0, r.useEffect)(() => {
                    const e = t ? .current;
                    return e ? .addEventListener("touchstart", p), e ? .addEventListener("touchmove", v), e ? .addEventListener("touchend", g), e ? .addEventListener("touchcancel", g), () => {
                        e ? .removeEventListener("touchstart", p), e ? .removeEventListener("touchmove", v), e ? .removeEventListener("touchend", g), e ? .removeEventListener("touchcancel", g)
                    }
                }, [t, n]), (0, r.useEffect)(() => () => C(), [])
            }

            function a() {
                return new s.KineticAnimation(.2, 7, .997, 15)
            }
        },
        556979(e, t, n) {
            "use strict";
            n.d(t, {
                useOverlayScroll: () => a
            });
            var r = n(779474),
                o = n(826408),
                s = n(802603),
                l = n(756067);
            const i = {
                onMouseEnter: () => {},
                onMouseLeave: () => {}
            };

            function a(e, t = l.isAnyMobile) {
                const n = (0, r.useRef)(null),
                    a = e || (0, r.useRef)(null),
                    [c, u] = (0, s.useHover)(),
                    [d, f] = (0, r.useState)({
                        reference: n,
                        containerHeight: 0,
                        containerWidth: 0,
                        contentHeight: 0,
                        contentWidth: 0,
                        scrollPosTop: 0,
                        scrollPosLeft: 0,
                        onVerticalChange: function(e) {
                            f(t => ({ ...t,
                                scrollPosTop: e
                            })), (0, o.ensureNotNull)(a.current).scrollTop = e
                        },
                        onHorizontalChange: function(e) {
                            f(t => ({ ...t,
                                scrollPosLeft: e
                            })), (0, o.ensureNotNull)(a.current).scrollLeft = e
                        },
                        visible: c
                    }),
                    h = (0, r.useCallback)(() => {
                        if (!a.current) return;
                        const {
                            clientHeight: e,
                            scrollHeight: t,
                            scrollTop: r,
                            clientWidth: o,
                            scrollWidth: s,
                            scrollLeft: l
                        } = a.current, i = n.current ? n.current.offsetTop : 0;
                        f(n => ({ ...n,
                            containerHeight: e - i,
                            contentHeight: t - i,
                            scrollPosTop: r,
                            containerWidth: o,
                            contentWidth: s,
                            scrollPosLeft: l
                        }))
                    }, []);

                function m() {
                    f(e => ({ ...e,
                        scrollPosTop: (0, o.ensureNotNull)(a.current).scrollTop,
                        scrollPosLeft: (0, o.ensureNotNull)(a.current).scrollLeft
                    }))
                }
                return (0, r.useEffect)(() => {
                    c && h(), f(e => ({ ...e,
                        visible: c
                    }))
                }, [c]), (0, r.useEffect)(() => {
                    const e = a.current;
                    return e && e.addEventListener("scroll", m), () => {
                        e && e.removeEventListener("scroll", m)
                    }
                }, [a]), [d, t ? i : u, a, h]
            }
        },
        509482(e, t, n) {
            "use strict";
            n.d(t, {
                TextButtonContent: () => g,
                getTextButtonClasses: () => p
            });
            var r = n(413274),
                o = n(779474),
                s = n(914487),
                l = n.n(s),
                i = n(867481),
                a = n(158343),
                c = n(144797),
                u = n(194648),
                d = n.n(u),
                f = n(9351),
                h = n.n(f),
                m = n(881721);
            const p = e => {
                    const t = (0, o.useContext)(c.CustomBehaviourContext),
                        {
                            className: n,
                            isSelected: r,
                            isDimmed: s,
                            isHovered: i,
                            size: u = a.ButtonSize.Medium,
                            color: d,
                            startIcon: f,
                            endIcon: h,
                            showCaret: p,
                            enableActiveStateStyles: v = t.enableActiveStateStyles,
                            typography: g,
                            iconOnly: x,
                            isLink: C = !1,
                            isActivated: b
                        } = e;
                    return l()(n, m.default.textButton, C && m.default.link, r && m.default.selected, s && m.default.dimmed, i && m.default.hovered, m.default[d], m.default[u], f && m.default.withStartIcon, x && m.default.iconOnly, (p || h) && m.default.withEndIcon, !v && m.default.disableActiveStateStyles, g && m.default[g], b && m.default.activated)
                },
                v = e => {
                    const t = e.size === a.ButtonSize.XSmall ? d() : h();
                    return (0, r.jsx)(i.Icon, { ...e.showCaret ? void 0 : e.endIconAriaAttrs,
                        className: l()(m.default["end-icon"], e.showCaret && m.default.caret),
                        icon: e.showCaret ? t : e.endIcon
                    })
                };

            function g(e) {
                return (0, r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)("span", {
                        className: l()(m.default.background, e.statesWithoutBg && m.default["states-without-bg"])
                    }), e.startIcon && (0, r.jsx)(i.Icon, { ...e.startIconAriaAttrs,
                        className: m.default["start-icon"],
                        icon: e.startIcon
                    }), (0, r.jsx)("span", {
                        className: m.default.content,
                        children: e.children
                    }), (e.endIcon || e.showCaret) && v(e)]
                })
            }
        },
        665347(e, t, n) {
            "use strict";
            n.d(t, {
                TextButton: () => l
            });
            var r = n(413274),
                o = (n(779474), n(715639)),
                s = n(509482);

            function l(e) {
                const {
                    reference: t,
                    className: n,
                    isSelected: l,
                    isHovered: i,
                    isDimmed: a,
                    children: c,
                    startIcon: u,
                    startIconAriaAttrs: d,
                    showCaret: f,
                    color: h,
                    endIcon: m,
                    endIconAriaAttrs: p,
                    size: v,
                    typography: g,
                    iconOnly: x,
                    statesWithoutBg: C,
                    isActivated: b,
                    dataQaId: w,
                    ariaLabel: N,
                    name: y,
                    value: S,
                    autoFocus: z,
                    type: E,
                    disabled: M,
                    id: H,
                    title: A,
                    tabIndex: F,
                    role: U,
                    style: T,
                    onClick: P,
                    onKeyDown: I,
                    onFocus: k,
                    onBlur: D,
                    onMouseOver: L,
                    onMouseOut: R,
                    onTouchEnd: K,
                    onTouchStart: W,
                    ...V
                } = e;
                return (0, r.jsx)("button", {
                    "data-qa-id": w,
                    "aria-label": N,
                    ...(0, o.filterAriaProps)(V),
                    ...(0, o.filterDataProps)(V),
                    className: (0, s.getTextButtonClasses)({
                        className: n,
                        isSelected: l,
                        isHovered: i,
                        startIcon: u,
                        showCaret: f,
                        endIcon: m,
                        color: h,
                        size: v,
                        typography: g,
                        iconOnly: x,
                        isDimmed: a,
                        isActivated: b
                    }),
                    name: y,
                    value: S,
                    autoFocus: z,
                    type: E,
                    disabled: M,
                    id: H,
                    title: A,
                    tabIndex: F,
                    role: U,
                    style: T,
                    onClick: P,
                    onKeyDown: I,
                    onFocus: k,
                    onBlur: D,
                    onMouseOver: L,
                    onMouseOut: R,
                    onTouchEnd: K,
                    onTouchStart: W,
                    ref: t,
                    children: (0, r.jsx)(s.TextButtonContent, {
                        showCaret: f,
                        size: v,
                        startIcon: u,
                        startIconAriaAttrs: { ...d
                        },
                        endIcon: m,
                        endIconAriaAttrs: { ...p
                        },
                        statesWithoutBg: C,
                        children: c
                    })
                })
            }
        },
        426669(e, t, n) {
            "use strict";
            n.d(t, {
                Divider: () => a
            });
            var r = n(413274),
                o = (n(779474), n(914487)),
                s = n.n(o),
                l = n(825055);
            const i = {
                divider: "divider-CoA2d5C7",
                "orientation-horizontal": "orientation-horizontal-CoA2d5C7",
                "orientation-vertical": "orientation-vertical-CoA2d5C7",
                "fit-content": "fit-content-CoA2d5C7",
                "size-xsmall": "size-xsmall-CoA2d5C7",
                "size-small": "size-small-CoA2d5C7",
                "size-medium": "size-medium-CoA2d5C7",
                "size-large": "size-large-CoA2d5C7",
                "size-xlarge": "size-xlarge-CoA2d5C7",
                "size-xxlarge": "size-xxlarge-CoA2d5C7",
                "type-primary": "type-primary-CoA2d5C7",
                "type-secondary": "type-secondary-CoA2d5C7"
            };

            function a(e) {
                const {
                    className: t,
                    type: n = l.DividerType.Secondary,
                    size: o = l.DividerSize.Small,
                    orientation: a = l.DividerOrientation.Horizontal,
                    fitContent: c = !1
                } = e, u = s()(t, i.divider, i[`size-${o}`], i[`type-${n}`], i[`orientation-${a}`], c && i["fit-content"]);
                return (0, r.jsx)("hr", {
                    className: u,
                    "aria-orientation": a
                })
            }
        },
        825055(e, t, n) {
            "use strict";
            n.d(t, {
                DividerOrientation: () => s,
                DividerSize: () => r,
                DividerType: () => o
            });
            var r = function(e) {
                    return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e
                }({}),
                o = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e
                }({}),
                s = function(e) {
                    return e.Horizontal = "horizontal", e.Vertical = "vertical", e
                }({})
        },
        394197(e, t, n) {
            "use strict";
            n.d(t, {
                HighlightedText: () => o
            });
            var r = n(413274);
            n(779474);

            function o(e) {
                const {
                    hightlightedParts: t,
                    highlightClassname: n
                } = e, o = t.map((e, t) => e.highlight ? (0, r.jsx)("span", {
                    className: n,
                    children: e.text
                }, t) : e.text);
                return (0, r.jsx)(r.Fragment, {
                    children: o
                })
            }
        },
        359988(e, t, n) {
            "use strict";
            n.d(t, {
                useSafeMobileTouch: () => s
            });
            var r = n(779474),
                o = n(756067);

            function s() {
                const [e, t] = (0, r.useState)(!1);
                return (0, r.useEffect)(() => {
                    t(o.mobiletouch)
                }, []), e
            }
        },
        738715(e, t, n) {
            "use strict";
            n.d(t, {
                TextboxCoreBox: () => l
            });
            var r = n(413274),
                o = n(779474),
                s = n(715792);
            const l = (0, o.forwardRef)(function(e, t) {
                const {
                    children: n,
                    onMouseDown: l,
                    ...i
                } = e, a = (0, o.useRef)(null), c = (0, o.useMemo)(() => ({
                    ref: a
                }), [a]);
                return (0, r.jsx)("div", { ...i,
                    ref: t,
                    onMouseDown: e => {
                        l ? .(e), a.current && e.target === a.current || (s.wrapperEvents.has(e.nativeEvent) ? s.wrapperEvents.delete(e.nativeEvent) : (e.preventDefault(), a.current ? .focus()))
                    },
                    children: (0, r.jsx)(s.TextboxCoreContext.Provider, {
                        value: c,
                        children: n
                    })
                })
            })
        },
        715792(e, t, n) {
            "use strict";
            n.d(t, {
                TextboxCoreContext: () => r,
                wrapperEvents: () => o
            });
            const r = n(779474).createContext({}),
                o = new WeakSet
        },
        498773(e, t, n) {
            "use strict";
            n.d(t, {
                TextboxCoreInput: () => l
            });
            var r = n(779474),
                o = n(652832),
                s = n(715792);
            const l = (0, r.forwardRef)(function(e, t) {
                const n = (0, r.useContext)(s.TextboxCoreContext),
                    l = (0, o.useMergedRefs)([n.ref, t]);
                return (0, r.createElement)("input", { ...e,
                    ref: l
                })
            })
        },
        295315(e, t, n) {
            "use strict";
            n.d(t, {
                TextboxViewBox: () => u,
                TextboxViewBoxBorderStyle: () => c,
                TextboxViewBoxIntent: () => a
            });
            var r = n(413274),
                o = (n(779474), n(914487)),
                s = n.n(o),
                l = n(449872);
            const i = {
                textbox: "textbox-JsAkTqSR",
                readonly: "readonly-JsAkTqSR",
                focused: "focused-JsAkTqSR",
                danger: "danger-JsAkTqSR",
                warning: "warning-JsAkTqSR",
                success: "success-JsAkTqSR",
                disabled: "disabled-JsAkTqSR",
                none: "none-JsAkTqSR"
            };
            var a = function(e) {
                    return e.Default = "default", e.Success = "success", e.Warning = "warning", e.Danger = "danger", e
                }({}),
                c = function(e) {
                    return e.None = "none", e.Default = "default", e
                }({});

            function u(e) {
                const {
                    children: t,
                    intent: n = "default",
                    borderStyle: o = "default",
                    readOnly: a,
                    disabled: c,
                    focused: u,
                    ...d
                } = e;
                return (0, l.checkNoExtraProps)(d), (0, r.jsx)("div", {
                    className: s()(i.textbox, u && !c && i.focused, c && i.disabled, a && i.readonly, i[n], i[o]),
                    children: t
                })
            }
        },
        128292(e, t, n) {
            "use strict";
            n.d(t, {
                Loader: () => a,
                LoaderSize: () => i
            });
            var r = n(413274),
                o = (n(779474), n(914487)),
                s = n.n(o);
            const l = {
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
            var i = function(e) {
                return e.Medium = "medium", e.Small = "small", e
            }({});

            function a(e) {
                const {
                    className: t,
                    size: n = "medium",
                    staticPosition: o,
                    color: i = "black"
                } = e, a = s()(l.item, l[i], l[n]);
                return (0, r.jsxs)("span", {
                    className: s()(l.loader, o && l.static, t),
                    children: [(0, r.jsx)("span", {
                        className: a
                    }), (0, r.jsx)("span", {
                        className: a
                    }), (0, r.jsx)("span", {
                        className: a
                    })]
                })
            }
        },
        675316(e, t, n) {
            "use strict";
            n.d(t, {
                Tooltip: () => E,
                Trigger: () => y
            });
            var r = n(413274),
                o = n(779474),
                s = n(652832),
                l = n(77080);

            function i(e, t) {
                const n = document.activeElement,
                    r = null !== n && e.contains(n) ? n : e,
                    o = a(r);
                return o.includes(t) ? () => {} : (r.setAttribute("aria-describedby", [...o, t].join(" ")), () => {
                    const e = a(r).filter(e => e !== t);
                    e.length > 0 ? r.setAttribute("aria-describedby", e.join(" ")) : r.removeAttribute("aria-describedby")
                })
            }

            function a(e) {
                return (e.getAttribute("aria-describedby") ? ? "").split(/\s+/).filter(Boolean)
            }
            var c = n(921261),
                u = n(752033),
                d = n(375349);
            const f = ["button", "a[href]", "input", "select", "textarea", "summary", '[role="button"]', '[role="link"]', '[role="checkbox"]', '[role="radio"]', '[role="switch"]', '[role="tab"]', '[role="menuitem"]', '[role="menuitemcheckbox"]', '[role="menuitemradio"]', '[role="option"]'].join(", ");

            function h(e) {
                return !!(1 & e.buttons)
            }

            function m(e, t) {
                return null !== e && t instanceof Node && e.contains(t)
            }

            function p(e) {
                const t = e instanceof Element ? e.closest("label") ? .control ? ? null : null;
                return null === t || t.matches(":disabled") ? null : t
            }
            const v = {
                capture: !0
            };

            function g(e, t, n) {
                return [e, t, n]
            }

            function x(e, t) {
                return t.forEach(([t, n, r]) => e.addEventListener(t, n, r)), () => t.forEach(([t, n, r]) => e.removeEventListener(t, n, r))
            }
            var C = function(e) {
                return e[e.Hover = 1] = "Hover", e[e.Focus = 2] = "Focus", e[e.Click = 4] = "Click", e
            }({});
            let b = null;

            function w(e) {
                const {
                    isOpen: t
                } = e, n = (0, o.useRef)(e), [r] = (0, o.useState)(() => function(e) {
                    const t = function(e, t) {
                            let n = 0,
                                r = null;

                            function o(e) {
                                const o = 0 === n;
                                return n |= e, o && (r = t()), o
                            }

                            function s() {
                                n = 0, r ? .(), r = null
                            }
                            return {
                                has: e => 0 !== (n & e),
                                open: t => {
                                    o(t) && e().open()
                                },
                                openNow: t => {
                                    o(t), e().openInstantly()
                                },
                                close: t => {
                                    0 !== (n & t) && (n &= ~t, 0 === n && (s(), e().close()))
                                },
                                closeAllNow: () => {
                                    s(), e().closeInstantly()
                                }
                            }
                        }(() => e().state, y),
                        {
                            ref: n,
                            attach: r
                        } = function(e, t) {
                            const n = {
                                current: null
                            };
                            let r = null,
                                o = null,
                                s = !1;

                            function l() {
                                s = !1, (null === n.current || null !== o && n.current !== o) && t(), o = n.current
                            }
                            return {
                                ref: n,
                                attach: function(t) {
                                    (null === t || t instanceof Element) && t !== n.current && (r ? .(), r = null === t ? null : e(t), n.current = t, s || (s = !0, queueMicrotask(l)))
                                }
                            }
                        }(E, N);
                    let o = !1,
                        s = !1,
                        l = !1,
                        i = !1;
                    const a = e => s || function(e) {
                        return !0 === e.sourceCapabilities ? .firesTouchEvents
                    }(e);

                    function c(e) {
                        s = "touch" === e.pointerType || "pen" === e.pointerType && h(e)
                    }

                    function b() {
                        l = !1, i = !1
                    }

                    function w() {
                        l = t.has(C.Focus), i = o, t.closeAllNow()
                    }

                    function N() {
                        o = !1, b(), t.closeAllNow()
                    }

                    function y() {
                        return x(window, [g("keydown", S, v), g("pointerdown", z, v)])
                    }

                    function S(t) {
                        var r, o;
                        27 === (0, d.hashFromEvent)(t) && (e().isOpen && (r = t.target, o = n.current, !(r instanceof HTMLElement) || m(o, r) || !r.isContentEditable && null === r.closest('input, textarea, select, [aria-expanded="true"], [role="menu"], [role="listbox"]')) && (t.preventDefault(), t.stopPropagation()), w())
                    }

                    function z(t) {
                        const r = n.current,
                            o = document.getElementById(e().tooltipId);
                        if (null === r || m(r, t.target) || m(o, t.target)) return;
                        const s = p(t.target);
                        null !== s && r.contains(s) || w()
                    }

                    function E(n) {
                        const r = r => {
                                m(n, r.relatedTarget) || "mouse" !== r.pointerType && a(r) || (o = !1, i = !1, t.close(e().opensOnHover ? C.Hover | C.Click : C.Hover))
                            },
                            s = n => {
                                const r = l || i;
                                var o;
                                e().opensOnFocus && !r && ((o = n.target) instanceof Element && o.matches(":focus-visible")) && t.open(C.Focus)
                            },
                            d = e => {
                                m(n, e.relatedTarget) || (b(), t.close(C.Focus))
                            },
                            v = t => {
                                var n;
                                e().opensOnClick || a(t) || (!((n = t.target) instanceof Element) || null === n.closest(f) && null === p(n)) || w()
                            },
                            N = r => {
                                const {
                                    opensOnHover: o,
                                    opensOnClick: s,
                                    hasContent: l,
                                    isOpen: i
                                } = e(), c = (0, u.isKeyboardClick)(r), d = !c && a(r) && o && !s;
                                var f;
                                (s || d) && l && ! function(e, t) {
                                    const n = p(e);
                                    return null !== n && !n.contains(e) && t.contains(n)
                                }(r.target, n) && (i ? w() : d && (f = r.target, f instanceof Element && null !== f.closest('[aria-haspopup]:not([aria-haspopup="false"])')) || (b(), t.openNow(c && n.contains(document.activeElement) ? C.Focus : C.Click)))
                            };
                        return x(n, [g("pointerover", r => {
                            c(r), o || a(r) || (o = !0, !e().opensOnHover || m(n, r.relatedTarget) || h(r) || t.open(C.Hover))
                        }), g("pointerout", r), g("pointerdown", c), g("focusin", s), g("focusout", d), g("mousedown", v), g("click", N)])
                    }
                    return {
                        anchorRef: n,
                        attach: r,
                        dismiss: w,
                        hide: t.closeAllNow
                    }
                }(() => n.current));
                return (0, c.useIsomorphicLayoutEffect)(() => {
                    n.current = e
                }), (0, o.useEffect)(() => {
                    if (t) return b !== r.hide && b ? .(), b = r.hide, () => {
                        b === r.hide && (b = null)
                    }
                }, [t, r]), r
            }
            var N = n(952065),
                y = function(e) {
                    return e.Hover = "hover", e.Click = "click", e.Focus = "focus", e
                }({});
            const S = Symbol.for("react.forward_ref"),
                z = Symbol.for("react.memo");

            function E(e) {
                const {
                    children: t,
                    id: n,
                    trigger: a = "hover",
                    delay: c = [500, 0],
                    content: u,
                    isRtl: d = !1,
                    endSlot: f,
                    placement: h,
                    hasArrow: m = !0,
                    closeOnScrollOutside: p = !0,
                    offset: v,
                    disableInteractive: g,
                    dataQaId: x,
                    getRootRect: C
                } = e, b = (0, o.useId)(), y = n || b, E = Array.isArray(a) ? a : [a], [M, H] = Array.isArray(c) ? c : [c, c], A = (0, N.useTooltipState)({
                    openDelay: M,
                    closeDelay: H
                }), F = !!u, U = A.visible && F, {
                    anchorRef: T,
                    attach: P,
                    dismiss: I
                } = w({
                    opensOnHover: E.includes("hover"),
                    opensOnFocus: E.includes("focus"),
                    opensOnClick: E.includes("click"),
                    tooltipId: y,
                    state: A,
                    isOpen: U,
                    hasContent: F
                }), k = o.Children.only(t), D = function(e) {
                    if ("string" == typeof e) return !0;
                    const t = e;
                    return t.$$typeof === S || t.$$typeof === z && t.type ? .$$typeof === S
                }(k.type) ? "ref" : "reference", L = "ref" in k && null != k.ref ? k.ref : k.props[D], R = (0, s.useMergedRefs)([L, P]);
                return function(e, t, n) {
                    (0, o.useEffect)(() => {
                        const r = e.current;
                        if (!n || null === r) return;
                        let o = i(r, t);
                        const s = () => {
                            o(), o = i(r, t)
                        };
                        return r.addEventListener("focusin", s), () => {
                            r.removeEventListener("focusin", s), o()
                        }
                    }, [e, n, t])
                }(T, y, U), (0, r.jsxs)(r.Fragment, {
                    children: [(0, o.cloneElement)(k, {
                        [D]: R
                    }), (0, r.jsx)(l.TooltipStateless, {
                        id: y,
                        placement: h,
                        content: u,
                        endSlot: f,
                        open: U,
                        anchor: T,
                        onClose: I,
                        isRtl: d,
                        hasArrow: m,
                        closeOnScrollOutside: p,
                        offset: v,
                        disableInteractive: g,
                        dataQaId: x,
                        getRootRect: C
                    })]
                })
            }
        },
        449872(e, t, n) {
            "use strict";

            function r(e) {
                0
            }
            n.d(t, {
                checkNoExtraProps: () => r
            })
        },
        642266(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none"><g clip-path="url(#clip0)"><path fill="#FFDB5E" d="M13.651 7.972c0-.168-.04-.325-.107-.468-.447-1.442-2.54-1.337-5.516-1.407-.498-.012-.213-.6-.038-1.89.113-.838-.428-2.127-1.337-2.127-1.5 0-.057 1.183-1.383 4.108-.708 1.562-2.291.687-2.291 2.257v3.573c0 .61.06 1.198.919 1.295.833.093.646.687 1.847.687h6.015a1.112 1.112 0 0 0 1.11-1.111c0-.254-.088-.486-.232-.673.34-.19.573-.55.573-.966a1.1 1.1 0 0 0-.232-.672c.341-.19.576-.55.576-.967 0-.303-.123-.578-.32-.779a1.105 1.105 0 0 0 .416-.86z"/><path fill="#EE9547" d="M9.673 9.083h2.867c.39 0 .757-.209.956-.544a.292.292 0 0 0-.502-.298.53.53 0 0 1-.454.259H9.604a.528.528 0 0 1 0-1.056h1.962a.292.292 0 0 0 0-.583H9.603a1.112 1.112 0 0 0-1.11 1.111c0 .342.158.644.4.848a1.107 1.107 0 0 0-.332.791c0 .343.16.646.404.85a1.105 1.105 0 0 0 .14 1.693 1.102 1.102 0 0 0 .042 1.52c.208.208.49.325.785.326h1.828a1.117 1.117 0 0 0 .956-.544.292.292 0 0 0-.502-.298.531.531 0 0 1-.454.258H9.932a.528.528 0 0 1 0-1.055H12.1a1.117 1.117 0 0 0 .956-.544.292.292 0 1 0-.501-.298.526.526 0 0 1-.454.259H9.745a.529.529 0 0 1 0-1.056h2.697a1.116 1.116 0 0 0 .956-.544.292.292 0 0 0-.501-.298.525.525 0 0 1-.455.259h-2.77a.529.529 0 0 1 0-1.056z"/></g><defs><clipPath id="clip0"><path fill="#fff" d="M0 0h12v12H0z" transform="translate(2 2)"/></clipPath></defs></svg>'
        },
        236146(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.84 9 6.62 5.33l.76-.66L11.16 9l-3.78 4.33-.76-.66L9.84 9Z"/></svg>'
        },
        266100(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M13.9 14.1V22h1.2v-7.9H23v-1.2h-7.9V5h-1.2v7.9H6v1.2h7.9Z"/></svg>'
        },
        434037(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M7 18.5A2.5 2.5 0 0 0 9.5 21H12v1H9.5A3.5 3.5 0 0 1 6 18.5V16h1zm15 0a3.5 3.5 0 0 1-3.5 3.5H16v-1h2.5a2.5 2.5 0 0 0 2.5-2.5V16h1zM12 7H9.5A2.5 2.5 0 0 0 7 9.5V12H6V9.5A3.5 3.5 0 0 1 9.5 6H12zm6.5-1A3.5 3.5 0 0 1 22 9.5V12h-1V9.5A2.5 2.5 0 0 0 18.5 7H16V6z"/></svg>'
        },
        175467(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M8.5 17a2.5 2.5 0 0 1 2.5 2.5V22h-1v-2.5A1.5 1.5 0 0 0 8.5 18H6v-1zM22 18h-2.5a1.5 1.5 0 0 0-1.5 1.5V22h-1v-2.5a2.5 2.5 0 0 1 2.5-2.5H22zM11 8.5A2.5 2.5 0 0 1 8.5 11H6v-1h2.5A1.5 1.5 0 0 0 10 8.5V6h1zm7 0a1.5 1.5 0 0 0 1.5 1.5H22v1h-2.5A2.5 2.5 0 0 1 17 8.5V6h1z"/></svg>'
        },
        628428(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M19.75 5h3.07l-6.7 7.62L24 23h-6.17l-4.84-6.3L7.46 23H4.4l7.17-8.16L4 5h6.33l4.37 5.75L19.75 5Zm-1.24 16h1.7L9.54 7H7.7l10.8 14Z"/></svg>'
        }
    }
]);