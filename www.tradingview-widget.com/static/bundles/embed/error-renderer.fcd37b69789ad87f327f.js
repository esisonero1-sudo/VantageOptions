(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [60969, 71185], {
        914487(e, t) {
            var r;
            ! function() {
                "use strict";
                var n = {}.hasOwnProperty;

                function o() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var r = arguments[t];
                        if (r) {
                            var s = typeof r;
                            if ("string" === s || "number" === s) e.push(r);
                            else if (Array.isArray(r) && r.length) {
                                var a = o.apply(null, r);
                                a && e.push(a)
                            } else if ("object" === s)
                                for (var i in r) n.call(r, i) && r[i] && e.push(i)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (o.default = o, e.exports = o) : void 0 === (r = function() {
                    return o
                }.apply(t, [])) || (e.exports = r)
            }()
        },
        727516(e, t, r) {
            "use strict";
            r.r(t), r.d(t, {
                resolvePrimaryListingSymbol: () => l,
                resolveUnderlyingSymbol: () => i,
                snapshoter: () => a
            });
            var n = r(958409),
                o = r(44144);
            const s = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "logo", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol", "documents"]),
                a = (0, n.default)(() => (0, o.createSnapshoter)({
                    name: "basic-symbol-quotes",
                    fields: [...s]
                }));
            async function i(e) {
                const t = await a().getSnapshot(e, new Set(["underlying-symbol"]));
                if ("error" === t.status) return null;
                const r = t.values["underlying-symbol"];
                return r || null
            }
            async function l(e) {
                const t = await a().getSnapshot(e, new Set(["symbol-primaryname"]));
                if ("error" === t.status) return null;
                const r = t.values["symbol-primaryname"];
                return r && r !== e ? r : null
            }
        },
        44144(e, t, r) {
            "use strict";
            r.d(t, {
                createSnapshoter: () => s
            });
            var n = r(75894),
                o = r(252451);

            function s(e) {
                return new n.QuoteSessionSnapshoter({ ...e,
                    api: (0, o.getChartApi)()
                })
            }
        },
        384439(e, t, r) {
            "use strict";
            r.d(t, {
                ErrorRenderer: () => O
            });
            var n = r(742986),
                o = r(93738),
                s = r(414417),
                a = r(535122),
                i = r(762304),
                l = r(958527),
                u = r(669569),
                c = r(727516);
            var d = r(153855),
                p = r(252451),
                h = r(486761),
                f = r(779474),
                _ = r(371814),
                m = r(699158),
                y = r(465353),
                b = r(642032);
            const g = o.t(null, {
                context: "Volume footprint tick data empty state button"
            }, r(112032));

            function S(e, t) {
                switch (t) {
                    case "not_entitled":
                        return {
                            title: o.t(null, {
                                context: "Volume footprint tick data empty state"
                            }, r(126208)),
                            message: (0, f.createElement)(_.Interpolate, {
                                tags: {
                                    upgradeLink: _.Interpolate.linkButton({
                                        onClick: v
                                    })
                                },
                                children: o.t(null, void 0, r(923163))
                            }),
                            icon: "ufo-and-cow",
                            buttons: [{
                                name: g,
                                onClick: () => k(e)
                            }]
                        };
                    case "unavailable_for_symbol":
                        return {
                            title: o.t(null, {
                                context: "Volume footprint tick data empty state"
                            }, r(983496)),
                            message: (0, f.createElement)(_.Interpolate, {
                                tags: {
                                    turnOffLink: _.Interpolate.linkButton({
                                        onClick: () => k(e)
                                    })
                                },
                                children: o.t(null, void 0, r(646573))
                            }),
                            icon: "ufo-and-cow",
                            buttons: [{
                                name: g,
                                onClick: () => k(e)
                            }]
                        };
                    case "unsupported_resolution":
                        return {
                            title: o.t(null, {
                                context: "Volume footprint tick data empty state"
                            }, r(108206)),
                            message: o.t(null, void 0, r(772839)),
                            icon: "unsupported-resolution",
                            buttons: [{
                                name: o.t(null, {
                                    context: "Volume footprint tick data empty state button"
                                }, r(375230)),
                                onClick: () => function(e) {
                                    const t = e.model();
                                    t.setResolution(t.mainSeries(), "1D")
                                }(e)
                            }]
                        }
                }
            }

            function v() {
                (0, b.enableTickCalculationOrGoPro)(() => {})
            }

            function k(e) {
                const t = e.model(),
                    r = (0, m.volumeFootprintTickData)(t.mainSeries());
                t.setProperty(r, !1, y.tickCalculationUndoText)
            }
            var E = r(461165),
                C = r(122626),
                w = r(111466),
                R = r(42762),
                T = r(341456);
            const A = o.t(null, {
                context: "Symbol error empty state"
            }, r(97580));

            function D(e) {
                switch (e.reason) {
                    case "unsupported_resolution":
                        return o.t(null, {
                            replace: {
                                intervals: (t = e.supportedResolutions, t.map(e => e).join(", "))
                            }
                        }, r(860389));
                    case "less_than_frequency":
                        return o.t(null, void 0, r(778448));
                    case "unsupported_ticks":
                        return o.t(null, void 0, r(529396))
                }
                var t
            }

            function F(e) {
                switch (e.reason) {
                    case "unsupported_resolution":
                        return o.t(null, void 0, r(465313));
                    case "less_than_frequency":
                        return o.t(null, {
                            replace: {
                                resolution: e.applicableResolution
                            }
                        }, r(541570));
                    case "unsupported_ticks":
                        return o.t(null, void 0, r(255763))
                }
            }

            function x(e) {
                switch (e.reason) {
                    case "unsupported_resolution":
                        return o.t(null, {
                            context: "Symbol error empty state",
                            replace: {
                                resolution: e.applicableResolution
                            }
                        }, r(824340));
                    case "less_than_frequency":
                    case "unsupported_ticks":
                        return o.t(null, {
                            replace: {
                                resolution: e.applicableResolution
                            }
                        }, r(830385))
                }
            }

            function P(e) {
                return e ? { ...e,
                    message: "string" == typeof e.message ? (t = e.message, t ? (0, w.formatStudyError)(t) : void 0) : e.message
                } : null;
                var t
            }
            class O {
                destroy() {
                    this._banErrorMessage.destroy(), this._errorCardRenderer ? .then(e => {
                        e.container.remove(), e.destroy()
                    }), this._paneWidgetErrorMessage.destroy(), this._chartWidget.destroy()
                }
                updatePaneWidgets() {
                    this._updatePaneWidgets()
                }
                setContainer(e) {
                    if (this._container !== e) {
                        this._container = e, this._errorCardRenderer ? .then(e => e.container.remove());
                        const t = this._getErrorMessage();
                        t && this._errorMessageHandler(t)
                    }
                }
                hasError() {
                    return this._hasError.readonly()
                }
                _updatePaneWidgets(e = this._getErrorMessage()) {
                    this._chartWidget.value().paneWidgets().forEach(t => t.setErrorMessage(e))
                }
                async _renderErrorWithoutModel(e) {
                    if (null === this._container || null === e && null === this._errorCardRenderer) return;
                    const t = await this._getErrorCardRenderer();
                    this._container.contains(t.container) || this._container.appendChild(t.container), t.update(this._createErrorCardRendererState(e))
                }
                async _getErrorCardRenderer() {
                    return this._errorCardRenderer || = this._createErrorCardRenderer()
                }
                async _createErrorCardRenderer() {
                    return new(await (0, l.getErrorCardRenderer)())
                }
                _createErrorCardRendererState(e) {
                    return e ? {
                        title: e.title,
                        message: e.message,
                        icon: e.icon,
                        backgroundColor: null,
                        buttons: e.buttons,
                        theme: s.watchedTheme.value() === a.StdTheme.Dark ? a.StdTheme.Dark : a.StdTheme.Light
                    } : void 0
                }
                _createErrorParamsForInvalidSymbol(e) {
                    const t = this._symbolSearch,
                        n = null === t ? void 0 : [{
                            name: A,
                            onClick: async () => {
                                e.setActive(!0);
                                const r = e.model().mainSeries(),
                                    n = r.symbol(),
                                    o = r.properties().childs().shortName.value(),
                                    s = "option" === r.symbolInfo() ? .type,
                                    a = r.symbolInfo() ? .pro_name;
                                let l = r.isSpread() ? n : o || n || "";
                                if ((0, i.isFeaturesetEnabled)("symbol_search_option_chain_selector") && s && a) {
                                    const e = await (0, c.resolveUnderlyingSymbol)(a);
                                    e && (l = {
                                        type: "option",
                                        value: a,
                                        underlying: e
                                    })
                                }
                                t ? .showDialog({
                                    defaultValue: l,
                                    enableOptionsChain: (0,
                                        i.isFeaturesetEnabled)("symbol_search_option_chain_selector"),
                                    searchType: "supercharts"
                                })
                            }
                        }],
                        s = e.symbolWV().value(),
                        a = (s.split(":")[1] ? ? s).toUpperCase();
                    return !(0, d.isFeatureEnabled)("new_empty_state_test") || "CHRISTMAS" !== a && "NEWYEAR" !== a && "SANTACLAUS" !== a && "XMASTREE" !== a ? {
                        message: o.t(null, void 0, r(283562)),
                        title: o.t(null, {
                            context: "Symbol error empty state"
                        }, r(73076)),
                        icon: "ufo-and-cow",
                        buttons: n
                    } : {
                        message: o.t(null, void 0, r(371779)),
                        title: o.t(null, {
                            context: "Symbol error empty state"
                        }, r(523279)),
                        icon: {
                            animationUrl: r(351699),
                            width: 120,
                            height: 120,
                            keepOriginalSize: !0
                        },
                        buttons: n
                    }
                }
                _createErrorParamsForRestrictedBonds(e) {
                    const {
                        title: t,
                        buttonName: n
                    } = (0, h.getRestrictedBondsCardTexts)();
                    return {
                        title: t,
                        message: o.t(null, {
                            context: "Symbol error empty state"
                        }, r(323188)),
                        icon: "rocket-launch",
                        buttons: [{
                            name: n,
                            onClick: () => {
                                e.setActive(!0), (0, h.openRestrictedBondsWall)(() => e.model().mainSeries().rerequestData())
                            }
                        }]
                    }
                }
                _createErrorParamsForUnsupportedResolution(e) {
                    const t = e.model().mainSeries().unsupportedResolutionState().value();
                    return null === t ? null : {
                        message: F(t),
                        title: D(t),
                        icon: "unsupported-resolution",
                        buttons: [{
                            name: x(t),
                            onClick: () => {
                                e.setActive(!0), n.linking.setIntervalAndLogInitiator(t.applicableResolution, "Error state")
                            }
                        }]
                    }
                }
                _getErrorMessage() {
                    return P(this._banErrorMessage.value() || this._paneWidgetErrorMessage.value())
                }
                constructor(e, t = !1, n = null, s = null) {
                    this._container = null, this._errorCardRenderer = null, this._banErrorMessage = new E.WatchedValue(null).spawn(), this._hasError = new E.WatchedValue(!1), this._renderInsideContainer = !1, this._errorMessageHandler = e => {
                        this._hasError.setValue(null !== e), e = P(e), !this._renderInsideContainer && this._chartWidget.value().hasModel() ? this._updatePaneWidgets(e) : this._renderErrorWithoutModel(e)
                    }, this._chartWidget = e.spawn(), this._renderInsideContainer = t, this._openSolution = n, this._symbolSearch = s, this._banErrorMessage = (0, C.combine)(e => {
                        if (!e) return null;
                        let t;
                        if (e.reason === R.BanReason.ByIP) t = o.t(null, void 0, r(449677));
                        else t = o.t(null, void 0, r(592014));
                        return {
                            title: o.t(null, {
                                context: "Ban reason"
                            }, r(635923)),
                            message: t,
                            buttons: [{
                                name: o.t(null, {
                                    context: "solution link"
                                }, r(824027)),
                                onClick: () => {
                                    this._openSolution ? .({
                                        kind: "solution",
                                        solution: u.solutionIds.WHY_IS_MY_ACCOUNT_BANNED
                                    })
                                }
                            }],
                            icon: "stop-hand"
                        }
                    }, (0, p.getChartApiSite)().connectionBanInfo().weakReference()), this._banErrorMessage.subscribe(this._errorMessageHandler, {
                        callWithLast: !0
                    });
                    const a = (0, C.accumulate)(e => {
                        const t = e[0];
                        return [null !== t ? (0, T.getSeriesDisplayErrorWV)(t.mainSeries()).ownership() : new E.WatchedValue(null).ownership()]
                    }, (0, C.combine)(e => [e.modelWV().weakReference()], this._chartWidget.weakReference()).ownership());
                    this._paneWidgetErrorMessage = (0, C.accumulate)(([e], t) => {
                        if (t) return t;
                        if (null === e) return null;
                        const n = this._chartWidget.value();
                        switch (e.type) {
                            case "invalid_symbol":
                                return this._createErrorParamsForInvalidSymbol(n);
                            case "calculations_error":
                                return {
                                    title: o.t(null, {
                                        context: "Symbol error empty state"
                                    }, r(487201)),
                                    message: e.errorMessage,
                                    icon: "attention"
                                };
                            case "no_data":
                                return {
                                    title: o.t(null, {
                                        context: "Symbol error empty state"
                                    }, r(1980)),
                                    message: o.t(null, void 0, r(96909)),
                                    icon: "ufo-and-cow"
                                };
                            case "unsupported_resolution":
                                return this._createErrorParamsForUnsupportedResolution(n);
                            case "ipo_priced":
                                return {
                                    title: o.t(null, {
                                        context: "Symbol error empty state"
                                    }, r(137800)),
                                    message: o.t(null, {
                                        context: "Symbol error empty state"
                                    }, r(403672)),
                                    icon: "rocket-launch"
                                };
                            case "bonds_data_restricted":
                                return this._createErrorParamsForRestrictedBonds(n);
                            case "renko_chart_type_issue":
                                return {
                                    title: o.t(null, void 0, r(71630)),
                                    message: o.t(null, void 0, r(595570)),
                                    icon: "ufo-and-pencil",
                                    buttons: [{
                                        name: o.t(null, {
                                            context: "solution link"
                                        }, r(824027)),
                                        onClick: () => {
                                            this._openSolution ? .({
                                                kind: "solution",
                                                solution: u.solutionIds.RENKO_CHART_DISPLAY_ISSUES
                                            })
                                        }
                                    }]
                                };
                            case "volume_footprint_tick_data":
                                return S(n, e.reason);
                            default:
                                throw new Error("Unknown series error type")
                        }
                    }, a.ownership(), this._banErrorMessage.weakReference()), this._paneWidgetErrorMessage.subscribe(this._errorMessageHandler, {
                        callWithLast: !0
                    })
                }
            }
        },
        486761(e, t, r) {
            "use strict";
            r.d(t, {
                getRestrictedBondsCardTexts: () => c,
                openRestrictedBondsWall: () => d
            });
            var n = r(93738),
                o = r(20413),
                s = r(415376),
                a = r(48026),
                i = r(350538),
                l = r(173067),
                u = r(397888);

            function c() {
                return (0, o.isAuthenticated)() ? (0, a.isFeatureAvailableForTrial)(i.ExpertPlans.PremiumExpert, l.ProductFeatures.SHOW_BONDS_RESTRICTED_DATA) ? {
                    title: n.t(null, {
                        context: "Symbol error empty state"
                    }, r(863136)),
                    buttonName: n.t(null, {
                        context: "Symbol error empty state"
                    }, r(586158))
                } : {
                    title: n.t(null, {
                        context: "Symbol error empty state"
                    }, r(259668)),
                    buttonName: n.t(null, {
                        context: "Symbol error empty state"
                    }, r(181556))
                } : {
                    title: n.t(null, {
                        context: "Symbol error empty state"
                    }, r(639692)),
                    buttonName: n.t(null, {
                        context: "Symbol error empty state"
                    }, r(181556))
                }
            }

            function d(e, t = "Chart bonds empty state") {
                (0, s.runOrGoPro)(u.PAYWALL_SHOW_BONDS_RESTRICTED_DATA, e, l.ProductFeatures.SHOW_BONDS_RESTRICTED_DATA, {
                    goproSource: t
                })
            }
        },
        465353(e, t, r) {
            "use strict";
            r.d(t, {
                tickCalculationTitle: () => s,
                tickCalculationUndoText: () => a
            });
            var n = r(93738),
                o = r(862249);
            const s = n.t(null, {
                    context: "Volume footprint input"
                }, r(147180)),
                a = new o.TranslatedString("change tick-based calculation", n.t(null, {
                    context: "undo command text for volume footprint input"
                }, r(995441)))
        },
        642032(e, t, r) {
            "use strict";
            r.d(t, {
                createTickCalculationSupportedWV: () => h,
                enableTickCalculationOrGoPro: () => m,
                isTickCalculationFallbackRequired: () => _,
                isTickCalculationIncludedInPlan: () => f,
                isTickCalculationSupported: () => p,
                isTickCalculationVisible: () => u,
                isTickDataAvailableForResolution: () => d,
                isTickDataAvailableForSymbol: () => c,
                showTickCalculationPaywallIfNotIncluded: () => y
            });
            var n = r(122626),
                o = r(153855),
                s = r(415376),
                a = r(591710),
                i = r(173067),
                l = r(283947);

            function u() {
                return (0, o.isFeatureEnabled)("volume_footprint_tick_data")
            }

            function c(e) {
                return Boolean(e ? .["is-tickbars-available"])
            }

            function d(e) {
                return !e.isDWM() || e.isDays() && 1 === e.multiplier()
            }

            function p(e, t) {
                return c(t) && d(e)
            }

            function h(e) {
                return (0, n.combine)(p, e.intervalObj().weakReference(), e.symbolInfoWV().weakReference())
            }

            function f() {
                return (0, l.enabled)(i.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }

            function _(e) {
                return e.readOnly() && !e.isSnapshot() && u() && !f()
            }

            function m(e) {
                f() ? e() : (0, s.runOrGoPro)(a.PAYWALL_VOLUME_FOOTPRINT_TICK_DATA, e, i.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }

            function y() {
                u() && (0, s.runOrGoProWithoutSync)(a.PAYWALL_VOLUME_FOOTPRINT_TICK_DATA, () => {}, i.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }
        },
        699158(e, t, r) {
            "use strict";
            r.d(t, {
                VolumeFootprintTickDataSetting: () => l,
                volumeFootprintTickData: () => i
            });
            var n = r(550880),
                o = r(642032),
                s = r(488690),
                a = r(465353);

            function i(e) {
                return e.properties().childs().volFootprintStyle.childs().inputs.childs().tickData
            }
            class l {
                destroy() {
                    this._isEnabled.destroy(), this._isSupported.destroy()
                }
                isEnabled() {
                    return this._isEnabled
                }
                setEnabled(e) {
                    this._undoModel.setProperty(this._tickData, e, a.tickCalculationUndoText)
                }
                isSupported() {
                    return this._isSupported
                }
                infoTooltip() {
                    return s.tickDataInfoTooltip
                }
                constructor(e) {
                    const t = e.mainSeries();
                    this._undoModel = e, this._tickData = i(t), this._isEnabled = (0, n.createWVFromProperty)(this._tickData), this._isSupported = (0, o.createTickCalculationSupportedWV)(t)
                }
            }
        },
        488690(e, t, r) {
            "use strict";
            r.d(t, {
                incompleteTickDataDescription: () => s,
                tickDataInfoTooltip: () => o
            });
            var n = r(93738);
            const o = n.t(null, void 0, r(166006));

            function s(e) {
                return n.t(null, {
                    replace: {
                        symbol: e
                    }
                }, r(477866))
            }
        },
        591710(e, t, r) {
            "use strict";
            r.d(t, {
                PAYWALL_VOLUME_FOOTPRINT_TICK_DATA: () => n
            });
            const n = (0, r(39883).createPaywallDescriptor)("volumeFootprintTickData")
        },
        397888(e, t, r) {
            "use strict";
            r.d(t, {
                PAYWALL_SHOW_BONDS_RESTRICTED_DATA: () => n
            });
            const n = (0, r(39883).createPaywallDescriptor)("showBondsRestrictedData")
        },
        48026(e, t, r) {
            "use strict";
            r.d(t, {
                isFeatureAvailableForTrial: () => l,
                resolveOfferKind: () => u
            });
            var n = r(898341),
                o = r(153855),
                s = r(478079),
                a = r(283947),
                i = r(223038);
            const l = (e, t) => {
                const r = Boolean(s.availableOffers.getData()[n.OFFERS.trial] ? .is_available),
                    l = !window.is_authenticated && !(0, o.isFeatureEnabled)("disable_trials_globally_anon") || r;
                return t ? ((e, t) => !Boolean((0, a.getConfig)(t, (0, i.getProductForTrial)(e)) ? .disable_on_trial))(e, t) && l : l
            };

            function u(e) {
                const {
                    recommendedPlan: t,
                    productFeature: r
                } = e;
                return l(t, r) ? "trial" : "upgrade"
            }
        },
        416506(e, t, r) {
            "use strict";
            r.d(t, {
                getBaseLinkClassNames: () => s
            });
            var n = r(914487),
                o = r.n(n);

            function s(e, t) {
                const {
                    className: r,
                    variant: n = "primary",
                    isUnderlined: s = !1
                } = e;
                return o()(r, {
                    [t.primary]: "primary" === n,
                    [t.secondary]: "secondary" === n,
                    [t.underline]: s
                })
            }
        },
        881123(e, t, r) {
            "use strict";
            r.d(t, {
                InterpolateLink: () => a
            });
            var n = r(413274),
                o = (r(779474), r(416506));
            const s = {
                primary: "primary-luAmB0cV",
                secondary: "secondary-luAmB0cV",
                underline: "underline-luAmB0cV"
            };

            function a(e) {
                const {
                    children: t,
                    href: r,
                    target: a,
                    rel: i,
                    onClick: l,
                    onMouseEnter: u,
                    onMouseLeave: c,
                    dataQaId: d
                } = e;
                return (0, n.jsx)("a", {
                    className: (0, o.getBaseLinkClassNames)(e, s),
                    href: r,
                    target: a,
                    rel: i,
                    onClick: l,
                    onMouseEnter: u,
                    onMouseLeave: c,
                    "data-qa-id": d,
                    children: t
                })
            }
        },
        371814(e, t, r) {
            "use strict";
            r.d(t, {
                Interpolate: () => h
            });
            var n = r(413274),
                o = r(779474),
                s = r(881123),
                a = r(914487),
                i = r.n(a),
                l = r(416506);
            const u = {
                root: "root-ang90z1x",
                primary: "primary-ang90z1x",
                secondary: "secondary-ang90z1x",
                underline: "underline-ang90z1x"
            };

            function c(e) {
                const {
                    children: t,
                    type: r = "button",
                    onClick: o
                } = e;
                return (0,
                    n.jsx)("button", {
                    className: i()((0, l.getBaseLinkClassNames)(e, u), u.root),
                    type: r,
                    onClick: o,
                    children: t
                })
            }
            const d = /\{(?<tag>\w+)(?:}(?<content>.*?)\{_\k<tag>}|\s*_})/g;

            function p(e, t) {
                const r = t ? e[t] : void 0;
                return void 0 === r ? null : r instanceof Function ? r : () => r
            }

            function h(e) {
                const {
                    children: t,
                    tags: r
                } = e, s = (0, o.useMemo)(() => Array.from(t.matchAll(d)), [t]);
                if (0 === s.length) return (0, n.jsx)(n.Fragment, {
                    children: t
                });
                const a = [];
                let i = 0;
                for (const e of s) {
                    const n = e[0],
                        o = e.groups ? .tag,
                        s = e.groups ? .content,
                        l = e.index,
                        u = l + n.length;
                    a.push(t.slice(i, l));
                    const c = p(r, o);
                    a.push(c ? c(s) : n), i = u
                }
                return a.push(t.slice(i)), (0, n.jsx)(n.Fragment, {
                    children: a.map((e, t) => "string" == typeof e ? e : (0, n.jsx)(o.Fragment, {
                        children: e
                    }, t))
                })
            }
            h.link = e => t => (0, n.jsx)(s.InterpolateLink, { ...e,
                children: t
            }), h.linkButton = e => t => (0, n.jsx)(c, { ...e,
                children: t
            })
        },
        75894(e, t, r) {
            "use strict";
            r.d(t, {
                QuoteSessionSnapshoter: () => d
            });
            var n = r(722938),
                o = r(102352),
                s = r(946073),
                a = r(826408),
                i = r(77564),
                l = r(663472),
                u = r(567146);
            const c = new Map([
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
                getSnapshotSync(e, t) {
                    const r = d.cache.get(e);
                    return r && this._isSnapshotReady(r, {
                        fields: t,
                        timestamp: null
                    }) ? r : null
                }
                getSnapshotsForAllSync(e, t) {
                    return e.map(e => this.getSnapshotSync(e, t))
                }
                getSnapshot(e, t, r) {
                    const n = r ? .signal ? ? null,
                        o = r ? .freshness,
                        i = void 0 !== o ? Date.now() - o : null;
                    return new Promise((r, o) => {
                        if (n && n.aborted) throw (0, s.createAbortError)();
                        const l = () => {
                                this._onSymbolData.unsubscribe(this, u), o((0, s.createAbortError)())
                            },
                            u = (o = e) => {
                                if (o !== e) return;
                                const s = d.cache.get(e);
                                s && this._isSnapshotReady(s, {
                                    timestamp: i,
                                    symbol: e,
                                    fields: t
                                }) && (this._onSymbolData.unsubscribe(this, u), n ? .removeEventListener("abort", l), r(s))
                            };
                        if (!(() => {
                                const n = d.cache.get(e);
                                if (!n) return !1;
                                const o = (0, a.ensureNotNull)(d.cache.getTimes(e));
                                return !!this._isSnapshotReady(n, {
                                    fields: t,
                                    symbol: e,
                                    timestamp: i,
                                    times: o
                                }) && (r(n), !0)
                            })() && (n ? .addEventListener("abort", l, {
                                once: !0
                            }), this._onSymbolData.subscribe(this, u), !this._incomplete.has(e))) {
                            if (this._updatedFields.set(e, new Set), this._incomplete.add(e), !this._connected) return;
                            if (null === this._batcher) {
                                const t = this._batcher = {
                                    symbols: new Set([e]),
                                    promise: Promise.resolve().then(() => {
                                        this._batcher === t && (this._session.quoteAddSymbols([...t.symbols]), this._batcher = null)
                                    })
                                }
                            } else this._batcher.symbols.add(e)
                        }
                    })
                }
                getSnapshotsForAll(e, t, r) {
                    return Promise.all(e.map(e => this.getSnapshot(e, t, r)))
                }
                static relax(e) {
                    return e
                }
                static isSuccess(e) {
                    return "error" !== e.status
                }
                static hasAllFields(e, t) {
                    for (const r of Array.from(t))
                        if (!e.hasOwnProperty(r)) return !1;
                    return !0
                }
                _isSnapshotReady(e, t) {
                    const {
                        fields: r,
                        timestamp: n,
                        times: o,
                        symbol: s
                    } = t;
                    return "error" === e.status || (null !== n && o ? this._isAllFieldsUpToDate(e, o, r, n) : null !== n && s ? this._isAllFieldsUpdated(e, s, r) : this._hasAllFields(e, r))
                }
                _isAllFieldsUpdated(e, t, r) {
                    if ("error" === e.status) return !0;
                    const n = this._updatedFields.get(t);
                    if (!n || !n.size) return !1;
                    for (const e of Array.from(r))
                        if (!n.has(e)) return !1;
                    return !0
                }
                _hasAllFields(e, t) {
                    return d.hasAllFields(e.values, Array.from(t))
                }
                _isAllFieldsUpToDate(e, t, r, n) {
                    if ("error" === e.status) return !0;
                    if (!t) return !1;
                    for (const e of Array.from(r)) {
                        const r = t.get(e);
                        if (!t.has(e) || void 0 === r) return !1;
                        if (r < n) return !1
                    }
                    return !0
                }
                _handleConnected() {
                    if (this._fields.size > 0) {
                        const e = [...this._fields].flatMap(e => {
                            const t = c.get(e);
                            return null !== t ? t ? ? e : []
                        });
                        this._session.quoteSetFields(e)
                    }
                    this._incomplete.size > 0 && this._session.quoteAddSymbols([...this._incomplete])
                }
                _handleCompleteData(e) {
                    const t = d.cache.get(e) ? ? {
                        symbolname: e,
                        status: "ok",
                        values: {}
                    };
                    d.cache.update(t, this._fields, !0), this._updatedFields.set(e, this._fields), this._session.quoteRemoveSymbols([e]), this._incomplete.delete(e), this._onSymbolData.fire(e)
                }
                _handleSymbolData(e) {
                    (0, i.normalizeUpdateMode)(e.values), d.cache.update(e, this._fields, !1);
                    const t = e.symbolname,
                        r = (0, a.ensureDefined)(this._updatedFields.get(t)),
                        n = new Set(r);
                    for (const t of this._fields) e.values.hasOwnProperty(t) && n.add(t);
                    this._updatedFields.set(t, n), "error" === e.status ? this._handleCompleteData(t) : this._onSymbolData.fire(t)
                }
                constructor(e) {
                    if (this._onSymbolData = new n.Delegate, this._incomplete = new Set, this._updatedFields = new Map, this._connected = !1, this._batcher = null, this._handler = e => {
                            switch (e.method) {
                                case "connected":
                                    this._connected || (this._connected = !0, this._handleConnected());
                                    break;
                                case "quote_symbol_data":
                                    this._connected && this._handleSymbolData(e.params[0]);
                                    break;
                                case "quote_completed":
                                    this._connected && this._handleCompleteData(e.params[0]);
                                    break;
                                case "disconnected":
                                    this._connected && (this._connected = !1, this._batcher = null)
                            }
                        }, 0 === e.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: t = l.QuoteSession
                    } = e;
                    this._fields = new Set(e.fields), this._session = new t(e.api, ["snapshoter", e.name, (0, o.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
            }
            d.cache = u.QUOTE_FIELDS_CACHE
        },
        278034(e, t, r) {
            "use strict";
            var n = r(779474),
                o = Symbol.for("react.element"),
                s = Symbol.for("react.fragment"),
                a = Object.prototype.hasOwnProperty,
                i = n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
                l = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function u(e, t, r) {
                var n, s = {},
                    u = null,
                    c = null;
                for (n in void 0 !== r && (u = "" + r), void 0 !== t.key && (u = "" + t.key), void 0 !== t.ref && (c = t.ref), t) a.call(t, n) && !l.hasOwnProperty(n) && (s[n] = t[n]);
                if (e && e.defaultProps)
                    for (n in t = e.defaultProps) void 0 === s[n] && (s[n] = t[n]);
                return {
                    $$typeof: o,
                    type: e,
                    key: u,
                    ref: c,
                    props: s,
                    _owner: i.current
                }
            }
            t.Fragment = s, t.jsx = u, t.jsxs = u
        },
        122749(e, t) {
            "use strict";
            var r = Symbol.for("react.element"),
                n = Symbol.for("react.portal"),
                o = Symbol.for("react.fragment"),
                s = Symbol.for("react.strict_mode"),
                a = Symbol.for("react.profiler"),
                i = Symbol.for("react.provider"),
                l = Symbol.for("react.context"),
                u = Symbol.for("react.forward_ref"),
                c = Symbol.for("react.suspense"),
                d = Symbol.for("react.memo"),
                p = Symbol.for("react.lazy"),
                h = Symbol.iterator;
            var f = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                _ = Object.assign,
                m = {};

            function y(e, t, r) {
                this.props = e, this.context = t, this.refs = m,
                    this.updater = r || f
            }

            function b() {}

            function g(e, t, r) {
                this.props = e, this.context = t, this.refs = m, this.updater = r || f
            }
            y.prototype.isReactComponent = {}, y.prototype.setState = function(e, t) {
                if ("object" != typeof e && "function" != typeof e && null != e) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, e, t, "setState")
            }, y.prototype.forceUpdate = function(e) {
                this.updater.enqueueForceUpdate(this, e, "forceUpdate")
            }, b.prototype = y.prototype;
            var S = g.prototype = new b;
            S.constructor = g, _(S, y.prototype), S.isPureReactComponent = !0;
            var v = Array.isArray,
                k = Object.prototype.hasOwnProperty,
                E = {
                    current: null
                },
                C = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function w(e, t, n) {
                var o, s = {},
                    a = null,
                    i = null;
                if (null != t)
                    for (o in void 0 !== t.ref && (i = t.ref), void 0 !== t.key && (a = "" + t.key), t) k.call(t, o) && !C.hasOwnProperty(o) && (s[o] = t[o]);
                var l = arguments.length - 2;
                if (1 === l) s.children = n;
                else if (1 < l) {
                    for (var u = Array(l), c = 0; c < l; c++) u[c] = arguments[c + 2];
                    s.children = u
                }
                if (e && e.defaultProps)
                    for (o in l = e.defaultProps) void 0 === s[o] && (s[o] = l[o]);
                return {
                    $$typeof: r,
                    type: e,
                    key: a,
                    ref: i,
                    props: s,
                    _owner: E.current
                }
            }

            function R(e) {
                return "object" == typeof e && null !== e && e.$$typeof === r
            }
            var T = /\/+/g;

            function A(e, t) {
                return "object" == typeof e && null !== e && null != e.key ? function(e) {
                    var t = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + e.replace(/[=:]/g, function(e) {
                        return t[e]
                    })
                }("" + e.key) : t.toString(36)
            }

            function D(e, t, o, s, a) {
                var i = typeof e;
                "undefined" !== i && "boolean" !== i || (e = null);
                var l = !1;
                if (null === e) l = !0;
                else switch (i) {
                    case "string":
                    case "number":
                        l = !0;
                        break;
                    case "object":
                        switch (e.$$typeof) {
                            case r:
                            case n:
                                l = !0
                        }
                }
                if (l) return a = a(l = e), e = "" === s ? "." + A(l, 0) : s, v(a) ? (o = "", null != e && (o = e.replace(T, "$&/") + "/"), D(a, t, o, "", function(e) {
                    return e
                })) : null != a && (R(a) && (a = function(e, t) {
                    return {
                        $$typeof: r,
                        type: e.type,
                        key: t,
                        ref: e.ref,
                        props: e.props,
                        _owner: e._owner
                    }
                }(a, o + (!a.key || l && l.key === a.key ? "" : ("" + a.key).replace(T, "$&/") + "/") + e)), t.push(a)), 1;
                if (l = 0, s = "" === s ? "." : s + ":", v(e))
                    for (var u = 0; u < e.length; u++) {
                        var c = s + A(i = e[u], u);
                        l += D(i, t, o, c, a)
                    } else if (c = function(e) {
                            return null === e || "object" != typeof e ? null : "function" == typeof(e = h && e[h] || e["@@iterator"]) ? e : null
                        }(e), "function" == typeof c)
                        for (e = c.call(e), u = 0; !(i = e.next()).done;) l += D(i = i.value, t, o, c = s + A(i, u++), a);
                    else if ("object" === i) throw t = String(e), Error("Objects are not valid as a React child (found: " + ("[object Object]" === t ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
                return l
            }

            function F(e, t, r) {
                if (null == e) return e;
                var n = [],
                    o = 0;
                return D(e, n, "", "", function(e) {
                    return t.call(r, e, o++)
                }), n
            }

            function x(e) {
                if (-1 === e._status) {
                    var t = e._result;
                    (t = t()).then(function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 1, e._result = t)
                    }, function(t) {
                        0 !== e._status && -1 !== e._status || (e._status = 2, e._result = t)
                    }), -1 === e._status && (e._status = 0, e._result = t)
                }
                if (1 === e._status) return e._result.default;
                throw e._result
            }
            var P = {
                    current: null
                },
                O = {
                    transition: null
                },
                I = {
                    ReactCurrentDispatcher: P,
                    ReactCurrentBatchConfig: O,
                    ReactCurrentOwner: E
                };
            t.Children = {
                map: F,
                forEach: function(e, t, r) {
                    F(e, function() {
                        t.apply(this, arguments)
                    }, r)
                },
                count: function(e) {
                    var t = 0;
                    return F(e, function() {
                        t++
                    }), t
                },
                toArray: function(e) {
                    return F(e, function(e) {
                        return e
                    }) || []
                },
                only: function(e) {
                    if (!R(e)) throw Error("React.Children.only expected to receive a single React element child.");
                    return e
                }
            }, t.Component = y, t.Fragment = o, t.Profiler = a, t.PureComponent = g, t.StrictMode = s, t.Suspense = c, t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = I, t.cloneElement = function(e, t, n) {
                if (null == e) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
                var o = _({}, e.props),
                    s = e.key,
                    a = e.ref,
                    i = e._owner;
                if (null != t) {
                    if (void 0 !== t.ref && (a = t.ref, i = E.current), void 0 !== t.key && (s = "" + t.key), e.type && e.type.defaultProps) var l = e.type.defaultProps;
                    for (u in t) k.call(t, u) && !C.hasOwnProperty(u) && (o[u] = void 0 === t[u] && void 0 !== l ? l[u] : t[u])
                }
                var u = arguments.length - 2;
                if (1 === u) o.children = n;
                else if (1 < u) {
                    l = Array(u);
                    for (var c = 0; c < u; c++) l[c] = arguments[c + 2];
                    o.children = l
                }
                return {
                    $$typeof: r,
                    type: e.type,
                    key: s,
                    ref: a,
                    props: o,
                    _owner: i
                }
            }, t.createContext = function(e) {
                return (e = {
                    $$typeof: l,
                    _currentValue: e,
                    _currentValue2: e,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                    _defaultValue: null,
                    _globalName: null
                }).Provider = {
                    $$typeof: i,
                    _context: e
                }, e.Consumer = e
            }, t.createElement = w, t.createFactory = function(e) {
                var t = w.bind(null, e);
                return t.type = e, t
            }, t.createRef = function() {
                return {
                    current: null
                }
            }, t.forwardRef = function(e) {
                return {
                    $$typeof: u,
                    render: e
                }
            }, t.isValidElement = R, t.lazy = function(e) {
                return {
                    $$typeof: p,
                    _payload: {
                        _status: -1,
                        _result: e
                    },
                    _init: x
                }
            }, t.memo = function(e, t) {
                return {
                    $$typeof: d,
                    type: e,
                    compare: void 0 === t ? null : t
                }
            }, t.startTransition = function(e) {
                var t = O.transition;
                O.transition = {};
                try {
                    e()
                } finally {
                    O.transition = t
                }
            }, t.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, t.useCallback = function(e, t) {
                return P.current.useCallback(e, t)
            }, t.useContext = function(e) {
                return P.current.useContext(e)
            }, t.useDebugValue = function() {}, t.useDeferredValue = function(e) {
                return P.current.useDeferredValue(e)
            }, t.useEffect = function(e, t) {
                return P.current.useEffect(e, t)
            }, t.useId = function() {
                return P.current.useId()
            }, t.useImperativeHandle = function(e, t, r) {
                return P.current.useImperativeHandle(e, t, r)
            }, t.useInsertionEffect = function(e, t) {
                return P.current.useInsertionEffect(e, t)
            }, t.useLayoutEffect = function(e, t) {
                return P.current.useLayoutEffect(e, t)
            }, t.useMemo = function(e, t) {
                return P.current.useMemo(e, t)
            }, t.useReducer = function(e, t, r) {
                return P.current.useReducer(e, t, r)
            }, t.useRef = function(e) {
                return P.current.useRef(e)
            }, t.useState = function(e) {
                return P.current.useState(e)
            }, t.useSyncExternalStore = function(e, t, r) {
                return P.current.useSyncExternalStore(e, t, r)
            }, t.useTransition = function() {
                return P.current.useTransition()
            }, t.version = "18.2.0"
        },
        779474(e, t, r) {
            "use strict";
            e.exports = r(122749)
        },
        413274(e, t, r) {
            "use strict";
            e.exports = r(278034)
        },
        351699(e, t, r) {
            "use strict";
            e.exports = r.p + "ny-animation.4043348d6e6199c4f1b3.json"
        }
    }
]);