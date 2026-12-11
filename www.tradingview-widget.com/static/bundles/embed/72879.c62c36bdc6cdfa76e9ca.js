"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [72879], {
        652832(t, e, o) {
            o.d(e, {
                useMergedRefs: () => r
            });
            var n = o(779474),
                i = o(580149);

            function r(t) {
                return (0, n.useCallback)((0, i.mergeRefs)(t), t)
            }
        },
        789702(t, e, o) {
            o.d(e, {
                useRefRect: () => a
            });
            var n = o(779474),
                i = o(127369);

            function r(t) {
                if (!t) return;
                const {
                    x: e,
                    y: o,
                    width: n,
                    height: i
                } = t.getBoundingClientRect();
                return {
                    x: e,
                    y: o,
                    width: n,
                    height: i
                }
            }

            function a(t, e, o = [], a = []) {
                const [s, c] = (0, n.useState)();
                return (0, n.useLayoutEffect)(() => {
                    if (!e) return;
                    const n = () => {
                            c(function(t) {
                                return r(t.current)
                            }(t))
                        },
                        a = o.map(t => (t.subscribe(n), () => t.unsubscribe(n)));
                    return (0, i.forkFn)(...a)
                }, [t, e, ...o]), (0, n.useLayoutEffect)(() => {
                    c(e ? r(t.current) : void 0)
                }, [t, e, ...a]), s
            }
        },
        647351(t, e, o) {
            function n() {
                return {
                    x: 0,
                    y: 0,
                    width: document.documentElement.clientWidth,
                    height: document.documentElement.clientHeight
                }
            }
            o.d(e, {
                getWindowRect: () => n
            })
        },
        780782(t, e, o) {
            function n(t) {
                return {
                    x: 1 - t.x,
                    y: t.y
                }
            }

            function i(t) {
                return t.map(t => function(t) {
                    return { ...t,
                        name: t.rtlName || t.name,
                        anchorPoint: n(t.anchorPoint),
                        contentPoint: n(t.contentPoint),
                        offset: t.offset ? (e = t.offset, {
                            x: -e.x,
                            y: e.y
                        }) : void 0
                    };
                    var e
                }(t))
            }

            function r(t) {
                return {
                    left: t.x,
                    right: t.x + t.width,
                    top: t.y,
                    bottom: t.y + t.height
                }
            }

            function a(t, e, o) {
                return (1 - t) * e + t * o
            }

            function s(t, e, o, n, i, r, a, s, c, d) {
                const {
                    anchoredAtPx: h,
                    contentPoint: u,
                    contentStart: f,
                    contentEnd: p
                } = function(t, e, o, n, i, r, a, s) {
                    let c = i,
                        l = r;
                    const d = s - a,
                        h = t - c + o;
                    0 < h && (c += h, l += h / d);
                    const u = t - n + c;
                    0 < u && (c -= u, l -= u / d);
                    const f = e - l * d;
                    0 < f && (c += f, l += f / d);
                    const p = e - (1 - l) * d;
                    0 < p && (c -= p, l -= p / d);
                    return {
                        anchoredAtPx: c,
                        contentPoint: l,
                        contentStart: a,
                        contentEnd: s
                    }
                }(t, e, o, n, i, s, c, d);
                return l(t, e, n, h, r, u, f, p) || ((m = l(t, e, -o, -h, -a, 1 - u, -p, -f)) ? {
                    contentPointFraction: 1 - m.contentPointFraction,
                    anchoredPx: -m.anchoredPx,
                    slide: m.slide
                } : void 0) || {
                    contentPointFraction: u,
                    anchoredPx: h,
                    slide: 0
                };
                var m
            }

            function c(t, e, o) {
                return {
                    contentPointFraction: a(t, e.contentPointFraction, o.contentPointFraction),
                    anchoredPx: a(t, e.anchoredPx, o.anchoredPx),
                    slide: a(t, e.slide, o.slide)
                }
            }

            function l(t, e, o, n, i, r, a, s) {
                const l = s - a,
                    d = a + r * l - e,
                    h = o - t - e,
                    u = l * r - e,
                    f = {
                        contentPointFraction: e / l,
                        anchoredPx: n,
                        slide: u
                    },
                    p = {
                        contentPointFraction: e / l,
                        anchoredPx: o - t,
                        slide: u + (o - n - t)
                    };
                if (!(a >= i)) return d >= i ? c((i - a) / (d - a), {
                    contentPointFraction: r,
                    anchoredPx: n,
                    slide: 0
                }, f) : h >= i ? c((i - d) / (h - d), f, p) : p
            }

            function d(t, e, o, n, i, a, s) {
                const c = { ...n,
                        ...r(n)
                    },
                    l = function(t, e) {
                        return {
                            x: t.x + e.anchorPoint.x * t.width + (e.offset ? .x ? ? 0),
                            y: t.y + e.anchorPoint.y * t.height + (e.offset ? .y ? ? 0)
                        }
                    }(t, i),
                    d = o.width,
                    f = u(i.overflowHorizontal, l.x, c.left, c.right, i.contentPoint.x, d),
                    p = Math.min(d, f ? ? 1 / 0),
                    m = s && void 0 !== f && p < d;
                m && e.style.setProperty(a, `${f}px`);
                const P = m ? e.clientHeight : o.height,
                    x = u(i.overflowVertical, l.y, c.top, c.bottom, i.contentPoint.y, P),
                    g = Math.min(P, x ? ? 1 / 0);
                m && e.style.removeProperty(a);
                const v = l.x - i.contentPoint.x * d,
                    T = l.x + (1 - i.contentPoint.x) * d,
                    _ = h(i.overflowHorizontal, t.x, t.x + t.width, l.x, c.left, c.right, i.contentPoint.x, v, T),
                    w = l.y - i.contentPoint.y * P,
                    E = l.y + (1 - i.contentPoint.y) * P,
                    y = h(i.overflowVertical, t.y, t.y + t.height, l.y, c.top, c.bottom, i.contentPoint.y, w, E);
                return {
                    anchoredPx: {
                        x: _.anchoredPx,
                        y: y.anchoredPx
                    },
                    contentPointFraction: {
                        x: _.contentPointFraction,
                        y: y.contentPointFraction
                    },
                    rule: i,
                    initialContentSizePx: {
                        width: o.width,
                        height: o.height
                    },
                    contentSizeAfterWidthRestrictionPx: {
                        width: p,
                        height: P
                    },
                    contentSizePx: {
                        width: p,
                        height: g
                    },
                    maxContentSizePx: {
                        width: f,
                        height: x
                    },
                    slide: {
                        x: _.slide,
                        y: y.slide
                    }
                }
            }

            function h(t, e, o, n, i, r, a, c, l) {
                const d = i - c,
                    h = l - r;
                if ("slide" === t || "crop" === t) {
                    if (l - c > r - i || d > 0) return {
                        contentPointFraction: 0,
                        anchoredPx: i,
                        slide: Math.max(0, d)
                    };
                    if (h > 0) return {
                        contentPointFraction: 1,
                        anchoredPx: r,
                        slide: Math.max(0, h)
                    }
                }
                if ("cropSlide" === t) {
                    const t = i - n,
                        e = n - r;
                    if (t > 0 || d > 0) return {
                        contentPointFraction: 0,
                        anchoredPx: i,
                        slide: Math.max(0, t)
                    };
                    if (e > 0 || h > 0) return {
                        contentPointFraction: 1,
                        anchoredPx: r,
                        slide: Math.max(0, e)
                    }
                }
                if ("cropOverflow" === t) {
                    if (d > 0) return {
                        contentPointFraction: 0,
                        anchoredPx: Math.min(i, n),
                        slide: 0
                    };
                    if (h > 0) return {
                        contentPointFraction: 1,
                        anchoredPx: Math.max(r, n),
                        slide: 0
                    }
                }
                return f(t) ? s(t.anchorSafeSpace, t.positionerSafeSpace, e, o, n, i, r, a, c, l) : {
                    contentPointFraction: a,
                    anchoredPx: n,
                    slide: 0
                }
            }

            function u(t, e, o, n, i, r) {
                return "crop" === t ? function(t, e, o, n, i) {
                    const r = t - e >= 0 && o - t >= 0;
                    if (r && (1 === n || 0 === n)) return function(t, e, o, n) {
                        return 0 === n ? o - t : t - e
                    }(t, e, o, n);
                    const {
                        availableSpaceStart: a,
                        availableSpaceEnd: s
                    } = m(n, i, t, e, o);
                    return a + s
                }(e, o, n, i, r) : "cropOverflow" === t ? p(e, o, n, i, r) : "slide" === t ? n - o : "cropSlide" === t ? Math.min(n - o, p(e, o, n, i, r)) : "keepNonFitting" !== t && f(t) ? e < o ? n - e : e > n ? e - o : void 0 : void 0
            }

            function f(t) {
                return "object" == typeof t && "slideOverflow" === t.kind
            }

            function p(t, e, o, n, i) {
                if (n >= 1 || n <= 0) return function(t, e, o, n) {
                    const i = Math.max(0, t - e),
                        r = Math.max(0, o - t),
                        a = n > 0 ? i / n : Number.POSITIVE_INFINITY,
                        s = n < 1 ? r / (1 - n) : Number.POSITIVE_INFINITY;
                    return Math.min(a, s)
                }(t, e, o, n);
                const {
                    availableSpaceStart: r,
                    availableSpaceEnd: a
                } = m(n, i, t, e, o);
                return Math.max(0, r) + Math.max(0, a)
            }

            function m(t, e, o, n, i) {
                const r = e * Math.max(t, 0),
                    a = e * Math.max(1 - t, 0);
                return {
                    availableSpaceStart: Math.min(o - n, r),
                    availableSpaceEnd: Math.min(i - o, a)
                }
            }

            function P(t) {
                return t.initialContentSizePx.width - t.contentSizePx.width
            }

            function x(t) {
                return t.contentSizeAfterWidthRestrictionPx.height - t.contentSizePx.height
            }

            function g(t) {
                return t.slide.x + t.slide.y
            }

            function v(t, e) {
                const o = function(t, e) {
                    const o = r({
                            x: t.anchoredPx.x - t.contentPointFraction.x * t.contentSizePx.width,
                            y: t.anchoredPx.y - t.contentPointFraction.y * t.contentSizePx.height,
                            width: t.contentSizePx.width,
                            height: t.contentSizePx.height
                        }),
                        n = r(e);
                    return {
                        left: Math.max(0, n.left - o.left),
                        right: Math.max(0, o.right - n.right),
                        top: Math.max(0, n.top - o.top),
                        bottom: Math.max(0, o.bottom - n.bottom)
                    }
                }(t, e);
                return (1 + o.left + o.right) * (1 + o.top + o.bottom) - 1
            }

            function T(t, e) {
                return {
                    rule: t,
                    overflow: v(t, e),
                    widthDiff: P(t),
                    heightDiff: x(t),
                    slide: g(t)
                }
            }

            function _(t) {
                return 0 === t.overflow && 0 === t.widthDiff && 0 === t.heightDiff && 0 === t.slide
            }

            function w(t, e, o, n, r) {
                const {
                    rtl: a,
                    scrollContainer: s,
                    maxWidthCssProperty: c = "max-width",
                    maxHeightCssProperty: l = "max-height",
                    contentOverflowWrap: h = !0
                } = r || {}, u = a ? i(n) : n, f = function(t) {
                    if (!t) return;
                    const e = t.scrollTop;
                    return () => {
                        t.scrollTop = e
                    }
                }(s), p = function(t, e) {
                    const o = e.map(e => [e, t.style.getPropertyValue(e)]);
                    return o.forEach(([e, o]) => {
                        o && t.style.removeProperty(e)
                    }), () => {
                        o.forEach(([e, o]) => {
                            t.style.setProperty(e, o)
                        })
                    }
                }(e, [c, l]), m = e.getBoundingClientRect();
                const P = function() {
                    const n = [];
                    for (const i of u) {
                        const r = d(t, e, m, o, { ...i
                            }, c, h),
                            a = T(r, o);
                        if (_(a)) return r;
                        n.push(a)
                    }
                    return 1 === (i = n).length ? i[0].rule : i.slice().sort((t, e) => t.overflow !== e.overflow ? t.overflow - e.overflow : t.widthDiff !== e.widthDiff ? t.widthDiff - e.widthDiff : t.heightDiff !== e.heightDiff ? t.heightDiff - e.heightDiff : t.slide - e.slide)[0].rule;
                    var i
                }();
                return p(), f ? .(), P
            }
            o.d(e, {
                chosePosition: () => w
            })
        },
        676792(t, e, o) {
            function n(t, e) {
                return !isFinite(e) || e <= 0 ? t : Math.round(t * e) / e
            }
            o.d(e, {
                snapToDevicePixels: () => n
            })
        },
        793023(t, e, o) {
            function n(t, e, o, n) {
                return {
                    role: n,
                    "aria-labelledby": e,
                    "aria-multiselectable": o,
                    id: t
                }
            }
            o.d(e, {
                contentProps: () => n
            })
        },
        139081(t, e, o) {
            o.d(e, {
                ClosePopoverLevelsMode: () => n
            });
            var n = function(t) {
                return t.AllLevels = "allLevels", t.CurrentLevel = "currentLevel", t
            }({})
        },
        814624(t, e, o) {
            o.d(e, {
                PLACEMENT_BOTTOM_ALIGN_CENTER: () => r,
                PLACEMENT_BOTTOM_ALIGN_LEFT: () => n,
                PLACEMENT_BOTTOM_ALIGN_RIGHT: () => i,
                PLACEMENT_LEFT_ALIGN_BOTTOM: () => f,
                PLACEMENT_LEFT_ALIGN_CENTER: () => p,
                PLACEMENT_LEFT_ALIGN_TOP: () => u,
                PLACEMENT_RIGHT_ALIGN_BOTTOM: () => d,
                PLACEMENT_RIGHT_ALIGN_CENTER: () => h,
                PLACEMENT_RIGHT_ALIGN_TOP: () => l,
                PLACEMENT_TOP_ALIGN_CENTER: () => c,
                PLACEMENT_TOP_ALIGN_LEFT: () => a,
                PLACEMENT_TOP_ALIGN_RIGHT: () => s
            });
            const n = {
                    name: "bottom-left",
                    rtlName: "bottom-right",
                    anchorPoint: {
                        x: 0,
                        y: 1
                    },
                    contentPoint: {
                        x: 0,
                        y: 0
                    },
                    overflowHorizontal: "slide",
                    overflowVertical: "cropSlide"
                },
                i = {
                    name: "bottom-right",
                    rtlName: "bottom-left",
                    anchorPoint: {
                        x: 1,
                        y: 1
                    },
                    contentPoint: {
                        x: 1,
                        y: 0
                    },
                    overflowHorizontal: "slide",
                    overflowVertical: "cropSlide"
                },
                r = {
                    name: "bottom",
                    anchorPoint: {
                        x: .5,
                        y: 1
                    },
                    contentPoint: {
                        x: .5,
                        y: 0
                    },
                    overflowHorizontal: "slide",
                    overflowVertical: "cropSlide"
                },
                a = {
                    name: "top-left",
                    rtlName: "top-right",
                    anchorPoint: {
                        x: 0,
                        y: 0
                    },
                    contentPoint: {
                        x: 0,
                        y: 1
                    },
                    overflowHorizontal: "slide",
                    overflowVertical: "cropSlide"
                },
                s = {
                    name: "top-right",
                    rtlName: "top-left",
                    anchorPoint: {
                        x: 1,
                        y: 0
                    },
                    contentPoint: {
                        x: 1,
                        y: 1
                    },
                    overflowHorizontal: "slide",
                    overflowVertical: "cropSlide"
                },
                c = {
                    name: "top",
                    anchorPoint: {
                        x: .5,
                        y: 0
                    },
                    contentPoint: {
                        x: .5,
                        y: 1
                    },
                    overflowHorizontal: "slide",
                    overflowVertical: "cropSlide"
                },
                l = {
                    name: "right-top",
                    rtlName: "left-top",
                    anchorPoint: {
                        x: 1,
                        y: 0
                    },
                    contentPoint: {
                        x: 0,
                        y: 0
                    },
                    overflowHorizontal: "cropSlide",
                    overflowVertical: "slide"
                },
                d = {
                    name: "right-bottom",
                    rtlName: "left-bottom",
                    anchorPoint: {
                        x: 1,
                        y: 1
                    },
                    contentPoint: {
                        x: 0,
                        y: 1
                    },
                    overflowHorizontal: "cropSlide",
                    overflowVertical: "slide"
                },
                h = {
                    name: "right",
                    rtlName: "left",
                    anchorPoint: {
                        x: 1,
                        y: .5
                    },
                    contentPoint: {
                        x: 0,
                        y: .5
                    },
                    overflowHorizontal: "cropSlide",
                    overflowVertical: "slide"
                },
                u = {
                    name: "left-top",
                    rtlName: "right-top",
                    anchorPoint: {
                        x: 0,
                        y: 0
                    },
                    contentPoint: {
                        x: 1,
                        y: 0
                    },
                    overflowHorizontal: "cropSlide",
                    overflowVertical: "slide"
                },
                f = {
                    name: "left-bottom",
                    rtlName: "right-bottom",
                    anchorPoint: {
                        x: 0,
                        y: 1
                    },
                    contentPoint: {
                        x: 1,
                        y: 1
                    },
                    overflowHorizontal: "cropSlide",
                    overflowVertical: "slide"
                },
                p = {
                    name: "left",
                    rtlName: "right",
                    anchorPoint: {
                        x: 0,
                        y: .5
                    },
                    contentPoint: {
                        x: 1,
                        y: .5
                    },
                    overflowHorizontal: "cropSlide",
                    overflowVertical: "slide"
                }
        },
        773603(t, e, o) {
            function n(t) {
                return (e, o) => (window.addEventListener(t, e, o), () => {
                    window.removeEventListener(t, e, o)
                })
            }
            o.d(e, {
                windowEvent: () => n
            })
        },
        256416(t, e, o) {
            o.d(e, {
                useCloseRepositionOnScrollOutside: () => d
            });
            var n = o(779474),
                i = o(681344),
                r = o(139081),
                a = o(773603),
                s = o(583069),
                c = o(990443);
            const l = (0, a.windowEvent)("scroll");

            function d(t, e, o, a) {
                const d = (0, n.useMemo)(() => (0, i.createSignal)(), []),
                    h = (0, n.useCallback)(() => {
                        o(!1, r.ClosePopoverLevelsMode.CurrentLevel)
                    }, [o]);
                return function(t, e, o) {
                    (0, s.useConditionalEffect)(t, () => l(t => {
                        const n = o.current;
                        if (!n) return;
                        const i = t.target;
                        i && ((0, c.isElementContainsElementThroughPortals)(n, i) || (0, c.isElementContainsElementThroughPortals)(i, n) && e())
                    }, !0), [e, o])
                }(t, e ? h : d.fire, a), d
            }
        },
        30482(t, e, o) {
            o.d(e, {
                useWindowResizeTrigger: () => s
            });
            var n = o(779474),
                i = o(681344),
                r = o(583069);

            function a(t, e, o) {
                const a = (0, n.useMemo)(() => (0, i.createSignal)(), []);
                return (0, r.useConditionalEffect)(t, () => (window.addEventListener(e, a.fire, o), () => {
                    window.removeEventListener(e, a.fire, o)
                }), [a]), a
            }
            const s = (t = !0) => a(t, "resize", !0)
        },
        583069(t, e, o) {
            o.d(e, {
                useConditionalEffect: () => i
            });
            var n = o(779474);

            function i(t, e, o) {
                (0, n.useEffect)(() => {
                    if (t) return e()
                }, [...o, t])
            }
        },
        323084(t, e, o) {
            o.d(e, {
                useTriggersToKey: () => r
            });
            var n = o(779474),
                i = o(127369);

            function r(t) {
                const [e, o] = (0, n.useState)(() => Symbol());
                return (0, n.useLayoutEffect)(() => {
                    const e = t.map(t => {
                        const e = () => {
                            o(Symbol())
                        };
                        return t.subscribe(e), () => t.unsubscribe(e)
                    });
                    return (0, i.forkFn)(...e)
                }, [...t]), e
            }
        },
        5151(t, e, o) {
            o.d(e, {
                Portal: () => d,
                PortalContext: () => h
            });
            var n = o(413274),
                i = o(779474),
                r = o(214041),
                a = o(528761),
                s = o(375605),
                c = o(435920),
                l = o(128163);
            class d extends i.PureComponent {
                componentWillUnmount() {
                    this._manager().removeWindow(this._uuid)
                }
                render() {
                    const t = this._manager().ensureWindow(this._uuid, this.props.layerOptions);
                    t.style.top = this.props.top || "", t.style.bottom = this.props.bottom || "", t.style.left = this.props.left || "", t.style.right = this.props.right || "", t.style.pointerEvents = this.props.pointerEvents || "";
                    const e = this.props.className;
                    return e && ("string" == typeof e ? t.classList.add(e) : t.classList.add(...e)), this.props.shouldTrapFocus && !t.hasAttribute(c.FOCUS_TRAP_DATA_ATTRIBUTE) && t.setAttribute(c.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && t.setAttribute("aria-hidden", "true"), r.createPortal((0, n.jsx)(h.Provider, {
                        value: this,
                        children: this.props.children
                    }), t)
                }
                moveToTop() {
                    this._manager().moveToTop(this._uuid)
                }
                _manager() {
                    return null === this.context ? (0, s.getRootOverlapManager)() : this.context
                }
                constructor(...t) {
                    super(...t), this._uuid = (0, a.nanoid)()
                }
            }
            d.contextType = l.SlotContext;
            const h = i.createContext(null)
        },
        128163(t, e, o) {
            o.d(e, {
                Slot: () => r,
                SlotContext: () => a
            });
            var n = o(413274),
                i = o(779474);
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
            const a = i.createContext(null)
        },
        77080(t, e, o) {
            o.d(e, {
                TooltipStateless: () => N
            });
            var n = o(413274),
                i = o(779474),
                r = o(814624),
                a = o(217325),
                s = o(30482),
                c = o(80153),
                l = o(789702),
                d = o(668806),
                h = o(914487),
                u = o.n(h),
                f = o(426669),
                p = o(825055);
            const m = {
                    floatingArrow: "floatingArrow-c1OsHPtY",
                    bottom: "bottom-c1OsHPtY",
                    "bottom-left": "bottom-left-c1OsHPtY",
                    "bottom-right": "bottom-right-c1OsHPtY",
                    top: "top-c1OsHPtY",
                    "top-left": "top-left-c1OsHPtY",
                    "top-right": "top-right-c1OsHPtY",
                    left: "left-c1OsHPtY",
                    "left-top": "left-top-c1OsHPtY",
                    "left-bottom": "left-bottom-c1OsHPtY",
                    right: "right-c1OsHPtY",
                    "right-top": "right-top-c1OsHPtY",
                    "right-bottom": "right-bottom-c1OsHPtY"
                },
                P = ({
                    placement: t,
                    ...e
                }) => (0, n.jsx)("div", {
                    className: u()(m.floatingArrow, t && m[t]),
                    ...e
                });
            var x = o(736537);
            const g = {
                endSlotWrapper: "endSlotWrapper-HyNjHSDW",
                divider: "divider-HyNjHSDW",
                endSlotContent: "endSlotContent-HyNjHSDW",
                tooltipBaseWrapper: "tooltipBaseWrapper-HyNjHSDW",
                transparent: "transparent-HyNjHSDW",
                opaque: "opaque-HyNjHSDW",
                disableInteractive: "disableInteractive-HyNjHSDW",
                tooltipBase: "tooltipBase-HyNjHSDW",
                contentWrapper: "contentWrapper-HyNjHSDW",
                content: "content-HyNjHSDW"
            };

            function v({
                content: t,
                isRtl: e
            }) {
                return (0, n.jsxs)("span", {
                    className: u()(g.endSlotWrapper, e && g.endSlotRtl),
                    children: [(0, n.jsx)(f.Divider, {
                        className: g.divider,
                        orientation: p.DividerOrientation.Vertical,
                        type: p.DividerType.Secondary,
                        size: p.DividerSize.XSmall
                    }), (0, n.jsx)("span", {
                        className: u()(g.endSlotContent, e && g.endSlotContentRtl),
                        children: t
                    })]
                })
            }

            function T({
                id: t,
                content: e,
                endSlot: o,
                hasArrow: i = !0,
                isRtl: r = !1,
                placement: a = x.TooltipPlacements.Top,
                disableInteractive: s = !1,
                transparent: c,
                ...l
            }) {
                return (0, n.jsxs)("div", {
                    id: t,
                    role: "tooltip",
                    className: u()(g.tooltipBaseWrapper, s && g.disableInteractive, c ? g.transparent : g.opaque),
                    children: [i && (0, n.jsx)(P, { ...l,
                        placement: a
                    }), (0, n.jsx)("div", {
                        className: g.tooltipBase,
                        children: (0, n.jsxs)("div", {
                            className: u()(g.contentWrapper, r && g.contentRtl),
                            children: [(0, n.jsx)("div", {
                                className: g.content,
                                children: e
                            }), o && (0, n.jsx)(v, {
                                content: o,
                                isRtl: r
                            })]
                        })
                    })]
                })
            }
            var _ = o(256416);
            const w = "tooltipStateless-kws5qedW";

            function E(t) {
                return [{ ...t,
                    overflowHorizontal: {
                        kind: "slideOverflow",
                        anchorSafeSpace: 8,
                        positionerSafeSpace: 14
                    },
                    overflowVertical: "keepNonFitting"
                }]
            }

            function y(t) {
                return [{ ...t,
                    overflowHorizontal: "keepNonFitting",
                    overflowVertical: {
                        kind: "slideOverflow",
                        anchorSafeSpace: 8,
                        positionerSafeSpace: 12
                    }
                }]
            }
            const S = {
                    "bottom-left": E(r.PLACEMENT_BOTTOM_ALIGN_LEFT),
                    bottom: E(r.PLACEMENT_BOTTOM_ALIGN_CENTER),
                    "bottom-right": E(r.PLACEMENT_BOTTOM_ALIGN_RIGHT),
                    "top-left": E(r.PLACEMENT_TOP_ALIGN_LEFT),
                    top: E(r.PLACEMENT_TOP_ALIGN_CENTER),
                    "top-right": E(r.PLACEMENT_TOP_ALIGN_RIGHT),
                    "right-top": y(r.PLACEMENT_RIGHT_ALIGN_TOP),
                    right: y(r.PLACEMENT_RIGHT_ALIGN_CENTER),
                    "right-bottom": y(r.PLACEMENT_RIGHT_ALIGN_BOTTOM),
                    "left-top": y(r.PLACEMENT_LEFT_ALIGN_TOP),
                    left: y(r.PLACEMENT_LEFT_ALIGN_CENTER),
                    "left-bottom": y(r.PLACEMENT_LEFT_ALIGN_BOTTOM)
                },
                N = (0, a.ignoreOnSSR)(function(t) {
                    const {
                        anchor: e,
                        open: o,
                        id: r,
                        content: a,
                        endSlot: h,
                        hasArrow: u = !0,
                        isRtl: f = !1,
                        onClose: p,
                        placement: m = b,
                        offset: P = 0,
                        closeOnScrollOutside: x = !1,
                        disableInteractive: g,
                        dataQaId: v,
                        getRootRect: E,
                        forceDisableTransparency: y
                    } = t, [N, C] = (0, i.useState)(!y), A = u ? 4 : P, L = (0, d.useFunctionalRefObject)((0, i.useRef)(null)), O = (0, i.useMemo)(() => ((t, e) => (Array.isArray(t) ? t : [t]).flatMap(t => ((t, e) => t.map(t => {
                        const o = {
                            top: {
                                x: 0,
                                y: -e
                            },
                            right: {
                                x: e,
                                y: 0
                            },
                            bottom: {
                                x: 0,
                                y: e
                            },
                            left: {
                                x: -e,
                                y: 0
                            }
                        };
                        return t.name ? .split("-")[0] ? { ...t,
                            offset: o[t.name.split("-")[0]]
                        } : t
                    }))(S[t], e)))(m, A), [A, m]), [M, R] = i.useState(void 0), I = (0, i.useCallback)(t => {
                        M ? .name !== t ? .name && o && (R(t), C(!1))
                    }, [o, M ? .name]);
                    (0, i.useEffect)(() => {
                        o || (R(void 0), C(!0))
                    }, [o]);
                    const H = (0, s.useWindowResizeTrigger)(o),
                        F = (0, _.useCloseRepositionOnScrollOutside)(o, x, p, e),
                        W = (0, i.useMemo)(() => [H, F], [F, H]),
                        z = (0, l.useRefRect)(e, o, W);
                    if (!z) return null;
                    return (0, n.jsx)(c.RectanglePositioner, {
                        placementRules: O,
                        isOpen: o,
                        width: [],
                        height: [],
                        anchoredAt: z,
                        isRtl: f,
                        refObjectToContentWrapperElement: L,
                        onPlacementRuleSelected: I,
                        dataQaId: v,
                        getRootRect: E,
                        anchorPositionerCardAppearanceClassname: w,
                        children: (0, n.jsx)(T, {
                            id: r,
                            content: a,
                            endSlot: h,
                            hasArrow: u,
                            isRtl: f,
                            placement: M ? .name,
                            disableInteractive: g,
                            transparent: N
                        })
                    })
                }),
                b = [x.TooltipPlacements.Top, x.TooltipPlacements.Bottom, x.TooltipPlacements.Left, x.TooltipPlacements.Right]
        },
        736537(t, e, o) {
            o.d(e, {
                TooltipPlacements: () => n
            });
            var n = function(t) {
                return t.TopLeft = "top-left", t.Top = "top", t.TopRight = "top-right", t.BottomLeft = "bottom-left", t.Bottom = "bottom", t.BottomRight = "bottom-right", t.RightTop = "right-top", t.Right = "right", t.RightBottom = "right-bottom", t.LeftTop = "left-top", t.Left = "left", t.LeftBottom = "left-bottom", t
            }({})
        },
        952065(t, e, o) {
            o.d(e, {
                useTooltipState: () => r
            });
            var n = o(779474);

            function i(t) {
                void 0 !== t.current && (clearTimeout(t.current), t.current = void 0)
            }

            function r(t) {
                const {
                    openDelay: e = 0,
                    closeDelay: o = 0
                } = t, [r, a] = (0, n.useState)(!1), s = (0, n.useRef)(), c = (0, n.useCallback)(t => {
                    i(s);
                    const n = t ? e : o;
                    n > 0 ? s.current = window.setTimeout(() => {
                        a(t), s.current = void 0
                    }, n) : a(t)
                }, [e, o]), l = (0, n.useCallback)(() => c(!0), [c]), d = (0, n.useCallback)(() => c(!1), [c]), h = (0, n.useCallback)(() => c(!r), [r, c]), u = (0, n.useCallback)(() => {
                    i(s), a(!0)
                }, []), f = (0, n.useCallback)(() => {
                    i(s), a(!1)
                }, []);
                return (0, n.useEffect)(() => () => {
                    i(s)
                }, []), {
                    visible: r,
                    open: l,
                    close: d,
                    toggle: h,
                    openInstantly: u,
                    closeInstantly: f
                }
            }
        },
        127369(t, e, o) {
            function n(...t) {
                return (...e) => {
                    t.forEach(t => t ? .(...e))
                }
            }
            o.d(e, {
                forkFn: () => n
            })
        },
        217325(t, e, o) {
            o.d(e, {
                ignoreOnSSR: () => r
            });
            var n = o(413274),
                i = (o(779474), o(297018));

            function r(t) {
                return e => (0, i.useIsNonFirstRender)() ? (0, n.jsx)(t, { ...e
                }) : null
            }
        },
        375605(t, e, o) {
            o.d(e, {
                OverlapManager: () => a,
                getRootOverlapManager: () => c
            });
            var n = o(435920),
                i = o(826408);
            class r {
                add(t) {
                    this._storage.push(t)
                }
                remove(t) {
                    this._storage = this._storage.filter(e => t !== e)
                }
                has(t) {
                    return this._storage.includes(t)
                }
                getItems() {
                    return this._storage
                }
                constructor() {
                    this._storage = []
                }
            }
            class a {
                setContainer(t) {
                    const e = this._container,
                        o = null === t ? this._document.createDocumentFragment() : t;
                    ! function(t, e) {
                        Array.from(t.childNodes).forEach(t => {
                            t.nodeType === Node.ELEMENT_NODE && e.appendChild(t)
                        })
                    }(e, o), this._container = o
                }
                registerWindow(t) {
                    this._storage.has(t) || this._storage.add(t)
                }
                ensureWindow(t, e = {
                    position: "fixed",
                    direction: "normal"
                }) {
                    const o = this._windows.get(t);
                    if (void 0 !== o) return o;
                    this.registerWindow(t);
                    const n = this._document.createElement("div");
                    if (n.style.position = e.position, n.style.zIndex = this._index.toString(), n.dataset.id = t, void 0 !== e.index) {
                        const t = this._container.childNodes.length;
                        if (e.index >= t) this._container.appendChild(n);
                        else if (e.index <= 0) this._container.insertBefore(n, this._container.firstChild);
                        else {
                            const t = this._container.childNodes[e.index];
                            this._container.insertBefore(n, t)
                        }
                    } else "reverse" === e.direction ? this._container.insertBefore(n, this._container.firstChild) : this._container.appendChild(n);
                    return this._windows.set(t, n), ++this._index, n
                }
                unregisterWindow(t) {
                    this._storage.remove(t);
                    const e = this._windows.get(t);
                    void 0 !== e && (null !== e.parentElement && e.parentElement.removeChild(e), this._windows.delete(t))
                }
                getZindex(t) {
                    const e = this.ensureWindow(t);
                    return parseInt(e.style.zIndex || "0")
                }
                moveLastWindowToTop() {
                    const t = this._storage.getItems(),
                        e = t[t.length - 1];
                    e && this.moveToTop(e)
                }
                moveToTop(t) {
                    if (this.getZindex(t) !== this._index) {
                        const e = this.ensureWindow(t);
                        this._windows.forEach((t, o) => {
                            t.hasAttribute(n.FOCUS_TRAP_DATA_ATTRIBUTE) && t.setAttribute(n.FOCUS_TRAP_DATA_ATTRIBUTE, t === e ? "true" : "false")
                        }), e.style.zIndex = (++this._index).toString()
                    }
                }
                removeWindow(t) {
                    this.unregisterWindow(t)
                }
                constructor(t = document) {
                    this._storage = new r, this._windows = new Map, this._index = 0, this._document = t, this._container = t.createDocumentFragment()
                }
            }
            const s = new WeakMap;

            function c(t = document) {
                const e = t.getElementById("overlap-manager-root");
                if (null !== e) return (0, i.ensureDefined)(s.get(e)); {
                    const e = new a(t),
                        o = function(t) {
                            const e = t.createElement("div");
                            return e.style.position = "absolute", e.style.zIndex = 150..toString(), e.style.top = "0px", e.style.left = "0px", e.id = "overlap-manager-root", e.dataset.qaId = "overlap-manager-root", e
                        }(t);
                    return s.set(o, e), e.setContainer(o), t.body.appendChild(o), e
                }
            }
        },
        681344(t, e, o) {
            function n() {
                const t = new Set;
                return {
                    subscribe: e => {
                        t.add(e)
                    },
                    unsubscribe: e => {
                        t.delete(e)
                    },
                    fire: () => {
                        t.forEach(t => t())
                    }
                }
            }
            o.d(e, {
                createSignal: () => n
            })
        },
        166114(t, e, o) {
            function n(t) {
                return void 0 !== t && isFinite(t) ? `${t}px` : void 0
            }
            o.d(e, {
                px: () => n
            })
        }
    }
]);