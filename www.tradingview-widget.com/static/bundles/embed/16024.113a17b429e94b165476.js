(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [16024], {
        583969(e, t, i) {
            "use strict";
            i.d(t, {
                default: () => s
            });
            const s = {
                xsmall: "xsmall-U2gweMFK",
                small: "small-U2gweMFK",
                medium: "medium-U2gweMFK",
                large: "large-U2gweMFK",
                loader: "loader-U2gweMFK",
                flow: "flow-U2gweMFK",
                overlay: "overlay-U2gweMFK",
                neutral: "neutral-U2gweMFK",
                accent: "accent-U2gweMFK",
                success: "success-U2gweMFK",
                warning: "warning-U2gweMFK",
                danger: "danger-U2gweMFK",
                inherit: "inherit-U2gweMFK",
                orbit: "orbit-U2gweMFK",
                planet: "planet-U2gweMFK",
                satellite: "satellite-U2gweMFK",
                "orbit-birth": "orbit-birth-U2gweMFK",
                spin: "spin-U2gweMFK",
                rotate: "rotate-U2gweMFK",
                "satellite-swirl": "satellite-swirl-U2gweMFK",
                "satellite-flyout": "satellite-flyout-U2gweMFK",
                "planet-birth": "planet-birth-U2gweMFK"
            }
        },
        198329(e, t, i) {
            "use strict";
            i.d(t, {
                registerEmbedWalls: () => o
            });
            i(675041);
            var s = i(600170),
                n = i(762304),
                l = i(958179),
                a = i(799902);

            function o(e) {
                (0, s.wallInterceptor)(l.PAYWALL_KIND).intercept(e => !!(0, n.isFeaturesetEnabled)("referral_program_for_widget_owners") && ((0, a.showGoToTradingViewReferralDialog)({
                    feature: e
                }), !0)), (0, s.registerWallList)(async () => {
                    const {
                        registerEmbedWallList: t
                    } = await Promise.all([i.e(84514), i.e(97941), i.e(91335), i.e(20127), i.e(90647), i.e(99815), i.e(5293), i.e(85125), i.e(3225), i.e(23123), i.e(18004), i.e(52549), i.e(98785), i.e(91951), i.e(19670), i.e(98143), i.e(35620)]).then(i.bind(i, 635569));
                    t(e)
                })
            }
        },
        339523(e, t, i) {
            "use strict";

            function s(e, t) {
                const i = t || window.locale || "en";
                let s = e[i] ? e[i] : e.en;
                return s = "tradingview.com" === s ? "www.tradingview.com" : s, s ? document.location.protocol + "//" + s : ""
            }
            i.d(t, {
                determineBaseUrl: () => s
            })
        },
        270931(e, t, i) {
            "use strict";
            i.d(t, {
                showConfirm: () => n,
                showWarning: () => l
            });
            var s = i(93738);
            async function n(e, t) {
                const n = await Promise.all([i.e(46445), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(16703), i.e(95325), i.e(56259), i.e(57817), i.e(67708), i.e(27121), i.e(63082), i.e(96066), i.e(26369), i.e(45981), i.e(27611), i.e(25903), i.e(94079), i.e(47361), i.e(13075), i.e(92543), i.e(88913), i.e(91323), i.e(91951), i.e(71126), i.e(54692), i.e(56438), i.e(19962), i.e(12028), i.e(42706)]).then(i.bind(i, 110543)),
                    {
                        acquireModality: l,
                        ...a
                    } = e,
                    o = { ...a,
                        title: a.title || s.t(null, void 0, i(873033)),
                        mainButtonText: a.mainButtonText || s.t(null, void 0, i(494527)),
                        cancelButtonText: a.cancelButtonText || s.t(null, void 0, i(704408))
                    };
                return n.showSimpleDialog(o, n.confirmModule, t, l)
            }
            async function l(e, t) {
                const n = await Promise.all([i.e(46445), i.e(97941), i.e(91335), i.e(20127), i.e(36771), i.e(3785), i.e(16703), i.e(95325), i.e(56259), i.e(57817), i.e(67708), i.e(27121), i.e(63082), i.e(96066), i.e(26369), i.e(45981), i.e(27611), i.e(25903), i.e(94079), i.e(47361), i.e(13075), i.e(92543), i.e(88913), i.e(91323), i.e(91951), i.e(71126), i.e(54692), i.e(56438), i.e(19962), i.e(12028), i.e(42706)]).then(i.bind(i, 110543)),
                    {
                        acquireModality: l,
                        ...a
                    } = e,
                    o = { ...a,
                        title: a.title || s.t(null, void 0, i(937017)),
                        buttonText: a.buttonText || s.t(null, void 0, i(208078))
                    };
                return n.showSimpleDialog(o, n.warningModule, t, l)
            }
        },
        742986(e, t, i) {
            "use strict";
            i.d(t, {
                linking: () => _
            });
            var s = i(547851),
                n = i(826408),
                l = i(461165),
                a = i(48580),
                o = i(23132),
                r = i(613923),
                h = (i(762304), i(527755)),
                d = i(761225);
            const u = (0, a.getLogger)("Linking");
            class c {
                mute(e) {
                    this._muted = e
                }
                bindToWidgetCollection(e) {
                    this.unbindFromWidgetCollection(), this._widgetCollection = e, this._activeWidget = e.activeWidget().spawn(), this._activeWidget.subscribe(this.updateBoundWidget), this._linkingGroupWidgets = e.linkingGroupsWidgets(this._groupIndex).spawn(), this._linkingGroupWidgets.subscribe(this._updateAllGroupWidgets), this.updateBoundWidget(), this._updateAllGroupWidgets(), this._allSymbols = e.allSymbols().spawn(), this._allSymbols.subscribe(e => {
                        this.watchedSymbols.setValue(e)
                    }), this.watchedSymbols.setValue(this._allSymbols.value())
                }
                unbindFromWidgetCollection() {
                    this.unbindFromWidget(), this._widgetCollection = null, this._activeWidget ? .destroy(), this._activeWidget = null, this._linkingGroupWidgets ? .destroy(), this._linkingGroupWidgets = null, this._allSymbols ? .destroy(), this._allSymbols = null, this._destroySymbolIntervalPropertySubscriptions ? .()
                }
                bindToWidget(e) {
                    this.unbindFromWidget(), this._boundWidget = e, e.isReady() ? this._onWidgetReady() : (e.onReady().subscribe(this, this._onWidgetReady, !0), this._widgetBindingState = 1, this.watchedSymbol.setValue(e.symbol().value()), this.watchedInterval.setValue(e.interval().value()), this._boundWidget.linkingGroupIndex().subscribe(this.updateBoundWidget))
                }
                unbindFromWidget() {
                    const e = this._boundWidget;
                    if (null !== e) {
                        switch (this._widgetBindingState) {
                            case 1:
                                e.onReady().unsubscribeAll(this);
                                break;
                            case 2:
                                this.watchedSymbol.unsubscribe(this._watchedSymbolListenerBound), e.symbolResolved().unsubscribeAll(this), e.symbolError().unsubscribeAll(this), e.onIntervalChanged().unsubscribeAll(this), this.watchedInterval.unsubscribe(this._watchedIntervalListenerBound), delete this.watchedSymbol.writeLock
                        }
                        e.linkingGroupIndex().unsubscribe(this.updateBoundWidget), this._boundWidget = null, this._widgetBindingState = 0
                    }
                }
                boundWidget() {
                    return this._boundWidget
                }
                _watchedSymbolListener(e) {
                    this._needApplySymbol(e) && !this._muted && this._setGroupSymbol(e)
                }
                _updateSymbolByProperty(e, t) {
                    const i = this._symbolLock();
                    i && this._needApplySymbol(t) && !this._muted && this._setGroupSymbol(t), (i || e === this._boundWidget) && this.watchedSymbol.setValue(t)
                }
                _watchedIntervalListener(e) {
                    const t = r.Interval.normalize(e);
                    t && this._needApplyInterval(t) && !this._muted && this._setGroupInterval(t)
                }
                _updateIntervalByProperty(e, t) {
                    const i = this._intervalLock(),
                        s = r.Interval.normalize(t);
                    i && s && this._needApplyInterval(s) && !this._muted && this._setGroupInterval(s), (i || e === this._boundWidget) && this.watchedInterval.setValue(s ? ? t)
                }
                _updateSymbolInfo() {
                    const e = (0, n.ensureNotNull)(this._boundWidget);
                    this.shortSymbol.setValue(e.shortSymbol());
                    const t = e.symbolInfo();
                    if (t) {
                        const i = t.pro_name || !1;
                        this.proSymbol.setValue(i || this.watchedSymbol.value()), this.ensuredProSymbol.setValue(this.proSymbol.value()), t.aliases && this.symbolNamesList.setValue(t.aliases);
                        const s = (0, n.ensureNotNull)(this._widgetCollection);
                        let l = s.allChartStyles();
                        ((0, d.isCloseBasedSymbol)(t) || e.intervalObj().value().is1Tick()) && (l = l.filter(e => (0,
                            h.isSingleValueBasedStyle)(e))), "hlc" === t.visible_plots_set && (l = l.filter(e => (0, h.isHLCBasedStyle)(e) || (0, h.isSingleValueBasedStyle)(e)));
                        const a = s.isRangeAvailableForInstrument ? .(t) ? ? !(0, d.isCloseBasedSymbol)(t);
                        a || (l = l.filter(e => e !== o.ChartStyle.Range)), this.watchedSupportedChartStyles.setValue(l), this.watchedIntraday.setValue(!!t.has_intraday), this.watchedSeconds.setValue(!!t.has_seconds), this.watchedTicks.setValue(!(0, d.isCloseBasedSymbol)(t) && !!t["is-tickbars-available"]), this.watchedRange.setValue(a);
                        const r = t.data_frequency ? t.data_frequency : void 0;
                        this.watchedDataFrequencyResolution.setValue(r)
                    } else this.watchedIntraday.setValue(!1), this.watchedSeconds.setValue(!1), this.watchedTicks.setValue(!1), this.watchedRange.setValue(!1), e.isFailed() && this.ensuredProSymbol.setValue(this.proSymbol.value())
                }
                _onWidgetReady() {
                    const e = this._boundWidget;
                    if (!e) throw new Error("Linking widget is not bound");
                    this._widgetBindingState = 2, this.watchedSymbol.setValue(e.symbol().value()), this.watchedSymbol.subscribe(this._watchedSymbolListenerBound), e.symbolResolved().subscribe(this, this._updateSymbolInfo), e.symbolError().subscribe(this, this._updateSymbolInfo), e.onIntervalChanged().subscribe(this, this._updateSymbolInfo), this._updateSymbolInfo(), this.watchedInterval.setValue(e.interval().value()), this.watchedInterval.subscribe(this._watchedIntervalListenerBound), e.readOnly() && (this.watchedSymbol.writeLock = !0)
                }
                _widgetToBind() {
                    const e = this._widgetCollection;
                    return null === e ? null : e.activeWidget().value().linkingGroupIndex().value() === this._groupIndex ? e.activeWidget().value() : null !== this._boundWidget && this._boundWidget.linkingGroupIndex().value() === this._groupIndex ? this._boundWidget : e.getAll().find(e => e.linkingGroupIndex().value() === this._groupIndex) ? ? null
                }
                _symbolLock() {
                    return !!this._widgetCollection ? .symbolSyncEnabled().value()
                }
                _intervalLock() {
                    return !!this._widgetCollection ? .intervalSyncEnabled().value()
                }
                _widgetsForLock(e) {
                    return (0 === e ? this._symbolLock() : this._intervalLock()) ? (0, n.ensureNotNull)(this._linkingGroupWidgets).value() : this._boundWidget ? [this._boundWidget] : []
                }
                _setGroupSymbol(e) {
                    this.mute(!0), this._setGroupSymbolCancellationToken.cancelled = !0;
                    const t = this._setGroupSymbolCancellationToken = {
                        cancelled: !1
                    };
                    (0, n.ensureNotNull)(this._widgetCollection).setSymbol(e, this._groupIndex, (0, n.ensureNotNull)(this._boundWidget)).finally(() => {
                        const i = this._boundWidget;
                        i && !t.cancelled && (i.symbolSameAsCurrent(e) || (this.watchedSymbol.setValue(i.symbol().value()), this.proSymbol.setValue(i.proSymbol())))
                    }), this.mute(!1)
                }
                _needApplySymbol(e) {
                    const t = this._widgetsForLock(0),
                        i = t.find(t => t.isReady() && t.symbolInfo() && t.symbolSameAsResolved(e));
                    return (!i || !t.every(e => i.symbolSameAsResolved(e.symbol().value()))) && t.some(t => t.symbol().value() !== e)
                }
                _setGroupInterval(e) {
                    this.mute(!0), (0, n.ensureNotNull)(this._widgetCollection).setResolution(e, this._groupIndex).finally(() => {
                        if (this._boundWidget) {
                            const t = this._boundWidget.interval().value();
                            r.Interval.isEqual(t, e) || this.watchedInterval.setValue(t)
                        }
                    }), this.mute(!1)
                }
                _needApplyInterval(e) {
                    return this._widgetsForLock(1).some(t => !r.Interval.isEqual(t.interval().value(), e))
                }
                constructor(e, t, i) {
                    this.watchedSymbols = new l.WatchedValue([]), this.watchedSymbol = new l.WatchedValue, this.shortSymbol = new l.WatchedValue, this.proSymbol = new l.WatchedValue, this.ensuredProSymbol = new l.WatchedValue, this.watchedInterval = new l.WatchedValue, this.watchedIntraday = new l.WatchedValue, this.watchedSeconds = new l.WatchedValue, this.watchedTicks = new l.WatchedValue, this.watchedDataFrequencyResolution = new l.WatchedValue, this.watchedRange = new l.WatchedValue, this.watchedSupportedResolutions = new l.WatchedValue, this.watchedSupportedChartStyles = new l.WatchedValue, this.symbolNamesList = new l.WatchedValue, this._widgetCollection = null, this._widgetBindingState = 0, this._activeWidget = null, this._linkingGroupWidgets = null, this._allSymbols = null, this._boundWidget = null, this._watchedSymbolListenerBound = this._watchedSymbolListener.bind(this), this._watchedIntervalListenerBound = this._watchedIntervalListener.bind(this), this._setGroupSymbolCancellationToken = {
                        cancelled: !1
                    }, this._muted = !1, this.updateBoundWidget = () => {
                        const e = this._widgetToBind();
                        e !== this._boundWidget && (null === e ? this.unbindFromWidget() : this.bindToWidget(e))
                    }, this._updateAllGroupWidgets = () => {
                        this._destroySymbolIntervalPropertySubscriptions ? .();
                        const e = (0, n.ensureNotNull)(this._linkingGroupWidgets).value(),
                            t = [],
                            i = [];
                        for (const s of e) {
                            const e = s.symbol().spawn(),
                                n = s.interval().spawn();
                            e.subscribe(this._updateSymbolByProperty.bind(this, s)), n.subscribe(this._updateIntervalByProperty.bind(this, s)), t.push(e), i.push(n)
                        }
                        this._destroySymbolIntervalPropertySubscriptions = () => {
                            t.forEach(e => e.destroy()), i.forEach(e => e.destroy()), this._destroySymbolIntervalPropertySubscriptions = void 0
                        };
                        const s = this.watchedSymbol.value();
                        e.length > 1 && this._needApplySymbol(s) && !this._muted && this._setGroupSymbol(s);
                        const l = this.watchedInterval.value();
                        e.length > 1 && this._needApplyInterval(l) && !this._muted && this._setGroupInterval(l), this.updateBoundWidget()
                    }, this._groupIndex = e;
                    const s = (e, t) => {
                        e.subscribe(e => {
                            i() === this && t.setValue(e)
                        }, {
                            callWithLast: !0
                        })
                    };
                    s(this.watchedSymbols, t.watchedSymbols), s(this.watchedSymbol, t.watchedSymbol), s(this.shortSymbol, t.shortSymbol), s(this.proSymbol, t.proSymbol), s(this.ensuredProSymbol, t.ensuredProSymbol), s(this.watchedInterval, t.watchedInterval), s(this.watchedIntraday, t.watchedIntraday), s(this.watchedSeconds, t.watchedSeconds), s(this.watchedTicks, t.watchedTicks), s(this.watchedDataFrequencyResolution, t.watchedDataFrequencyResolution), s(this.watchedRange, t.watchedRange), s(this.watchedSupportedResolutions, t.watchedSupportedResolutions), s(this.watchedSupportedChartStyles, t.watchedSupportedChartStyles), s(this.symbolNamesList, t.symbolNamesList), this.watchedSymbol.subscribe(e => {
                        this._boundWidget && this._boundWidget.isReady() && this._boundWidget.symbolSameAsCurrent(e) || this.proSymbol.setValue(e)
                    }, {
                        callWithLast: !0
                    })
                }
            }
            var b = i(441035),
                y = i(552173),
                g = i(707839);
            const _ = new class {
                muteGroup(e, t) {
                    "all" === e ? this._linkingGroups.forEach(e => e.mute(t)) : this._linkingGroup(e).mute(t)
                }
                get symbols() {
                    return this._watchedSymbols
                }
                get symbol() {
                    return this._watchedSymbol
                }
                get proSymbol() {
                    return this._proSymbol.readonly()
                }
                symbolSyncEnabled() {
                    return !!this._widgetCollection ? .symbolSyncEnabled().value()
                }
                get ensuredProSymbol() {
                    return this._ensuredProSymbol.readonly()
                }
                get symbolNamesList() {
                    return this._symbolNamesList.readonly()
                }
                get shortSymbol() {
                    return this._shortSymbol.readonly()
                }
                get seriesShortSymbol() {
                    return this._shortSymbol.readonly()
                }
                get interval() {
                    return this._watchedInterval
                }
                intervalSyncEnabled() {
                    return !!this._widgetCollection ? .intervalSyncEnabled().value()
                }
                get intraday() {
                    return this._watchedIntraday.readonly()
                }
                get seconds() {
                    return this._watchedSeconds.readonly()
                }
                get ticks() {
                    return this._watchedTicks.readonly()
                }
                get range() {
                    return this._watchedRange.readonly()
                }
                get supportedResolutions() {
                    return this._watchedSupportedResolutions.readonly()
                }
                get supportedChartStyles() {
                    return this._watchedSupportedChartStyles.readonly()
                }
                get preventFeedBySymbol() {
                    return this._preventFeedBySymbol
                }
                get dataFrequencyResolution() {
                    return this._watchedDataFrequencyResolution.readonly()
                }
                activeLinkingGroup() {
                    return this._activeLinkingGroup.readonly()
                }
                activeWidget() {
                    return this.activeLinkingGroup().value().boundWidget()
                }
                getChartWidget() {
                    return this.activeWidget()
                }
                bindToWidgetCollection(e) {
                    this._widgetCollection ? .onAboutToBeDestroyed.unsubscribeAll(this), this._unbindFromWidgetCollection(), this._widgetCollection = e, this._widgetCollection.onAboutToBeDestroyed.subscribe(this, this._unbindFromWidgetCollection), this._widgetCollection.allLinkingGroups().subscribe(this._updateLinkingGroups), this._updateLinkingGroups(), this._activeLinkingGroupIndex = e.activeLinkingGroup().spawn(), this._activeLinkingGroupIndex.subscribe(e => {
                        this._activeLinkingGroup.setValue(this._linkingGroup(e))
                    }, {
                        callWithLast: !0
                    }), this._linkingGroups.forEach(t => t.bindToWidgetCollection(e))
                }
                bindToSearchCharts(e) {
                    this.unbindFromSearchCharts(), this._searchCharts = e, e.onSearchBySymbol.subscribe(this, this._onSearchBySymbol), e.loadingSymbol.subscribe(e => {
                        !1 === e && (this._feedBySymbolDebounceCounter = 0)
                    }), this._watchedSymbol.subscribe(this._onSymbolLinkBound)
                }
                unbindFromSearchCharts() {
                    this._searchCharts && (this._searchCharts.onSearchBySymbol.unsubscribe(this, this._onSearchBySymbol), this._watchedSymbol.unsubscribe(this._onSymbolLinkBound), this._searchCharts = null)
                }
                setPreventFeedBySymbol(e) {
                    this._preventFeedBySymbol = e
                }
                setSymbolAndLogInitiator(e, t, i, s, l) {
                    const a = void 0 !== l ? this._linkingGroup(l.linkingGroupIndex().value()) : this.activeLinkingGroup().value();
                    (a.watchedSymbol.value() !== e || i) && (u.logInfo(`Change linking symbol to ${e}, initiator: ${t}`), a.watchedSymbol.setValue(e, i), s || null === this._widgetCollection || this._widgetCollection.trackChangeSymbol((0, n.ensureNotNull)(a.boundWidget()), t))
                }
                setIntervalAndLogInitiator(e, t, i, s) {
                    const n = void 0 !== s ? this._linkingGroup(s.linkingGroupIndex().value()) : this.activeLinkingGroup().value();
                    r.Interval.isEqual(n.watchedInterval.value(), e) || (u.logInfo(`Change linking interval to ${e}, initiator: ${t}`), i || this._widgetCollection ? .trackIntervalChanging(e, t), n.watchedInterval.setValue(e))
                }
                _onSearchBySymbol(e) {
                    if (!e.resolved_symbol) throw new Error("no resolved_symbol");
                    this._selfEmit = !0, this._watchedSymbol.setValue(e.resolved_symbol), this._selfEmit = !1
                }
                _onSymbolLink(e) {
                    if (!this._selfEmit) {
                        if (!this._searchCharts) {
                            const e = "No search charts defined";
                            throw u.logError(e), new Error(e)
                        }
                        this._preventFeedBySymbol || this._loadSearchCharts(e)
                    }
                }
                _loadSearchCharts(e) {
                    if (!this._searchCharts) {
                        const e = "No search charts defined";
                        throw u.logError(e), new Error(e)
                    }
                    if (this._searchChartsLoadDebounced) return void(this._feedBySymbolDebounceCounter < 100 && (this._feedBySymbolDebounceCounter++, this._searchChartsLoadDebounced(e)));
                    const t = e => this._searchCharts ? (!0 === this._searchCharts.loadingSymbol.value() ? this._feedBySymbolDebounceCounter < 100 && (this._feedBySymbolDebounceCounter++, this._searchChartsLoadDebounced = (0, s.default)(t, 2e3), this._searchChartsLoadDebounced(e)) : this._searchChartsLoadDebounced = null, this._searchCharts.feedBySymbol.call(this._searchCharts, e)) : () => {};
                    !0 === this._searchCharts.loadingSymbol.value() ? this._feedBySymbolDebounceCounter < 100 && (this._feedBySymbolDebounceCounter++, this._searchChartsLoadDebounced = (0, s.default)(t, 2e3), this._searchChartsLoadDebounced(e)) : this._searchCharts.feedBySymbol(e)
                }
                _linkingGroup(e) {
                    let t = this._linkingGroups.get(e);
                    if (void 0 === t) {
                        const i = {
                            watchedSymbols: this._watchedSymbols,
                            watchedSymbol: this._watchedSymbol,
                            shortSymbol: this._shortSymbol,
                            proSymbol: this._proSymbol,
                            ensuredProSymbol: this._ensuredProSymbol,
                            watchedInterval: this._watchedInterval,
                            watchedIntraday: this._watchedIntraday,
                            watchedSeconds: this._watchedSeconds,
                            watchedTicks: this._watchedTicks,
                            watchedDataFrequencyResolution: this._watchedDataFrequencyResolution,
                            watchedRange: this._watchedRange,
                            watchedSupportedResolutions: this._watchedSupportedResolutions,
                            watchedSupportedChartStyles: this._watchedSupportedChartStyles,
                            symbolNamesList: this._symbolNamesList
                        };
                        t = new c(e, i, () => this._activeLinkingGroup.value()), this._linkingGroups.set(e, t), this._widgetCollection && t.bindToWidgetCollection(this._widgetCollection)
                    }
                    return t
                }
                _unbindFromWidgetCollection() {
                    null !== this._widgetCollection && (this._activeLinkingGroupIndex ? .destroy(), this._activeLinkingGroupIndex = null, this._linkingGroups.forEach(e => e.unbindFromWidgetCollection()), this._widgetCollection.allLinkingGroups().unsubscribe(this._updateLinkingGroups), this._widgetCollection = null)
                }
                constructor() {
                    this._watchedSymbols = new l.WatchedValue([]), this._watchedSymbol = new l.WatchedValue, this._shortSymbol = new l.WatchedValue, this._proSymbol = new l.WatchedValue, this._ensuredProSymbol = new l.WatchedValue, this._watchedInterval = new l.WatchedValue, this._watchedIntraday = new l.WatchedValue, this._watchedSeconds = new l.WatchedValue, this._watchedTicks = new l.WatchedValue, this._watchedDataFrequencyResolution = new l.WatchedValue, this._watchedRange = new l.WatchedValue, this._watchedSupportedResolutions = new l.WatchedValue, this._watchedSupportedChartStyles = new l.WatchedValue([]), this._symbolNamesList = new l.WatchedValue, this._widgetCollection = null, this._onSymbolLinkBound = this._onSymbolLink.bind(this), this._searchCharts = null,
                        this._searchChartsLoadDebounced = null, this._selfEmit = !1, this._preventFeedBySymbol = !1, this._feedBySymbolDebounceCounter = 0, this._linkingGroups = new Map, this._activeLinkingGroup = new l.WatchedValue, this._activeLinkingGroupIndex = null, this._updateLinkingGroups = () => {
                            (0, n.ensureNotNull)(this._widgetCollection).allLinkingGroups().value().forEach(e => this._linkingGroup(e)), this._linkingGroups.forEach(e => e.updateBoundWidget())
                        }, this._activeLinkingGroup.setValue(this._linkingGroup(null));
                    const e = (e, t) => {
                        e.subscribe(e => t().setValue(e), {
                            callWithLast: !0
                        })
                    };
                    e(this._watchedSymbols, () => this._activeLinkingGroup.value().watchedSymbols), e(this._watchedSymbol, () => this._activeLinkingGroup.value().watchedSymbol), e(this._shortSymbol, () => this._activeLinkingGroup.value().shortSymbol), e(this._proSymbol, () => this._activeLinkingGroup.value().proSymbol), e(this._ensuredProSymbol, () => this._activeLinkingGroup.value().ensuredProSymbol), e(this._watchedInterval, () => this._activeLinkingGroup.value().watchedInterval), e(this._watchedIntraday, () => this._activeLinkingGroup.value().watchedIntraday), e(this._watchedSeconds, () => this._activeLinkingGroup.value().watchedSeconds), e(this._watchedTicks, () => this._activeLinkingGroup.value().watchedTicks), e(this._watchedDataFrequencyResolution, () => this._activeLinkingGroup.value().watchedDataFrequencyResolution), e(this._watchedRange, () => this._activeLinkingGroup.value().watchedRange), e(this._watchedSupportedResolutions, () => this._activeLinkingGroup.value().watchedSupportedResolutions), e(this._watchedSupportedChartStyles, () => this._activeLinkingGroup.value().watchedSupportedChartStyles), e(this._symbolNamesList, () => this._activeLinkingGroup.value().symbolNamesList);
                    const t = e => {
                        this._watchedSymbol.setValue(e.watchedSymbol.value()), this._shortSymbol.setValue(e.shortSymbol.value()), this._proSymbol.setValue(e.proSymbol.value()), this._ensuredProSymbol.setValue(e.ensuredProSymbol.value()), this._watchedInterval.setValue(e.watchedInterval.value()), this._watchedIntraday.setValue(e.watchedIntraday.value()), this._watchedSeconds.setValue(e.watchedSeconds.value()), this._watchedTicks.setValue(e.watchedTicks.value()), this._watchedDataFrequencyResolution.setValue(e.watchedDataFrequencyResolution.value()), this._watchedRange.setValue(e.watchedRange.value()), this._watchedSupportedResolutions.setValue(e.watchedSupportedResolutions.value()), this._watchedSupportedChartStyles.setValue(e.watchedSupportedChartStyles.value()), this._symbolNamesList.setValue(e.symbolNamesList.value())
                    };
                    this._activeLinkingGroup.subscribe(t), t(this._activeLinkingGroup.value())
                }
            }; {
                const e = (0, y.getInitDataField)("symbolInfo"),
                    t = e ? e.pro_symbol : b.getValue("editchart.model.symbol", g[window.locale || "en"] || "NASDAQ:AAPL");
                _.setSymbolAndLogInitiator(t, "initial data", !1, !0)
            }
            window.TradingViewApi || (window.TradingViewApi = {
                linking: _
            })
        },
        39883(e, t, i) {
            "use strict";

            function s(e) {
                return e
            }

            function n(e) {
                return e
            }

            function l(e) {
                return e
            }
            i.d(t, {
                createOnboardingDescriptor: () => l,
                createPaywallDescriptor: () => s,
                createRegwallDescriptor: () => n
            })
        },
        17862(e, t, i) {
            "use strict";
            i.d(t, {
                openPaywall: () => l
            });
            var s = i(600170),
                n = i(958179);

            function l(e, ...t) {
                const [i, l] = t;
                return (0, s.openWall)(n.PAYWALL_KIND, { ...i,
                    feature: e
                }, l)
            }
        },
        600170(e, t, i) {
            "use strict";
            i.d(t, {
                openWall: () => c,
                registerWall: () => r,
                registerWallKind: () => o,
                registerWallList: () => b,
                resolveWall: () => h,
                wallInterceptor: () => u
            });
            var s = i(48580),
                n = i(736055),
                l = i(380503);
            const a = (0, s.getLogger)("Walls");
            const {
                registerWallKind: o,
                registerWall: r,
                resolveWall: h,
                listWalls: d,
                wallInterceptor: u,
                openWall: c,
                registerWallList: b,
                loadWalls: y
            } = function() {
                const e = new Map,
                    t = new Map,
                    s = new Map,
                    o = [];
                let r = null;
                const h = e => {
                        let t = s.get(e);
                        return void 0 === t && (t = (0, l.createWallInterceptor)(e), s.set(e, t)), t
                    },
                    d = async e => {
                        try {
                            await e()
                        } catch (t) {
                            throw o.push(e), t
                        }
                    },
                    u = () => (r ? ? = (async () => {
                        const s = o.splice(0),
                            [{
                                createWallOpener: n
                            }] = await Promise.all([Promise.all([i.e(85088), i.e(12277)]).then(i.bind(i, 844313)), ...s.map(d)]);
                        return n(e, t)
                    })().catch(e => {
                        throw r = null, e
                    }), r);
                return {
                    registerWallKind: (t, i) => {
                        e.has(t) ? g(`${t}: kind is already registered`) : e.set(t, i)
                    },
                    registerWall: (e, i, s) => {
                        let n = t.get(e);
                        void 0 === n && (n = new Map, t.set(e, n)), n.has(i) ? g(`${e}: "${i}" is already registered`) : n.set(i, s)
                    },
                    resolveWall: (e, i) => t.get(e) ? .get(i) ? ? null,
                    listWalls: e => [...t.get(e) ? .keys() ? ? []],
                    wallInterceptor: e => h(e),
                    openWall: (e, t, i = {}) => h(e).tryIntercept(t.feature) ? Promise.resolve({
                        shown: !1
                    }) : (async (e, t, i) => {
                        let s;
                        try {
                            s = await u()
                        } catch (i) {
                            return a.logError(`${e}: "${t.feature}" was not shown: ${(0,n.describeError)(i)}`), {
                                shown: !1
                            }
                        }
                        return s.open(e, t, i)
                    })(e, t, i),
                    registerWallList: e => {
                        null === r ? o.push(e) : g("a wall list is registered after the walls were loaded")
                    },
                    loadWalls: async () => {
                        await u()
                    }
                }
            }();

            function g(e) {
                a.logError(e)
            }
        },
        958179(e, t, i) {
            "use strict";
            i.d(t, {
                ONBOARDING_KIND: () => l,
                PAYWALL_KIND: () => s,
                REGWALL_KIND: () => n
            });
            const s = "paywall",
                n = "regwall",
                l = "onboarding"
        },
        197200(e, t, i) {
            "use strict";
            i.d(t, {
                NoteActionId: () => s
            });
            var s = function(e) {
                return e.Create = "Note.Create", e.Edit = "Note.Edit", e.Remove = "Note.Remove", e
            }({})
        },
        686991(e, t, i) {
            "use strict";
            i.d(t, {
                featureCheck: () => a
            });
            var s = i(173067),
                n = i(283947);

            function l(e, t, i) {
                return t.value || (0, n.enabled)(e, i)
            }

            function a(e, t, i) {
                switch (e) {
                    case s.ProductFeatures.SCREENER_INTERVALS:
                        return function(e, t) {
                            const i = (0, n.getConfig)(s.ProductFeatures.SCREENER_INTERVALS, t);
                            return !(!i || !i.interval) && i.interval.includes(e.interval)
                        }(t, i);
                    case s.ProductFeatures.SCREENER_AUTO_REFRESH:
                        return l(s.ProductFeatures.SCREENER_AUTO_REFRESH, t, i);
                    case s.ProductFeatures.ALERTS_NO_EXPIRATION:
                        return l(s.ProductFeatures.ALERTS_NO_EXPIRATION, t, i);
                    default:
                        return (0, n.enabled)(e, i)
                }
            }
        },
        799902(e, t, i) {
            "use strict";
            async function s(e) {
                const {
                    renderGoToTradingViewReferralDialog: t
                } = await Promise.all([i.e(75669), i.e(97941), i.e(91335), i.e(20127), i.e(3785), i.e(90647), i.e(99815), i.e(85125), i.e(63619), i.e(3225), i.e(20542), i.e(40110), i.e(50488), i.e(91951), i.e(19670), i.e(98143), i.e(73513), i.e(53881)]).then(i.bind(i, 584389));
                t(e)
            }
            i.d(t, {
                showGoToTradingViewReferralDialog: () => s
            })
        },
        970049(e, t, i) {
            "use strict";

            function s(e) {
                return e + "…"
            }
            i.d(t, {
                appendEllipsis: () => s
            })
        },
        478316(e, t, i) {
            "use strict";
            i.d(t, {
                formatByKey: () => n
            });
            const s = /{(\w+)}/g;

            function n(e, t) {
                return e.replace(s, (e, i) => void 0 !== t[i] ? t[i] : e)
            }
        },
        170119(e, t, i) {
            "use strict";
            i.d(t, {
                extractUtmParameters: () => l,
                withUtmParametersReplaced: () => a
            });
            const s = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

            function n(e) {
                const t = Math.min(e.length, e.indexOf("#") >>> 0),
                    i = Math.min(t, e.indexOf("?") >>> 0);
                return [e.slice(0, i), e.slice(i, t), e.slice(t)]
            }

            function l(e) {
                const t = n(String(e ? ? "")),
                    i = new URLSearchParams(t[1]),
                    l = {};
                for (const e of s) {
                    const t = i.get(e);
                    t && (l[e] = t)
                }
                return l
            }

            function a(e, t) {
                const i = n(String(e ? ? "")),
                    l = new URLSearchParams(i[1]);
                for (const e of s) t ? .[e] ? l.set(e, t[e]) : l.delete(e);
                const a = l.toString();
                return i[1] = a && "?" + a, i.join("")
            }
        },
        176195(e, t, i) {
            "use strict";
            i.d(t, {
                getTranslatedSymbolDescription: () => l
            });
            var s = i(93738);

            function n(e) {
                const t = `#${e}-symbol-description`,
                    n = s.t(t, void 0, i(258667));
                return n === t ? null : n
            }

            function l(e, t) {
                if (t.localizedDescriptionAllowed) {
                    if (void 0 !== e.pro_name) {
                        const t = n(e.pro_name);
                        if (null !== t) return t;
                        if (void 0 !== e.short_name) {
                            const t = n(e.short_name);
                            if (null !== t) return t
                        }
                    }
                    if (void 0 !== e.local_description && e.language === t.uiLanguage) return e.local_description
                }
                return e.description || ""
            }
        },
        139429(e, t, i) {
            "use strict";
            i.d(t, {
                isAdvancedEmojiInTitlesEnabled: () => l,
                setAdvancedEmojiInTitlesFlag: () => n
            });
            let s = !1;

            function n(e) {
                s = e
            }

            function l() {
                return s
            }
        },
        402005(e, t, i) {
            "use strict";
            i.d(t, {
                breakpoints: () => s,
                mobileFirstBreakpoints: () => n,
                mobileFirstLegacyBreakpoints: () => l
            });
            const s = {
                    desktop: 1 / 0,
                    desktopHd: 1919,
                    phone: 767,
                    "phone-vertical": 479,
                    tablet: 1019
                },
                n = {
                    base: 0,
                    "media-mf-phone-vertical": 320,
                    "media-mf-phone-landscape": 568,
                    "media-mf-tablet-vertical": 768,
                    "media-mf-tablet-landscape": 1024,
                    "media-mf-laptop": 1280,
                    "media-mf-desktop-medium": 1440,
                    "media-mf-desktop-large": 1920,
                    "media-mf-desktop-extra-large": 2560
                },
                l = {
                    "media-mf-legacy-phone-vertical": 330,
                    "media-mf-legacy-phone": 480,
                    "media-mf-legacy-notebook": 1020,
                    "media-mf-legacy-desktop-medium": 1480,
                    "media-mf-legacy-desktop": 1531
                }
        },
        880912(e, t, i) {
            "use strict";
            i.d(t, {
                globalCloseDelegate: () => s,
                globalCloseMenu: () => n
            });
            const s = new(i(722938).Delegate);

            function n() {
                s.fire()
            }
        },
        576103(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M15 5H6.5C5.67 5 5 5.67 5 6.5v15c0 .83.67 1.5 1.5 1.5h15c.83 0 1.5-.67 1.5-1.5V16h1v5.5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 4 21.5v-15A2.5 2.5 0 0 1 6.5 4H15v1Zm7.41-.3a2 2 0 0 0-2.82 0l-.94.95-7.5 7.5-1 1-.15.14V19h4.7l.15-.15 1-1 7.5-7.5.94-.94a2 2 0 0 0 0-2.82L22.41 4.7Zm-2.12.71a1 1 0 0 1 1.42 0l1.88 1.88a1 1 0 0 1 0 1.42l-.59.58-1.65-1.64L19.71 6l.58-.59Zm.36 2.94L22.29 10l-6.79 6.8-1.65-1.65-1.64-1.65L19 6.7l1.65 1.65Zm-7.5 7.5 1.64 1.65-.5.5H11v-3.3l.5-.5 1.65 1.65Z"/></svg>'
        },
        707839(e) {
            "use strict";
            e.exports = JSON.parse('{"en":"NASDAQ:AAPL","br":"BMFBOVESPA:IBOV","es":"BME:SAN","fr":"TVC:CAC40","id":"FX_IDC:USDIDR","in":"NSE:NIFTY","it":"MIL:JUVE","ja":"FX:JPN225","kr":"FX_IDC:USDKRW","pl":"FX_IDC:USDPLN","ru":"RUS:USDRUB_TOM","tr":"FX:USDTRY","uk":"LSE:LAND"}')
        }
    }
]);