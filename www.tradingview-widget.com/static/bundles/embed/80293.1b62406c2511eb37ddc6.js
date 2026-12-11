"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [80293], {
        396959(t, e, i) {
            i.d(e, {
                default: () => s
            });
            const s = {
                "tablet-normal-breakpoint": "(max-width: 768px)",
                dialog: "dialog-hsBoleDO",
                dragging: "dragging-hsBoleDO",
                mobile: "mobile-hsBoleDO",
                fullscreen: "fullscreen-hsBoleDO",
                resizeHandler: "resizeHandler-hsBoleDO",
                motionFadeIn: "motionFadeIn-hsBoleDO",
                dialogAnimatedAppearance: "dialogAnimatedAppearance-hsBoleDO",
                dialogAnimation: "dialogAnimation-hsBoleDO"
            }
        },
        475133(t, e, i) {
            i.d(e, {
                default: () => s
            });
            const s = {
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
        363320(t, e, i) {
            i.d(e, {
                PopupContext: () => s
            });
            const s = i(779474).createContext(null)
        },
        580293(t, e, i) {
            i.d(e, {
                PopupDialog: () => b
            });
            var s = i(413274),
                o = i(779474),
                n = i(914487),
                a = i.n(n),
                l = i(826408),
                r = i(983311),
                h = i(205008),
                c = i(608289),
                d = i(515517),
                u = i(231025),
                p = i(5151),
                g = i(102352),
                _ = i(363320),
                m = i(917265),
                f = i(914929),
                v = i(780909),
                y = i(265567),
                D = i(813588),
                x = i(592055),
                E = i(396959);
            class S extends o.PureComponent {
                render() {
                    return (0, s.jsx)(_.PopupContext.Provider, {
                        value: this,
                        children: (0, s.jsx)(h.OutsideEvent, {
                            mouseDown: !0,
                            touchStart: !0,
                            handler: this.props.onClickOutside,
                            children: t => (0, s.jsx)("div", {
                                ref: t,
                                "data-outside-boundary-for": this.props.name,
                                onFocus: this._handleFocus,
                                onMouseDown: this._handleMouseDown,
                                onTouchStart: this._handleTouchStart,
                                "data-dialog-name": this.props["data-dialog-name"],
                                "data-tooltip-show-on-focus": "true",
                                "data-qa-id": (0, D.dataQaIds)("ui-lib-PopupDialog", this.props.dataQaId),
                                children: (0, s.jsx)(r.Dialog, {
                                    style: this._applyAnimationCSSVariables(),
                                    ...this.props,
                                    glass: this.props.glass && !(0, x.isGlassDisabled)(),
                                    reference: this._handleDialogRef,
                                    className: a()(E.default.dialog, (0, v.isMobileAppPage)() && !this.props.noMobileAppShadows && E.default.mobile, this.props.fullscreen && E.default.fullscreen, this.props.resizeHandler && E.default.resizeHandler, this.props.className),
                                    children: this.props.children
                                })
                            })
                        })
                    })
                }
                componentDidMount() {
                    const {
                        draggable: t,
                        boundByScreen: e,
                        onDragStart: i
                    } = this.props, s = (0, l.ensureNotNull)(this._dialog);
                    if (this._announceLifecycle("open"), t) {
                        const t = s.querySelector("[data-dragg-area]");
                        if (t && t instanceof HTMLElement) {
                            const o = new d.DragHandler(s, t, {
                                boundByScreen: Boolean(e),
                                onDragStart: i
                            });
                            this._cleanUpFunctions.push(() => o.destroy()), this._drag = o
                        }
                    }
                    this.props.autofocus && !s.contains(document.activeElement) && s.focus(), (this._isFullScreen() || this.props.fixedBody) && (0, m.requestModalScrollLock)(window);
                    const {
                        guard: o,
                        calculateDialogPosition: n
                    } = this.props;
                    if (this.props.resizeHandler) this._resize = this.props.resizeHandler;
                    else {
                        const t = new u.ResizeHandler(s, {
                            guard: o,
                            calculateDialogPosition: n
                        });
                        this._cleanUpFunctions.push(() => t.destroy()), this._resize = t
                    }
                    if (this._isFullScreen() && this._announceLifecycle("fullscreen-on"),
                        this.props.isAnimationEnabled && this.props.growPoint) this._applyAppearanceAnimation(this.props.growPoint);
                    else if (this.props.centeredOnMount && !this.props.resizeHandler) {
                        const {
                            x: t,
                            y: e
                        } = this._resize.getDialogsTopLeftCoordinates();
                        s.style.transformOrigin = `calc(${t}px + 50%) calc(${e}px + 50%)`
                    }
                    if (this.props.centeredOnMount && this._resize.centerAndFit(), this._resize.setFullscreen(this._isFullScreen()), this.props.shouldForceFocus) {
                        if (this.props.onForceFocus) return void this.props.onForceFocus(s);
                        s.focus()
                    }
                    if (!s.contains(document.activeElement)) {
                        const t = (0, y.findDefaultFocusableElement)(s);
                        t instanceof HTMLElement && t.focus()
                    }
                }
                componentDidUpdate(t) {
                    const e = t.fullscreen;
                    if (this._resize) {
                        const {
                            guard: t,
                            calculateDialogPosition: e
                        } = this.props;
                        this._resize.updateOptions({
                            guard: t,
                            calculateDialogPosition: e
                        }), this._resize.setFullscreen(this._isFullScreen())
                    }
                    if (this._drag && this._drag.updateOptions({
                            boundByScreen: Boolean(this.props.boundByScreen),
                            onDragStart: this.props.onDragStart
                        }), t.fullscreen !== this.props.fullscreen) {
                        const t = this.props.fullscreen;
                        t && !e ? this._announceLifecycle("fullscreen-on") : !t && e && this._announceLifecycle("fullscreen-off")
                    }
                }
                componentWillUnmount() {
                    if (this.props.shouldReturnFocus && this._prevActiveElement && document.body.contains(this._prevActiveElement) && (null === document.activeElement || document.activeElement === document.body || this._dialog ? .contains(document.activeElement))) try {
                        setTimeout(() => {
                            this._prevActiveElement.focus({
                                preventScroll: !0
                            })
                        })
                    } catch {}
                    for (const t of this._cleanUpFunctions) t();
                    (this._isFullScreen() || this.props.fixedBody) && (0, m.releaseModalScrollLock)(window), this._isFullScreen() && this._announceLifecycle("fullscreen-off"), this._announceLifecycle("close")
                }
                focus() {
                    this._dialog && this._dialog.focus()
                }
                centerAndFit() {
                    this._resize && this._resize.centerAndFit()
                }
                recalculateBounds() {
                    this._resize && this._resize.recalculateBounds()
                }
                _moveToTop() {
                    this.props.isZIndexFixed || null !== this.context && this.context.moveToTop()
                }
                _applyAnimationCSSVariables() {
                    return {
                        "--animationTranslateStartX": null,
                        "--animationTranslateStartY": null,
                        "--animationTranslateEndX": null,
                        "--animationTranslateEndY": null
                    }
                }
                _applyAppearanceAnimation(t) {
                    if (this._resize && this._dialog) {
                        const {
                            x: e,
                            y: i
                        } = t, {
                            x: s,
                            y: o
                        } = this._resize.getDialogsTopLeftCoordinates();
                        this._dialog.style.setProperty("--animationTranslateStartX", `${e}px`), this._dialog.style.setProperty("--animationTranslateStartY", `${i}px`), this._dialog.style.setProperty("--animationTranslateEndX", `${s}px`), this._dialog.style.setProperty("--animationTranslateEndY", `${o}px`), this._dialog.classList.add(E.default.dialogAnimatedAppearance)
                    }
                }
                _announceLifecycle(t) {
                    (0, f.announceDialogLifecycle)(window, this._dialogId, t)
                }
                _isFullScreen() {
                    return Boolean(this.props.fullscreen)
                }
                constructor(t) {
                    super(t), this._dialog = null, this._cleanUpFunctions = [], this._dialogId = (0, g.randomHash)(), this._prevActiveElement = null, this._handleDialogRef = t => {
                            const {
                                reference: e
                            } = this.props;
                            this._dialog = t, "function" == typeof e ? e(t) : null != e && (e.current = t)
                        }, this._handleFocus = () => {
                            this._moveToTop()
                        }, this._handleMouseDown = t => {
                            this._moveToTop()
                        },
                        this._handleTouchStart = t => {
                            this._moveToTop()
                        }, this._prevActiveElement = document.activeElement
                }
            }
            S.contextType = p.PortalContext, S.defaultProps = {
                glass: !0,
                boundByScreen: !0,
                draggable: !0,
                centeredOnMount: !0,
                shouldReturnFocus: !0
            };
            const b = (0, c.makeOverlapable)(S, !0)
        },
        515517(t, e, i) {
            i.d(e, {
                DragHandler: () => o
            });
            var s = i(265567);
            class o {
                destroy() {
                    null !== this._frame && cancelAnimationFrame(this._frame), this._header.removeEventListener("mousedown", this._onMouseDragStart), document.removeEventListener("mouseup", this._onMouseDragEnd), this._header.removeEventListener("touchstart", this._onTouchDragStart), this._header.removeEventListener("touchend", this._onTouchDragEnd), document.removeEventListener("mouseleave", this._onMouseDragEnd)
                }
                updateOptions(t) {
                    this._options = t
                }
                _dragStart(t) {
                    const e = this._dialog.getBoundingClientRect();
                    this._drag = {
                        startX: t.x,
                        startY: t.y,
                        finishX: t.x,
                        finishY: t.y,
                        dialogX: e.left,
                        dialogY: e.top
                    };
                    const i = Math.round(e.left),
                        s = Math.round(e.top);
                    this._dialog.style.transform = `translate(${i}px, ${s}px)`, this._options.onDragStart && this._options.onDragStart()
                }
                _dragMove(t) {
                    if (this._drag) {
                        if (this._drag.finishX = t.x, this._drag.finishY = t.y, null !== this._frame) return;
                        this._frame = requestAnimationFrame(() => {
                            if (this._drag) {
                                const e = t.x - this._drag.startX,
                                    i = t.y - this._drag.startY;
                                this._moveDialog(this._drag.dialogX + e, this._drag.dialogY + i)
                            }
                            this._frame = null
                        })
                    }
                }
                _moveDialog(t, e) {
                    const i = this._dialog.getBoundingClientRect(),
                        {
                            boundByScreen: o
                        } = this._options,
                        n = (0, s.clampSegment)(t, i.width, o ? 0 : -1 / 0, o ? window.innerWidth : 1 / 0),
                        a = (0, s.clampSegment)(e, i.height, o ? 0 : -1 / 0, o ? window.innerHeight : 1 / 0);
                    this._dialog.style.transform = `translate(${Math.round(n)}px, ${Math.round(a)}px)`
                }
                _isTargetNoDraggable(t) {
                    return t.target instanceof Element && null !== t.target.closest("[data-disable-drag]")
                }
                constructor(t, e, i = {
                    boundByScreen: !0
                }) {
                    this._drag = null, this._canBeTouchClick = !1, this._frame = null, this._onMouseDragStart = t => {
                        if (0 !== t.button || this._isTargetNoDraggable(t)) return;
                        t.preventDefault(), document.addEventListener("mousemove", this._onMouseDragMove), document.addEventListener("mouseup", this._onMouseDragEnd);
                        const e = (0, s.clampPosition)((0, s.positionFromMouseEvent)(t));
                        this._dragStart(e)
                    }, this._onTouchDragStart = t => {
                        if (this._isTargetNoDraggable(t)) return;
                        this._canBeTouchClick = !0, t.preventDefault(), this._header.addEventListener("touchmove", this._onTouchDragMove, {
                            passive: !1
                        });
                        const e = (0, s.clampPosition)((0, s.positionFromTouchEvent)(t));
                        this._dragStart(e)
                    }, this._onMouseDragEnd = t => {
                        t.target instanceof Node && this._header.contains(t.target) && t.preventDefault(), document.removeEventListener("mousemove", this._onMouseDragMove), document.removeEventListener("mouseup", this._onMouseDragEnd), this._onDragStop()
                    }, this._onTouchDragEnd = t => {
                        this._header.removeEventListener("touchmove", this._onTouchDragMove), this._onDragStop(), this._canBeTouchClick && (this._canBeTouchClick = !1, (0, s.simulateClick)(t.target))
                    }, this._onMouseDragMove = t => {
                        const e = (0, s.clampPosition)((0, s.positionFromMouseEvent)(t));
                        this._dragMove(e)
                    }, this._onTouchDragMove = t => {
                        this._canBeTouchClick = !1, t.preventDefault();
                        const e = (0, s.clampPosition)((0,
                            s.positionFromTouchEvent)(t));
                        this._dragMove(e)
                    }, this._onDragStop = () => {
                        this._drag = null, this._options.onDragEnd && this._options.onDragEnd()
                    }, this._dialog = t, this._header = e, this._options = i, this._header.addEventListener("mousedown", this._onMouseDragStart), this._header.addEventListener("touchstart", this._onTouchDragStart), this._header.addEventListener("touchend", this._onTouchDragEnd)
                }
            }
        },
        231025(t, e, i) {
            i.d(e, {
                ResizeHandler: () => n
            });
            var s = i(265567);
            const o = {
                vertical: 0,
                horizontal: 0
            };
            class n {
                updateOptions(t) {
                    this._guard = t.guard || o, this._calculateDialogPosition = t.calculateDialogPosition
                }
                setFullscreen(t) {
                    this._isFullscreen !== t && (this._isFullscreen = t, this.recalculateBounds())
                }
                centerAndFit() {
                    const t = this._calcAvailableWidth(),
                        e = this._calcDialogWidth();
                    t !== e || this._calculateDialogPosition || (this._dialog.style.width = e + "px");
                    const {
                        x: i,
                        y: s
                    } = this.getDialogsTopLeftCoordinates(), o = this._calcAvailableHeight(), n = this._calcDialogHeight();
                    if (o === n)
                        if (this._calculateDialogPosition) {
                            const {
                                left: t,
                                top: e
                            } = this._calculateDialogPosition(this._dialog, document.documentElement, this._guard);
                            this._dialog.style.transform = `translate(${Math.round(t)}px, ${Math.round(e)}px)`
                        } else this._dialog.style.height = n + "px";
                    this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.transform = `translate(${i}px, ${s}px)`
                }
                getDialogsTopLeftCoordinates() {
                    const {
                        clientWidth: t,
                        clientHeight: e
                    } = this._getClientDimensions(), i = t / 2 - this._calcDialogWidth() / 2, s = e / 2 - this._calcDialogHeight() / 2 + this._getTopOffset();
                    return {
                        x: Math.round(i),
                        y: Math.round(s)
                    }
                }
                recalculateBounds() {
                    const {
                        clientWidth: t,
                        clientHeight: e
                    } = this._getClientDimensions(), {
                        vertical: i,
                        horizontal: o
                    } = this._guard, n = this._calculateDialogPosition ? .(this._dialog, {
                        clientWidth: t,
                        clientHeight: e
                    }, {
                        vertical: i,
                        horizontal: o
                    });
                    if (this._isFullscreen) {
                        if (this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.width = "100%", this._dialog.style.height = "100%", this._dialog.style.transform = "none", n) {
                            const {
                                left: t,
                                top: e,
                                width: i,
                                height: s
                            } = n;
                            this._dialog.style.transform = `translate(${Math.round(t)}px, ${Math.round(e)}px)`, i && (this._dialog.style.width = `${i}px`, this._dialog.style.minWidth = "unset"), s && (this._dialog.style.height = `${s}px`, this._dialog.style.minHeight = "unset")
                        }
                    } else if (n) {
                        const {
                            left: t,
                            top: e
                        } = n;
                        this._dialog.style.transform = `translate(${Math.round(t)}px, ${Math.round(e)}px)`
                    } else {
                        this._dialog.style.width = this._initialWidth, this._dialog.style.height = "";
                        const n = t - 2 * o,
                            a = e - 2 * i;
                        let l = this._dialog.getBoundingClientRect();
                        n < l.width && (this._dialog.style.width = n + "px", l = this._dialog.getBoundingClientRect());
                        const r = (0, s.clampSegment)(l.left, l.width, o, t),
                            h = (0, s.clampSegment)(l.top, l.height, i, e);
                        this._dialog.style.top = "0px", this._dialog.style.left = "0px", this._dialog.style.transform = `translate(${Math.round(r)}px, ${Math.round(h)}px)`, this._dialog.style.height = a < l.height ? a + "px" : this._initialHeight
                    }
                }
                destroy() {
                    window.removeEventListener("resize", this._handleResize), null !== this._frame && (cancelAnimationFrame(this._frame), this._frame = null)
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
                    const t = this._calcAvailableWidth();
                    return t < this._dialog.clientWidth ? t : this._dialog.clientWidth
                }
                _calcAvailableWidth() {
                    return this._getClientDimensions().clientWidth - 2 * this._guard.horizontal
                }
                _calcDialogHeight() {
                    const t = this._calcAvailableHeight();
                    return t < this._dialog.clientHeight ? t : this._dialog.clientHeight
                }
                _calcAvailableHeight() {
                    return this._getClientDimensions().clientHeight - 2 * this._guard.vertical
                }
                constructor(t, e) {
                    this._frame = null, this._isFullscreen = !1, this._handleResize = () => {
                        null === this._frame && (this._frame = requestAnimationFrame(() => {
                            this.recalculateBounds(), this._frame = null
                        }))
                    }, this._dialog = t, this._guard = e.guard || o, this._calculateDialogPosition = e.calculateDialogPosition, this._initialHeight = t.style.height, this._initialWidth = t.style.width, window.addEventListener("resize", this._handleResize)
                }
            }
        },
        265567(t, e, i) {
            i.d(e, {
                clampPosition: () => a,
                clampSegment: () => n,
                findDefaultFocusableElement: () => c,
                positionFromMouseEvent: () => r,
                positionFromTouchEvent: () => h,
                simulateClick: () => l
            });
            var s = i(708718),
                o = i(342126);

            function n(t, e, i, s) {
                return t + e > s && (t = s - e), t < i && (t = i), t
            }

            function a(t) {
                return {
                    x: (0, s.clamp)(t.x, 20, document.documentElement.clientWidth - 20),
                    y: (0, s.clamp)(t.y, 20, window.innerHeight - 20)
                }
            }

            function l(t) {
                if (t instanceof SVGElement) {
                    const e = document.createEvent("SVGEvents");
                    e.initEvent("click", !0, !0), t.dispatchEvent(e)
                }
                t instanceof HTMLElement && t.click()
            }

            function r(t) {
                return {
                    x: t.clientX,
                    y: t.clientY
                }
            }

            function h(t) {
                return {
                    x: t.touches[0].clientX,
                    y: t.touches[0].clientY
                }
            }

            function c(t) {
                const e = t.querySelector("[autofocus]:not([disabled])");
                if (e) return e;
                if (t.tabIndex >= 0) return t;
                const i = (0, o.getActiveElementSelectors)(),
                    s = Array.from(t.querySelectorAll(i)).filter((0, o.createScopedVisibleElementFilter)(t));
                let n = Number.NEGATIVE_INFINITY,
                    a = null;
                for (let t = 0; t < s.length; t++) {
                    const e = s[t],
                        i = e.getAttribute("tabindex");
                    if (null !== i) {
                        const t = parseInt(i, 10);
                        !isNaN(t) && t > n && (n = t, a = e)
                    }
                }
                return a
            }
        },
        983311(t, e, i) {
            i.d(e, {
                Dialog: () => u
            });
            var s = i(413274),
                o = i(779474),
                n = i(914487),
                a = i.n(n),
                l = i(128163),
                r = i(375605),
                h = i(715639),
                c = i(468382),
                d = i(475133);
            class u extends o.PureComponent {
                render() {
                    const {
                        rounded: t = !0,
                        borderSize: e = "small",
                        shadowed: i = !0,
                        fullscreen: n = !1,
                        darker: r = !1,
                        glass: u = !1,
                        className: p,
                        backdrop: g,
                        containerTabIndex: _ = -1
                    } = this.props, m = u && !n, f = a()(p, d.default.dialog, t && d.default.rounded, t && ("large" === e || m) && d.default.borderLarge, i && !m && d.default.shadowed, n && d.default.fullscreen, r && !m && d.default.darker, m && d.default.glass), v = (0, h.filterDataProps)(this.props), y = this.props.style ? { ...this._createStyles(),
                        ...this.props.style
                    } : this._createStyles();
                    return (0, s.jsxs)(o.Fragment, {
                        children: [(0, s.jsxs)(l.SlotContext.Provider, {
                            value: this._manager,
                            children: [g && (0, s.jsx)("div", {
                                onClick: this.props.onClickBackdrop,
                                className: d.default.backdrop
                            }), (0, s.jsx)("div", { ...v,
                                className: f,
                                style: y,
                                ref: this.props.reference,
                                onFocus: this.props.onFocus,
                                onMouseDown: this.props.onMouseDown,
                                onMouseUp: this.props.onMouseUp,
                                onClick: this.props.onClick,
                                onKeyDown: this.props.onKeyDown,
                                tabIndex: _,
                                role: this.props.role,
                                "aria-label": this.props.containerAriaLabel,
                                "aria-labelledby": this.props["aria-labelledby"],
                                "aria-describedby": this.props["aria-describedby"],
                                "aria-modal": this.props["aria-modal"],
                                children: m ? (0, s.jsx)(c.GlassSurfaceContext.Provider, {
                                    value: !0,
                                    children: this.props.children
                                }) : this.props.children
                            })]
                        }), (0, s.jsx)(l.Slot, {
                            reference: this._handleSlot
                        })]
                    })
                }
                _createStyles() {
                    const {
                        bottom: t,
                        left: e,
                        width: i,
                        right: s,
                        top: o,
                        zIndex: n,
                        height: a
                    } = this.props;
                    return {
                        bottom: t,
                        left: e,
                        right: s,
                        top: o,
                        zIndex: n,
                        maxWidth: i,
                        height: a
                    }
                }
                constructor(...t) {
                    super(...t), this._manager = new r.OverlapManager, this._handleSlot = t => {
                        this._manager.setContainer(t)
                    }
                }
            }
        },
        205008(t, e, i) {
            i.d(e, {
                OutsideEvent: () => o
            });
            var s = i(750644);

            function o(t) {
                const {
                    children: e,
                    ...i
                } = t;
                return e((0, s.useOutsideEvent)(i))
            }
        }
    }
]);