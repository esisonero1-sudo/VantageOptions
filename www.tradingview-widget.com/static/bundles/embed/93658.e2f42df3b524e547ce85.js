"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [93658], {
        805363(e, t, o) {
            o.d(t, {
                AbstractFilledAreaPaneView: () => v
            });
            var i = o(826408),
                l = o(903919),
                r = o(517471),
                n = o(246849),
                a = o(268372),
                s = o(657909);

            function d(e, t) {
                return Array.from({
                    length: e
                }, (e, o) => ({
                    timePointIndex: o + t
                }))
            }

            function c(e, t, o) {
                let i, l;
                const r = e.length;
                for (let n = t; n >= 0 && n < r; n += o) {
                    const t = e[n];
                    if (void 0 === i && void 0 !== t.plot1Value && (i = n), void 0 === l && void 0 !== t.plot2Value && (l = n), void 0 !== i && void 0 !== l) return n
                }
                return null
            }

            function u(e) {
                return e.type === n.AreaBackgroundType.Solid ? `${e.color}` : `${e.color1}:${e.color2}:${e.coordinate1}:${e.coordinate2}`
            }

            function h(e, t) {
                return null === e || null === t ? e === t : e.type === n.AreaBackgroundType.Solid && t.type === n.AreaBackgroundType.Solid ? e.color === t.color : e.type === n.AreaBackgroundType.Gradient && t.type === n.AreaBackgroundType.Gradient && (e.color1 === t.color1 && e.color2 === t.color2 && e.coordinate1 === t.coordinate1 && e.coordinate2 === t.coordinate2)
            }
            const _ = {
                type: n.AreaBackgroundType.Solid,
                color: ""
            };

            function p(e) {
                return [a.LineStudyPlotStyle.StepLine, a.LineStudyPlotStyle.StepLineWithBreaks, a.LineStudyPlotStyle.StepLineWithDiamonds].includes(e)
            }
            class v {
                update(e) {
                    if ("global-change" === e.type) return this._dataInvalidated = (0, s.mergeDataInvalidation)(this._dataInvalidated, {}), void(this._viewportInvalidated = !0);
                    if ("data-source-change" === e.type) {
                        return void(e.sourceId === this._source.id() && (this._dataInvalidated = (0, s.mergeDataInvalidation)(this._dataInvalidated, {
                            firstIndex: e.firstUpdatedTimePointIndex,
                            clearData: e.clearData
                        })))
                    }
                    this._viewportInvalidated = !0
                }
                renderer() {
                    return this._dataInvalidated ? this._updateImplFull(this._dataInvalidated) && (this._dataInvalidated = null, this._viewportInvalidated = !1) : this._viewportInvalidated && (this._updateImplLight(), this._viewportInvalidated = !1), this._areaRenderer
                }
                _minFirstBarIndex() {
                    return -1 / 0
                }
                _priceScale() {
                    return this._source.priceScale()
                }
                _firstValue() {
                    return this._source.firstValue()
                }
                _createAreaBackgroundItem() {
                    if (!this._plotGeometryCache) {
                        const e = this._source.properties().childs().styles,
                            t = p(e[this._plotAId()].plottype.value()),
                            o = p(e[this._plotBId()].plottype.value());
                        this._plotGeometryCache = {
                            plot1HasSteplineGeometry: t,
                            plot2HasSteplineGeometry: o
                        }
                    }
                    return new n.AreaBackgroundItem(this._plotGeometryCache.plot1HasSteplineGeometry, this._plotGeometryCache.plot2HasSteplineGeometry)
                }
                _plotNames() {
                    return this._source.metaInfo().plots.map(e => e.id)
                }
                _plotIndex1() {
                    return null === this._plIndex1 && (this._plIndex1 = this._plotNames().indexOf(this._plotAId()) + 1), this._plIndex1
                }
                _plotIndex2() {
                    return null === this._plIndex2 && (this._plIndex2 = this._plotNames().indexOf(this._plotBId()) + 1), this._plIndex2
                }
                _updateImplFull(e) {
                    if (this._areaRenderer.setData(null), this._plotGeometryCache = null, this._dataInvalidated ? .clearData && (this._items = []), !this._visible()) return !1;
                    if (null === this._priceScale()) return !1;
                    if (null === this._firstValue()) return !1;
                    const t = this._source.plots().plottableRange(),
                        o = t.size();
                    if (0 === o) return !1;
                    const r = this._source.offset(this._plotAId()),
                        a = this._source.offset(this._plotBId()),
                        s = Math.min(r, a),
                        c = Math.max(r, a);
                    let u = e.firstIndex;
                    const h = o + (c - s) + 1,
                        _ = this._plotIndex1(),
                        p = this._plotIndex2();
                    h !== this._items.length && (void 0 === u || 0 === this._items.length || u < this._items[0].timePointIndex + s ? (u = void 0, this._items = d(h, 1e10)) : this._items = this._items.concat(d(h - this._items.length, 1e10 + this._items.length)));
                    const v = this._colorPlotIndex,
                        m = this._transparency(),
                        I = void 0 === u ? t.fullRangeIterator() : t.rangeIterator(u, (0, i.ensureNotNull)(t.lastIndex()));
                    let g = void 0 !== u ? (0, l.lowerbound)(this._items, u + s, (e, t) => e.timePointIndex < t) - s : -s;
                    for (const e of I) {
                        const t = e.index + r,
                            o = e.index + a,
                            i = this._items[g + r],
                            l = this._items[g + a];
                        if (i.timePointIndex = t, l.timePointIndex = o, this._isHlineFill || (i.plot1Value = e.value[_] ? ? void 0, l.plot2Value = e.value[p] ? ? void 0), null !== v) {
                            const t = g + s - 1;
                            if (t >= 0 && t < this._items.length) {
                                const o = this._items[t];
                                let i;
                                i = v.type === n.AreaBackgroundType.Solid ? {
                                    type: n.AreaBackgroundType.Solid,
                                    colorIndexOrRgba: e.value[v.colorIndexOrRgba + 1]
                                } : {
                                    type: n.AreaBackgroundType.Gradient,
                                    colorIndexOrRgba1: void 0 === v.colorIndexOrRgba1 ? void 0 : e.value[v.colorIndexOrRgba1 + 1],
                                    colorIndexOrRgba2: void 0 === v.colorIndexOrRgba2 ? void 0 : e.value[v.colorIndexOrRgba2 + 1],
                                    value1: void 0 === v.valueIndex1 ? void 0 : e.value[v.valueIndex1 + 1],
                                    value2: void 0 === v.valueIndex2 ? void 0 : e.value[v.valueIndex2 + 1]
                                };
                                const l = o.color = this._getColorByPlotValue(i) ? ? void 0;
                                void 0 !== l && (l.type === n.AreaBackgroundType.Gradient ? (l.color1 = l.color1 && this._generateColor(l.color1, m), l.color2 = l.color2 && this._generateColor(l.color2, m)) : l.color = this._generateColor(l.color, m))
                            }
                        }
                        g += 1
                    }
                    return this._updateImplLight(), !0
                }
                _updateImplLight() {
                    if (this._areaRenderer.setData(null), !this._visible()) return;
                    const e = this._priceScale();
                    if (null === e) return;
                    const t = this._firstValue();
                    if (null === t) return;
                    if (0 === this._items.length) return;
                    let o;
                    if (this._isHlineFill) {
                        const l = this._source.properties().bands[(0, i.ensureNotNull)(this._bandAKey)],
                            r = this._source.properties().bands[(0, i.ensureNotNull)(this._bandBKey)];
                        o = {
                            level1: e.priceToCoordinate(l.value.value(), t),
                            level2: e.priceToCoordinate(r.value.value(), t)
                        }
                    }
                    const r = this._model.timeScale(),
                        a = r.visibleBarsStrictRange();
                    if (null === a) return;
                    const s = e.priceToCoordinateFn(t),
                        d = this._transparency(),
                        p = this._minFirstBarIndex(),
                        v = Math.max(p, a.firstBar()),
                        m = (0, l.lowerbound)(this._items, v, (e, t) => e.timePointIndex < t);
                    if (m >= this._items.length) return;
                    const I = Math.min(this._items.length - 1, (0, l.lowerbound)(this._items, a.lastBar(), (e, t) => e.timePointIndex < t));
                    let g, f;
                    this._isHlineFill ? (g = p === v ? m : Math.max(0, m - 1), f = Math.min(this._items.length - 1, I + 1)) : (g = p === v ? m : c(this._items, m - 1, -1) ? ? m, f = c(this._items, I + 1, 1) ? ? I);
                    const y = this._colorAreas;
                    y.invalidateCache();
                    let x, C = null,
                        B = null,
                        A = null;
                    const b = (e, t, o) => {},
                        k = this._commonColor();
                    let P;
                    k.type === n.AreaBackgroundType.Gradient ? (k.coordinate1 = s(k.value1), k.coordinate2 = s(k.value2), k.color1 = k.color1 && this._generateColor(k.color1, d), k.color2 = k.color2 && this._generateColor(k.color2, d)) : k.color = this._generateColor(k.color, d);
                    let S = 0 === g;
                    for (let e = g; e <= f; e += 1) {
                        const t = this._items[e],
                            i = t.timePointIndex;
                        let l, a;
                        !this._fillGaps && void 0 !== P && i - P > 1 && (C = null), void 0 !== o ? (l = o.level1, a = o.level2) : (l = t.plot1Coordinate = void 0 === t.plot1Value ? void 0 : s(t.plot1Value), a = t.plot2Coordinate = void 0 === t.plot2Value ? void 0 : s(t.plot2Value));
                        const d = t.xCoordinate = r.indexToCoordinate(t.timePointIndex);
                        if (t.color && t.color.type === n.AreaBackgroundType.Gradient && (t.color.coordinate1 = s(t.color.value1), t.color.coordinate2 = s(t.color.value2)), this._fillGaps ? void 0 !== l || void 0 !== a : void 0 !== l && void 0 !== a) {
                            const o = null !== this._colorPlotIndex ? t.color || _ : k;
                            if (b(), !h(A, o) || null === C) {
                                if (null !== C && (void 0 !== l && (C.addPoints1Point(d, l, S), S = !1), void 0 !== a && C.addPoints2Point(d, a)), e === f) continue;
                                A = o;
                                const t = u(o),
                                    i = y.get(t) ? ? new n.AreaBackgroundItemsGroup(o);
                                B = C, C = i.newItem() ? ? this._createAreaBackgroundItem(), i.push(C), y.set(t, i)
                            }
                            void 0 !== l && (C.addPoints1Point(d, l, S), S = !1), void 0 !== a && C.addPoints2Point(d, a)
                        } else this._fillGaps || (A = null, C = null, B = null);
                        P = i, x = t
                    }
                    y.delete(u(_));
                    const w = {
                        barSpacing: this._model.timeScale().barSpacing(),
                        colorAreas: y
                    };
                    this._areaRenderer.setData(w)
                }
                constructor(e, t, o) {
                    this._isHlineFill = !1, this._bandAKey = null, this._bandBKey = null, this._colorPlotIndex = null, this._areaRenderer = new n.AreaBackgroundRenderer, this._dataInvalidated = null, this._viewportInvalidated = !1, this._plIndex1 = null, this._plIndex2 = null, this._items = [], this._colorAreas = new n.CachedMap, this._generateColor = (0, r.generateColorCached)(), this._plotGeometryCache = null, this._source = e, this._model = t, this._fillGaps = !!o ? .fillgaps, this._fillToIntersection = !!o ? .fillToIntersection
                }
            }
        },
        693658(e, t, o) {
            o.d(t, {
                AreaBackgroundPaneView: () => n
            });
            var i = o(826408),
                l = o(805363),
                r = o(659886);
            class n extends l.AbstractFilledAreaPaneView {
                _plotAId() {
                    return (0, i.ensureDefined)(this._source.metaInfo().area)[0].name
                }
                _plotBId() {
                    return (0, i.ensureDefined)(this._source.metaInfo().area)[1].name
                }
                _commonColor() {
                    return {
                        type: r.AreaBackgroundType.Solid,
                        color: this._source.properties().areaBackground.backgroundColor.value()
                    }
                }
                _transparency() {
                    return this._source.properties().areaBackground.transparency ? .value() ? ? 0
                }
                _visible() {
                    return this._source.properties().areaBackground.fillBackground.value()
                }
                _getColorByPlotValue(e) {
                    return this._commonColor()
                }
                constructor(e, t) {
                    super(e, t)
                }
            }
        },
        517471(e, t, o) {
            o.d(t, {
                generateColorCached: () => n
            });
            var i = o(663046),
                l = o(486770),
                r = o(109646);

            function n(e = 1e3) {
                const t = i.default.Cache;
                i.default.Cache = r.CircularCacheBuffer.bind(r.CircularCacheBuffer, e);
                const o = (0, i.default)(l.generateColor, (e, t, o) => `${e}_${t}_${o}`);
                return i.default.Cache = t, o
            }
        }
    }
]);