(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [76203], {
        282668(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => s
            });
            const s = {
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
        12031(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => s
            });
            const s = {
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
        388967(e, t, a) {
            "use strict";
            a.d(t, {
                default: () => s
            });
            const s = {
                blockIcon: "blockIcon-gvOQViV7"
            }
        },
        759387(e, t, a) {
            "use strict";
            a.d(t, {
                getExperimentVariant: () => d,
                isUserInTreatmentGroup: () => c,
                runExperiment: () => u
            });
            var s = a(153855);
            const i = JSON.parse('{"experiments":{"test_aa":{"variations":["control","treatment"],"seed":"test_aa","weights":[0.5,0.5],"hash_version":2},"test_aa_client":{"variations":["control","treatment"],"seed":"test_aa_client","weights":[0.5,0.5],"hash_version":2},"financials_open_paid_content":{"variations":["control","test"],"seed":"financials_open_paid_content","weights":[0.5,0.5],"hash_version":2},"documents_free_content_views":{"variations":["control","test"],"seed":"documents_free_content_views","weights":[0.5,0.5],"hash_version":2},"news_premium_addon":{"variations":["control","test"],"seed":"news_premium_addon","weights":[0.5,0.5],"hash_version":2},"top_news":{"variations":["control","treatment"],"seed":"top_news","weights":[0.5,0.5],"hash_version":2},"news_widget_design":{"variations":["control","treatment"],"seed":"news_widget_design","weights":[0.5,0.5],"hash_version":2},"tier_test_2026_10_exchanges":{"variations":["tier_test_2026_10_exchanges_basi","tier_test_2026_10_exchanges_incr"],"seed":"tier_test_2026_10_exchanges","weights":[0.5,0.5],"hash_version":2},"real_time_news":{"variations":["control","test"],"seed":"real_time_news","weights":[0.5,0.5],"hash_version":2},"is_eb_free_available":{"variations":["control","test"],"seed":"is_eb_free_available","weights":[0.5,0.5],"hash_version":2},"key_facts_design":{"variations":["control","treatment"],"seed":"key_facts_design","weights":[0.5,0.5],"hash_version":2},"market_data_paywall_redesign":{"variations":["control","treatment"],"seed":"market_data_paywall_redesign","weights":[0.5,0.5],"hash_version":2}}}');

            function o(e) {
                let t = 2166136261;
                for (let a = 0; a < e.length; a++) t ^= e.charCodeAt(a), t = Math.imul(t, 16777619) >>> 0;
                return t >>> 0
            }
            var n = a(51130);

            function l() {
                return window.user && window.user.id ? String(window.user.id) : null
            }
            const r = i.experiments;

            function u(e) {
                const {
                    experimentKey: t,
                    userPlan: a,
                    custom: s,
                    dedup: i
                } = e, o = l();
                if (!o) return;
                const r = d(t);
                r && (0, n.sendExposureEvent)({
                    experimentKey: t,
                    variationId: r.variationId,
                    userId: o,
                    userPlan: a,
                    custom: s,
                    dedup: i
                })
            }

            function d(e) {
                const t = l();
                if (!t) return null;
                const a = r[e];
                if (!a) return null;
                const i = function(e) {
                    const t = new URLSearchParams(window.location.search).get(`ab_force_${e}`);
                    return null !== t && /^\d+$/.test(t) ? parseInt(t, 10) : null
                }(e);
                if (null !== i && i >= 0 && i < a.variations.length) return {
                    variationId: i,
                    value: a.variations[i]
                };
                if (!(0, s.isFeatureEnabled)("ab_test_" + e)) return null;
                const n = function(e, t, a) {
                    if (2 === a) return o(String(o(e + t))) % 1e4 / 1e4;
                    if (1 === a) return o(t + e) % 1e3 / 1e3;
                    return null
                }(a.seed, t, a.hash_version);
                if (null === n) return null;
                const u = function(e, t) {
                    for (let a = 0; a < t.length; a++)
                        if (e >= t[a].start && e < t[a].end) return a;
                    return -1
                }(n, function(e, t, a) {
                    const s = [];
                    let i = 0;
                    for (let o = 0; o < e; o++) {
                        const e = i;
                        i += a[o], s.push({
                            start: e,
                            end: e + t * a[o]
                        })
                    }
                    return s
                }(a.variations.length, 1, a.weights));
                return u < 0 ? null : {
                    variationId: u,
                    value: a.variations[u]
                }
            }

            function c(e, t) {
                const a = d(e);
                return a ? .value === (t ? ? "treatment")
            }
        },
        51130(e, t, a) {
            "use strict";
            a.d(t, {
                sendExposureEvent: () => o
            });
            var s = a(25085);
            const i = new Set;
            async function o(e) {
                const {
                    experimentKey: t,
                    variationId: a,
                    userId: o,
                    userPlan: n,
                    custom: l,
                    dedup: r = !0
                } = e;
                if (r) {
                    const e = `${t}_${a}_${o}`;
                    if (i.has(e)) return;
                    i.add(e)
                }(await (0, s.getTracker)()) ? .trackSelfDesc("iglu:com.tradingview/experiment_viewed/jsonschema/1-0-0", {
                    experimentId: t,
                    variationId: String(a),
                    hashAttribute: "user_id",
                    hashValue: o,
                    user_plan: n,
                    custom: l
                })
            }
        },
        336870(e, t, a) {
            "use strict";

            function s() {
                return Boolean(window.user ? .is_pro)
            }
            a.d(t, {
                isProUser: () => s
            })
        },
        7751(e, t, a) {
            "use strict";
            a.d(t, {
                ALERTS_PAGE_NAME: () => s
            });
            const s = "alerts"
        },
        486761(e, t, a) {
            "use strict";
            a.d(t, {
                getRestrictedBondsCardTexts: () => d,
                openRestrictedBondsWall: () => c
            });
            var s = a(93738),
                i = a(20413),
                o = a(415376),
                n = a(48026),
                l = a(350538),
                r = a(173067),
                u = a(397888);

            function d() {
                return (0, i.isAuthenticated)() ? (0, n.isFeatureAvailableForTrial)(l.ExpertPlans.PremiumExpert, r.ProductFeatures.SHOW_BONDS_RESTRICTED_DATA) ? {
                    title: s.t(null, {
                        context: "Symbol error empty state"
                    }, a(863136)),
                    buttonName: s.t(null, {
                        context: "Symbol error empty state"
                    }, a(586158))
                } : {
                    title: s.t(null, {
                        context: "Symbol error empty state"
                    }, a(259668)),
                    buttonName: s.t(null, {
                        context: "Symbol error empty state"
                    }, a(181556))
                } : {
                    title: s.t(null, {
                        context: "Symbol error empty state"
                    }, a(639692)),
                    buttonName: s.t(null, {
                        context: "Symbol error empty state"
                    }, a(181556))
                }
            }

            function c(e, t = "Chart bonds empty state") {
                (0, o.runOrGoPro)(u.PAYWALL_SHOW_BONDS_RESTRICTED_DATA, e, r.ProductFeatures.SHOW_BONDS_RESTRICTED_DATA, {
                    goproSource: t
                })
            }
        },
        630764(e, t, a) {
            "use strict";
            a.d(t, {
                LegendDataQaIds: () => s
            });
            var s = function(e) {
                return e.Legend = "legend", e.LegendSourcesWrapper = "legend-sources-wrapper", e.LegendMainSourceItem = "legend-series-item", e.LegendDataSourceItem = "legend-source-item", e.LegendDataSourceItemStatus = "legend-source-item-status", e.LegendDataSourceItemStatusIconUpdate = "legend-source-item-status-icon-update", e.LegendDataSourceItemStatusMarket = "legend-source-item-status-market", e.LegendDataSourceItemStatusDataMode = "legend-source-item-status-data-mode", e.LegendPineAction = "legend-pine-action", e.LegendShowHideAction = "legend-show-hide-action", e.LegendSettingsAction = "legend-settings-action", e.LegendDeleteAction = "legend-delete-action", e.LegendMoreAction = "legend-more-action",
                    e.LegendFlaggedAction = "legend-flag-action", e.LegendIntervalShowHideAction = "legend-interval-show-hide-action", e.LegendLayoutChartsSyncAction = "legend-layout-chart-sync-action", e.LegendToggler = "legend-toggler", e.LegendTogglerWrapper = "legend-toggler-wrapper", e.LegendStatusWrapper = "legend-statuses-wrapper", e.LegendCollapsedSourcesCounter = "legend-collapsed-sources-counter", e
            }({})
        },
        165087(e, t, a) {
            "use strict";
            a.d(t, {
                showAboutTheStudyHandler: () => r
            });
            const s = /^STD;Fund_(.*?)(?:_(?:fy|fq|fh|ttm))?$/;
            var i = a(238182),
                o = a(284421),
                n = a(715800),
                l = a(114689);
            async function r(e, t, r) {
                const u = e.metaInfo();
                if (!u) return null;
                const {
                    scriptIdPart: d,
                    id: c,
                    pine: h
                } = u;
                if ((0, l.isFundamentalStudyMetaInfo)(u)) {
                    const e = function(e) {
                        const t = e.match(s);
                        return t ? t[1] : t
                    }(d);
                    if (r && e) {
                        const {
                            default: t
                        } = await a.e(62068).then(a.t.bind(a, 878460, 19));
                        if (e in t) return async () => r({
                            kind: "solution",
                            solution: t[e]
                        })
                    }
                } else if (!h || i.StudyMetaInfo.hasStdSuffix(d)) {
                    if (r) {
                        const {
                            default: e
                        } = await a.e(42441).then(a.t.bind(a, 547687, 19));
                        if (d in e || c in e) return async () => r({
                            kind: "solution",
                            solution: e[d] || e[c]
                        })
                    }
                } else if (i.StudyMetaInfo.hasPubSuffix(d)) {
                    const e = t;
                    return null === e ? null : async () => {
                        try {
                            const {
                                chartImageUrl: t
                            } = await (0, o.requestScriptInfo)(d);
                            await e.openPublicationViewPopup({
                                uid: t,
                                kind: "script"
                            })
                        } catch {
                            (0, n.showScriptInfoErrorNoticeDialog)()
                        }
                    }
                }
                return null
            }
        },
        486726(e, t, a) {
            "use strict";
            a.d(t, {
                ChartModelMainSeriesStatusSourceAdapter: () => p,
                ChartModelStatusSourceAdapter: () => h
            });
            var s = a(826408),
                i = a(461165),
                o = a(122626),
                n = a(820085),
                l = a(258130),
                r = a(21161),
                u = a(747427),
                d = a(654399),
                c = a(533430);
            class h {
                destroy() {
                    this._symbol ? .destroy(), this._isSymbolInvalid ? .destroy(), this._isSymbolRestricted ? .destroy(), this._dataSourceErrorStatus.destroy(), this._symbolInfo.destroy(), this._visibilityCombiner ? .destroy()
                }
                entityId() {
                    return this._source.id()
                }
                symbol() {
                    return this._symbol
                }
                isSymbolInvalid() {
                    return this._isSymbolInvalid
                }
                isSymbolRestricted() {
                    return this._isSymbolRestricted
                }
                errorStatus() {
                    return this._dataSourceErrorStatus
                }
                symbolInfo() {
                    return this._symbolInfo
                }
                hidden() {
                    return this._hidden.readonly()
                }
                marketStatusModel() {
                    return this._source.marketStatusModel()
                }
                dataProblemModel() {
                    return this._source.dataProblemModel()
                }
                dataUpdatedModeModel() {
                    return this._source.dataUpdatedModeModel()
                }
                async pineSourceCodeModel() {
                    return this._source.pineSourceCodeModel ? .() ? ? Promise.resolve(null)
                }
                alertSourceModel() {
                    return this._source.alertSourceModel()
                }
                hasExternalViews() {
                    return (0, d.isStudy)(this._source) ? this._source.hasExternalViews() : null
                }
                isMainSeries() {
                    return this._source.isMainSeries ? .() ? ? !1
                }
                constructor(e, t) {
                    this._hidden = new i.WatchedValue(!1), this._symbol = null, this._isSymbolInvalid = null, this._isSymbolRestricted = null, this._visibilityCombiner = null, this._symbolInfo = new i.WatchedValue(null).spawn(), this._source = e, e.properties().hasChild("symbol") && (this._symbol = (0, l.createWVFromGetterAndSubscription)(() => e.properties().symbol.value(), e.properties().symbol.listeners()));
                    const a = [];
                    if ((0, c.isStudyLineTool)(e)) a.push(e.onStatusChanged());
                    else if ((0, d.isStudy)(e) || (0,
                            d.isStudyStub)(e)) a.push(e.onStatusChanged(), e.onIsActualIntervalChange()), this._isSymbolInvalid = (0, r.createWVFromGetterAndSubscriptions)(() => e.isSymbolInvalid() && e.isActualInterval(), a), (0, d.isStudy)(e) ? (this._visibilityCombiner = (0, o.combine)((e, t) => !e || !t, (0, l.createWVFromGetterAndSubscription)(() => e.isVisible(), e.properties().childs().visible).ownership(), (0, l.createWVFromGetterAndSubscription)(() => e.isActualInterval(), e.onIsActualIntervalChange()).ownership()), this._visibilityCombiner.subscribe(e => this._hidden.setValue(e), {
                        callWithLast: !0
                    })) : this._hidden.setValue(!e.isVisible() || !e.isActualInterval());
                    else {
                        (0, s.assert)(e === t.mainSeries());
                        const i = t.mainSeries();
                        a.push(i.onStatusChanged()), this._isSymbolInvalid = (0, r.createWVFromGetterAndSubscriptions)(() => i.isSymbolInvalid() && !i.isBondDataRestricted(), a), this._isSymbolRestricted = (0, r.createWVFromGetterAndSubscriptions)(() => i.isBondDataRestricted(), a), this._symbolInfo = (0, l.createWVFromGetterAndSubscription)(i.symbolInfo.bind(i), i.dataEvents().symbolResolved())
                    }
                    this._dataSourceErrorStatus = (0, r.createWVFromGetterAndSubscriptions)(() => this._source.statusProvider({}).errorStatus(), a)
                }
            }
            class p extends h {
                quotesData() {
                    return this._quotesData.readonly().spawn()
                }
                destroy() {
                    this._marketStatus.destroy(), this._dataProblems.destroy(), this._series.onInReplayStateChanged ? .().unsubscribeAll(this), this._series.quotesProvider().quotesUpdate().unsubscribeAll(this), this._series.quotesProvider().quoteSymbolChanged().unsubscribeAll(this), this._series.onStatusChanged().unsubscribeAll(this), null !== this._forceDisableHiddenStateTimeout && clearTimeout(this._forceDisableHiddenStateTimeout), super.destroy()
                }
                _updateHiddenValue() {
                    const e = this._series.status(),
                        t = this._forceDisableHiddenState.value() || this._series.isInReplay().value() || e === u.Status.Error || e === u.Status.InvalidSymbol || null !== this._marketStatus.value() && e !== u.Status.Loading && e !== u.Status.Resolving || this._dataProblems.value().some(e => e.severity === n.DataProblemSeverity.High);
                    this._hidden.setValue(!t)
                }
                constructor(e, t) {
                    super(e, t), this._quotesData = new i.WatchedValue(null), this._forceDisableHiddenState = new i.WatchedValue(!0), this._forceDisableHiddenStateTimeout = null, this._series = e, this._marketStatus = e.marketStatusModel().status().spawn(), e.quotesProvider().quotesUpdate().subscribe(this, () => {
                            this._quotesData.setValue(e.quotesProvider().quotes().value(), !0)
                        }), e.quotesProvider().quoteSymbolChanged().subscribe(this, () => {
                            this._quotesData.setValue(null)
                        }), this._quotesData.setValue(e.quotes()), this._marketStatus.subscribe(e => {
                            null === e && (null !== this._forceDisableHiddenStateTimeout && clearTimeout(this._forceDisableHiddenStateTimeout), this._forceDisableHiddenState.setValue(!1), this._forceDisableHiddenStateTimeout = setTimeout(() => {
                                this._forceDisableHiddenStateTimeout = null, this._forceDisableHiddenState.setValue(!0)
                            }, 3500))
                        }, {
                            callWithLast: !0
                        }), this._dataProblems = this._series.dataProblemModel().dataProblems().spawn(), this._marketStatus.subscribe(this._updateHiddenValue.bind(this)), this._dataProblems.subscribe(this._updateHiddenValue.bind(this)),
                        this._forceDisableHiddenState.subscribe(this._updateHiddenValue.bind(this)), e.onInReplayStateChanged ? .().subscribe(this, this._updateHiddenValue), e.onStatusChanged().subscribe(this, this._updateHiddenValue), this._updateHiddenValue()
                }
            }
        },
        705658(e, t, a) {
            "use strict";
            a.d(t, {
                DataSourceStatusesWidgetState: () => ai
            });
            var s = a(461165),
                i = a(122626),
                o = a(761225),
                n = a(608996),
                l = a(128481),
                r = a(93738),
                u = a(452938),
                d = a(111466),
                c = a(600170),
                h = a(958179),
                p = a(428658),
                S = a(750885),
                m = a(792680),
                _ = a(19924),
                g = a(644996),
                w = a(153855),
                f = a(336870),
                y = a(486761),
                b = a(44681),
                v = a(540725),
                M = a(724597),
                I = a(628803),
                T = a(602992),
                D = a(30604),
                x = a.n(D),
                C = a(616319),
                E = a.n(C),
                P = a(268971);
            const k = r.t(null, void 0, a(333407)),
                V = r.t(null, void 0, a(56476)),
                L = r.t(null, {
                    context: "Symbol status action button"
                }, a(608876)),
                A = r.t(null, {
                    context: "Symbol status action button"
                }, a(185040)),
                R = r.t(null, void 0, a(260604)),
                N = r.t(null, {
                    context: "Bond compare status"
                }, a(219917)),
                B = r.t(null, {
                    context: "Intraday compare status"
                }, a(302605));
            let U = !1;
            const O = new Map([
                    [!0, new Map([
                        [T.StatusIconSize.Small, x()],
                        [T.StatusIconSize.Medium, E()],
                        [T.StatusIconSize.Large, E()]
                    ])],
                    [!1, new Map([
                        [T.StatusIconSize.Small, ""],
                        [T.StatusIconSize.Medium, ""],
                        [T.StatusIconSize.Large, ""]
                    ])]
                ]),
                W = new Map([
                    [!0, P.default.dataProblemLow],
                    [!1, null]
                ]),
                F = new Map([
                    [!0, k],
                    [!1, null]
                ]),
                z = new Map([
                    [!0, k],
                    [!1, null]
                ]),
                H = new Map([
                    [!0, "var(--color-content-primary-danger-extra-bold)"],
                    [!1, null]
                ]);
            class G extends I.StatusViewModel {
                destroy() {
                    this._dataSourceErrorStatus.destroy(), super.destroy()
                }
                setSource(e) {
                    this._dataSourceErrorStatus.destroy(), this._dataSourceErrorStatus = e.errorStatus().spawn(), this._updateStatus(this._dataSourceErrorStatus.value(), !1), this._dataSourceErrorStatus.subscribe(e => this._updateStatus(e, !0))
                }
                _getTooltip(e) {
                    return (e ? this._getDataSourceErrorStatusCustomTitle() : null) ? ? super._getTooltip(e)
                }
                _getTitle(e) {
                    return (e ? this._getDataSourceErrorStatusCustomTitle() : null) ? ? super._getTitle(e)
                }
                _getAction(e) {
                    return this._customErrorStatus() ? .action ? ? this._getStudyErrorAction()
                }
                async _updateFullTooltip() {
                    const e = this._status.value(),
                        t = this._dataSourceErrorStatus.value();
                    if (null === e || null === t) return void this._fullTooltip.setValue(null);
                    const a = this._customErrorStatus();
                    this._fullTooltip.setValue([{
                        icon: this._getIcon(e),
                        iconClassName: this._getFullTooltipIconClassNames(e),
                        title: this._getTitle(e),
                        titleColor: this._getTitleColor(e),
                        html: null !== a ? [(0, u.htmlEscape)(a.description)] : void 0 === t.stackTrace ? [this._studyErrorHTML(t.error)] : null,
                        size: this._size,
                        action: this._getAction(e),
                        secondaryAction: a ? .secondaryAction ? ? null,
                        solutionId: this._options.errorSolution ? this._dataSourceErrorStatus.value() ? .solutionId : void 0,
                        dataQaId: this._dataQaId() ? ? void 0
                    }])
                }
                _dataQaId() {
                    return "data-source-error-status"
                }
                _getStudyErrorAction() {
                    const e = this._options.errorSolution ? this._dataSourceErrorStatus.value() ? .onBondsDataUnlocked : void 0;
                    if (void 0 !== e) return {
                        text: N,
                        onClick: () => (0, y.openRestrictedBondsWall)(e, "Chart bonds compare status")
                    };
                    const t = this._options.errorSolution ? this._dataSourceErrorStatus.value() : null,
                        a = t ? .intradayRestrictedExchange;
                    if (void 0 !== a) return {
                        text: B,
                        onClick: () => (0, b.showIntradayRestrictionPaywall)({
                            listed_exchange: a
                        }, t ? .onIntradayDataUnlocked)
                    };
                    const s = this._studyErrorBehaviour();
                    return void 0 === s ? null : "signup" === s.type ? {
                        text: (0, M.getJoinForFreeTitle)(),
                        onClick: () => {
                            (0, g.runOrSignInWithWall)(p.REGWALL_INDICATORS, () => {}, {
                                source: "study-market-apply-study"
                            })
                        }
                    } : {
                        text: j(s.feature.feature),
                        onClick: () => (0, c.openWall)(h.PAYWALL_KIND, s.feature)
                    }
                }
                _updateStatus(e, t) {
                    const a = this._status.value(),
                        s = this._isCalculationTimeLimit;
                    this._isCalculationTimeLimit = q(e ? .studyFeature ? .feature), null !== e ? (this._status.setValue(!0), a && this._lastError !== e.error && this._updateByStatus(!0), this._lastError = e.error) : (this._status.setValue(null), this._lastError = null), t && this._isCalculationTimeLimit && !s && !(0, f.isProUser)() && (0, w.isFeatureEnabled)("script_calculation_time_paywall_auto_open") && this._autoOpenCalculationTimePaywall()
                }
                _autoOpenCalculationTimePaywall() {
                    const e = this._studyErrorBehaviour();
                    "paywall" !== e ? .type || U || (U = !0, (0, c.openWall)(h.PAYWALL_KIND, e.feature).finally(() => {
                        U = !1
                    }))
                }
                _getDataSourceErrorStatusCustomTitle() {
                    if (this._isAnonymousAccessBlocked()) return V;
                    const e = this._customErrorStatus();
                    return null !== e ? e.title : this._dataSourceErrorStatus.value() ? .title || null
                }
                _studyErrorHTML(e) {
                    return this._isAnonymousAccessBlocked() ? (0, u.htmlEscape)(R) : (0, d.formatStudyError)((0, u.htmlEscape)(e))
                }
                _isAnonymousAccessBlocked() {
                    return "signup" === this._studyErrorBehaviour() ? .type
                }
                _studyErrorBehaviour() {
                    if (!this._options.errorSolution) return;
                    const e = this._dataSourceErrorStatus.value();
                    return null !== e ? (0, v.studyErrorBehaviour)(!0 === e.studyAccessBlocked, window.is_authenticated, e.studyFeature) : void 0
                }
                constructor(e, t, a, i = () => null) {
                    super({
                        iconMap: O,
                        classNameMap: W,
                        tooltipMap: F,
                        titleMap: z,
                        titleColorMap: H,
                        size: t
                    }), this._dataSourceErrorStatus = new s.WatchedValue(null).spawn(), this._lastError = null, this._isCalculationTimeLimit = !1, this._options = a, this._customErrorStatus = i, this.setSource(e)
                }
            }

            function j(e) {
                return q(e) ? A : function(e) {
                    return e === S.PAYWALL_OPTIONS_STUDIES || e === m.PAYWALL_OPTIONS_VOLUME_PROFILE
                }(e) ? L : (0, M.getLearnMoreTitle)()
            }

            function q(e) {
                return e === _.PAYWALL_SCRIPT_CALCULATION_TIME
            }
            var Q = a(413274),
                X = a(779474),
                K = a(48580),
                $ = a(478316),
                Y = a(493205),
                Z = a.n(Y),
                J = a(963184),
                ee = a.n(J),
                te = a(829796),
                ae = a.n(te),
                se = a(839607),
                ie = a.n(se),
                oe = a(256934),
                ne = a.n(oe),
                le = a(615173),
                re = a.n(le),
                ue = a(272678),
                de = a(498112),
                ce = a(260272),
                he = a(395231),
                pe = a(607992),
                Se = a(169075),
                me = a(21840),
                _e = a(566232),
                ge = a(441035);
            const we = "tv.alreadyBlinkedStatuses",
                fe = [];

            function ye() {
                return ge.getJSON(we, fe)
            }
            const be = new s.WatchedValue(ye());

            function ve(e) {
                const t = ge.getJSON(we, fe);
                t.includes(e) || (t.push(e), ge.setJSON(we, t), be.setValue(ye()))
            }
            ge.onSync.subscribe(null, () => be.setValue(ye()));
            const Me = be;
            var Ie = a(323515),
                Te = a(883091),
                De = a(950708),
                xe = a(76959),
                Ce = a(888285),
                Ee = a(654062);

            function Pe(e, t) {
                const {
                    listedExchange: a,
                    tradedExchange: s,
                    proPerm: i,
                    country: o,
                    time: n,
                    description: l
                } = t, r = i || s.toLowerCase();
                switch (e) {
                    case he.DataUpdatedMode.BATSToRealtime:
                        {
                            const e = (0, Se.isAmexToCboeMigratedSymbol)(a, i);
                            return Se.crucialRealtimeBats.includes(a) || e ? {
                                feature: Te.PAYWALL_BATS_TO_REALTIME,
                                country: o,
                                link: "https://www.cboe.com/us/equities/market_statistics",
                                originalExchange: s,
                                listedExchange: e ? "NYSE Arca" : a,
                                exchange: i
                            } : null
                        }
                    case he.DataUpdatedMode.DelayToRealtime:
                        return (0, Se.isNseDelayForFreeUser)(a) ? {
                            feature: _e.PAYWALL_CHECKING_NSE
                        } : {
                            feature: De.PAYWALL_DELAY_TO_REALTIME,
                            time: n,
                            description: l,
                            exchange: r
                        };
                    case he.DataUpdatedMode.TickByTick:
                        return {
                            feature: Ee.PAYWALL_TICK_BY_TICK,
                            time: n,
                            description: l,
                            exchange: r
                        };
                    case he.DataUpdatedMode.OvernightQuotes:
                        return {
                            feature: Ce.PAYWALL_OVERNIGHT_QUOTES,
                            exchange: r
                        };
                    case he.DataUpdatedMode.EODToRealtime:
                        return {
                            feature: xe.PAYWALL_EOD_TO_REALTIME,
                            exchange: r
                        };
                    default:
                        return null
                }
            }

            function ke(e) {
                switch (e.feature) {
                    case De.PAYWALL_DELAY_TO_REALTIME:
                        return (0, M.getUnlockDataTitle)();
                    case Te.PAYWALL_BATS_TO_REALTIME:
                        return (0, M.getUnlockFullDataTitle)();
                    case xe.PAYWALL_EOD_TO_REALTIME:
                        return (0, M.getUnlockRealtimeTitle)();
                    case Ce.PAYWALL_OVERNIGHT_QUOTES:
                        return (0, M.getUnlockOvernightQuotesTitle)();
                    default:
                        return (0, M.getLearnMoreTitle)()
                }
            }
            var Ve = a(117746),
                Le = a(517936),
                Ae = a(225901),
                Re = a(636239);
            const Ne = (0, K.getLogger)("Chart.LegendWidget");
            class Be {
                destroy() {
                    this._destroyed = !0, this._forgetSymbol()
                }
                isAwaited(e) {
                    return this._symbol ? .proName === e && this._symbol.isAwaited
                }
                find(e) {
                    if (this._destroyed || "" === e) return;
                    this._symbol ? .proName !== e && (this._forgetSymbol(), this._symbol = {
                        proName: e,
                        offer: null,
                        isLookedFor: !1,
                        isAwaited: !1,
                        isAnswered: !1
                    });
                    const t = this._symbol;
                    null !== t.offer || t.isLookedFor || (t.isLookedFor = !0, t.isAnswered || (t.isAwaited = !0, this._awaitTimeout = setTimeout(() => this._stopAwaiting(t), 1500), this._onChange()), this._lookFor(t))
                }
                html(e, t, a, s) {
                    const i = this._symbol;
                    return null !== i && i.proName === e && null !== i.offer ? i.offer.delayText(t, a, s) : null
                }
                action(e) {
                    const t = this._symbol;
                    if (null === t || t.proName !== e || null === t.offer) return null;
                    const a = t.offer;
                    return {
                        text: (0, M.getGoRealtimeTitle)(),
                        onClick: () => {
                            this._symbol === t && (this._forgetSymbol(), this._onChange()), a.request()
                        }
                    }
                }
                async _lookFor(e) {
                    let t = null;
                    try {
                        t = await this._offers.find(e.proName)
                    } catch (e) {
                        Ne.logWarn(`Can't find a real-time data offer, reason: ${(0,Re.errorToString)(e)}`)
                    }
                    if (this._symbol !== e) return;
                    const a = e.isAwaited;
                    this._stopAwaitTimeout(), e.isLookedFor = !1, e.isAwaited = !1, e.isAnswered = !0, e.offer = t, (a || null !== t) && this._onChange()
                }
                _stopAwaiting(e) {
                    this._symbol === e && e.isAwaited && (this._awaitTimeout = null, e.isAwaited = !1, e.isAnswered = !0, this._onChange())
                }
                _forgetSymbol() {
                    this._stopAwaitTimeout(), this._symbol = null
                }
                _stopAwaitTimeout() {
                    null !== this._awaitTimeout && (clearTimeout(this._awaitTimeout), this._awaitTimeout = null)
                }
                constructor(e, t) {
                    this._symbol = null, this._awaitTimeout = null, this._destroyed = !1, this._offers = e, this._onChange = t
                }
            }
            var Ue = a(826408);
            const Oe = (0,
                    K.getLogger)("Chart.LegendWidget"),
                We = new Map([
                    [T.StatusIconSize.Small, Z()],
                    [T.StatusIconSize.Medium, ee()],
                    [T.StatusIconSize.Large, ee()]
                ]),
                Fe = new Map([
                    [T.StatusIconSize.Small, ae()],
                    [T.StatusIconSize.Medium, ie()],
                    [T.StatusIconSize.Large, ie()]
                ]),
                ze = new Map([
                    [T.StatusIconSize.Small, ne()],
                    [T.StatusIconSize.Medium, re()],
                    [T.StatusIconSize.Large, re()]
                ]),
                He = new Map([
                    [he.DataUpdatedMode.DelayToRealtime, We],
                    [he.DataUpdatedMode.DelayNoRealtime, We],
                    [he.DataUpdatedMode.TFEXDelayForGuest, We],
                    [he.DataUpdatedMode.MILDelayForGuest, We],
                    [he.DataUpdatedMode.ICESGDelayForGuest, We],
                    [he.DataUpdatedMode.TURQUOISEDelayForGuest, We],
                    [he.DataUpdatedMode.ADXDelayForGuest, We],
                    [he.DataUpdatedMode.TRADEGATEDelayForGuest, We],
                    [he.DataUpdatedMode.LUXSEDelayForGuest, We],
                    [he.DataUpdatedMode.NSENGDelayForGuest, We],
                    [he.DataUpdatedMode.FINRADelayForGuest, We],
                    [he.DataUpdatedMode.EEXDelayForGuest, We],
                    [he.DataUpdatedMode.DEForGuest, We],
                    [he.DataUpdatedMode.EOD, Fe],
                    [he.DataUpdatedMode.EODToRealtime, Fe],
                    [he.DataUpdatedMode.TickByTick, ze],
                    [he.DataUpdatedMode.BATSToRealtime, ze],
                    [he.DataUpdatedMode.OvernightQuotes, ze],
                    [he.DataUpdatedMode.DelayWithoutMarketAgreement, We]
                ]),
                Ge = new Map([
                    [he.DataUpdatedMode.DelayToRealtime, P.default.delay],
                    [he.DataUpdatedMode.DelayNoRealtime, P.default.delay],
                    [he.DataUpdatedMode.TFEXDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.MILDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.ICESGDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.TURQUOISEDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.ADXDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.TRADEGATEDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.LUXSEDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.NSENGDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.FINRADelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.EEXDelayForGuest, P.default.delay],
                    [he.DataUpdatedMode.DEForGuest, P.default.delay],
                    [he.DataUpdatedMode.EOD, P.default.eod],
                    [he.DataUpdatedMode.EODToRealtime, P.default.eod],
                    [he.DataUpdatedMode.TickByTick, P.default.notAccurate],
                    [he.DataUpdatedMode.BATSToRealtime, P.default.notAccurate],
                    [he.DataUpdatedMode.OvernightQuotes, P.default.notAccurate],
                    [he.DataUpdatedMode.DelayWithoutMarketAgreement, P.default.delay]
                ]),
                je = new Map([
                    [he.DataUpdatedMode.DelayToRealtime, ue.colorDelayMode],
                    [he.DataUpdatedMode.DelayNoRealtime, ue.colorDelayMode],
                    [he.DataUpdatedMode.TFEXDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.MILDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.ICESGDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.TURQUOISEDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.ADXDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.TRADEGATEDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.LUXSEDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.NSENGDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.FINRADelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.EEXDelayForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.DEForGuest, ue.colorDelayMode],
                    [he.DataUpdatedMode.EOD, ue.colorEodMode],
                    [he.DataUpdatedMode.EODToRealtime, ue.colorEodMode],
                    [he.DataUpdatedMode.TickByTick, ue.colorNotAccurateMode],
                    [he.DataUpdatedMode.BATSToRealtime, ue.colorNotAccurateMode],
                    [he.DataUpdatedMode.OvernightQuotes, ue.colorNotAccurateMode],
                    [he.DataUpdatedMode.DelayWithoutMarketAgreement, ue.colorDelayMode]
                ]),
                qe = new Set([he.DataUpdatedMode.DelayToRealtime, he.DataUpdatedMode.DelayNoRealtime, he.DataUpdatedMode.DelayWithoutMarketAgreement, ...pe.delayForGuestModes]),
                Qe = "chart";

            function Xe(e) {
                return {
                    label: e,
                    isReplacingExchangeData: !1
                }
            }
            class Ke extends I.StatusViewModel {
                destroy() {
                    this._dataUpdatedInfo.destroy(), this._dataModeBlinkingStatuses.destroy(), this._options.marketStatus ? .unsubscribe(this._onMarketStatusChanged), this._options.marketStatus ? .release(), this._options.canBeShown ? .unsubscribe(this._preloadRealtimeDataOffer), this._options.canBeShown ? .release(), this._realtimeDataOffer ? .destroy(), super.destroy()
                }
                setModel(e) {
                    if (this._dataUpdatedInfo.destroy(), null === e) return this._model = e, void(this._dataUpdatedInfo = new s.WatchedValue(null).spawn());
                    this._dataUpdatedInfo = e.status().spawn(), this._dataUpdatedInfo.subscribe(this._updateStatus.bind(this), {
                        callWithLast: !0
                    })
                }
                onPillClick() {
                    null !== this._model && (this._services.trackMarketDataStatus("md_pill_click", Qe, this._model.proName() || void 0), this._loadRealtimeDataOffer())
                }
                _getLabel(e) {
                    const t = this._buildLabel(e);
                    if (null === t) return null;
                    const a = this._getRealtimeAction(e, t.isReplacingExchangeData);
                    return null === a ? t.label : { ...t.label,
                        action: a
                    }
                }
                _shouldBeHiddenByStatus(e) {
                    const t = this._options.marketStatus ? .value();
                    return t === me.ComputedMarketStatus.Expired || (t === me.ComputedMarketStatus.Delisted && !this._options.isShownForDelistedSymbol || (!(e !== he.DataUpdatedMode.BATSToRealtime || !this._model ? .isSpread()) || super._shouldBeHiddenByStatus(e)))
                }
                _getTooltip() {
                    const e = this._getShortTexts();
                    return null === e ? null : Object.values(e).join(" · ")
                }
                async _updateFullTooltip() {
                    const e = this._dataUpdatedInfo.value(),
                        t = this._status.value();
                    if (null === e || null === t) return void this._fullTooltip.setValue(null);
                    const a = this._getShortTexts(),
                        [s, i] = await Promise.all([this._getHtmls(), this._getActions()]);
                    if (e !== this._dataUpdatedInfo.value()) return;
                    const o = this._getRealtimeDataOfferAction(),
                        n = this._isRealtimeDataOfferAwaited(),
                        l = [];
                    for (const r of this._fullTooltipOrder(e, t)) {
                        const e = r.mode;
                        if (e === he.DataUpdatedMode.BATSToRealtime && this._model ? .isSpread()) continue;
                        const t = i && i[e],
                            u = e === he.DataUpdatedMode.DelayToRealtime,
                            d = null !== o && u;
                        l.push({
                            icon: this._getIcon(e),
                            iconClassName: this._getFullTooltipIconClassNames(e),
                            title: a && a[e],
                            titleColor: this._getTitleColor(e),
                            html: s && s[e],
                            size: this._size,
                            action: d ? o : t,
                            ...u && n ? {
                                isLoading: !0
                            } : {}
                        })
                    }
                    this._fullTooltip.setValue(l)
                }
                _updateStatus(e) {
                    const t = null !== e ? e[0].mode : null;
                    this._status.setValue(t ? ? null, !0), this._updateBlinkingMode(), this._preloadRealtimeDataOffer()
                }
                async _getHtmls() {
                    const e = this._dataUpdatedInfo.value();
                    if (null === e || null === this._model) return Promise.resolve(null);
                    const t = {},
                        s = this._model.symbolName();
                    let i = null;
                    const o = this._model.listedExchange(),
                        n = this._model.tradedExchange();
                    try {
                        i = await this._model.description()
                    } catch (e) {
                        Oe.logError(`Can't get exchange description, reason: ${(0,Re.errorToString)(e)}`)
                    }
                    for (const l of e) {
                        const e = l.mode;
                        t[e] = [];
                        const d = e === he.DataUpdatedMode.DelayToRealtime ? this._getRealtimeDataOfferHtml(s, i ? ? o) : null;
                        if (null !== d) t[e].push((0,
                            u.htmlEscape)(d));
                        else if ([he.DataUpdatedMode.DelayToRealtime, he.DataUpdatedMode.DelayNoRealtime, he.DataUpdatedMode.DelayWithoutMarketAgreement, ...pe.delayForGuestModes].includes(e)) {
                            const a = this._options.subscriptionFullInfo && e === he.DataUpdatedMode.DelayToRealtime,
                                n = (0, Se.isNseDelayForFreeUser)(o);
                            a && !n && null !== i ? t[e].push((0, M.getDelayToRealtimeJsx)(s, this._model.delaySeconds(), (0, Q.jsx)("b", {
                                children: i
                            }))) : t[e].push((0, u.htmlEscape)((0, M.getDelayHtml)(s, this._model.delaySeconds()))), a && n && t[e].push((0, u.htmlEscape)((0, M.getDelayForFreeUserHtml)(i ? ? o))), e === he.DataUpdatedMode.DelayNoRealtime && t[e].push((0, M.getDelayNoRealtimeHtml)()), e === he.DataUpdatedMode.DelayWithoutMarketAgreement && t[e].push((0, u.htmlEscape)((0, M.getDelayWithoutMarketAgreementHtml)(o))), this._options.subscriptionFullInfo && pe.delayForGuestModes.includes(e) && t[e].push((0, u.htmlEscape)((0, M.getRtFreeForRegisteredUsersHtml)(o)))
                        }
                        if (e === he.DataUpdatedMode.EOD && (t[e] = [ce.eodHtml]), e === he.DataUpdatedMode.EODToRealtime && (t[e] = [(0, $.formatByKey)(ce.eodToRealtimeHtml, {
                                listedExchange: `<b>${(0,u.htmlEscape)(o)}</b>`
                            })]), e === he.DataUpdatedMode.TickByTick) {
                            const s = void 0 === l.updatePeriod ? ce.tickByTickHtml1 : (0, u.htmlEscape)(r.t(null, {
                                count: l.updatePeriod,
                                replace: {
                                    amount: (l.updatePeriod ? ? 1).toString()
                                },
                                plural: "Data is updated once every {amount} seconds, even if there are more updates on the market."
                            }, a(771356)));
                            t[e].push(this._options.subscriptionFullInfo ? ce.tickByTickHtml1FullInfo : s), this._options.subscriptionFullInfo && t[e].push(ce.tickByTickHtml2)
                        }
                        if (o !== n && e === he.DataUpdatedMode.BATSToRealtime) {
                            const a = (0, Se.isAmexToCboeMigratedSymbol)(o, this._model.proPerm()) ? "NYSE Arca" : o;
                            t[e].push((0, u.htmlEscape)((0, M.getBatsToRealtimeText)(s, a)))
                        }
                        e === he.DataUpdatedMode.OvernightQuotes && t[e].push(ce.overnightQuotesText)
                    }
                    return Object.keys(t).length > 0 ? t : null
                }
                async _getActions() {
                    const e = this._dataUpdatedInfo.value();
                    if (null === e || null === this._model) return null;
                    const t = {};
                    if (this._options.subscriptionFullInfo && !this._isSymbolDelisted())
                        for (const a of e) {
                            const e = a.mode;
                            if (pe.delayForGuestModes.includes(a.mode) && (t[e] = {
                                    text: (0, M.getCreateFreeAccountTitle)(),
                                    onClick: () => {
                                        this._services.showSignModal({
                                            source: "Data warning indicator"
                                        })
                                    }
                                }), e === he.DataUpdatedMode.DelayWithoutMarketAgreement) {
                                const a = this._model.proPerm() || this._model.listedExchange();
                                t[e] = {
                                    text: (0, M.getFillExchangeAgreementsTitle)(),
                                    onClick: () => {
                                        this._services.showExchangeAgreementDialog({
                                            exchange: a.toLowerCase(),
                                            isFreeExchange: !0,
                                            hideCloseButton: !1
                                        })
                                    }
                                }
                            }
                            if (e === he.DataUpdatedMode.BATSToRealtime) {
                                const a = Pe(e, this._getPaywallSource(null));
                                t[e] = null !== a ? this._goProDialogAction(a) : {
                                    text: (0, M.getLearnMoreTitle)(),
                                    onClick: () => {
                                        this._services.trackMarketDataStatus(Le.MD_LEARN_MORE_CLICK_EVENT, Qe, this._model ? .proName() || void 0), this._showSupportDialogForUpdateMode(de.BATS_TO_REALTIME_SOLUTION_ID)
                                    }
                                }
                            }
                            if (e === he.DataUpdatedMode.TickByTick || e === he.DataUpdatedMode.DelayToRealtime) {
                                let a = null;
                                try {
                                    a = await this._model.description()
                                } catch (e) {
                                    Oe.logError(`Can't get exchange description, reason: ${(0,Re.errorToString)(e)}`)
                                }
                                const s = Pe(e, this._getPaywallSource(a));
                                if (null !== s) {
                                    const a = this._goProDialogAction(s);
                                    e === he.DataUpdatedMode.TickByTick ? t[e] = { ...a,
                                        text: (0, M.getUnlockRealTimeDataTitle)()
                                    } : s.feature === _e.PAYWALL_CHECKING_NSE ? t[e] = { ...a,
                                        text: (0, M.getUpgradeTitle)()
                                    } : t[e] = a
                                }
                            }
                            if (e === he.DataUpdatedMode.OvernightQuotes || e === he.DataUpdatedMode.EODToRealtime) {
                                const a = Pe(e, this._getPaywallSource(null));
                                null !== a && (t[e] = this._goProDialogAction(a))
                            }
                        }
                    return Object.keys(t).length > 0 ? t : null
                }
                _hasMode(e) {
                    return this._dataUpdatedInfo.value() ? .some(t => t.mode === e) ? ? !1
                }
                _loadRealtimeDataOffer() {
                    null !== this._realtimeDataOffer && this._options.subscriptionFullInfo && null !== this._model && this._hasMode(he.DataUpdatedMode.DelayToRealtime) && this._realtimeDataOffer.find(this._model.proName())
                }
                _isRealtimeDataOfferAwaited() {
                    return null !== this._realtimeDataOffer && null !== this._model && this._realtimeDataOffer.isAwaited(this._model.proName())
                }
                _getRealtimeDataOfferHtml(e, t) {
                    return null === this._realtimeDataOffer || null === this._model ? null : this._realtimeDataOffer.html(this._model.proName(), e, Math.round(this._model.delaySeconds() / 60), t)
                }
                _getRealtimeDataOfferAction() {
                    return null === this._realtimeDataOffer || null === this._model ? null : this._realtimeDataOffer.action(this._model.proName())
                }
                _fullTooltipOrder(e, t) {
                    if (!this._options.isFullTooltipOrderedByLabel) return e;
                    const a = this._getLabelModes(t);
                    return [...a.flatMap(t => e.filter(e => e.mode === t)), ...e.filter(e => !a.includes(e.mode))]
                }
                _getLabelModes(e) {
                    return e === he.DataUpdatedMode.TickByTick && this._hasReplacingExchangeData() ? [he.DataUpdatedMode.TickByTick, he.DataUpdatedMode.BATSToRealtime] : [e]
                }
                _hasReplacingExchangeData() {
                    return !this._model ? .isSpread() && (this._dataUpdatedInfo.value() ? ? []).some(e => e.mode === he.DataUpdatedMode.BATSToRealtime)
                }
                _buildLabel(e) {
                    return qe.has(e) && null !== this._model ? Xe((0, Ie.getDelayedLabel)(this._model.delaySeconds())) : e === he.DataUpdatedMode.EOD || e === he.DataUpdatedMode.EODToRealtime ? Xe((0, Ie.getEndOfDayLabel)()) : e === he.DataUpdatedMode.BATSToRealtime ? {
                        label: (0, Ie.getLimitedRealtimeLabel)(),
                        isReplacingExchangeData: !0
                    } : e === he.DataUpdatedMode.TickByTick ? {
                        label: (0, Ie.getLimitedRealtimeLabel)(),
                        isReplacingExchangeData: this._hasReplacingExchangeData()
                    } : null
                }
                _getRealtimeAction(e, t) {
                    if (null === this._model || !this._options.hasGetRealtimeButton || this._isSymbolDelisted()) return null;
                    const a = this._getPaywallSource(null);
                    if (null === Pe(e, a)) return null;
                    const s = this._model.proName() || void 0;
                    return {
                        text: t && null !== Pe(he.DataUpdatedMode.BATSToRealtime, a) ? (0, Ie.getGetPrimaryFeedButtonTitle)() : (0, Ie.getGetRealtimeButtonTitle)(),
                        onClick: () => this._services.trackMarketDataStatus(Le.MD_GET_REALTIME_CLICK_EVENT, Qe, s)
                    }
                }
                _isSymbolDelisted() {
                    return this._options.marketStatus ? .value() === me.ComputedMarketStatus.Delisted
                }
                _getPaywallSource(e) {
                    const t = (0, Ue.ensureNotNull)(this._model);
                    return {
                        listedExchange: t.listedExchange(),
                        tradedExchange: t.tradedExchange(),
                        proPerm: t.proPerm(),
                        country: t.country(),
                        time: Math.round(t.delaySeconds() / 60),
                        description: e
                    }
                }
                _showSupportDialogForUpdateMode(e) {
                    if (this._options.solutionOpener ? .({
                            kind: "solution",
                            solution: e
                        }),
                        null === this._model) return;
                    const t = this._model.proName();
                    t && this._services.trackMarketDataSolution(t)
                }
                _getShortTexts() {
                    const e = this._dataUpdatedInfo.value();
                    if (null === e || null === this._model) return null;
                    const t = {};
                    for (const a of e) {
                        const e = a.mode;
                        if ([he.DataUpdatedMode.DelayToRealtime, he.DataUpdatedMode.DelayNoRealtime, ...pe.delayForGuestModes, he.DataUpdatedMode.DelayWithoutMarketAgreement].includes(e) && (t[e] = ce.delayTooltip), [he.DataUpdatedMode.EOD, he.DataUpdatedMode.EODToRealtime].includes(e) && (t[e] = ce.eodTooltip), e === he.DataUpdatedMode.TickByTick && (t[e] = this._options.subscriptionFullInfo ? this._tickByTickFullInfoTitle(a.updatePeriod) : this._tickByTickTitle(a.updatePeriod)), e === he.DataUpdatedMode.BATSToRealtime) {
                            const a = this._model.tradedExchange(),
                                s = this._model.listedExchange();
                            t[e] = a !== s ? (0, $.formatByKey)(ce.exchangeByOriginalExchangeTooltip, {
                                exchange: s,
                                originalExchange: a
                            }) : a
                        }
                        e === he.DataUpdatedMode.OvernightQuotes && (t[e] = ce.overnightQuotesTitle)
                    }
                    return Object.keys(t).length > 0 ? t : null
                }
                _tickByTickFullInfoTitle(e) {
                    return void 0 === e || 1 === e ? ce.tickByTickOncePerSecondTitle : (0, u.htmlEscape)(r.t(null, {
                        plural: "Data updates every {amount} seconds",
                        count: e,
                        replace: {
                            amount: e.toString()
                        }
                    }, a(633114)))
                }
                _tickByTickTitle(e) {
                    return void 0 === e ? ce.notAccurate1PerSecondTooltip : (0, u.htmlEscape)(r.t(null, {
                        plural: "One update every {amount} seconds",
                        count: e,
                        replace: {
                            amount: e.toString()
                        }
                    }, a(256817)))
                }
                _updateBlinkingMode() {
                    const e = this._dataUpdatedInfo.value();
                    if (null === e) return;
                    const t = this._dataModeBlinkingStatuses.value();
                    for (const a of e)
                        if (!t.includes(a.mode)) return void this.isBlinkingMode.setValue(!0);
                    this.isBlinkingMode.setValue(!1)
                }
                _turnOffBlinking() {
                    const e = this._dataUpdatedInfo.value();
                    if (null !== e)
                        for (const t of e) ve(t.mode)
                }
                _goProDialogAction(e) {
                    return {
                        text: ke(e),
                        onClick: () => {
                            this._openPaywall(e, Le.MD_LEARN_MORE_CLICK_EVENT)
                        }
                    }
                }
                _openPaywall(e, t) {
                    null !== this._model && (this._services.trackMarketDataStatus(t, Qe, this._model.proName() || void 0), (0, Ae.trackMarketDataPaywallExposure)(Qe, this._model.proName(), e.feature), e.goproSource = e.goproSource ? ? "chart_info_pill_paywall", (0, c.openWall)(h.PAYWALL_KIND, e, {
                        afterOpen: () => (0, Ve.trackEvent)("Data Warning", "Full description visible", e.feature)
                    }))
                }
                constructor(e, t, a, i) {
                    super({
                            iconMap: He,
                            classNameMap: Ge,
                            titleColorMap: je,
                            size: t
                        }), this._dataUpdatedInfo = new s.WatchedValue(null).spawn(), this._preloadRealtimeDataOffer = () => {
                            this._visible.value() && (this._options.canBeShown ? .value() ? ? !0) && this._loadRealtimeDataOffer()
                        }, this._onMarketStatusChanged = () => {
                            this._updateByStatus(this.status().value()), this._preloadRealtimeDataOffer()
                        }, this._options = a, this._model = e, this._services = i, this._realtimeDataOffer = void 0 !== i.realtimeDataOffers ? new Be(i.realtimeDataOffers, () => {
                            this._updateFullTooltip()
                        }) : null, this._dataModeBlinkingStatuses = Me.spawn(), this._dataModeBlinkingStatuses.subscribe(this._updateBlinkingMode.bind(this)), this._options.marketStatus ? .subscribe(this._onMarketStatusChanged), this._options.canBeShown ? .subscribe(this._preloadRealtimeDataOffer), this.turnOffBlinkingMode = this._turnOffBlinking.bind(this),
                        this.setModel(e)
                }
            }
            var $e = a(820085);
            const Ye = r.t(null, void 0, a(228041)),
                Ze = r.t(null, {
                    context: "data_problem_status"
                }, a(898716)),
                Je = new Map([
                    [$e.DataProblemSeverity.High, new Map([
                        [T.StatusIconSize.Small, x()],
                        [T.StatusIconSize.Medium, E()],
                        [T.StatusIconSize.Large, E()]
                    ])],
                    [$e.DataProblemSeverity.Low, new Map([
                        [T.StatusIconSize.Small, x()],
                        [T.StatusIconSize.Medium, E()],
                        [T.StatusIconSize.Large, E()]
                    ])]
                ]),
                et = new Map([
                    [$e.DataProblemSeverity.High, P.default.dataProblemHigh],
                    [$e.DataProblemSeverity.Low, P.default.dataProblemLow]
                ]),
                tt = new Map([
                    [$e.DataProblemSeverity.High, Ye],
                    [$e.DataProblemSeverity.Low, Ye]
                ]),
                at = new Map([
                    [$e.DataProblemSeverity.High, "var(--color-content-primary-danger)"],
                    [$e.DataProblemSeverity.Low, "var(--color-content-primary-danger-extra-bold)"]
                ]);
            class st extends I.StatusViewModel {
                destroy() {
                    this._dataProblems.destroy(), super.destroy()
                }
                isDataProblemCritical() {
                    return this._isDataProblemCritical
                }
                setModel(e) {
                    this._dataProblems.destroy(), null !== e ? (this._dataProblems = e.dataProblems().spawn(), this._dataProblems.subscribe(this._updateStatus.bind(this), {
                        callWithLast: !0
                    })) : this._dataProblems = new s.WatchedValue([]).spawn()
                }
                _getLabel() {
                    return {
                        text: Ze,
                        hasIcon: !0
                    }
                }
                async _updateFullTooltip() {
                    const e = this.status().value(),
                        t = this._dataProblems.value();
                    if (null === e || 0 === t.length) return void this._fullTooltip.setValue(null);
                    const a = t.map((t, a) => ({
                        icon: this._getIcon(e),
                        iconClassName: this._getFullTooltipIconClassNames(e),
                        title: t.title ? ? (0 === a ? this._getTitle(e) : null),
                        titleColor: this._getTitleColor(e),
                        html: [(0, u.htmlEscape)(t.text)],
                        size: this._size,
                        action: this._getAction(e)
                    }));
                    this._fullTooltip.setValue(a)
                }
                _getTooltip(e) {
                    return this._getDataProblemCustomTitle() ? ? super._getTooltip(e)
                }
                _getTitle(e) {
                    return this._getDataProblemCustomTitle() ? ? super._getTitle(e)
                }
                _updateStatus(e) {
                    const t = e[0] ? .severity ? ? null,
                        a = this._status.value() !== t;
                    this._status.setValue(t), this._isDataProblemCritical.setValue(function(e) {
                        return e === $e.DataProblemSeverity.High
                    }(t)), a || this._updateFullTooltip()
                }
                _getDataProblemCustomTitle() {
                    return this._dataProblems.value() ? .[0] ? .title || null
                }
                constructor(e, t) {
                    super({
                        tooltipMap: tt,
                        iconMap: Je,
                        classNameMap: et,
                        titleMap: tt,
                        titleColorMap: at,
                        size: t
                    }), this._dataProblems = new s.WatchedValue([]).spawn(), this._isDataProblemCritical = new s.WatchedValue(!1), this.setModel(e)
                }
            }
            var it = a(955782),
                ot = a(27669),
                nt = a.n(ot),
                lt = a(57008),
                rt = a.n(lt);
            const ut = r.t(null, void 0, a(732776)),
                dt = r.t(null, void 0, a(692615)),
                ct = new Map([
                    [!0, new Map([
                        [T.StatusIconSize.Small, nt()],
                        [T.StatusIconSize.Medium, rt()],
                        [T.StatusIconSize.Large, rt()]
                    ])],
                    [!1, new Map([
                        [T.StatusIconSize.Small, ""],
                        [T.StatusIconSize.Medium, ""],
                        [T.StatusIconSize.Large, ""]
                    ])]
                ]),
                ht = new Map([
                    [!0, P.default.invalidSymbol],
                    [!1, null]
                ]),
                pt = new Map([
                    [!0, ut],
                    [!1, null]
                ]),
                St = new Map([
                    [!0, ut],
                    [!1, null]
                ]),
                mt = new Map([
                    [!0, "var(--color-content-primary-danger)"],
                    [!1, null]
                ]),
                _t = new Map([
                    [!0, [dt]],
                    [!1, null]
                ]),
                gt = new Map([
                    [!0, {
                        text: ut,
                        hasIcon: !0
                    }],
                    [!1, null]
                ]),
                wt = new Map([
                    [!0, null],
                    [!1, null]
                ]);
            var ft = a(508956),
                yt = a(914487),
                bt = a.n(yt);
            const vt = "wrapStackTrace-FQ11ScFz",
                Mt = "stackTraceLine-FQ11ScFz",
                It = "functionName-FQ11ScFz",
                Tt = "barIndex-FQ11ScFz",
                Dt = "info-FQ11ScFz",
                xt = "hideEmpty-FQ11ScFz";

            function Ct(e) {
                const {
                    className: t,
                    stackTrace: s,
                    barIndex: i,
                    inFunction: o
                } = e, n = (0, X.useMemo)(() => s.length > 10 ? [...s.slice(0, 5), {
                    text: "..."
                }, ...s.slice(-5)] : s, [s]);
                return n.length || void 0 !== i || void 0 !== o ? (0, Q.jsxs)("div", {
                    className: bt()(vt, t),
                    children: [(0, Q.jsxs)("div", {
                        className: bt()(Dt, xt),
                        children: [void 0 !== i && (0, Q.jsxs)("div", {
                            children: [(0, Q.jsx)("span", {
                                children: `${r.t(null,{context:"pine stack trace"},a(886133))}: `
                            }), (0, Q.jsx)("span", {
                                className: Tt,
                                children: i
                            })]
                        }), o && (0, Q.jsxs)("div", {
                            children: [(0, Q.jsx)("span", {
                                children: `${r.t(null,{context:"pine stack trace"},a(819163))}: `
                            }), (0, Q.jsx)("span", {
                                className: It,
                                children: o
                            })]
                        })]
                    }), (0, Q.jsx)("div", {
                        className: xt,
                        children: n.map((e, t) => (0, Q.jsx)(Et, { ...e
                        }, `${function(e){return void 0!==e.text?e.text:`${e.lineNumber}${e.functionOrScopeName}`}(e)}${t}`))
                    })]
                }) : null
            }

            function Et(e) {
                const {
                    functionOrScopeName: t,
                    lineNumber: a,
                    text: s
                } = e;
                return (0, Q.jsx)("div", {
                    className: Mt,
                    children: s ? (0, Q.jsx)("span", {
                        children: s
                    }) : (0, Q.jsxs)("span", {
                        children: ["at ", (0, Q.jsxs)("span", {
                            className: It,
                            children: [t, "()"]
                        }), ":", a]
                    })
                })
            }
            var Pt = a(156824),
                kt = a(665217),
                Vt = a(237547),
                Lt = a(158343),
                At = a(421347),
                Rt = a(878540),
                Nt = a(880912);

            function Bt(e) {
                const {
                    className: t,
                    pineSourceCodeModel: s,
                    pineEditorOpenParams: i
                } = e, [o, n] = (0, X.useState)(!1), l = (0, Rt.usePromise)(() => s);
                (0, X.useEffect)(() => {
                    if (null === l) return;
                    const e = e => {
                        const t = Boolean(i.error ? .start ? ? void 0);
                        n(e && t)
                    };
                    return l.isAbleShowSourceCode().subscribe(e, {
                        callWithLast: !0
                    }), () => l.isAbleShowSourceCode().unsubscribe(e)
                }, [i, l]);
                const u = (0, X.useCallback)(() => {
                    (0, Nt.globalCloseMenu)(), i && l ? .showPineSourceCode(i)
                }, [l, i]);
                return o ? (0, Q.jsx)(At.LightButton, {
                    className: t,
                    onClick: u,
                    size: Lt.ButtonSize.XSmall,
                    children: r.t(null, void 0, a(641109))
                }) : null
            }
            var Ut = a(76475);
            const Ot = "/pine-script-docs/",
                Wt = `${Ot}documented-errors.json`,
                Ft = `${Ot}errors/`;
            let zt = null,
                Ht = null;
            async function Gt(e, t) {
                if (!e) return null;
                const a = await (async e => Ht || zt || (Ht = (async () => {
                    const t = await (0, Ut.fetch)(Wt, {
                        cache: "default",
                        signal: e
                    });
                    if (!t.ok) throw new Error(`Failed to fetch error codes: ${t.status} ${t.statusText}`);
                    const a = await t.json();
                    return zt = new Set(a), Ht = null, zt
                })(), Ht))(t);
                return a.has(e) ? `${window.location.origin}${Ft}${e}` : null
            }

            function jt({
                code: e
            }) {
                const t = (0, Rt.usePromise)(async () => {
                    try {
                        return await Gt(e)
                    } catch (e) {
                        return null
                    }
                }, void 0, [e]);
                return t ? (0, Q.jsx)(At.LightButton, {
                    size: Lt.ButtonSize.XSmall,
                    variant: Lt.ButtonVariant.Secondary,
                    onClick: () => open(t, "_blank"),
                    children: r.t(null, {
                        context: "Pine's error code"
                    }, a(992636))
                }) : null
            }
            const qt = "editorErrorButtons-tGIC3zlm";

            function Qt({
                editorError: e,
                showReportItButton: t,
                code: a,
                className: s
            }) {
                return (0, Q.jsxs)("div", {
                    className: bt()(qt, s),
                    children: [e, t, a]
                })
            }
            const Xt = "wrapper-DDIXqh0D",
                Kt = "wrapError-DDIXqh0D",
                $t = "clickedAnim-DDIXqh0D",
                Yt = "errorText-DDIXqh0D",
                Zt = "wrapStackTrace-DDIXqh0D";

            function Jt(e) {
                return e.map(e => `at ${e.functionOrScopeName}():${e.lineNumber}`).join("\n")
            }

            function ea(e) {
                const {
                    stackTrace: t,
                    errorMessage: s,
                    pineSourceCodeModel: i,
                    barIndex: o,
                    inFunction: n
                } = e, [l, u] = (0, X.useState)(!1), d = (0, X.useRef)(null), c = (0, X.useMemo)(() => {
                    const e = t.find(e => !e.id || !(0, kt.isPublishedPineId)(e.id));
                    return void 0 === e ? {} : {
                        stackTrace: t,
                        error: {
                            message: s,
                            start: {
                                line: e.lineNumber,
                                column: 0
                            }
                        }
                    }
                }, [s, t]), h = bt()(Kt, l && $t);
                return (0, Q.jsxs)("div", {
                    className: Xt,
                    children: [(0, Q.jsxs)("div", {
                        ref: d,
                        className: h,
                        onClick: function(e) {
                            if (l) return;
                            if ((0, Vt.copyToClipboard)({
                                    text: Jt(t)
                                }), null === d.current) return;
                            (0, Pt.showOnElement)(d.current, {
                                tooltipDelay: 0,
                                content: {
                                    type: "text",
                                    data: r.t(null, void 0, a(469841))
                                }
                            }), u(!0), setTimeout(() => {
                                (0, Pt.hide)(), u(!1)
                            }, 2e3)
                        },
                        children: [s.length && (0, Q.jsx)(ta, {
                            errorMessage: s
                        }), (0, Q.jsx)(Ct, {
                            stackTrace: t,
                            barIndex: o,
                            inFunction: n,
                            className: Zt
                        })]
                    }), (0, Q.jsx)(Qt, {
                        editorError: (0, Q.jsx)(Bt, {
                            className: "editorButton",
                            pineSourceCodeModel: i,
                            pineEditorOpenParams: c
                        }),
                        code: e.code && (0, Q.jsx)(jt, {
                            code: e.code
                        })
                    })]
                })
            }

            function ta(e) {
                const {
                    errorMessage: t
                } = e;
                return (0, Q.jsx)("div", {
                    className: Yt,
                    children: t
                })
            }

            function aa(e) {
                const {
                    className: t,
                    editorError: a,
                    pineSourceCodeModel: s
                } = e;
                return a.id.startsWith("USER") ? (0, Q.jsx)("div", {
                    children: (0, Q.jsx)(Bt, {
                        className: t,
                        pineSourceCodeModel: s,
                        pineEditorOpenParams: {
                            error: a
                        }
                    })
                }) : null
            }

            function sa(e) {
                const {
                    className: t,
                    onReport: s
                } = e;
                return (0, Q.jsx)("div", {
                    children: (0, Q.jsx)(At.LightButton, {
                        className: t,
                        onClick: function(e) {
                            e.preventDefault(), s()
                        },
                        size: Lt.ButtonSize.XSmall,
                        children: r.t(null, void 0, a(508749))
                    })
                })
            }
            class ia {
                destroy() {}
                renderer(e, t) {
                    const a = this._source.errorStatus().value();
                    if (null === a) return null;
                    if (a.stackTrace) return (0, X.createElement)(ea, {
                        key: e,
                        pineSourceCodeModel: this._source.pineSourceCodeModel(),
                        errorMessage: a.error ? ? "",
                        stackTrace: a.stackTrace,
                        clickOnLineCallback: this._clickOnLineCallback,
                        code: a.code,
                        barIndex: a.barIndex
                    });
                    const s = this._chatAssistantOpener,
                        i = a.showReportItButton && void 0 !== s ? (0, X.createElement)(sa, {
                            onReport: s
                        }) : null;
                    return a.editorError || i || a.code ? (0, X.createElement)(Qt, {
                        key: e,
                        className: t,
                        editorError: a.editorError && (0, X.createElement)(aa, {
                            editorError: a.editorError,
                            pineSourceCodeModel: this._source.pineSourceCodeModel()
                        }),
                        showReportItButton: i,
                        code: a.code && (0, X.createElement)(jt, {
                            code: a.code
                        })
                    }) : null
                }
                updateSource(e) {
                    this._source = e
                }
                constructor(e, t) {
                    this._clickOnLineCallback = e => {
                        ft.emit("study_stack_trace_open_on_line", this._source.entityId ? .() ? ? "", e)
                    }, this._source = e, this._chatAssistantOpener = t
                }
            }
            var oa = a(379549),
                na = a(984236),
                la = a.n(na),
                ra = a(92255),
                ua = a.n(ra);
            const da = r.t(null, void 0, a(107870)),
                ca = new Map([
                    [!0, new Map([
                        [T.StatusIconSize.Small, la()],
                        [T.StatusIconSize.Medium, ua()],
                        [T.StatusIconSize.Large, ua()]
                    ])],
                    [!1, new Map([
                        [T.StatusIconSize.Small, ""],
                        [T.StatusIconSize.Medium, ""],
                        [T.StatusIconSize.Large, ""]
                    ])]
                ]),
                ha = new Map([
                    [!0, P.default.updateAvailable],
                    [!1, null]
                ]),
                pa = new Map([
                    [!0, da],
                    [!1, null]
                ]),
                Sa = new Map([
                    [!0, da],
                    [!1, null]
                ]),
                ma = new Map([
                    [!0, "var(--color-content-primary-accent-other-normal)"],
                    [!1, null]
                ]);
            class _a extends I.StatusViewModel {
                destroy() {
                    this._availableForUpdate.destroy(), this._lastUpdateAbortController ? .abort(), super.destroy()
                }
                entityId() {
                    return this._entityId.readonly()
                }
                visible() {
                    return this._availableForUpdate
                }
                updateSource(e) {
                    this._entityId.setValue(e.entityId ? .());
                    const t = e.pineSourceCodeModel();
                    this._lastUpdateAbortController ? .abort();
                    const a = new AbortController;
                    this._lastUpdateAbortController = a, t.then(e => {
                        a.signal.aborted || (this._pineSourceCodeModel.setValue(e), e && e.requestUpdateInformation().then(e => {
                            a.signal.aborted || (this._possibleUpdateInformation.setValue(e), this._status.setValue(e && e.currentVersion.isLess(e.lastVersion)))
                        }))
                    })
                }
                _shouldBeHiddenByStatus(e) {
                    return !e
                }
                _dataQaId() {
                    return "script-update-status"
                }
                constructor(e, t) {
                    super({
                        iconMap: ca,
                        classNameMap: ha,
                        tooltipMap: pa,
                        titleMap: Sa,
                        titleColorMap: ma,
                        size: t
                    }), this._pineSourceCodeModel = new s.WatchedValue(null), this._possibleUpdateInformation = new s.WatchedValue(null), this._lastUpdateAbortController = null, this._entityId = new s.WatchedValue(e.entityId ? .()), this.updateSource(e), this._availableForUpdate = (0, i.combine)((e, t, a) => window.is_authenticated && t && !!a && !!e && (0, oa.updatesInfoSupported)(e.scriptIdPart() ? ? ""), this._pineSourceCodeModel.weakReference(), this._visible.weakReference(), this._possibleUpdateInformation.weakReference())
                }
            }
            var ga = a(854892),
                wa = a(74955),
                fa = a(136369),
                ya = a(52113),
                ba = a(238182),
                va = a(165087);
            const Ma = "description-Fc2VXhfY",
                Ia = "mode-Fc2VXhfY",
                Ta = "actions-Fc2VXhfY",
                Da = "link-Fc2VXhfY";

            function xa(e) {
                const {
                    className: t,
                    pineSourceCodeModel: s,
                    model: i,
                    publicationViewPopupService: o,
                    onClose: n,
                    openSolution: l
                } = e, u = (0, Rt.usePromise)(() => s), d = (0, Rt.usePromise)(() => u ? u.requestUpdateInformation() : Promise.resolve(null), () => {}, [u]), c = u ? .scriptIdPart(), h = c && ba.StudyMetaInfo.hasPubSuffix(c), p = (0, Rt.usePromise)(() => h && u ? (0, va.showAboutTheStudyHandler)(u, o, l).then(e => ({
                    handler: e
                })) : Promise.resolve(null), () => {}, [u, h, l]), [S, m] = (0, X.useState)(() => ge.getBool(ya.ChartSettingsKey.UpdateIndicatorsOnAllCharts, !0));
                return (0, X.useEffect)(() => {
                    ge.setValue(ya.ChartSettingsKey.UpdateIndicatorsOnAllCharts, S)
                }, [S]), (0, Q.jsxs)("div", {
                    children: [(0, Q.jsxs)("div", {
                        className: Ma,
                        children: [r.t(null, void 0, a(533799)), p ? .handler && (0, Q.jsxs)("a", {
                            className: Da,
                            onClick: function(e) {
                                e.preventDefault(), p ? .handler ? .()
                            },
                            children: [" ", r.t(null, void 0, a(183132))]
                        })]
                    }), (0, Q.jsxs)("div", {
                        className: Ia,
                        children: [(0, Q.jsx)(ga.Checkbox, {
                            checked: S,
                            onChange: () => m(e => !e),
                            label: r.t(null, void 0, a(3463))
                        }), (0, Q.jsx)(wa.IconQuestionInformation, {
                            icon: fa.IconQuestionInformationIcon.Info,
                            ariaLabel: r.t(null, void 0, a(194304)),
                            tooltip: r.t(null, void 0, a(194304))
                        })]
                    }), (0, Q.jsx)("div", {
                        className: Ta,
                        children: (0, Q.jsx)(At.LightButton, {
                            className: t,
                            size: Lt.ButtonSize.XSmall,
                            onClick: function() {
                                d && (u ? .updateToVersion(i, d.lastVersion, S), n())
                            },
                            dataQaId: "update-to-latest-version-button",
                            children: r.t(null, void 0, a(581388))
                        })
                    })]
                })
            }
            class Ca {
                destroy() {}
                renderer(e, t, a) {
                    return (0, X.createElement)(xa, {
                        key: e,
                        pineSourceCodeModel: this._source.pineSourceCodeModel(),
                        model: this._model,
                        publicationViewPopupService: this._publicationViewPopupService,
                        className: t,
                        onClose: a,
                        openSolution: this._openSolution
                    })
                }
                updateSource(e) {
                    this._source = e
                }
                constructor(e, t, a, s) {
                    this._source = e, this._model = t,
                        this._publicationViewPopupService = a, this._openSolution = s
                }
            }
            var Ea = a(953716),
                Pa = a(345228),
                ka = a(889935),
                Va = a(762034),
                La = a.n(Va);
            const Aa = new Map([
                    [ka.PineSourceEditorStatus.OpenedInDetachedEditor, new Map([
                        [T.StatusIconSize.Small, La()],
                        [T.StatusIconSize.Medium, La()],
                        [T.StatusIconSize.Large, La()]
                    ])],
                    [ka.PineSourceEditorStatus.OpenedInEditor, new Map([
                        [T.StatusIconSize.Small, La()],
                        [T.StatusIconSize.Medium, La()],
                        [T.StatusIconSize.Large, La()]
                    ])],
                    [ka.PineSourceEditorStatus.OpenedInBottomPanel, new Map([
                        [T.StatusIconSize.Small, La()],
                        [T.StatusIconSize.Medium, La()],
                        [T.StatusIconSize.Large, La()]
                    ])]
                ]),
                Ra = new Map([
                    [ka.PineSourceEditorStatus.OpenedInDetachedEditor, P.default.openedInDetachedPineEditor],
                    [ka.PineSourceEditorStatus.OpenedInEditor, P.default.openedInPineEditor],
                    [ka.PineSourceEditorStatus.OpenedInBottomPanel, P.default.openedInPineEditor]
                ]),
                Na = new Map([
                    [ka.PineSourceEditorStatus.OpenedInDetachedEditor, ce.openedInDetachedEditorTitle],
                    [ka.PineSourceEditorStatus.OpenedInEditor, ce.openedInEditorTitle],
                    [ka.PineSourceEditorStatus.OpenedInBottomPanel, ce.openedInBottomPanelTitle]
                ]),
                Ba = new Map([
                    [ka.PineSourceEditorStatus.OpenedInDetachedEditor, (0, Ea.getHexColorByName)("color-cold-gray-550")],
                    [ka.PineSourceEditorStatus.OpenedInEditor, (0, Ea.getHexColorByName)("color-forest-green-500")],
                    [ka.PineSourceEditorStatus.OpenedInBottomPanel, (0, Ea.getHexColorByName)("color-forest-green-500")]
                ]),
                Ua = new Map([
                    [ka.PineSourceEditorStatus.OpenedInDetachedEditor, [ce.openedInDetachedEditorText]],
                    [ka.PineSourceEditorStatus.OpenedInEditor, [ce.openedInEditorText]],
                    [ka.PineSourceEditorStatus.OpenedInBottomPanel, [ce.openedInBottomPanelText]]
                ]);
            class Oa extends I.StatusViewModel {
                destroy() {
                    this._pineSourceEditorStatus ? .destroy(), this._pineModelResource ? .destroy(), super.destroy()
                }
                setModel(e) {
                    this._pineModelResource ? .destroy(), this._pineSourceEditorStatus ? .destroy(), this._updateStatus(ka.PineSourceEditorStatus.None), this._pineModelResource = new Pa.AsyncResourceWrapper(e), this._pineModelResource.callFunction(e => {
                        e && (this._pineSourceEditorStatus = e.pineSourceEditorStatus().spawn(), this._pineSourceEditorStatus.subscribe(this._updateStatus.bind(this), {
                            callWithLast: !0
                        }))
                    })
                }
                _shouldBeHiddenByStatus(e) {
                    return e === ka.PineSourceEditorStatus.None
                }
                _updateStatus(e) {
                    this._visible.setValue(e !== ka.PineSourceEditorStatus.None), this._status.setValue(e)
                }
                _showSourceCode() {
                    this._pineModelResource ? .callFunction(e => {
                        e ? .showPineSourceCode()
                    })
                }
                constructor(e, t) {
                    const a = () => this._showSourceCode(),
                        s = new Map([
                            [ka.PineSourceEditorStatus.OpenedInDetachedEditor, {
                                text: ce.openInEditorActionText,
                                onClick: a
                            }],
                            [ka.PineSourceEditorStatus.OpenedInEditor, {
                                text: ce.openInEditorActionText,
                                onClick: a
                            }],
                            [ka.PineSourceEditorStatus.OpenedInBottomPanel, {
                                text: ce.openInEditorActionText,
                                onClick: a
                            }]
                        ]);
                    super({
                        iconMap: Aa,
                        classNameMap: Ra,
                        titleMap: Na,
                        tooltipMap: Na,
                        titleColorMap: Ba,
                        htmlMap: Ua,
                        actionMap: s,
                        size: t
                    }), this._pineModelResource = null, this.setModel(e)
                }
            }
            var Wa = a(525634),
                Fa = a(109082),
                za = a.n(Fa),
                Ha = a(603481),
                Ga = a.n(Ha);
            const ja = r.t(null, void 0, a(758549)),
                qa = r.t(null, void 0, a(349330)),
                Qa = r.t(null, {
                    context: "button title"
                }, a(371815)),
                Xa = new Map([
                    [!0, new Map([
                        [T.StatusIconSize.Small, za()],
                        [T.StatusIconSize.Medium, Ga()],
                        [T.StatusIconSize.Large, Ga()]
                    ])],
                    [!1, new Map([
                        [T.StatusIconSize.Small, ""],
                        [T.StatusIconSize.Medium, ""],
                        [T.StatusIconSize.Large, ""]
                    ])]
                ]),
                Ka = new Map([
                    [!0, P.default.activeStrategy],
                    [!1, null]
                ]),
                $a = new Map([
                    [!0, ja],
                    [!1, null]
                ]),
                Ya = new Map([
                    [!0, "var(--color-container-fill-tertiary-accent)"],
                    [!1, null]
                ]),
                Za = new Map([
                    [!0, [qa]],
                    [!1, null]
                ]);
            class Ja extends it.BooleanStatusViewModel {
                destroy() {
                    this._isAbleShowBacktesting ? .destroy(), this._pineModelResource ? .destroy(), super.destroy()
                }
                updateSource(e) {
                    this._isAbleShowBacktesting ? .destroy(), this._pineModelResource ? .destroy(), this._pineModelResource = new Pa.AsyncResourceWrapper(e.pineSourceCodeModel()), this._pineModelResource.callFunction(e => {
                        e && (this._isAbleShowBacktesting = e.isAbleShowSourceCode().spawn(), this._isAbleShowBacktesting.subscribe(this._resetStatusForce, {
                            callWithLast: !0
                        }))
                    })
                }
                _shouldBeHiddenByStatus(e) {
                    return !e
                }
                _getAction(e) {
                    return e && this._isAbleShowBacktesting ? .value() ? {
                        text: Qa,
                        onClick: () => this._pineModelResource ? .callFunction(e => {
                            e ? .showBacktesting ? .()
                        })
                    } : null
                }
                constructor(e, t, a) {
                    super(t, {
                        iconMap: Xa,
                        classNameMap: Ka,
                        titleMap: $a,
                        tooltipMap: $a,
                        titleColorMap: Ya,
                        htmlMap: Za,
                        size: a
                    }), this._pineModelResource = null, this._resetStatusForce = () => {
                        const e = this._status.value() ? ? !1;
                        this._visible.setValue(e, !0), this._status.setValue(e, !0)
                    }, this.updateSource(e)
                }
            }
            var es = a(7751),
                ts = a(51403),
                as = a.n(ts),
                ss = a(593450),
                is = a.n(ss);
            const os = r.t(null, void 0, a(245870)),
                ns = r.t(null, void 0, a(933184)),
                ls = new Map([
                    [!0, new Map([
                        [T.StatusIconSize.Small, as()],
                        [T.StatusIconSize.Medium, is()],
                        [T.StatusIconSize.Large, is()]
                    ])]
                ]),
                rs = new Map([
                    [!0, P.default.alert]
                ]),
                us = new Map([
                    [!0, os]
                ]),
                ds = new Map([
                    [!0, os]
                ]),
                cs = new Map([
                    [!0, (0, Ea.getHexColorByName)("color-minty-green-500")]
                ]),
                hs = new Map([
                    [!0, []]
                ]);
            class ps extends I.StatusViewModel {
                destroy() {
                    this._alerts ? .destroy(), super.destroy()
                }
                setSource(e) {
                    this._alerts ? .destroy(), this._alerts = null;
                    const t = e.alertSourceModel();
                    this._alerts = t ? .alerts().spawn() ? ? null, this._alerts ? .subscribe(this._updateStatus.bind(this), {
                        callWithLast: !0
                    })
                }
                _shouldBeHiddenByStatus(e) {
                    return !e
                }
                _getTitle(e) {
                    return `${os} · ${this._alerts?.value().length}`
                }
                _getTooltip(e) {
                    return this._getTitle(e)
                }
                _getHTML(e) {
                    const t = this._alerts ? .value();
                    if (void 0 === t || 0 === t.length) return [];
                    const a = t.slice(0, 5).map(e => `<div class="${P.default.alertItem}">${e.title}</div>`);
                    return [`<div class="${P.default.alertItemsContainer}">${a.join("")}</div>`]
                }
                _getAction(e) {
                    const t = this._alerts ? .value();
                    if (void 0 === t || t.length <= 5) return null;
                    const a = window.widgetbar;
                    return a && a.isVisible() ? {
                        text: ns,
                        className: P.default.alertAction,
                        tooltip: ns,
                        onClick: () => a.setPage(es.ALERTS_PAGE_NAME)
                    } : null
                }
                _updateStatus() {
                    const e = this._alerts ? .value(),
                        t = e ? .filter(e => e.canDisplayOnStatusView()),
                        a = void 0 !== t && t.length > 0;
                    this._status.setValue(a, !0)
                }
                constructor(e, t) {
                    super({
                        iconMap: ls,
                        classNameMap: rs,
                        tooltipMap: ds,
                        titleMap: us,
                        titleColorMap: cs,
                        htmlMap: hs,
                        size: t
                    }), this._alerts = null, this.setSource(e)
                }
            }
            var Ss = a(727516),
                ms = a(167586),
                _s = a(761344),
                gs = a(556467),
                ws = a.n(gs),
                fs = a(550418),
                ys = a.n(fs);
            const bs = r.t(null, {
                    context: "Symbol status"
                }, a(672939)),
                vs = r.t(null, void 0, a(359814)),
                Ms = r.t(null, {
                    context: "Switch the chart to the primary symbol and the 24-hour session"
                }, a(129966)),
                Is = new Map([
                    [!0, new Map([
                        [T.StatusIconSize.Small, ws()],
                        [T.StatusIconSize.Medium, ys()],
                        [T.StatusIconSize.Large, ws()]
                    ])],
                    [!1, new Map([
                        [T.StatusIconSize.Small, ""],
                        [T.StatusIconSize.Medium, ""],
                        [T.StatusIconSize.Large, ""]
                    ])]
                ]),
                Ts = new Map([
                    [!0, P.default.marketStatus24hSessionPromo],
                    [!1, null]
                ]),
                Ds = new Map([
                    [!0, bs],
                    [!1, null]
                ]),
                xs = new Map([
                    [!0, "var(--color-content-primary-neutral-bold)"],
                    [!1, null]
                ]),
                Cs = ms.SubsessionId.TwentyFourHour,
                Es = new s.WatchedValue(null).readonly();
            class Ps extends I.StatusViewModel {
                icon() {
                    return Es
                }
                destroy() {
                    this._symbolInfo.unsubscribe(this._onSymbolInfoChanged), this._symbolInfo.destroy(), super.destroy()
                }
                async _updateFullTooltip() {
                    const e = this._status.value(),
                        t = this._primarySymbol;
                    null !== e && null !== t ? this._fullTooltip.setValue([{
                        icon: this._getIcon(e),
                        iconClassName: this._getFullTooltipIconClassNames(e),
                        title: this._getTitle(e),
                        titleColor: this._getTitleColor(e),
                        html: [(0, u.htmlEscape)(vs)],
                        size: this._size,
                        action: {
                            text: Ms,
                            onClick: () => this._switchToPrimarySymbol(t)
                        },
                        dataQaId: "chart-statuses-24h-session-promo"
                    }]) : this._fullTooltip.setValue(null)
                }
                _reset() {
                    this._requestedSymbol = null, this._primarySymbol = null, this._status.setValue(null)
                }
                _switchToPrimarySymbol(e) {
                    this._series.sessionsTracker() ? .registerIndirectSessionSource("symbol_status"), this._undoModel.setSymbol(this._series, e, Cs)
                }
                constructor(e, t) {
                    super({
                        iconMap: Is,
                        classNameMap: Ts,
                        titleMap: Ds,
                        titleColorMap: xs,
                        size: t
                    }), this._primarySymbol = null, this._requestedSymbol = null, this._onSymbolInfoChanged = e => {
                        if (null === e || !(0, _s.isBoats)(e) || this._series.isDWM()) return void this._reset();
                        const t = e.pro_name;
                        t !== this._requestedSymbol && (this._reset(), this._requestedSymbol = t, (0, Ss.resolvePrimaryListingSymbol)(t).then(e => {
                            this._destroyed || this._requestedSymbol !== t || null !== e && e !== t && (this._primarySymbol = e, this._status.setValue(!0))
                        }))
                    }, this._undoModel = e, this._series = e.mainSeries(), this._symbolInfo = this._series.symbolInfoWV().spawn(), this._symbolInfo.subscribe(this._onSymbolInfoChanged, {
                        callWithLast: !0
                    })
                }
            }
            var ks = a(868691),
                Vs = a.n(ks),
                Ls = a(502066),
                As = a.n(Ls);
            const Rs = r.t(null, {
                    context: "indicator tables"
                }, a(143223)),
                Ns = r.t(null, void 0, a(543910)),
                Bs = r.t(null, void 0, a(38361)),
                Us = r.t(null, {
                    context: "button title"
                }, a(148745)),
                Os = new Map([
                    [!0, new Map([
                        [T.StatusIconSize.Small, Vs()],
                        [T.StatusIconSize.Medium, As()],
                        [T.StatusIconSize.Large, As()]
                    ])]
                ]),
                Ws = new Map([
                    [!0, P.default.externalViews]
                ]),
                Fs = new Map([
                    [!0, Rs]
                ]),
                zs = new Map([
                    [!0, Ns]
                ]),
                Hs = new Map([
                    [!0, "var(--color-content-primary-accent-other-bold)"]
                ]),
                Gs = new Map([
                    [!0, [Bs]]
                ]);
            class js extends it.BooleanStatusViewModel {
                constructor(e, t, a) {
                    const s = new Map([
                        [!0, {
                            text: Us,
                            onClick: a
                        }]
                    ]);
                    super(e, {
                        iconMap: Os,
                        classNameMap: Ws,
                        titleMap: zs,
                        tooltipMap: Fs,
                        titleColorMap: Hs,
                        htmlMap: Gs,
                        actionMap: s,
                        size: t
                    })
                }
            }
            const qs = new Map([
                [me.ComputedMarketStatus.Overnight, r.t(null, {
                    context: "market_status"
                }, a(820219))]
            ]);
            var Qs = a(229121),
                Xs = a(12650);
            const Ks = [Xs.LegendPillStatusRole.Critical, Xs.LegendPillStatusRole.Selling, Xs.LegendPillStatusRole.Market, Xs.LegendPillStatusRole.Warning, Xs.LegendPillStatusRole.Other];
            var $s = a(997914),
                Ys = a(459038);
            var Zs = a(630764),
                Js = a(80917),
                ei = a(377199);
            new s.WatchedValue({
                statuses: [],
                compression: []
            }).readonly();
            const ti = {
                showSignModal: () => {},
                showExchangeAgreementDialog: () => {},
                trackMarketDataStatus: () => {},
                trackMarketDataSolution: () => {}
            };
            class ai extends Js.StatusesWidgetStateBase {
                destroy() {
                    this._visibility.unsubscribe(), this._statusProviderHidden.destroy(), this._isDataProblemCritical ? .destroy(), this._menuStatuses ? .destroy(), this._pillLayout ? .destroy(), this._collapseNonSellingStatusesToggle ? .destroy(), super.destroy()
                }
                hasLabelledPill() {
                    return this._hasLabelledPill
                }
                pillLayout() {
                    return null === this._pillLayout && (this._collapseNonSellingStatusesToggle = new ei.FeatureToggleWatchedValue("chart_legend_collapse_non_selling_statuses", !1), this._pillLayout = (0, i.combine)((e, t, a) => function(e, t, a) {
                        const s = new Set(Ks.flatMap(a => e.filter(e => t(e) === a)).slice(0, 3)),
                            i = a => e.filter(e => s.has(e) && t(e) === a),
                            o = i(Xs.LegendPillStatusRole.Critical),
                            n = i(Xs.LegendPillStatusRole.Market),
                            l = [...i(Xs.LegendPillStatusRole.Warning), ...i(Xs.LegendPillStatusRole.Other)],
                            r = i(Xs.LegendPillStatusRole.Selling),
                            u = [...o, ...n, ...l],
                            d = [...u, ...r],
                            c = [{
                                compression: Qs.StatusCompression.HideSecondaryText,
                                targets: r
                            }, {
                                compression: Qs.StatusCompression.HideAction,
                                targets: r
                            }, {
                                compression: Qs.StatusCompression.Icon,
                                targets: r
                            }],
                            h = r.length > 0 ? r[0] : u[0],
                            p = {
                                compression: Qs.StatusCompression.Hidden,
                                targets: [...l, ...n, ...o, ...r].filter(e => e !== h)
                            };
                        return {
                            statuses: d,
                            compression: a ? [{
                                compression: Qs.StatusCompression.Icon,
                                targets: u,
                                isPermanent: !0
                            }, ...c, p] : [{
                                compression: Qs.StatusCompression.Icon,
                                targets: l
                            }, {
                                compression: Qs.StatusCompression.Icon,
                                targets: n
                            }, ...c, {
                                compression: Qs.StatusCompression.Icon,
                                targets: o
                            }, p]
                        }
                    }(e, e => e === this._dataProblemStatus ? a ? Xs.LegendPillStatusRole.Critical : Xs.LegendPillStatusRole.Warning : this._pillStatusRoles.get(e) ? ? Xs.LegendPillStatusRole.Other, t), this.visibleModels().weakReference(), this._collapseNonSellingStatusesToggle.weakReference(), (this._isDataProblemCritical ? ? this._noCriticalDataProblem).weakReference())), this._pillLayout
                }
                menuStatuses() {
                    return this._menuStatuses ? ? = (0, i.combine)((e, t) => function(e, t) {
                        return [...e, ...t.filter(t => !e.includes(t))]
                    }(e.statuses, t), this.pillLayout().weakReference(), this.visibleModels().weakReference()), this._menuStatuses
                }
                _updateStatusWidgetsVisibilities() {
                    const e = this._isForceStatusActive();
                    this._dataSourceErrorCanBeShown.setValue(!e), this._marketStatusCanBeShown.setValue(!e), this._dataUpdatedModeCanBeShown.setValue(!e), this._updateAvailableCanBeShown.setValue(!e), this._studyStatusesCanBeShown.setValue(!e), this._dataProblemCanBeShown.setValue(!this._isPrimaryWidgetShown())
                }
                _isPrimaryWidgetShown() {
                    return (this._source.isSymbolInvalid() ? .value() ? ? !1) || (this._source.isSymbolRestricted ? .() ? .value() ? ? !1)
                }
                _isForceStatusActive() {
                    return this._isPrimaryWidgetShown() || (this._isDataProblemCritical ? .value() ? ? !1)
                }
                _createStatusesWidgetStates() {
                    this._options.sourceStatusesEnabled && this._createSymbolInvalidStatus(), this._options.marketStatusEnabled && this._createMarketStatus(), this._options.dataUpdateModeEnabled && this._createDataUpdatedModeStatus(), this._options.dataProblemEnabled && this._createDataProblemStatus(), this._options.sourceStatusesEnabled && this._createErrorStatus(), this._options.pineSourceStatusEnabled && this._createScriptUpdate(), this._options.alertStatusEnabled && this._createAlertAlertStatus(), this._options.pineSourceStatusEnabled && this._createActiveStrategyStatus(), this._options.pineSourceStatusEnabled && this._createPineEditorStatus(), this._options.pineSourceStatusEnabled && this._createExternalViewsStatus(), this._createCustomMarketStatus(), this._options.sourceStatusesEnabled && this._createStudyStatuses(), this._create24hSessionPromoStatus()
                }
                _addPillStatus(e, t) {
                    this._pillStatusRoles.set(e, t), this._addStatusViewModelsInfos(e)
                }
                _studyWithLegendStatuses() {
                    const e = this._source.entityId ? .(),
                        t = void 0 !== e ? this._undoModel.model().getStudyById(e) : null;
                    return null !== t && function(e) {
                        const t = e;
                        return "function" == typeof t.createStatusWidgets && "function" == typeof t.customErrorStatus
                    }(t) ? t : null
                }
                _createStudyStatuses() {
                    (this._studyWithLegendStatuses() ? .createStatusWidgets((0, $s.seriesStudyStatusWidgetsContext)({
                        undoModel: this._undoModel,
                        size: this._size,
                        canBeShown: this._studyStatusesCanBeShown.readonly()
                    })) ? ? []).forEach(e => this._addStatusViewModelsInfos(e))
                }
                _createSymbolInvalidStatus() {
                    const e = this._source.isSymbolInvalid();
                    null !== e && (this._symbolInvalidViewModel = new it.BooleanStatusViewModel(e, {
                        tooltipMap: pt,
                        iconMap: ct,
                        classNameMap: ht,
                        titleMap: St,
                        titleColorMap: mt,
                        htmlMap: _t,
                        labelMap: gt,
                        actionMap: wt,
                        size: this._size
                    }), this._addPillStatus({
                        visible: this._symbolInvalidViewModel.visible().spawn(),
                        model: this._symbolInvalidViewModel
                    }, Xs.LegendPillStatusRole.Critical))
                }
                _createMarketStatus() {
                    const e = this._source.marketStatusModel();
                    this._marketStatusViewModel = new Ys.MarketStatusViewModel(e, this._size, !1, qs);
                    const t = {
                        visible: (0, i.combine)((e, t, a) => e && t && !(0, n.isEconomicSymbol)(a ? .type) && !(0, o.isSpreadSymbolWithManyLegs)(a), this._marketStatusCanBeShown.weakReference(), this._marketStatusViewModel.visible().weakReference(), this._source.symbolInfo().weakReference()),
                        model: this._marketStatusViewModel,
                        dataQaId: Zs.LegendDataQaIds.LegendDataSourceItemStatusMarket
                    };
                    null !== e && (this._sessionWidget = new l.FullSessionScheduleWidget(this._source), t.additionalWidgets = [this._sessionWidget]), this._addPillStatus(t, Xs.LegendPillStatusRole.Market)
                }
                _createDataUpdatedModeStatus() {
                    const e = this._source.dataUpdatedModeModel(),
                        t = { ...this._options.dataUpdateMode,
                            marketStatus: this._source.marketStatusModel() ? .status().spawnOwnership(),
                            canBeShown: this._dataUpdatedModeCanBeShown.spawnOwnership(),
                            solutionOpener: this._options.solutionOpener,
                            hasGetRealtimeButton: this._hasLabelledPill && this._options.dataUpdateMode.subscriptionFullInfo,
                            isShownForDelistedSymbol: this._hasLabelledPill,
                            isFullTooltipOrderedByLabel: this._hasLabelledPill
                        };
                    this._dataUpdatedModeViewModel = new Ke(e, this._size, t, this._options.symbolStatusServices ? ? ti);
                    const a = (0, i.combine)((e, t, a) => e && t && !(0, n.isEconomicSymbol)(a ? .type), this._dataUpdatedModeCanBeShown.weakReference(), this._dataUpdatedModeViewModel.visible().weakReference(), this._source.symbolInfo().weakReference());
                    this._addPillStatus({
                        visible: a,
                        model: this._dataUpdatedModeViewModel,
                        dataQaId: Zs.LegendDataQaIds.LegendDataSourceItemStatusDataMode
                    }, Xs.LegendPillStatusRole.Selling)
                }
                _createDataProblemStatus() {
                    const e = this._source.dataProblemModel();
                    this._dataProblemViewModel = new st(e, this._size), this._isDataProblemCritical = this._dataProblemViewModel.isDataProblemCritical().spawn();
                    const t = (0, i.combine)((e, t) => e && t, this._dataProblemCanBeShown.weakReference(), this._dataProblemViewModel.visible().weakReference());
                    this._dataProblemStatus = {
                        visible: t,
                        model: this._dataProblemViewModel
                    }, this._addStatusViewModelsInfos(this._dataProblemStatus)
                }
                _createScriptUpdate() {
                    this._undoModel.model().isSnapshot() || this._undoModel.model().readOnly() || (0, Wa.onWidget)() || (0, w.isFeatureEnabled)("disable_update_availability_status") || (this._updateAvailableViewModel = new _a(this._source, this._size), this._updateAvailableWidget = new Ca(this._source, this._undoModel, this._options.publicationViewPopupService, this._options.solutionOpener), this._dataUpdatedAvailableVisible = (0, i.combine)((e, t, a) => e && t && !a, this._updateAvailableCanBeShown.weakReference(), this._updateAvailableViewModel.visible().weakReference(), this._source.hidden().weakReference()), this._addStatusViewModelsInfos({
                        visible: this._dataUpdatedAvailableVisible,
                        model: this._updateAvailableViewModel,
                        additionalWidgets: [this._updateAvailableWidget],
                        preliminaryJob: this._source.pineSourceCodeModel().then(e => e ? Promise.all([e.requestScriptInfo(), (0, va.showAboutTheStudyHandler)(e, this._options.publicationViewPopupService, this._options.solutionOpener)]) : Promise.resolve()),
                        dataQaId: Zs.LegendDataQaIds.LegendDataSourceItemStatusIconUpdate,
                        iconDatasetEntityId: this._updateAvailableViewModel.entityId()
                    }))
                }
                _createAlertAlertStatus() {
                    this._alertStatusViewModel = new ps(this._source, this._size);
                    const e = this._alertStatusViewModel.visible().spawn();
                    this._addStatusViewModelsInfos({
                        visible: e,
                        model: this._alertStatusViewModel
                    })
                }
                _createErrorStatus() {
                    this._dataSourceErrorStatusViewModel = new G(this._source, this._size, this._options.sourceStatuses, () => this._studyWithLegendStatuses() ? .customErrorStatus(this._undoModel) ? ? null), this._dataSourceHasErrorVisible = (0, i.combine)((e, t, a) => e && t && !a, this._dataSourceErrorCanBeShown.weakReference(), this._dataSourceErrorStatusViewModel.visible().weakReference(), this._source.hidden().weakReference());
                    const e = [];
                    this._errorWidget = new ia(this._source, this._options.chatAssistantOpener), e.push(this._errorWidget), this._addStatusViewModelsInfos({
                        visible: this._dataSourceHasErrorVisible,
                        model: this._dataSourceErrorStatusViewModel,
                        additionalWidgets: e
                    })
                }
                _createActiveStrategyStatus() {
                    const e = (0,
                        i.combine)(e => null !== e && this._source.entityId ? .() === e.id(), this._undoModel.model().activeStrategySource().weakReference());
                    this._activeStrategySourceViewModel = new Ja(this._source, e, this._size);
                    const t = this._activeStrategySourceViewModel.visible().spawn();
                    this._addStatusViewModelsInfos({
                        visible: t,
                        model: this._activeStrategySourceViewModel
                    })
                }
                _createPineEditorStatus() {
                    const e = this._source.pineSourceCodeModel();
                    this._pineEditorStateViewModel = new Oa(e, this._size);
                    const t = this._pineEditorStateViewModel.visible().spawn();
                    this._addStatusViewModelsInfos({
                        visible: t,
                        model: this._pineEditorStateViewModel
                    })
                }
                _createExternalViewsStatus() {
                    const e = this._options.pineTilesPanelService;
                    if (void 0 === e) return;
                    const t = this._source.hasExternalViews ? .() ? ? null;
                    null !== t && (this._externalViewsStatusViewModel = new js(t, this._size, () => this._showExternalViewsPanel(e)), this._addStatusViewModelsInfos({
                        visible: this._externalViewsStatusViewModel.visible().spawn(),
                        model: this._externalViewsStatusViewModel
                    }))
                }
                _showExternalViewsPanel(e) {
                    const t = this._source.entityId ? .(),
                        a = void 0 !== t ? this._undoModel.model().getStudyById(t) : null;
                    null !== a && this._undoModel.selectionMacro(e => {
                        e.clearSelection(), e.addItemToSelection(a)
                    }), e.show()
                }
                _createCustomMarketStatus() {}
                _create24hSessionPromoStatus() {
                    this._source.isMainSeries ? .() && (this._session24hPromoViewModel = new Ps(this._undoModel, this._size), this._addStatusViewModelsInfos({
                        visible: this._session24hPromoViewModel.visible().spawn(),
                        model: this._session24hPromoViewModel
                    }))
                }
                _addSubscriptionForSymbolInvalid() {
                    const e = this._source.isSymbolInvalid();
                    this._options.sourceStatusesEnabled && null !== e && (e.subscribe(this._updateStatusWidgetsVisibilities.bind(this)), e.subscribe(this._updateIsSymbolInvalidStatusShown.bind(this), {
                        callWithLast: !0
                    }));
                    const t = this._source.isSymbolRestricted ? .() ? ? null;
                    this._options.sourceStatusesEnabled && null !== t && (t.subscribe(this._updateStatusWidgetsVisibilities.bind(this)), t.subscribe(e => this.isSymbolRestrictedStatusShown.setValue(e), {
                        callWithLast: !0
                    }))
                }
                _updateErrorWidgetIsShown() {
                    const e = this._dataSourceHasErrorVisible ? .value() ? ? !1;
                    this.dataSourceErrorStatusShown.setValue(e)
                }
                _updateDataUpdatedWidgetIsShown() {
                    const e = this._dataUpdatedAvailableVisible ? .value() ? ? !1;
                    this.dataUpdatedModeShown.setValue(e)
                }
                _updateIsSymbolInvalidStatusShown() {
                    const e = this._source.isSymbolInvalid() ? .value() ? ? !1;
                    this.isSymbolInvalidStatusShown.setValue(e)
                }
                constructor(e, t, a) {
                    super(a), this.dataSourceErrorStatusShown = new s.WatchedValue(!1), this.dataUpdatedModeShown = new s.WatchedValue(!1), this.isSymbolInvalidStatusShown = new s.WatchedValue(!1), this.isSymbolRestrictedStatusShown = new s.WatchedValue(!1), this._marketStatusCanBeShown = new s.WatchedValue(!1), this._dataUpdatedModeCanBeShown = new s.WatchedValue(!1), this._symbolInvalidViewModel = null, this._dataSourceErrorStatusViewModel = null, this._marketStatusViewModel = null, this._dataUpdatedModeViewModel = null, this._dataProblemViewModel = null, this._updateAvailableViewModel = null, this._alertStatusViewModel = null, this._pineEditorStateViewModel = null, this._activeStrategySourceViewModel = null,
                        this._externalViewsStatusViewModel = null, this._customStatusViewModel = null, this._session24hPromoViewModel = null, this._sessionWidget = null, this._errorWidget = null, this._updateAvailableWidget = null, this._dataSourceHasErrorVisible = null, this._dataSourceErrorCanBeShown = new s.WatchedValue(!1), this._dataUpdatedAvailableVisible = null, this._dataProblemCanBeShown = new s.WatchedValue(!1), this._updateAvailableCanBeShown = new s.WatchedValue(!1), this._studyStatusesCanBeShown = new s.WatchedValue(!1), this._isDataProblemCritical = null, this._pillStatusRoles = new Map, this._dataProblemStatus = null, this._noCriticalDataProblem = new s.WatchedValue(!1), this._pillLayout = null, this._menuStatuses = null, this._collapseNonSellingStatusesToggle = null, this._updateVisibility = () => {
                            const e = this.visibleModels().value().length > 0;
                            this._visibility.setValue(e)
                        }, this._hasLabelledPill = !0 === a.hasLabelledPill, this._source = e, this._options = a, this._undoModel = t, this._statusProviderHidden = (0, i.combine)(e => (this._forceHideVisibilityModels.setValue(e), e), e.hidden().weakReference()), this._createStatusesWidgetStates(), this._addSubscriptionForSymbolInvalid(), null !== this._dataSourceHasErrorVisible && (this._dataSourceHasErrorVisible.subscribe(this._updateStatusWidgetsVisibilities.bind(this)), this._dataSourceHasErrorVisible.subscribe(this._updateErrorWidgetIsShown.bind(this))), null !== this._dataUpdatedAvailableVisible && this._dataUpdatedAvailableVisible.subscribe(this._updateDataUpdatedWidgetIsShown.bind(this)), this._options.dataProblemEnabled && null !== this._isDataProblemCritical && this._isDataProblemCritical.subscribe(this._updateStatusWidgetsVisibilities.bind(this)), this._updateErrorWidgetIsShown(), this._updateIsSymbolInvalidStatusShown(), this._updateStatusWidgetsVisibilities()
                }
            }
        },
        12650(e, t, a) {
            "use strict";
            a.d(t, {
                LegendPillStatusRole: () => s
            });
            var s = function(e) {
                return e[e.Critical = 0] = "Critical", e[e.Selling = 1] = "Selling", e[e.Market = 2] = "Market", e[e.Warning = 3] = "Warning", e[e.Other = 4] = "Other", e
            }({})
        },
        450578(e, t, a) {
            "use strict";
            a.d(t, {
                MainDataSourceStatusesWidgetState: () => Je
            });
            var s = a(826408),
                i = a(122626),
                o = a(461165),
                n = a(608996),
                l = a(93738),
                r = a(628803),
                u = a(602992),
                d = a(514087),
                c = a(893862),
                h = a.n(c),
                p = a(268971);
            const S = l.t(null, void 0, a(4350)),
                m = l.t(null, void 0, a(281453)),
                _ = l.t(null, void 0, a(882839)),
                g = l.t(null, void 0, a(763451)),
                w = new Map([
                    [d.ReplayStatus.Pause, new Map([
                        [u.StatusIconSize.Small, h()],
                        [u.StatusIconSize.Medium, h()],
                        [u.StatusIconSize.Large, h()]
                    ])],
                    [d.ReplayStatus.PointSelect, new Map([
                        [u.StatusIconSize.Small, h()],
                        [u.StatusIconSize.Medium, h()],
                        [u.StatusIconSize.Large, h()]
                    ])],
                    [d.ReplayStatus.AutoPlay, new Map([
                        [u.StatusIconSize.Small, h()],
                        [u.StatusIconSize.Medium, h()],
                        [u.StatusIconSize.Large, h()]
                    ])]
                ]),
                f = new Map([
                    [d.ReplayStatus.AutoPlay, p.default.replayModeAutoPlay],
                    [d.ReplayStatus.Pause, p.default.replayModePause],
                    [d.ReplayStatus.PointSelect, p.default.replayModePointSelect]
                ]),
                y = new Map([
                    [d.ReplayStatus.AutoPlay, m],
                    [d.ReplayStatus.Pause, m],
                    [d.ReplayStatus.PointSelect, m]
                ]),
                b = new Map([
                    [d.ReplayStatus.AutoPlay, m],
                    [d.ReplayStatus.Pause, m],
                    [d.ReplayStatus.PointSelect, S]
                ]),
                v = new Map([
                    [d.ReplayStatus.AutoPlay, "var(--color-content-secondary-accent)"],
                    [d.ReplayStatus.Pause, "var(--color-content-secondary-accent)"],
                    [d.ReplayStatus.PointSelect, "var(--color-content-primary-neutral-normal)"]
                ]),
                M = new Map([
                    [d.ReplayStatus.AutoPlay, [g]],
                    [d.ReplayStatus.Pause, [g]],
                    [d.ReplayStatus.PointSelect, [_]]
                ]);
            class I extends r.StatusViewModel {
                destroy() {
                    this._replayStatus.release(), super.destroy()
                }
                _updateStatus(e) {
                    this._status.setValue(e !== d.ReplayStatus.Undefined ? e : null), this.isBlinkingMode.setValue(e === d.ReplayStatus.AutoPlay)
                }
                constructor(e, t) {
                    super({
                        iconMap: w,
                        classNameMap: f,
                        tooltipMap: b,
                        titleMap: y,
                        titleColorMap: v,
                        htmlMap: M,
                        size: t
                    }), this._replayStatus = e, this._replayStatus.subscribe(this._updateStatus.bind(this), {
                        callWithLast: !0
                    })
                }
            }
            var T = function(e) {
                    return e.Stock = "HalalStock", e.Bond = "HalalBond", e
                }({}),
                D = a(498112),
                x = a(260272),
                C = a(272678),
                E = a(333631),
                P = a.n(E),
                k = a(812128);
            const V = "halalStatus-Gk5X9mhR",
                L = new Map([
                    [T.Bond, x.halalTitle],
                    [T.Stock, x.halalTitle]
                ]),
                A = new Map([
                    [T.Bond, C.colorHalalMode],
                    [T.Stock, C.colorHalalMode]
                ]),
                R = new Map([
                    [T.Bond, new Map([
                        [u.StatusIconSize.Small, P()],
                        [u.StatusIconSize.Medium, P()]
                    ])],
                    [T.Stock, new Map([
                        [u.StatusIconSize.Small, P()],
                        [u.StatusIconSize.Medium, P()]
                    ])]
                ]),
                N = new Map([
                    [T.Bond, V],
                    [T.Stock, V]
                ]),
                B = new Map([
                    [T.Bond, [x.halalBondHtml]],
                    [T.Stock, [x.halalHtml]]
                ]),
                U = {
                    text: l.t(null, {
                        context: "Symbol status"
                    }, a(584500)),
                    hasIcon: !0
                },
                O = new Map([
                    [T.Bond, U],
                    [T.Stock, U]
                ]);

            function W(e) {
                const t = () => e ? .({
                    kind: "solution",
                    solution: D.HALAL_SOLUTION_ID
                });
                return new Map([
                    [T.Bond, {
                        text: l.t(null, void 0, a(325155)),
                        onClick: t
                    }],
                    [T.Stock, {
                        text: l.t(null, void 0, a(325155)),
                        onClick: t
                    }]
                ])
            }
            class F extends k.SimpleStatusViewModel {
                constructor(e, t, a) {
                    super(e, {
                        iconMap: R,
                        tooltipMap: L,
                        titleMap: L,
                        titleColorMap: A,
                        size: t,
                        classNameMap: N,
                        htmlMap: B,
                        labelMap: O,
                        actionMap: W(a)
                    })
                }
            }
            var z = a(483444),
                H = a.n(z),
                G = a(858599),
                j = a.n(G);
            const q = new Map([
                    [!0, x.tvCalculatedPairTooltip]
                ]),
                Q = new Map([
                    [!0, C.colorTVCalculatedPairMode]
                ]),
                X = new Map([
                    [u.StatusIconSize.Small, H()],
                    [u.StatusIconSize.Medium, j()],
                    [u.StatusIconSize.Large, j()]
                ]),
                K = new Map([
                    [!0, X]
                ]),
                $ = new Map([
                    [!0, "tvCalculatedPair-tGGlMSH1"]
                ]),
                Y = new Map([
                    [!0, [x.tvCalculatedPairHtml]]
                ]);

            function Z(e) {
                return new Map([
                    [!0, {
                        text: l.t(null, void 0, a(325155)),
                        onClick: () => e ? .({
                            kind: "solution",
                            solution: D.TV_CALCULATED_PAIR_SOLUTION_ID
                        })
                    }]
                ])
            }
            class J extends k.SimpleStatusViewModel {
                _dataQaId() {
                    return "chart-statuses-tv-calculated-pair"
                }
                constructor(e, t, a) {
                    super(e, {
                        iconMap: K,
                        tooltipMap: q,
                        titleMap: q,
                        titleColorMap: Q,
                        size: t,
                        classNameMap: $,
                        htmlMap: Y,
                        actionMap: Z(a)
                    })
                }
            }
            var ee = a(30604),
                te = a.n(ee),
                ae = a(616319),
                se = a.n(ae);
            const ie = new Map([
                    [!0, x.hkexDataTitle]
                ]),
                oe = new Map([
                    [!0, "var(--color-content-primary-danger-extra-bold)"]
                ]),
                ne = new Map([
                    [u.StatusIconSize.Small, te()],
                    [u.StatusIconSize.Medium, se()],
                    [u.StatusIconSize.Large, se()]
                ]),
                le = new Map([
                    [!0, ne]
                ]),
                re = new Map([
                    [!0, "hkexComment-bzyanb0o"]
                ]),
                ue = new Map([
                    [!0, [x.hkexDataComment]]
                ]);
            class de extends k.SimpleStatusViewModel {
                constructor(e, t) {
                    super(e, {
                        iconMap: le,
                        tooltipMap: ie,
                        titleMap: ie,
                        titleColorMap: oe,
                        size: t,
                        classNameMap: re,
                        htmlMap: ue
                    })
                }
            }
            var ce = a(278316),
                he = a.n(ce),
                pe = a(390623),
                Se = a.n(pe);
            const me = new Map([
                    [!0, x.defaultedTitle]
                ]),
                _e = new Map([
                    [!0, C.colorDefaulted]
                ]),
                ge = new Map([
                    [u.StatusIconSize.Small, he()],
                    [u.StatusIconSize.Medium, Se()],
                    [u.StatusIconSize.Large, Se()]
                ]),
                we = new Map([
                    [!0, ge]
                ]),
                fe = new Map([
                    [!0, "defaultedStatus-g2wSscxI"]
                ]),
                ye = new Map([
                    [!0, [x.defaultedHtml]]
                ]);
            class be extends k.SimpleStatusViewModel {
                constructor(e, t) {
                    super(e, {
                        iconMap: we,
                        tooltipMap: me,
                        titleMap: me,
                        titleColorMap: _e,
                        size: t,
                        classNameMap: fe,
                        htmlMap: ye
                    })
                }
            }
            var ve = a(953716),
                Me = a(345228),
                Ie = a(913610),
                Te = a.n(Ie);
            const De = "letItSnowStatus-VJ67Gluh",
                xe = (0, ve.getHexColorByName)("color-sky-blue-a700"),
                Ce = new Map([
                    [!1, x.letItSnowTitle],
                    [!0, x.letItSnowTitle]
                ]),
                Ee = new Map([
                    [!1, xe],
                    [!0, xe]
                ]),
                Pe = new Map([
                    [!0, new Map([
                        [u.StatusIconSize.Small, Te()],
                        [u.StatusIconSize.Medium, Te()]
                    ])]
                ]),
                ke = new Map([
                    [!1, De],
                    [!0, De]
                ]),
                Ve = new Map([
                    [!1, [x.letItSnowHtml]],
                    [!0, [x.letItSnowHtml]]
                ]),
                Le = new o.WatchedValue(!1);
            let Ae = null;
            Le.subscribe(e => {
                null === Ae && (Ae = new Me.AsyncResourceWrapper(a.e(33410).then(a.bind(a, 832228)))), Ae.callFunction(t => {
                    t.snow(e)
                })
            });
            const Re = new Set(["en", "uk", "de_DE", "fr", "es", "it", "pl", "ja", "ca", "ru"]);
            class Ne extends k.SimpleStatusViewModel {
                async _updateFullTooltip() {
                    await super._updateFullTooltip();
                    const e = this._fullTooltip.value();
                    null !== e && this._fullTooltip.setValue([{ ...e[0],
                        icon: Te()
                    }])
                }
                constructor(e) {
                    super(Le.spawn().ownership(), {
                        iconMap: Pe,
                        tooltipMap: Ce,
                        titleMap: Ce,
                        titleColorMap: Ee,
                        size: e,
                        classNameMap: ke,
                        htmlMap: Ve,
                        actionMap: new Map([
                            [!1, {
                                text: x.letItSnowStart,
                                onClick: () => Le.setValue(!0)
                            }],
                            [!0, {
                                text: x.letItSnowStop,
                                onClick: () => Le.setValue(!1)
                            }]
                        ])
                    })
                }
            }
            var Be = a(617931),
                Ue = a.n(Be),
                Oe = a(822250),
                We = a.n(Oe);
            const Fe = new Map([
                    [!0, x.upcomingIpoTitle]
                ]),
                ze = new Map([
                    [!0, C.colorUpcomingIpo]
                ]),
                He = new Map([
                    [u.StatusIconSize.Small, Ue()],
                    [u.StatusIconSize.Medium, We()],
                    [u.StatusIconSize.Large, We()]
                ]),
                Ge = new Map([
                    [!0, He]
                ]),
                je = new Map([
                    [!0, "upcomingIpoStatus-KTx8QyTk"]
                ]),
                qe = new Map([
                    [!0, [x.upcomingIpoHtml]]
                ]),
                Qe = new Map([
                    [!0, {
                        text: x.upcomingIpoTitle,
                        hasIcon: !0
                    }]
                ]);
            class Xe extends k.SimpleStatusViewModel {
                constructor(e, t) {
                    super(e, {
                        iconMap: Ge,
                        tooltipMap: Fe,
                        titleMap: Fe,
                        titleColorMap: ze,
                        size: t,
                        classNameMap: je,
                        htmlMap: qe,
                        labelMap: Qe
                    })
                }
            }
            var Ke = a(12650),
                $e = a(153855),
                Ye = a(997914),
                Ze = a(705658);
            class Je extends Ze.DataSourceStatusesWidgetState {
                destroy() {
                    this._options.sourceStatusesEnabled && (this._isInReplay.destroy(), this._isUpcomingIpoActive.destroy()), super.destroy()
                }
                _updateStatusWidgetsVisibilities() {
                    if (super._updateStatusWidgetsVisibilities(), this._inited && this._options.sourceStatusesEnabled) {
                        const e = this._isForceStatusActive(),
                            t = this._isUpcomingIpoActive.value();
                        this._halalCanBeShown.setValue(!e), this._tvCalculatedPairCanBeShown.setValue(!e), this._hkexCommentCanBeShown.setValue(!e), this._defaultedBondCanBeShown.setValue(!e), this._upcomingIpoCanBeShown.setValue(!e), this._studyBindingsStatusesCanBeShown.setValue(!e), this._marketStatusCanBeShown.setValue(!e && !t), this._dataUpdatedModeCanBeShown.setValue(!e && !t), (0, s.ensureNotNull)(this._isInReplayCanBeShown).setValue(!super._isPrimaryWidgetShown() && this._isInReplay.value())
                    }
                }
                _isPrimaryWidgetShown() {
                    return super._isPrimaryWidgetShown() || this._inited && this._isInReplay.value()
                }
                _createHalalStatus() {
                    const e = new F(this._createHalalTypeReleasable(), this._size, this._options.solutionOpener),
                        t = {
                            visible: e.visible().spawn(),
                            model: e
                        };
                    this._addStatusViewModelsInfos(t)
                }
                _createDefaultedBondStatus() {
                    const e = new be(this._createDefaultedBondReleasable(), this._size),
                        t = {
                            visible: e.visible().spawn(),
                            model: e
                        };
                    this._addStatusViewModelsInfos(t)
                }
                _createTVCalculatedPairStatus() {
                    const e = new J(this._createTvCalculatedPairReleasable(), this._size, this._options.solutionOpener),
                        t = {
                            visible: e.visible().spawn(),
                            model: e
                        };
                    this._addStatusViewModelsInfos(t)
                }
                _createHKEXCommentStatus() {
                    const e = new de(this._createHkexCommentReleasable(), this._size),
                        t = {
                            visible: e.visible().spawn(),
                            model: e
                        };
                    this._addStatusViewModelsInfos(t)
                }
                _createUpcomingIpoStatus() {
                    const e = new Xe(this._createUpcomingIpoReleasable(), this._size),
                        t = {
                            visible: e.visible().spawn(),
                            model: e
                        };
                    this._addPillStatus(t, Ke.LegendPillStatusRole.Market)
                }
                _createLetItSnowStatus() {
                    if (!Re.has(window.locale) || !(0, $e.isFeatureEnabled)("special_chart_series_status")) return;
                    const e = new Ne(this._size),
                        t = {
                            visible: e.visible().spawn(),
                            model: e
                        };
                    this._addStatusViewModelsInfos(t)
                }
                _createStudyBindingsStatuses(e) {
                    const t = e.mainSeries();
                    if ("function" != typeof t.createStudyBindingsStatusWidgets) return;
                    t.createStudyBindingsStatusWidgets((0, Ye.seriesStudyStatusWidgetsContext)({
                        undoModel: e,
                        size: this._size,
                        canBeShown: this._studyBindingsStatusesCanBeShown.readonly()
                    })).forEach(e => this._addStatusViewModelsInfos(e))
                }
                _createIsUpcomingIpoActive() {
                    return (0, i.combine)((e, t, a) => {
                        const s = a ? .typespecs ? .includes("pre-ipo"),
                            i = !e ? .last_price;
                        return null !== a && !t && Boolean(s) && i
                    }, (this._source.quotesData ? .() || new o.WatchedValue(null).readonly()).weakReference(), (this._source.isSymbolInvalid() || new o.WatchedValue(!1).readonly()).weakReference(), this._source.symbolInfo().weakReference())
                }
                _createHalalTypeReleasable() {
                    return (0, i.combine)((e, t, a, s) => null !== s && t && !a && e ? .["is-shariah-compliant"] ? (0,
                        n.isBond)(s.type) ? T.Bond : T.Stock : null, (this._source.quotesData ? .() || new o.WatchedValue(null).readonly()).weakReference(), this._halalCanBeShown.weakReference(), (this._source.isSymbolInvalid() || new o.WatchedValue(!1).readonly()).weakReference(), this._source.symbolInfo().weakReference()).ownership()
                }
                _createDefaultedBondReleasable() {
                    return (0, i.combine)((e, t, a, s) => !(null === s || !t || a || "defaulted" !== e ? .issue_status) || null, (this._source.quotesData ? .() || new o.WatchedValue(null).readonly()).weakReference(), this._defaultedBondCanBeShown.weakReference(), (this._source.isSymbolInvalid() || new o.WatchedValue(!1).readonly()).weakReference(), this._source.symbolInfo().weakReference()).ownership()
                }
                _createTvCalculatedPairReleasable() {
                    return (0, i.combine)((e, t, a) => !(null === a || !e || t || !a.typespecs ? .includes("tv-calculated-pair")) || null, this._tvCalculatedPairCanBeShown.weakReference(), (this._source.isSymbolInvalid() || new o.WatchedValue(!1).readonly()).weakReference(), this._source.symbolInfo().weakReference()).ownership()
                }
                _createHkexCommentReleasable() {
                    return (0, i.combine)((e, t, a) => !(null === a || !e || t || "HKEX" !== a.listed_exchange) || null, this._tvCalculatedPairCanBeShown.weakReference(), (this._source.isSymbolInvalid() || new o.WatchedValue(!1).readonly()).weakReference(), this._source.symbolInfo().weakReference()).ownership()
                }
                _createUpcomingIpoReleasable() {
                    return (0, i.combine)((e, t, a, s) => {
                        const i = s ? .typespecs ? .includes("pre-ipo");
                        return !(null === s || !t || a || !i || e ? .last_price) || null
                    }, (this._source.quotesData ? .() || new o.WatchedValue(null).readonly()).weakReference(), this._upcomingIpoCanBeShown.weakReference(), (this._source.isSymbolInvalid() || new o.WatchedValue(!1).readonly()).weakReference(), this._source.symbolInfo().weakReference()).ownership()
                }
                constructor(e, t, a) {
                    super(e, t, a), this._isInReplay = new o.WatchedValue(!1).readonly().spawn(), this._isUpcomingIpoActive = new o.WatchedValue(!1).readonly().spawn(), this._isInReplayCanBeShown = null, this._inited = !1, this._halalCanBeShown = new o.WatchedValue(!1), this._tvCalculatedPairCanBeShown = new o.WatchedValue(!1), this._hkexCommentCanBeShown = new o.WatchedValue(!1), this._defaultedBondCanBeShown = new o.WatchedValue(!1), this._upcomingIpoCanBeShown = new o.WatchedValue(!1), this._studyBindingsStatusesCanBeShown = new o.WatchedValue(!1), this._updateStatusWidgetsVisibilitiesBound = this._updateStatusWidgetsVisibilities.bind(this);
                    const s = t.model();
                    if (this._options.sourceStatusesEnabled) {
                        this._createHalalStatus(), this._createTVCalculatedPairStatus(), this._createHKEXCommentStatus(), this._createDefaultedBondStatus(), this._createUpcomingIpoStatus(), this._createLetItSnowStatus(), this._createStudyBindingsStatuses(t), this._isUpcomingIpoActive = this._createIsUpcomingIpoActive(); {
                            this._isInReplayCanBeShown = new o.WatchedValue(!1);
                            const e = (0, i.combine)((e, t) => t || e === d.ReplayStatus.PointSelect || e === d.ReplayStatus.Finish ? e : d.ReplayStatus.Undefined, s.replayStatus().weakReference(), s.mainSeries().isInReplay().weakReference());
                            this._isInReplay = (0, i.combine)(e => e !== d.ReplayStatus.Undefined && e !== d.ReplayStatus.Finish, e.weakReference());
                            const t = new I(e.ownership(), this._size),
                                a = (0, i.combine)((e, t) => e && t, this._isInReplayCanBeShown.weakReference(), t.visible().weakReference());
                            this._addStatusViewModelsInfos({
                                visible: a,
                                model: t
                            }), a.subscribe(this._updateStatusWidgetsVisibilitiesBound), this._isInReplay.subscribe(this._updateStatusWidgetsVisibilitiesBound, {
                                callWithLast: !0
                            })
                        }
                        this._isUpcomingIpoActive.subscribe(this._updateStatusWidgetsVisibilitiesBound, {
                            callWithLast: !0
                        }), this._inited = !0, this._updateStatusWidgetsVisibilities()
                    }
                }
            }
        },
        889935(e, t, a) {
            "use strict";
            a.d(t, {
                PineSourceEditorStatus: () => s
            });
            var s = function(e) {
                return e[e.None = 0] = "None", e[e.OpenedInEditor = 1] = "OpenedInEditor", e[e.OpenedInDetachedEditor = 2] = "OpenedInDetachedEditor", e[e.OpenedInBottomPanel = 3] = "OpenedInBottomPanel", e
            }({})
        },
        379549(e, t, a) {
            "use strict";
            a.d(t, {
                PineSourceCodeModelBase: () => pe,
                bottomWidgetBar: () => ce,
                updatesInfoSupported: () => he
            });
            var s = a(826408),
                i = a(93738),
                o = a(117746),
                n = a(48580),
                l = a(508956),
                r = a(670801),
                u = a(873732),
                d = a(461165),
                c = a(421977),
                h = a(889935),
                p = a(904187),
                S = a(862249),
                m = a(920475),
                _ = a(167502),
                g = a(227406),
                w = a(238182),
                f = a(36781),
                y = a(147199),
                b = a(211521),
                v = a(717030),
                M = a(110464),
                I = a(654399),
                T = a(933129),
                D = a(592670),
                x = a(141096),
                C = a(32023),
                E = a(272881),
                P = a(50398),
                k = a(123426),
                V = a(722938),
                L = a(913990);
            class A extends f.StudyStub {
                destroy() {
                    this.model().removeStrategySource(this, L.StudySourceStartStopReason.UserAction), super.destroy()
                }
                metaInfo() {
                    return (0, s.ensureNotNull)(super.metaInfo())
                }
                reportData() {
                    return this._reportData
                }
                ordersData() {
                    return this._reportData ? .filledOrders ? ? null
                }
                barsIndexes() {
                    return this._barsIndexes
                }
                activeState() {
                    return this.model().activeStrategySource().value() === this
                }
                strategyOrdersPaneView() {
                    return null
                }
                reportChanged() {
                    return new V.Delegate
                }
                studyName() {
                    return new d.WatchedValue("").readonly()
                }
                constructor(e, t, a, s) {
                    super(e, t, a, !1, s), this.isStrategyStub = !0, this.watchedData = new d.WatchedValue({
                        method: "Test"
                    }), this._reportData = null, this._barsIndexes = [], this._barsIndexes = t.data.barsIndexes || [], this._reportData = t.data.reportData ? ? null, this.model().addStrategySource(this, L.StudySourceStartStopReason.UserAction)
                }
            }
            var R = a(393614);
            const N = {
                    asObject: !0,
                    onlyAtomValues: !0,
                    valuesAsIsFromProperties: !0,
                    skipHiddenInputs: !0,
                    doNotSkipHiddenWithMigrate: !0,
                    skipBooleanInputs: !1,
                    skipTextareaInputs: !1,
                    useNameAndGroupAsKey: !0
                },
                B = new Map,
                U = new Set;

            function O(e, t, a, i, o) {
                const n = e.id(),
                    l = U.has(n);
                let r = l ? (0, s.ensureDefined)(B.get(n)) : function(e) {
                    const t = e.metaInfo();
                    return {
                        inputsInfoList: t.inputs,
                        inputDefaults: t.defaults.inputs,
                        inputValues: e.inputs(N)
                    }
                }(e);
                0 === Object.keys(r.inputValues).length && (r = B.get(n) ? ? r), l || B.set(n, r), o ? .length ? U.add(n) : U.delete(n);
                const u = {
                    zorder: e.zorder(),
                    paneId: a.pane.id()
                };
                let d;
                if (a.priceScale && a.priceScale === e.priceScale()) {
                    d = (0, I.isStudyStrategy)(e) ? function(e) {
                        const t = e.model(),
                            a = e.state(!0),
                            s = new A(t, a, "", e.metaInfo()),
                            i = t.createPane();
                        return i.addDataSource(s, null, !1), s.setZorder(i.newStudyZOrder()), t.recalculatePane(i, (0, R.sourceChangeEvent)(s.id())), t.fullUpdate(), s
                    }(e) : i.model().insertStudyStub("");
                    const t = (0,
                            s.ensureNotNull)(i.paneForSource(e)),
                        a = i.model().panes().indexOf(t);
                    new C.MergeToTargetPane(i.model(), d, a, null, !0).redo();
                    new E.MoveToExistingPriceScaleUndoCommand(i.model(), d, t, (0, s.ensureNotNull)(e.priceScale()), null).redo()
                }
                const c = e.hasExternalViews().value();
                (0, v.removeAllSourcesWithDependencies)(i.model(), [e]);
                const h = function(e, t, a, s, i) {
                    const o = (0, x.remapStudyInputsByName)(t.inputs, t.defaults.inputs, {
                            inputsInfoList: a.inputsInfoList,
                            inputDefaults: a.inputDefaults,
                            valuesByName: a.inputValues
                        }),
                        n = new P.InsertStudyCommand({
                            chartModel: e.model(),
                            studyMetaInfo: t,
                            inputs: o,
                            props: {},
                            addAsOverlay: !1,
                            parentSources: [],
                            targetZOrder: s,
                            studyId: i
                        });
                    n.redo();
                    const l = n.insertedStudy();
                    return l.study.then(t => {
                        k.DeferredStudies.instance(e.model()).add(i, t)
                    }), l
                }(i, t, r, u, e.id());
                return h.study.then(e => {
                    e.setZorder(u.zorder);
                    const s = Boolean(o ? .length);
                    if (c && ((0, D.hasTablesGraphics)(t.graphics) || s) && e.setHasExternalViews(!0), !t.linkedToSeries) {
                        const t = i.model().panes().indexOf(a.pane);
                        if (new C.MergeToTargetPane(i.model(), e, t, null, !0).redo(), null !== a.priceScale) {
                            new E.MoveToExistingPriceScaleUndoCommand(i.model(), e, a.pane, a.priceScale, null).redo()
                        } else {
                            new E.MoveToNewPriceScaleUndoCommand(i.model(), e, a.pane, "overlay", null).redo()
                        }
                    }
                    e.setErrorCompilation(o ? .length ? o : null), d && i.model().removeSource(d)
                }), h
            }
            var W = a(533430),
                F = a(903919);
            const z = new S.TranslatedString("update {title} script", i.t(null, void 0, a(410148)));

            function H(e, t) {
                if (null === e) return null;
                const a = t.priceScalePosition(e);
                return {
                    id: e.id(),
                    position: a,
                    priceScaleIndex: t.priceScaleIndex(e, a)
                }
            }
            const G = new Map,
                j = /^description$/,
                q = /^shortDescription$/,
                Q = /^bands\.\d+\.name$/,
                X = /^filledAreas\.\d+\.title$/,
                K = /^styles\.plot_\d+\.title$/,
                $ = /^ohlcPlots\.plotbar_\d+\.title$/,
                Y = /^ohlcPlots\.plotcandle_\d+\.title$/;

            function Z(e) {
                return [j, q, Q, X, K, $, Y].some(t => t.test(e))
            }

            function J(e, t) {
                const a = (0, m.default)(t, e);
                delete a.pine, delete a.defaults ? .inputs, delete a.inputs, (0, F.removeEmptyObjectsFromRecordInplace)(a);
                return (0, F.collectAllPaths)(a).every(Z)
            }

            function ee(e, t, a) {
                a.forEach((a, s) => {
                    const i = parseInt(a.split("$")[1] ? ? "-1");
                    i >= 0 && i < e.plots.length && t.properties().childs().inputs.child(s) ? .setValue(a)
                })
            }

            function te(e) {
                const t = e.inputs({
                        asObject: !0
                    }),
                    a = Object.keys(t).filter(e => (0, M.isExtendedInputSource)(t[e])).map(e => [e, (0, M.getInputValue)(t[e])]);
                return new Map(a)
            }

            function ae(e) {
                return e.children().map(e => ({
                    entityId: e.id(),
                    inputs: te(e)
                }))
            }

            function se(e, t) {
                const a = {},
                    s = e.studiesWV().spawn(),
                    i = () => {
                        e.onDestroyed().unsubscribeAll(a), s.destroy()
                    };
                return new Promise((o, n) => {
                    e.onDestroyed().subscribe(a, () => {
                        i(), n()
                    }), s.subscribe(e => {
                        const a = e.find(e => e.id() === t);
                        a && (i(), o(a))
                    })
                })
            }
            class ie extends y.UndoCommand {
                updateScriptsIds() {
                    return this._updatedStudiesIds
                }
                async redo() {
                    this._startRedoPromise.resolve(), this._startUndoPromise = (0, g.createDeferredPromise)();
                    const e = this._detachLineTools();
                    try {
                        if (0 === this._newScriptsStates.length) {
                            if (!await this._replaceSourcesAndSaveStates()) return
                        } else {
                            for (const [, e] of this._childStudesSourcesInputs) this._resetChildInputsSourceToDefault(e);
                            if (!await Promise.race([this._restoreStates(this._newScriptsStates), this._startUndoPromise.promise])) return
                        }
                        for (const [e, t] of this._childStudesSourcesInputs) {
                            const a = (0, s.ensureNotNull)(this._chartModel.dataSourceForId(e)),
                                i = e => {
                                    const a = e.metaInfo();
                                    for (const {
                                            entityId: e,
                                            inputs: s
                                        } of t) {
                                        const t = this._chartModel.dataSourceForId(e);
                                        t && (a && ee(a, t, s), t.start(!0, !1, T.StudySourceStartStopReason.Restoring))
                                    }
                                };
                            if ((0, I.isStudy)(a)) i(a);
                            else {
                                se(this._chartModel, e).then(i)
                            }
                        }
                    } finally {
                        this._attachLineTools(e)
                    }
                }
                async undo() {
                    this._startUndoPromise.resolve(), this._startRedoPromise = (0, g.createDeferredPromise)();
                    const e = this._detachLineTools();
                    try {
                        for (const [, e] of this._childStudesSourcesInputs) this._resetChildInputsSourceToDefault(e);
                        if (!await Promise.race([Promise.all(this._restoreStates(this._prevScriptsStates)), this._startRedoPromise.promise])) return;
                        for (const [, e] of this._childStudesSourcesInputs)
                            for (const t of e) {
                                const e = this._chartModel.dataSourceForId(t.entityId);
                                if (null !== e)
                                    for (const [a, s] of t.inputs) e.properties().childs().inputs.childs()[a].setValue(s)
                            }
                    } finally {
                        this._attachLineTools(e)
                    }
                }
                async _replaceSourcesAndSaveStates() {
                    const e = this._updatedStudiesIds.map(e => this._chartModel.dataSourceForId(e));
                    this._prevScriptsStates = this._getScriptsStates(e);
                    const t = [];
                    for (let a = e.length - 1; a >= 0; a--) {
                        const i = e[a],
                            o = i.id(),
                            n = (0, s.ensureNotNull)(this._chartModel.paneForSource(i)),
                            l = n.isOverlay(i) ? null : i.priceScale(),
                            r = i.originalMetaInfo().state(),
                            u = this._newMetaInfo.state();
                        this._saveChildSourceInputsBeforeRecompilate(o, r, u);
                        const d = this._childStudesSourcesInputs.get(o);
                        d && this._resetChildInputsSourceToDefault(d);
                        const c = O(i, this._newMetaInfo, {
                            pane: n,
                            priceScale: l
                        }, this._chartModel.undoModel(), this._compileErrors);
                        if (t.push(c.study), J(r, u)) {
                            const e = i.properties().state();
                            delete e.inputs, c.study.then(t => {
                                t.properties().mergeAndFire(e)
                            })
                        }
                    }
                    Promise.all(t).then(e => {
                        this._newScriptsStates = this._getScriptsStates(e)
                    });
                    const a = await Promise.race([Promise.all(t), this._startUndoPromise.promise]);
                    return a || null
                }
                _restoreStates(e) {
                    const t = [];
                    for (const a of e) this._restoreScriptAfterRecompilation(a), t.push(this._chartModel.waitForStudy(a.entityId));
                    return t
                }
                _getScriptsStates(e) {
                    const t = [],
                        a = this._chartModel.panes().map((e, t) => ({
                            state: e.state({
                                includeSources: !1
                            }),
                            index: t,
                            id: e.id()
                        }));
                    for (let i = e.length - 1; i >= 0; i--) {
                        const o = e[i],
                            n = (0, s.ensureNotNull)(this._chartModel.paneForSource(o)),
                            l = this._chartModel.panes().indexOf(n),
                            r = H(o.priceScale(), n),
                            u = o.state(!1);
                        t.push({
                            entityId: o.id(),
                            state: u,
                            paneState: a[l],
                            priceScalePositionIds: r
                        })
                    }
                    return t.sort((e, t) => e.paneState.index - t.paneState.index), t
                }
                _restoreScriptAfterRecompilation(e) {
                    const {
                        entityId: t,
                        paneState: a,
                        state: i,
                        priceScalePositionIds: o
                    } = e;
                    if (null === i || (0, f.isStudyStubDescriptor)(i)) return;
                    const n = (0, s.ensureNotNull)(this._chartModel.dataSourceForId(t)),
                        l = (0, s.ensureNotNull)(this._chartModel.paneForSource(n)),
                        r = new b.RemoveSourcesUndoCommand(this._chartModel, [n], new S.TranslatedString("", ""));
                    r.redo(), r.removedIds().forEach(e => this._chartModel.resetWaitForStudy(e));
                    const u = {
                        zorder: n.zorder(),
                        paneId: l.id()
                    };
                    let d;
                    if (null === this._chartModel.paneForId(a.id)) this._chartModel.createPane(a.index, void 0, a.id), this._chartModel.paneForId(a.id) ? .restoreState({
                        state: { ...a.state,
                            sources: [i]
                        },
                        withData: !1,
                        version: this._chartModel.version()
                    }), d = (0, s.ensureNotNull)(this._chartModel.dataSourceForId(t));
                    else {
                        const e = this._chartModel.panes().indexOf((0, s.ensureNotNull)(this._chartModel.paneForId(a.id)));
                        d = (0, s.ensureNotNull)(this._chartModel.restoreSource(!1, e, null, i, o)), d.setZorder(u.zorder)
                    }
                    G.has(t) && G.set(d.id(), (0, s.ensureDefined)(G.get(t)))
                }
                _saveChildSourceInputsBeforeRecompilate(e, t, a) {
                    const i = t.plots.filter(e => w.StudyMetaInfo.canPlotBeSourceOfChildStudy(e.type)),
                        o = a.plots.filter(e => w.StudyMetaInfo.canPlotBeSourceOfChildStudy(e.type));
                    if (!(0, _.default)(i, o)) {
                        const t = (0, s.ensureNotNull)(this._chartModel.dataSourceForId(e)),
                            a = (0, v.closeSourcesSet)(this._chartModel, [t], !0);
                        for (const e of i) o.find(t => t === e) || a.filter(I.isStudy).forEach(e => {
                            const a = e.inputs(),
                                s = w.StudyMetaInfo.getSourceInputIds(e.metaInfo()),
                                i = {
                                    entityId: e.id(),
                                    inputs: new Map
                                };
                            for (const e of s) {
                                const s = a[e];
                                if ((0, M.isExtendedInput)(s) && (0, M.isExtendedInputSource)(s)) {
                                    const a = (0, M.getInputValue)(s); - 1 !== a.indexOf(t.id()) && i.inputs.set(e, a)
                                }
                            }
                            if (i.inputs.size) {
                                let e = this._childStudesSourcesInputs.get(t.id());
                                e || (e = [], this._childStudesSourcesInputs.set(t.id(), e)), e.push(i)
                            }
                        })
                    }
                }
                _resetChildInputsSourceToDefault(e) {
                    for (const t of e) {
                        const e = (0, s.ensureNotNull)(this._chartModel.dataSourceForId(t.entityId));
                        e.stop(!1, T.StudySourceStartStopReason.Restoring);
                        for (const [a] of t.inputs) {
                            const t = (0, s.ensureDefined)(e.metaInfo().defaults.inputs ? .[a]);
                            e.properties().childs().inputs.childs()[a].setValue(t)
                        }
                    }
                }
                _detachLineTools() {
                    return this._updatedStudiesIds.reduce((e, t) => {
                        const a = (0, s.ensureNotNull)(this._chartModel.dataSourceForId(t)),
                            i = (0, s.ensureNotNull)(this._chartModel.paneForSource(a)),
                            o = i.dataSources().filter(W.isLineTool).filter(e => e.ownerSource() ? .id() === a.id());
                        return e.set(a.id(), o), o.forEach(e => i.removeDataSource(e)), e
                    }, new Map)
                }
                _attachLineTools(e) {
                    const t = new Set;
                    e.forEach((e, a) => {
                        const i = this._chartModel.dataSourceForId(a);
                        if (null === i) return void t.add(a);
                        const o = (0, s.ensureNotNull)(this._chartModel.paneForSource(i));
                        e.forEach(e => {
                            e.setOwnerSource(i), o.addDataSource(e, i.priceScale(), !0)
                        })
                    }), t.forEach(t => {
                        const a = e.get(t);
                        a && a.forEach(e => {
                            e.destroy ? .()
                        })
                    })
                }
                _saveChildStudiesInputs(e) {
                    this._childStudesSourcesInputs = new Map(e.map(e => [e.id(), ae(e)]))
                }
                constructor(e, t, a, s) {
                    const i = a.state();
                    if (super(z.format({
                            title: i.shortDescription || i.description || ""
                        })), this._startUndoPromise = (0, g.createDeferredPromise)(), this._startRedoPromise = (0, g.createDeferredPromise)(), this._updatedStudiesIds = [], this._prevScriptsStates = [], this._newScriptsStates = [], this._childStudesSourcesInputs = new Map, this._chartModel = e, this._compileErrors = s, this._newMetaInfo = a, "scriptIdPart" in t) {
                        const e = function(e, t, a, s) {
                            const i = [],
                                o = t.dataSources();
                            for (let t = o.length - 1; t >= 0; t--) {
                                const n = o[t];
                                if (s && n.id() !== s) continue;
                                if (!(0, I.isStudy)(n)) continue;
                                const l = n.metaInfo();
                                l.pine && l.scriptIdPart === e && ("all" === a || a && l.pine.version === a.toString()) && i.push(n)
                            }
                            return i
                        }(t.scriptIdPart, this._chartModel, t.scriptVersionToUpdate);
                        this._updatedStudiesIds = e.map(e => e.id()), this._saveChildStudiesInputs(e)
                    } else this._updatedStudiesIds = [t.study.id()]
                }
            }
            var oe = a(284421),
                ne = a(546798),
                le = a(494411),
                re = a(178674);
            const ue = new S.TranslatedString("update indicator to latest version", i.t(null, void 0, a(718757))),
                de = (0, n.getLogger)("Chart.PineSourceCode");

            function ce() {
                return window.TradingView.bottomWidgetBar
            }

            function he(e) {
                return w.StudyMetaInfo.hasPubSuffix(e) || w.StudyMetaInfo.hasStdSuffix(e)
            }
            class pe {
                destroy() {
                    window.widgetbar ? .visible().unsubscribe(this._updateAbilityShowSourceCode), l.unsubscribe(u.TV_SCRIPT_DELETED, this._onTVScriptDeleted, this), this._pineSourceEditorStatus.destroy(), this._openedScripts ? .destroy(), this._destroyed = !0
                }
                isAbleShowSourceCode() {
                    return this._isAbleShowSourceCode.readonly()
                }
                script() {
                    return this._pineScript
                }
                title() {
                    return this._pineScript.title(ne.TitleDisplayTarget.StatusLine)
                }
                metaInfo() {
                    return this._pineScript.metaInfo()
                }
                scriptIdPart() {
                    const e = this._getSourceCodeData("");
                    return e ? .scriptIdPart ? ? null
                }
                async showPineSourceCode(e) {
                    if ((0, s.assert)(this._isAbleShowSourceCode.value(), "Source code not available! (Check ability show source code before - call canShowSourceCode())"), !window.widgetbar) return;
                    const t = this._getSourceCodeData("");
                    null !== t && await (0, re.service)(le.PINE_EDITOR_API_SERVICE).open({
                        scriptInfo: {
                            script: {
                                scriptIdPart: t.scriptIdPart,
                                version: t.pineVersion
                            },
                            params: e
                        },
                        openSourceId: "chart_legend"
                    })
                }
                async requestUpdateInformation() {
                    if (!window.is_authenticated) return null;
                    const e = this._getSourceCodeData("");
                    if (!e) return null;
                    try {
                        const {
                            scriptIdPart: t,
                            pineVersion: a
                        } = e;
                        if (!he(t)) return null;
                        const s = await (0, r.getLastVersion)(t);
                        return s ? {
                            currentVersion: c.Version.parse(a),
                            lastVersion: c.Version.parse(s.version)
                        } : null
                    } catch {
                        return null
                    }
                }
                async requestScriptInfo() {
                    if (!window.is_authenticated) return null;
                    const e = this.scriptIdPart();
                    if (!e) return null;
                    if (!w.StudyMetaInfo.hasPubSuffix(e)) return null;
                    if (pe._pinePubScriptInfoCache.has(e)) return pe._pinePubScriptInfoCache.get(e) ? ? null;
                    const t = await (0, oe.requestScriptInfo)(e);
                    return pe._pinePubScriptInfoCache.set(e, t), t
                }
                async updateToVersion(e, t, a) {
                    const s = this._getSourceCodeData("");
                    if (!s) return;
                    (0, o.trackEvent)("GUI", "Update study version");
                    const i = await (0, p.studyMetaInfoRepository)().findById({
                        type: "pine",
                        pineId: s.scriptIdPart,
                        pineVersion: t.toString()
                    });
                    if (!this._destroyed) {
                        const t = a ? e.allUndoModels() : [e],
                            s = a ? {
                                scriptIdPart: i.scriptIdPart,
                                scriptVersionToUpdate: "all"
                            } : {
                                study: this._pineScript
                            },
                            o = t.map(e => new ie(e.model(), s, i)).filter(e => e.updateScriptsIds().length > 0),
                            n = t[0].undoHistory();
                        if (o.length) {
                            n.beginUndoMacro(ue);
                            for (const e of o) n.pushUndoCommand(e);
                            n.endUndoMacro()
                        }
                    }
                }
                pineSourceEditorStatus() {
                    return this._pineSourceEditorStatus
                }
                _initOpenedScripts() {
                    const e = (0, re.serviceOrNull)(le.PINE_EDITOR_API_SERVICE);
                    if (null === e || this._destroyed) return;
                    const t = e.openedScripts();
                    this._getScriptInfo = t.getScriptInfo.bind(t),
                        this._openedScripts = t.scripts().spawn(), this._openedScripts ? .subscribe(this._updatePineSourceEditorStatus.bind(this), {
                            callWithLast: !0
                        })
                }
                _updatePineSourceEditorStatus() {
                    const e = this._pineScript.metaInfo();
                    if (!this._isAbleShowSourceCode.value() || null === e || null === this._getScriptInfo) return void this._pineSourceEditorStatus.setValue(h.PineSourceEditorStatus.None);
                    const t = this._getScriptInfo({
                        scriptIdPart: e.scriptIdPart,
                        scriptVersion: e.pine ? .version
                    });
                    let a = h.PineSourceEditorStatus.None;
                    null !== t && (t.dialogCount > 0 ? a = h.PineSourceEditorStatus.OpenedInEditor : t.detachCount > 0 ? a = h.PineSourceEditorStatus.OpenedInDetachedEditor : t.bottomCount > 0 && (a = h.PineSourceEditorStatus.OpenedInBottomPanel)), this._pineSourceEditorStatus.setValue(a)
                }
                constructor(e) {
                    this._isAbleShowSourceCode = new d.WatchedValue(!1), this._pineSourceEditorStatus = new d.WatchedValue(h.PineSourceEditorStatus.None), this._getScriptInfo = null, this._destroyed = !1, this._updateAbilityShowSourceCode = async () => {
                        if (!window.widgetbar) return;
                        const e = this._getSourceCodeData("last");
                        if (null === e) return;
                        const {
                            scriptIdPart: t,
                            pineVersion: a
                        } = e;
                        try {
                            const e = await (0, r.isAuthToGetPineSourceCode)(t, a);
                            if (this._destroyed) return;
                            this._isAbleShowSourceCode.setValue(e && window.widgetbar.isVisible())
                        } catch (e) {
                            de.logError("Failed isAuthToGetPineSourceCode, reason: " + e)
                        }
                    }, this._onTVScriptDeleted = e => {
                        e.scriptIdPart === this.scriptIdPart() && this._isAbleShowSourceCode.setValue(!1)
                    }, this._pineScript = e, window.widgetbar ? .visible().subscribe(this._updateAbilityShowSourceCode, {
                        callWithLast: !0
                    }), l.subscribe(u.TV_SCRIPT_DELETED, this._onTVScriptDeleted, this), this._isAbleShowSourceCode.subscribe(this._updatePineSourceEditorStatus.bind(this)), this._initOpenedScripts()
                }
            }
            pe._pinePubScriptInfoCache = new Map
        },
        141096(e, t, a) {
            "use strict";
            a.d(t, {
                remapStudyInputsByName: () => o
            });
            var s = a(654272),
                i = a(110464);

            function o(e, t, a) {
                const o = {};
                for (const n of e) {
                    if (n.isHidden && !n.migrate) continue;
                    const e = (0, s.getStudyInputName)(n) || n.id,
                        l = a.inputsInfoList.find(t => ((0, s.getStudyInputName)(t) || t.id) === e);
                    if (void 0 === l || l.isHidden && !l.migrate) continue;
                    const r = a.valuesByName[e];
                    if (void 0 === r) continue;
                    if (l.type !== n.type) continue;
                    if ((a.inputDefaults && a.inputDefaults[l.id]) === (t && t[n.id])) {
                        if ((0, i.isStudyInputOptionsInfo)(n)) {
                            if (!(0, i.isStudyInputOptionsInfo)(l)) continue;
                            if (-1 === n.options.indexOf(r)) continue
                        }
                        if (n.type === i.StudyInputType.Integer || n.type === i.StudyInputType.Float || n.type === i.StudyInputType.Price || n.type === i.StudyInputType.Time) {
                            if (void 0 !== n.max && r > n.max) continue;
                            if (void 0 !== n.min && r < n.min) continue
                        }
                        o[n.id] = r
                    }
                }
                return o
            }
        },
        997914(e, t, a) {
            "use strict";
            a.d(t, {
                seriesStudyStatusWidgetsContext: () => H
            });
            var s = a(699158),
                i = a(488690),
                o = a(642032),
                n = a(122626),
                l = a(93738),
                r = a(602992),
                u = a(812128),
                d = a(461165),
                c = a(999053);
            class h {
                destroy() {
                    this._studyProvider.onStatusChanged().unsubscribeAll(this), this._setStudy(null)
                }
                value() {
                    return this._value.readonly()
                }
                _updateStudy() {
                    this._isStudyFailed = this._studyProvider.status() ? .type === c.StudyStatusType.Error, this._setStudy(this._studyProvider.study()), this._updateValue()
                }
                _setStudy(e) {
                    e !== this._study && (null !== this._study && this._valueOf(this._study).unsubscribe(this._onStudyValueChangedBound), this._study = e, null === e ? (this._studyValue = null, this._updateValue()) : this._valueOf(e).subscribe(this._onStudyValueChangedBound, {
                        callWithLast: !0
                    }))
                }
                _onStudyValueChanged(e) {
                    this._studyValue = e, this._updateValue()
                }
                _updateValue() {
                    this._value.setValue(this._isStudyFailed ? null : this._studyValue)
                }
                constructor(e, t) {
                    this._value = new d.WatchedValue(null), this._study = null, this._studyValue = null, this._isStudyFailed = !1, this._onStudyValueChangedBound = this._onStudyValueChanged.bind(this), this._studyProvider = e, this._valueOf = t, e.onStatusChanged().subscribe(this, this._updateStudy), this._updateStudy()
                }
            }
            var p = a(491982),
                S = a.n(p);
            const m = "calculationMethodBars-VcZgrdgv",
                _ = {
                    className: "calculationMethod-VcZgrdgv",
                    titleColor: "var(--color-content-primary-accent-other-normal)"
                },
                g = l.t(null, {
                    context: "Volume footprint calculation method"
                }, a(843955)),
                w = new Map([
                    ["aggressor_side", { ..._,
                        title: l.t(null, {
                            context: "Volume footprint calculation method"
                        }, a(395883)),
                        description: l.t(null, void 0, a(290997))
                    }],
                    ["bid_ask", { ..._,
                        title: l.t(null, {
                            context: "Volume footprint calculation method"
                        }, a(511142)),
                        description: l.t(null, void 0, a(168867))
                    }],
                    ["tick_price_change", { ..._,
                        title: g,
                        description: l.t(null, void 0, a(476572))
                    }],
                    ["bars", {
                        title: g,
                        description: l.t(null, void 0, a(791764)),
                        className: m,
                        titleColor: "var(--color-content-primary-neutral-semi-bold)"
                    }]
                ]),
                f = new Map([
                    [r.StatusIconSize.Small, S()],
                    [r.StatusIconSize.Medium, S()],
                    [r.StatusIconSize.Large, S()]
                ]);

            function y(e) {
                return new Map(Array.from(w, ([t, a]) => [t, e(a)]))
            }
            const b = y(e => e.title),
                v = {
                    text: l.t(null, {
                        context: "Volume footprint calculation method"
                    }, a(115469)),
                    hasIcon: !0
                };
            class M extends u.SimpleStatusViewModel {
                destroy() {
                    this._studyMethod.destroy(), super.destroy()
                }
                constructor(e, t, a, s) {
                    const i = new h(t, e => e.volumeSideMethod());
                    super((0, n.combine)((e, t, a) => a && e ? t : null, e, i.value().weakReference(), a.weakReference()).ownership(), {
                        iconMap: y(() => f),
                        classNameMap: y(e => e.className),
                        tooltipMap: b,
                        titleMap: b,
                        titleColorMap: y(e => e.titleColor),
                        htmlMap: y(e => [e.description]),
                        labelMap: y(() => v),
                        size: s
                    }), this._studyMethod = i
                }
            }
            var I = a(452938),
                T = a(983934),
                D = a.n(T);
            const x = "incompleteData-rRosu7M8",
                C = l.t(null, {
                    context: "Volume footprint incomplete data status"
                }, a(902188)),
                E = new Map([
                    [r.StatusIconSize.Small, D()],
                    [r.StatusIconSize.Medium, D()],
                    [r.StatusIconSize.Large, D()]
                ]);
            class P extends u.SimpleStatusViewModel {
                destroy() {
                    this._incompleteData.destroy(), super.destroy()
                }
                _getTooltip() {
                    return C
                }
                _getTitle() {
                    return C
                }
                _getTitleColor() {
                    return "var(--color-content-primary-warning-bold)"
                }
                _getIcon() {
                    return E.get(this._size) ? ? null
                }
                _getClassName() {
                    return x
                }
                _getHTML(e) {
                    return [(0, I.htmlEscape)(e)]
                }
                constructor(e, t, a, s, i, o) {
                    const l = new h(t, e => e.incompleteData());
                    super((0, n.combine)((e, t, a, i) => i && e && !0 === t && null !== a ? s(a.name) : null, e, l.value().weakReference(), a.weakReference(), i.weakReference()).ownership(), {
                        iconMap: new Map,
                        classNameMap: new Map,
                        size: o
                    }), this._incompleteData = l
                }
            }
            var k = a(779474),
                V = a(413274),
                L = a(215980),
                A = a(74955),
                R = a(136369),
                N = a(482514),
                B = a(465353);
            const U = "row-bNiz5Z5Z",
                O = "label-bNiz5Z5Z";

            function W(e) {
                const {
                    setting: t
                } = e, a = (0, N.useWatchedValueReadonly)({
                    watchedValue: t.isEnabled()
                }), s = (0, N.useWatchedValueReadonly)({
                    watchedValue: t.isSupported()
                }), i = (0, k.useId)(), n = (0, k.useCallback)(e => {
                    e.target.checked ? (0, o.enableTickCalculationOrGoPro)(() => t.setEnabled(!0)) : t.setEnabled(!1)
                }, [t]);
                if (!s) return null;
                const l = t.infoTooltip();
                return (0, V.jsxs)("div", {
                    className: U,
                    children: [(0, V.jsx)(L.Switch, {
                        id: i,
                        checked: a,
                        onChange: n,
                        ariaLabel: B.tickCalculationTitle
                    }), (0, V.jsx)("label", {
                        className: O,
                        htmlFor: i,
                        children: B.tickCalculationTitle
                    }), (0, V.jsx)(A.IconQuestionInformation, {
                        icon: R.IconQuestionInformationIcon.Info,
                        ariaLabel: l,
                        tooltip: l
                    })]
                })
            }
            class F {
                destroy() {
                    this._setting.destroy()
                }
                renderer(e) {
                    return (0, k.createElement)(W, {
                        key: e,
                        setting: this._setting
                    })
                }
                updateSource() {}
                constructor(e) {
                    this._setting = e
                }
            }

            function z(e, t) {
                const a = new M(e.isApplicable(), e.studyProvider, t.canBeShown, t.size),
                    s = new P(e.isApplicable(), e.studyProvider, e.symbolInfo, t => e.describeIncompleteData(t), t.canBeShown, t.size);
                return [{
                    visible: a.visible().spawn(),
                    model: a,
                    additionalWidgets: t.undoModel.model().readOnly() ? [] : [new F(e.createSetting())]
                }, {
                    visible: s.visible().spawn(),
                    model: s
                }]
            }

            function H(e) {
                return { ...e,
                    createTickCalculationStatusWidgets: t => z(t, e),
                    createVolumeFootprintTickCalculationStatusWidgets: t => function(e, t) {
                        return (0, o.isTickCalculationVisible)() ? z({ ...e,
                            describeIncompleteData: i.incompleteTickDataDescription,
                            createSetting: () => new s.VolumeFootprintTickDataSetting(t.undoModel)
                        }, t) : []
                    }(t, e)
                }
            }
        },
        465353(e, t, a) {
            "use strict";
            a.d(t, {
                tickCalculationTitle: () => o,
                tickCalculationUndoText: () => n
            });
            var s = a(93738),
                i = a(862249);
            const o = s.t(null, {
                    context: "Volume footprint input"
                }, a(147180)),
                n = new i.TranslatedString("change tick-based calculation", s.t(null, {
                    context: "undo command text for volume footprint input"
                }, a(995441)))
        },
        642032(e, t, a) {
            "use strict";
            a.d(t, {
                createTickCalculationSupportedWV: () => p,
                enableTickCalculationOrGoPro: () => _,
                isTickCalculationFallbackRequired: () => m,
                isTickCalculationIncludedInPlan: () => S,
                isTickCalculationSupported: () => h,
                isTickCalculationVisible: () => u,
                isTickDataAvailableForResolution: () => c,
                isTickDataAvailableForSymbol: () => d,
                showTickCalculationPaywallIfNotIncluded: () => g
            });
            var s = a(122626),
                i = a(153855),
                o = a(415376),
                n = a(591710),
                l = a(173067),
                r = a(283947);

            function u() {
                return (0, i.isFeatureEnabled)("volume_footprint_tick_data")
            }

            function d(e) {
                return Boolean(e ? .["is-tickbars-available"])
            }

            function c(e) {
                return !e.isDWM() || e.isDays() && 1 === e.multiplier()
            }

            function h(e, t) {
                return d(t) && c(e)
            }

            function p(e) {
                return (0, s.combine)(h, e.intervalObj().weakReference(), e.symbolInfoWV().weakReference())
            }

            function S() {
                return (0, r.enabled)(l.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }

            function m(e) {
                return e.readOnly() && !e.isSnapshot() && u() && !S()
            }

            function _(e) {
                S() ? e() : (0, o.runOrGoPro)(n.PAYWALL_VOLUME_FOOTPRINT_TICK_DATA, e, l.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }

            function g() {
                u() && (0, o.runOrGoProWithoutSync)(n.PAYWALL_VOLUME_FOOTPRINT_TICK_DATA, () => {}, l.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }
        },
        699158(e, t, a) {
            "use strict";
            a.d(t, {
                VolumeFootprintTickDataSetting: () => r,
                volumeFootprintTickData: () => l
            });
            var s = a(550880),
                i = a(642032),
                o = a(488690),
                n = a(465353);

            function l(e) {
                return e.properties().childs().volFootprintStyle.childs().inputs.childs().tickData
            }
            class r {
                destroy() {
                    this._isEnabled.destroy(), this._isSupported.destroy()
                }
                isEnabled() {
                    return this._isEnabled
                }
                setEnabled(e) {
                    this._undoModel.setProperty(this._tickData, e, n.tickCalculationUndoText)
                }
                isSupported() {
                    return this._isSupported
                }
                infoTooltip() {
                    return o.tickDataInfoTooltip
                }
                constructor(e) {
                    const t = e.mainSeries();
                    this._undoModel = e, this._tickData = l(t), this._isEnabled = (0, s.createWVFromProperty)(this._tickData), this._isSupported = (0, i.createTickCalculationSupportedWV)(t)
                }
            }
        },
        488690(e, t, a) {
            "use strict";
            a.d(t, {
                incompleteTickDataDescription: () => o,
                tickDataInfoTooltip: () => i
            });
            var s = a(93738);
            const i = s.t(null, void 0, a(166006));

            function o(e) {
                return s.t(null, {
                    replace: {
                        symbol: e
                    }
                }, a(477866))
            }
        },
        654272(e, t, a) {
            "use strict";
            a.d(t, {
                getStudyInputName: () => o,
                isScriptlibRejectReason: () => n
            });
            var s = a(880115),
                i = a(304221);

            function o(e) {
                const {
                    name: t,
                    group: a
                } = e;
                return t.length > 0 ? `${a?`${a}.`:""}${t}` : void 0
            }

            function n(e) {
                return !(e instanceof Error) && (0, s.default)(e) && "errors" in e && Array.isArray(e.errors) && e.errors.length > 0 && (0, s.default)(e.errors[0]) && "message" in e.errors[0] && (0, i.default)(e.errors[0].message)
            }
        },
        883091(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_BATS_TO_REALTIME: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("BATSToRealtime")
        },
        566232(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_CHECKING_NSE: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("checkingNSE")
        },
        950708(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_DELAY_TO_REALTIME: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("DelayToRealtime")
        },
        76959(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_EOD_TO_REALTIME: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("EODToRealtime")
        },
        888285(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_OVERNIGHT_QUOTES: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("OvernightQuotes")
        },
        654062(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_TICK_BY_TICK: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("TickByTick")
        },
        591710(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_VOLUME_FOOTPRINT_TICK_DATA: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("volumeFootprintTickData")
        },
        397888(e, t, a) {
            "use strict";
            a.d(t, {
                PAYWALL_SHOW_BONDS_RESTRICTED_DATA: () => s
            });
            const s = (0, a(39883).createPaywallDescriptor)("showBondsRestrictedData")
        },
        48026(e, t, a) {
            "use strict";
            a.d(t, {
                isFeatureAvailableForTrial: () => r,
                resolveOfferKind: () => u
            });
            var s = a(898341),
                i = a(153855),
                o = a(478079),
                n = a(283947),
                l = a(223038);
            const r = (e, t) => {
                const a = Boolean(o.availableOffers.getData()[s.OFFERS.trial] ? .is_available),
                    r = !window.is_authenticated && !(0, i.isFeatureEnabled)("disable_trials_globally_anon") || a;
                return t ? ((e, t) => !Boolean((0, n.getConfig)(t, (0, l.getProductForTrial)(e)) ? .disable_on_trial))(e, t) && r : r
            };

            function u(e) {
                const {
                    recommendedPlan: t,
                    productFeature: a
                } = e;
                return r(t, a) ? "trial" : "upgrade"
            }
        },
        284421(e, t, a) {
            "use strict";
            a.d(t, {
                requestFundamentalScripts: () => c,
                requestScriptInfo: () => d
            });
            var s = a(48580),
                i = (a(103387), a(462204)),
                o = a(117746),
                n = a(324768);
            const l = (0, s.getLogger)("Chart.Study.Versioning"),
                r = (new i.SingleRequestCache, 79795 == a.j ? 6e5 : null);
            let u = null;

            function d(e) {
                return (0, o.trackEvent)("Pine", "ScriptLib.requestScriptInfo"), (0, n.pineFacadeFetch)({
                    urlPath: "get_script_info/",
                    urlParams: {
                        pine_id: e
                    }
                })
            }

            function c() {
                if (null !== u && u.time + r > Date.now()) return l.logNormal("Return fundamentals from cache"), u.request;
                l.logNormal("Request fundamental scripts");
                const e = (0, n.pineFacadeFetch)({
                    urlPath: "list",
                    urlParams: {
                        filter: "fundamental"
                    }
                }).then(e => (l.logNormal("Request fundamental scripts finished"), e)).catch(e => {
                    throw l.logWarn("Request fundamental scripts finished with fail, resetting cache"), u = null, e
                });
                return u = {
                    time: Date.now(),
                    request: e
                }, e
            }
        },
        428658(e, t, a) {
            "use strict";
            a.d(t, {
                REGWALL_INDICATORS: () => s
            });
            const s = (0, a(39883).createRegwallDescriptor)("indicators")
        },
        517936(e, t, a) {
            "use strict";
            a.d(t, {
                MD_GET_REALTIME_CLICK_EVENT: () => s,
                MD_LEARN_MORE_CLICK_EVENT: () => i
            });
            const s = "md_get_realtime_click",
                i = "md_learn_more_click"
        },
        225901(e, t, a) {
            "use strict";
            a.d(t, {
                isInMarketDataPaywallTest: () => o,
                trackMarketDataPaywallExposure: () => n
            });
            var s = a(759387);
            const i = "market_data_paywall_redesign";

            function o() {
                return (0, s.isUserInTreatmentGroup)(i)
            }

            function n(e, t, a) {
                window.is_authenticated && (0, s.runExperiment)({
                    experimentKey: i,
                    userPlan: window.user.is_trial ? "trial" : window.user.is_pro ? "pro" : "free",
                    custom: `${e}:${t}:${a}`,
                    dedup: !1
                })
            }
        },
        607992(e, t, a) {
            "use strict";
            a.d(t, {
                delayForGuestModes: () => i
            });
            var s = a(395231);
            const i = [s.DataUpdatedMode.TFEXDelayForGuest, s.DataUpdatedMode.MILDelayForGuest, s.DataUpdatedMode.DEForGuest, s.DataUpdatedMode.ICESGDelayForGuest, s.DataUpdatedMode.TURQUOISEDelayForGuest, s.DataUpdatedMode.ADXDelayForGuest, s.DataUpdatedMode.TRADEGATEDelayForGuest, s.DataUpdatedMode.LUXSEDelayForGuest, s.DataUpdatedMode.NSENGDelayForGuest, s.DataUpdatedMode.FINRADelayForGuest, s.DataUpdatedMode.EEXDelayForGuest]
        },
        229121(e, t, a) {
            "use strict";
            a.d(t, {
                StatusCompression: () => s,
                getPillWidth: () => n,
                getStatusCompressions: () => i
            });
            var s = function(e) {
                return e[e.None = 0] = "None", e[e.HideSecondaryText = 1] = "HideSecondaryText", e[e.HideAction = 2] = "HideAction", e[e.Icon = 3] = "Icon", e[e.Hidden = 4] = "Hidden", e
            }({});

            function i(e, t, a, s) {
                const i = e.map(() => 0),
                    l = () => n(e, i, a) <= s + .5,
                    r = t.filter(e => e.isPermanent),
                    u = t.filter(e => !e.isPermanent);
                for (const {
                        compression: t,
                        indexes: a
                    } of r) o(e, i, t, a);
                for (const {
                        compression: t,
                        indexes: a
                    } of u)
                    for (const s of a) {
                        if (l()) return i;
                        o(e, i, t, [s])
                    }
                return i
            }

            function o(e, t, a, s) {
                for (const i of s) a > t[i] && l(e[i], a) && (t[i] = a)
            }

            function n(e, t, a) {
                let s = 0,
                    i = 0;
                return e.forEach((e, a) => {
                    const o = t[a];
                    4 !== o && (s += function(e, t) {
                        switch (t) {
                            case 0:
                                return e.full;
                            case 1:
                                return e.withoutSecondaryText;
                            case 2:
                                return e.withoutAction;
                            default:
                                return e.icon ? ? e.withoutAction
                        }
                    }(e, o), i++)
                }), s + a * Math.max(i - 1, 0)
            }

            function l(e, t) {
                return 3 !== t || null !== e.icon
            }
        },
        515305(e, t, a) {
            "use strict";
            a.d(t, {
                DEFAULT_STATUS_RENDERER_THEME: () => _,
                StatusesPill: () => f
            });
            var s = a(413274),
                i = a(779474),
                o = a(914487),
                n = a.n(o),
                l = a(482514),
                r = a(756067),
                u = a(102352),
                d = a(631548),
                c = a(602992),
                h = a(190267),
                p = a(153543),
                S = a(563946),
                m = a(268971);
            const _ = m.default,
                g = new WeakMap,
                w = r.isAnyMobile ? c.StatusIconSize.Medium : c.StatusIconSize.Small;

            function f(e) {
                const {
                    statuses: t,
                    tooltip: a,
                    dataQaId: o,
                    theme: r = m.default,
                    showTooltipOverrideCallback: f
                } = e, y = (0, l.useWatchedValueReadonly)({
                    watchedValue: t
                }), b = (0, l.useWatchedValueReadonly)({
                    watchedValue: a
                }), v = (0, i.useMemo)(() => (0, d.mergeThemes)(_, r), [r]), {
                    containerRef: M,
                    isOpen: I,
                    handleClick: T,
                    handleClose: D
                } = (0, S.useStatusesPillPopup)({
                    statuses: y,
                    tooltip: b,
                    showTooltipOverrideCallback: f
                });
                return 0 === y.length ? null : (0, s.jsxs)("div", {
                    className: v.statusesWrap,
                    ref: M,
                    children: [(0, s.jsx)("button", {
                        "data-role": "statuses-pill",
                        className: n()("apply-common-tooltip", "common-tooltip-wide", v[w]),
                        tabIndex: 0,
                        onClick: T,
                        title: b,
                        "data-qa-id": o,
                        children: y.slice(0, 3).map(e => (g.has(e) || g.set(e, (0, u.randomHash)()), (0, s.jsx)(h.StatusIcon, {
                            visible: e.visible,
                            icon: e.model.icon(),
                            className: e.model.className(),
                            size: e.model.size() ? ? c.StatusIconSize.Small,
                            isBlinking: e.model.isBlinkingMode,
                            turnOffBlinking: e.model.turnOffBlinkingMode,
                            customColor: e.model.customColor(),
                            dataQaId: e.dataQaId,
                            datasetEntityId: e.iconDatasetEntityId
                        }, g.get(e))))
                    }), (0, s.jsx)(p.FullTooltipsPopup, {
                        statuses: t,
                        anchored: {
                            type: "element",
                            at: M
                        },
                        isOpen: I,
                        onClose: D,
                        offsetPosition: S.STATUSES_PILL_POPUP_OFFSET
                    })]
                })
            }
        },
        80917(e, t, a) {
            "use strict";
            a.d(t, {
                StatusesWidgetStateBase: () => d,
                updateWatchedValueDebounced: () => u
            });
            var s = a(547851),
                i = a(478243),
                o = a(461165),
                n = a(122626),
                l = a(756067),
                r = a(602992);

            function u(e, t, a, i) {
                const n = new o.WatchedValue(t),
                    l = (0, s.default)(e => n.setValue(e), a);
                return e.subscribe(e => {
                    l(e), i ? .(e) && l.flush()
                }, {
                    callWithLast: !0
                }), n.readonly().spawn(() => {
                    l.cancel(), e.release()
                })
            }
            class d {
                destroy() {
                    this._visibility.unsubscribe(), this._clearStatusViewModels(), this._visibleModels.destroy(), this._tooltip.destroy()
                }
                visibility() {
                    return this._visibility.readonly()
                }
                visibleModels() {
                    return this._visibleModels
                }
                tooltip() {
                    return this._tooltip
                }
                _addStatusViewModelsInfos(e) {
                    this._statusViewModelsInfosWV.setValue([...this._statusViewModelsInfosWV.value(), e])
                }
                _clearStatusViewModels() {
                    for (const e of this._statusViewModelsInfosWV.value()) {
                        if (e.additionalWidgets)
                            for (const t of e.additionalWidgets) t.destroy();
                        e.model.destroy(), e.visible.destroy()
                    }
                }
                constructor(e) {
                    this._size = l.isAnyMobile ? r.StatusIconSize.Medium : r.StatusIconSize.Small, this._statusViewModelsInfosWV = new o.WatchedValue([]), this._visibility = new o.WatchedValue(!1), this._forceHideVisibilityModels = new o.WatchedValue(!1), this._options = e;
                    const t = e.visibleStatusesDelayMs ? ? 250,
                        a = (0, n.combine)(e => e.map(e => (0, n.combine)((e, t) => e && t, e.visible.weakReference(), e.model.visible().weakReference()).ownership()), this._statusViewModelsInfosWV.weakReference());
                    this._visibleModels = u((0, n.accumulate)((e, t, a) => t ? [] : a.filter((t, a) => e[a] && t || null).filter(i.notNull), a.ownership(), this._forceHideVisibilityModels.weakReference(), this._statusViewModelsInfosWV.weakReference()).ownership(), [], t, e => 0 === t || 0 === e.length), this._visibleModels.subscribe(() => this._updateVisibility()), this._tooltip = (0, n.accumulate)(e => e.filter(i.notNull).join(" · "), (0,
                        n.combine)(e => e.map(e => e.model.tooltip().weakReference()), this._visibleModels.weakReference()).ownership())
                }
            }
        },
        955782(e, t, a) {
            "use strict";
            a.d(t, {
                BooleanStatusViewModel: () => o
            });
            var s = a(461165),
                i = a(628803);
            class o extends i.StatusViewModel {
                destroy() {
                    this._booleanStatus.destroy(), super.destroy()
                }
                updateStatus(e) {
                    this._booleanStatus.destroy(), this._booleanStatus = e.spawn(), this._booleanStatus.subscribe(this._updateStatus.bind(this), {
                        callWithLast: !0
                    })
                }
                _updateStatus(e) {
                    e ? this._status.setValue(!0) : this._status.setValue(null)
                }
                constructor(e, t) {
                    super(t), this._booleanStatus = new s.WatchedValue(!1).spawn(), this.updateStatus(e)
                }
            }
        },
        812128(e, t, a) {
            "use strict";
            a.d(t, {
                SimpleStatusViewModel: () => i
            });
            var s = a(628803);
            class i extends s.StatusViewModel {
                destroy() {
                    this._simpleStatus.release(), super.destroy()
                }
                _updateStatus(e) {
                    this._status.setValue(e)
                }
                constructor(e, t) {
                    super(t), this._simpleStatus = e, this._simpleStatus.subscribe(this._updateStatus.bind(this), {
                        callWithLast: !0
                    })
                }
            }
        },
        21161(e, t, a) {
            "use strict";
            a.d(t, {
                createWVFromGetterAndSubscriptions: () => i
            });
            var s = a(461165);

            function i(e, t) {
                const a = new s.WatchedValue(e()),
                    i = {};
                t.forEach(t => t.subscribe(i, () => {
                    a.setValue(e())
                }));
                return a.readonly().spawn(() => t.forEach(e => e.unsubscribeAll(i)))
            }
        },
        272678(e, t, a) {
            "use strict";
            a.d(t, {
                colorDefaulted: () => r,
                colorDelayMode: () => s,
                colorEodMode: () => i,
                colorHalalMode: () => n,
                colorNotAccurateMode: () => o,
                colorTVCalculatedPairMode: () => l,
                colorUpcomingIpo: () => u
            });
            const s = "var(--color-content-primary-warning-bold)",
                i = "var(--color-content-secondary-accent-other-semi-bold)",
                o = "var(--color-content-secondary-danger-extra-bold)",
                n = "var(--color-content-tertiary-success-extra-bold)",
                l = "var(--color-content-secondary-accent-other-semi-bold)",
                r = "var(--color-content-primary-danger-semi-bold)",
                u = "var(--color-content-primary-accent-other-extra-bold)"
        },
        260272(e, t, a) {
            "use strict";
            a.d(t, {
                defaultedHtml: () => k,
                defaultedTitle: () => P,
                delayTooltip: () => n,
                eodHtml: () => m,
                eodToRealtimeHtml: () => _,
                eodTooltip: () => l,
                exchangeByOriginalExchangeTooltip: () => d,
                halalBondHtml: () => S,
                halalHtml: () => p,
                halalTitle: () => h,
                hkexDataComment: () => E,
                hkexDataTitle: () => C,
                letItSnowHtml: () => R,
                letItSnowStart: () => N,
                letItSnowStop: () => B,
                letItSnowTitle: () => A,
                notAccurate1PerSecondTooltip: () => r,
                openInEditorActionText: () => D,
                openedInBottomPanelText: () => I,
                openedInBottomPanelTitle: () => b,
                openedInDetachedEditorText: () => T,
                openedInDetachedEditorTitle: () => v,
                openedInEditorText: () => M,
                openedInEditorTitle: () => y,
                overnightQuotesText: () => O,
                overnightQuotesTitle: () => U,
                tickByTickHtml1: () => w,
                tickByTickHtml1FullInfo: () => g,
                tickByTickHtml2: () => f,
                tickByTickOncePerSecondTitle: () => u,
                tvCalculatedPairHtml: () => x,
                tvCalculatedPairTooltip: () => c,
                upcomingIpoHtml: () => L,
                upcomingIpoTitle: () => V
            });
            var s = a(93738),
                i = a(452938),
                o = a(724597);
            const n = (0, o.getDelayTooltip)(),
                l = (0, o.getEodTooltip)(),
                r = s.t(null, void 0, a(330760)),
                u = s.t(null, void 0, a(216145)),
                d = ((0, o.getNotAccurateCboeTooltip)(), (0, o.getExchangeByOriginalExchangeTooltip)()),
                c = (0, o.getTvCalculatedPairTitle)(),
                h = ((0, o.getDerivedTitle)(), (0, o.getDerivedHtml)(), (0, o.getHalalTitle)()),
                p = (0, o.getHalalHtml)(),
                S = (0,
                    o.getHalalBondHtml)(),
                m = (0, i.htmlEscape)((0, o.getEodText)()),
                _ = (0, i.htmlEscape)((0, o.getEodToRealtimeText)()),
                g = (0, i.htmlEscape)(s.t(null, void 0, a(122112))),
                w = (0, i.htmlEscape)(s.t(null, void 0, a(233912))),
                f = (0, i.htmlEscape)(s.t(null, void 0, a(581143))),
                y = (s.t(null, void 0, a(961926)), (0, o.getBatsToRealtimeHtml2WithExchange)(), (0, o.getContinuousTitle)(), (0, o.getContinuousHtml)(), s.t(null, {
                    context: "Pine editor"
                }, a(294618))),
                b = s.t(null, {
                    context: "Pine editor"
                }, a(77428)),
                v = s.t(null, void 0, a(958271)),
                M = s.t(null, void 0, a(54584)),
                I = s.t(null, void 0, a(83725)),
                T = s.t(null, void 0, a(829448)),
                D = s.t(null, {
                    context: "Pine editor"
                }, a(900425)),
                x = (0, o.getTvCalculatedPairHtml)(),
                C = s.t(null, {
                    context: "HKEX disclaimer"
                }, a(167912)),
                E = s.t(null, void 0, a(457750)),
                P = (0, o.getDefaultedTitle)(),
                k = (0, o.getDefaultedHtml)(),
                V = (0, o.getUpcomingIpoTitle)(),
                L = (0, o.getUpcomingIpoHtml)(),
                A = s.t(null, {
                    context: "Holiday banner"
                }, a(24410)),
                R = s.t(null, void 0, a(404544)),
                N = s.t(null, {
                    context: "Holiday banner"
                }, a(981872)),
                B = s.t(null, {
                    context: "Holiday banner"
                }, a(489200)),
                U = s.t(null, void 0, a(59794)),
                O = s.t(null, {
                    replace: {
                        exchange: "Blue Ocean"
                    }
                }, a(147188))
        },
        724597(e, t, a) {
            "use strict";
            a.d(t, {
                getBatsToRealtimeHtml2WithExchange: () => B,
                getBatsToRealtimeText: () => U,
                getContinuousHtml: () => h,
                getContinuousTitle: () => c,
                getCreateFreeAccountTitle: () => I,
                getDefaultedHtml: () => z,
                getDefaultedTitle: () => F,
                getDelayDurationText: () => w,
                getDelayForFreeUserHtml: () => v,
                getDelayHtml: () => g,
                getDelayNoRealtimeHtml: () => y,
                getDelayToRealtimeJsx: () => f,
                getDelayTooltip: () => p,
                getDelayWithoutMarketAgreementHtml: () => b,
                getDerivedHtml: () => l,
                getDerivedTitle: () => n,
                getEodText: () => m,
                getEodToRealtimeText: () => _,
                getEodTooltip: () => S,
                getExchangeByOriginalExchangeTooltip: () => N,
                getFillExchangeAgreementsTitle: () => T,
                getGoRealtimeTitle: () => C,
                getHalalBondHtml: () => d,
                getHalalHtml: () => u,
                getHalalTitle: () => r,
                getJoinForFreeTitle: () => A,
                getLearnMoreTitle: () => x,
                getNotAccurateCboeTooltip: () => R,
                getRtFreeForRegisteredUsersHtml: () => M,
                getTvCalculatedPairHtml: () => W,
                getTvCalculatedPairTitle: () => O,
                getUnlockDataTitle: () => P,
                getUnlockFullDataTitle: () => k,
                getUnlockOvernightQuotesTitle: () => L,
                getUnlockRealTimeDataTitle: () => E,
                getUnlockRealtimeTitle: () => V,
                getUpcomingIpoHtml: () => G,
                getUpcomingIpoTitle: () => H,
                getUpgradeTitle: () => D
            });
            var s = a(413274),
                i = (a(779474), a(93738)),
                o = a(477176);
            const n = () => i.t(null, {
                    context: "Symbol status"
                }, a(163806)),
                l = () => i.t(null, void 0, a(952500)),
                r = () => i.t(null, {
                    context: "Symbol status"
                }, a(41791)),
                u = () => i.t(null, void 0, a(238004)),
                d = () => i.t(null, void 0, a(573682)),
                c = () => i.t(null, {
                    context: "Symbol status"
                }, a(894221)),
                h = () => i.t(null, void 0, a(977776)),
                p = () => i.t(null, {
                    context: "Quote tooltip"
                }, a(473425)),
                S = () => i.t(null, void 0, a(849168)),
                m = () => i.t(null, void 0, a(187272)),
                _ = () => i.t(null, void 0, a(530055)),
                g = (e, t) => {
                    const s = (0, o.getDelayDuration)(t);
                    switch (s.unit) {
                        case "minutes":
                            return i.t(null, {
                                plural: "{symbolName} data is delayed by {time} minutes because of exchange requirements.",
                                count: s.minutes,
                                replace: {
                                    symbolName: e,
                                    time: String(s.minutes)
                                }
                            }, a(857067));
                        case "hours":
                            return i.t(null, {
                                plural: "{symbolName} data is delayed by {time} hours because of exchange requirements.",
                                count: s.hours,
                                replace: {
                                    symbolName: e,
                                    time: String(s.hours)
                                }
                            }, a(625322));
                        case "hoursMinutes":
                            {
                                const t = i.t(null, {
                                        plural: "{number} hours",
                                        count: s.hours,
                                        replace: {
                                            number: String(s.hours)
                                        },
                                        context: "Data is delayed by n hours and n minutes"
                                    }, a(537108)),
                                    o = i.t(null, {
                                        plural: "{number} minutes",
                                        count: s.minutes,
                                        replace: {
                                            number: String(s.minutes)
                                        },
                                        context: "Data is delayed by n hours and n minutes"
                                    }, a(514116));
                                return i.t(null, {
                                    replace: {
                                        symbolName: e,
                                        hours: t,
                                        minutes: o
                                    }
                                }, a(190194))
                            }
                    }
                },
                w = e => {
                    const t = (0, o.getDelayDuration)(e),
                        s = "minutes" === t.unit ? "" : i.t(null, {
                            plural: "{number} hours",
                            count: t.hours,
                            replace: {
                                number: String(t.hours)
                            },
                            context: "Data is delayed by n hours and n minutes"
                        }, a(537108)),
                        n = "hours" === t.unit ? "" : i.t(null, {
                            plural: "{number} minutes",
                            count: t.minutes,
                            replace: {
                                number: String(t.minutes)
                            },
                            context: "Data is delayed by n hours and n minutes"
                        }, a(514116));
                    return "hoursMinutes" === t.unit ? i.t(null, {
                        replace: {
                            hours: s,
                            minutes: n
                        },
                        context: "Data is delayed by n hours and n minutes"
                    }, a(910215)) : s || n
                },
                f = (e, t, o) => {
                    const [n, l] = i.t(null, {
                        replace: {
                            symbolName: e,
                            time: w(t)
                        }
                    }, a(244376)).split("{exchange}");
                    return (0, s.jsxs)(s.Fragment, {
                        children: [n, o, l]
                    })
                },
                y = () => i.t(null, void 0, a(915100)),
                b = e => i.t(null, void 0, a(165052)).replace("{listedExchange}", e),
                v = e => i.t(null, void 0, a(795506)).replace("{exchangeDescription}", e),
                M = e => i.t(null, void 0, a(91455)).replace("{listedExchange}", e),
                I = () => i.t(null, void 0, a(299926)),
                T = () => i.t(null, void 0, a(863877)),
                D = () => i.t(null, {
                    context: "Symbol status action button"
                }, a(951965)),
                x = () => i.t(null, {
                    context: "Symbol page statuses"
                }, a(109601)),
                C = () => i.t(null, {
                    context: "Symbol status action button"
                }, a(331377)),
                E = () => i.t(null, {
                    context: "Symbol status action button"
                }, a(250162)),
                P = () => i.t(null, {
                    context: "Symbol status action button"
                }, a(600778)),
                k = () => i.t(null, {
                    context: "Symbol status action button"
                }, a(267889)),
                V = () => i.t(null, {
                    context: "Symbol status action button"
                }, a(862008)),
                L = () => i.t(null, {
                    context: "Symbol status action button"
                }, a(506533)),
                A = () => i.t(null, {
                    context: "Paid indicator paywall"
                }, a(389195)),
                R = () => i.t(null, {
                    context: "Exchange data tooltip"
                }, a(229025)),
                N = () => i.t(null, {
                    context: "Exchange data tooltip"
                }, a(300271)),
                B = () => i.t(null, void 0, a(282131)),
                U = (e, t) => "" === t ? i.t(null, {
                    replace: {
                        symbolName: e
                    }
                }, a(617706)) : i.t(null, {
                    replace: {
                        symbolName: e,
                        exchange: t
                    }
                }, a(599348)),
                O = () => i.t(null, {
                    context: "Symbol status"
                }, a(836123)),
                W = () => i.t(null, void 0, a(628553)),
                F = () => i.t(null, {
                    context: "Symbol status"
                }, a(333884)),
                z = () => i.t(null, void 0, a(142755)),
                H = () => i.t(null, {
                    context: "Symbol status"
                }, a(1195)),
                G = () => i.t(null, void 0, a(132561))
        },
        498112(e, t, a) {
            "use strict";
            a.d(t, {
                BATS_TO_REALTIME_SOLUTION_ID: () => i,
                HALAL_SOLUTION_ID: () => s,
                TV_CALCULATED_PAIR_SOLUTION_ID: () => o
            });
            const s = 43000700852,
                i = 43000473924,
                o = 43000703173
        },
        74955(e, t, a) {
            "use strict";
            a.d(t, {
                IconQuestionInformation: () => p,
                IconQuestionInformationButton: () => m,
                IconQuestionInformationLink: () => S
            });
            var s = a(413274),
                i = a(779474),
                o = a(914487),
                n = a.n(o),
                l = a(136369),
                r = a(769159),
                u = a(156824),
                d = a(84681);

            function c() {
                document.removeEventListener("scroll", c), document.removeEventListener("touchstart", c), document.removeEventListener("mouseout", c), (0, u.hide)()
            }
            const h = e => {
                    (0, u.showOnElement)(e.currentTarget, {
                        tooltipDelay: 0
                    }), document.addEventListener("scroll", c), document.addEventListener("touchstart", c), document.addEventListener("mouseout", c)
                },
                p = (0, i.forwardRef)((e, t) => {
                    const {
                        className: a,
                        onClick: i = h,
                        doNotShowTooltipOnTouch: o,
                        size: c,
                        ...p
                    } = e, {
                        tooltip: S,
                        className: m,
                        ..._
                    } = (0, r.useTooltip)({
                        tooltip: e.tooltip,
                        doNotShowTooltipOnTouch: !1,
                        showTooltip: u.showOnElement,
                        hideTooltip: u.hide,
                        onClick: i
                    }, t);
                    return (0, s.jsx)(l.IconQuestionInformation, {
                        className: n()(a, d.default["icon-wrapper"], S && d.default["with-tooltip"], m),
                        tooltip: S,
                        size: c,
                        ...p,
                        ..._
                    })
                }),
                S = (0, i.forwardRef)((e, t) => {
                    const {
                        className: a,
                        href: o,
                        rel: l,
                        target: r,
                        ...u
                    } = e, c = (0, i.useMemo)(() => (0, i.forwardRef)((e, t) => (0, s.jsx)("a", {
                        href: o,
                        rel: l,
                        target: r,
                        ref: t,
                        ...e
                    })), [o, l, r]);
                    return (0, s.jsx)(p, { ...u,
                        className: n()(a, d.default["with-link"]),
                        renderComponent: c,
                        ref: t,
                        doNotShowTooltipOnTouch: !0
                    })
                }),
                m = (0, i.forwardRef)((e, t) => {
                    const {
                        className: a,
                        withActiveState: o,
                        ...l
                    } = e, r = (0, i.useMemo)(() => (0, i.forwardRef)((e, t) => (0, s.jsx)("button", { ...e,
                        ref: t,
                        type: "button"
                    })), []);
                    return (0, s.jsx)(p, { ...l,
                        className: n()(a, !o && d.default["no-active-state"]),
                        renderComponent: r,
                        ref: t
                    })
                })
        },
        631548(e, t, a) {
            "use strict";

            function s(e, t, a = {}) {
                return Object.assign({}, e, function(e, t, a = {}) {
                    const s = Object.assign({}, t);
                    for (const i of Object.keys(t)) {
                        const o = a[i] || i;
                        o in e && (s[i] = [e[o], t[i]].join(" "))
                    }
                    return s
                }(e, t, a))
            }
            a.d(t, {
                mergeThemes: () => s
            })
        },
        623253(e, t, a) {
            "use strict";
            a.d(t, {
                CheckboxInput: () => p,
                GroupedCheckboxInput: () => S
            });
            var s = a(413274),
                i = (a(779474), a(914487)),
                o = a.n(i),
                n = a(966823),
                l = a(598230),
                r = a(813588),
                u = a(715639),
                d = a(614840);
            const c = {
                    "checkbox-size": "18px",
                    "checkbox-primary-default-bg": "var(--color-container-fill-primary-neutral-extra-bold)",
                    "checkbox-primary-hover-bg": "var(--color-container-fill-primary-neutral-bold)",
                    "checkbox-primary-active-bg": "var(--color-container-fill-primary-neutral-medium)",
                    "checkbox-primary-fg": "var(--color-container-fill-quinary-inverse)",
                    "checkbox-danger-default-bg": "var(--color-container-fill-primary-danger-bold)",
                    "checkbox-danger-hover-bg": "var(--color-container-fill-primary-danger-semi-bold)",
                    "checkbox-danger-active-bg": "var(--color-container-fill-primary-danger)",
                    "checkbox-danger-fg": "var(--color-container-fill-quaternary-inverse)",
                    wrapper: "wrapper-sW87pQzK",
                    input: "input-sW87pQzK",
                    focusOutline: "focusOutline-sW87pQzK",
                    primary: "primary-sW87pQzK",
                    disabled: "disabled-sW87pQzK",
                    danger: "danger-sW87pQzK",
                    view: "view-sW87pQzK"
                },
                h = `${r.UI_LIB_DATA_QA_ID_PREFIX}checkbox-input`;

            function p(e) {
                const {
                    intent: t,
                    disabled: a,
                    className: i,
                    title: n,
                    style: r,
                    checked: p,
                    id: S,
                    tabIndex: m,
                    name: _,
                    value: g,
                    role: w,
                    onChange: f,
                    reference: y,
                    ariaRequired: b,
                    ariaDescribedby: v,
                    ariaInvalid: M,
                    dataQaId: I
                } = e, T = t ? ? l.ControlIntent.Primary;
                return (0, s.jsxs)("span", {
                    className: o()(c.wrapper, a && c.disabled, i),
                    title: n,
                    style: r,
                    "data-qa-id": I,
                    children: [(0, s.jsx)("span", {
                        className: o()(c.view, c[T]),
                        children: (0, s.jsx)(d.CheckboxViewImpl, {
                            checked: p,
                            disabled: a,
                            dataQaId: `${h}-view`
                        })
                    }), (0, s.jsx)("input", {
                        id: S,
                        tabIndex: m,
                        className: o()(c[T], c.input),
                        type: "checkbox",
                        name: _,
                        checked: !1 !== p,
                        disabled: a,
                        value: g,
                        role: w,
                        onChange: f,
                        ref: y,
                        "aria-checked": (() => {
                            switch (p) {
                                case !0:
                                    return "true";
                                case !1:
                                    return "false";
                                case "mixed":
                                    return "mixed"
                            }
                        })(),
                        "aria-required": b,
                        "aria-describedby": v,
                        "aria-invalid": M,
                        "data-qa-id": `${h}-input`,
                        ...(0, u.filterDataProps)(e)
                    }), (0, s.jsx)("div", {
                        className: c.focusOutline
                    })]
                })
            }
            const S = (0, n.makeSwitchGroupItem)(p)
        },
        614840(e, t, a) {
            "use strict";
            a.d(t, {
                CheckboxViewImpl: () => c
            });
            var s = a(413274),
                i = (a(779474), a(914487)),
                o = a.n(i),
                n = a(983065),
                l = a(813588),
                r = a(125897),
                u = a.n(r),
                d = a(282668);

            function c(e) {
                const {
                    checked: t,
                    disabled: a,
                    dataQaId: i
                } = e;
                return (0, s.jsxs)("div", {
                    className: o()(d.default.box, !0 === t && d.default.checked, !1 === t && d.default.unchecked, "mixed" === t && d.default.mixed, a && d.default.disabled),
                    "data-qa-id": (0, l.concatIfNotNull)(`${l.UI_LIB_DATA_QA_ID_PREFIX}checkbox-view-${t?"checked":"unchecked"}`, i),
                    children: [!0 === t && (0, s.jsx)(n.BlockIcon, {
                        icon: u(),
                        className: d.default.checkedMark
                    }), "mixed" === t && (0, s.jsx)("div", {
                        className: d.default.mixedMark
                    })]
                })
            }
        },
        854892(e, t, a) {
            "use strict";
            a.d(t, {
                Checkbox: () => d,
                GroupedCheckbox: () => c
            });
            var s = a(413274),
                i = (a(779474), a(914487)),
                o = a.n(i),
                n = a(598230),
                l = a(966823),
                r = a(623253);
            const u = {
                checkbox: "checkbox-hUsnn2Z_",
                reverse: "reverse-hUsnn2Z_",
                baseline: "baseline-hUsnn2Z_",
                label: "label-hUsnn2Z_",
                disabled: "disabled-hUsnn2Z_",
                primary: "primary-hUsnn2Z_",
                danger: "danger-hUsnn2Z_"
            };

            function d(e) {
                const {
                    className: t,
                    labelPositionReverse: a,
                    labelAlignBaseline: i,
                    inputClassName: l,
                    labelClassName: d,
                    label: c,
                    title: h,
                    disabled: p,
                    intent: S = n.ControlIntent.Primary,
                    dataQaId: m,
                    value: _,
                    onChange: g,
                    name: w,
                    checked: f,
                    id: y,
                    tabIndex: b,
                    role: v,
                    reference: M,
                    style: I,
                    ariaRequired: T,
                    ariaDescribedby: D,
                    ariaInvalid: x,
                    autoFocus: C,
                    ...E
                } = e, P = Object.fromEntries(Object.entries(E).filter(([e, t]) => e.startsWith("data"))), k = o()(t, u.checkbox, a && u.reverse, i && u.baseline), V = o()(u.label, d, p && u.disabled, u[S]), L = c ? (0, s.jsx)("span", {
                    className: V,
                    title: h,
                    children: c
                }) : null;
                return (0, s.jsxs)("label", {
                    className: k,
                    "data-qa-id": m,
                    children: [(0, s.jsx)(r.CheckboxInput, { ...P,
                        value: _,
                        onChange: g,
                        className: l,
                        intent: S,
                        name: w,
                        checked: f,
                        id: y,
                        tabIndex: b,
                        role: v,
                        reference: M,
                        style: I,
                        ariaRequired: T,
                        ariaDescribedby: D,
                        ariaInvalid: x,
                        disabled: p,
                        autoFocus: C
                    }), L]
                })
            }
            const c = (0, l.makeSwitchGroupItem)(d)
        },
        950505(e, t, a) {
            "use strict";
            a.d(t, {
                CircleLogo: () => r,
                hiddenCircleLogoClass: () => l
            });
            var s = a(413274),
                i = a(779474),
                o = a(691266),
                n = a(743694);
            const l = a(799895).default.hidden;

            function r(e) {
                const t = (0, n.isCircleLogoWithUrlProps)(e),
                    [a, l] = (0, i.useState)(o.CircleLogoLifeCycle.Pre),
                    r = (0, i.useRef)(null),
                    u = (0, n.getStyleClasses)(e.size, a, e.className),
                    d = e.alt ? ? e.title ? ? "",
                    c = t ? d[0] : e.placeholderLetter;
                return (0, i.useEffect)(() => l(r.current ? .complete ? ? !t ? o.CircleLogoLifeCycle.Complete : o.CircleLogoLifeCycle.Loading), [t]), t && a !== o.CircleLogoLifeCycle.Error ? (0, s.jsx)("img", {
                    ref: r,
                    className: u,
                    crossOrigin: "",
                    src: e.logoUrl,
                    alt: d,
                    title: e.title,
                    loading: e.loading,
                    onLoad: () => l(o.CircleLogoLifeCycle.Complete),
                    onError: () => l(o.CircleLogoLifeCycle.Error),
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }) : (0, s.jsx)("span", {
                    className: u,
                    title: e.title,
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"],
                    children: c
                })
            }
        },
        691266(e, t, a) {
            "use strict";
            a.d(t, {
                CircleLogoLifeCycle: () => i,
                CircleLogoSize: () => s
            });
            var s = function(e) {
                    return e.XXCeptionallySmallDoNotUse_BRV1023 = "xxceptionallysmalldonotusebrv1023", e.XXXXSmall = "xxxxsmall", e.XXXSmall = "xxxsmall", e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e.XXXLarge = "xxxlarge", e
                }({}),
                i = function(e) {
                    return e[e.Pre = 0] = "Pre", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e
                }({})
        },
        743694(e, t, a) {
            "use strict";
            a.d(t, {
                getStyleClasses: () => r,
                isCircleLogoWithUrlProps: () => u
            });
            var s = a(914487),
                i = a.n(s),
                o = a(689755),
                n = a(691266),
                l = a(799895);

            function r(e, t = n.CircleLogoLifeCycle.Complete, a) {
                return i()(l.default.logo, l.default[e], a, t === n.CircleLogoLifeCycle.Pre || t === n.CircleLogoLifeCycle.Loading ? i()(o.skeletonTheme.wrapper, l.default.skeleton) : l.default.letter, t === n.CircleLogoLifeCycle.Loading && o.skeletonTheme.animated)
            }

            function u(e) {
                return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
            }
        },
        598230(e, t, a) {
            "use strict";
            a.d(t, {
                ControlBorderStyle: () => i,
                ControlIntent: () => o,
                ControlRemoveRoundBorder: () => n,
                ControlSize: () => s
            });
            var s = function(e) {
                    return e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e
                }({}),
                i = function(e) {
                    return e.None = "none", e.Thick = "thick", e.Thin = "thin", e
                }({}),
                o = function(e) {
                    return e.Default = "default", e.Primary = "primary", e.Success = "success", e.Warning = "warning", e.Danger = "danger", e
                }({}),
                n = function(e) {
                    return e[e.TopLeft = 1] = "TopLeft", e[e.TopRight = 2] = "TopRight", e[e.BottomRight = 4] = "BottomRight", e[e.BottomLeft = 8] = "BottomLeft", e[e.Left = 9] = "Left", e[e.Right = 6] = "Right", e[e.Top = 3] = "Top", e[e.Bottom = 12] = "Bottom", e[e.All = 15] = "All", e
                }({})
        },
        297018(e, t, a) {
            "use strict";
            a.d(t, {
                useIsFirstRender: () => i,
                useIsNonFirstRender: () => o
            });
            var s = a(779474);

            function i() {
                const [e, t] = (0, s.useState)(!0);
                return (0, s.useEffect)(() => {
                    t(!1)
                }, []), e
            }

            function o() {
                return !i()
            }
        },
        983065(e, t, a) {
            "use strict";
            a.d(t, {
                BlockIcon: () => u
            });
            var s = a(413274),
                i = a(914487),
                o = a.n(i),
                n = a(779474),
                l = a(286499),
                r = a(388967);
            const u = n.forwardRef((e, t) => {
                const {
                    className: a,
                    icon: i,
                    ariaLabel: n,
                    ariaLabelledby: u,
                    title: d,
                    ...c
                } = e, h = c;
                return (0, s.jsx)(l.CommonIcon, {
                    className: o()(a, r.default.blockIcon),
                    ref: t,
                    icon: i,
                    ariaLabel: n,
                    ariaLabelledby: u,
                    title: d,
                    ...h
                })
            })
        },
        286499(e, t, a) {
            "use strict";
            a.d(t, {
                CommonIcon: () => i
            });
            var s = a(413274);
            const i = a(779474).forwardRef((e, t) => {
                const {
                    className: a,
                    ariaLabel: i,
                    ariaLabelledby: o,
                    title: n,
                    icon: l = "",
                    ...r
                } = e, u = r, d = !(!i && !o);
                return (0, s.jsx)("span", {
                    "aria-label": i,
                    "aria-labelledby": o,
                    "aria-hidden": !d,
                    ref: t,
                    role: "img",
                    dangerouslySetInnerHTML: {
                        __html: l
                    },
                    className: a,
                    title: n,
                    ...u
                })
            })
        },
        867481(e, t, a) {
            "use strict";
            a.d(t, {
                Icon: () => i
            });
            var s = a(413274);
            const i = a(779474).forwardRef((e, t) => {
                const {
                    icon: a = "",
                    title: i,
                    ariaLabel: o,
                    ariaLabelledby: n,
                    ariaHidden: l,
                    ...r
                } = e, u = !!(i || o || n);
                return (0, s.jsx)("span", {
                    role: "img",
                    ...r,
                    ref: t,
                    "aria-label": o,
                    "aria-labelledby": n,
                    "aria-hidden": l || !u,
                    title: i,
                    dangerouslySetInnerHTML: {
                        __html: a
                    }
                })
            })
        },
        402313(e, t, a) {
            "use strict";
            a.d(t, {
                ALWAYS_DRAWER_POPOVER_BREAKPOINT: () => i,
                ALWAYS_DROPDOWN_POPOVER_BREAKPOINT: () => o,
                DEFAULT_POPOVER_BREAKPOINT: () => n
            });
            var s = a(809436);
            const i = "all",
                o = "not all",
                n = s["media-show-drawer"]
        },
        814624(e, t, a) {
            "use strict";
            a.d(t, {
                PLACEMENT_BOTTOM_ALIGN_CENTER: () => o,
                PLACEMENT_BOTTOM_ALIGN_LEFT: () => s,
                PLACEMENT_BOTTOM_ALIGN_RIGHT: () => i,
                PLACEMENT_LEFT_ALIGN_BOTTOM: () => p,
                PLACEMENT_LEFT_ALIGN_CENTER: () => S,
                PLACEMENT_LEFT_ALIGN_TOP: () => h,
                PLACEMENT_RIGHT_ALIGN_BOTTOM: () => d,
                PLACEMENT_RIGHT_ALIGN_CENTER: () => c,
                PLACEMENT_RIGHT_ALIGN_TOP: () => u,
                PLACEMENT_TOP_ALIGN_CENTER: () => r,
                PLACEMENT_TOP_ALIGN_LEFT: () => n,
                PLACEMENT_TOP_ALIGN_RIGHT: () => l
            });
            const s = {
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
                o = {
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
                n = {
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
                l = {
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
                r = {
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
                u = {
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
                c = {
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
                h = {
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
                p = {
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
                S = {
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
        5151(e, t, a) {
            "use strict";
            a.d(t, {
                Portal: () => d,
                PortalContext: () => c
            });
            var s = a(413274),
                i = a(779474),
                o = a(214041),
                n = a(528761),
                l = a(375605),
                r = a(435920),
                u = a(128163);
            class d extends i.PureComponent {
                componentWillUnmount() {
                    this._manager().removeWindow(this._uuid)
                }
                render() {
                    const e = this._manager().ensureWindow(this._uuid, this.props.layerOptions);
                    e.style.top = this.props.top || "", e.style.bottom = this.props.bottom || "", e.style.left = this.props.left || "", e.style.right = this.props.right || "", e.style.pointerEvents = this.props.pointerEvents || "";
                    const t = this.props.className;
                    return t && ("string" == typeof t ? e.classList.add(t) : e.classList.add(...t)),
                        this.props.shouldTrapFocus && !e.hasAttribute(r.FOCUS_TRAP_DATA_ATTRIBUTE) && e.setAttribute(r.FOCUS_TRAP_DATA_ATTRIBUTE, "true"), this.props["aria-hidden"] && e.setAttribute("aria-hidden", "true"), o.createPortal((0, s.jsx)(c.Provider, {
                            value: this,
                            children: this.props.children
                        }), e)
                }
                moveToTop() {
                    this._manager().moveToTop(this._uuid)
                }
                _manager() {
                    return null === this.context ? (0, l.getRootOverlapManager)() : this.context
                }
                constructor(...e) {
                    super(...e), this._uuid = (0, n.nanoid)()
                }
            }
            d.contextType = u.SlotContext;
            const c = i.createContext(null)
        },
        689755(e, t, a) {
            "use strict";
            a.d(t, {
                skeletonTheme: () => s
            });
            const s = a(187499).default
        },
        375251(e, t, a) {
            "use strict";
            a.d(t, {
                SwitchGroupContext: () => o
            });
            var s = a(779474),
                i = a(862388);
            const o = (0, s.createContext)({
                getName: () => "",
                getValues: () => [],
                getOnChange: () => i.default,
                subscribe: i.default,
                unsubscribe: i.default
            })
        },
        966823(e, t, a) {
            "use strict";
            a.d(t, {
                makeSwitchGroupItem: () => n
            });
            var s = a(413274),
                i = a(779474),
                o = a(375251);

            function n(e) {
                var t;
                return (t = class extends i.PureComponent {
                    componentDidMount() {
                        this.context.subscribe(this._onUpdate)
                    }
                    render() {
                        return (0, s.jsx)(e, { ...this.props,
                            name: this._getName(),
                            onChange: this._onChange,
                            checked: this._isChecked()
                        })
                    }
                    componentWillUnmount() {
                        this.context.unsubscribe(this._onUpdate)
                    }
                    _getName() {
                        return this.context.getName()
                    }
                    _isChecked() {
                        return this.context.getValues().includes(this.props.value)
                    }
                    constructor(...e) {
                        super(...e), this._onChange = e => {
                            this.context.getOnChange()(e.target.value)
                        }, this._onUpdate = e => {
                            e.includes(this.props.value) && this.forceUpdate()
                        }
                    }
                }).contextType = o.SwitchGroupContext, t
            }
        },
        975776(e, t, a) {
            "use strict";
            a.d(t, {
                SwitchView: () => l
            });
            var s = a(413274),
                i = (a(779474), a(914487)),
                o = a.n(i);
            const n = {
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
                    checked: a,
                    disabled: i
                } = e;
                return (0, s.jsxs)("span", {
                    className: o()(n.switchView, n[t], i && n.disabled, a && n.checked),
                    children: [(0, s.jsx)("span", {
                        className: n.track
                    }), (0, s.jsx)("span", {
                        className: n.thumb
                    })]
                })
            }
        },
        215980(e, t, a) {
            "use strict";
            a.d(t, {
                Switch: () => c
            });
            var s = a(413274),
                i = a(779474),
                o = a(914487),
                n = a.n(o),
                l = a(975776),
                r = a(375349),
                u = a(144797);
            const d = {
                switcher: "switcher-l3DtKLsL",
                input: "input-l3DtKLsL",
                thumbWrapper: "thumbWrapper-l3DtKLsL",
                disabled: "disabled-l3DtKLsL",
                checked: "checked-l3DtKLsL"
            };

            function c(e) {
                const t = (0, i.useContext)(u.CustomBehaviourContext),
                    {
                        size: a,
                        intent: o = "default",
                        checked: c,
                        className: h,
                        enableActiveStateStyles: p = t.enableActiveStateStyles,
                        disabled: S,
                        onChange: m,
                        title: _,
                        id: g,
                        name: w,
                        value: f,
                        tabIndex: y,
                        role: b = "switch",
                        ariaDisabled: v,
                        reference: M,
                        ariaLabelledBy: I,
                        ariaLabel: T,
                        ...D
                    } = e;
                return (0, s.jsxs)("span", {
                    className: n()(h, d.switcher),
                    children: [(0, s.jsx)("input", { ...D,
                        type: "checkbox",
                        className: n()(d.input, p && d.activeStylesEnabled, c && d.checked, S && d.disabled),
                        role: b,
                        "aria-checked": c,
                        checked: c,
                        onKeyDown: e => {
                            13 === (0, r.hashFromEvent)(e) && e.currentTarget ? .click()
                        },
                        onChange: m,
                        disabled: S,
                        "aria-disabled": v,
                        tabIndex: y,
                        title: _,
                        id: g,
                        name: w,
                        value: f,
                        ref: M,
                        "aria-label": T,
                        "aria-labelledby": I
                    }), (0, s.jsx)("span", {
                        className: n()(d.thumbWrapper, d[o]),
                        children: (0, s.jsx)(l.SwitchView, {
                            checked: c,
                            size: a,
                            disabled: S
                        })
                    })]
                })
            }
        },
        715639(e, t, a) {
            "use strict";

            function s(e) {
                return o(e, n)
            }

            function i(e) {
                return o(e, l)
            }

            function o(e, t) {
                const a = Object.entries(e).filter(t),
                    s = {};
                for (const [e, t] of a) s[e] = t;
                return s
            }

            function n(e) {
                const [t, a] = e;
                return 0 === t.indexOf("data-") && "string" == typeof a
            }

            function l(e) {
                return 0 === e[0].indexOf("aria-")
            }

            function r(e, t) {
                const a = s(e);
                return t && (a["data-qa-id"] = t), a
            }
            a.d(t, {
                filterAriaProps: () => i,
                filterCheckedDataProps: () => r,
                filterDataProps: () => s,
                filterProps: () => o,
                isAriaAttribute: () => l,
                isDataAttribute: () => n
            })
        },
        592670(e, t, a) {
            "use strict";

            function s(e) {
                return Boolean(e.dwgtables)
            }

            function i(e) {
                return !!e && s(e.metaInfo().graphics)
            }
            a.d(t, {
                hasTablesGraphics: () => s,
                isStudyWithTables: () => i
            })
        },
        593450(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 4.93a5.71 5.71 0 1 1 0 11.43A5.71 5.71 0 0 1 9 4.93M8.43 7.2v2.86H6.14v1.72h4V7.2zM6.7 2.81 2.09 6.66 1 5.33 5.61 1.5zM17 5.34l-1.1 1.32-4.61-3.83 1.09-1.32z"/></svg>'
        },
        51403(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 5a5 5 0 1 1 0 10A5 5 0 0 1 9 5m-.5 2v2.5h-2V11H10V7zM7 3.15 2.96 6.5 2 5.35 6.04 2zm9 2.2-.96 1.15L11 3.15 11.96 2z"/></svg>'
        },
        502066(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M6.5 14.5H3V13h3.5zm8.5 0H8V13h7zm-8.5-3H3V10h3.5zm8.5 0H8V10h7zm0-6.38L12.4 7.43c-.82.73-2.05.77-2.9.08L7.55 5.94a.75.75 0 0 0-.97.03L4 8.27l-1-1.1 2.59-2.32a2.25 2.25 0 0 1 2.9-.08l1.95 1.57c.29.23.7.22.97-.03L14 4z"/></svg>'
        },
        868691(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M6.5 13.5H4V12h2.5zm7.5 0H8V12h6zm-7.5-3H4V9h2.5zm7.5 0H8V9h6zm0-5.38-1.86 1.66c-.87.78-2.18.76-3.03-.03L7.99 5.71a.75.75 0 0 0-1.05.02L5.08 7.66 4 6.6 5.86 4.7A2.25 2.25 0 0 1 9 4.61l1.12 1.04c.28.27.72.27 1.01.01L13 4z"/></svg>'
        },
        603481(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M17 13h-3.5v4h-2v-4H8l4.5-4zM6.5 5H10L5.5 9 1 5h3.5V1h2z"/></svg>'
        },
        109082(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M15 12h-2.76v3h-1.5v-3H8l3.5-3zM7.24 6H10L6.5 9 3 6h2.74V3h1.5z"/></svg>'
        },
        893862(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M8 13 4 9l4-4zm4 0L8 9l4-4z"/></svg>'
        },
        762034(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M8 4.75H6.66c-.37 0-.58.27-.58.5v.96A3.6 3.6 0 0 1 4.53 9a3.6 3.6 0 0 1 1.55 2.8v.95c0 .23.21.5.58.5H8v1.5H6.66c-1.1 0-2.08-.85-2.08-2v-.96c0-.7-.6-1.5-1.5-1.92l-.2-.1a.85.85 0 0 1 0-1.54l.2-.1c.9-.42 1.5-1.21 1.5-1.92v-.96c0-1.15.98-2 2.08-2H8zm3.34-1.5c1.1 0 2.09.85 2.09 2v.96c0 .7.6 1.5 1.49 1.92l.2.1a.85.85 0 0 1 0 1.54l-.2.1c-.9.42-1.5 1.21-1.5 1.92v.96c0 1.15-.98 2-2.08 2H10v-1.5h1.34c.37 0 .59-.27.59-.5v-.96c0-1.15.67-2.14 1.54-2.79a3.6 3.6 0 0 1-1.54-2.8v-.95c0-.23-.22-.5-.6-.5H10v-1.5z"/></svg>'
        },
        92255(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m3.39 8.79 2.58.7-.37 1.35-1.52-.41a5.12 5.12 0 0 0 9.8.1l1.35.4a6.52 6.52 0 0 1-12.4.2l-.77 1.06-1.13-.83 1.71-2.31.28-.39zm11.95.23-.33.43-.5-.21.28-.65zM9 2.5a6.5 6.5 0 0 1 6.17 4.47l.77-.99 1.1.87-1.7 2.17-.55-.43-.27.65-2.59-1.11.56-1.29 1.36.59A5.1 5.1 0 0 0 9 3.9 5.1 5.1 0 0 0 4.1 7.53l-1.34-.41A6.5 6.5 0 0 1 9 2.5"/></svg>'
        },
        984236(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m4.16 8.65-.18.68zl2.24.61-.37 1.35-1.15-.31a4.34 4.34 0 0 0 8.27-.08l1.34.41a5.74 5.74 0 0 1-10.86.34l-.57.77-1.12-.83 1.48-2 .28-.38zM9 3.2a5.75 5.75 0 0 1 5.39 3.77l.56-.72 1.1.87L14.58 9l-.34.42-.5-.21-2.23-.96.55-1.29.99.42A4.35 4.35 0 0 0 9 4.6c-1.94 0-3.6 1.3-4.14 3.08l-1.34-.41A5.75 5.75 0 0 1 9 3.2"/></svg>'
        },
        550418(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M15 11.5V14H3V11.5H15ZM12.75 7.75L15 6V10H3V6L5.25 7.75L9 4L12.75 7.75Z"/></svg>'
        },
        556467(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M14 13H4V11H14V13ZM11.75 7.75L14 6V10H4V6L6.25 7.75L9 4L11.75 7.75Z"/></svg>'
        },
        57008(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m15 4.41-4.59 4.6L15 13.58l-1.41 1.4L9 10.42 4.42 15 3 13.59 7.6 9 3 4.41l1.41-1.4L9 7.58 13.59 3z"/></svg>'
        },
        27669(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="m14 5.07-3.93 3.94 3.91 3.9L12.91 14l-3.9-3.9L5.07 14 4 12.93l3.92-3.92L4 5.08 5.08 4 9 7.93 12.92 4z"/></svg>'
        },
        491982(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M7.20117 5H9V13H7.20117V15H5.80078V13H4V5H5.80078V3H7.20117V5ZM14.9961 13H10.5V11.5996H14.9961V13ZM14.9961 9.7002H10.5V8.2998H14.9961V9.7002ZM14.9961 6.40039H10.5V5H14.9961V6.40039Z"/></svg>'
        },
        983934(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M8.99805 12C9.55011 12.0003 9.99805 12.4479 9.99805 13C9.99805 13.5521 9.55011 13.9997 8.99805 14C8.44576 14 7.99805 13.5523 7.99805 13C7.99805 12.4477 8.44576 12 8.99805 12ZM8.99805 4C9.78299 4.00029 10.38 4.70516 10.251 5.47949L9.58008 9.50684C9.53267 9.79128 9.28637 9.99977 8.99805 10C8.70952 10 8.46247 9.79144 8.41504 9.50684L7.74414 5.47949C7.61512 4.70501 8.21287 4 8.99805 4Z"/></svg>'
        },
        390623(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M15 13.5c0 .83-.67 1.5-1.5 1.5h-9A1.5 1.5 0 0 1 3 13.5V8h12zM6.5 4h5V2.5H13V4h.5c.83 0 1.5.67 1.5 1.5v1H3v-1C3 4.67 3.67 4 4.5 4H5V2.5h1.5z"/></svg>'
        },
        278316(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 12.55c0 .8-.56 1.45-1.25 1.45h-7.5C4.56 14 4 13.35 4 12.55V8h10zM6.92 5h4.16V4h1.25v1h.42c.69 0 1.25.63 1.25 1.4v.55H4V6.4C4 5.63 4.56 5 5.25 5h.42V4h1.25z"/></svg>'
        },
        963184(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.22 3.53a6 6 0 0 1 2.86.65q1.2.67 1.82 1.9.63 1.26.63 3.02v.02q0 1.8-.63 3.08a4.4 4.4 0 0 1-1.8 1.94q-1.2.66-2.88.66H5V3.53zm-2.2 9.57h1.94q1.11 0 1.9-.46.8-.45 1.2-1.34.41-.88.41-2.15v-.01q0-1.24-.42-2.11a3 3 0 0 0-1.2-1.35 3.7 3.7 0 0 0-1.9-.46H7.02z"/></svg>'
        },
        493205(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.17 4.55q1.26 0 2.14.5.9.49 1.36 1.42.48.94.48 2.26v.01q0 1.36-.47 2.31a3.3 3.3 0 0 1-1.36 1.46q-.88.5-2.15.5H6V4.54zm-1.66 7.18h1.46q.84 0 1.43-.34.6-.35.9-1.01t.3-1.61v-.01q0-.93-.3-1.59-.33-.66-.91-1-.6-.35-1.42-.35H7.51z"/></svg>'
        },
        839607(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5.65 14.8V3.53h7.3v1.7H7.67v3.05h4.99v1.6h-5v3.22h5.29v1.7z"/></svg>'
        },
        829796(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M12 5.26H7.51v2.55h3.74v1.2H7.51v2.72h4.5V13H6V4h6z"/></svg>'
        },
        333631(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.02 4a3.96 3.96 0 0 0 2.09 7.29c1.15 0 2.18-.5 2.9-1.3C13.52 12.3 11.5 14 9.04 14A5.03 5.03 0 0 1 4 9a5.03 5.03 0 0 1 5.02-5m2.65 2.33 1.33.2-.98 1.03.22 1.44L11 8.34 9.76 9l.22-1.44L9 6.53l1.33-.2L11 5z"/></svg>'
        },
        615173(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M15.13 10.05q-.82 3.23-2.92 3.44l-.28.01h-.3q-1.05-.08-2.83-.63a11 11 0 0 0-2.8-.65 1.8 1.8 0 0 0-1.1.36q-.42.32-.71.92H2.67a5 5 0 0 1 1.08-2.44 2.5 2.5 0 0 1 2-1.02l.3.01q1.15.08 2.94.65 2.03.63 2.87.63 1.35 0 1.8-1.28zm0-5.52q-.89 3.45-3.2 3.46-.29 0-.61-.04-1-.12-2.52-.6A11 11 0 0 0 6 6.7Q4.8 6.7 4.18 8H2.67a5 5 0 0 1 1.08-2.44 2.5 2.5 0 0 1 2-1.02q1.2 0 3.24.65 2.03.64 2.87.64 1.35 0 1.8-1.29z"/></svg>'
        },
        256934(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M14 9.78q-.7 2.77-2.57 2.77-.9 0-2.5-.5a9 9 0 0 0-2.26-.53q-.95 0-1.45 1.03H4q.2-1.15.88-1.96t1.59-.81q.96 0 2.6.52 1.64.5 2.3.51 1.1 0 1.45-1.03zm0-4.43q-.7 2.78-2.57 2.78-.9 0-2.5-.51a9 9 0 0 0-2.26-.52q-.95 0-1.45 1.03H4q.2-1.15.88-1.96t1.59-.82q.96 0 2.6.53a9 9 0 0 0 2.3.5q1.1 0 1.45-1.03z"/></svg>'
        },
        858599(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M10.72 3.37a2.3 2.3 0 1 1 2.74 3.33l-.02 4.93a2.3 2.3 0 0 1 1.23 3.33 2.3 2.3 0 0 1-4.25-1.6L6.2 10.95a2.3 2.3 0 1 1-.01-3.49l4.26-2.48a2.3 2.3 0 0 1 .26-1.6M6.95 8.75q.09.44 0 .89l4.22 2.43q.34-.3.77-.44l.02-4.94a2 2 0 0 1-.74-.43z"/></svg>'
        },
        483444(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.87 4.13A2 2 0 1 1 12.34 7l-.02 4.35.24.12a2 2 0 1 1-2.98 1.46l-3.72-2.15a2 2 0 1 1 0-3.16l3.76-2.2a2 2 0 0 1 .25-1.28M6.6 8.91a2 2 0 0 1 0 .56l3.72 2.15a2 2 0 0 1 .49-.28l.02-4.36a2 2 0 0 1-.47-.27z"/></svg>'
        },
        822250(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M8.6 2.02a4.58 4.58 0 0 1 2.84.76c.38.26 1.02.83 1.35 1.22a9.6 9.6 0 0 1 2.03 4.15L13.5 9.62 11.7 7.6 9.87 9.62 8.65 8.24l-1.15.9 2.38 2.66 1.81-2.02 1.8 2.02L15 10.12q-.03 1.01-.3 1.86a5.8 5.8 0 0 1-5.15 4 6.26 6.26 0 0 1-4.18-1.1 8 8 0 0 1-.95-.86 6 6 0 0 1-1.39-3.15 13 13 0 0 1 .02-2.02 9.6 9.6 0 0 1 2.27-5c.26-.3.9-.85 1.22-1.06.66-.43 1.38-.7 2.06-.77"/></svg>'
        },
        617931(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9.29 3.02q.9.08 1.74.65c.33.22.85.7 1.13 1.04a8 8 0 0 1 1.69 3.56l-1.1 1.26-1.5-1.73-1.51 1.73L8.7 8.35l-.96.77 1.99 2.28 1.5-1.73 1.51 1.73L14 9.96a6 6 0 0 1-.24 1.6 4.8 4.8 0 0 1-4.3 3.42 5.15 5.15 0 0 1-3.48-.94 7 7 0 0 1-.8-.74 5 5 0 0 1-1.15-2.7C4 10.3 4 9.19 4.04 8.87c.24-1.66.9-3.13 1.9-4.28.21-.25.75-.73 1-.91q.86-.56 1.73-.66c.25-.03.37-.03.62 0"/></svg>'
        },
        125897(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 11 9" width="11" height="9" fill="none"><path stroke="currentColor" stroke-width="2" d="M0.999878 4L3.99988 7L9.99988 1"/></svg>'
        },
        616319(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M9 2.5c-1.06 0-1.88.93-1.75 1.98l.63 5.03a1.13 1.13 0 0 0 2.25 0l.62-5.03A1.77 1.77 0 0 0 9 2.5zm0 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z"/></svg>'
        },
        30604(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M9 4c-.79 0-1.38.7-1.25 1.48l.67 4.03a.59.59 0 0 0 1.16 0l.67-4.03A1.27 1.27 0 0 0 9 4zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>'
        },
        913610(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 2.05c.37 0 .67.3.67.67v.88l.64-.33a.67.67 0 0 1 .61 1.19l-1.25.64v1.12c.58.14 1.1.46 1.48.89l1.18-.67V5c0-.36.3-.66.67-.65.37 0 .67.3.67.66v.68l.72-.4a.67.67 0 1 1 .65 1.15l-.72.42.6.37c.3.2.4.6.2.92-.2.3-.61.4-.92.2L13 7.6l-1.22.7a2.8 2.8 0 0 1-.04 1.48l1.27.7 1.18-.77c.31-.2.73-.12.93.19.2.3.11.72-.2.92l-.6.39.72.4a.67.67 0 0 1-.65 1.17l-.72-.4V13a.67.67 0 0 1-1.34 0v-1.38l-1.26-.7c-.38.38-.86.66-1.4.8v1.18l1.25.64a.67.67 0 1 1-.6 1.19l-.65-.33v.88a.67.67 0 0 1-1.34 0v-.88l-.64.33a.67.67 0 1 1-.61-1.19l1.25-.64V11.7a2.86 2.86 0 0 1-1.4-.8l-1.26.7v1.4c0 .36-.3.66-.67.65a.67.67 0 0 1-.67-.66v-.64l-.7.39a.68.68 0 0 1-.92-.26.66.66 0 0 1 .26-.9l.7-.4-.59-.38a.66.66 0 0 1-.2-.92c.2-.3.62-.4.93-.2l1.18.78 1.27-.7a2.8 2.8 0 0 1-.04-1.47L4.97 7.6l-1.2.75c-.3.2-.72.1-.92-.2-.2-.31-.1-.72.21-.92l.6-.38-.7-.4a.66.66 0 0 1-.24-.9c.18-.32.6-.43.91-.25l.7.4V5a.67.67 0 0 1 1.34 0v1.45l1.17.67c.38-.44.9-.76 1.5-.9V5.1l-1.26-.64a.67.67 0 0 1 .61-1.19l.64.33v-.88c0-.37.3-.67.67-.67Zm0 8.4a1.5 1.5 0 0 0 1.52-1.48c0-.81-.66-1.5-1.52-1.5a1.5 1.5 0 0 0-1.52 1.5c0 .8.66 1.49 1.52 1.49Z"/></svg>'
        }
    }
]);