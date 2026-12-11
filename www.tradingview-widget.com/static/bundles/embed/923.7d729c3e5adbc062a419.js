"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [923], {
        648999(e, t, s) {
            function o(e, t) {
                const s = e.backgroundTopColor().value(),
                    o = e.backgroundColor().value(),
                    i = t.model().panes().indexOf(t),
                    r = t.model().mainPane();
                return i > (r ? t.model().panes().indexOf(r) : 0) ? o : s
            }
            s.d(t, {
                getPaneWidgetSideAreaBgColor: () => o
            })
        },
        286938(e, t, s) {
            function o(e, t) {
                return {
                    start: Math.min(e.start, t.start),
                    end: Math.max(e.end, t.end)
                }
            }

            function i(e) {
                return void 0 === e ? e : Array.from(e)
            }
            s.d(t, {
                arrayFromSet: () => i,
                mergeTpoPriceRanges: () => o
            })
        },
        913850(e, t, s) {
            s.d(t, {
                rowBoxGenerator: () => n
            });
            var o = s(431172),
                i = s(441169);
            const {
                cellHeight: r
            } = i.constants;

            function* n(e, {
                mediaSize: {
                    width: t
                }
            }) {
                for (let s = 0; s < e.length; ++s) yield [s, (0, o.box)((0, o.point)(0, s * r), (0, o.point)(t, (s + 1) * r))]
            }
        },
        709710(e, t, s) {
            s.d(t, {
                SummaryPaneView: () => b
            });
            var o = s(826408),
                i = s(431172),
                r = s(998176),
                n = s(648999),
                a = s(772261),
                l = s(85701),
                d = s(346016),
                c = s(601554),
                u = s(441169),
                h = s(93738),
                p = s(754184);
            const m = h.t(null, {
                context: "chart with summary table"
            }, s(87009));
            class g extends p.MediaCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e
                }
                hitTest() {
                    return null
                }
                _drawImpl(e) {
                    const t = this._data;
                    if (!t) return;
                    const s = t.isDark ? u.darkColors : u.lightColors,
                        o = e.context;
                    o.fillStyle = s.textColor, o.textBaseline = "middle", o.font = t.font, o.fillText(m, u.constants.legendLeftPadding, e.mediaSize.height / 2 + t.yMidCorrection)
                }
                constructor(e) {
                    super(), this._data = null, this._data = e
                }
            }
            var _ = s(745400),
                S = s(710136),
                y = s(167319),
                w = s(326612),
                C = s(847715),
                v = s(856057),
                f = s(681914),
                T = s(913850),
                A = s(962611);
            class P extends C.BitmapCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e
                }
                hitTest(e, t) {
                    const s = this._data;
                    if (!s ? .columns.length) return null;
                    for (const [o, i] of (0, T.rowBoxGenerator)(s.columns[0].rows, t))
                        if ((0, _.pointInBox)(e, i)) return new S.HitTestResult(y.HitTarget.Regular, {
                            activeItem: o,
                            cursorType: w.PaneCursorType.Default
                        });
                    return null
                }
                _drawImpl(e) {
                    const t = this._data;
                    if (!t ? .columns.length) return;
                    const {
                        context: s,
                        bitmapSize: o,
                        verticalPixelRatio: i,
                        horizontalPixelRatio: n
                    } = e, a = t.isDark ? u.darkColors : u.lightColors, d = u.constants.cellHeight, c = Math.round(d * i);
                    s.fillStyle = a.textColor, s.textBaseline = "middle", s.font = (0, l.makeFont)(t.fontSize, r.CHART_FONT_FAMILY_WV.value());
                    const h = t.columns.length - 1;
                    if ((0, f.drawScaled)(s, n, i, () => {
                            t.columns.forEach((e, o) => {
                                const [i, r] = [e.left, e.right].map(e => Math.round(e / n)), a = r - i, l = o === h;
                                e.rows.forEach((e, o) => {
                                    const n = e.text,
                                        c = e.backgroundColor;
                                    c && (s.save(), s.fillStyle = c, s.fillRect(i, o * d, a, d), s.restore());
                                    this._widthCache.measureText(s, n) > a - 2 * u.constants.horzCellMinMargin ? l && !t.cutOffLastColumn ? (s.textAlign = "left", s.fillText(n, i + u.constants.horzCellMinMargin, o * d + d / 2)) : (s.save(), s.textAlign = "left", s.beginPath(), s.rect(i + u.constants.horzCellMinMargin, o * d, a - 2 * u.constants.horzCellMinMargin, d), s.clip(), s.fillText(n, i + u.constants.horzCellMinMargin, o * d + d / 2), s.restore()) : (s.textAlign = "center", s.fillText(n, (i + r) / 2, o * d + d / 2 + t.yMidCorrection))
                                })
                            })
                        }), s.lineWidth = Math.max(1, Math.floor(n)), void 0 !== t.hoveredRow && (s.fillStyle = a.hoveredRowColor, s.fillRect(0, t.hoveredRow * c, o.width, c)), s.strokeStyle = t.vertBordersColor,
                        t.columns.forEach(e => {
                            (0, v.drawVerticalLine)(s, e.left, 0, o.height)
                        }), t.cutOffLastColumn) {
                        const e = t.columns[t.columns.length - 1];
                        (0, v.drawVerticalLine)(s, e.right, 0, o.height)
                    } {
                        const [{
                            rows: {
                                length: e
                            }
                        }] = t.columns;
                        s.strokeStyle = t.horzBordersColor;
                        for (let t = 1; t <= e; ++t)(0, v.drawHorizontalLine)(s, t * c, 0, o.width)
                    }
                }
                constructor(e) {
                    super(), this._data = null, this._widthCache = new A.TextWidthCache(1e3), this._data = e ? ? null
                }
            }
            const M = new Map;
            class b {
                update() {
                    this._invalidated = !0
                }
                renderer(e) {
                    return this._invalidated && (this._updateRenderer(e), this._invalidated = !1), this._renderer
                }
                makeSureIsUpdated(e) {
                    this._invalidated && (this._updateRenderer(e), this._invalidated = !1)
                }
                _updateRenderer(e) {
                    this._renderer.clear();
                    const t = this._getDataSourceForSummary();
                    if (!t) return;
                    const s = (0, o.ensureNotNull)(this._model.paneForSource(t)),
                        d = (0, n.getPaneWidgetSideAreaBgColor)(this._model, s),
                        h = s.collapsed().value() && !s.maximized().value(),
                        p = (0, a.isColorDark)(d);
                    if (h) {
                        const e = (0, c.getPreparedTextMeasurements)(M, this._textWidthCacheCanvasCtx, this._textWidthCachesMap, u.constants),
                            t = {
                                isDark: p,
                                font: (0, l.makeFont)(u.constants.legendFontSize, r.CHART_FONT_FAMILY_WV.value()),
                                yMidCorrection: e.get(u.constants.legendFontSize) ? .yCorrection ? ? 0
                            };
                        return this._legendRenderer || (this._legendRenderer = new g(t)), this._legendRenderer.setData(t), void this._renderer.append(this._legendRenderer)
                    }
                    const m = this._model.timeScale().logicalRange();
                    if (!m) return;
                    const _ = this._getSummaryColumnRendererData(e, m);
                    if (null === _) return;
                    const S = this._model.properties().childs().paneProperties.childs(),
                        y = {
                            hoveredRow: this._model.hoveredSource() === t ? this._model.lastHittestData() ? .activeItem : void 0,
                            columns: _,
                            cutOffLastColumn: this._cutOffLastColumn(),
                            isDark: p,
                            vertBordersColor: S.vertGridProperties.childs().color.value(),
                            horzBordersColor: S.horzGridProperties.childs().color.value()
                        },
                        w = (0, c.calculateFontSize)(function*(e, t) {
                            for (let s = 0; s < e.columns.length - 1; s++) {
                                const o = e.columns[s];
                                for (let e = 0; e < o.rows.length; e++) {
                                    const s = o.rows[e],
                                        r = e * t,
                                        n = (e + 1) * t;
                                    yield {
                                        label: s.text,
                                        box: (0, i.box)((0, i.point)(o.left, r), (0, i.point)(o.right, n))
                                    }
                                }
                            }
                        }(y, u.constants.cellHeight * e.verticalPixelRatio), e, this._textWidthCacheCanvasCtx, this._textWidthCachesMap, M, u.constants) || {
                            fontSize: u.constants.minAllowedFontSize,
                            yMidCorrection: 0
                        };
                    this._summaryRenderer.setData({ ...y,
                        ...w
                    }), this._renderer.append(this._summaryRenderer)
                }
                constructor(e, t) {
                    this._renderer = new d.CompositeRenderer, this._legendRenderer = null, this._summaryRenderer = new P, this._invalidated = !0, this._textWidthCachesMap = new Map, this._study = e, this._model = t, this._textWidthCacheCanvas = (0, o.ensureNotNull)(document.createElement("canvas")), this._textWidthCacheCanvasCtx = (0, o.ensureNotNull)(this._textWidthCacheCanvas.getContext("2d"))
                }
            }
        },
        616718(e, t, s) {
            s.d(t, {
                SummaryWidgetSideAreaView: () => w
            });
            var o = s(826408),
                i = s(962611),
                r = s(745400),
                n = s(85701),
                a = s(710136),
                l = s(167319),
                d = s(847715),
                c = s(856057),
                u = s(998176),
                h = s(681914),
                p = s(441169),
                m = s(913850),
                g = s(326612);
            class _ extends d.BitmapCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e
                }
                hitTest(e, t) {
                    const s = this._data;
                    if (!s ? .rowTitles.length) return null;
                    for (const [o, i] of (0, m.rowBoxGenerator)(s.rowTitles, t))
                        if ((0, r.pointInBox)(e, i)) return new a.HitTestResult(l.HitTarget.Regular, {
                            activeItem: o,
                            cursorType: g.PaneCursorType.Default
                        });
                    return null
                }
                _drawImpl(e) {
                    const t = this._data;
                    if (null === t) return;
                    const {
                        context: s,
                        bitmapSize: o,
                        verticalPixelRatio: i,
                        horizontalPixelRatio: r,
                        mediaSize: a
                    } = e, l = t.isDark ? p.darkColors : p.lightColors, d = p.constants.cellHeight, m = Math.round(d * i);
                    void 0 !== t.hoveredRow && (s.fillStyle = l.hoveredRowColor, s.fillRect(0, t.hoveredRow * m, o.width, m)), s.strokeStyle = t.borderColor, t.rowTitles.forEach((e, t) => {
                        const i = (t + 1) * m;
                        (0, c.drawHorizontalLine)(s, i, 0, o.width)
                    }), s.fillStyle = l.textColor, s.textBaseline = "middle", s.font = (0, n.makeFont)(t.fontSize, u.CHART_FONT_FAMILY_WV.value()), (0, h.drawScaled)(s, r, i, () => {
                        t.rowTitles.forEach((e, o) => {
                            let i;
                            if ("right" === t.align) i = p.constants.horzCellMinMargin;
                            else {
                                const t = this._widthCache.measureText(s, e);
                                i = a.width - t - p.constants.horzCellMinMargin
                            }
                            s.fillText(e, i, o * d + d / 2 + t.yMidCorrection)
                        })
                    })
                }
                constructor(...e) {
                    super(...e), this._data = null, this._widthCache = new i.TextWidthCache(1e3)
                }
            }
            var S = s(772261),
                y = s(648999);
            class w {
                destroy() {
                    this._textMeasureCanvas.remove()
                }
                renderer() {
                    return this._renderer
                }
                update() {
                    const e = this._model.mainSeries().priceScale(),
                        t = this._model.properties().childs().paneProperties.childs(),
                        s = this._model.mainPane(),
                        i = this._getDataSourceForSummary();
                    if (e && s && i) {
                        const r = (0, o.ensureNotNull)(this._model.paneForSource(i)),
                            a = (0, y.getPaneWidgetSideAreaBgColor)(this._model, r),
                            l = (0, S.isColorDark)(a),
                            d = s.priceScalePosition(e);
                        if ("overlay" !== d) {
                            const e = (0, o.ensureNotNull)(this._textMeasureCanvas.getContext("2d"));
                            e.font = (0, n.makeFont)(p.constants.maxAllowedFontSize, u.CHART_FONT_FAMILY_WV.value()), this._renderer.setData({
                                hoveredRow: this._model.hoveredSource() === i ? this._model.lastHittestData() ? .activeItem : void 0,
                                rowTitles: this._visibleTitles(),
                                align: d,
                                isDark: l,
                                fontSize: p.constants.maxAllowedFontSize,
                                borderColor: t.horzGridProperties.childs().color.value(),
                                yMidCorrection: this._widthsCache.yMidCorrection(e, "ABC")
                            })
                        }
                    }
                }
                optimalWidth() {
                    const e = (0, o.ensureNotNull)(this._textMeasureCanvas.getContext("2d"));
                    return e.font = (0, n.makeFont)(p.constants.maxAllowedFontSize, u.CHART_FONT_FAMILY_WV.value()), this._visibleTitles().reduce((t, s) => Math.max(t, this._widthsCache.measureText(e, s)), 0) + 2 * p.constants.horzCellMinMargin
                }
                constructor(e) {
                    this._renderer = new _, this._widthsCache = new i.TextWidthCache, this._model = e, this._textMeasureCanvas = document.createElement("canvas")
                }
            }
        },
        480695(e, t, s) {
            s.d(t, {
                extendingInputIds: () => i,
                extendingTPOInputIds: () => o
            });
            const o = ["extendPoorLow", "extendPoorHigh", "extendPOC", "extendTpoVah", "extendTpoVal", "extendSingleprints"],
                i = [...o, "extendVolumePoc", "extendVolumeVah", "extendVolumeVal"]
        },
        984212(e, t, s) {
            s.r(t), s.d(t, {
                TpoPeriodicStudy: () => d,
                createTpoPeriodicStudy: () => c
            });
            var o = s(23132),
                i = s(305919),
                r = s(904187),
                n = s(29197),
                a = s(869767),
                l = s(876585);
            class d extends a.TpoStudyBase {
                _splitsAndMergesActionsKey(e) {
                    const t = this._model.mainSeries(),
                        s = t.proSymbol(),
                        i = this.properties().childs().inputs.childs(),
                        r = [s, this._chartStyleMode || (0,
                            o.isTimeBasedStyle)(t.style()) ? "common" : t.style(), i.blockSize.value(), i.periodsNum.value(), i.period.value()];
                    return e > a.SplitsAndMergesActionsKeyVersion.V1 && r.push(t.sessionId()), r.join(";")
                }
                _splitsAndMergesInputsDeps() {
                    return ["blockSize", "periodsNum", "period"]
                }
            }
            async function c(e, t) {
                const s = await (0, r.studyMetaInfoRepository)().findById({
                        type: "java",
                        studyId: l.studyTpoPreriodicId
                    }),
                    o = (0, i.prepareStudyProperties)(s, {}, null, (0, r.studyMetaInfoRepository)().studyVersioning(), []);
                return (0, n.addStudyInfoToMap)("study_TPOPeriodic", {
                    studyConstructor: d,
                    colorRotationMode: "shift"
                }), new d({
                    model: e,
                    properties: o,
                    parentSources: [],
                    metaInfo: s,
                    originalMetaInfo: s,
                    restoring: !1,
                    chartStyleMode: !0
                }, t)
            }
        },
        282320(e, t, s) {
            s.r(t), s.d(t, {
                TpoSessionsStudy: () => d,
                createTpoSessionsStudy: () => c
            });
            var o = s(23132),
                i = s(869767),
                r = s(904187),
                n = s(29197),
                a = s(305919),
                l = s(876585);
            class d extends i.TpoStudyBase {
                _splitsAndMergesActionsKey(e) {
                    const t = this._model.mainSeries(),
                        s = t.proSymbol(),
                        r = this.properties().childs().inputs.childs(),
                        n = [s, this._chartStyleMode || (0, o.isTimeBasedStyle)(t.style()) ? "common" : t.style(), r.blockSize.value(), r.profilesSessions.value(), r.customSession.value(), r.customSessionTZ.value(), r.customSession2.value(), r.customSession3.value(), r.customSession4.value(), r.customSession5.value()];
                    return e > i.SplitsAndMergesActionsKeyVersion.V1 && n.push(t.sessionId()), n.join(";")
                }
                _splitsAndMergesInputsDeps() {
                    return ["blockSize", "profilesSessions", "customSession", "customSessionTZ", "customSession2", "customSession3", "customSession4", "customSession5"]
                }
            }
            async function c(e, t) {
                const s = await (0, r.studyMetaInfoRepository)().findById({
                        type: "java",
                        studyId: l.studyTpoSessionsId
                    }),
                    o = (0, a.prepareStudyProperties)(s, {}, null, (0, r.studyMetaInfoRepository)().studyVersioning(), []);
                return (0, n.addStudyInfoToMap)("study_TPOSessions", {
                    studyConstructor: d,
                    colorRotationMode: "shift"
                }), new d({
                    model: e,
                    properties: o,
                    parentSources: [],
                    metaInfo: s,
                    originalMetaInfo: s,
                    restoring: !1,
                    chartStyleMode: !0
                }, t)
            }
        },
        869767(e, t, s) {
            s.d(t, {
                SplitsAndMergesActionsKeyVersion: () => o,
                TpoStudyBase: () => G
            });
            var o = function(e) {
                    return e[e.V1 = 1] = "V1", e[e.V2 = 2] = "V2", e
                }({}),
                i = s(304221),
                r = s(826408),
                n = s(122626),
                a = s(48580),
                l = s(424174),
                d = s(93738),
                c = s(862249),
                u = s(147199),
                h = s(21161),
                p = s(488713),
                m = s(546798),
                g = s(299594),
                _ = s(722562),
                S = s(802774),
                y = s(23132),
                w = s(891318);
            const {
                colorColdGray200: C,
                colorColdGray900: v,
                colorDeepBlueA200: f,
                colorDeepBlueA700: T,
                colorGrapesPurpleA200Alpha15: A,
                colorSkyBlue400Alpha50: P,
                colorSkyBlue400Alpha75: M
            } = w.colors, b = {
                poc: [v, C],
                poorHigh: [T, f],
                poorLow: [T, f],
                singleprints: [A, A],
                vah: [v, C],
                val: [v, C],
                values: [v, C],
                vpVah: [v, C],
                vpVal: [v, C],
                vpPoc: [v, C],
                volumeColor: [P, P],
                valueAreaColor: [M, M]
            };
            let x = null;
            var R = s(840425),
                I = s(480695),
                V = s(731730),
                k = s(119855),
                B = s(286938),
                N = s(709710),
                O = s(964306),
                F = s(164214);
            class D extends N.SummaryPaneView {
                _cutOffLastColumn() {
                    return !1
                }
                _getDataSourceForSummary() {
                    return this._model.dataSourceForId(F.tpoSummaryDataSourceId)
                }
                _getSummaryColumnRendererData(e, t) {
                    const s = this._study.graphics(),
                        o = this._model.timeScale(),
                        i = this._study,
                        r = this._model.mainSeries().properties().childs().tpoStyle.childs(),
                        n = r.summary.childs().infoBlocks.childs(),
                        a = r.levels.childs().initialBalanceRange.childs(),
                        l = new V.VolumeFormatter,
                        d = this._model.mainSeries().formatter(),
                        c = e => d.format(e),
                        u = new k.LogicalRange(t.left() - 5, t.right() + 5),
                        h = [],
                        p = .5 * o.barSpacing();
                    for (const [t, r] of s.tpos()) {
                        const d = s.tpoSummaryInfo().get(t);
                        Array.from(r).sort((e, t) => e.firstBarTime - t.firstBarTime).forEach(r => {
                            if (!u.contains(r.firstBarTime) && !u.contains(r.lastBarTime)) return;
                            const m = Array.from(d ? .get(r.id) ? ? []),
                                g = m[m.length - 1];
                            if (!g) return;
                            const {
                                initialBalanceHigh: _,
                                initialBalanceLow: S,
                                initialBalanceRange: y
                            } = n, w = {
                                vahPrice: c(g.vahPrice),
                                valPrice: c(g.valPrice),
                                pocPrice: c(g.pocPrice)
                            }, C = _.childs().visible.value(), v = S.childs().visible.value(), f = y.childs().visible.value();
                            if (C || v || f) {
                                const e = (0, B.arrayFromSet)(s.tpoBlockSets().get(t) ? .get(r.id));
                                if (void 0 !== e) {
                                    const t = i.calculateInitialBalancePriceRange(e, r.priceRange, a);
                                    w.initialBalanceHigh = t ? c(t.end) : "—", w.initialBalanceLow = t ? c(t.start) : "—", w.initialBalanceRange = t ? c(t.end - t.start) : "—"
                                }
                            }
                            w.rotationFactor = g.rotationFactor.toString(), w.hlRange = c(g.hlRange), w.vaRange = c(g.vaRange), w.totalVolume = l.format(g.totalVolume), w.tpoCountTotal = g.tpoCountTotal.toString(), w.tpoCountAbovePoc = g.tpoCountAbovePoc.toString(), w.tpoCountBelowPoc = g.tpoCountBelowPoc.toString();
                            const T = O.tpoRowTitles.map(e => e.propName).filter(e => n[e].childs().visible.value()).map(e => ({
                                    text: w[e]
                                })),
                                A = o.indexToCoordinate(r.firstBarTime) - p,
                                P = Math.round(A * e.horizontalPixelRatio),
                                M = o.indexToCoordinate(r.lastBarTime) + p,
                                b = Math.round(M * e.horizontalPixelRatio);
                            h.push({
                                left: P,
                                right: b,
                                rows: T
                            })
                        })
                    }
                    return h
                }
                constructor(e, t) {
                    super(e, t)
                }
            }
            var z = s(616718);
            class L extends z.SummaryWidgetSideAreaView {
                _getDataSourceForSummary() {
                    return this._model.dataSourceForId(F.tpoSummaryDataSourceId)
                }
                _visibleTitles() {
                    const e = this._model.mainSeries().properties().childs().tpoStyle.childs().summary.childs().infoBlocks.childs();
                    return O.tpoRowTitles.filter(t => e[t.propName].childs().visible.value()).map(e => e.translatedString.translatedText())
                }
            }
            var H = s(864277),
                W = s(978120);
            const E = (0, a.getLogger)("Chart.TpoStudyBase");
            class $ extends u.UndoCommand {
                redo() {
                    const e = structuredClone(this._splitsAndMerges);
                    Object.keys(e).filter(this._keyFilter).forEach(t => {
                        delete e[t]
                    }), this._study().setSplitsAndMerges(e)
                }
                undo() {
                    this._study().setSplitsAndMerges(this._splitsAndMerges)
                }
                _study() {
                    return (0, r.ensureNotNull)(this._model.dataSourceForId(this._id))
                }
                constructor(e, t, o, i) {
                    super(new c.TranslatedString("TPO Reset all splits and merges", d.t(null, void 0, s(652114)))), this._model = e, this._id = t, this._splitsAndMerges = o, this._keyFilter = i
                }
            }

            function K(e, t) {
                return t < e
            }
            class G extends g.Study {
                stateForAlert() {
                    const e = super.stateForAlert(),
                        t = (0, r.ensureNotNull)(this._alertMetaInfo()),
                        s = this._chartStyleMode && l.studyIdsHideInputsMode.has((0, W.extractStudyId)(t.fullId));
                    return { ...e,
                        title: this._title(m.TitleDisplayTarget.Alerts, !1, {}, s, !1, !0),
                        shortTitle: this._title(m.TitleDisplayTarget.Alerts, !0, {}, s, !1, !0)
                    }
                }
                alertCreationAvailable() {
                    return this._alertCreationAvailableCombined || (this._alertCreationAvailableCombined = (0, n.combine)((e, t) => t && e, super.alertCreationAvailable().spawnOwnership(), this._extendedInputsEnabled.spawnOwnership())), this._alertCreationAvailableCombined
                }
                destroy() {
                    const e = this._model.mainSeries();
                    this._seriesCompleted.unsubscribe(this._onSeriesCompletedChanged), this._seriesCompleted.destroy(), e.symbolResolved().unsubscribeAll(this), e.properties().childs().symbol.unsubscribeAll(this), e.onIntervalChanged().unsubscribeAll(this), this._widgetSideAreaView.destroy(), this._properties.destroy(), this._alertCreationAvailableCombined && (this._alertCreationAvailableCombined.destroy(), this._alertCreationAvailableCombined = void 0), this._extendedInputsEnabled.destroy(), super.destroy()
                }
                updateAllViews(e) {
                    super.updateAllViews(e), this._summaryPaneView.update(), this._widgetSideAreaView.update()
                }
                preferredZOrder() {
                    return p.PreferredZOrder.AfterMainSeries
                }
                stateCustomFields() {
                    return {
                        autoTickPerRowData: this._autoTickPerRowData ? ? void 0,
                        splitsAndMerges: this._splitsAndMerges
                    }
                }
                restoreStateCustomFields(e) {
                    this._autoTickPerRowData = e.autoTickPerRowData ? ? null, this._splitsAndMerges = e.splitsAndMerges ? ? {}, this._applySplitAndMerges()
                }
                resetAllSplitsAndMerges() {
                    const e = this._model.undoModel(),
                        t = new this._resetAllSplitsUndoCommandCtor(this._model, this.id(), structuredClone(this._splitsAndMerges), this._resetSplitsAndMergesKeyFilter.bind(this));
                    e.undoHistory().pushUndoCommand(t)
                }
                setSplitsAndMerges(e) {
                    this._splitsAndMerges = e, this._applySplitAndMerges()
                }
                splitBlock(e) {
                    this._appendMergeSplitAction(e, "split", new c.TranslatedString("TPO split block", d.t(null, void 0, s(619609))))
                }
                mergeProfile(e) {
                    this._appendMergeSplitAction(e, "merge", new c.TranslatedString("TPO merge block", d.t(null, void 0, s(870409))))
                }
                calculateInitialBalancePriceRange(e, t, s) {
                    let o = null;
                    const i = s.levels.value(),
                        r = K.bind(null, i);
                    for (const s of e) {
                        const e = {
                            start: s.rowIndex * t,
                            end: (s.rowIndex + 1) * t
                        };
                        s.blocks.some(r) && (o = null === o ? e : (0, B.mergeTpoPriceRanges)(o, e))
                    }
                    return o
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
                widgetSideAreaViews(e) {
                    const t = this._model.mainSeries().priceScale();
                    if (!t) return null;
                    const s = this._model.mainPane();
                    if (!s) return null;
                    const o = s.priceScalePosition(t);
                    return this._chartStyleMode && e === o ? [this._widgetSideAreaView] : null
                }
                priceScale() {
                    return this._chartStyleMode ? this._model.mainSeries().priceScale() : super.priceScale()
                }
                dataUpdated() {
                    return this._dataUpdated
                }
                _resetSplitsAndMergesKeyFilter(e) {
                    const t = this._model.mainSeries(),
                        s = t.proSymbol(),
                        o = this._chartStyleMode || (0, y.isTimeBasedStyle)(t.style()) ? "common" : t.style(),
                        i = e.split(";");
                    return i[0] === s && i[1] === o
                }
                _splitsAndMergesActionsValue() {
                    return this._splitsAndMerges[this._splitsAndMergesActionsKey(o.V2)] ? ? this._splitsAndMerges[this._splitsAndMergesActionsKey(o.V1)] ? ? null
                }
                _updateSplitsAndMergesActionsValue(e) {
                    this._splitsAndMerges[this._splitsAndMergesActionsKey(o.V2)] = e, this._removeSplitsAndMergesActionsValue(o.V1)
                }
                _removeSplitsAndMergesActionsValue(e = o.V2) {
                    delete this._splitsAndMerges[this._splitsAndMergesActionsKey(e)], e === o.V2 && this._removeSplitsAndMergesActionsValue(o.V1)
                }
                _apiInputs() {
                    const {
                        rowSize: e,
                        ...t
                    } = super._apiInputs();
                    return t
                }
                _allInputsAreValid() {
                    const e = this.properties().childs().inputs.childs().ticksPerRow.value();
                    return !isNaN(e) && super._allInputsAreValid()
                }
                _autoRowSizeModeEnabled() {
                    return "Auto" === this.properties().childs().inputs.childs().rowSize.value()
                }
                _tryCalculateTickPerRow() {
                    if (this._autoRowSizeModeEnabled() && (e = this._autoTickPerRowData, t = this._currentAutoTickPerRowData(), null === e || e.symbol !== t.symbol || e.interval !== t.interval)) {
                        this._calculateTickPerRow() ? this._autoTickPerRowData = this._currentAutoTickPerRowData() : (this._seriesCompleted.unsubscribe(this._onSeriesCompletedChanged), this._seriesCompleted.subscribe(this._onSeriesCompletedChanged, {
                            once: !0
                        }))
                    }
                    var e, t
                }
                _calculateTickPerRow() {
                    const e = this._model.mainSeries(),
                        t = e.symbolInfo(),
                        s = e.data().bars();
                    if (!s.size() || !t) return !1;
                    const o = this._model.timeScale().visibleBarsStrictRange();
                    if (null === o) return !1;
                    const i = s.rangeCountback(o.lastBar(), 300),
                        n = i.minMaxOnRangeCached((0, r.ensureNotNull)(i.firstIndex()), (0, r.ensureNotNull)(i.lastIndex()), [{
                            name: "low",
                            offset: 0
                        }, {
                            name: "high",
                            offset: 0
                        }]);
                    if (null === n) return !1;
                    const a = t.minmov / t.pricescale,
                        l = (n.max - n.min) / a,
                        d = Math.max(l / 80, l / 1e3),
                        c = Math.pow(1.4, this._histogramIsTooLargeCounter) * d + 5 * this._histogramIsTooLargeCounter,
                        u = Math.floor(Math.log10(d)),
                        h = 5 * Math.max(1, Math.pow(10, u - 1)),
                        p = Math.round(c / h) * h,
                        m = Math.min(1e6, Math.max(1, p));
                    return this.properties().childs().inputs.childs().ticksPerRow.setValue(m), E.logInfo(`Autocalculate TicksPerRow.\n\t\t\tsymbol: ${this._series.symbol()}\n\t\t\tinterval: ${this._series.interval()}\n\t\t\tminTick: ${a}\n\t\t\thigh: ${n.max}\n\t\t\tlow: ${n.min}\n\t\t\thistogramIsTooLargeCounter: ${this._histogramIsTooLargeCounter}\n\t\t\tresult: ${m}`), !0
                }
                _currentAutoTickPerRowData() {
                    const e = this._model.mainSeries();
                    return {
                        symbol: e.getSymbolString(),
                        interval: e.interval()
                    }
                }
                _onStudyError(e) {
                    const t = (0, i.default)(e) ? e : e.error;
                    if (this._autoRowSizeModeEnabled() && t.startsWith("Histogram is too large")) {
                        if (++this._histogramIsTooLargeCounter < 10) return E.logInfo("Recalculate ticksPerRow with multiplicator"), void this._calculateTickPerRow();
                        E.logWarn("Recalculating ticksPerRow limit has been exceeded")
                    }
                    super._onStudyError(e)
                }
                _onStudyCompleted(e) {
                    E.logInfo("Reset histogramIsTooLargeCounter because of complete message"), this._histogramIsTooLargeCounter = 0, super._onStudyCompleted(e)
                }
                _appendMergeSplitAction(e, t, s) {
                    const o = this._properties.childs().inputs.childs().mergePoints.value(),
                        i = "" === o || null === o ? [] : JSON.parse(o);
                    i.push({
                        action: t,
                        time: e
                    }), this._model.undoModel().setProperty(this._properties.childs().inputs.childs().mergePoints, JSON.stringify(i), s)
                }
                _applySplitAndMerges() {
                    const e = this._splitsAndMergesActionsValue() ? ? "[]";
                    this._properties.childs().inputs.childs().mergePoints.setValue(e)
                }
                _areTPOPlotsExtended() {
                    const e = this._apiInputs();
                    return I.extendingTPOInputIds.some(t => e[t])
                }
                constructor(e, t = $) {
                    I.extendingInputIds.forEach(t => e.properties.removeExcludedKey(`inputs.${t}`, R.PropertyKeyType.DefaultsKey)), super(e), this._autoTickPerRowData = null, this._splitsAndMerges = {}, this._histogramIsTooLargeCounter = 0, this._lastResolvedProName = null, this._onSeriesCompletedChanged = e => {
                        e && (this._seriesCompleted.unsubscribe(this._onSeriesCompletedChanged), this._tryCalculateTickPerRow())
                    };
                    const {
                        model: s,
                        properties: o
                    } = e;
                    this._summaryPaneView = new D(this, s), this._widgetSideAreaView = new L(s), this._seriesCompleted = (0, n.combine)(e => S.seriesReadyStatuses.has(e.seriesStatus), s.mainSeries().compositeStatusVW().weakReference()), this._chartStyleMode = !!e.chartStyleMode, this._chartStyleMode && this._properties.setNameInOwner(""), this._resetAllSplitsUndoCommandCtor = t, o.childs().styles.hasChild("splitByBlocks") || o.childs().styles.addChild("splitByBlocks", new _.Property(!1)), o.childs().styles.hasChild("splitByBlocksMode") || o.childs().styles.addChild("splitByBlocksMode", new _.Property(H.TPOSPlitByBlocksMode.All)), o.setThemedColors(function() {
                        if (!x) {
                            const e = "graphics.tpoLevels.tpo",
                                t = "graphics.tpoVolumeRows.tpo";
                            x = [{
                                path: `${e}.tpoPoc.color`,
                                colors: b.poc
                            }, {
                                path: `${e}.tpoPoorHigh.color`,
                                colors: b.poorHigh
                            }, {
                                path: `${e}.tpoPoorLow.color`,
                                colors: b.poorLow
                            }, {
                                path: `${e}.tpoSingleprints.color`,
                                colors: b.singleprints
                            }, {
                                path: `${e}.tpoVah.color`,
                                colors: b.vah
                            }, {
                                path: `${e}.tpoVal.color`,
                                colors: b.val
                            }, {
                                path: `${e}.volumeVah.color`,
                                colors: b.vpVah
                            }, {
                                path: `${e}.volumeVal.color`,
                                colors: b.vpVal
                            }, {
                                path: `${e}.volumePoc.color`,
                                colors: b.vpPoc
                            }, {
                                path: `${t}.valuesColor`,
                                colors: b.values
                            }, {
                                path: `${t}.colors.nonVa`,
                                colors: b.volumeColor
                            }, {
                                path: `${t}.colors.va`,
                                colors: b.valueAreaColor
                            }]
                        }
                        return x
                    }());
                    const i = s.mainSeries(),
                        r = this._properties.childs().inputs.childs();
                    i.symbolResolved().subscribe(this, this._applySplitAndMerges), i.properties().childs().symbol.subscribe(this, this._applySplitAndMerges);
                    const a = r.mergePoints;
                    this._updateSplitsAndMergesActionsValue(a.value()), this._splitsAndMergesInputsDeps().forEach(e => {
                        r[e] ? .subscribe(this, this._applySplitAndMerges)
                    }), this._extendedInputsEnabled = (0, h.createWVFromGetterAndSubscriptions)(() => this._areTPOPlotsExtended(), I.extendingTPOInputIds.map(e => r[e]).filter(Boolean)), a.subscribe(this, () => {
                        const e = a.value() ? ? "[]";
                        "[]" === e ? this._removeSplitsAndMergesActionsValue() : this._updateSplitsAndMergesActionsValue(e)
                    });
                    const l = () => {
                            this._autoTickPerRowData = null, this._tryCalculateTickPerRow()
                        },
                        d = () => {
                            const e = this.properties().childs().inputs.childs();
                            "Auto" === e.rowSize.value() && e.ticksPerRow.setValue(NaN), this._autoTickPerRowData = null, this._seriesCompleted.unsubscribe(this._onSeriesCompletedChanged), this._seriesCompleted.subscribe(this._onSeriesCompletedChanged, {
                                once: !0
                            }), this._histogramIsTooLargeCounter = 0
                        };
                    r.rowSize.subscribe(this, l), this.properties().onRestoreFactoryDefaults().subscribe(this, l), i.symbolResolved().subscribe(this, () => {
                        const e = i.symbolInfo() ? .pro_name ? ? null;
                        this._lastResolvedProName !== e && (this._lastResolvedProName = e, d())
                    }), i.properties().childs().symbol.subscribe(this, d), i.onIntervalChanged().subscribe(this, d), this._tryCalculateTickPerRow(), this._properties.addExcludedKey("inputs.mergePoints", R.PropertyKeyType.DefaultsKey)
                }
            }
        },
        964306(e, t, s) {
            s.d(t, {
                tpoRowTitles: () => y
            });
            var o = s(93738),
                i = s(862249);
            const r = o.t(null, {
                    context: "TPO Summary row title, high-low range"
                }, s(931488)),
                n = o.t(null, {
                    context: "TPO Summary row title, value area range"
                }, s(505010)),
                a = o.t(null, {
                    context: "TPO Summary row title, abbr Volume area high"
                }, s(869283)),
                l = o.t(null, {
                    context: "TPO Summary row title, abbr Volume area low"
                }, s(928665)),
                d = o.t(null, {
                    context: "TPO Summary row title, abbr Point of control"
                }, s(949617)),
                c = o.t(null, {
                    context: "TPO Summary row title"
                }, s(729203)),
                u = o.t(null, {
                    context: "TPO Summary row title"
                }, s(856028)),
                h = o.t(null, {
                    context: "TPO Summary row title"
                }, s(268891)),
                p = o.t(null, {
                    context: "TPO Summary row title"
                }, s(112748)),
                m = o.t(null, {
                    context: "TPO Summary row title"
                }, s(428723)),
                g = o.t(null, {
                    context: "TPO Summary row title, abbr Initial Balance High"
                }, s(276137)),
                _ = o.t(null, {
                    context: "TPO Summary row title, abbr Initial Balance Low"
                }, s(148335)),
                S = o.t(null, {
                    context: "TPO Summary row title, abbr Initial Balance Range"
                }, s(514762)),
                y = [{
                    translatedString: new i.TranslatedString("HL Range", r),
                    propName: "hlRange"
                }, {
                    translatedString: new i.TranslatedString("VA range", n),
                    propName: "vaRange"
                }, {
                    translatedString: new i.TranslatedString("VAH", a),
                    propName: "vahPrice"
                }, {
                    translatedString: new i.TranslatedString("VAL", l),
                    propName: "valPrice"
                }, {
                    translatedString: new i.TranslatedString("POC", d),
                    propName: "pocPrice"
                }, {
                    translatedString: new i.TranslatedString("Total volume", c),
                    propName: "totalVolume"
                }, {
                    translatedString: new i.TranslatedString("Total TPO", u),
                    propName: "tpoCountTotal"
                }, {
                    translatedString: new i.TranslatedString("TPO Above POC", h),
                    propName: "tpoCountAbovePoc"
                }, {
                    translatedString: new i.TranslatedString("TPO Below POC", p),
                    propName: "tpoCountBelowPoc"
                }, {
                    translatedString: new i.TranslatedString("Rotation factor", m),
                    propName: "rotationFactor"
                }, {
                    translatedString: new i.TranslatedString("IB high", g),
                    propName: "initialBalanceHigh"
                }, {
                    translatedString: new i.TranslatedString("IB low", _),
                    propName: "initialBalanceLow"
                }, {
                    translatedString: new i.TranslatedString("IB range", S),
                    propName: "initialBalanceRange"
                }]
        }
    }
]);