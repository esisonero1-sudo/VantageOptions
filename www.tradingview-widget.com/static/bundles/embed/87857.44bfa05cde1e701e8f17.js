"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [87857], {
        922157(e, t, s) {
            s.d(t, {
                buildCompareSplitTitle: () => y,
                buildOverlaySplitTitle: () => h
            });
            var i = s(762304),
                r = s(341456),
                n = s(938538),
                l = s(303050),
                o = s(839065);
            const a = (0, i.isFeaturesetEnabled)("force_exchange_as_title"),
                u = (0, i.isFeaturesetEnabled)("hide_unresolved_symbols_in_legend");

            function d(e, t) {
                return null === e || t ? null : (0, l.getLegendExchange)(e)
            }

            function c(e, t) {
                return null === t ? u ? "" : (s = e.symbol(), e.model().symbolAliasService() ? .getAliasByProName(s) ? .aliasName ? ? s) : e.model().symbolAliasService() ? .getAliasByProName(t.pro_name) ? .aliasName ? ? t.name;
                var s
            }

            function y(e, t) {
                const s = e.symbolInfo(),
                    i = {
                        metric: (0, o.symbolMetricTitle)(e.model(), s) ? ? void 0,
                        listedExchange: d(s, t) ? ? void 0,
                        priceSource: void 0
                    },
                    l = function(e, t) {
                        if (null === t) return u ? "" : e.symbol();
                        const s = (0, r.getSymbolListedExchange)(t);
                        return a && void 0 !== s ? s : t.name
                    }(e, s),
                    c = s ? (0, r.getSymbolListedExchange)(s) : void 0;
                if (a && void 0 !== c) return {
                    title: l,
                    ...i
                };
                if (null === s) return {
                    title: l,
                    ...i
                };
                const y = e.model().mainSeries().symbolTextSourceProxyProperty().value();
                return { ...(0, n.resolveSymbolTitleParts)(y, s, l),
                    ...i
                }
            }

            function h(e, t) {
                const s = e.symbolInfo(),
                    i = {
                        metric: (0, o.symbolMetricTitle)(e.model(), s) ? ? void 0,
                        listedExchange: d(s, t) ? ? void 0,
                        priceSource: void 0
                    },
                    r = c(e, s);
                const l = e.aliasSymbolInfo();
                if (null === l) return {
                    title: r,
                    ...i
                };
                const a = e.model().mainSeries().symbolTextSourceProxyProperty().value();
                return { ...(0, n.resolveSymbolTitleParts)(a, l, r),
                    ...i
                }
            }
        },
        274757(e, t, s) {
            function i(e, t, s) {
                let i = e[`${t}#${s}`] || null;
                return null === i && (i = e[t] || null), null === i && Object.keys(e).forEach(s => {
                    null === i && s.startsWith(`${t}#`) && (i = e[s] || null)
                }), i
            }
            s.d(t, {
                getObsoleteIdeaSymbolInfo: () => i
            })
        },
        465353(e, t, s) {
            s.d(t, {
                tickCalculationTitle: () => n,
                tickCalculationUndoText: () => l
            });
            var i = s(93738),
                r = s(862249);
            const n = i.t(null, {
                    context: "Volume footprint input"
                }, s(147180)),
                l = new r.TranslatedString("change tick-based calculation", i.t(null, {
                    context: "undo command text for volume footprint input"
                }, s(995441)))
        },
        642032(e, t, s) {
            s.d(t, {
                createTickCalculationSupportedWV: () => h,
                enableTickCalculationOrGoPro: () => p,
                isTickCalculationFallbackRequired: () => b,
                isTickCalculationIncludedInPlan: () => m,
                isTickCalculationSupported: () => y,
                isTickCalculationVisible: () => u,
                isTickDataAvailableForResolution: () => c,
                isTickDataAvailableForSymbol: () => d,
                showTickCalculationPaywallIfNotIncluded: () => S
            });
            var i = s(122626),
                r = s(153855),
                n = s(415376),
                l = s(591710),
                o = s(173067),
                a = s(283947);

            function u() {
                return (0, r.isFeatureEnabled)("volume_footprint_tick_data")
            }

            function d(e) {
                return Boolean(e ? .["is-tickbars-available"])
            }

            function c(e) {
                return !e.isDWM() || e.isDays() && 1 === e.multiplier()
            }

            function y(e, t) {
                return d(t) && c(e)
            }

            function h(e) {
                return (0, i.combine)(y, e.intervalObj().weakReference(), e.symbolInfoWV().weakReference())
            }

            function m() {
                return (0, a.enabled)(o.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }

            function b(e) {
                return e.readOnly() && !e.isSnapshot() && u() && !m()
            }

            function p(e) {
                m() ? e() : (0, n.runOrGoPro)(l.PAYWALL_VOLUME_FOOTPRINT_TICK_DATA, e, o.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }

            function S() {
                u() && (0,
                    n.runOrGoProWithoutSync)(l.PAYWALL_VOLUME_FOOTPRINT_TICK_DATA, () => {}, o.ProductFeatures.VOLUME_FOOTPRINT_TICK_DATA)
            }
        },
        478949(e, t, s) {
            s.d(t, {
                StudyCompare: () => z
            });
            var i = s(826408),
                r = s(461165),
                n = s(762304),
                l = s(274757),
                o = s(717928),
                a = s(299594),
                u = s(122626),
                d = s(341456),
                c = s(135948),
                y = s(761225),
                h = s(292676),
                m = s(657673),
                b = s(922157),
                p = s(722562),
                S = s(556403),
                _ = s(904284),
                v = s(600535),
                I = s(712072),
                g = s(269043),
                C = s(486770);
            const f = (0, n.isFeaturesetEnabled)("force_exchange_as_title");
            class T extends I.PriceAxisView {
                _updateRendererData(e, t, s) {
                    e.visible = !1, t.visible = !1;
                    const r = this._studyCompare.priceScale(),
                        n = this._studyCompare.lastValueData(this._data.plotName, !1);
                    if (n.noData || null === r || r.isEmpty()) return;
                    const l = this._studyCompare.model(),
                        o = l.timeScale().visibleBarsStrictRange(),
                        a = l.mainSeries().bars().lastIndex();
                    if (null === o || null === a) return;
                    const u = (0, C.resetTransparency)(n.color);
                    if (a <= o.lastBar()) s.background = u, s.textColor = this.generateTextColor(s.background), s.borderColor = void 0, e.borderVisible = !1, t.borderVisible = !1;
                    else {
                        const r = l.backgroundColorAtYPercentFromTop(n.coordinate / (0, i.ensureNotNull)(l.paneForSource(this._studyCompare)).height());
                        s.background = r, s.textColor = u, s.borderColor = s.textColor, e.borderVisible = !0, t.borderVisible = !0
                    }
                    s.coordinate = n.coordinate;
                    const d = l.properties().childs().scalesProperties.childs();
                    d.showSeriesLastValue.value() && (e.text = (0, g.getCurrentModePriceText)(r, n), d.seriesLastValueMode.value() !== v.PriceAxisLastValueMode.LastPriceAndPercentageValue ? e.secondLine = "" : e.secondLine = (0, g.getOppositeModePriceText)(r, n), e.visible = !0), t.text = "", d.showSymbolLabels.value() && (t.text = this._paneText(), t.visible = t.text.length > 0), e.selectedMarkColor = l.selection().isSelected(this._studyCompare) ? u : void 0
                }
                _paneText() {
                    let e = "";
                    const t = this._studyCompare.symbolInfo();
                    return f ? e = (0, d.displayedSymbolExchange)(t) : this._studyCompare.model().properties().childs().scalesProperties.childs().showSymbolLabels.value() && (e = (0, y.displayedSymbolName)(t)), e
                }
                constructor(e, t) {
                    super(), this._studyCompare = e, this._data = t
                }
            }
            var P = s(93738),
                O = s(499344),
                V = s(654823),
                D = s(729623),
                w = s(756067),
                A = s(739643),
                x = s(478243),
                L = s(546798);
            const E = w.isAnyMobile;
            class U extends V.StudyValuesProvider {
                getValues(e) {
                    return (0, x.isNumber)(e) || (this._showLastPriceAndChangeOnly() ? e = this._study.data().lastIndex() : (e = this._model.crosshairSource().appliedIndex(), (0, x.isNumber)(e) || (e = this._study.data().lastIndex()))), super.getValues(e)
                }
                _hideValues() {
                    return !1
                }
                _showLastPriceAndChangeOnly() {
                    return E && (null === this._model.crosshairSource().pane || (0, A.isLineToolName)(D.tool.value()) || null !== this._model.lineBeingEdited())
                }
                constructor(e, t) {
                    super(e, t), this._emptyValues[0].title = e.guiPlotName(L.TitleDisplayTarget.StatusLine, "")
                }
            }
            class k extends O.StudyDataWindowView {
                _hideValues() {
                    return !1
                }
                _createValuesProvider(e, t) {
                    return new U(e, t)
                }
                constructor(e, t) {
                    super(e, t), this._studyCompare = e
                }
            }
            var F = s(393614),
                R = s(61664);
            class M extends k {
                areValuesVisible() {
                    return this._showSeriesOHLC.value()
                }
                destroy() {
                    this._showSeriesOHLC.unsubscribeAll(this)
                }
                additional() {
                    return this._invalidated && (this._updateImpl(),
                        this._invalidated = !1), this._additional
                }
                _updateImpl() {
                    {
                        const e = (0, R.getDataVendorString)(this._studyCompare.symbolInfo());
                        this._additional = e ? P.t(null, void 0, s(367538)) + " " + e : null
                    }
                    super._updateImpl()
                }
                constructor(e, t) {
                    super(e, t), this._additional = null, this._showSeriesOHLC = t.properties().childs().paneProperties.childs().legendProperties.childs().showSeriesOHLC, this._showSeriesOHLC.subscribe(this, () => this.update((0, F.sourceChangeEvent)(e.id())))
                }
            }
            var N = s(916031),
                H = s(82750),
                W = s(735931);
            class B extends W.StudyStatusProvider {
                getSplitTitle() {
                    return (0, b.buildCompareSplitTitle)(this._titleSource, !1)
                }
                text() {
                    return this._source.isActualInterval() ? this._source.isFailed() ? `${this._source.title(L.TitleDisplayTarget.StatusLine,!0,void 0,!1,!1)}: ${this.sourceStatusText()}` : `${this._source.title(L.TitleDisplayTarget.StatusLine,!0,void 0,!1,!1)} ${this.sourceStatusText()}` : this._source.title(L.TitleDisplayTarget.StatusLine, !0, void 0, !1, !1)
                }
                constructor(e) {
                    super(e), this._titleSource = e
                }
            }
            var K = s(938284),
                $ = s(652620),
                j = s(802774),
                G = s(85063),
                Y = s(840425),
                Q = s(921679);
            const q = !(0, n.isFeaturesetEnabled)("hide_study_compare_legend_item");
            class z extends a.Study {
                destroy() {
                    this._model.mainSeries().onIntervalChanged().unsubscribeAll(this), this._currencyUnitSourceSymbolInfo.destroy(), super.destroy()
                }
                properties() {
                    return this._properties
                }
                symbolParams() {
                    return (0, K.symbolParams)(this)
                }
                compareSymbolParams(e) {
                    return (0, K.compareSymbolParams)(this, e, this._model.unitConversionEnabled(), this._model.metricConversionEnabled())
                }
                async setSymbolParams(e) {
                    this._setSymbolCurrencyUnitInternal(e)
                }
                symbol() {
                    return this.properties().childs().inputs.childs().symbol.value()
                }
                symbolOrAlias() {
                    return this.symbol()
                }
                symbolChanged() {
                    return this.properties().childs().inputs.childs().symbol
                }
                onSymbolIntervalChanged() {
                    return this.symbolChanged()
                }
                setSymbol(e) {
                    this.setSymbolParams({
                        symbol: e
                    })
                }
                symbolInfo() {
                    if (!this._resolvedSymbols) return null;
                    const e = this.symbol();
                    if (!e) return null;
                    let t;
                    return t = this._model.isSnapshot() ? this._resolvedSymbols.___snapshot || null : this._resolvedSymbols[this._getSymbolForResolve(e)] || null, this._model.isSnapshot() && null === t && (t = (0, l.getObsoleteIdeaSymbolInfo)(this._resolvedSymbols, e, this.currency()), null !== t && (this._resolvedSymbols.___snapshot = t)), t
                }
                symbolInfoWV() {
                    return this._currencyUnitSourceSymbolInfo.readonly()
                }
                aliasSymbolInfo() {
                    return this.symbolInfo()
                }
                symbolResolved() {
                    return this.symbolsResolved()
                }
                symbolResolvingActive() {
                    return this._symbolResolvingActive
                }
                symbolHibernated() {
                    return this._symbolHibernated
                }
                isVisible() {
                    const e = super.isVisible();
                    return this._symbolHibernated.setValue(!e), e
                }
                symbolSameAsCurrent(e) {
                    return (0, K.symbolSameAsCurrent)(e, this.symbolInfo())
                }
                symbolSameAsResolved(e) {
                    return (0, $.symbolSameAsResolved)(e, this._lastResolvedSymbolSource, this.symbol())
                }
                currency() {
                    return this.properties().childs().currencyId.value() || null
                }
                setCurrency(e) {
                    this.setSymbolParams({
                        currency: e
                    })
                }
                unit() {
                    return this.properties().childs().unitId.value() || null
                }
                setUnit(e) {
                    this.setSymbolParams({
                        unit: e
                    })
                }
                setMetric(e) {
                    this.setSymbolParams({
                        metric: e
                    })
                }
                style() {
                    return j.ChartStyle.Line
                }
                setStyle(e) {}
                interval() {
                    return this._model.mainSeries().interval()
                }
                setInterval(e) {}
                valueAt(e, t) {
                    return this.data().search(e) ? .value[1] ? ? null
                }
                state(e, t) {
                    const s = super.state(e, t);
                    this._model.unitConversionEnabled() || delete s.state.unitId;
                    const r = this.symbol();
                    return s.state.inputs.symbol = (0, y.symbolToSaveInState)(this.symbolInfo() ? ? this._model.chartApi().lastSymbolResolveInfo(r), r), e && ((0, i.ensureDefined)(s.data).symbols = {
                        ___snapshot: this.symbolInfo() || void 0
                    }), s
                }
                symbolTitle(e, t, s) {
                    return this.title(e, !0, {}, !1, t)
                }
                titleInParts(e, t, s, i, r) {
                    const n = this._titleInParts(e, t, s, i, r);
                    return [
                        [n[0], ...n[1] ? ? []].join(", ")
                    ]
                }
                statusView() {
                    return q ? super.statusView() : null
                }
                guiPlotName(e, t) {
                    return this.properties().childs().inputs.childs().symbol.value()
                }
                canOverrideMinTick() {
                    return !0
                }
                canBeHiddenByGlobalFlag() {
                    return !1
                }
                legendValuesProvider() {
                    return new U(this, this.model())
                }
                statusProvider(e) {
                    return new B(this)
                }
                measureUnitId() {
                    return (0, y.measureUnitId)(this.symbolInfo())
                }
                getSymbolString(e) {
                    return void 0 === e && (e = this._getSymbolForApi(this.symbol())), (0, S.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject(e), !0)
                }
                getSymbolStringForPriceSource() {
                    return this.getSymbolString()
                }
                _checkIntradayRestricted() {
                    return !0
                }
                _titleDependsOnSymbolTextSource() {
                    return super._titleDependsOnSymbolTextSource() || true
                }
                _getSymbolSource() {
                    return this
                }
                _createPriceAxisView(e) {
                    return new T(this, {
                        plotName: "compare"
                    })
                }
                _createViews() {
                    this._legendView || (this._legendView = new M(this, this._model)), this._dataWindowView || (this._dataWindowView = new k(this, this._model)), this._statusView || (this._statusView = new N.StudyStatusView(this)), super._createViews()
                }
                _onUnitChanged() {
                    (0, o.currencyUnitVisibilityProperty)().value() !== G.VisibilityType.AlwaysOff && this._model.fullUpdate(), this._model.unitConversionEnabled() && this.isStarted() && this._tryChangeInputs(), this._unitChanged.fire()
                }
                _getSymbolObject(e) {
                    const t = super._getSymbolObject(e),
                        s = this.currency();
                    null !== s && (t["currency-id"] = s);
                    const i = this.unit();
                    return this._model.unitConversionEnabled() && null !== i && (t["unit-id"] = i), t
                }
                _onSymbolResolvingStart(e, t) {
                    this._lastResolvedSymbolSource = t, super._onSymbolResolvingStart(e, t), this._symbolResolvingActive.setValue(!0)
                }
                _onSymbolError() {
                    super._onSymbolError(), this._symbolResolvingActive.setValue(!1)
                }
                _onSymbolResolved(e, t, s) {
                    super._onSymbolResolved(e, t, s), this._recreatePriceFormattingDependencies();
                    const i = t === this.symbol() ? (0, h.extractSymbolNameFromSymbolInfo)(s, this.symbol()) : null,
                        r = (0, d.symbolCurrency)(s),
                        n = (0, y.symbolUnit)(s, this._model.unitConversionEnabled());
                    this._setSymbolCurrencyUnitInternal({
                        symbol: i ? ? void 0,
                        currency: r,
                        unit: n
                    }, s), (0, m.resetConversionIfRestricted)(this, s, this._model), this._symbolResolvingActive.setValue(!1)
                }
                async _changeInputsImpl(e, t) {
                    await super._changeInputsImpl(e, t), this._realignLineToolsIfParamsChanged()
                }
                _createStudyOnServer() {
                    const e = super._createStudyOnServer();
                    return this._realignLineToolsIfParamsChanged(), e
                }
                _tryCreateFormatter() {
                    H.customFormatters ? .priceFormatterFactory ? .(this.symbolInfo(), this.properties().childs().minTick.value());
                    return (0, c.createSeriesFormatter)(this.symbolInfo(), this.properties().childs().minTick.value())
                }
                _tryCreateDefaultFormatter() {
                    return (0, c.createSeriesFormatter)(this.symbolInfo(), "default")
                }
                _titleInParts(e, t, s, i, r) {
                    return (0, _.splitTitleToTitleParts)((0, b.buildCompareSplitTitle)(this, r))
                }
                _skipHistogramBaseOnAutoScale() {
                    return !0
                }
                _initCurrencyMetaData() {
                    (0, u.combine)(e => {
                        const t = (0, d.symbolCurrency)(e);
                        null !== e && null !== t ? this._currencyMetaData.setValue({
                            originalCurrency: (0, d.symbolOriginalCurrency)(e),
                            currentCurrency: t,
                            baseCurrency: (0, y.symbolBaseCurrency)(e),
                            isCurrencyConvertible: (0, y.symbolCurrencyConvertible)(e),
                            isConvertedToOtherCurrency: (0, d.isConvertedToOtherCurrency)(e),
                            currencyOriginName: (0, y.proSymbol)(e, this.symbol())
                        }) : this._currencyMetaData.setValue(null)
                    }, this._symbolSourceSymbolInfo.weakReference())
                }
                _initUnitMetaData() {
                    (0, u.combine)((e, t) => {
                        const s = this._model,
                            i = (0, y.symbolUnit)(e, s.unitConversionEnabled());
                        null !== e && null !== i && null !== t ? this._unitMetaData.setValue({
                            unitOriginName: (0, y.proSymbol)(e, this.symbol()),
                            convertibleGroups: (0, Q.unitConvertibleGroups)(e, i, t),
                            isConvertedToOtherUnit: (0, y.isConvertedToOtherUnit)(e, s.unitConversionEnabled()),
                            originalUnit: (0, y.symbolOriginalUnit)(e, s.unitConversionEnabled()),
                            currentUnit: i
                        }) : this._unitMetaData.setValue(null)
                    }, this._symbolSourceSymbolInfo.weakReference(), this._availableUnits.weakReference())
                }
                _setSymbolCurrencyUnitInternal(e, t) {
                    const {
                        symbol: s,
                        currency: i,
                        unit: r
                    } = e, n = this.properties().childs(), l = n.inputs.childs().symbol.value(), o = n.currencyId.value(), a = n.unitId.value();
                    if (void 0 !== s && n.inputs.childs().symbol.setValueSilently(s), void 0 !== i && n.currencyId.setValueSilently(i), void 0 !== r && n.unitId.setValueSilently(r), t) this._resolvedSymbolsByInput[this.symbol()] = t, this._resolvedSymbols[this._getSymbolForResolve(this.symbol())] = t, this._realignToolsLastParams = null;
                    else {
                        const e = this.symbolInfo();
                        null !== e && (n.currencyId.setValueSilently((0, d.symbolCurrency)(e)), n.unitId.setValueSilently((0, y.symbolUnit)(e, this._model.unitConversionEnabled())), this._currencyUnitSourceSymbolInfo.setValue(e))
                    }
                    n.inputs.childs().symbol.value() !== l && n.inputs.childs().symbol.fireChanged(), n.currencyId.value() !== o && n.currencyId.fireChanged(), n.unitId.value() !== a && n.unitId.fireChanged(), this._realignLineToolsIfParamsChanged()
                }
                _realignLineToolsIfParamsChanged() {
                    let e = null === this._realignToolsLastParams;
                    if (null !== this._realignToolsLastParams) {
                        const t = this.compareSymbolParams(this._realignToolsLastParams);
                        e = t.symbolChanged || t.intervalChanged || t.currencyChanged || t.unitChanged
                    }
                    e && (this._model.realignLineTools(this), this._realignToolsLastParams = this.symbolParams())
                }
                constructor(e) {
                    var t;
                    super({ ...e,
                            properties: (t = e.properties, t.hasChild("currencyId") || t.addChild("currencyId", new p.Property(null)), t.hasChild("unitId") || t.addChild("unitId", new p.Property(null)), t.addExcludedKey("currencyId", Y.PropertyKeyType.DefaultsKey), t.addExcludedKey("unitId", Y.PropertyKeyType.DefaultsKey), t)
                        }),
                        this._realignToolsLastParams = null, this._lastResolvedSymbolSource = "";
                    const {
                        model: s
                    } = e;
                    this.properties().childs().minTick.subscribe(null, () => this._recreatePriceFormattingDependencies()), this.properties().childs().minTick.subscribe(null, () => this._model.fullUpdate()), this.properties().childs().currencyId.subscribe(this, this._onCurrencyChanged), this.properties().childs().unitId.subscribe(this, this._onUnitChanged), this._symbolResolvingActive = new r.WatchedValue(!1), this._symbolHibernated = new r.WatchedValue(!1), s.mainSeries().onIntervalChanged().subscribe(this, () => s.realignLineTools(this));
                    const i = () => this._currencyUnitSourceSymbolInfo.setValue(this.symbolInfo());
                    this.symbolResolved().subscribe(this, i), this.onStatusChanged().subscribe(this, i), i(), this._isCurrencyOrigin.setValue(!0), this._isUnitOrigin.setValue(!0)
                }
            }
        },
        904284(e, t, s) {
            function i(e) {
                return [
                    [e.title, e.description].filter(e => !!e).join(", "), [e.metric, e.listedExchange, e.priceSource].filter(e => void 0 !== e)
                ]
            }
            s.d(t, {
                splitTitleToTitleParts: () => i
            })
        },
        591710(e, t, s) {
            s.d(t, {
                PAYWALL_VOLUME_FOOTPRINT_TICK_DATA: () => i
            });
            const i = (0, s(39883).createPaywallDescriptor)("volumeFootprintTickData")
        },
        509818(e, t, s) {
            s.d(t, {
                MetaInfoHelper: () => d
            });
            var i = s(826408),
                r = s(48580),
                n = s(478243),
                l = s(110464),
                o = s(238182),
                a = s(522257);
            const u = (0, r.getLogger)("MetaInfoHelper");
            class d {
                hasUserEditableInputs() {
                    return this._metaInfo.inputs.some(l.userEditableInputFilter)
                }
                getUserEditableInputs() {
                    return this._metaInfo.inputs.filter(l.userEditableInputFilter)
                }
                hasUserEditableProperties() {
                    return o.StudyMetaInfo.isScriptStrategy(this._metaInfo)
                }
                hasUserEditableStyles(e) {
                    const t = this._metaInfo;
                    return t.plots.length > 0 || void 0 !== t.bands || void 0 !== t.filledAreas || e(t.shortId) || o.StudyMetaInfo.isScriptStrategy(this._metaInfo) || Object.values(t.graphics).some(e => void 0 !== e)
                }
                getUserEditablePlots() {
                    const e = new Set,
                        t = this._metaInfo;
                    return t.plots.filter(s => {
                        if ((0, a.isColorerPlot)(s) || (0, a.isTextColorerPlot)(s) || (0, a.isDataOffsetPlot)(s) || (0, a.isOhlcColorerPlot)(s) || (0, a.isAlertConditionPlot)(s) || (0, a.isDataPlot)(s)) return !1;
                        if ((0, a.isOhlcPlot)(s)) {
                            const r = s.target;
                            if (e.has(r)) return !1;
                            e.add(r);
                            const n = (0, i.ensureDefined)(t.ohlcPlots);
                            return !(0, i.ensureDefined)(n[r]).isHidden
                        } {
                            const e = t.styles ? t.styles[s.id] : void 0;
                            return void 0 === e || !e.isHidden
                        }
                    })
                }
                hasUserEditableOptions(e) {
                    return this.hasUserEditableInputs() || this.hasUserEditableProperties() || this.hasUserEditableStyles(e)
                }
                getStrategyProperties() {
                    const e = this._metaInfo,
                        t = e.inputs.filter(l.isStrategyInput),
                        s = { ...c
                        };
                    for (const i of t) {
                        const t = i.internalID;
                        s[t] = i, c.hasOwnProperty(t) || u.logWarn(`Unknown strategy input internal id ${t} in ${e.fullId}`)
                    }
                    return (0, n.clone)(s)
                }
                constructor(e) {
                    this._metaInfo = e
                }
            }
            const c = {
                [l.StudyStrategyInputInternalID.Currency]: void 0,
                [l.StudyStrategyInputInternalID.BacktestFillLimitsAssumtion]: void 0,
                [l.StudyStrategyInputInternalID.CalcOnEveryTick]: void 0,
                [l.StudyStrategyInputInternalID.CalcOnOrderFills]: void 0,
                [l.StudyStrategyInputInternalID.CalcOnHistoryBar]: void 0,
                [l.StudyStrategyInputInternalID.ComissionValue]: void 0,
                [l.StudyStrategyInputInternalID.ComissionType]: void 0,
                [l.StudyStrategyInputInternalID.InitialCapital]: void 0,
                [l.StudyStrategyInputInternalID.Pyramiding]: void 0,
                [l.StudyStrategyInputInternalID.Slippage]: void 0,
                [l.StudyStrategyInputInternalID.DefaultQTYType]: void 0,
                [l.StudyStrategyInputInternalID.DefaultQTYValue]: void 0,
                [l.StudyStrategyInputInternalID.MarginLong]: void 0,
                [l.StudyStrategyInputInternalID.MarginShort]: void 0,
                [l.StudyStrategyInputInternalID.BarDetalization]: void 0,
                [l.StudyStrategyInputInternalID.ProcessOrdersOnClose]: void 0,
                [l.StudyStrategyInputInternalID.FillOrdersOnStandardOHLC]: void 0
            }
        }
    }
]);