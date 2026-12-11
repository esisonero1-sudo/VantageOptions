(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [13496], {
        881721(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            const o = {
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
                default: () => o
            });
            const o = {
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
        475133(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            const o = {
                dialog: "dialog-GHUH6_1X",
                motionEnter: "motionEnter-GHUH6_1X",
                motionFadeIn: "motionFadeIn-GHUH6_1X",
                rounded: "rounded-GHUH6_1X",
                borderLarge: "borderLarge-GHUH6_1X",
                shadowed: "shadowed-GHUH6_1X",
                fullscreen: "fullscreen-GHUH6_1X",
                darker: "darker-GHUH6_1X",
                glass: "glass-GHUH6_1X",
                backdrop: "backdrop-GHUH6_1X"
            }
        },
        12031(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            const o = {
                default: "default-GZLykNQP",
                danger: "danger-GZLykNQP",
                warning: "warning-GZLykNQP",
                success: "success-GZLykNQP",
                neutral: "neutral-GZLykNQP",
                "neutral-light": "neutral-light-GZLykNQP",
                small: "small-GZLykNQP",
                medium: "medium-GZLykNQP",
                large: "large-GZLykNQP",
                iconWrapper: "iconWrapper-GZLykNQP",
                icon: "icon-GZLykNQP"
            }
        },
        321079(e, t, n) {
            "use strict";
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
        846511(e, t, n) {
            "use strict";
            n.d(t, {
                TVAppContextProvider: () => c
            });
            var o = n(413274),
                i = n(779474),
                r = n(965735),
                s = n(429142),
                a = n(897222);
            const l = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function c(e) {
                const [t] = (0, i.useState)({
                    isOnMobileAppPage: e => (0, a.isOnMobileAppPage)(l[e]),
                    isRtl: (0, r.isRtl)(),
                    locale: window.locale,
                    renderMode: e.renderMode ? ? "legacy"
                });
                return (0, o.jsx)(s.AppContext.Provider, {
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
                i = (n(779474), n(214041)),
                r = n(979682),
                s = n(846511);

            function a(e, t, n = "legacy") {
                const a = (0, o.jsx)(s.TVAppContextProvider, {
                    renderMode: n,
                    children: e
                });
                if ("modern" === n) {
                    const e = (0, r.createRoot)(t);
                    return e.render(a), {
                        render(t) {
                            e.render((0, o.jsx)(s.TVAppContextProvider, {
                                renderMode: n,
                                children: t
                            }))
                        },
                        unmount() {
                            e.unmount()
                        }
                    }
                }
                return i.render(a, t), {
                    render(e) {
                        i.render((0, o.jsx)(s.TVAppContextProvider, {
                            renderMode: n,
                            children: e
                        }), t)
                    },
                    unmount() {
                        i.unmountComponentAtNode(t)
                    }
                }
            }
        },
        482514(e, t, n) {
            "use strict";
            n.d(t, {
                useWatchedValueReadonly: () => r
            });
            var o = n(779474),
                i = n(921261);
            const r = (e, t = !1, n = []) => {
                const r = "watchedValue" in e ? e.watchedValue : void 0,
                    s = "defaultValue" in e ? e.defaultValue : e.watchedValue.value(),
                    [a, l] = (0, o.useState)(r ? r.value() : s);
                return (t ? i.useIsomorphicLayoutEffect : o.useEffect)(() => {
                    if (r) {
                        l(r.value());
                        const e = e => l(e);
                        return r.subscribe(e), () => r.unsubscribe(e)
                    }
                    return () => {}
                }, [r, ...n]), a
            }
        },
        256545(e, t, n) {
            "use strict";
            n.d(t, {
                PopupMenuDisclosureView: () => d
            });
            var o = n(413274),
                i = n(779474),
                r = n(809436),
                s = n(737769),
                a = n(826408);
            const l = {
                x: 0,
                y: 0
            };

            function c(e, t, n) {
                return (0, i.useCallback)(() => function(e, t, {
                    x: n = l.x,
                    y: o = l.y
                } = l) {
                    const i = (0, a.ensureNotNull)(e).getBoundingClientRect(),
                        r = {
                            x: i.left + n,
                            y: i.top + i.height + o,
                            indentFromWindow: {
                                top: 4,
                                bottom: 4,
                                left: 4,
                                right: 4
                            }
                        };
                    return t && (r.overrideWidth = i.width), r
                }(e.current, t, n), [e, t])
            }
            const u = parseInt(r["size-header-height"]);

            function d(e) {
                const {
                    button: t,
                    popupChildren: n,
                    buttonRef: i,
                    listboxId: r,
                    listboxClassName: a,
                    listboxTabIndex: l,
                    matchButtonAndListboxWidths: d,
                    isOpened: h,
                    scrollWrapReference: f,
                    listboxReference: p,
                    onClose: g,
                    onOpen: m,
                    onListboxFocus: v,
                    onListboxBlur: b,
                    onListboxKeyDown: x,
                    listboxAria: C,
                    repositionOnScroll: _ = !0,
                    closeOnHeaderOverlap: y = !1,
                    popupPositionCorrection: w = {
                        x: 0,
                        y: 0
                    },
                    popupPosition: I,
                    dataQaId: M
                } = e, S = c(i, d, w), k = y ? u : 0;
                return (0, o.jsxs)(o.Fragment, {
                    children: [t, (0, o.jsx)(s.PopupMenu, { ...C,
                        dataQaId: M,
                        id: r,
                        className: a,
                        tabIndex: l,
                        isOpened: h,
                        position: I || S,
                        repositionOnScroll: _,
                        onClose: g,
                        onOpen: m,
                        doNotCloseOn: i.current,
                        reference: p,
                        scrollWrapReference: f,
                        onFocus: v,
                        onBlur: b,
                        onKeyDown: x,
                        closeOnScrollOutsideOffset: k,
                        children: n
                    })]
                })
            }
        },
        850967(e, t, n) {
            "use strict";
            n.d(t, {
                Button: () => a
            });
            var o = n(413274),
                i = (n(779474), n(157101)),
                r = n(340226);

            function s(e) {
                const {
                    intent: t,
                    size: n,
                    appearance: o,
                    useFullWidth: i,
                    icon: s,
                    ...a
                } = e;
                return { ...a,
                    color: (0, r.getColorByIntent)(t),
                    size: (0, r.convertSize)(n),
                    variant: (0, r.getVariantByAppearance)(o),
                    stretch: i
                }
            }

            function a(e) {
                return (0, o.jsx)(i.SquareButton, { ...s(e)
                })
            }
        },
        509482(e, t, n) {
            "use strict";
            n.d(t, {
                TextButtonContent: () => v,
                getTextButtonClasses: () => g
            });
            var o = n(413274),
                i = n(779474),
                r = n(914487),
                s = n.n(r),
                a = n(867481),
                l = n(158343),
                c = n(144797),
                u = n(194648),
                d = n.n(u),
                h = n(9351),
                f = n.n(h),
                p = n(881721);
            const g = e => {
                    const t = (0,
                            i.useContext)(c.CustomBehaviourContext),
                        {
                            className: n,
                            isSelected: o,
                            isDimmed: r,
                            isHovered: a,
                            size: u = l.ButtonSize.Medium,
                            color: d,
                            startIcon: h,
                            endIcon: f,
                            showCaret: g,
                            enableActiveStateStyles: m = t.enableActiveStateStyles,
                            typography: v,
                            iconOnly: b,
                            isLink: x = !1,
                            isActivated: C
                        } = e;
                    return s()(n, p.default.textButton, x && p.default.link, o && p.default.selected, r && p.default.dimmed, a && p.default.hovered, p.default[d], p.default[u], h && p.default.withStartIcon, b && p.default.iconOnly, (g || f) && p.default.withEndIcon, !m && p.default.disableActiveStateStyles, v && p.default[v], C && p.default.activated)
                },
                m = e => {
                    const t = e.size === l.ButtonSize.XSmall ? d() : f();
                    return (0, o.jsx)(a.Icon, { ...e.showCaret ? void 0 : e.endIconAriaAttrs,
                        className: s()(p.default["end-icon"], e.showCaret && p.default.caret),
                        icon: e.showCaret ? t : e.endIcon
                    })
                };

            function v(e) {
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)("span", {
                        className: s()(p.default.background, e.statesWithoutBg && p.default["states-without-bg"])
                    }), e.startIcon && (0, o.jsx)(a.Icon, { ...e.startIconAriaAttrs,
                        className: p.default["start-icon"],
                        icon: e.startIcon
                    }), (0, o.jsx)("span", {
                        className: p.default.content,
                        children: e.children
                    }), (e.endIcon || e.showCaret) && m(e)]
                })
            }
        },
        665347(e, t, n) {
            "use strict";
            n.d(t, {
                TextButton: () => s
            });
            var o = n(413274),
                i = (n(779474), n(715639)),
                r = n(509482);

            function s(e) {
                const {
                    reference: t,
                    className: n,
                    isSelected: s,
                    isHovered: a,
                    isDimmed: l,
                    children: c,
                    startIcon: u,
                    startIconAriaAttrs: d,
                    showCaret: h,
                    color: f,
                    endIcon: p,
                    endIconAriaAttrs: g,
                    size: m,
                    typography: v,
                    iconOnly: b,
                    statesWithoutBg: x,
                    isActivated: C,
                    dataQaId: _,
                    ariaLabel: y,
                    name: w,
                    value: I,
                    autoFocus: M,
                    type: S,
                    disabled: k,
                    id: E,
                    title: A,
                    tabIndex: D,
                    role: F,
                    style: N,
                    onClick: T,
                    onKeyDown: H,
                    onFocus: O,
                    onBlur: L,
                    onMouseOver: B,
                    onMouseOut: R,
                    onTouchEnd: P,
                    onTouchStart: W,
                    ...G
                } = e;
                return (0, o.jsx)("button", {
                    "data-qa-id": _,
                    "aria-label": y,
                    ...(0, i.filterAriaProps)(G),
                    ...(0, i.filterDataProps)(G),
                    className: (0, r.getTextButtonClasses)({
                        className: n,
                        isSelected: s,
                        isHovered: a,
                        startIcon: u,
                        showCaret: h,
                        endIcon: p,
                        color: f,
                        size: m,
                        typography: v,
                        iconOnly: b,
                        isDimmed: l,
                        isActivated: C
                    }),
                    name: w,
                    value: I,
                    autoFocus: M,
                    type: S,
                    disabled: k,
                    id: E,
                    title: A,
                    tabIndex: D,
                    role: F,
                    style: N,
                    onClick: T,
                    onKeyDown: H,
                    onFocus: O,
                    onBlur: L,
                    onMouseOver: B,
                    onMouseOut: R,
                    onTouchEnd: P,
                    onTouchStart: W,
                    ref: t,
                    children: (0, o.jsx)(r.TextButtonContent, {
                        showCaret: h,
                        size: m,
                        startIcon: u,
                        startIconAriaAttrs: { ...d
                        },
                        endIcon: p,
                        endIconAriaAttrs: { ...g
                        },
                        statesWithoutBg: x,
                        children: c
                    })
                })
            }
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
                i = (n(779474), n(914487)),
                r = n.n(i),
                s = n(884554);

            function a(e) {
                const {
                    className: t,
                    children: n
                } = e;
                return (0, o.jsx)("span", {
                    className: r()(s.default["before-slot"], t),
                    children: n
                })
            }

            function l(e) {
                const {
                    className: t,
                    interactive: n = !0,
                    icon: i = !1,
                    children: a
                } = e;
                return (0, o.jsx)("span", {
                    className: r()(s.default["inner-slot"], n && s.default.interactive, i && s.default.icon, t),
                    children: a
                })
            }

            function c(e) {
                const {
                    className: t,
                    children: n
                } = e;
                return (0, o.jsx)("span", {
                    className: r()(s.default["inner-slot"], s.default["inner-middle-slot"], t),
                    children: n
                })
            }

            function u(e) {
                const {
                    className: t,
                    interactive: n = !0,
                    icon: i = !1,
                    children: a,
                    dataQaId: l
                } = e;
                return (0, o.jsx)("span", {
                    className: r()(s.default["inner-slot"], n && s.default.interactive, i && s.default.icon, t),
                    "data-qa-id": l,
                    children: a
                })
            }

            function d(e) {
                const {
                    className: t,
                    children: n,
                    dataQaId: i
                } = e;
                return (0, o.jsx)("span", {
                    className: r()(s.default["after-slot"], t),
                    "data-qa-id": i,
                    children: n
                })
            }
        },
        515517(e, t, n) {
            "use strict";
            n.d(t, {
                DragHandler: () => i
            });
            var o = n(265567);
            class i {
                destroy() {
                    null !== this._frame && cancelAnimationFrame(this._frame), this._header.removeEventListener("mousedown", this._onMouseDragStart), document.removeEventListener("mouseup", this._onMouseDragEnd), this._header.removeEventListener("touchstart", this._onTouchDragStart), this._header.removeEventListener("touchend", this._onTouchDragEnd), document.removeEventListener("mouseleave", this._onMouseDragEnd)
                }
                updateOptions(e) {
                    this._options = e
                }
                _dragStart(e) {
                    const t = this._dialog.getBoundingClientRect();
                    this._drag = {
                        startX: e.x,
                        startY: e.y,
                        finishX: e.x,
                        finishY: e.y,
                        dialogX: t.left,
                        dialogY: t.top
                    };
                    const n = Math.round(t.left),
                        o = Math.round(t.top);
                    this._dialog.style.transform = `translate(${n}px, ${o}px)`, this._options.onDragStart && this._options.onDragStart()
                }
                _dragMove(e) {
                    if (this._drag) {
                        if (this._drag.finishX = e.x, this._drag.finishY = e.y, null !== this._frame) return;
                        this._frame = requestAnimationFrame(() => {
                            if (this._drag) {
                                const t = e.x - this._drag.startX,
                                    n = e.y - this._drag.startY;
                                this._moveDialog(this._drag.dialogX + t, this._drag.dialogY + n)
                            }
                            this._frame = null
                        })
                    }
                }
                _moveDialog(e, t) {
                    const n = this._dialog.getBoundingClientRect(),
                        {
                            boundByScreen: i
                        } = this._options,
                        r = (0, o.clampSegment)(e, n.width, i ? 0 : -1 / 0, i ? window.innerWidth : 1 / 0),
                        s = (0, o.clampSegment)(t, n.height, i ? 0 : -1 / 0, i ? window.innerHeight : 1 / 0);
                    this._dialog.style.transform = `translate(${Math.round(r)}px, ${Math.round(s)}px)`
                }
                _isTargetNoDraggable(e) {
                    return e.target instanceof Element && null !== e.target.closest("[data-disable-drag]")
                }
                constructor(e, t, n = {
                    boundByScreen: !0
                }) {
                    this._drag = null, this._canBeTouchClick = !1, this._frame = null, this._onMouseDragStart = e => {
                        if (0 !== e.button || this._isTargetNoDraggable(e)) return;
                        e.preventDefault(), document.addEventListener("mousemove", this._onMouseDragMove), document.addEventListener("mouseup", this._onMouseDragEnd);
                        const t = (0, o.clampPosition)((0, o.positionFromMouseEvent)(e));
                        this._dragStart(t)
                    }, this._onTouchDragStart = e => {
                        if (this._isTargetNoDraggable(e)) return;
                        this._canBeTouchClick = !0, e.preventDefault(), this._header.addEventListener("touchmove", this._onTouchDragMove, {
                            passive: !1
                        });
                        const t = (0, o.clampPosition)((0, o.positionFromTouchEvent)(e));
                        this._dragStart(t)
                    }, this._onMouseDragEnd = e => {
                        e.target instanceof Node && this._header.contains(e.target) && e.preventDefault(), document.removeEventListener("mousemove", this._onMouseDragMove), document.removeEventListener("mouseup", this._onMouseDragEnd), this._onDragStop()
                    }, this._onTouchDragEnd = e => {
                        this._header.removeEventListener("touchmove", this._onTouchDragMove), this._onDragStop(), this._canBeTouchClick && (this._canBeTouchClick = !1, (0, o.simulateClick)(e.target))
                    }, this._onMouseDragMove = e => {
                        const t = (0, o.clampPosition)((0, o.positionFromMouseEvent)(e));
                        this._dragMove(t)
                    }, this._onTouchDragMove = e => {
                        this._canBeTouchClick = !1, e.preventDefault();
                        const t = (0, o.clampPosition)((0, o.positionFromTouchEvent)(e));
                        this._dragMove(t)
                    }, this._onDragStop = () => {
                        this._drag = null, this._options.onDragEnd && this._options.onDragEnd()
                    }, this._dialog = e, this._header = t, this._options = n, this._header.addEventListener("mousedown", this._onMouseDragStart), this._header.addEventListener("touchstart", this._onTouchDragStart), this._header.addEventListener("touchend", this._onTouchDragEnd)
                }
            }
        },
        231025(e, t, n) {
            "use strict";
            n.d(t, {
                ResizeHandler: () => r
            });
            var o = n(265567);
            const i = {
                vertical: 0,
                horizontal: 0
            };
            class r {
                updateOptions(e) {
                    this._guard = e.guard || i, this._calculateDialogPosition = e.calculateDialogPosition
                }
                setFullscreen(e) {
                    this._isFullscreen !== e && (this._isFullscreen = e, this.recalculateBounds())
                }
                centerAndFit() {
                    const e = this._calcAvailableWidth(),
                        t = this._calcDialogWidth();
                    e !== t || this._calculateDialogPosition || (this._dialog.style.width = t + "px");
                    const {
                        x: n,
                        y: o
                    } = this.getDialogsTopLeftCoordinates(), i = this._calcAvailableHeight(), r = this._calcDialogHeight();
                    if (i === r)
                        if (this._calculateDialogPosition) {
                            const {
                                left: e,
                                top: t
                            } = this._calculateDialogPosition(this._dialog, document.documentElement, this._guard);
                            this._dialog.style.transform = `translate(${Math.round(e)}px, ${Math.round(t)}px)`
                        } else this._dialog.style.height = r + "px";
                    this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.transform = `translate(${n}px, ${o}px)`
                }
                getDialogsTopLeftCoordinates() {
                    const {
                        clientWidth: e,
                        clientHeight: t
                    } = this._getClientDimensions(), n = e / 2 - this._calcDialogWidth() / 2, o = t / 2 - this._calcDialogHeight() / 2 + this._getTopOffset();
                    return {
                        x: Math.round(n),
                        y: Math.round(o)
                    }
                }
                recalculateBounds() {
                    const {
                        clientWidth: e,
                        clientHeight: t
                    } = this._getClientDimensions(), {
                        vertical: n,
                        horizontal: i
                    } = this._guard, r = this._calculateDialogPosition ? .(this._dialog, {
                        clientWidth: e,
                        clientHeight: t
                    }, {
                        vertical: n,
                        horizontal: i
                    });
                    if (this._isFullscreen) {
                        if (this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.width = "100%", this._dialog.style.height = "100%", this._dialog.style.transform = "none", r) {
                            const {
                                left: e,
                                top: t,
                                width: n,
                                height: o
                            } = r;
                            this._dialog.style.transform = `translate(${Math.round(e)}px, ${Math.round(t)}px)`, n && (this._dialog.style.width = `${n}px`, this._dialog.style.minWidth = "unset"), o && (this._dialog.style.height = `${o}px`, this._dialog.style.minHeight = "unset")
                        }
                    } else if (r) {
                        const {
                            left: e,
                            top: t
                        } = r;
                        this._dialog.style.transform = `translate(${Math.round(e)}px, ${Math.round(t)}px)`
                    } else {
                        this._dialog.style.width = this._initialWidth, this._dialog.style.height = "";
                        const r = e - 2 * i,
                            s = t - 2 * n;
                        let a = this._dialog.getBoundingClientRect();
                        r < a.width && (this._dialog.style.width = r + "px", a = this._dialog.getBoundingClientRect());
                        const l = (0, o.clampSegment)(a.left, a.width, i, e),
                            c = (0, o.clampSegment)(a.top, a.height, n, t);
                        this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.transform = `translate(${Math.round(l)}px, ${Math.round(c)}px)`, this._dialog.style.height = s < a.height ? s + "px" : this._initialHeight
                    }
                }
                destroy() {
                    window.removeEventListener("resize", this._handleResize),
                        null !== this._frame && (cancelAnimationFrame(this._frame), this._frame = null)
                }
                _getClientDimensions() {
                    return {
                        clientHeight: document.documentElement.clientHeight,
                        clientWidth: document.documentElement.clientWidth
                    }
                }
                _getTopOffset() {
                    return 0
                }
                _calcDialogWidth() {
                    const e = this._calcAvailableWidth();
                    return e < this._dialog.clientWidth ? e : this._dialog.clientWidth
                }
                _calcAvailableWidth() {
                    return this._getClientDimensions().clientWidth - 2 * this._guard.horizontal
                }
                _calcDialogHeight() {
                    const e = this._calcAvailableHeight();
                    return e < this._dialog.clientHeight ? e : this._dialog.clientHeight
                }
                _calcAvailableHeight() {
                    return this._getClientDimensions().clientHeight - 2 * this._guard.vertical
                }
                constructor(e, t) {
                    this._frame = null, this._isFullscreen = !1, this._handleResize = () => {
                        null === this._frame && (this._frame = requestAnimationFrame(() => {
                            this.recalculateBounds(), this._frame = null
                        }))
                    }, this._dialog = e, this._guard = t.guard || i, this._calculateDialogPosition = t.calculateDialogPosition, this._initialHeight = e.style.height, this._initialWidth = e.style.width, window.addEventListener("resize", this._handleResize)
                }
            }
        },
        265567(e, t, n) {
            "use strict";
            n.d(t, {
                clampPosition: () => s,
                clampSegment: () => r,
                findDefaultFocusableElement: () => u,
                positionFromMouseEvent: () => l,
                positionFromTouchEvent: () => c,
                simulateClick: () => a
            });
            var o = n(708718),
                i = n(342126);

            function r(e, t, n, o) {
                return e + t > o && (e = o - t), e < n && (e = n), e
            }

            function s(e) {
                return {
                    x: (0, o.clamp)(e.x, 20, document.documentElement.clientWidth - 20),
                    y: (0, o.clamp)(e.y, 20, window.innerHeight - 20)
                }
            }

            function a(e) {
                if (e instanceof SVGElement) {
                    const t = document.createEvent("SVGEvents");
                    t.initEvent("click", !0, !0), e.dispatchEvent(t)
                }
                e instanceof HTMLElement && e.click()
            }

            function l(e) {
                return {
                    x: e.clientX,
                    y: e.clientY
                }
            }

            function c(e) {
                return {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY
                }
            }

            function u(e) {
                const t = e.querySelector("[autofocus]:not([disabled])");
                if (t) return t;
                if (e.tabIndex >= 0) return e;
                const n = (0, i.getActiveElementSelectors)(),
                    o = Array.from(e.querySelectorAll(n)).filter((0, i.createScopedVisibleElementFilter)(e));
                let r = Number.NEGATIVE_INFINITY,
                    s = null;
                for (let e = 0; e < o.length; e++) {
                    const t = o[e],
                        n = t.getAttribute("tabindex");
                    if (null !== n) {
                        const e = parseInt(n, 10);
                        !isNaN(e) && e > r && (r = e, s = t)
                    }
                }
                return s
            }
        },
        426669(e, t, n) {
            "use strict";
            n.d(t, {
                Divider: () => l
            });
            var o = n(413274),
                i = (n(779474), n(914487)),
                r = n.n(i),
                s = n(825055);
            const a = {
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

            function l(e) {
                const {
                    className: t,
                    type: n = s.DividerType.Secondary,
                    size: i = s.DividerSize.Small,
                    orientation: l = s.DividerOrientation.Horizontal,
                    fitContent: c = !1
                } = e, u = r()(t, a.divider, a[`size-${i}`], a[`type-${n}`], a[`orientation-${l}`], c && a["fit-content"]);
                return (0, o.jsx)("hr", {
                    className: u,
                    "aria-orientation": l
                })
            }
        },
        825055(e, t, n) {
            "use strict";
            n.d(t, {
                DividerOrientation: () => r,
                DividerSize: () => o,
                DividerType: () => i
            });
            var o = function(e) {
                    return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e
                }({}),
                i = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e
                }({}),
                r = function(e) {
                    return e.Horizontal = "horizontal", e.Vertical = "vertical", e
                }({})
        },
        983311(e, t, n) {
            "use strict";
            n.d(t, {
                Dialog: () => h
            });
            var o = n(413274),
                i = n(779474),
                r = n(914487),
                s = n.n(r),
                a = n(128163),
                l = n(375605),
                c = n(715639),
                u = n(468382),
                d = n(475133);
            class h extends i.PureComponent {
                render() {
                    const {
                        rounded: e = !0,
                        borderSize: t = "small",
                        shadowed: n = !0,
                        fullscreen: r = !1,
                        darker: l = !1,
                        glass: h = !1,
                        className: f,
                        backdrop: p,
                        containerTabIndex: g = -1
                    } = this.props, m = h && !r, v = s()(f, d.default.dialog, e && d.default.rounded, e && ("large" === t || m) && d.default.borderLarge, n && !m && d.default.shadowed, r && d.default.fullscreen, l && !m && d.default.darker, m && d.default.glass), b = (0, c.filterDataProps)(this.props), x = this.props.style ? { ...this._createStyles(),
                        ...this.props.style
                    } : this._createStyles();
                    return (0, o.jsxs)(i.Fragment, {
                        children: [(0, o.jsxs)(a.SlotContext.Provider, {
                            value: this._manager,
                            children: [p && (0, o.jsx)("div", {
                                onClick: this.props.onClickBackdrop,
                                className: d.default.backdrop
                            }), (0, o.jsx)("div", { ...b,
                                className: v,
                                style: x,
                                ref: this.props.reference,
                                onFocus: this.props.onFocus,
                                onMouseDown: this.props.onMouseDown,
                                onMouseUp: this.props.onMouseUp,
                                onClick: this.props.onClick,
                                onKeyDown: this.props.onKeyDown,
                                tabIndex: g,
                                role: this.props.role,
                                "aria-label": this.props.containerAriaLabel,
                                "aria-labelledby": this.props["aria-labelledby"],
                                "aria-describedby": this.props["aria-describedby"],
                                "aria-modal": this.props["aria-modal"],
                                children: m ? (0, o.jsx)(u.GlassSurfaceContext.Provider, {
                                    value: !0,
                                    children: this.props.children
                                }) : this.props.children
                            })]
                        }), (0, o.jsx)(a.Slot, {
                            reference: this._handleSlot
                        })]
                    })
                }
                _createStyles() {
                    const {
                        bottom: e,
                        left: t,
                        width: n,
                        right: o,
                        top: i,
                        zIndex: r,
                        height: s
                    } = this.props;
                    return {
                        bottom: e,
                        left: t,
                        right: o,
                        top: i,
                        zIndex: r,
                        maxWidth: n,
                        height: s
                    }
                }
                constructor(...e) {
                    super(...e), this._manager = new l.OverlapManager, this._handleSlot = e => {
                        this._manager.setContainer(e)
                    }
                }
            }
        },
        69633(e, t, n) {
            "use strict";
            n.d(t, {
                CollapseDirection: () => o
            });
            var o = function(e) {
                return e.StartFirst = "start-first", e.EndFirst = "end-first", e
            }({})
        },
        915922(e, t, n) {
            "use strict";
            n.d(t, {
                useCollapsible: () => h
            });
            var o = n(779474),
                i = n(69633),
                r = n(814224),
                s = n(117429),
                a = n(628904),
                l = n(921261),
                c = n(580149);

            function u(e) {
                const {
                    itemsList: t,
                    getItemId: n,
                    calcVisibleAndHiddenItems: i,
                    shouldKeepItemVisible: u,
                    onMeasureCallback: h,
                    forceUpdate: f = !1
                } = e, [p, g] = (0, a.useRefsMap)(), m = (0, o.useRef)(null), v = (0, o.useRef)({
                    widthsMap: new Map,
                    containerWidth: 0,
                    moreButtonWidth: 0
                }), [b, x] = (0, o.useState)({
                    visible: t,
                    hidden: []
                }), C = (0, o.useMemo)(() => t.reduce((e, t, n) => (u(t) && e.push(n), e), []), [t, u]), _ = (0, o.useCallback)(() => {
                    if (v.current.containerWidth) {
                        const e = i(v.current, C);
                        (function(e, t) {
                            return !d(e.visible, t.visible) || !d(e.hidden, t.hidden)
                        })(b, e) && x(e)
                    }
                }, [v, x, b, C, i]), y = (0, o.useCallback)(() => {
                    v.current.moreButtonWidth = m.current ? (0, s.outerWidth)(m.current, !0) : 0;
                    const e = new Map(v.current.widthsMap);
                    for (const o of t) {
                        const t = n(o),
                            i = p.current.get(t);
                        if (i) {
                            const n = (0, s.outerWidth)(i, !0);
                            e.set(t, n)
                        }
                    }
                    v.current.widthsMap = e, h && h()
                }, [v, t, n, p, h]), w = (0, o.useRef)(null), I = (0, o.useCallback)(([e]) => {
                    e.contentRect.width !== v.current.containerWidth && (w.current && cancelAnimationFrame(w.current), v.current.containerWidth = e.contentRect.width, w.current = requestAnimationFrame(() => {
                        _()
                    }))
                }, [v, _]), M = (0, o.useRef)(null), S = (0, o.useCallback)(([e]) => {
                    M.current && cancelAnimationFrame(M.current), y(), M.current = requestAnimationFrame(() => {
                        _()
                    })
                }, [y, _]), k = (0, r.useResizeObserver)(S), E = (0, r.useResizeObserver)(I), A = (0, o.useRef)(null), D = (0, c.mergeRefs)([E, A]), F = (0, o.useRef)(t), N = (0, o.useRef)(!0), T = (0, o.useRef)([]);
                return (0, l.useIsomorphicLayoutEffect)(() => {
                    const e = v.current.widthsMap.size === t.length;
                    !f && !N.current && d(F.current, t) && d(T.current, C) && e || (y(), _(), N.current = !1, F.current = t, T.current = C)
                }, [t, C, f, y, _]), {
                    containerRefCallback: D,
                    moreButtonRef: m,
                    innerContainerRefCallback: k,
                    itemsRefs: p,
                    setItemRef: g,
                    hiddenItems: b.hidden,
                    visibleItems: b.visible,
                    itemsMeasurements: v
                }
            }

            function d(e, t) {
                return e.length === t.length && e.reduce((e, n, o) => e && n === t[o], !0)
            }

            function h(e, t, n, r = i.CollapseDirection.EndFirst) {
                const s = (0, o.useCallback)((n, o) => {
                    const s = e.map(e => n.widthsMap.get(t(e)) ? ? 0);
                    return function({
                        items: e,
                        containerWidth: t,
                        elementsWidths: n,
                        menuItemWidth: o,
                        keepVisible: r,
                        direction: s
                    }) {
                        const a = [...e],
                            l = [],
                            c = [];
                        let u = 0;
                        for (const e of n) u += e;
                        if (u <= t) return {
                            visible: a,
                            hidden: c
                        };
                        const d = [...n];
                        if (u = r.map(e => d[e]).reduce((e, t) => e + t, 0) + o, s === i.CollapseDirection.EndFirst)
                            for (let e = 0; e < a.length; e++) r.includes(e) ? l.push(a[e]) : (u += d[e], u <= t ? l.push(a[e]) : c.push(a[e]));
                        else
                            for (let e = a.length - 1; e >= 0; e--) r.includes(e) ? l.unshift(a[e]) : (u += d[e], u <= t ? l.unshift(a[e]) : c.unshift(a[e]));
                        return {
                            visible: l,
                            hidden: c
                        }
                    }({
                        items: e,
                        containerWidth: n.containerWidth,
                        elementsWidths: s,
                        menuItemWidth: n.moreButtonWidth,
                        keepVisible: o,
                        direction: r
                    })
                }, [e]);
                return u({
                    itemsList: e,
                    getItemId: t,
                    calcVisibleAndHiddenItems: s,
                    shouldKeepItemVisible: n
                })
            }
        },
        222216(e, t, n) {
            "use strict";
            n.d(t, {
                useDisclosure: () => c
            });
            var o = n(779474),
                i = n(826408),
                r = n(292788),
                s = n(55417),
                a = n(696896),
                l = n(308278);

            function c(e) {
                const {
                    id: t,
                    listboxId: n,
                    disabled: c,
                    buttonTabIndex: u = 0,
                    onFocus: d,
                    onBlur: h,
                    onClick: f
                } = e, [p, g] = (0, o.useState)(!1), [m, v] = (0, s.useFocus)(), b = m || p, x = n ? ? void 0 !== t ? (0, l.createDomId)(t, "listbox") : void 0, C = (0, o.useRef)(null), _ = (0, o.useCallback)(e => C.current ? .focus(e), [C]), y = (0, o.useRef)(null), w = (0, o.useCallback)(() => (0, i.ensureNotNull)(y.current).focus(), [y]), I = (0, o.useCallback)(() => g(!0), [g]), M = (0, o.useCallback)((e = !1, t = !1) => {
                    g(!1);
                    const {
                        activeElement: n
                    } = document;
                    n && (0, r.isTextEditingField)(n) || t || _({
                        preventScroll: e
                    })
                }, [g, _]), S = (0, o.useCallback)(() => {
                    p ? M() : I()
                }, [p, M, I]), k = c ? [] : [d, v.onFocus], E = c ? [] : [h, v.onBlur], A = c ? [] : [f, S], D = (0, a.createSafeMulticastEventHandler)(...k), F = (0, a.createSafeMulticastEventHandler)(...E), N = (0, a.createSafeMulticastEventHandler)(...A);
                return {
                    listboxId: x,
                    isOpened: p,
                    isFocused: b,
                    buttonTabIndex: c ? -1 : u,
                    listboxTabIndex: -1,
                    open: I,
                    close: M,
                    toggle: S,
                    onOpen: w,
                    buttonFocusBindings: {
                        onFocus: D,
                        onBlur: F
                    },
                    onButtonClick: N,
                    buttonRef: C,
                    listboxRef: y,
                    buttonAria: {
                        "aria-controls": p ? x : void 0,
                        "aria-expanded": p,
                        "aria-disabled": c
                    }
                }
            }
        },
        55417(e, t, n) {
            "use strict";
            n.d(t, {
                useFocus: () => i
            });
            var o = n(779474);

            function i(e, t) {
                const [n, i] = (0, o.useState)(!1);
                (0, o.useEffect)(() => {
                    t && n && i(!1)
                }, [t, n]);
                const r = {
                    onFocus: (0, o.useCallback)(function(t) {
                        void 0 !== e && e.current !== t.target || i(!0)
                    }, [e]),
                    onBlur: (0, o.useCallback)(function(t) {
                        void 0 !== e && e.current !== t.target || i(!1)
                    }, [e])
                };
                return [n, r]
            }
        },
        463114(e, t, n) {
            "use strict";
            n.d(t, {
                useKeepActiveItemIntoView: () => s
            });
            var o = n(779474),
                i = n(826408),
                r = n(192238);

            function s(e = {}) {
                const {
                    activeItem: t,
                    getKey: n,
                    ...s
                } = e, a = (0, o.useRef)(null), l = (0, o.useRef)(new Map), c = (0, r.useScrollIntoViewHelper)(a.current), u = (0, o.useCallback)(() => {
                    null !== c.current && null !== a.current && c.current.getContainer() !== a.current && c.current.setContainer(a.current)
                }, [c, a]), d = (0, o.useCallback)(e => {
                    a.current = e
                }, [a]), h = (0, o.useCallback)((e, t) => {
                    const o = n ? n(e) : e;
                    t ? l.current.set(o, t) : l.current.delete(o)
                }, [l, n]), f = (0, o.useCallback)((e, t) => {
                    if (!e) return;
                    const o = n ? n(e) : e,
                        r = l.current.get(o);
                    r && (u(), (0, i.ensureNotNull)(c.current).scrollTo(r, t))
                }, [l, c, n]);
                return (0, o.useEffect)(() => f(t, s), [f, t]), [d, h, f]
            }
        },
        669641(e, t, n) {
            "use strict";
            n.d(t, {
                useMobileTouchState: () => r
            });
            var o = n(779474),
                i = n(756067);

            function r() {
                const [e, t] = (0, o.useState)(!1);
                return (0, o.useEffect)(() => {
                    t(i.mobiletouch)
                }, []), e
            }
        },
        94316(e, t, n) {
            "use strict";
            n.d(t, {
                usePrevious: () => i
            });
            var o = n(779474);

            function i(e) {
                const t = (0, o.useRef)(null);
                return (0, o.useEffect)(() => {
                    t.current = e
                }, [e]), t.current
            }
        },
        814224(e, t, n) {
            "use strict";
            n.d(t, {
                useResizeObserver: () => s
            });
            var o = n(779474),
                i = n(921261),
                r = n(668806);

            function s(e, t = []) {
                const {
                    callback: n,
                    ref: s = null
                } = function(e) {
                    return "function" == typeof e ? {
                        callback: e
                    } : e
                }(e), a = (0, o.useRef)(null), l = (0, o.useRef)(n);
                l.current = n;
                const c = (0, r.useFunctionalRefObject)(s),
                    u = (0, o.useCallback)(e => {
                        c(e), null !== a.current && (a.current.disconnect(), null !== e && a.current.observe(e))
                    }, [c, a]);
                return (0, i.useIsomorphicLayoutEffect)(() => (a.current = new ResizeObserver((e, t) => {
                    l.current(e, t)
                }), c.current && u(c.current), () => {
                    a.current ? .disconnect()
                }), [c, ...t]), u
            }
        },
        359988(e, t, n) {
            "use strict";
            n.d(t, {
                useSafeMobileTouch: () => r
            });
            var o = n(779474),
                i = n(756067);

            function r() {
                const [e, t] = (0, o.useState)(!1);
                return (0, o.useEffect)(() => {
                    t(i.mobiletouch)
                }, []), e
            }
        },
        192238(e, t, n) {
            "use strict";
            n.d(t, {
                useScrollIntoViewHelper: () => s
            });
            var o = n(779474),
                i = n(826408),
                r = n(893084);

            function s(e) {
                const t = (0, o.useRef)(null);
                return (0, o.useEffect)(() => (t.current = new r.ScrollIntoViewHelper(e), () => (0, i.ensureNotNull)(t.current).destroy()), []), t
            }
        },
        406492(e, t, n) {
            "use strict";
            n.d(t, {
                useTabs: () => d
            });
            var o = n(779474),
                i = n(732630);
            var r = n(306895),
                s = n(696896),
                a = n(55417),
                l = n(463114),
                c = n(839537),
                u = n(669641);

            function d(e) {
                const {
                    id: t,
                    items: n,
                    orientation: d,
                    activationType: h = i.TabsActivationType.Manual,
                    disabled: f,
                    tablistLabelId: p,
                    tablistLabel: g,
                    focusOnHighlight: m = !0,
                    preventDefaultIfKeyboardActionHandled: v = !0,
                    stopPropagationIfKeyboardActionHandled: b = !1,
                    keyboardNavigationLoop: x = !0,
                    scrollIntoViewOptions: C,
                    isActive: _,
                    onActivate: y,
                    isCollapsed: w,
                    isRtl: I,
                    isDisclosureOpened: M,
                    isRadioGroup: S,
                    defaultKeyboardFocus: k,
                    focusableItemAttributes: E = {}
                } = e, A = (0, u.useMobileTouchState)(), D = M ? null : d || i.TabsOrientation.Horizontal, F = (0, o.useRef)(e.itemsRefs ? .current ? ? new Map), [N, T] = (0, o.useState)(), [H, O] = (0, a.useFocus)(), L = n.find(_), B = (0, o.useCallback)(e => e.id === N ? .id, [N]), R = (0, o.useCallback)(e => {
                    const t = F.current.get(e.id);
                    m && void 0 !== t && t !== document.activeElement && t.focus()
                }, [m]), P = (0, o.useRef)(), W = (0, o.useCallback)((e, t) => {
                    T(e), "number" == typeof t ? (clearTimeout(P.current), P.current = setTimeout(() => R(e), t)) : R(e)
                }, [T, R]), G = (0, o.useCallback)(e => {
                    f || e.disabled || (y(e), B(e) || W(e))
                }, [f, y, B, W]), z = (0, c.useTabsKeyboardNavigation)({
                    isRtl: I,
                    items: n,
                    activationType: h,
                    preventDefaultIfHandled: v,
                    stopPropagationIfHandled: b,
                    loop: x,
                    onActivate: G,
                    isHighlighted: B,
                    onHighlight: W,
                    isCollapsed: w,
                    orientation: D
                });
                (0, o.useEffect)(() => {
                    A || void 0 !== L && T(L)
                }, [L, A]), (0, o.useEffect)(() => {
                    H || T(void 0)
                }, [H]), (0, o.useEffect)(() => () => clearTimeout(P.current), []);
                const V = C ? .additionalScroll ? ? 0,
                    [j, U] = (0, l.useKeepActiveItemIntoView)({ ...C,
                        visibilityDetectionOffsetInline: V + 24,
                        snapToMiddle: !0,
                        activeItem: N ? ? L,
                        getKey: (0, o.useCallback)(e => e.id, [])
                    }),
                    K = (0, o.useCallback)((e, t) => {
                        null !== t ? F.current.set(e.id, t) : F.current.delete(e.id), U(e, t)
                    }, [U]),
                    {
                        firstEdgeItemIndex: q,
                        lastEdgeItemIndex: $
                    } = function(e, t) {
                        let n, o;
                        for (let i = 0; i < e.length; i++) {
                            const r = e.length - (i + 1),
                                s = void 0 !== t && t(e[r]);
                            if (!e[i].disabled && void 0 === n && (n = i), !e[r].disabled && !s && void 0 === o && (o = r), void 0 !== n && void 0 !== o) break
                        }
                        return {
                            firstEdgeItemIndex: n,
                            lastEdgeItemIndex: o
                        }
                    }(n, w);
                return {
                    tabsBindings: n.map((e, t) => {
                        const n = B(e),
                            o = _(e),
                            s = e.disabled ? ? f ? ? !1,
                            a = H ? n : o,
                            l = H ? n : t === q || t === $,
                            c = k === i.DefaultKeyboardFocus.Edges ? l : a;
                        return { ...(0, r.getTabAttributes)(e.id, c, o, e.tabpanelId, s, S, e["aria-label"], E),
                            highlighted: n,
                            active: o,
                            handleItemRef: K
                        }
                    }),
                    tablistBinding: { ...(0, r.getTabListAttributes)(t, d, f, p, g, S),
                        onBlur: O.onBlur,
                        onFocus: (0, s.createSafeMulticastEventHandler)(O.onFocus, e => {
                            let t = null;
                            for (const [o, i] of F.current.entries())
                                if (e.target === i) {
                                    t = n.find(e => e.id === o) ? ? null;
                                    break
                                }
                            t && !B(t) && (h === i.TabsActivationType.Automatic && w && !w(t) ? G(t) : W(t))
                        }),
                        onKeyDown: z
                    },
                    scrollWrapBinding: {
                        ref: j
                    },
                    onActivate: G,
                    onHighlight: W,
                    isHighlighted: B
                }
            }
        },
        136369(e, t, n) {
            "use strict";
            n.d(t, {
                IconQuestionInformation: () => w,
                IconQuestionInformationButton: () => I,
                IconQuestionInformationIcon: () => C,
                IconQuestionInformationIntent: () => x
            });
            var o = n(413274),
                i = n(779474),
                r = n(914487),
                s = n.n(r),
                a = n(867481),
                l = n(715639),
                c = n(785995),
                u = n.n(c),
                d = n(527219),
                h = n.n(d),
                f = n(673065),
                p = n.n(f),
                g = n(400046),
                m = n.n(g),
                v = n(12031);
            const b = "small";
            var x = function(e) {
                    return e.Default = "default", e.Danger = "danger", e.Warning = "warning", e.Success = "success", e.Neutral = "neutral", e.NeutralLight = "neutral-light", e
                }({}),
                C = function(e) {
                    return e.Info = "info", e.Question = "question", e.Check = "check", e.Exclamation = "exclamation", e
                }({});
            const _ = {
                    info: h(),
                    question: u(),
                    check: p(),
                    exclamation: m()
                },
                y = i.forwardRef((e, t) => (0, o.jsx)("span", { ...e,
                    ref: t,
                    className: s()(e.className, v.default["no-active-state"])
                })),
                w = i.forwardRef((e, t) => {
                    const {
                        icon: n = "exclamation",
                        intent: i = "default",
                        ariaLabel: r,
                        tooltip: c,
                        className: u,
                        renderComponent: d = y,
                        tabIndex: h = 0,
                        size: f = b,
                        onFocus: p,
                        onBlur: g,
                        onClick: m,
                        ...x
                    } = e, C = _[n] ? ? n, w = d;
                    return (0, o.jsx)(w, {
                        className: s()(u, v.default.iconWrapper, v.default[i], v.default[f]),
                        title: c,
                        ref: t,
                        tabIndex: h,
                        onFocus: p,
                        onBlur: g,
                        onClick: m,
                        ...(0, l.filterDataProps)(x),
                        children: (0, o.jsx)(a.Icon, {
                            "aria-hidden": !r,
                            "aria-label": r,
                            icon: C,
                            className: v.default.icon
                        })
                    })
                });

            function I(e) {
                const {
                    icon: t = "exclamation",
                    intent: n = "default",
                    size: i = b,
                    onClick: r,
                    onMouseEnter: l,
                    onMouseLeave: c,
                    onFocus: u,
                    onBlur: d,
                    reference: h,
                    ariaLabel: f
                } = e, p = _[t] ? ? t;
                return (0, o.jsx)("button", {
                    className: s()(v.default.iconWrapper, v.default[n], v.default[i]),
                    ref: h,
                    onClick: r,
                    onMouseEnter: l,
                    onMouseLeave: c,
                    onFocus: u,
                    onBlur: d,
                    "aria-label": f,
                    children: (0, o.jsx)(a.Icon, {
                        icon: p,
                        className: v.default.icon
                    })
                })
            }
        },
        769159(e, t, n) {
            "use strict";
            n.d(t, {
                useTooltip: () => s
            });
            var o = n(779474),
                i = n(359988),
                r = n(668806);

            function s(e, t = null) {
                const {
                    showTooltip: n,
                    hideTooltip: s,
                    onClick: a,
                    doNotShowTooltipOnTouch: l = !1
                } = e, c = (0, r.useFunctionalRefObject)(t), u = (0, i.useSafeMobileTouch)(), d = u && l ? void 0 : e.tooltip;
                (0, o.useEffect)(() => {
                    const e = () => s && s();
                    return document.addEventListener("scroll", e, !0), () => document.removeEventListener("scroll", e, !0)
                }, [c, s]);
                return {
                    onBlur: (0, o.useCallback)(e => {
                        s && s()
                    }, [s]),
                    onFocus: (0, o.useCallback)(e => {
                        !e.target.matches(":hover") && n && e.target.matches(":focus-visible") && n(e.currentTarget, {
                            tooltipDelay: 200
                        })
                    }, [n]),
                    onClick: (0, o.useCallback)(e => {
                        u && c ? .current ? .focus(), a && a(e)
                    }, [a, c, u]),
                    tooltip: d,
                    className: void 0 !== d ? "apply-common-tooltip" : void 0,
                    ref: c
                }
            }
        },
        608289(e, t, n) {
            "use strict";
            n.d(t, {
                makeOverlapable: () => s
            });
            var o = n(413274),
                i = n(779474),
                r = n(5151);

            function s(e, t) {
                return class extends i.PureComponent {
                    render() {
                        const {
                            isOpened: n,
                            root: i
                        } = this.props;
                        if (!n) return null;
                        const s = (0, o.jsx)(e, { ...this.props,
                            ref: this.props.componentRef,
                            zIndex: 150
                        });
                        return "parent" === i ? s : (0, o.jsx)(r.Portal, {
                            shouldTrapFocus: t,
                            children: s
                        })
                    }
                }
            }
        },
        586954(e, t, n) {
            "use strict";
            n.d(t, {
                useDefaultButtonAnchorProps: () => l
            });
            var o = n(779474),
                i = n(668806),
                r = n(139081),
                s = n(895549),
                a = n(974434);

            function l(e) {
                const t = (0, o.useRef)(),
                    n = (0, i.useFunctionalRefObject)(t),
                    {
                        isOpen: l,
                        onOpen: c,
                        onClose: u
                    } = (0, s.useRootPopoverOpenState)(n),
                    d = (0, o.useId)(),
                    h = e ? .anchorId ? ? d,
                    f = (0, o.useId)(),
                    p = (0, a.useOpenPopoverOnAnchorKeyDown)({
                        isOpen: l,
                        onOpen: c,
                        openOnEnter: e ? .openOnEnter,
                        openOnArrow: e ? .openOnArrow
                    }),
                    g = (0, o.useCallback)(() => u(!0, r.ClosePopoverLevelsMode.AllLevels), [u]);
                return {
                    anchorButtonRef: n,
                    isOpen: l,
                    onOpen: c,
                    onClose: u,
                    anchorId: h,
                    contentId: f,
                    handleAnchorClick: l ? g : c,
                    handleAnchorKeyDown: p
                }
            }
        },
        974434(e, t, n) {
            "use strict";
            n.d(t, {
                useOpenPopoverOnAnchorKeyDown: () => l
            });
            var o = n(779474),
                i = n(375349);
            const r = new Set([32]),
                s = new Set([40, 38]),
                a = new Set([13]);

            function l(e) {
                const {
                    isOpen: t,
                    onOpen: n,
                    openOnEnter: l = !0,
                    openOnArrow: c = !0,
                    openOnSpace: u = !0
                } = e;
                return (0, o.useCallback)(e => {
                    const o = (0, i.hashFromEvent)(e);
                    !t && (l && a.has(o) || c && s.has(o) || u && r.has(o)) && (n(), e.preventDefault(), e.stopPropagation())
                }, [t, n, l])
            }
        },
        758487(e, t, n) {
            "use strict";
            n.d(t, {
                SpaceLoader: () => u,
                SpaceLoaderIntent: () => l,
                SpaceLoaderPosition: () => c,
                SpaceLoaderSize: () => a
            });
            var o = n(413274),
                i = (n(779474), n(914487)),
                r = n.n(i),
                s = n(583969),
                a = function(e) {
                    return e.Xsmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e
                }({}),
                l = function(e) {
                    return e.neutral = "neutral", e.accent = "accent", e.success = "success", e.warning = "warning", e.danger = "danger", e.inherit = "inherit", e
                }({}),
                c = function(e) {
                    return e.flow = "flow", e.overlay = "overlay", e
                }({});

            function u(e) {
                const {
                    size: t = "large",
                    intent: n = "neutral",
                    position: i = "flow",
                    className: a,
                    id: l,
                    ariaLabel: c,
                    ariaLabelledby: u,
                    dataQaId: d
                } = e;
                return (0, o.jsxs)("div", {
                    className: r()(s.default.loader, s.default[t], s.default[n], s.default[i], a),
                    role: "progressbar",
                    id: l,
                    "aria-label": c,
                    "aria-labelledby": u,
                    "data-qa-id": d,
                    children: [(0, o.jsx)("div", {
                        className: s.default.orbit
                    }), (0, o.jsx)("div", {
                        className: s.default.spin,
                        children: (0, o.jsx)("div", {
                            className: s.default.satellite
                        })
                    }), (0, o.jsx)("div", {
                        className: s.default.planet
                    })]
                })
            }
        },
        675316(e, t, n) {
            "use strict";
            n.d(t, {
                Tooltip: () => S,
                Trigger: () => w
            });
            var o = n(413274),
                i = n(779474),
                r = n(652832),
                s = n(77080);

            function a(e, t) {
                const n = document.activeElement,
                    o = null !== n && e.contains(n) ? n : e,
                    i = l(o);
                return i.includes(t) ? () => {} : (o.setAttribute("aria-describedby", [...i, t].join(" ")), () => {
                    const e = l(o).filter(e => e !== t);
                    e.length > 0 ? o.setAttribute("aria-describedby", e.join(" ")) : o.removeAttribute("aria-describedby")
                })
            }

            function l(e) {
                return (e.getAttribute("aria-describedby") ? ? "").split(/\s+/).filter(Boolean)
            }
            var c = n(921261),
                u = n(752033),
                d = n(375349);
            const h = ["button", "a[href]", "input", "select", "textarea", "summary", '[role="button"]', '[role="link"]', '[role="checkbox"]', '[role="radio"]', '[role="switch"]', '[role="tab"]', '[role="menuitem"]', '[role="menuitemcheckbox"]', '[role="menuitemradio"]', '[role="option"]'].join(", ");

            function f(e) {
                return !!(1 & e.buttons)
            }

            function p(e, t) {
                return null !== e && t instanceof Node && e.contains(t)
            }

            function g(e) {
                const t = e instanceof Element ? e.closest("label") ? .control ? ? null : null;
                return null === t || t.matches(":disabled") ? null : t
            }
            const m = {
                capture: !0
            };

            function v(e, t, n) {
                return [e, t, n]
            }

            function b(e, t) {
                return t.forEach(([t, n, o]) => e.addEventListener(t, n, o)), () => t.forEach(([t, n, o]) => e.removeEventListener(t, n, o))
            }
            var x = function(e) {
                return e[e.Hover = 1] = "Hover", e[e.Focus = 2] = "Focus", e[e.Click = 4] = "Click", e
            }({});
            let C = null;

            function _(e) {
                const {
                    isOpen: t
                } = e, n = (0, i.useRef)(e), [o] = (0, i.useState)(() => function(e) {
                    const t = function(e, t) {
                            let n = 0,
                                o = null;

                            function i(e) {
                                const i = 0 === n;
                                return n |= e, i && (o = t()), i
                            }

                            function r() {
                                n = 0, o ? .(), o = null
                            }
                            return {
                                has: e => 0 !== (n & e),
                                open: t => {
                                    i(t) && e().open()
                                },
                                openNow: t => {
                                    i(t), e().openInstantly()
                                },
                                close: t => {
                                    0 !== (n & t) && (n &= ~t, 0 === n && (r(), e().close()))
                                },
                                closeAllNow: () => {
                                    r(), e().closeInstantly()
                                }
                            }
                        }(() => e().state, w),
                        {
                            ref: n,
                            attach: o
                        } = function(e, t) {
                            const n = {
                                current: null
                            };
                            let o = null,
                                i = null,
                                r = !1;

                            function s() {
                                r = !1, (null === n.current || null !== i && n.current !== i) && t(), i = n.current
                            }
                            return {
                                ref: n,
                                attach: function(t) {
                                    (null === t || t instanceof Element) && t !== n.current && (o ? .(), o = null === t ? null : e(t), n.current = t, r || (r = !0, queueMicrotask(s)))
                                }
                            }
                        }(S, y);
                    let i = !1,
                        r = !1,
                        s = !1,
                        a = !1;
                    const l = e => r || function(e) {
                        return !0 === e.sourceCapabilities ? .firesTouchEvents
                    }(e);

                    function c(e) {
                        r = "touch" === e.pointerType || "pen" === e.pointerType && f(e)
                    }

                    function C() {
                        s = !1, a = !1
                    }

                    function _() {
                        s = t.has(x.Focus), a = i, t.closeAllNow()
                    }

                    function y() {
                        i = !1, C(), t.closeAllNow()
                    }

                    function w() {
                        return b(window, [v("keydown", I, m), v("pointerdown", M, m)])
                    }

                    function I(t) {
                        var o, i;
                        27 === (0, d.hashFromEvent)(t) && (e().isOpen && (o = t.target, i = n.current, !(o instanceof HTMLElement) || p(i, o) || !o.isContentEditable && null === o.closest('input, textarea, select, [aria-expanded="true"], [role="menu"], [role="listbox"]')) && (t.preventDefault(), t.stopPropagation()), _())
                    }

                    function M(t) {
                        const o = n.current,
                            i = document.getElementById(e().tooltipId);
                        if (null === o || p(o, t.target) || p(i, t.target)) return;
                        const r = g(t.target);
                        null !== r && o.contains(r) || _()
                    }

                    function S(n) {
                        const o = o => {
                                p(n, o.relatedTarget) || "mouse" !== o.pointerType && l(o) || (i = !1, a = !1, t.close(e().opensOnHover ? x.Hover | x.Click : x.Hover))
                            },
                            r = n => {
                                const o = s || a;
                                var i;
                                e().opensOnFocus && !o && ((i = n.target) instanceof Element && i.matches(":focus-visible")) && t.open(x.Focus)
                            },
                            d = e => {
                                p(n, e.relatedTarget) || (C(), t.close(x.Focus))
                            },
                            m = t => {
                                var n;
                                e().opensOnClick || l(t) || (!((n = t.target) instanceof Element) || null === n.closest(h) && null === g(n)) || _()
                            },
                            y = o => {
                                const {
                                    opensOnHover: i,
                                    opensOnClick: r,
                                    hasContent: s,
                                    isOpen: a
                                } = e(), c = (0, u.isKeyboardClick)(o), d = !c && l(o) && i && !r;
                                var h;
                                (r || d) && s && ! function(e, t) {
                                    const n = g(e);
                                    return null !== n && !n.contains(e) && t.contains(n)
                                }(o.target, n) && (a ? _() : d && (h = o.target, h instanceof Element && null !== h.closest('[aria-haspopup]:not([aria-haspopup="false"])')) || (C(), t.openNow(c && n.contains(document.activeElement) ? x.Focus : x.Click)))
                            };
                        return b(n, [v("pointerover", o => {
                            c(o), i || l(o) || (i = !0, !e().opensOnHover || p(n, o.relatedTarget) || f(o) || t.open(x.Hover))
                        }), v("pointerout", o), v("pointerdown", c), v("focusin", r), v("focusout", d), v("mousedown", m), v("click", y)])
                    }
                    return {
                        anchorRef: n,
                        attach: o,
                        dismiss: _,
                        hide: t.closeAllNow
                    }
                }(() => n.current));
                return (0, c.useIsomorphicLayoutEffect)(() => {
                    n.current = e
                }), (0, i.useEffect)(() => {
                    if (t) return C !== o.hide && C ? .(), C = o.hide, () => {
                        C === o.hide && (C = null)
                    }
                }, [t, o]), o
            }
            var y = n(952065),
                w = function(e) {
                    return e.Hover = "hover", e.Click = "click", e.Focus = "focus", e
                }({});
            const I = Symbol.for("react.forward_ref"),
                M = Symbol.for("react.memo");

            function S(e) {
                const {
                    children: t,
                    id: n,
                    trigger: l = "hover",
                    delay: c = [500, 0],
                    content: u,
                    isRtl: d = !1,
                    endSlot: h,
                    placement: f,
                    hasArrow: p = !0,
                    closeOnScrollOutside: g = !0,
                    offset: m,
                    disableInteractive: v,
                    dataQaId: b,
                    getRootRect: x
                } = e, C = (0, i.useId)(), w = n || C, S = Array.isArray(l) ? l : [l], [k, E] = Array.isArray(c) ? c : [c, c], A = (0, y.useTooltipState)({
                    openDelay: k,
                    closeDelay: E
                }), D = !!u, F = A.visible && D, {
                    anchorRef: N,
                    attach: T,
                    dismiss: H
                } = _({
                    opensOnHover: S.includes("hover"),
                    opensOnFocus: S.includes("focus"),
                    opensOnClick: S.includes("click"),
                    tooltipId: w,
                    state: A,
                    isOpen: F,
                    hasContent: D
                }), O = i.Children.only(t), L = function(e) {
                    if ("string" == typeof e) return !0;
                    const t = e;
                    return t.$$typeof === I || t.$$typeof === M && t.type ? .$$typeof === I
                }(O.type) ? "ref" : "reference", B = "ref" in O && null != O.ref ? O.ref : O.props[L], R = (0, r.useMergedRefs)([B, T]);
                return function(e, t, n) {
                    (0, i.useEffect)(() => {
                        const o = e.current;
                        if (!n || null === o) return;
                        let i = a(o, t);
                        const r = () => {
                            i(), i = a(o, t)
                        };
                        return o.addEventListener("focusin", r), () => {
                            o.removeEventListener("focusin", r), i()
                        }
                    }, [e, n, t])
                }(N, w, F), (0, o.jsxs)(o.Fragment, {
                    children: [(0, i.cloneElement)(O, {
                        [L]: R
                    }), (0, o.jsx)(s.TooltipStateless, {
                        id: w,
                        placement: f,
                        content: u,
                        endSlot: h,
                        open: F,
                        anchor: N,
                        onClose: H,
                        isRtl: d,
                        hasArrow: p,
                        closeOnScrollOutside: g,
                        offset: m,
                        disableInteractive: v,
                        dataQaId: b,
                        getRootRect: x
                    })]
                })
            }
        },
        117429(e, t, n) {
            "use strict";

            function o(e) {
                const {
                    paddingTop: t,
                    paddingBottom: n
                } = window.getComputedStyle(e);
                return [t, n].reduce((e, t) => e - Number((t || "").replace("px", "")), e.clientHeight)
            }

            function i(e, t = !1) {
                const n = getComputedStyle(e),
                    o = [n.height];
                return "border-box" !== n.boxSizing && o.push(n.paddingTop, n.paddingBottom, n.borderTopWidth, n.borderBottomWidth), t && o.push(n.marginTop, n.marginBottom), o.reduce((e, t) => e + (parseFloat(t) || 0), 0)
            }

            function r(e, t = !1) {
                const n = getComputedStyle(e),
                    o = [n.width];
                return "border-box" !== n.boxSizing && o.push(n.paddingLeft, n.paddingRight, n.borderLeftWidth, n.borderRightWidth), t && o.push(n.marginLeft, n.marginRight), o.reduce((e, t) => e + (parseFloat(t) || 0), 0)
            }
            n.d(t, {
                contentHeight: () => o,
                outerHeight: () => i,
                outerWidth: () => r
            })
        },
        205008(e, t, n) {
            "use strict";
            n.d(t, {
                OutsideEvent: () => i
            });
            var o = n(750644);

            function i(e) {
                const {
                    children: t,
                    ...n
                } = e;
                return t((0, o.useOutsideEvent)(n))
            }
        },
        123072(e, t, n) {
            "use strict";

            function o(e) {
                return "" === e ? "" : e[0].toUpperCase() + e.substring(1)
            }

            function i(e, t) {
                const n = {};
                for (const i of Object.entries(t)) n["camelCase" === e ? "aria" + o(i[0]) : "aria-" + i[0]] = i[1];
                return n
            }
            n.d(t, {
                createAriaAttributesProps: () => i
            })
        },
        946510(e, t, n) {
            "use strict";

            function o(e, t) {
                return {
                    [e]: t
                }
            }
            n.d(t, {
                createRefProp: () => o
            })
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
        236146(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.84 9 6.62 5.33l.76-.66L11.16 9l-3.78 4.33-.76-.66L9.84 9Z"/></svg>'
        },
        673065(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm4-9.97L11.9 6 8.3 9.82 6.1 7.46 4.99 8.5 8.32 12 13 7.03Z"/></svg>'
        },
        400046(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM9 4c-.79 0-1.38.7-1.25 1.48l.67 4.03a.59.59 0 0 0 1.16 0l.67-4.03A1.27 1.27 0 0 0 9 4Zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>'
        },
        527219(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm1-12a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM8.5 9.5H7V8h3v6H8.5V9.5Z"/></svg>'
        },
        785995(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm-1-4a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm2.83-3.52c-.49.43-.97.85-1.06 1.52H8.26c.08-1.18.74-1.69 1.32-2.13.49-.38.92-.71.92-1.37C10.5 6.67 9.82 6 9 6s-1.5.67-1.5 1.5V8H6v-.5a3 3 0 1 1 6 0c0 .96-.6 1.48-1.17 1.98Z"/></svg>'
        },
        993230(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" fill-rule="evenodd" d="M5.53 4.47 4.468 5.53 7.939 9l-3.47 3.47 1.06 1.06L9 10.06l3.47 3.47 1.06-1.06L10.06 9l3.47-3.47-1.06-1.06L9 7.94z"/></svg>'
        }
    }
]);