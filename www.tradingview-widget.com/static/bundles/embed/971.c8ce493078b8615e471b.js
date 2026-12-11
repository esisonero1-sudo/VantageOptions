"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [971], {
        300971(e, t, i) {
            i.r(t), i.d(t, {
                VolumeFootprintStudy: () => C,
                createVolumeFootprintStudy: () => T
            });
            var o = i(393614),
                r = i(305919),
                n = i(29197),
                l = i(904187),
                a = i(299594),
                s = i(608996),
                u = i(642032),
                d = i(461165),
                p = i(737371),
                c = i(377904),
                m = i(953716),
                h = i(736615),
                S = i(119855),
                g = i(913853),
                v = i(709710),
                w = i(744400),
                V = i(485540);
            const y = {
                positiveDeltaColor: (0, m.getHexColorByName)("color-minty-green-500"),
                negativeDeltaColor: (0, m.getHexColorByName)("color-ripe-red-500")
            };
            class f extends v.SummaryPaneView {
                _cutOffLastColumn() {
                    return !0
                }
                _getDataSourceForSummary() {
                    return this._model.dataSourceForId(w.volumeFootpringSummaryDataSourceId)
                }
                _getSummaryColumnRendererData(e, t) {
                    const i = this._study.graphics(),
                        o = this._model.timeScale(),
                        r = this._study.firstValue(),
                        n = this._study.priceScale();
                    if (null === r || null === n) return null;
                    const l = this._study,
                        a = l.openInterestSupported(),
                        s = l.extendedOpenInterestSupported(),
                        u = this._model.mainSeries().properties().childs().volFootprintStyle.childs(),
                        d = u.type.value(),
                        m = u.extendedSummary.childs().blockInfo.childs(),
                        v = (0, h.getVolumeFormatter)((0, V.volumeFootprintVolumePrecision)(this._model.mainSeries())),
                        w = this._model.mainSeries().formatter(),
                        f = e => w.format(e),
                        b = d === c.VolumeFootprintTypeValues.BuyAndSell || d === c.VolumeFootprintTypeValues.Ladder;
                    let _;
                    if (b) {
                        const t = o.barBorders(0),
                            i = o.barBorders(1),
                            r = (0, g.rightColumnAreaLeftRight)(t, e),
                            n = (0, g.leftColumnAreaLeftRight)(i, e);
                        _ = Math.round((n.left - r.right) / 2)
                    } else _ = 0;
                    const x = o.barSpacing(),
                        F = new S.LogicalRange(t.left() - 5, t.right() + 5),
                        I = [];
                    let D;
                    return i.footprints().forEach(t => {
                        t.forEach(t => {
                            if (!F.contains(t.index)) return;
                            const i = t.summary,
                                r = (0, p.default)(t.levels.map(e => e.sellVolume)),
                                n = (0, p.default)(t.levels.map(e => e.buyVolume)),
                                l = n + r,
                                d = [];
                            if (m.volume.childs().visible.value() && d.push({
                                    text: v.format(l)
                                }), m.volumePercentage.childs().visible.value() && d.push({
                                    text: void 0 !== D ? f((l - D) / D * 100) : "—"
                                }), m.buyVolume.childs().visible.value() && d.push({
                                    text: v.format(n)
                                }), m.buyVolumePercentage.childs().visible.value() && d.push({
                                    text: f(n / l * 100)
                                }), m.sellVolume.childs().visible.value() && d.push({
                                    text: v.format(r)
                                }), m.sellVolumePercentage.childs().visible.value() && d.push({
                                    text: f(r / l * 100)
                                }), m.delta.childs().visible.value()) {
                                const e = n - r;
                                d.push({
                                    text: f(e),
                                    backgroundColor: e >= 0 ? y.positiveDeltaColor : y.negativeDeltaColor
                                })
                            }
                            if (m.deltaPercentage.childs().visible.value()) {
                                const e = (n - r) / l * 100;
                                d.push({
                                    text: f(e),
                                    backgroundColor: e >= 0 ? y.positiveDeltaColor : y.negativeDeltaColor
                                })
                            }
                            if (m.minDelta.childs().visible.value() && (i ? d.push({
                                    text: f(i.minDelta),
                                    backgroundColor: i.minDelta >= 0 ? y.positiveDeltaColor : y.negativeDeltaColor
                                }) : d.push({
                                    text: "—"
                                })), m.maxDelta.childs().visible.value() && (i ? d.push({
                                    text: f(i.maxDelta),
                                    backgroundColor: i.maxDelta >= 0 ? y.positiveDeltaColor : y.negativeDeltaColor
                                }) : d.push({
                                    text: "—"
                                })), m.sessionCVD.childs().visible.value() && d.push({
                                    text: i ? v.format(i.sessionCVD) : "—"
                                }), m.pocPrice.childs().visible.value() && d.push({
                                    text: f(t.poc)
                                }), m.hlRange.childs().visible.value() && d.push({
                                    text: i ? .highLowRange ? f(i.highLowRange) : "—"
                                }), a) {
                                u.extendedSummary.childs().openInterestBlockInfo.childs().openInterest.childs().visible.value() && d.push({
                                    text: i ? .openInterestHigh ? f(i.openInterestHigh) : "—"
                                })
                            }
                            if (s) {
                                const e = u.extendedSummary.childs().extendedOpenInterestBlockInfo.childs();
                                e.openInterestHigh.childs().visible.value() && d.push({
                                    text: i ? .openInterestHigh ? f(i.openInterestHigh) : "—"
                                }), e.openInterestLow.childs().visible.value() && d.push({
                                    text: i ? .openInterestLow ? f(i.openInterestLow) : "—"
                                })
                            }
                            const c = (t => {
                                const i = o.barBorders(t);
                                return b ? (0, g.summaryArea2ColumnsLeftRight)(i, e) : {
                                    left: i.center * e.horizontalPixelRatio,
                                    right: (i.center + x) * e.horizontalPixelRatio
                                }
                            })(t.index);
                            I.push({
                                left: c.left - _,
                                right: c.right + _,
                                rows: d
                            }), D = l
                        })
                    }), I
                }
                constructor(e, t) {
                    super(e, t)
                }
            }
            var b = i(826408),
                _ = i(616718),
                x = i(600776);
            class F extends _.SummaryWidgetSideAreaView {
                _getDataSourceForSummary() {
                    return this._model.dataSourceForId(w.volumeFootpringSummaryDataSourceId)
                }
                _visibleTitles() {
                    const e = [],
                        t = (0, b.ensureNotNull)(this._getDataSourceForSummary()),
                        i = this._model.mainSeries().properties().childs().volFootprintStyle.childs().extendedSummary.childs();
                    return e.push(...x.baseVolumeFootprintRowTitles.filter(e => i.blockInfo.childs()[e.propName].childs().visible.value()).map(e => e.translatedString.translatedText())), t.openInterestSupported() && e.push(...x.openInterestVolumeFootprintRowTitles.filter(e => i.openInterestBlockInfo.childs()[e.propName].childs().visible.value()).map(e => e.translatedString.translatedText())), t.extendedOpenInterestSupported() && e.push(...x.extendedOpenInterestVolumeFootprintRowTitles.filter(e => i.extendedOpenInterestBlockInfo.childs()[e.propName].childs().visible.value()).map(e => e.translatedString.translatedText())), e
                }
            }
            var I = i(876585);

            function D(e) {
                return !0 !== e.tickData || (0, u.isTickCalculationVisible)() ? e : { ...e,
                    tickData: !1
                }
            }
            class C extends a.Study {
                destroy() {
                    this._model.mainSeries().quotesProvider().quotesUpdate().unsubscribeAll(this), this._volumeSideMethod.setValue(null), this._incompleteData.setValue(!1), super.destroy()
                }
                inputsForAlertState() {
                    return D(super.inputsForAlertState())
                }
                rowSize() {
                    return this._rowSize
                }
                volumeSideMethod() {
                    return this._volumeSideMethod.readonly()
                }
                incompleteData() {
                    return this._incompleteData.readonly()
                }
                openInterestSupported() {
                    const e = this._model.mainSeries().symbolInfo();
                    return null !== e && (0, s.isFutures)(e.type) && !(0, s.hasCryptoTypespec)(e.typespecs)
                }
                extendedOpenInterestSupported() {
                    const e = this._model.mainSeries().symbolInfo();
                    return null !== e && ((0, s.isFutures)(e.type) || "swap" === e.type) && (0, s.hasCryptoTypespec)(e.typespecs)
                }
                paneViews(e) {
                    return this._chartStyleMode ? e !== this._model.mainPane() ? [this._summaryPaneView] : this._paneViews : super.paneViews(e)
                }
                chartFloatingTooltipView() {
                    return null
                }
                chartFloatingTooltipValuesProvider() {
                    return null
                }
                updateAllViews(e) {
                    super.updateAllViews(e), this._summaryPaneView.update(), this._widgetSideAreaView.update()
                }
                widgetSideAreaViews(e) {
                    const t = this._model.mainSeries().priceScale();
                    if (!t) return null;
                    const i = this._model.mainPane();
                    if (!i) return null;
                    const o = i.priceScalePosition(t);
                    return this._chartStyleMode && e === o ? [this._widgetSideAreaView] : null
                }
                priceScale() {
                    return this._chartStyleMode ? this._model.mainSeries().priceScale() : super.priceScale()
                }
                firstValue() {
                    return this._model.mainSeries().firstValue()
                }
                stateCustomFields() {
                    return {
                        rowSize: this._rowSize
                    }
                }
                restoreStateCustomFields(e) {
                    this._rowSize = e.rowSize ? ? this._rowSize
                }
                _apiInputs() {
                    return D(super._apiInputs())
                }
                _fillPrecalculatedAutoscaleInfo(e) {
                    const t = (0, a.emptyPrecalculatedAutoscaleInfo)(),
                        i = this._rowSize;
                    if (null === i) return t;
                    const {
                        startTimePoint: o,
                        endTimePoint: r
                    } = e, n = this.model().mainSeries().bars().minMaxOnRange(o, r, [{
                        name: "low",
                        offset: 0
                    }, {
                        name: "high",
                        offset: 0
                    }]);
                    if (!n) return t;
                    const {
                        min: l,
                        max: s
                    } = n;
                    let u = Math.floor(l / i) * i;
                    if (this.model().mainSeries().properties().childs().volFootprintStyle.childs().showSummary.value()) {
                        const e = this.model().timeScale().barSpacing(),
                            t = this.model().mainSeries().priceScale().priceToCoordinate(u, this.model().mainSeries().firstValue() || 0);
                        u = this.model().mainSeries().priceScale().coordinateToPrice(t + Math.floor(.4 * e), this.model().mainSeries().firstValue() || 0)
                    }
                    return { ...t,
                        baseValueMinMax: {
                            min: u,
                            max: Math.ceil(s / i) * i
                        }
                    }
                }
                _clearData() {
                    super._clearData(), this._incompleteData.setValue(!1)
                }
                _onDataUpdated(e, t, i, o) {
                    if (super._onDataUpdated(e, t, i, o), !t ? .indexes_replace) {
                        const e = t ? .data;
                        this._rowSize = e ? .rowSize ? ? this._rowSize, void 0 !== e ? .volumeSideMethod && this._volumeSideMethod.setValue(e.volumeSideMethod), void 0 !== e ? .incompleteData && this._incompleteData.setValue(e.incompleteData)
                    }
                }
                _onQuotesUpdate() {
                    const e = (0, V.volumeFootprintMinContract)(this._model.mainSeries());
                    e !== this._minContract && (this._minContract = e, this.updateAllViews((0, o.sourceChangeEvent)(this.id())), this._model.lightUpdate())
                }
                constructor(e) {
                    super(e), this._rowSize = .1, this._volumeSideMethod = new d.WatchedValue(null), this._incompleteData = new d.WatchedValue(!1);
                    const {
                        model: t
                    } = e;
                    this._chartStyleMode = e.chartStyleMode ? ? !1, this._summaryPaneView = new f(this, t), this._widgetSideAreaView = new F(t), this._minContract = (0, V.volumeFootprintMinContract)(t.mainSeries()), t.mainSeries().quotesProvider().quotesUpdate().subscribe(this, this._onQuotesUpdate)
                }
            }
            async function T(e) {
                const t = await (0, l.studyMetaInfoRepository)().findById({
                        type: "java",
                        studyId: I.studyVolFootprintId
                    }),
                    i = (0, r.prepareStudyProperties)(t, {}, null, (0, l.studyMetaInfoRepository)().studyVersioning(), []);
                return (0, n.addStudyInfoToMap)("study_VolumeFootprint", {
                    studyConstructor: C,
                    colorRotationMode: "shift"
                }), new C({
                    model: e,
                    properties: i,
                    parentSources: [],
                    metaInfo: t,
                    originalMetaInfo: t,
                    restoring: !1,
                    chartStyleMode: !0
                })
            }
        },
        600776(e, t, i) {
            i.d(t, {
                baseVolumeFootprintRowTitles: () => f,
                extendedOpenInterestVolumeFootprintRowTitles: () => _,
                openInterestVolumeFootprintRowTitles: () => b
            });
            var o = i(93738),
                r = i(862249);
            const n = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(724661)),
                l = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(915645)),
                a = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(573224)),
                s = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(530931)),
                u = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(747776)),
                d = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(794380)),
                p = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(139870)),
                c = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(219306)),
                m = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(811082)),
                h = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(24941)),
                S = o.t(null, {
                    context: "VolumeFootprint bar statistic row title, abbr cumulative delta"
                }, i(973395)),
                g = o.t(null, {
                    context: "VolumeFootprint bar statistic row title, abbr Point of control"
                }, i(347849)),
                v = o.t(null, {
                    context: "VolumeFootprint bar statistic row title, high-low range"
                }, i(815240)),
                w = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(669753)),
                V = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(600453)),
                y = o.t(null, {
                    context: "VolumeFootprint bar statistic row title"
                }, i(456542)),
                f = [{
                    translatedString: new r.TranslatedString("Volume", n),
                    propName: "volume"
                }, {
                    translatedString: new r.TranslatedString("Volume change, %", l),
                    propName: "volumePercentage"
                }, {
                    translatedString: new r.TranslatedString("Buy volume", a),
                    propName: "buyVolume"
                }, {
                    translatedString: new r.TranslatedString("Buy volume, %", s),
                    propName: "buyVolumePercentage"
                }, {
                    translatedString: new r.TranslatedString("Sell volume", u),
                    propName: "sellVolume"
                }, {
                    translatedString: new r.TranslatedString("Sell volume, %", d),
                    propName: "sellVolumePercentage"
                }, {
                    translatedString: new r.TranslatedString("Delta", p),
                    propName: "delta"
                }, {
                    translatedString: new r.TranslatedString("Delta, %", c),
                    propName: "deltaPercentage"
                }, {
                    translatedString: new r.TranslatedString("Min delta", m),
                    propName: "minDelta"
                }, {
                    translatedString: new r.TranslatedString("Max delta", h),
                    propName: "maxDelta"
                }, {
                    translatedString: new r.TranslatedString("Session CVD", S),
                    propName: "sessionCVD"
                }, {
                    translatedString: new r.TranslatedString("POC", g),
                    propName: "pocPrice"
                }, {
                    translatedString: new r.TranslatedString("HL Range", v),
                    propName: "hlRange"
                }],
                b = [{
                    translatedString: new r.TranslatedString("Open interest", w),
                    propName: "openInterest"
                }],
                _ = [{
                    translatedString: new r.TranslatedString("Open interest high", V),
                    propName: "openInterestHigh"
                }, {
                    translatedString: new r.TranslatedString("Open interest low", y),
                    propName: "openInterestLow"
                }]
        },
        737371(e, t, i) {
            i.d(t, {
                default: () => n
            });
            const o = function(e, t) {
                for (var i, o = -1, r = e.length; ++o < r;) {
                    var n = t(e[o]);
                    void 0 !== n && (i = void 0 === i ? n : i + n)
                }
                return i
            };
            var r = i(232854);
            const n = function(e) {
                return e && e.length ? o(e, r.default) : 0
            }
        }
    }
]);