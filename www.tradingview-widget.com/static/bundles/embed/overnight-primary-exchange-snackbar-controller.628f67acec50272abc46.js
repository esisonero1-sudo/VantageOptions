(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [57239, 71185, 84775], {
        914487(t, e) {
            var r;
            ! function() {
                "use strict";
                var n = {}.hasOwnProperty;

                function s() {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var r = arguments[e];
                        if (r) {
                            var o = typeof r;
                            if ("string" === o || "number" === o) t.push(r);
                            else if (Array.isArray(r) && r.length) {
                                var i = s.apply(null, r);
                                i && t.push(i)
                            } else if ("object" === o)
                                for (var a in r) n.call(r, a) && r[a] && t.push(a)
                        }
                    }
                    return t.join(" ")
                }
                t.exports ? (s.default = s, t.exports = s) : void 0 === (r = function() {
                    return s
                }.apply(e, [])) || (t.exports = r)
            }()
        },
        3873(t, e, r) {
            "use strict";
            r.d(e, {
                default: () => n
            });
            const n = {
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
        388967(t, e, r) {
            "use strict";
            r.d(e, {
                default: () => n
            });
            const n = {
                blockIcon: "blockIcon-gvOQViV7"
            }
        },
        727516(t, e, r) {
            "use strict";
            r.r(e), r.d(e, {
                resolvePrimaryListingSymbol: () => l,
                resolveUnderlyingSymbol: () => a,
                snapshoter: () => i
            });
            var n = r(958409),
                s = r(44144);
            const o = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "logo", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol", "documents"]),
                i = (0, n.default)(() => (0, s.createSnapshoter)({
                    name: "basic-symbol-quotes",
                    fields: [...o]
                }));
            async function a(t) {
                const e = await i().getSnapshot(t, new Set(["underlying-symbol"]));
                if ("error" === e.status) return null;
                const r = e.values["underlying-symbol"];
                return r || null
            }
            async function l(t) {
                const e = await i().getSnapshot(t, new Set(["symbol-primaryname"]));
                if ("error" === e.status) return null;
                const r = e.values["symbol-primaryname"];
                return r && r !== t ? r : null
            }
        },
        44144(t, e, r) {
            "use strict";
            r.d(e, {
                createSnapshoter: () => o
            });
            var n = r(75894),
                s = r(252451);

            function o(t) {
                return new n.QuoteSessionSnapshoter({ ...t,
                    api: (0, s.getChartApi)()
                })
            }
        },
        846511(t, e, r) {
            "use strict";
            r.d(e, {
                TVAppContextProvider: () => c
            });
            var n = r(413274),
                s = r(779474),
                o = r(965735),
                i = r(429142),
                a = r(897222);
            const l = {
                iOs: "old",
                android: "new",
                old: "old",
                new: "new",
                any: "any"
            };

            function c(t) {
                const [e] = (0, s.useState)({
                    isOnMobileAppPage: t => (0, a.isOnMobileAppPage)(l[t]),
                    isRtl: (0, o.isRtl)(),
                    locale: window.locale,
                    renderMode: t.renderMode ? ? "legacy"
                });
                return (0, n.jsx)(i.AppContext.Provider, {
                    value: e,
                    children: t.children
                })
            }
        },
        457239(t, e, r) {
            "use strict";
            r.r(e), r.d(e, {
                createReactRoot: () => a
            });
            var n = r(413274),
                s = (r(779474), r(214041)),
                o = r(979682),
                i = r(846511);

            function a(t, e, r = "legacy") {
                const a = (0, n.jsx)(i.TVAppContextProvider, {
                    renderMode: r,
                    children: t
                });
                if ("modern" === r) {
                    const t = (0, o.createRoot)(e);
                    return t.render(a), {
                        render(e) {
                            t.render((0, n.jsx)(i.TVAppContextProvider, {
                                renderMode: r,
                                children: e
                            }))
                        },
                        unmount() {
                            t.unmount()
                        }
                    }
                }
                return s.render(a, e), {
                    render(t) {
                        s.render((0, n.jsx)(i.TVAppContextProvider, {
                            renderMode: r,
                            children: t
                        }), e)
                    },
                    unmount() {
                        s.unmountComponentAtNode(e)
                    }
                }
            }
        },
        148642(t, e, r) {
            "use strict";
            r.d(e, {
                OvernightPrimaryExchangeSnackbar: () => g
            });
            var n = r(89627),
                s = r(727516),
                o = r(167586),
                i = r(413274),
                a = (r(779474), r(457239)),
                l = r(810709),
                c = r(472837),
                u = r(162619),
                d = r(93738);
            const h = "container-JjQO8UAr",
                f = "hidden-JjQO8UAr",
                p = "visible-JjQO8UAr",
                m = "snack-JjQO8UAr";
            class _ {
                show(t) {
                    if (!this._wrap) return;
                    this._clearUnmountTimer(), this._isMounted || (this._chart.widget().append(this._wrap), this._subscribeToEvents(), this._isMounted = !0);
                    const e = (0, i.jsx)("div", {
                        className: m,
                        children: (0, i.jsx)(l.SnackbarDefault, {
                            showCloseButton: !0,
                            onClose: () => {
                                t.onClose(), this.hideAnimated()
                            },
                            actionButtonLabel: d.t(null, {
                                context: "Button that switches the chart to the primary exchange symbol"
                            }, r(699424)),
                            onAction: () => {
                                t.onAction(), this.hideAnimated()
                            },
                            dataQaId: "overnight-primary-exchange-snackbar",
                            children: d.t(null, void 0, r(80964))
                        })
                    });
                    null === this._reactRoot ? this._reactRoot = (0, a.createReactRoot)(e, this._wrap, "modern") : this._reactRoot.render(e), this._updateWrapStyle(), this._isVisible = !0, this._fadeIn(), this._stopAutoCloseTimer(), this._autoCloseTimer = (0, u.createUserInteractionTimer)(() => this.hideAnimated(), 3700, (0, c.createUserInteractionStatus)())
                }
                hideAnimated() {
                    this._wrap && this._isVisible && (this._stopAutoCloseTimer(), this._wrap.classList.remove(p), this._wrap.classList.add(f), this._isVisible = !1, this._unmountTimer = window.setTimeout(() => {
                        this._unmountTimer = null, this._unmount()
                    }, 200))
                }
                destroy() {
                    this._stopAutoCloseTimer(), this._clearUnmountTimer(), this._isVisible = !1, this._unmount(), delete this._wrap
                }
                _fadeIn() {
                    requestAnimationFrame(() => {
                        this._isVisible && (this._wrap ? .classList.remove(f), this._wrap ? .classList.add(p))
                    })
                }
                _unmount() {
                    this._wrap && this._isMounted && (this._reactRoot ? .unmount(), this._reactRoot = null, this._wrap.remove(), this._wrap.classList.remove(p), this._wrap.classList.add(f), this._unsubscribeFromEvents(), this._isMounted = !1)
                }
                _stopAutoCloseTimer() {
                    this._autoCloseTimer ? .cleanup(), this._autoCloseTimer = null
                }
                _clearUnmountTimer() {
                    null !== this._unmountTimer && (clearTimeout(this._unmountTimer), this._unmountTimer = null)
                }
                _subscribeToEvents() {
                    this._chart.getPriceAxisWidthChangedByName("left").subscribe(this, this._updateWrapStyleBound),
                        this._chart.getPriceAxisWidthChangedByName("right").subscribe(this, this._updateWrapStyleBound), this._chart.getResizerDetacher().width.subscribe(this._updateWrapStyleBound)
                }
                _unsubscribeFromEvents() {
                    this._chart.getPriceAxisWidthChangedByName("left").unsubscribe(this, this._updateWrapStyleBound), this._chart.getPriceAxisWidthChangedByName("right").unsubscribe(this, this._updateWrapStyleBound), this._chart.getResizerDetacher().width.unsubscribe(this._updateWrapStyleBound)
                }
                _updateWrapStyle() {
                    if (!this._wrap) return;
                    const t = this._chart.getResizerDetacher().width.value(),
                        e = this._chart.getPriceAxisMaxWidthByName("left"),
                        r = this._chart.getPriceAxisMaxWidthByName("right"),
                        n = Math.max(0, t - e - r - 8);
                    this._wrap.style.bottom = `${this._chart.timeAxisHeight()+4}px`, this._wrap.style.left = `${e+4}px`, this._wrap.style.width = `${n}px`
                }
                constructor(t) {
                    this._reactRoot = null, this._autoCloseTimer = null, this._unmountTimer = null, this._isMounted = !1, this._isVisible = !1, this._chart = t;
                    const e = document.createElement("div");
                    e.dataset.qaId = "overnight-primary-exchange-snackbar-wrapper", e.classList.add(h, f), this._wrap = e, this._updateWrapStyleBound = this._updateWrapStyle.bind(this)
                }
            }
            var y = r(613923),
                b = r(761344);
            const S = "chart.overnightPrimaryExchangeSnackbarDismissed";

            function v() {
                n.TVLocalStorage.setItem(S, "true")
            }
            class g {
                destroy() {
                    this._series.dataEvents().symbolResolved().unsubscribe(this, this._noteStateChange), this._series.properties().childs().interval.unsubscribe(this, this._noteStateChange), this._series.dataEvents().completed().unsubscribe(this, this._onSeriesCompleted), this._renderer ? .destroy(), this._renderer = null
                }
                _noteStateChange() {
                    const t = this._currentState();
                    if (null === t) return !1;
                    const e = null === this._lastSeenState,
                        r = this._lastSeenState !== t;
                    return this._lastSeenState = t, !(e || !r) && (this._pendingOfferState = t, !0)
                }
                _onSeriesCompleted() {
                    this._noteStateChange();
                    const t = this._currentState(),
                        e = this._series.symbolInfo();
                    null !== t && null !== e && this._pendingOfferState === t && (this._pendingOfferState = null, this._shouldOffer(e) && this._offerInFlightFor !== e.pro_name && this._offerPrimaryListing(e))
                }
                _shouldOffer(t) {
                    return function(t) {
                        const {
                            symbolInfo: e,
                            resolution: r,
                            isDismissed: n,
                            isActiveChart: s
                        } = t;
                        return !(n || !s || !(0, b.isBoats)(e)) && y.Interval.parse(r).isIntraday()
                    }({
                        symbolInfo: t,
                        resolution: this._series.interval(),
                        isDismissed: "true" === n.TVLocalStorage.getItem(S),
                        isActiveChart: this._isActive.value()
                    })
                }
                async _offerPrimaryListing(t) {
                    const e = t.pro_name;
                    this._offerInFlightFor = e;
                    try {
                        const r = await (0, s.resolvePrimaryListingSymbol)(e);
                        if (null === r || !this._isStillOn(e) || !this._shouldOffer(t)) return;
                        this._renderer ? ? = new _(this._chart), this._renderer.show({
                            onClose: v,
                            onAction: () => this._switchToPrimaryListing(r, e)
                        })
                    } finally {
                        this._offerInFlightFor = null
                    }
                }
                _switchToPrimaryListing(t, e) {
                    this._isStillOn(e) && (this._series.sessionsTracker() ? .registerIndirectSessionSource("snack_bar"), this._undoModel.setSymbol(this._series, t, o.SubsessionId.TwentyFourHour))
                }
                _currentState() {
                    const t = this._series.symbolInfo();
                    return null === t ? null : `${t.pro_name}|${this._series.interval()}`
                }
                _isStillOn(t) {
                    return this._series.symbolInfo() ? .pro_name === t
                }
                constructor(t, e) {
                    this._renderer = null, this._offerInFlightFor = null, this._lastSeenState = null, this._pendingOfferState = null, this._chart = t, this._undoModel = t.model(), this._series = this._undoModel.mainSeries(), this._isActive = e, this._lastSeenState = this._currentState(), this._series.dataEvents().symbolResolved().subscribe(this, this._noteStateChange), this._series.properties().childs().interval.subscribe(this, this._noteStateChange), this._series.dataEvents().completed().subscribe(this, this._onSeriesCompleted)
                }
            }
        },
        810709(t, e, r) {
            "use strict";
            r.d(e, {
                SnackbarDefault: () => S
            });
            var n = r(413274),
                s = (r(779474), r(914487)),
                o = r.n(s),
                i = r(435903),
                a = r(443641),
                l = r(157101),
                c = r(158343);
            const u = "snackbarButton-Ldm4VJIB";

            function d(t) {
                const {
                    onClick: e,
                    dataQaId: r,
                    children: s
                } = t;
                return (0, n.jsx)(l.SquareButton, {
                    className: u,
                    size: c.ButtonSize.XSmall,
                    "data-qa-id": r,
                    onClick: e,
                    children: s
                })
            }
            var h = r(813588),
                f = r(93738);
            const p = "main-D3CWQ49D",
                m = "extraPaddingRight-D3CWQ49D",
                _ = "middleSlot-D3CWQ49D",
                y = "clamp-D3CWQ49D",
                b = "actionButton-D3CWQ49D";

            function S(t) {
                const {
                    startSlot: e,
                    children: s,
                    showCloseButton: l,
                    onClose: c,
                    actionButtonLabel: u,
                    onAction: S,
                    stretch: v,
                    dataQaId: g
                } = t;
                return (0, n.jsx)(a.Snackbar, {
                    endSection: l ? (0, n.jsx)(i.SnackbarCloseButton, {
                        ariaLabel: f.t(null, {
                            context: "action"
                        }, r(127820)),
                        onClick: c
                    }) : void 0,
                    stretch: v,
                    dataQaId: g,
                    children: (0, n.jsxs)("div", {
                        className: o()(p, l && m),
                        children: [(0, n.jsx)("div", {
                            children: e
                        }), (0, n.jsx)("div", {
                            className: _,
                            children: (0, n.jsx)("div", {
                                className: y,
                                children: s
                            })
                        }), (0, n.jsx)("div", {
                            children: u && (0, n.jsx)("div", {
                                className: b,
                                children: (0, n.jsx)(d, {
                                    dataQaId: `${h.UI_LIB_DATA_QA_ID_PREFIX}snackbar-action-button`,
                                    onClick: S,
                                    children: u
                                })
                            })
                        })]
                    })
                })
            }
        },
        429142(t, e, r) {
            "use strict";
            r.d(e, {
                AppContext: () => n
            });
            const n = (0, r(779474).createContext)({
                isOnMobileAppPage: () => !1,
                isRtl: !1,
                locale: "en",
                renderMode: "legacy"
            })
        },
        637314(t, e, r) {
            "use strict";
            r.d(e, {
                SquareButtonContent: () => f,
                getSquareButtonClasses: () => d
            });
            var n = r(413274),
                s = (r(779474), r(914487)),
                o = r.n(s),
                i = r(22750),
                a = r(598230),
                l = r(158343),
                c = r(3873);
            const u = "apply-overflow-tooltip apply-overflow-tooltip--check-children-recursively apply-overflow-tooltip--allow-text apply-common-tooltip";

            function d(t) {
                const {
                    size: e = l.ButtonSize.Medium,
                    variant: r = l.ButtonVariant.Primary,
                    color: n = l.ButtonColor.Black,
                    stretch: s = !1,
                    startSlot: d,
                    endSlot: h,
                    iconOnly: f = !1,
                    className: p,
                    isGrouped: m,
                    cellState: _,
                    disablePositionAdjustment: y = !1,
                    primaryText: b,
                    secondaryText: S,
                    isAnchor: v = !1
                } = t, g = function(t) {
                    let e = "";
                    return 0 !== t && (t & a.ControlRemoveRoundBorder.TopLeft && (e = o()(e, c.default["no-corner-top-left"])), t & a.ControlRemoveRoundBorder.TopRight && (e = o()(e, c.default["no-corner-top-right"])), t & a.ControlRemoveRoundBorder.BottomRight && (e = o()(e, c.default["no-corner-bottom-right"])), t & a.ControlRemoveRoundBorder.BottomLeft && (e = o()(e, c.default["no-corner-bottom-left"]))), e
                }((0, i.getGroupCellRemoveRoundBorders)(_)), C = f && (d || h);
                return o()(p, c.default.button, c.default[e], c.default[n], c.default[r], s && c.default.stretch, d && c.default.withStartIcon, h && c.default.withEndIcon, C && c.default.iconOnly, g, m && c.default.grouped, m && !y && c.default.adjustPosition, m && _.isTop && c.default.firstRow, m && _.isLeft && c.default.firstCol, b && S && c.default.multilineContent, v && c.default.link, u)
            }

            function h(t) {
                return t.primaryText && t.secondaryText && (0, n.jsxs)("div", {
                    className: o()(c.default.textWrap, u),
                    children: [(0, n.jsxs)("span", {
                        className: c.default.primaryText,
                        children: [" ", t.primaryText, " "]
                    }), "string" == typeof t.secondaryText ? (0, n.jsxs)("span", {
                        className: c.default.secondaryText,
                        children: [" ", t.secondaryText, " "]
                    }) : (0, n.jsxs)("span", {
                        className: c.default.secondaryText,
                        children: [(0, n.jsx)("span", {
                            children: t.secondaryText.firstLine
                        }), (0, n.jsx)("span", {
                            children: t.secondaryText.secondLine
                        })]
                    })]
                })
            }

            function f(t) {
                const {
                    startSlot: e,
                    iconOnly: r,
                    children: s,
                    endSlot: i,
                    primaryText: a,
                    secondaryText: l
                } = t;
                if (e && i && r) return (0, n.jsx)("span", {
                    className: o()(c.default.slot, c.default.startSlotWrap),
                    children: e
                });
                const u = r && (e ? ? i),
                    d = !e && !i && !r && !s && a && l;
                return (0, n.jsxs)(n.Fragment, {
                    children: [e && (0, n.jsx)("span", {
                        className: o()(c.default.slot, c.default.startSlotWrap),
                        children: e
                    }), s && !u && (0, n.jsx)("span", {
                        className: c.default.content,
                        children: s
                    }), i && (0, n.jsx)("span", {
                        className: o()(c.default.slot, c.default.endSlotWrap),
                        children: i
                    }), d && !u && h(t)]
                })
            }
        },
        157101(t, e, r) {
            "use strict";
            r.d(e, {
                SquareButton: () => d
            });
            var n = r(413274),
                s = r(779474),
                o = r(190276),
                i = r(357228),
                a = r(715639);

            function l(t, e) {
                return r => {
                    if (e) return r.preventDefault(), void r.stopPropagation();
                    t ? .(r)
                }
            }
            var c = r(637314);

            function u(t) {
                const {
                    className: e,
                    color: r,
                    variant: n,
                    size: s,
                    stretch: o,
                    iconOnly: i,
                    startSlot: l,
                    endSlot: c,
                    primaryText: u,
                    secondaryText: d,
                    ...h
                } = t;
                return { ...h,
                    ...(0, a.filterDataProps)(t),
                    ...(0, a.filterAriaProps)(t)
                }
            }

            function d(t) {
                const {
                    reference: e,
                    tooltipText: r,
                    disabled: a,
                    onClick: d,
                    onMouseOver: h,
                    onMouseOut: f,
                    onMouseDown: p,
                    onMouseEnter: m,
                    ariaDisabled: _,
                    ...y
                } = t, {
                    isGrouped: b,
                    cellState: S,
                    disablePositionAdjustment: v
                } = (0, s.useContext)(i.ControlGroupContext), g = (0, c.getSquareButtonClasses)({ ...y,
                    isGrouped: b,
                    cellState: S,
                    disablePositionAdjustment: v
                }), C = r ? ? (t.primaryText ? [t.primaryText, t.secondaryText].join(" ") : (0, o.getTextForTooltip)(t.children));
                return (0, n.jsx)("button", { ...u(y),
                    "aria-disabled": a || _,
                    tabIndex: t.tabIndex ? ? (a ? -1 : 0),
                    className: g,
                    ref: e,
                    onClick: l(d, a),
                    onMouseDown: l(p, a),
                    onMouseOver: l(h, a),
                    onMouseOut: l(f, a),
                    onMouseEnter: l(m, a),
                    "data-overflow-tooltip-text": C,
                    children: (0, n.jsx)(c.SquareButtonContent, { ...y
                    })
                })
            }
        },
        357228(t, e, r) {
            "use strict";
            r.d(e, {
                ControlGroupContext: () => n
            });
            const n = r(779474).createContext({
                isGrouped: !1,
                cellState: {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                }
            })
        },
        22750(t, e, r) {
            "use strict";
            r.d(e, {
                getGroupCellRemoveRoundBorders: () => s
            });
            var n = r(598230);

            function s(t) {
                let e = 0;
                return t.isTop && t.isLeft || (e += n.ControlRemoveRoundBorder.TopLeft), t.isTop && t.isRight || (e += n.ControlRemoveRoundBorder.TopRight), t.isBottom && t.isLeft || (e += n.ControlRemoveRoundBorder.BottomLeft), t.isBottom && t.isRight || (e += n.ControlRemoveRoundBorder.BottomRight), e
            }
        },
        598230(t, e, r) {
            "use strict";
            r.d(e, {
                ControlBorderStyle: () => s,
                ControlIntent: () => o,
                ControlRemoveRoundBorder: () => i,
                ControlSize: () => n
            });
            var n = function(t) {
                    return t.XXSmall = "xxsmall", t.XSmall = "xsmall", t.Small = "small", t.Medium = "medium", t.Large = "large", t
                }({}),
                s = function(t) {
                    return t.None = "none", t.Thick = "thick", t.Thin = "thin", t
                }({}),
                o = function(t) {
                    return t.Default = "default", t.Primary = "primary", t.Success = "success", t.Warning = "warning", t.Danger = "danger", t
                }({}),
                i = function(t) {
                    return t[t.TopLeft = 1] = "TopLeft", t[t.TopRight = 2] = "TopRight", t[t.BottomRight = 4] = "BottomRight", t[t.BottomLeft = 8] = "BottomLeft", t[t.Left = 9] = "Left", t[t.Right = 6] = "Right", t[t.Top = 3] = "Top", t[t.Bottom = 12] = "Bottom", t[t.All = 15] = "All", t
                }({})
        },
        426669(t, e, r) {
            "use strict";
            r.d(e, {
                Divider: () => l
            });
            var n = r(413274),
                s = (r(779474), r(914487)),
                o = r.n(s),
                i = r(825055);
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

            function l(t) {
                const {
                    className: e,
                    type: r = i.DividerType.Secondary,
                    size: s = i.DividerSize.Small,
                    orientation: l = i.DividerOrientation.Horizontal,
                    fitContent: c = !1
                } = t, u = o()(e, a.divider, a[`size-${s}`], a[`type-${r}`], a[`orientation-${l}`], c && a["fit-content"]);
                return (0, n.jsx)("hr", {
                    className: u,
                    "aria-orientation": l
                })
            }
        },
        825055(t, e, r) {
            "use strict";
            r.d(e, {
                DividerOrientation: () => o,
                DividerSize: () => n,
                DividerType: () => s
            });
            var n = function(t) {
                    return t.XSmall = "xsmall", t.Small = "small", t.Medium = "medium", t.Large = "large", t.XLarge = "xlarge", t.XXLarge = "xxlarge", t
                }({}),
                s = function(t) {
                    return t.Primary = "primary", t.Secondary = "secondary", t
                }({}),
                o = function(t) {
                    return t.Horizontal = "horizontal", t.Vertical = "vertical", t
                }({})
        },
        983065(t, e, r) {
            "use strict";
            r.d(e, {
                BlockIcon: () => c
            });
            var n = r(413274),
                s = r(914487),
                o = r.n(s),
                i = r(779474),
                a = r(286499),
                l = r(388967);
            const c = i.forwardRef((t, e) => {
                const {
                    className: r,
                    icon: s,
                    ariaLabel: i,
                    ariaLabelledby: c,
                    title: u,
                    ...d
                } = t, h = d;
                return (0, n.jsx)(a.CommonIcon, {
                    className: o()(r, l.default.blockIcon),
                    ref: e,
                    icon: s,
                    ariaLabel: i,
                    ariaLabelledby: c,
                    title: u,
                    ...h
                })
            })
        },
        286499(t, e, r) {
            "use strict";
            r.d(e, {
                CommonIcon: () => s
            });
            var n = r(413274);
            const s = r(779474).forwardRef((t, e) => {
                const {
                    className: r,
                    ariaLabel: s,
                    ariaLabelledby: o,
                    title: i,
                    icon: a = "",
                    ...l
                } = t, c = l, u = !(!s && !o);
                return (0, n.jsx)("span", {
                    "aria-label": s,
                    "aria-labelledby": o,
                    "aria-hidden": !u,
                    ref: e,
                    role: "img",
                    dangerouslySetInnerHTML: {
                        __html: a
                    },
                    className: r,
                    title: i,
                    ...c
                })
            })
        },
        435903(t, e, r) {
            "use strict";
            r.d(e, {
                SnackbarCloseButton: () => c
            });
            var n = r(413274),
                s = (r(779474), r(983065)),
                o = r(813588),
                i = r(162892),
                a = r.n(i);
            const l = "close-r5FY3Dn6";

            function c(t) {
                const {
                    onClick: e,
                    ariaLabel: r
                } = t;
                return (0, n.jsx)("button", {
                    onClick: e,
                    className: l,
                    "data-qa-id": `${o.UI_LIB_DATA_QA_ID_PREFIX}snackbar-close-button`,
                    children: (0, n.jsx)(s.BlockIcon, {
                        icon: a(),
                        ariaLabel: r
                    })
                })
            }
        },
        443641(t, e, r) {
            "use strict";
            r.d(e, {
                Snackbar: () => h
            });
            var n = r(413274),
                s = (r(779474), r(914487)),
                o = r.n(s),
                i = r(426669),
                a = r(825055);
            const l = "box-EwTQWKpu",
                c = "middleSlot-EwTQWKpu",
                u = "ensSlot-EwTQWKpu",
                d = "stretch-EwTQWKpu";

            function h(t) {
                const {
                    children: e,
                    endSection: r,
                    stretch: s = !1,
                    dataQaId: h
                } = t;
                return (0, n.jsxs)("div", {
                    className: o()(l, s && d),
                    "data-qa-id": h,
                    children: [(0, n.jsx)("div", {
                        className: c,
                        children: e
                    }), r && (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsx)("div", {
                            children: (0, n.jsx)(i.Divider, {
                                orientation: a.DividerOrientation.Vertical,
                                size: a.DividerSize.XSmall
                            })
                        }), (0, n.jsx)("div", {
                            className: u,
                            children: r
                        })]
                    })]
                })
            }
        },
        279176(t, e, r) {
            "use strict";

            function n(t, e) {
                let r;
                const n = () => {
                    clearTimeout(r), r = void 0
                };
                return {
                    start: () => {
                        n(), r = setTimeout(t, e)
                    },
                    reset: n
                }
            }
            r.d(e, {
                createTimer: () => n
            })
        },
        162619(t, e, r) {
            "use strict";
            r.d(e, {
                createUserInteractionTimer: () => s
            });
            var n = r(279176);

            function s(t, e, r) {
                const s = (0, n.createTimer)(() => {
                        a(), t()
                    }, e),
                    o = () => {
                        r.value ? s.reset() : s.start()
                    },
                    i = r.subscribe(o);

                function a() {
                    s.reset(), i()
                }
                return o(), {
                    cleanup: a
                }
            }
        },
        715639(t, e, r) {
            "use strict";

            function n(t) {
                return o(t, i)
            }

            function s(t) {
                return o(t, a)
            }

            function o(t, e) {
                const r = Object.entries(t).filter(e),
                    n = {};
                for (const [t, e] of r) n[t] = e;
                return n
            }

            function i(t) {
                const [e, r] = t;
                return 0 === e.indexOf("data-") && "string" == typeof r
            }

            function a(t) {
                return 0 === t[0].indexOf("aria-")
            }

            function l(t, e) {
                const r = n(t);
                return e && (r["data-qa-id"] = e), r
            }
            r.d(e, {
                filterAriaProps: () => s,
                filterCheckedDataProps: () => l,
                filterDataProps: () => n,
                filterProps: () => o,
                isAriaAttribute: () => a,
                isDataAttribute: () => i
            })
        },
        813588(t, e, r) {
            "use strict";
            r.d(e, {
                UI_LIB_DATA_QA_ID_PREFIX: () => i,
                concatIfNotNull: () => o,
                dataQaIds: () => s
            });
            var n = r(887638);

            function s(t, e) {
                return [t, e].filter(n.isExistent).join(" ")
            }

            function o(t, e) {
                if ((0, n.isExistent)(e)) return [t, e].join(" ")
            }
            const i = "ui-lib-"
        },
        190276(t, e, r) {
            "use strict";
            r.d(e, {
                getTextForTooltip: () => i
            });
            var n = r(779474);
            const s = t => (0, n.isValidElement)(t) && Boolean(t.props.children),
                o = (t, e = !0) => null == t || "boolean" == typeof t || "{}" === JSON.stringify(t) ? "" : t.toString() + (e ? " " : ""),
                i = t => Array.isArray(t) || (0, n.isValidElement)(t) ? n.Children.toArray(t).reduce((t, e) => {
                    let r = "";
                    return r = (0, n.isValidElement)(e) && s(e) ? i(e.props.children) : (0, n.isValidElement)(e) && !s(e) ? "" : o(e), t.concat(r)
                }, "").trim() : o(t, !1)
        },
        887638(t, e, r) {
            "use strict";

            function n(t) {
                return null != t
            }
            r.d(e, {
                isExistent: () => n
            })
        },
        472837(t, e, r) {
            "use strict";

            function n() {
                const t = new Set,
                    e = new Set;
                const r = {
                    update: function(n, s) {
                        n ? e.add(s) : e.delete(s);
                        const o = e.size > 0;
                        r.value !== o && (r.value = o, t.forEach(t => {
                            t(n)
                        }))
                    },
                    value: !1,
                    subscribe: function(e) {
                        return t.add(e), () => {
                            t.delete(e)
                        }
                    }
                };
                return r
            }
            r.d(e, {
                createUserInteractionStatus: () => n
            })
        },
        75894(t, e, r) {
            "use strict";
            r.d(e, {
                QuoteSessionSnapshoter: () => d
            });
            var n = r(722938),
                s = r(102352),
                o = r(946073),
                i = r(826408),
                a = r(77564),
                l = r(663472),
                c = r(567146);
            const u = new Map([
                ["change", "ch"],
                ["last_price", "lp"],
                ["change_percent", "chp"],
                ["update_mode_seconds", null]
            ]);
            new Map([
                ["ch", "change"],
                ["lp", "last_price"],
                ["chp", "change_percent"]
            ]);
            class d {
                getSnapshotSync(t, e) {
                    const r = d.cache.get(t);
                    return r && this._isSnapshotReady(r, {
                        fields: e,
                        timestamp: null
                    }) ? r : null
                }
                getSnapshotsForAllSync(t, e) {
                    return t.map(t => this.getSnapshotSync(t, e))
                }
                getSnapshot(t, e, r) {
                    const n = r ? .signal ? ? null,
                        s = r ? .freshness,
                        a = void 0 !== s ? Date.now() - s : null;
                    return new Promise((r, s) => {
                        if (n && n.aborted) throw (0, o.createAbortError)();
                        const l = () => {
                                this._onSymbolData.unsubscribe(this, c), s((0, o.createAbortError)())
                            },
                            c = (s = t) => {
                                if (s !== t) return;
                                const o = d.cache.get(t);
                                o && this._isSnapshotReady(o, {
                                    timestamp: a,
                                    symbol: t,
                                    fields: e
                                }) && (this._onSymbolData.unsubscribe(this, c), n ? .removeEventListener("abort", l), r(o))
                            };
                        if (!(() => {
                                const n = d.cache.get(t);
                                if (!n) return !1;
                                const s = (0, i.ensureNotNull)(d.cache.getTimes(t));
                                return !!this._isSnapshotReady(n, {
                                    fields: e,
                                    symbol: t,
                                    timestamp: a,
                                    times: s
                                }) && (r(n), !0)
                            })() && (n ? .addEventListener("abort", l, {
                                once: !0
                            }), this._onSymbolData.subscribe(this, c), !this._incomplete.has(t))) {
                            if (this._updatedFields.set(t, new Set), this._incomplete.add(t), !this._connected) return;
                            if (null === this._batcher) {
                                const e = this._batcher = {
                                    symbols: new Set([t]),
                                    promise: Promise.resolve().then(() => {
                                        this._batcher === e && (this._session.quoteAddSymbols([...e.symbols]), this._batcher = null)
                                    })
                                }
                            } else this._batcher.symbols.add(t)
                        }
                    })
                }
                getSnapshotsForAll(t, e, r) {
                    return Promise.all(t.map(t => this.getSnapshot(t, e, r)))
                }
                static relax(t) {
                    return t
                }
                static isSuccess(t) {
                    return "error" !== t.status
                }
                static hasAllFields(t, e) {
                    for (const r of Array.from(e))
                        if (!t.hasOwnProperty(r)) return !1;
                    return !0
                }
                _isSnapshotReady(t, e) {
                    const {
                        fields: r,
                        timestamp: n,
                        times: s,
                        symbol: o
                    } = e;
                    return "error" === t.status || (null !== n && s ? this._isAllFieldsUpToDate(t, s, r, n) : null !== n && o ? this._isAllFieldsUpdated(t, o, r) : this._hasAllFields(t, r))
                }
                _isAllFieldsUpdated(t, e, r) {
                    if ("error" === t.status) return !0;
                    const n = this._updatedFields.get(e);
                    if (!n || !n.size) return !1;
                    for (const t of Array.from(r))
                        if (!n.has(t)) return !1;
                    return !0
                }
                _hasAllFields(t, e) {
                    return d.hasAllFields(t.values, Array.from(e))
                }
                _isAllFieldsUpToDate(t, e, r, n) {
                    if ("error" === t.status) return !0;
                    if (!e) return !1;
                    for (const t of Array.from(r)) {
                        const r = e.get(t);
                        if (!e.has(t) || void 0 === r) return !1;
                        if (r < n) return !1
                    }
                    return !0
                }
                _handleConnected() {
                    if (this._fields.size > 0) {
                        const t = [...this._fields].flatMap(t => {
                            const e = u.get(t);
                            return null !== e ? e ? ? t : []
                        });
                        this._session.quoteSetFields(t)
                    }
                    this._incomplete.size > 0 && this._session.quoteAddSymbols([...this._incomplete])
                }
                _handleCompleteData(t) {
                    const e = d.cache.get(t) ? ? {
                        symbolname: t,
                        status: "ok",
                        values: {}
                    };
                    d.cache.update(e, this._fields, !0), this._updatedFields.set(t, this._fields), this._session.quoteRemoveSymbols([t]), this._incomplete.delete(t), this._onSymbolData.fire(t)
                }
                _handleSymbolData(t) {
                    (0, a.normalizeUpdateMode)(t.values), d.cache.update(t, this._fields, !1);
                    const e = t.symbolname,
                        r = (0, i.ensureDefined)(this._updatedFields.get(e)),
                        n = new Set(r);
                    for (const e of this._fields) t.values.hasOwnProperty(e) && n.add(e);
                    this._updatedFields.set(e, n), "error" === t.status ? this._handleCompleteData(e) : this._onSymbolData.fire(e)
                }
                constructor(t) {
                    if (this._onSymbolData = new n.Delegate, this._incomplete = new Set, this._updatedFields = new Map, this._connected = !1, this._batcher = null, this._handler = t => {
                            switch (t.method) {
                                case "connected":
                                    this._connected || (this._connected = !0,
                                        this._handleConnected());
                                    break;
                                case "quote_symbol_data":
                                    this._connected && this._handleSymbolData(t.params[0]);
                                    break;
                                case "quote_completed":
                                    this._connected && this._handleCompleteData(t.params[0]);
                                    break;
                                case "disconnected":
                                    this._connected && (this._connected = !1, this._batcher = null)
                            }
                        }, 0 === t.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: e = l.QuoteSession
                    } = t;
                    this._fields = new Set(t.fields), this._session = new e(t.api, ["snapshoter", t.name, (0, s.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
            }
            d.cache = c.QUOTE_FIELDS_CACHE
        },
        979682(t, e, r) {
            "use strict";
            var n = r(214041);
            e.createRoot = n.createRoot, n.hydrateRoot
        },
        214041(t, e, r) {
            "use strict";
            ! function t() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(t)
                } catch (t) {
                    console.error(t)
                }
            }(), t.exports = r(591951)
        },
        278034(t, e, r) {
            "use strict";
            var n = r(779474),
                s = Symbol.for("react.element"),
                o = Symbol.for("react.fragment"),
                i = Object.prototype.hasOwnProperty,
                a = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
                l = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function c(t, e, r) {
                var n, o = {},
                    c = null,
                    u = null;
                for (n in void 0 !== r && (c = "" + r), void 0 !== e.key && (c = "" + e.key), void 0 !== e.ref && (u = e.ref), e) i.call(e, n) && !l.hasOwnProperty(n) && (o[n] = e[n]);
                if (t && t.defaultProps)
                    for (n in e = t.defaultProps) void 0 === o[n] && (o[n] = e[n]);
                return {
                    $$typeof: s,
                    type: t,
                    key: c,
                    ref: u,
                    props: o,
                    _owner: a.current
                }
            }
            e.Fragment = o, e.jsx = c, e.jsxs = c
        },
        122749(t, e) {
            "use strict";
            var r = Symbol.for("react.element"),
                n = Symbol.for("react.portal"),
                s = Symbol.for("react.fragment"),
                o = Symbol.for("react.strict_mode"),
                i = Symbol.for("react.profiler"),
                a = Symbol.for("react.provider"),
                l = Symbol.for("react.context"),
                c = Symbol.for("react.forward_ref"),
                u = Symbol.for("react.suspense"),
                d = Symbol.for("react.memo"),
                h = Symbol.for("react.lazy"),
                f = Symbol.iterator;
            var p = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                m = Object.assign,
                _ = {};

            function y(t, e, r) {
                this.props = t, this.context = e, this.refs = _, this.updater = r || p
            }

            function b() {}

            function S(t, e, r) {
                this.props = t, this.context = e, this.refs = _, this.updater = r || p
            }
            y.prototype.isReactComponent = {}, y.prototype.setState = function(t, e) {
                if ("object" != typeof t && "function" != typeof t && null != t) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, t, e, "setState")
            }, y.prototype.forceUpdate = function(t) {
                this.updater.enqueueForceUpdate(this, t, "forceUpdate")
            }, b.prototype = y.prototype;
            var v = S.prototype = new b;
            v.constructor = S, m(v, y.prototype), v.isPureReactComponent = !0;
            var g = Array.isArray,
                C = Object.prototype.hasOwnProperty,
                w = {
                    current: null
                },
                x = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function E(t, e, n) {
                var s, o = {},
                    i = null,
                    a = null;
                if (null != e)
                    for (s in void 0 !== e.ref && (a = e.ref), void 0 !== e.key && (i = "" + e.key), e) C.call(e, s) && !x.hasOwnProperty(s) && (o[s] = e[s]);
                var l = arguments.length - 2;
                if (1 === l) o.children = n;
                else if (1 < l) {
                    for (var c = Array(l), u = 0; u < l; u++) c[u] = arguments[u + 2];
                    o.children = c
                }
                if (t && t.defaultProps)
                    for (s in l = t.defaultProps) void 0 === o[s] && (o[s] = l[s]);
                return {
                    $$typeof: r,
                    type: t,
                    key: i,
                    ref: a,
                    props: o,
                    _owner: w.current
                }
            }

            function T(t) {
                return "object" == typeof t && null !== t && t.$$typeof === r
            }
            var L = /\/+/g;

            function A(t, e) {
                return "object" == typeof t && null !== t && null != t.key ? function(t) {
                    var e = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + t.replace(/[=:]/g, function(t) {
                        return e[t]
                    })
                }("" + t.key) : e.toString(36)
            }

            function R(t, e, s, o, i) {
                var a = typeof t;
                "undefined" !== a && "boolean" !== a || (t = null);
                var l = !1;
                if (null === t) l = !0;
                else switch (a) {
                    case "string":
                    case "number":
                        l = !0;
                        break;
                    case "object":
                        switch (t.$$typeof) {
                            case r:
                            case n:
                                l = !0
                        }
                }
                if (l) return i = i(l = t), t = "" === o ? "." + A(l, 0) : o, g(i) ? (s = "", null != t && (s = t.replace(L, "$&/") + "/"), R(i, e, s, "", function(t) {
                    return t
                })) : null != i && (T(i) && (i = function(t, e) {
                    return {
                        $$typeof: r,
                        type: t.type,
                        key: e,
                        ref: t.ref,
                        props: t.props,
                        _owner: t._owner
                    }
                }(i, s + (!i.key || l && l.key === i.key ? "" : ("" + i.key).replace(L, "$&/") + "/") + t)), e.push(i)), 1;
                if (l = 0, o = "" === o ? "." : o + ":", g(t))
                    for (var c = 0; c < t.length; c++) {
                        var u = o + A(a = t[c], c);
                        l += R(a, e, s, u, i)
                    } else if (u = function(t) {
                            return null === t || "object" != typeof t ? null : "function" == typeof(t = f && t[f] || t["@@iterator"]) ? t : null
                        }(t), "function" == typeof u)
                        for (t = u.call(t), c = 0; !(a = t.next()).done;) l += R(a = a.value, e, s, u = o + A(a, c++), i);
                    else if ("object" === a) throw e = String(t), Error("Objects are not valid as a React child (found: " + ("[object Object]" === e ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead.");
                return l
            }

            function O(t, e, r) {
                if (null == t) return t;
                var n = [],
                    s = 0;
                return R(t, n, "", "", function(t) {
                    return e.call(r, t, s++)
                }), n
            }

            function j(t) {
                if (-1 === t._status) {
                    var e = t._result;
                    (e = e()).then(function(e) {
                        0 !== t._status && -1 !== t._status || (t._status = 1, t._result = e)
                    }, function(e) {
                        0 !== t._status && -1 !== t._status || (t._status = 2, t._result = e)
                    }), -1 === t._status && (t._status = 0, t._result = e)
                }
                if (1 === t._status) return t._result.default;
                throw t._result
            }
            var D = {
                    current: null
                },
                k = {
                    transition: null
                },
                B = {
                    ReactCurrentDispatcher: D,
                    ReactCurrentBatchConfig: k,
                    ReactCurrentOwner: w
                };
            e.Children = {
                map: O,
                forEach: function(t, e, r) {
                    O(t, function() {
                        e.apply(this, arguments)
                    }, r)
                },
                count: function(t) {
                    var e = 0;
                    return O(t, function() {
                        e++
                    }), e
                },
                toArray: function(t) {
                    return O(t, function(t) {
                        return t
                    }) || []
                },
                only: function(t) {
                    if (!T(t)) throw Error("React.Children.only expected to receive a single React element child.");
                    return t
                }
            }, e.Component = y, e.Fragment = s, e.Profiler = i, e.PureComponent = S, e.StrictMode = o, e.Suspense = u, e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = B, e.cloneElement = function(t, e, n) {
                if (null == t) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + t + ".");
                var s = m({}, t.props),
                    o = t.key,
                    i = t.ref,
                    a = t._owner;
                if (null != e) {
                    if (void 0 !== e.ref && (i = e.ref, a = w.current), void 0 !== e.key && (o = "" + e.key), t.type && t.type.defaultProps) var l = t.type.defaultProps;
                    for (c in e) C.call(e, c) && !x.hasOwnProperty(c) && (s[c] = void 0 === e[c] && void 0 !== l ? l[c] : e[c])
                }
                var c = arguments.length - 2;
                if (1 === c) s.children = n;
                else if (1 < c) {
                    l = Array(c);
                    for (var u = 0; u < c; u++) l[u] = arguments[u + 2];
                    s.children = l
                }
                return {
                    $$typeof: r,
                    type: t.type,
                    key: o,
                    ref: i,
                    props: s,
                    _owner: a
                }
            }, e.createContext = function(t) {
                return (t = {
                    $$typeof: l,
                    _currentValue: t,
                    _currentValue2: t,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                    _defaultValue: null,
                    _globalName: null
                }).Provider = {
                    $$typeof: a,
                    _context: t
                }, t.Consumer = t
            }, e.createElement = E, e.createFactory = function(t) {
                var e = E.bind(null, t);
                return e.type = t, e
            }, e.createRef = function() {
                return {
                    current: null
                }
            }, e.forwardRef = function(t) {
                return {
                    $$typeof: c,
                    render: t
                }
            }, e.isValidElement = T, e.lazy = function(t) {
                return {
                    $$typeof: h,
                    _payload: {
                        _status: -1,
                        _result: t
                    },
                    _init: j
                }
            }, e.memo = function(t, e) {
                return {
                    $$typeof: d,
                    type: t,
                    compare: void 0 === e ? null : e
                }
            }, e.startTransition = function(t) {
                var e = k.transition;
                k.transition = {};
                try {
                    t()
                } finally {
                    k.transition = e
                }
            }, e.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, e.useCallback = function(t, e) {
                return D.current.useCallback(t, e)
            }, e.useContext = function(t) {
                return D.current.useContext(t)
            }, e.useDebugValue = function() {}, e.useDeferredValue = function(t) {
                return D.current.useDeferredValue(t)
            }, e.useEffect = function(t, e) {
                return D.current.useEffect(t, e)
            }, e.useId = function() {
                return D.current.useId()
            }, e.useImperativeHandle = function(t, e, r) {
                return D.current.useImperativeHandle(t, e, r)
            }, e.useInsertionEffect = function(t, e) {
                return D.current.useInsertionEffect(t, e)
            }, e.useLayoutEffect = function(t, e) {
                return D.current.useLayoutEffect(t, e)
            }, e.useMemo = function(t, e) {
                return D.current.useMemo(t, e)
            }, e.useReducer = function(t, e, r) {
                return D.current.useReducer(t, e, r)
            }, e.useRef = function(t) {
                return D.current.useRef(t)
            }, e.useState = function(t) {
                return D.current.useState(t)
            }, e.useSyncExternalStore = function(t, e, r) {
                return D.current.useSyncExternalStore(t, e, r)
            }, e.useTransition = function() {
                return D.current.useTransition()
            }, e.version = "18.2.0"
        },
        779474(t, e, r) {
            "use strict";
            t.exports = r(122749)
        },
        413274(t, e, r) {
            "use strict";
            t.exports = r(278034)
        },
        162892(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" fill-rule="evenodd" d="m21.354 7.354-.707-.708L14 13.293 7.354 6.646l-.708.708L13.293 14l-6.647 6.647.708.707L14 14.707l6.647 6.647q.352-.354.707-.707L14.707 14z"/></svg>'
        }
    }
]);