"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [99594], {
        424174(e, t, s) {
            s.d(t, {
                studyIdsHideInputsMode: () => i
            });
            const i = new Map([
                ["Volume@tv-basicstudies", 0],
                ["AnchoredVWAP@tv-basicstudies", 0],
                ["Footprint@tv-volumebyprice", 0],
                ["TPOPeriodic@tv-volumebyprice", 1],
                ["TPOSessions@tv-volumebyprice", 1]
            ])
        },
        488713(e, t, s) {
            s.d(t, {
                PreferredZOrder: () => i
            });
            var i = function(e) {
                return e[e.AfterMainSeries = 0] = "AfterMainSeries", e
            }({})
        },
        767402(e, t, s) {
            s.d(t, {
                PreferredZOrder: () => i.PreferredZOrder
            });
            var i = s(488713)
        },
        620399(e, t, s) {
            s.d(t, {
                expectedMoveCrosshairLines: () => a
            });
            var i = s(486770),
                r = s(329690),
                n = s(603363);

            function a(e, t) {
                const [s, a] = e.graphics().em().entries().next().value ? ? [], o = void 0 === s ? void 0 : e.properties().childs().graphics.childs().em ? .childs()[s] ? .childs(), l = o ? .topLine ? .childs(), h = o ? .bottomLine ? .childs();
                if (void 0 === a || void 0 === l || void 0 === h) return null;
                const u = function(e, t, s) {
                        const i = e.priceScale(),
                            a = t.timeScale(),
                            o = e.firstValue(),
                            l = (0, r.expectedMoveAnchor)(e);
                        if (null === i || i.isEmpty() || a.isEmpty() || null === o || null === l) return {
                            high: null,
                            low: null
                        };
                        const h = t.crosshairSource();
                        return (0, n.expectedMoveLegendPrices)({
                            ts: a,
                            ps: i,
                            firstValue: o,
                            lastBarIndex: l.index,
                            close: l.close,
                            expirations: s,
                            crosshairIndex: h.visible ? h.index : null
                        })
                    }(e, t, a),
                    c = (e, t) => e.visible.value() ? {
                        price: t,
                        color: (0, i.resetTransparency)(e.color.value())
                    } : null;
                return {
                    high: c(l, u.high),
                    low: c(h, u.low)
                }
            }
        },
        603363(e, t, s) {
            s.d(t, {
                buildExpectedMoveLegendValues: () => o,
                expectedMoveLegendPrices: () => l,
                expectedMoveLegendValueItems: () => a
            });
            var i = s(677772),
                r = s(600801);
            const n = ["emHigh", "emLow"];

            function a() {
                return n.map((e, t) => ({
                    id: e,
                    index: t,
                    orderIndex: t,
                    title: "",
                    visible: !1
                }))
            }

            function o(e) {
                const {
                    high: t,
                    low: s,
                    formatPrice: i,
                    notAvailable: r
                } = e;
                return [t, s].map((e, t) => {
                    const s = e ? .price ? ? null;
                    return { ...a()[t],
                        value: null === s ? r : i(s),
                        visible: null !== e,
                        color: null === s ? void 0 : e ? .color
                    }
                })
            }

            function l(e) {
                const {
                    ts: t,
                    ps: s,
                    firstValue: n,
                    lastBarIndex: a,
                    close: o,
                    crosshairIndex: l
                } = e, h = (0, r.expirationsFromLastBar)(e.expirations, a);
                if (0 === h.length) return {
                    high: null,
                    low: null
                };
                const u = null === l ? t.width() : t.indexToCoordinate(l),
                    c = {
                        ts: t,
                        ps: s,
                        firstValue: n,
                        lastBarIndex: a,
                        close: o,
                        expirations: h
                    };
                return {
                    high: (0, i.expectedMoveLineAtX)(c, 1, u) ? .price ? ? null,
                    low: (0, i.expectedMoveLineAtX)(c, -1, u) ? .price ? ? null
                }
            }
        },
        590863(e, t, s) {
            s.d(t, {
                expectedMovePriceFormatter: () => r
            });
            var i = s(131630);

            function r(e) {
                const t = e.series();
                if ((0, i.shouldBeFormattedAsPercent)(t) || (0, i.shouldBeFormattedAsIndexedTo100)(t)) return (0, i.getPriceValueFormatterForSource)(t);
                const s = e.formatter();
                return s.format.bind(s)
            }
        },
        471278(e, t, s) {
            s.d(t, {
                ovpValuesDisplayLabels: () => r
            });
            var i = s(93738);
            const r = {
                CallsAndPuts: i.t(null, {
                    context: "Option volume profile inputs"
                }, s(272484)),
                OnlyCalls: i.t(null, {
                    context: "Option volume profile inputs"
                }, s(684306)),
                OnlyPuts: i.t(null, {
                    context: "Option volume profile inputs"
                }, s(295966)),
                CallsPlusPuts: i.t(null, {
                    context: "Option volume profile inputs"
                }, s(377634)),
                CallsMinusPuts: i.t(null, {
                    context: "Option volume profile inputs"
                }, s(511985)),
                PutsDividedByCalls: i.t(null, {
                    context: "Option volume profile inputs"
                }, s(736808))
            }
        },
        265796(e, t, s) {
            function i(e) {
                return e.properties().childs().graphics ? .childs().ovp ? .childs().ovp ? .childs().values ? .childs()
            }

            function r(e) {
                return "left" === e.placement.value() ? -1 : 1
            }

            function n(e, t, s) {
                const i = t.crosshairSource();
                return null === i.pane || i.pane !== t.paneForSource(e) ? null : e.histogramGeometry().legendData(i.originX(), i.originY(), s)
            }
            s.d(t, {
                ovpRowUnderCrosshair: () => n,
                ovpValuesProps: () => i,
                ovpValuesSign: () => r
            })
        },
        561081(e, t, s) {
            s.d(t, {
                StudyBaseWindowView: () => a
            });
            var i = s(725050),
                r = s(994836),
                n = s(546798);
            class a extends i.DataWindowView {
                update(e) {
                    e.type !== r.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                items() {
                    return this._invalidated && (this._updateImpl(), this._invalidated = !1), this._items
                }
                study() {
                    return this._study
                }
                _updateImpl() {
                    this._header = this._study.title(n.TitleDisplayTarget.DataWindow), this._title = this._study.title(n.TitleDisplayTarget.DataWindow, !1);
                    const e = this._valueProvider.getValues(this._currentIndex());
                    for (let t = 0; t < e.length; ++t) {
                        const s = e[t],
                            i = this._items[t];
                        i.setValue(s.value), i.setVisible(s.visible), i.setColor(s.color), i.setTitle(s.title)
                    }
                }
                _currentIndex() {
                    const e = this._model.crosshairSource().appliedIndex();
                    return isNaN(e) ? null : e
                }
                constructor(e, t) {
                    super(), this._invalidated = !0, this._study = e, this._model = t, this._valueProvider = this._createValuesProvider(e, t), this._items = this._valueProvider.getItems().map(e => new i.DataWindowItem(e.id, e.title, ""))
                }
            }
        },
        715681(e, t, s) {
            s.d(t, {
                StudyChartFloatingTooltipValuesProvider: () => a
            });
            var i = s(654823),
                r = s(892048),
                n = s(268372);
            class a {
                getItems() {
                    return this._valuesProvider.getItems()
                }
                getValues(e) {
                    const t = this._valuesProvider.getValues(e),
                        s = e => this._study.isPlotVisibleAt(e, n.StudyPlotDisplayTarget.StatusLine);
                    for (const e of t) e.visible = e.visible && (this._hhistBasedStudy || s(e.id));
                    return t
                }
                constructor(e, t, s) {
                    this._study = e, this._model = t, this._hhistBasedStudy = !!e.metaInfo().graphics.hhists, this._valuesProvider = this._hhistBasedStudy ? new r.HHistBasedValuesProvider(e, t, s) : new i.StudyValuesProvider(e, t, s)
                }
            }
        },
        350128(e, t, s) {
            s.d(t, {
                StudyChartFloatingTooltipView: () => a
            });
            var i = s(826408),
                r = s(478243),
                n = s(546798);
            class a {
                destroy() {}
                items() {
                    return this._invalidated && (this._updateImpl(), this._invalidated = !1), this._items
                }
                update(e) {
                    this._invalidated = !0
                }
                _updateImpl() {
                    const e = this._study.chartFloatingTooltipValuesProvider(),
                        t = this._model.crosshairSource().appliedIndex(),
                        s = (0, i.ensureNotNull)(e).getValues(t),
                        a = this._study.titleInParts(n.TitleDisplayTarget.StatusLine),
                        o = a[0];
                    let l = "";
                    if (a.length > 1) {
                        const e = a[1];
                        e.length > 0 && (l = e.join(" "))
                    }
                    this._items = s.filter(r.notUndefined).filter(e => e.visible).map((e, t) => ({ ...this._itemTitle(e, t, o, l),
                        value: e.value,
                        valueColor: e.color
                    }))
                }
                _itemTitle(e, t, s, i) {
                    return {
                        titleText: this._showAllPlotsTitle ? e.title : 0 === t ? s : "",
                        titleInputs: this._showAllPlotsTitle ? "" : 0 === t ? i : ""
                    }
                }
                constructor(e, t, s = !1) {
                    this._items = [], this._invalidated = !0, this._study = e, this._model = t, this._showAllPlotsTitle = s
                }
            }
        },
        499344(e, t, s) {
            s.d(t, {
                StudyDataWindowView: () => n
            });
            var i = s(561081),
                r = s(541802);
            class n extends i.StudyBaseWindowView {
                canShowItems() {
                    const e = this._model.paneForSource(this._study);
                    return !!e ? .maximized().value() || this._model.panes().every(e => !e.maximized().value())
                }
                _createValuesProvider(e, t) {
                    return new r.StudyDataWindowValuesProvider(e, t)
                }
            }
        },
        735931(e, t, s) {
            s.d(t, {
                StudyStatusProvider: () => l
            });
            var i = s(93738),
                r = s(999053),
                n = s(665217),
                a = s(44008);
            const o = i.t(null, void 0, s(15585));
            class l extends a.StudyStatusProviderBase {
                sourceStatusText() {
                    const e = this._source;
                    if (e.status().type === r.StudyStatusType.Error) {
                        const t = e.metaInfo(),
                            s = (0, n.extractPineId)(t.fullId);
                        if (t.scriptIdPart && (0, n.isEdgrPineId)(t.scriptIdPart) || s && (0, n.isEdgrPineId)(s)) return o
                    }
                    return super.sourceStatusText()
                }
            }
        },
        299594(e, t, s) {
            s.d(t, {
                Study: () => Pr,
                emptyPrecalculatedAutoscaleInfo: () => ar
            });
            var i = s(547851),
                r = s(167502),
                n = s(203681),
                a = s(601969),
                o = s(144555),
                l = s(880115),
                h = s(920475),
                u = s(826408),
                c = s(478243),
                d = s(48580),
                p = s(452938),
                _ = s(903919),
                f = s(122626),
                m = s(461165),
                y = s(138615),
                g = s(722938),
                b = s(317701),
                S = s(766848),
                v = s(555318),
                P = s(238182),
                I = s(350538),
                w = s(424174),
                C = s(762304),
                V = s(100595),
                x = s.n(V);
            var T = s(93738),
                A = s(729623),
                M = s(154590);
            var R = s(29197),
                D = s(654272);
            var O = s(122993),
                F = s(720263),
                B = s(978120);

            function E(e, t, s) {
                const i = Object.keys(t);
                for (let r = 0; r < i.length; r++) {
                    const n = i[r],
                        a = t[n],
                        o = n.split(".");
                    "defaults" === o[0] && o.splice(0, 1), (0, u.assert)(o.length > 1, "Unexpectedly short json path");
                    let l = [...e];
                    for (let e = 0; e < o.length - 1; ++e) {
                        const t = o[e];
                        l = l.map(e => e ? e[t] : null)
                    }
                    s(l, o[o.length - 1], a)
                }
            }
            var k = s(696342),
                N = s(670801);
            const L = (0, d.getLogger)("Pine.ScriptLib");

            function H(e, t, s, i = null, r, n) {
                return L.logNormal("patchPropertiesAsync"), n = n ? ? void 0 === r, new Promise((a, o) => {
                    if (!t.TVScriptMetaInfoExprs) return void a(e);
                    const l = t.TVScriptMetaInfoExprs.tree || "",
                        h = t.TVScriptMetaInfoExprs.patchMap || {};
                    (0, N.evalMetaInfoExprsAsync)(l, s).then(s => {
                        if (!s) return void a(e);
                        if (i ? .aborted) return;
                        const o = e.childs().inputs.childs().text.value(),
                            l = s.rootValues;
                        E([e, t.defaults, t], h, (t, s, i) => {
                            const a = l[i],
                                o = t[0],
                                h = t[1],
                                u = t[2];
                            if (n || void 0 !== r ? .[i] && r[i] !== a)
                                if (h ? .hasOwnProperty(s) && u ? .hasOwnProperty(s) && L.logError(`Inconsistent meta info structure: both defaults and meta have property ${s}`), h ? .hasOwnProperty(s)) {
                                    const t = o[s];
                                    e.childs() ? .patchMetaInfoDefaults ? .value() ? ((n || t.value() === h[s]) && t.setValue(a), h[s] = a) : t.setValue(a)
                                } else u[s] = a
                        }), void 0 !== r && Object.keys(l).forEach(e => {
                            void 0 !== r[e] && (r[e] = l[e])
                        });
                        const u = e.childs().inputs.childs().text.value();
                        o && !u && (0, k.getPersistentLogger)() ? .addPersistentLogEntry(`Detected invalid meta info evaluation expression result: IL code input value is empty, id: ${t.fullId}`, d.LOGLEVEL.ERROR, "PineMetaInfoValidation"), a(e)
                    }, o)
                })
            }
            var W = s(17862),
                U = s(685878),
                G = s(450001);
            class j {
                destroy() {
                    this._alertsCollection.destroy(), this._destroyAlertsListSubscriptions ? .(), this._alertSeriesId.release()
                }
                alerts() {
                    return this._alerts.readonly()
                }
                _updateAlertsList(e) {
                    if (this._destroyAlertsListSubscriptions ? .(), this._destroyAlertsListSubscriptions = void 0, e) {
                        const t = this._updateAlerts.bind(this);
                        e.alerts().subscribe(t), this._destroyAlertsListSubscriptions = () => e.alerts().unsubscribe(t)
                    }
                    this._updateAlerts()
                }
                _updateAlerts() {
                    const e = this._alertsCollection.value(),
                        t = this._alertSeriesId.value();
                    if (!e || !t) return void this._alerts.setValue([]);
                    const s = e.alerts().value().filter(e => e.active().value() && e.canUseInStudySourceModel(t)).map(e => ({
                        title: e.description(),
                        canDisplayOnStatusView: () => e.isAlertPresentOnTarget(G.AlertChartDisplayTarget.StatusView)
                    }));
                    this._alerts.setValue(s)
                }
                constructor(e, t) {
                    this._alerts = new y.WatchedObject([]), this._alertSeriesId = t, this._alertsCollection = e.alertsCollection().spawn(), this._alertsCollection.subscribe(this._updateAlertsList.bind(this), {
                        callWithLast: !0
                    }), this._alertSeriesId.subscribe(this._updateAlerts.bind(this), {
                        callWithLast: !0
                    })
                }
            }
            var z = s(891837),
                $ = s(44681),
                K = s(22651),
                q = s(992484),
                Y = s(345228),
                J = s(486770),
                X = s(133503),
                Z = s(802888),
                Q = s(999053),
                ee = s(869191),
                te = s(465730),
                se = s(776701),
                ie = s(123166),
                re = s(406099);
            const ne = (0, u.ensureDefined)((0, re.getFontSize)(se.PlotSymbolSize.Auto));

            function ae(e, t) {
                const s = Array.from(e),
                    i = new Set;
                for (const e of s)
                    if (!(e.rowSpan <= 1 && e.colSpan <= 1))
                        for (let t = e.row; t < e.row + e.rowSpan; t++)
                            for (let s = e.column; s < e.column + e.colSpan; s++) t === e.row && s === e.column || i.add(`${t}:${s}`);
                const r = [];
                for (const e of s) {
                    if (i.has(`${e.row}:${e.column}`)) continue;
                    const s = t(e.textColorIndex);
                    if (null === s) continue;
                    const {
                        bold: n,
                        italic: a
                    } = (0, ie.convertDwgTextFormattingToObject)(e.textFormatting);
                    r.push({
                        row: e.row,
                        column: e.column,
                        rowSpan: e.rowSpan,
                        colSpan: e.colSpan,
                        text: e.text,
                        tooltip: e.tooltip,
                        textColor: s,
                        backgroundColor: t(e.backgroundColorIndex) ? ? "transparent",
                        horizontalAlign: e.horizontalTextAlignment,
                        verticalAlign: e.verticalTextAlignment,
                        fontSize: (0, re.getFontSize)(e.fontSize) ? ? ne,
                        monospace: e.fontType === te.DwgTableCellFontType.Monospace,
                        bold: n,
                        italic: a,
                        widthPercent: e.widthInPercentsOfPaneWidth,
                        heightPercent: e.heightInPercentOfPaneHeight
                    })
                }
                return r.sort((e, t) => e.row - t.row || e.column - t.column), r
            }
            const oe = [];
            class le {
                hasExternalViews() {
                    return this._hasExternalViews
                }
                data() {
                    return this._data.readonly()
                }
                recalculationState() {
                    return this._recalculationState.readonly()
                }
                syncGraphics(e) {
                    const t = this._graphics === e;
                    this._graphics = e, this._isTracking && (t ? (this._subscribeToSets(), this._flush()) : this._reindex())
                }
                destroy() {
                    this._stopTracking(), this._study.statusWV().unsubscribe(this._onStatusChangedBound), this._hasExternalViews.destroy(), this._recalculationState.destroy()
                }
                _onExternalViewsChanged() {
                    this._hasExternalViews.value() ? this._startTracking() : this._stopTracking()
                }
                _onStatusChanged(e) {
                    const t = he(e);
                    if (null === t) return;
                    const s = "recalculating" === this._recalculationState.value();
                    this._recalculationState.setValue(t), s && this._isTracking && this._flush()
                }
                _startTracking() {
                    this._isTracking = !0, this._hiddenStyles = _e(this._study), de(this._study) ? .subscribe(this, this._onStylesChangedBound), pe(this._study) ? .subscribe(this, this._onPalettesChangedBound), this._reindex()
                }
                _stopTracking() {
                    this._isTracking = !1, this._unsubscribeFromSets(), de(this._study) ? .unsubscribeAll(this), pe(this._study) ? .unsubscribeAll(this), this._clearIndex(), this._data.setValue(oe)
                }
                _reindex() {
                    this._unsubscribeFromSets(), this._clearIndex(), this._subscribeToSets(),
                        this._flush()
                }
                _clearIndex() {
                    this._tableSources.clear(), this._cellsByTableId.clear(), this._builtTables.clear(), this._staleTableIds.clear(), this._visibleTableIds = null
                }
                _subscribeToSets() {
                    const e = this._graphics;
                    if (!(e instanceof ee.LiveStudyGraphics)) return e.dwgtables().forEach((e, t) => {
                        e.forEach(e => this._ingestTables(t, null, e))
                    }), void e.dwgtablecells().forEach((e, t) => this._ingestCells(t, e));
                    e.observableDwgtables().forEach((e, t) => {
                        e.forEach(e => this._subscribeToTables(t, e))
                    }), e.observableDwgtablecells().forEach((e, t) => this._subscribeToCells(t, e))
                }
                _subscribeToTables(e, t) {
                    this._subscribedSets.has(t) || (this._subscribedSets.add(t), t.changed().subscribe(this, s => this._onTablesChanged(e, t, s)), t.cleared().subscribe(this, () => this._onTablesCleared(t)), this._ingestTables(e, t, t))
                }
                _subscribeToCells(e, t) {
                    this._subscribedSets.has(t) || (this._subscribedSets.add(t), t.changed().subscribe(this, t => this._onCellsChanged(e, t)), t.cleared().subscribe(this, () => this._onCellsCleared(e)), this._ingestCells(e, t))
                }
                _unsubscribeFromSets() {
                    this._subscribedSets.forEach(e => {
                        e.changed().unsubscribeAll(this), e.cleared().unsubscribeAll(this)
                    }), this._subscribedSets.clear()
                }
                _ingestTables(e, t, s) {
                    s.forEach(s => this._addTable(s, e, t))
                }
                _ingestCells(e, t) {
                    t.forEach(t => this._addCell(e, t))
                }
                _addTable(e, t, s) {
                    this._tableSources.set(e.id, {
                        table: e,
                        styleId: t,
                        tableSet: s
                    }), this._staleTableIds.add(e.id), this._visibleTableIds = null
                }
                _addCell(e, t) {
                    (function(e, t) {
                        let s = e.get(t);
                        void 0 === s && (s = new Map, e.set(t, s));
                        return s
                    })(this._cellsOfTable(t.tableId), e).set(ce(t), t), this._staleTableIds.add(t.tableId)
                }
                _removeCell(e, t) {
                    const s = this._cellsByTableId.get(t.tableId),
                        i = s ? .get(e);
                    void 0 !== s && void 0 !== i && (i.delete(ce(t)), 0 === i.size && s.delete(e), 0 === s.size && this._cellsByTableId.delete(t.tableId))
                }
                _removeTable(e) {
                    this._tableSources.delete(e), this._builtTables.delete(e), this._staleTableIds.delete(e), this._visibleTableIds = null
                }
                _onTablesChanged(e, t, s) {
                    s.removed.forEach(e => this._removeTable(e.id)), s.created.forEach(s => this._addTable(s, e, t)), this._subscribeToSets(), this._scheduleFlush()
                }
                _onTablesCleared(e) {
                    const t = [];
                    this._tableSources.forEach((s, i) => {
                        s.tableSet === e && t.push(i)
                    }), t.forEach(e => this._removeTable(e)), this._scheduleFlush()
                }
                _onCellsChanged(e, t) {
                    t.removed.forEach(t => {
                        this._removeCell(e, t), this._staleTableIds.add(t.tableId)
                    }), t.created.forEach(t => this._addCell(e, t)), this._subscribeToSets(), this._scheduleFlush()
                }
                _onCellsCleared(e) {
                    this._cellsByTableId.forEach((t, s) => {
                        t.delete(e) && this._staleTableIds.add(s), 0 === t.size && this._cellsByTableId.delete(s)
                    }), this._scheduleFlush()
                }
                _onStylesChanged() {
                    this._hiddenStyles = _e(this._study), this._visibleTableIds = null, this._scheduleFlush()
                }
                _onPalettesChanged() {
                    this._tableSources.forEach((e, t) => this._staleTableIds.add(t)), this._scheduleFlush()
                }
                _cellsOfTable(e) {
                    let t = this._cellsByTableId.get(e);
                    return void 0 === t && (t = new Map, this._cellsByTableId.set(e, t)), t
                }
                _tableCells(e) {
                    const t = [];
                    return this._cellsByTableId.get(e) ? .forEach(e => {
                        e.forEach(e => t.push(e))
                    }), t
                }
                _scheduleFlush() {
                    this._flushScheduled || (this._flushScheduled = !0, Promise.resolve().then(() => {
                        this._flushScheduled = !1, this._isTracking && this._flush()
                    }))
                }
                _flush() {
                    if (!this._isTracking) return void this._data.setValue(oe);
                    if ("recalculating" === this._recalculationState.value()) return;
                    this._staleTableIds.forEach(e => {
                        const t = this._tableSources.get(e);
                        var s, i, r;
                        void 0 !== t ? this._builtTables.set(e, (s = t.table, i = this._tableCells(e), r = this._resolveColor, {
                            id: String(s.id),
                            rows: s.rows,
                            columns: s.columns,
                            backgroundColor: r(s.backgroundColorIndex) ? ? "transparent",
                            frameColor: r(s.frameColorIndex) ? ? "transparent",
                            frameWidth: s.frameWidth,
                            borderColor: r(s.borderColorIndex) ? ? "transparent",
                            borderWidth: s.borderWidth,
                            cells: ae(i, r)
                        })) : this._builtTables.delete(e)
                    }), this._staleTableIds.clear(), null === this._visibleTableIds && (this._visibleTableIds = Array.from(this._tableSources.keys()).filter(e => !this._hiddenStyles.has((0, u.ensureDefined)(this._tableSources.get(e)).styleId)).sort((e, t) => e - t));
                    const e = [];
                    this._visibleTableIds.forEach(t => {
                        const s = this._builtTables.get(t);
                        void 0 !== s && e.push(s)
                    }), this._data.setValue(e)
                }
                constructor(e) {
                    this._data = new y.WatchedObject(oe, ue), this._tableSources = new Map, this._cellsByTableId = new Map, this._builtTables = new Map, this._staleTableIds = new Set, this._subscribedSets = new Set, this._onStatusChangedBound = this._onStatusChanged.bind(this), this._onStylesChangedBound = this._onStylesChanged.bind(this), this._onPalettesChangedBound = this._onPalettesChanged.bind(this), this._visibleTableIds = null, this._isTracking = !1, this._flushScheduled = !1, this._study = e, this._graphics = e.graphics(), this._hiddenStyles = _e(e), this._resolveColor = fe(e), this._hasExternalViews = e.hasExternalViews().spawn(), this._recalculationState = new m.WatchedValue(he(e.status()) ? ? "recalculating"), this._hasExternalViews.subscribe(this._onExternalViewsChanged.bind(this)), this._study.statusWV().subscribe(this._onStatusChangedBound), this._hasExternalViews.value() && this._startTracking()
                }
            }

            function he(e) {
                switch (e.type) {
                    case Q.StudyStatusType.Loading:
                        return "recalculating";
                    case Q.StudyStatusType.Completed:
                        return "recalculated";
                    case Q.StudyStatusType.Error:
                        return "failed";
                    case Q.StudyStatusType.Undefined:
                        return null
                }
            }

            function ue(e, t) {
                return e.length === t.length && e.every((e, s) => e === t[s])
            }

            function ce(e) {
                return `${e.row}:${e.column}`
            }

            function de(e) {
                return e.properties().childs().graphics.childs().dwgtables
            }

            function pe(e) {
                return e.properties().childs().palettes.childs().palette_common
            }

            function _e(e) {
                const t = new Set,
                    s = de(e);
                if (void 0 === s) return t;
                const i = s.childs();
                for (const e of s.childNames()) i[e] ? .childs().visible.value() || t.add(e);
                return t
            }

            function fe(e) {
                const t = (0, Z.rgbaFromIntegerCached)();
                return s => {
                    if (e.metaInfo().isRGB) return t(s);
                    const i = pe(e) ? .childs().colors.childs()[s];
                    return i ? i.childs().color.value() : null
                }
            }

            function me(e) {
                return (e.tiles ? ? []).filter(e => "table" === e.type)
            }

            function ye(e) {
                return me(e).length > 0
            }
            const ge = [];
            class be {
                tiles() {
                    return this._tiles.readonly()
                }
                destroy() {
                    this._graphics.changed().unsubscribeAll(this), this._study.statusWV().unsubscribe(this._onStatusChanged), this._study.metaInfoWV().unsubscribe(this._onMetaInfoChanged),
                        this._study.properties().childs().palettes.childs().palette_common ? .unsubscribeAll(this), this._slots.forEach(e => e.value.destroy()), this._slots.clear(), this._tiles.destroy(), this._recalculationState.destroy()
                }
                _onGraphicsChanged(e) {
                    e.forEach(e => {
                        const t = this._slots.get(e);
                        void 0 !== t && (t.isStale = !0)
                    }), this._publishStaleData()
                }
                _onPalettesChanged() {
                    this._slots.forEach(e => {
                        e.isStale = !0
                    }), this._publishStaleData()
                }
                _updateTiles() {
                    const e = new Map(this._tiles.value().map(e => [e.id, e])),
                        t = me(this._study.metaInfo()).map(t => {
                            const s = this._createTile(t),
                                i = e.get(s.id);
                            return void 0 !== i && (a = s, "table" === (n = i).type && n.title === a.title && n.description === a.description && n.grid === a.grid && (0, r.default)(n.columns, a.columns)) ? i : s;
                            var n, a
                        });
                    this._tiles.setValue(t), this._slots.forEach((e, t) => this._dropUndeclaredSlot(t, e))
                }
                _createTile(e) {
                    const t = this._priceFormat();
                    return {
                        id: e.id,
                        type: "table",
                        title: e.title,
                        description: e.description,
                        grid: e.grid,
                        columns: e.columns.map(e => ({
                            title: e.title,
                            format: e.format ? ? null,
                            ..."price" === e.format && void 0 !== t ? {
                                priceFormat: t
                            } : {},
                            sortable: e.sortable,
                            visible: "none" !== e.display
                        })),
                        createWatchedData: () => this._createWatchedData(e.id),
                        recalculationState: () => this._recalculationState.readonly()
                    }
                }
                _priceFormat() {
                    const e = this._study.symbolSource().symbolInfo();
                    return null === e ? void 0 : {
                        priceScale: e.pricescale,
                        minMove: e.minmov
                    }
                }
                _createWatchedData(e) {
                    let t = this._slots.get(e);
                    void 0 === t && (t = {
                        value: new y.WatchedObject(null, r.default),
                        references: 0,
                        isStale: !0
                    }, this._slots.set(e, t));
                    const s = t;
                    return s.references += 1, this._publishStaleData(), s.value.spawn(() => {
                        s.references -= 1, this._dropUndeclaredSlot(e, s)
                    }).ownership()
                }
                _dropUndeclaredSlot(e, t) {
                    t.references > 0 || this._slots.get(e) !== t || this._tiles.value().some(t => t.id === e) || (t.value.destroy(), this._slots.delete(e))
                }
                _publishStaleData() {
                    "recalculating" !== this._recalculationState.value() && this._slots.forEach((e, t) => {
                        e.isStale && e.references > 0 && (e.isStale = !1, e.value.setValue(this._buildData(t)))
                    })
                }
                _buildData(e) {
                    const t = this._graphics.table(e);
                    if (void 0 === t) return null;
                    const s = [];
                    return this._graphics.cells(t.id) ? .forEach(e => {
                        s.push({
                            col: e.col,
                            row: e.row,
                            value: e.v,
                            textColor: this._resolveOptionalColor(e.tc),
                            backgroundColor: this._resolveOptionalColor(e.bgc),
                            ...void 0 !== e.tt && "" !== e.tt ? {
                                tooltip: e.tt
                            } : {}
                        })
                    }), s.sort((e, t) => e.row - t.row || e.col - t.col), {
                        id: e,
                        rows: t.rows,
                        columns: t.cols,
                        cells: s
                    }
                }
                _resolveOptionalColor(e) {
                    return null == e ? null : this._resolveColor(e)
                }
                constructor(e, t) {
                    this._tiles = new y.WatchedObject(ge, Se), this._slots = new Map, this._onStatusChanged = e => {
                            const t = he(e);
                            if (null === t) return;
                            const s = "recalculating" === this._recalculationState.value();
                            this._recalculationState.setValue(t), s && (this._updateTiles(), this._publishStaleData())
                        }, this._onMetaInfoChanged = () => {
                            this._updateTiles()
                        }, this._study = e, this._graphics = t, this._resolveColor = fe(e), this._recalculationState = new m.WatchedValue(he(e.status()) ? ? "recalculating"), this._graphics.changed().subscribe(this, this._onGraphicsChanged), this._study.statusWV().subscribe(this._onStatusChanged), this._study.metaInfoWV().subscribe(this._onMetaInfoChanged),
                        this._study.properties().childs().palettes.childs().palette_common ? .subscribe(this, this._onPalettesChanged), this._updateTiles()
                }
            }

            function Se(e, t) {
                return e.length === t.length && e.every((e, s) => e === t[s])
            }
            class ve {
                changed() {
                    return this._changed
                }
                table(e) {
                    for (const t of this._tables.values())
                        if (t.mid === e) return t
                }
                cells(e) {
                    return this._cellsByTableId.get(e)
                }
                applyUpdate(e) {
                    const t = new Set,
                        s = new Set;
                    e.erase ? .forEach(e => this._erase(e, t, s)), void 0 !== e.create && this._create(e.create, t), this._fireChanged(t, s)
                }
                clear() {
                    const e = this._eraseAll();
                    this._fireChanged(new Set, e)
                }
                _erase(e, t, s) {
                    if ("all" !== e.action) switch (e.type) {
                        case "tiletables":
                            {
                                const t = this._tables.get(e.id);void 0 !== t && (this._tables.delete(e.id), s.add(t.mid)),
                                this._cellsByTableId.get(e.id) ? .forEach(e => this._tableIdByCellId.delete(e.id)),
                                this._cellsByTableId.delete(e.id);
                                break
                            }
                        case "tiletablecells":
                            {
                                const s = this._tableIdByCellId.get(e.id);
                                if (void 0 === s) break;this._tableIdByCellId.delete(e.id);
                                const i = this._cellsByTableId.get(s);i ? .delete(e.id),
                                0 === i ? .size && this._cellsByTableId.delete(s),
                                t.add(s);
                                break
                            }
                    } else this._eraseAll().forEach(e => s.add(e))
                }
                _create(e, t) {
                    e.tiletables ? .forEach(({
                        data: e
                    }) => {
                        e.forEach(e => {
                            this._tables.set(e.id, e), t.add(e.id)
                        })
                    }), e.tiletablecells ? .forEach(({
                        data: e
                    }) => {
                        e.forEach(e => {
                            let s = this._cellsByTableId.get(e.tid);
                            void 0 === s && (s = new Map, this._cellsByTableId.set(e.tid, s)), s.set(e.id, e), this._tableIdByCellId.set(e.id, e.tid), t.add(e.tid)
                        })
                    })
                }
                _eraseAll() {
                    const e = new Set;
                    return this._tables.forEach(t => e.add(t.mid)), this._tables.clear(), this._cellsByTableId.clear(), this._tableIdByCellId.clear(), e
                }
                _fireChanged(e, t) {
                    e.forEach(e => {
                        const s = this._tables.get(e);
                        void 0 !== s && t.add(s.mid)
                    }), t.size > 0 && this._changed.fire(t)
                }
                constructor() {
                    this._tables = new Map, this._cellsByTableId = new Map, this._tableIdByCellId = new Map, this._changed = new g.Delegate
                }
            }
            var Pe = s(153855);

            function Ie(e) {
                return (0, Pe.isFeatureEnabled)("pine_tiles") && ye(e)
            }
            var we = s(630055),
                Ce = s(767402),
                Ve = s(546798),
                xe = s(933129),
                Te = s(654399),
                Ae = s(780207),
                Me = s(488422),
                Re = s(735797),
                De = s(551765),
                Oe = s(561081),
                Fe = s(393614),
                Be = s(358078),
                Ee = s(654823),
                ke = s(268372),
                Ne = s(881605);
            class Le extends Ne.StudyLegendValuesProviderBase {
                _isVisibleInStatusLine(e) {
                    return this._study.isPlotVisibleAt(e, ke.StudyPlotDisplayTarget.StatusLine)
                }
                constructor(e, t, s, i) {
                    super(e, t, new Ee.StudyValuesProvider(e, t, s), i)
                }
            }
            var He = s(756067),
                We = s(880098),
                Ue = s(739643),
                Ge = s(146883),
                je = s(131630),
                ze = s(265796),
                $e = s(9017),
                Ke = s(471278),
                qe = s(94249);
            const Ye = ["ovpDisplayMode", "ovpCalls", "ovpPuts", "ovpTotal", "ovpStrike"];

            function Je() {
                return Ye.map((e, t) => ({
                    id: e,
                    index: t,
                    orderIndex: t,
                    title: "",
                    visible: !1
                }))
            }
            const Xe = {
                    CallsAndPuts: "calls",
                    OnlyCalls: "calls",
                    OnlyPuts: "puts",
                    CallsPlusPuts: "total",
                    CallsMinusPuts: "callsMinusPuts",
                    PutsDividedByCalls: "putCall"
                },
                Ze = T.t(null, {
                    context: "OVP legend"
                }, s(109174)),
                Qe = He.isAnyMobile;
            class et {
                getItems() {
                    return this._emptyValues
                }
                getValues(e) {
                    const t = this._emptyValues.map(e => ({ ...e
                        })),
                        s = this._study.isVisible();
                    for (const e of t) e.visible = s, e.value = We.notAvailable;
                    if (this._hideValues()) return t;
                    const i = (0, ze.ovpValuesProps)(this._study);
                    if (void 0 === i) return t;
                    const r = (0, ze.ovpRowUnderCrosshair)(this._study, this._model, (0, ze.ovpValuesSign)(i)) ? .row ? ? null,
                        n = function(e) {
                            const {
                                display: t,
                                row: s,
                                formatVolume: i,
                                formatStrike: r,
                                notAvailable: n,
                                colors: a
                            } = e, o = "CallsAndPuts" === t, l = null === s ? n : o ? i(s.call) : (0, qe.formatOvpRowLabel)(s, $e.displayModes[t], i) ? ? n, h = [Ke.ovpValuesDisplayLabels[t], l, null !== s && o ? i(s.put) : n, null !== s && o ? i(s.call + s.put) : n, null !== s ? `${Ze} ${r(s.price)}` : n], u = [!0, !0, o, o, !0], c = [void 0, a[Xe[t]], a.puts, a.total, void 0];
                            return Je().map((e, t) => ({ ...e,
                                value: h[t],
                                visible: u[t],
                                color: h[t] === n ? void 0 : c[t]
                            }))
                        }({
                            display: i.display.value(),
                            row: r,
                            formatVolume: this._formatVolume,
                            formatStrike: (0, je.getPriceValueFormatterForSource)(this._model.mainSeries()),
                            notAvailable: We.notAvailable,
                            colors: {
                                calls: (0, J.resetTransparency)(i.callsColor.value()),
                                puts: (0, J.resetTransparency)(i.putsColor.value()),
                                total: (0, J.resetTransparency)(i.callsPlusPutsColor.value()),
                                callsMinusPuts: (0, J.resetTransparency)(i.callsMinusPutsColor.value()),
                                putCall: (0, J.resetTransparency)(i.putcDividedWithCallsColor.value())
                            }
                        });
                    for (let e = 0; e < t.length; e++) t[e].value = n[e].value, t[e].visible = n[e].visible && s, t[e].color = n[e].color;
                    return t
                }
                _hideValues() {
                    return Qe && (null === this._model.crosshairSource().pane || (0, Ue.isLineToolName)(A.tool.value()) || null !== this._model.lineBeingEdited())
                }
                constructor(e, t) {
                    this._formatVolume = (0, Ge.getVolumeFormatterCached)(), this._emptyValues = Je().map(e => ({ ...e,
                        value: We.notAvailable
                    })), this._study = e, this._model = t
                }
            }
            class tt extends Ne.StudyLegendValuesProviderBase {
                _isVisibleInStatusLine() {
                    return !0
                }
                constructor(e, t, s, i) {
                    super(e, t, new et(e, t), i)
                }
            }
            var st = s(603363),
                it = s(620399),
                rt = s(590863);
            class nt {
                getItems() {
                    return this._emptyValues
                }
                getValues() {
                    const e = this._emptyValues.map(e => ({ ...e
                        })),
                        t = (0, it.expectedMoveCrosshairLines)(this._study, this._model);
                    if (null === t) return e;
                    const s = this._study.isVisible(),
                        i = (0, st.buildExpectedMoveLegendValues)({
                            high: t.high,
                            low: t.low,
                            formatPrice: (0, rt.expectedMovePriceFormatter)(this._study),
                            notAvailable: We.notAvailable
                        });
                    for (let t = 0; t < e.length; t++) e[t].value = i[t].value, e[t].visible = i[t].visible && s, e[t].color = i[t].color;
                    return e
                }
                constructor(e, t) {
                    this._emptyValues = (0, st.expectedMoveLegendValueItems)().map(e => ({ ...e,
                        value: We.notAvailable
                    })), this._study = e, this._model = t
                }
            }
            class at extends Ne.StudyLegendValuesProviderBase {
                _isVisibleInStatusLine() {
                    return !0
                }
                constructor(e, t, s, i) {
                    super(e, t, new nt(e, t), i)
                }
            }

            function ot(e, t, s, i) {
                return void 0 !== e.metaInfo().graphics.ovp ? new tt(e, t, s, i) : void 0 !== e.metaInfo().graphics.em ? new at(e, t, s, i) : void 0 !== e.metaInfo().graphics.hhists ? new Be.HHistBasedStudyLegendValuesProvider(e, t, s, i) : new Le(e, t, s, i)
            }
            class lt extends Oe.StudyBaseWindowView {
                areValuesVisible() {
                    return this._showStudyValues.value()
                }
                additional() {
                    return null
                }
                destroy() {
                    this._showStudyValues.unsubscribeAll(this);
                    const e = this._study.properties();
                    e.childs().showLegendValues.unsubscribeAll(this);
                    const t = this._study.metaInfo().plots,
                        s = new Set;
                    t.forEach(t => {
                        if ((0, ke.isOhlcPlot)(t)) {
                            const i = t.target;
                            if (s.has(i)) return;
                            s.add(i),
                                e.childs().ohlcPlots.childs()[i].childs().display.unsubscribeAll(this)
                        } else(0, ke.isPlotSupportDisplay)(t) && e.childs().styles.childs()[t.id] ? .childs().display.unsubscribeAll(this)
                    })
                }
                _createValuesProvider(e, t) {
                    return ot(e, t)
                }
                constructor(e, t) {
                    super(e, t), this._showStudyValues = t.properties().childs().paneProperties.childs().legendProperties.childs().showStudyValues, this._showStudyValues.subscribe(this, () => this.update((0, Fe.sourceChangeEvent)(e.id())));
                    const s = this._study.properties();
                    s.childs().showLegendValues.subscribe(this, () => this.update((0, Fe.sourceChangeEvent)(e.id())));
                    const i = this._study.metaInfo().plots,
                        r = new Set;
                    i.forEach(t => {
                        if ((0, ke.isOhlcPlot)(t)) {
                            const i = t.target;
                            if (r.has(i)) return;
                            r.add(i), s.childs().ohlcPlots.childs()[i].childs().display.subscribe(this, () => this.update((0, Fe.sourceChangeEvent)(e.id())))
                        } else(0, ke.isPlotSupportDisplay)(t) && s.childs().styles.childs()[t.id] ? .childs().display.subscribe(this, () => this.update((0, Fe.sourceChangeEvent)(e.id())))
                    })
                }
            }
            var ht = s(916031),
                ut = s(556403),
                ct = s(325347),
                dt = s(708262),
                pt = s(735931),
                _t = s(715681),
                ft = s(953660),
                mt = s.n(ft),
                yt = s(502568);

            function gt(e, t) {
                return e ? ? t
            }

            function bt(e) {
                return void 0 === e || "" === e ? "" : mt()(e.slice(0, 40))[0] ? ? ""
            }

            function St(e) {
                return "" === bt(e).trim()
            }

            function vt(e) {
                return void 0 !== e && "" !== e.trim()
            }

            function Pt(e, t) {
                let s = e;
                switch (t) {
                    case se.PlotSymbolSize.Tiny:
                        s = .3 * e;
                        break;
                    case se.PlotSymbolSize.Small:
                        s = .6 * e;
                        break;
                    case se.PlotSymbolSize.Normal:
                        s = e;
                        break;
                    case se.PlotSymbolSize.Large:
                        s = 1.5 * e;
                        break;
                    case se.PlotSymbolSize.Huge:
                        s = 2 * e
                }
                return "number" == typeof t && t > 0 && (s = t), s
            }

            function It(e, t) {
                return e ? Pt(50, e) : Math.round(t)
            }

            function wt(e, t) {
                const s = e ? Pt(25, e) : Math.round(t / 2);
                return Math.max(s, 1)
            }

            function Ct(e, t, s) {
                let i = 0;
                switch (e) {
                    case v.MarkLocation.AboveBar:
                    case v.MarkLocation.Bottom:
                        i = -t;
                        break;
                    case v.MarkLocation.BelowBar:
                    case v.MarkLocation.Top:
                        i = t
                }
                return s && (i *= -1), i
            }

            function Vt(e) {
                return (0, yt.cleanButAmpersand)(e.replace(/\\n/gm, "\n"), !0)
            }

            function xt(e) {
                if (void 0 === e || "" === e.trim()) return 0;
                return 12 * e.replace(/\\n/gm, "\n").split(/[^\S\r\n]*(?:\r\n|\r|\n)/).length + 2
            }

            function Tt(e) {
                return e === v.MarkLocation.Top || e === v.MarkLocation.Bottom
            }

            function At(e, t) {
                return {
                    topPixelMargin: Math.max(0, Math.ceil(-e)),
                    bottomPixelMargin: Math.max(0, Math.ceil(t))
                }
            }

            function Mt(e, t, s, i) {
                if (Tt(e)) return {
                    topPixelMargin: 0,
                    bottomPixelMargin: 0
                };
                const r = Ct(e, t, i),
                    n = r > 0 ? 1 : -1,
                    a = Math.trunc(t / 6),
                    o = r - n * Math.round(t / 2) + (n > 0 ? a : -t);
                let l = o,
                    h = o + t;
                if (t <= 4 && r < 0 && (l = Math.min(l, o - t)), s > 0) {
                    const [e, i] = function(e, t, s) {
                        return s > 0 ? [e, e + t] : [e - t, e]
                    }(r + n * t, s, n);
                    l = Math.min(l, e), h = Math.max(h, i)
                }
                return At(l, h)
            }

            function Rt(e, t, s, i, r) {
                if (Tt(e)) return {
                    topPixelMargin: 0,
                    bottomPixelMargin: 0
                };
                const n = Ct(e, Math.round(1.5 * t), i),
                    a = n > 0 ? 1 : -1,
                    o = function(e, t, s, i) {
                        const r = t / 2;
                        switch (e) {
                            case "shape_flag":
                                return {
                                    above: r + Math.max(0, (t - 3) / 3),
                                    below: r
                                };
                            case "shape_diamond":
                                {
                                    const e = Math.round(r);
                                    return {
                                        above: e,
                                        below: e
                                    }
                                }
                            case "shape_triangle_up":
                            case "shape_triangle_down":
                                {
                                    const s = ("shape_triangle_up" === e ? 2 : 1) * Math.round(t / 3);
                                    return {
                                        above: s,
                                        below: Math.max(0, t - s)
                                    }
                                }
                            case "shape_label_up":
                            case "shape_label_down":
                                {
                                    const t = Math.round(.65 * r) + .5,
                                        n = s > 0 ? s + 2 * t : 2.5 * t,
                                        a = s > 0;
                                    return "shape_label_up" === e ? a && i < 0 ? {
                                        above: n,
                                        below: t
                                    } : {
                                        above: 0,
                                        below: t + n
                                    } : a && i > 0 ? {
                                        above: t,
                                        below: n
                                    } : {
                                        above: t + n,
                                        below: 0
                                    }
                                }
                            default:
                                return {
                                    above: r,
                                    below: r
                                }
                        }
                    }(r, t, s, n);
                let l = o.above,
                    h = o.below;
                return s > 0 && ! function(e) {
                    return "shape_label_up" === e || "shape_label_down" === e
                }(r) && (a > 0 ? h = Math.max(h, t + s) : l = Math.max(l, t + s)), At(n - l - 3, n + h + 3)
            }
            var Dt = s(230487),
                Ot = s(486282);
            class Ft {
                constructor(e, t, s = !1) {
                    this.price = t, this.index = e, this.useMainSeriesForPriceRange = s
                }
            }
            var Bt = s(82652);

            function Et(e, t, s, i) {
                if (e.y1 === e.y2) return function(e, t, s) {
                    return (0, u.assert)(e.y1 === e.y2), (0, Bt.doesItemAffectVisibleRange)(e.x1, e.x2, e.extend, t, s) ? [new Ft(t, e.y1, !1), new Ft(s, e.y2, !1)] : []
                }(e, s, i);
                const r = [];
                return null !== e.x1 && r.push(new Ft(e.x1, e.y1, !1)), null !== e.x2 && r.push(new Ft(e.x2, e.y2, !1)), r
            }

            function kt(e, t, s, i) {
                return e.points.filter(e => e.x >= s && e.x <= i).map(e => new Ft(e.x, e.y, !1))
            }

            function Nt(e, t, s, i) {
                return (0, Bt.doesItemAffectVisibleRange)(e.left, e.right, e.extend, s, i) ? [new Ft(s, e.top, !1), new Ft(i, e.bottom, !1)] : []
            }
            var Lt = s(820742);

            function Ht(e, t, s, i) {
                let r;
                const n = e.yloc !== Lt.DwgLabelYloc.Price && e.yloc !== Lt.DwgLabelYloc.Auto;
                if (n) {
                    const s = e.yloc === Lt.DwgLabelYloc.AboveBar ? Dt.SeriesPlotIndex.High : Dt.SeriesPlotIndex.Low,
                        i = t.valueAt(e.x);
                    null !== i && (r = i[s])
                } else r = e.y;
                return null == r ? null : [new Ft(e.x, r, n)]
            }
            var Wt = s(193004);

            function Ut(e, t, s, i, r, n) {
                if (!(0, Bt.doesItemAffectVisibleRange)(e.firstBarTime, e.lastBarTime, Wt.DwgExtend.None, s, i)) return [];
                let a = 1 / 0,
                    o = -1 / 0;
                for (const [t, s] of r.tpoBlockSets())
                    if (n === t)
                        for (const t of s.get(e.id) || []) a = Math.min(a, t.rowIndex * e.priceRange), o = Math.max(o, (t.rowIndex + 1) * e.priceRange);
                return Number.isFinite(a) ? [new Ft(s, o, !1), new Ft(i, a, !1)] : []
            }
            var Gt = s(329690),
                jt = s(677772),
                zt = s(600801);

            function $t(e, t) {
                return (0, jt.curveYAtX)(e, t) ? ? 0
            }
            class Kt {
                groupPriceRange(e, t, s) {
                    let i = null;
                    const r = this._study.graphics();
                    for (const [n, a] of this._mapGetter(s))
                        if (this._visibilityGetter(n))
                            for (const s of a) {
                                const a = this._getPoints(s, this._bars, e, t, r, n);
                                if (null === a) continue;
                                let o = 1 / 0,
                                    l = -1 / 0,
                                    h = !1,
                                    u = !1,
                                    c = !1;
                                for (const s of a) {
                                    const i = s.index <= t,
                                        r = s.index >= e;
                                    h = h || i, u = u || r, c = c || i && r;
                                    let n = s.price,
                                        a = s.price;
                                    if (s.useMainSeriesForPriceRange) {
                                        const e = this._bars.valueAt(s.index);
                                        if (null === e) continue;
                                        const t = e[Dt.SeriesPlotIndex.High];
                                        if (null == t) continue;
                                        const i = e[Dt.SeriesPlotIndex.Low];
                                        if (null == i) continue;
                                        n = i, a = t
                                    }
                                    n < o && (o = n), a > l && (l = a)
                                }
                                if (!(c || h && u)) continue;
                                const d = new Ae.PriceRange(o, l);
                                i = null === i ? d : i.merge(d)
                            }
                    return i
                }
                firstValue(e, t) {
                    let s = 1 / 0,
                        i = 1 / 0,
                        r = -1 / 0,
                        n = 1 / 0,
                        a = 1 / 0,
                        o = 1 / 0;
                    const l = this._study.graphics();
                    for (const [h, u] of this._mapGetter(!1))
                        if (this._visibilityGetter(h))
                            for (const c of u) {
                                const u = this._getPoints(c, this._bars, e, t, l, h);
                                if (null !== u)
                                    for (const l of u) {
                                        const h = l.index;
                                        h >= e && h <= t && h < s ? (s = h, i = l.price) : h < e && h > r ? (r = h, n = l.price) : h > t && h < a && (a = h, o = l.price)
                                    }
                            }
                    return {
                        firstVisible: s === 1 / 0 ? null : new Ft(s, i),
                        leftClosest: r === -1 / 0 ? null : new Ft(r, n),
                        rightClosest: a === 1 / 0 ? null : new Ft(a, o)
                    }
                }
                groupPixelMargins(e, t, s) {
                    if (!this._getMargins) return qt();
                    const i = qt();
                    if (null === this._study.priceScale()) return i;
                    if (null === this._study.firstValue()) return i;
                    const r = this._study.graphics();
                    for (const [n, a] of this._mapGetter(s))
                        if (this._visibilityGetter(n))
                            for (const s of a) {
                                const a = this._getPoints(s, this._bars, e, t, r, n);
                                if (null === a) continue;
                                if (0 === a.filter(s => {
                                        const i = s.index;
                                        return i >= e && i <= t
                                    }).length) continue;
                                const o = this._getMargins(s, this._bars);
                                i.bottomPixelMargin = Math.max(i.bottomPixelMargin, o.bottomPixelMargin), i.topPixelMargin = Math.max(i.topPixelMargin, o.topPixelMargin)
                            }
                    return i
                }
                constructor(e, t, s, i, r) {
                    this._mapGetter = e, this._study = t, this._bars = t.series().bars(), this._visibilityGetter = s, this._getPoints = i, this._getMargins = r
                }
            }
            const qt = () => ({
                bottomPixelMargin: 0,
                topPixelMargin: 0
            });

            function Yt(e) {
                const t = (0, u.ensureDefined)(e.properties().childs().graphics).childs(),
                    s = [new Kt(() => (0, _.mapEntriesGenerator)(e.graphics().tpos()), e, e => {
                        const s = (0, u.ensureDefined)(t.tpoBlockSets).childs()[e].childs();
                        return s.showLetters.value() || s.showBlocks.value() || (0, u.ensureDefined)(t.tpoVolumeRows).childs()[e].childs().visible.value()
                    }, Ut, qt), new Kt(t => (0, _.nestedMapGenerator)(e.graphics().dwglabels(), t), e, e => (0, u.ensureDefined)(t.dwglabels).childs()[e].childs().visible.value(), Ht, Ot.calculateDwgLabelsMargins.bind(null, e)), new Kt(t => (0, _.nestedMapGenerator)(e.graphics().dwglines(), t), e, e => (0, u.ensureDefined)(t.dwglines).childs()[e].childs().visible.value(), Et, qt), new Kt(t => (0, _.nestedMapGenerator)(e.graphics().dwgpolylines(), t), e, e => (0, u.ensureDefined)(t.dwgpolylines).childs()[e].childs().visible.value(), kt, qt), new Kt(t => (0, _.nestedMapGenerator)(e.graphics().dwgboxes(), t), e, e => (0, u.ensureDefined)(t.dwgboxes).childs()[e].childs().visible.value(), Nt, qt), new Kt(t => function*(e, t) {
                        const s = e.dwglines(),
                            i = e.dwglinefills(),
                            r = new Map;
                        s.forEach(e => {
                            if (void 0 === t) e.forEach(e => {
                                e ? .forEach(e => {
                                    r.set(e.id, e)
                                })
                            });
                            else {
                                const s = e.get(t);
                                s ? .forEach(e => {
                                    r.set(e.id, e)
                                })
                            }
                        });
                        for (const [e, t] of i) {
                            const s = Array.from(t).filter(e => r.has(e.line1));
                            s.length && (yield [e, new Set(s)])
                        }
                    }(e.graphics(), t), e, e => (0, u.ensureDefined)(t.dwglinefills).childs()[e].childs().visible.value(), (t, s, i, r) => {
                        const n = new Map;
                        for (const [, t] of e.graphics().dwglines())
                            for (const [, e] of t)
                                for (const t of e) n.set(t.id, t);
                        return function(e, t, s, i, r) {
                            const n = e.get(t.line1),
                                a = e.get(t.line2);
                            return void 0 !== n && void 0 !== a && ((0, Bt.doesItemAffectVisibleRange)(n.x1, n.x2, n.extend, i, r) || (0, Bt.doesItemAffectVisibleRange)(a.x1, a.x2, a.extend, i, r)) ? [new Ft(i, n.y1, !1), new Ft(r, n.y2, !1), new Ft(i, a.y1, !1), new Ft(r, a.y2, !1)] : []
                        }(n, t, 0, i, r)
                    }, qt)];
                (function(e) {
                    return "function" == typeof e.histogramGeometry
                })(e) && s.push(new Kt(() => function*(e) {
                    yield ["ovp", new Set([e])]
                }(e.histogramGeometry()), e, () => !0, (e, s, i, r) => {
                    const n = function(e) {
                        const t = e ? .childs().ovp ? .childs().values.childs().placement.value();
                        return void 0 === t ? null : "left" === t ? -1 : 1
                    }(t.ovp);
                    return null === n ? [] : function(e, t, s, i) {
                        const r = e.visiblePriceRange(t);
                        return null === r ? [] : [new Ft(s, r.max, !1), new Ft(i, r.min, !1)]
                    }(e, n, i, r)
                }, qt));
                const i = e => {
                    const s = t.em ? .childs()[e] ? .childs();
                    return {
                        top: s ? .topLine.childs().visible.value() ? ? !1,
                        bottom: s ? .bottomLine.childs().visible.value() ? ? !1
                    }
                };
                return s.push(new Kt(() => function*(e) {
                    for (const [t, s] of e.em()) s.size > 0 && (yield [t, new Set([Array.from(s)])])
                }(e.graphics()), e, e => {
                    const t = i(e);
                    return t.top || t.bottom
                }, (t, s, r, n, a, o) => function(e, t, s, i, r) {
                    if (null === s) return null;
                    const {
                        index: n,
                        close: a
                    } = s;
                    if (r < n) return null;
                    const o = (0, zt.expirationsFromLastBar)(e, n),
                        l = (0, jt.moveCurveSegments)(n, o),
                        h = Math.max(i, n);
                    let u = Math.max($t(l, h), $t(l, r));
                    for (const {
                            time: e,
                            move: t
                        } of o) e >= h && e <= r && (u = Math.max(u, t));
                    const c = [new Ft(h, a)];
                    return t.top && c.push(new Ft(h, a + u)), t.bottom && c.push(new Ft(h, a - u)), c
                }(t, i(o), (0, Gt.expectedMoveAnchor)(e), r, n), qt)), s
            }

            function Jt(e, t, s) {
                return null === t ? e : null === e ? t : e.index < t.index ? s ? t : e : s ? e : t
            }
            class Xt {
                improve(e) {
                    this.firstVisible = Jt(this.firstVisible, e.firstVisible, !0), this.leftClosest = Jt(this.leftClosest, e.leftClosest, !0), this.rightClosest = Jt(this.rightClosest, e.rightClosest, !1)
                }
                bestPrice() {
                    return null !== this.firstVisible ? this.firstVisible.price : null !== this.leftClosest ? this.leftClosest.price : null !== this.rightClosest ? this.rightClosest.price : null
                }
                constructor() {
                    this.firstVisible = null, this.leftClosest = null, this.rightClosest = null
                }
            }
            var Zt = s(295123),
                Qt = s(665217),
                es = s(114689),
                ts = s(230284),
                ss = s(486153),
                is = s(537420),
                rs = s(550880),
                ns = s(258130),
                as = s(21161);

            function os(e, t) {
                return e.studyId.localeCompare(t.studyId)
            }

            function ls(e) {
                const t = new Set,
                    s = [];
                return e.forEach(e => {
                    t.has(e.studyId) || (t.add(e.studyId), s.push(e))
                }), s
            }

            function hs(e) {
                const t = e.model().mainSeries();
                return {
                    studyId: (0, u.ensureNotNull)(e.sourceId()),
                    turnaround: e.turnaround(),
                    sourceStudies: e.parentSources().filter(e => e !== t).map(e => hs(e))
                }
            }
            var us = s(110464),
                cs = s(994836),
                ds = s(346016),
                ps = s(847715),
                _s = s(932520);
            class fs extends ps.BitmapCoordinatesPaneRenderer {
                hitTest(e) {
                    return null
                }
                drawBackground(e, t) {
                    new _s.CanvasRenderingTarget2D(e, t.mediaSize, t.bitmapSize).useBitmapCoordinateSpace(e => this._drawBackgroundImpl(e))
                }
                _drawImpl(e) {}
                _drawBackgroundImpl(e) {
                    const {
                        context: t,
                        horizontalPixelRatio: s,
                        bitmapSize: i
                    } = e, r = this._data;
                    for (let e = 0; e < r.items.length; ++e) {
                        const n = r.items[e];
                        if (null == n.color) continue;
                        t.fillStyle = n.color;
                        const a = Math.round(n.left * s) + 1,
                            o = Math.round(n.right * s);
                        t.fillRect(a, 0, o - a + 1, i.height)
                    }
                }
                constructor(e) {
                    super(), this._data = e
                }
            }
            var ms = s(464193),
                ys = s(280117),
                gs = s(211469);
            class bs extends gs.StudyForceOverlayPlotView {
                items() {
                    return this._items
                }
                update(e) {
                    e.type !== cs.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    if (((0, u.ensureDefined)(this._study.properties().childs().styles.childs()[this._plotName]).childs().display.value() & ke.StudyPlotDisplayTarget.Pane) !== ke.StudyPlotDisplayTarget.Pane) return null;
                    if (!this._scalesReady()) return null;
                    this._invalidated && (this._updateImpl(), this._invalidated = !1);
                    const e = {
                            items: this._items
                        },
                        t = new ds.CompositeRenderer;
                    return t.append(new fs(e)), t
                }
                _scalesReady() {
                    const e = this._model.timeScale(),
                        t = this._priceScale();
                    return !e.isEmpty() && null !== t && !t.isEmpty()
                }
                _getTranspValue() {
                    const e = (0, u.ensureDefined)(this._study.properties().childs().styles.childs()[this._plotName]).childs();
                    let t = 0;
                    return e.transparency && (t = e.transparency.value(), t = (0, c.isNumber)(t) ? t : 40), t
                }
                _updateImpl() {
                    this._items = [], (0, u.assert)(this._scalesReady(), "Scales must be ready!");
                    const e = this._model.timeScale().visibleBarsStrictRange();
                    if (null === e) return;
                    const t = this._getTranspValue();
                    let s = (0, u.ensureDefined)(this._series.nearestIndex(e.firstBar(), S.PlotRowSearchMode.NearestRight)),
                        i = (0, u.ensureDefined)(this._series.nearestIndex(e.lastBar(), S.PlotRowSearchMode.NearestLeft));
                    const r = this._study.offset(this._plotName);
                    r > 0 ? (s -= r, i += r) : (s += r, i -= r);
                    const n = this._study.getMinFirstBarIndexForPlot(this._plotName);
                    if (n > i) return;
                    s = Math.max(n, s);
                    const a = this._study.data();
                    for (const e of a.rangeIterator(s, i)) {
                        let s = e.index;
                        const i = e.value;
                        s += r;
                        const n = {
                            timePointIndex: Math.floor(s),
                            left: NaN,
                            center: NaN,
                            right: NaN
                        };
                        let a = (0, c.isNumber)(t) ? t : 50;
                        a = Math.min(a, 100), a = Math.max(a, 0);
                        const o = this._colorProvider.getPlotPointStyle(i);
                        void 0 !== o.colors[ms.ColorerType.Background] && (n.color = (0, J.generateColor)((0, u.ensureDefined)(o.colors[ms.ColorerType.Background]), a)), this._items.push(n)
                    }
                    this._model.timeScale().fillBarBorders(this._items)
                }
                constructor(e, t, s, i) {
                    super(t, s, i), this._items = [], this._invalidated = !0, this._isMarkersEnabled = (0, C.isFeaturesetEnabled)("source_selection_markers"), this._study = e;
                    const r = this._study.metaInfo().plots;
                    for (let e = 0; e < r.length; e++) {
                        const t = r[e];
                        t.id === this._plotName && (this._plotIndex = e, (0, u.assert)((0, ke.isBgColorerPlot)(t), "Plot '" + this._plotName + "' is not a background colorer!"))
                    }
                    this._colorProvider = (0, ys.createStudyPlotColorProvider)(e.metaInfo(), e.properties(), i)
                }
            }
            var Ss = s(783124),
                vs = s(242846),
                Ps = s(522257),
                Is = s(708718),
                ws = s(690922),
                Cs = s(802774),
                Vs = s(236264),
                xs = s(514887),
                Ts = s(175791),
                As = s(913883),
                Ms = s(166865),
                Rs = s(138605),
                Ds = s(845478),
                Os = s(666182),
                Fs = s(141064),
                Bs = s(308896);
            const Es = new Map;
            Es.set("PaneRendererArrowUp", Vs.PaneRendererArrowUp), Es.set("PaneRendererArrowDown", Vs.PaneRendererArrowDown), Es.set("PaneRendererCircleShape", xs.PaneRendererCircleShape), Es.set("PaneRendererCrossShape", Ts.PaneRendererCrossShape), Es.set("PaneRendererDiamond", As.PaneRendererDiamond), Es.set("PaneRendererFlagShape", Ms.PaneRendererFlagShape), Es.set("PaneRendererLabelUp", Rs.PaneRendererLabelUp), Es.set("PaneRendererLabelDown", Rs.PaneRendererLabelDown), Es.set("PaneRendererSquare", Ds.PaneRendererSquare), Es.set("PaneRendererTriangleApexUp", Os.PaneRendererTriangleApexUp), Es.set("PaneRendererTriangleApexDown", Os.PaneRendererTriangleApexDown), Es.set("PaneRendererXCross", Fs.PaneRendererXCross);
            class ks extends Bs.StudyPaneViewInplaceUpdatable {
                items() {
                    return this._items
                }
                renderer() {
                    return this._isPlotVisible() && this._scalesReady() ? (this._makeSureRendererIsValid(), this._renderer) : null
                }
                _isPlotVisible() {
                    return this._study.isPlotVisibleAt(this._plotName, Ps.StudyPlotDisplayTarget.Pane)
                }
                _scalesReady() {
                    const e = this._model.timeScale(),
                        t = this._priceScale();
                    return null !== t && !e.isEmpty() && !t.isEmpty()
                }
                _updateImplFull(e) {
                    if (this._dataInvalidated ? .clearData && (this._items = [], this._renderer = null), !this._scalesReady()) return !1;
                    const t = this._model.timeScale(),
                        s = this._priceScale(),
                        i = t.visibleBarsStrictRange();
                    if (null === i || null === s) return !1;
                    const r = this._study.plots().plottableRange(!1);
                    if (0 === r.size()) return !1;
                    const n = this._study.offset(this._plotName),
                        a = this._study.firstValue(void 0, this.isForceOverlay());
                    if (null === a) return !1;
                    this._updateAdditionalPrices(s, a);
                    const {
                        hiPlot: o,
                        loPlot: l
                    } = this._hiLoPlots(), h = this._preallocateItems(r, (e, t) => this._createItem(e, t ? ? null, o, l, n));
                    let c = this._series.nearestIndex(i.firstBar(), S.PlotRowSearchMode.NearestRight) ? ? this._series.nearestIndex(i.firstBar(), S.PlotRowSearchMode.NearestLeft),
                        d = this._series.nearestIndex(i.lastBar(), S.PlotRowSearchMode.NearestLeft) ? ? this._series.nearestIndex(i.lastBar(), S.PlotRowSearchMode.NearestRight);
                    if (void 0 === c || void 0 === d) return !1;
                    n > 0 ? (c -= n, d += n) : (c += n, d -= n);
                    const p = this._study.getMinFirstBarIndexForPlot(this._plotName);
                    if (p > d) return !0;
                    c = Math.max(p, c);
                    const f = this._getTranspValue(),
                        m = this._study.properties().childs().styles.childs()[this._plotName].childs(),
                        y = m.color.value(),
                        g = m.textColor ? m.textColor.value() : void 0,
                        b = y,
                        v = y,
                        P = void 0 === g ? void 0 : g,
                        I = (0, u.ensureNotNull)(this._plotIndex),
                        w = (0, ms.createEmptyStyle)(),
                        C = h ? ? (0, u.ensureNotNull)(r.firstIndex()),
                        V = r.rangeIterator(C, (0, u.ensureNotNull)(r.lastIndex()) + 1);
                    let x = (0, _.lowerbound)(this._items, C + n, (e, t) => e.timePointIndex < t);
                    for (const e of V) {
                        const t = e.value,
                            s = t[I + 1];
                        if (null == s) {
                            x++;
                            continue
                        }
                        const i = this._items[x];
                        if (!isNaN(i.price)) {
                            if (this._colorProvider.isColorDefined()) {
                                i.style = {
                                    color: b,
                                    borderColor: v,
                                    textColor: P
                                };
                                const e = this._colorProvider.getPlotPointStyle(t, w);
                                this._fillItemWithPointStyle(i, e, f)
                            }
                        }
                        x++
                    }
                    return this._updateImplLight(), !0
                }
                _fillItemWithPointStyle(e, t, s) {
                    const i = (0, u.ensureDefined)(e.style);
                    if (void 0 !== t.colors[ms.ColorerType.Main]) {
                        i.color = (0, J.generateColor)((0, u.ensureDefined)(t.colors[ms.ColorerType.Main]), s);
                        const e = s > 9 ? s - 10 : 0;
                        i.borderColor = (0, J.generateColor)(i.color, e)
                    }
                    void 0 !== t.colors[ms.ColorerType.Text] && (i.textColor = (0, J.generateColor)((0, u.ensureDefined)(t.colors[ms.ColorerType.Text]), s))
                }
                _createRenderer(e, t) {
                    const s = Es.get(e);
                    return new((0, u.ensureDefined)(s))(t)
                }
                _getSeriesVal(e, t) {
                    const s = (0, Dt.barFunction)(e),
                        i = this._series.data().valueAt(t);
                    return null === i ? null : s(i)
                }
                _getTranspValue() {
                    let e = 0;
                    const t = this._study.properties().childs();
                    t.transparency && (e = t.transparency.value(), e = (0, c.isNumber)(e) ? e : 50);
                    const s = t.styles.childs()[this._plotName].childs();
                    return s.transparency && (e = s.transparency.value(), e = (0, c.isNumber)(e) ? e : 50), (0, Is.clamp)(e, 0, 100)
                }
                _createItem(e, t, s, i, r) {
                    const n = this._study.properties().childs().styles.childs()[this._plotName].childs().location.value(),
                        a = {
                            price: NaN,
                            timePointIndex: e + r
                        };
                    if ((null === t || 0 === t) && n !== v.MarkLocation.Absolute) return a;
                    if (null == t) return a;
                    let o = NaN;
                    switch (n) {
                        case v.MarkLocation.AboveBar:
                            {
                                const t = this._getLocationPrice(e, s, r);
                                if (null === t) return a;o = t;
                                break
                            }
                        case v.MarkLocation.BelowBar:
                            {
                                const t = this._getLocationPrice(e, i, r);
                                if (null === t) return a;o = t;
                                break
                            }
                        case v.MarkLocation.Absolute:
                            o = (0, u.ensureNotNull)(t);
                            break;
                        case v.MarkLocation.Top:
                        case v.MarkLocation.Bottom:
                            o = 0;
                            break;
                        default:
                            throw new Error("Bad value: " + n)
                    }
                    return {
                        y: NaN,
                        price: o,
                        timePointIndex: e + r
                    }
                }
                _dependsOnSeriesData() {
                    const e = this._study.properties().childs().styles.childs()[this._plotName].childs().location.value();
                    return e === v.MarkLocation.AboveBar || e === v.MarkLocation.BelowBar
                }
                _getValueForUpdating(e) {
                    const t = e.value[this._plotIndex + 1];
                    if (null == t) return null;
                    const s = this._study.properties().childs().styles.childs()[this._plotName].childs().location.value();
                    if (0 === t && s !== v.MarkLocation.Absolute) return null;
                    const i = this._study.offset(this._plotName),
                        {
                            hiPlot: r,
                            loPlot: n
                        } = this._hiLoPlots();
                    switch (s) {
                        case v.MarkLocation.AboveBar:
                            return this._getLocationPrice(e.index, r, i);
                        case v.MarkLocation.BelowBar:
                            return this._getLocationPrice(e.index, n, i)
                    }
                    return super._getValueForUpdating(e)
                }
                _convertItemsToCoordinates(e, t, s, i) {
                    this._model.timeScale().fillBarBorders(this._items);
                    const r = this._study.properties().childs().styles.childs()[this._plotName].childs().location.value(),
                        n = e.height() * e.topMargin(),
                        a = e.height() * (1 - e.bottomMargin()),
                        o = e.isInverted(),
                        l = o ? a : n,
                        h = o ? n : a,
                        u = e => {
                            for (let t = s; t < i; t++) isNaN(this._items[t].price) || (this._items[t].y = e)
                        };
                    switch (r) {
                        case v.MarkLocation.Top:
                            u(l);
                            break;
                        case v.MarkLocation.Bottom:
                            u(h);
                            break;
                        default:
                            e.fillYCoordinates(this._items, t, {
                                startItemIndex: s,
                                endItemIndex: i
                            })
                    }
                }
                _calculateVerticalOffset(e, t) {
                    return Ct(e, t, (0, u.ensureNotNull)(this._priceScale()).isInverted())
                }
                _hiLoPlots() {
                    let e, t;
                    let s = null;
                    switch (this._series.properties().childs().style.value()) {
                        case Cs.ChartStyle.Line:
                            s = "lineStyle";
                            break;
                        case Cs.ChartStyle.LineWithMarkers:
                            s = "lineWithMarkersStyle";
                            break;
                        case Cs.ChartStyle.Stepline:
                            s = "steplineStyle";
                            break;
                        case Cs.ChartStyle.Area:
                            s = "areaStyle"
                    }
                    return s ? (e = this._series.properties().childs()[s].childs().priceSource.value(), t = e) : (e = "high", t = "low"), {
                        hiPlot: e,
                        loPlot: t
                    }
                }
                _getLocationPrice(e, t, s) {
                    const i = Math.min(e + s, (0, u.ensureNotNull)(this._series.data().last()).index);
                    return this._getSeriesVal(t, i)
                }
                constructor(e, t, s, i) {
                    super(t, s, i), this._renderer = null, this._shapesRenderer = null, this._selectionRenderer = null, this._isMarkersEnabled = (0, C.isFeaturesetEnabled)("source_selection_markers"), this._study = e;
                    const r = e.metaInfo().plots;
                    for (let e = 0; e < r.length; e++)
                        if (r[e].id === this._plotName) {
                            this._plotIndex = e;
                            break
                        }
                    this._plotStyleInfo = (0, u.ensureDefined)(e.metaInfo().styles ? .[this._plotName]), this._colorProvider = (0, ys.createStudyPlotColorProvider)(e.metaInfo(), e.properties(), i), this._selectionIndexer = new ws.SelectionIndexes(s.timeScale())
                }
            }
            class Ns extends ks {
                _updateRenderer(e, t) {
                    const s = this._study.properties().childs().styles.childs()[this._plotName].childs(),
                        i = this._model.timeScale(),
                        r = {},
                        n = this._getTranspValue(),
                        a = i.barSpacing(),
                        o = wt(this._plotStyleInfo.size, a),
                        l = s.location.value(),
                        h = (0, J.generateColor)(s.color.value(), n),
                        u = n > 19 ? n - 10 : 0,
                        c = this._calculateVerticalOffset(l, Math.round(1.5 * o));
                    r.barSpacing = a, r.items = this.items(), r.color = h, r.borderColor = (0, J.generateColor)(s.color.value(), u), r.height = o, r.vertOffset = c, r.visibleItemsRange = {
                        startItemIndex: e,
                        endItemIndex: t
                    };
                    const d = s.plottype.value(),
                        p = vs.plotShapesData[d],
                        _ = this._plotStyleInfo.text;
                    if (vt(_)) {
                        r.text = Vt(_), r.fontSize = 12;
                        const e = s.textColor ? s.textColor.value() : void 0;
                        r.textColor = e ? (0, J.generateColor)(e, n) : h
                    }
                    if (this._renderer && this._shapesRenderer && this._selectionRenderer) this._shapesRenderer.setData(r), this._model.selection().isSelected(this._study) && this._isMarkersEnabled && null !== this._selectionData ? (this._selectionData.vertOffset = c, this._selectionRenderer.setData(this._selectionData)) : this._selectionRenderer.setData(null);
                    else {
                        const e = new ds.CompositeRenderer;
                        this._shapesRenderer = super._createRenderer(p.paneRendererClass, r), e.append(this._shapesRenderer), this._selectionRenderer = new Ss.SelectionRenderer(this._selectionData ? ? void 0), this._isMarkersEnabled && null !== this._selectionData ? this._selectionData.vertOffset = c : this._selectionRenderer.setData(null), e.append(this._selectionRenderer), this._renderer = e
                    }
                }
            }
            var Ls = s(431172),
                Hs = s(85701),
                Ws = s(384157),
                Us = s(710136),
                Gs = s(167319),
                js = s(497504),
                zs = s(962611),
                $s = s(998176),
                Ks = s(681914);
            class qs extends Ws.PaneRendererAbstractShape {
                setData(e) {
                    super.setData(e), this._fontSizeEnsured = (0, u.ensureDefined)(this._height), this._customFontFamily = e.fontFamily, this._ch = bt(e.char), this._isBlankChar = St(e.char)
                }
                hitTest(e) {
                    const t = (0, js.interactionTolerance)().series + this._fontSizeEnsured / 2;
                    for (const s of this._items) {
                        if (new Ls.Point(s.center, s.y + s.vertOffset).subtract(e).length() <= t) return new Us.HitTestResult(Gs.HitTarget.Regular)
                    }
                    return null
                }
                _drawItemShape(e, t) {
                    if (this._isBlankChar) return;
                    const s = t.center,
                        i = t.vertOffset > 0 ? 1 : -1,
                        r = Math.trunc(this._fontSizeEnsured / 6),
                        n = t.y + t.vertOffset - i * Math.round(this._fontSizeEnsured / 2) + (i > 0 ? r : -this._fontSizeEnsured);
                    let a;
                    a = t.style && void 0 !== t.style.color ? t.style.color : this._color;
                    const {
                        context: o,
                        horizontalPixelRatio: l,
                        verticalPixelRatio: h
                    } = e, u = (0, Hs.makeFont)(this._fontSizeEnsured, this._customFontFamily || $s.CHART_FONT_FAMILY_WV.value());
                    o.font !== u && (o.font = u);
                    const c = this._textWidthCache.measureText(o, this._ch);
                    if (this._fontSizeEnsured <= 4 / l) {
                        o.save();
                        const e = Math.max(1, Math.floor(l));
                        let i = Math.max(1, Math.floor(c * l));
                        i % 2 != e % 2 && (i += i > 1 ? -1 : 1);
                        const r = Math.round(n * h) + (t.vertOffset >= 0 ? 0 : -i);
                        return o.fillStyle = a, o.fillRect(Math.round(s * l) + (l % 2 ? .5 : 0) - i / 2, r, i, i), void o.restore()
                    }(0, Ks.drawScaled)(o, l, h, () => {
                        o.fillStyle = a, o.textAlign = "center", o.textBaseline = "top", o.fillText(this._ch, s, n)
                    })
                }
                _startPath(e, t, s) {}
                _endPath(e) {}
                constructor(e, t) {
                    super(null, t), this._textWidthCache = new zs.TextWidthCache, this._fontSizeEnsured = 0, this._customFontFamily = void 0, this._ch = "", this._isBlankChar = !0, null !== e && this.setData(e)
                }
            }
            class Ys extends ks {
                _updateRenderer(e, t) {
                    const s = this._getTranspValue(),
                        i = this._model.timeScale().barSpacing(),
                        r = this._study.properties().childs().styles.childs()[this._plotName].childs(),
                        n = It(this._plotStyleInfo.size, i),
                        a = r.location.value(),
                        o = (0, J.generateColor)(r.color.value(), s),
                        l = this._calculateVerticalOffset(a, n),
                        h = {
                            items: this.items(),
                            barSpacing: i,
                            char: (0, u.ensureDefined)(gt(r.char ? .value(), this._plotStyleInfo.char)),
                            height: n,
                            vertOffset: l,
                            color: o,
                            visibleItemsRange: {
                                startItemIndex: e,
                                endItemIndex: t
                            }
                        },
                        c = this._plotStyleInfo.text;
                    if (vt(c)) {
                        h.text = Vt(c), h.fontSize = 12;
                        const e = r.textColor ? r.textColor.value() : void 0;
                        h.textColor = e ? (0, J.generateColor)(e, s) : o
                    }
                    this._charRenderer.setData(h);
                    const d = new ds.CompositeRenderer;
                    d.append(this._charRenderer), this._isMarkersEnabled && null !== this._selectionData && (this._selectionData.vertOffset = l, d.append(new Ss.SelectionRenderer(this._selectionData))), this._renderer = d
                }
                constructor(...e) {
                    super(...e), this._charRenderer = new qs(null)
                }
            }
            var Js = s(141182);
            class Xs {
                constructor(e, t, s, i) {
                    this.left = NaN, this.center = NaN, this.right = NaN, this.y = NaN, this.height = NaN, this.timePointIndex = e, this.price = t, this.origHeight = s, this.isUp = i, this.style = {}
                }
            }

            function Zs(e) {
                return Math.round(e / 4)
            }

            function Qs(e) {
                return Math.round(e / 2)
            }
            class ei extends ps.BitmapCoordinatesPaneRenderer {
                hitTest(e) {
                    const t = this._data,
                        s = Qs(t.barSpacing),
                        i = Math.round(s / 2),
                        r = Math.round(s),
                        n = Zs(t.barSpacing),
                        a = t.visibleItemsRange ? .startItemIndex ? ? 0,
                        o = t.visibleItemsRange ? .endItemIndex ? ? t.items.length;
                    if (a >= o) return null;
                    for (const s of t.items.slice(a, o)) {
                        if (!s) continue;
                        if (!Number.isFinite(s.center) || !Number.isFinite(s.y)) continue;
                        const t = Math.abs(s.height),
                            a = s.isUp ? -1 : 1,
                            o = t + r,
                            l = s.y - a * n,
                            h = l - a * o,
                            u = s.center - i,
                            c = s.center + i;
                        if (u < e.x && e.x < c && (s.isUp ? l < e.y && e.y < h : h < e.y && e.y < l)) return new Us.HitTestResult(Gs.HitTarget.Regular)
                    }
                    return null
                }
                _drawImpl(e) {
                    const {
                        horizontalPixelRatio: t,
                        verticalPixelRatio: s,
                        context: i
                    } = e, r = this._data, n = Qs(r.barSpacing), a = Zs(r.barSpacing), o = n < 4, l = Math.max(n / 2, 1), h = (0, Is.ceiledEven)(n * t), u = h / 2, c = Math.round(n * s);
                    i.lineCap = "butt", i.lineWidth = Math.max(1, Math.floor(t));
                    const d = i.lineWidth % 2 ? .5 : 0,
                        p = r.visibleItemsRange ? .startItemIndex ? ? 0,
                        _ = r.visibleItemsRange ? .endItemIndex ? ? r.items.length;
                    if (!(p >= _))
                        for (const e of r.items.slice(p, _)) {
                            if (!Number.isFinite(e.center) || !Number.isFinite(e.y)) continue;
                            const n = e.isUp ? -1 : 1,
                                p = Math.round(Math.abs(e.height) * s),
                                _ = Math.round(e.center * t) + d,
                                f = Math.round((e.y - n * a) * s) + d;
                            i.beginPath(), i.translate(_, f);
                            const m = (e.style && e.style.color) ? ? (e.isUp ? r.colorup : r.colordown);
                            o ? (i.moveTo(0, 0), i.lineTo(-u, -u * n), i.moveTo(0, 0), i.lineTo(u, -u * n), i.moveTo(0, 0), i.lineTo(0, -p * n), i.moveTo(-u, -p * n), i.lineTo(u, -p * n), i.lineWidth = l, i.strokeStyle = m, i.stroke()) : (i.moveTo(0, 0), p < c ? (i.lineTo(h, -p * n), i.lineTo(-h, -p * n)) : (i.lineTo(h, -c * n), i.lineTo(u, -c * n), i.lineTo(u, -p * n), i.lineTo(-u, -p * n), i.lineTo(-u, -c * n), i.lineTo(-h, -c * n)), i.lineTo(0, 0), i.strokeStyle = e.isUp ? r.colorBorderUp : r.colorBorderDown, i.stroke(), i.fillStyle = m, i.fill()), i.translate(-_, -f)
                        }
                }
                constructor(e) {
                    super(), this._data = e
                }
            }
            class ti extends ks {
                _updateRenderer(e, t) {
                    const s = this._study.properties().childs().styles.childs()[this._plotName].childs(),
                        i = (0, Is.clamp)(this._getTranspValue(), 0, 100),
                        r = this._model.timeScale().barSpacing(),
                        n = (0, J.generateColor)(s.colorup.value(), i),
                        a = (0, J.generateColor)(s.colordown.value(), i),
                        o = (0, Js.parseRgba)(n),
                        l = o ? 100 * (1 - o[3]) : 0,
                        h = (0, Js.parseRgba)(a),
                        u = h ? 100 * (1 - h[3]) : 0,
                        c = {
                            items: this._items,
                            barSpacing: r,
                            colorup: n,
                            colordown: a,
                            colorBorderUp: (0, J.generateColor)("#000000", l),
                            colorBorderDown: (0,
                                J.generateColor)("#000000", u),
                            minHeight: this._plotStyleInfo.minHeight,
                            visibleItemsRange: {
                                startItemIndex: e,
                                endItemIndex: t
                            }
                        };
                    this._updateItemsHeights(c);
                    const d = new ds.CompositeRenderer;
                    d.append(new ei(c)), this._isMarkersEnabled && null !== this._selectionData && d.append(new Ss.SelectionRenderer({ ...this._selectionData,
                        barSpacing: r,
                        withOutline: !1
                    })), this._renderer = d
                }
                _fillItemWithPointStyle(e, t, s) {
                    const i = (0, u.ensureDefined)(e.style);
                    e.isUp ? void 0 !== t.colors[ms.ColorerType.Up] ? i.color = (0, J.generateColor)((0, u.ensureDefined)(t.colors[ms.ColorerType.Up]), s) : i.color = (0, J.generateColor)(this._study.properties().childs().styles.childs()[this._plotName].childs().colorup.value(), s) : void 0 !== t.colors[ms.ColorerType.Down] ? i.color = (0, J.generateColor)((0, u.ensureDefined)(t.colors[ms.ColorerType.Down]), s) : i.color = (0, J.generateColor)(this._study.properties().childs().styles.childs()[this._plotName].childs().colordown.value(), s)
                }
                _getValueForUpdating(e) {
                    const t = e.value[this._plotIndex + 1];
                    if (!t) return null;
                    const s = e.index,
                        i = t > 0,
                        {
                            hiPlot: r,
                            loPlot: n
                        } = this._hiLoPlots(),
                        a = this._study.offset(this._plotName),
                        o = Math.min(s + a, (0, u.ensureNotNull)(this._series.data().last()).index);
                    if (i) {
                        const e = this._getSeriesVal(n, o);
                        if (null !== e) return e
                    } else {
                        const e = this._getSeriesVal(r, o);
                        if (null !== e) return e
                    }
                    return null
                }
                _updateItem(e, t) {
                    const s = this._getValueForUpdating(e),
                        i = e.value[this._plotIndex + 1] > 0;
                    return this._items[t].price = s ? ? NaN, this._items[t].isUp = i, t + 1
                }
                _createItem(e, t, s, i, r) {
                    const n = {
                        center: NaN,
                        origHeight: NaN,
                        timePointIndex: e + r,
                        isUp: !0,
                        height: NaN,
                        price: NaN,
                        left: NaN,
                        right: NaN,
                        y: NaN
                    };
                    if (!t) return n;
                    const a = Math.min(e + r, (0, u.ensureNotNull)(this._series.data().last()).index),
                        o = t > 0;
                    let l;
                    if (o) {
                        const e = this._getSeriesVal(i, a);
                        if (null === e) return n;
                        l = e
                    } else {
                        const e = this._getSeriesVal(s, a);
                        if (null === e) return n;
                        l = e
                    }
                    return new Xs(e + r, l, t, o)
                }
                _dependsOnSeriesData() {
                    return !0
                }
                _convertItemsToCoordinates(e, t, s, i) {
                    this._convertItemsToCoordinatesImpl(e, t, s, i)
                }
                _createSelectionDataPoint(e, t, s, i) {
                    const r = this._model.timeScale().barSpacing(),
                        n = Zs(r),
                        a = function(e) {
                            return Qs(e)
                        }(r),
                        o = super._createSelectionDataPoint(e, t, s, i),
                        l = this._items[(0, _.lowerbound)(this._items, t, (e, t) => e.timePointIndex < t)];
                    if (!l) return o;
                    const h = l.isUp ? 1 : -1;
                    return { ...o,
                        point: o.point.add((0, Ls.point)(0, h * (n + a)))
                    }
                }
                _updateItemsHeights(e) {
                    const t = this._study.properties().childs().styles.childs();
                    let s = Math.abs((0, u.ensureDefined)(t[this._plotName].childs().minHeight ? .value() ? ? this._plotStyleInfo.minHeight)),
                        i = Math.abs((0, u.ensureDefined)(t[this._plotName].childs().maxHeight ? .value() ? ? this._plotStyleInfo.maxHeight));
                    if (s > i) {
                        const e = s;
                        s = i, i = e
                    }
                    const r = this._items,
                        n = e.visibleItemsRange ? .startItemIndex ? ? 0,
                        a = (e.visibleItemsRange ? .endItemIndex ? ? r.length) - 1;
                    let o = 0;
                    for (let e = n; e <= a; e++) {
                        const t = r[e],
                            s = Math.abs(t.origHeight);
                        s > o && (o = s)
                    }
                    const l = (i - s) / o;
                    for (let e = n; e <= a; e++) {
                        const t = r[e],
                            i = Math.abs(t.origHeight);
                        t.height = i * l + s
                    }
                }
            }
            var si = s(677936);
            class ii extends gs.StudyForceOverlayPlotView {
                update(e) {
                    e.type !== cs.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                items() {
                    return this._bars
                }
                isPlotHighlighted() {
                    if (!this._study.hasHighlightedPlots()) return !1;
                    const e = this._study.metaInfo().plots.filter(e => "target" in e && e.target === this._plotName);
                    return Boolean(e.find(e => (0, u.ensureNotNull)(this._model.highlightedPlotInfo()).plotId === e.id))
                }
                _updateImpl() {
                    this._bars.length = 0;
                    const e = this._priceScale(),
                        t = this._model.timeScale();
                    if (t.isEmpty() || null === e || e.isEmpty()) return;
                    const s = t.visibleBarsStrictRange();
                    if (null === s) return;
                    let i = this._series.nearestIndex(s.firstBar(), S.PlotRowSearchMode.NearestRight);
                    const r = this._series.nearestIndex(s.lastBar(), S.PlotRowSearchMode.NearestLeft);
                    if (void 0 === i || void 0 === r) return;
                    const n = this._study.getMinFirstBarIndexForPlot(this._plotName);
                    if (n > r) return;
                    i = Math.max(n, i);
                    const a = this._study.data(),
                        o = this._study.firstValue(void 0, this.isForceOverlay());
                    if (null === o) return;
                    const l = a.rangeIterator(i, r),
                        h = (0, u.ensureDefined)(this._study.properties().childs().ohlcPlots).childs()[this._plotName].childs(),
                        c = new Map,
                        d = (e, t) => {
                            const s = e + "@" + t;
                            if (!c.has(s)) {
                                const i = (0, J.generateColor)(e, t);
                                return c.set(s, i), i
                            }
                            return c.get(s)
                        },
                        p = (0, ms.createEmptyStyle)();
                    for (const e of l) {
                        let t = e.index;
                        const s = e.value;
                        t = Math.floor(t);
                        let i = !0;
                        const r = new Map;
                        for (let e = Dt.SeriesPlotIndex.Open; e <= Dt.SeriesPlotIndex.Close; ++e) {
                            const t = this._ohlcPlotIndexes.get(e);
                            if (void 0 === t) {
                                i = !1;
                                break
                            }
                            const n = s[t + 1];
                            if (null == n) {
                                i = !1;
                                break
                            }
                            r.set(e, n)
                        }
                        if (!i) continue;
                        const n = (0, u.ensureDefined)(r.get(Dt.SeriesPlotIndex.Open)),
                            a = (0, u.ensureDefined)(r.get(Dt.SeriesPlotIndex.Close)),
                            o = (0, u.ensureDefined)(r.get(Dt.SeriesPlotIndex.High)),
                            l = (0, u.ensureDefined)(r.get(Dt.SeriesPlotIndex.Low)),
                            c = Math.max(n, o, l, a),
                            _ = Math.min(n, o, l, a);
                        let f = (0, u.ensureDefined)(d(h.color.value(), 0));
                        const m = this._colorProvider.getPlotPointStyle(s, p);
                        void 0 !== m.colors[ms.ColorerType.Main] && (f = (0, u.ensureDefined)(m.colors[ms.ColorerType.Main]));
                        const y = {
                            open: n,
                            high: c,
                            low: _,
                            close: a,
                            color: f,
                            wickColor: m.colors[ms.ColorerType.Wick],
                            borderColor: m.colors[ms.ColorerType.Border],
                            hollow: null,
                            center: NaN,
                            left: NaN,
                            right: NaN,
                            timePointIndex: Math.round(t)
                        };
                        this._bars.push(y)
                    }
                    e.barPricesToCoordinates(this._bars, o), t.fillBarBorders(this._bars), this._createSelection(o, t)
                }
                _createSelection(e, t) {
                    const s = this._priceScale();
                    if (null === s) return;
                    if (this._selectionData = {
                            points: [],
                            bgColors: [],
                            visible: !0,
                            hittestResult: Gs.HitTarget.Regular,
                            barSpacing: this._model.timeScale().barSpacing()
                        }, !this.isPlotHighlighted() && (!this._model.selection().isSelected(this._study) || this._study.hasHighlightedPlots())) return void this._selectionIndexer.clear();
                    const i = (0, u.ensureNotNull)(this._model.paneForSource(this._study)).height(),
                        r = (0, u.ensureDefined)(this._ohlcPlotIndexes.get(Dt.SeriesPlotIndex.Close)),
                        n = this._selectionIndexer.indexes();
                    for (let a = 0; a < n.length; a++) {
                        const o = n[a],
                            l = this._study.data().valueAt(o);
                        if (null === l) continue;
                        const h = l[r + 1];
                        if (null == h) continue;
                        const u = t.indexToCoordinate(Math.floor(o)),
                            c = s.priceToCoordinate(h, e);
                        this._selectionData.points.push({
                            point: new Ls.Point(u, c)
                        }), this._selectionData.bgColors.push(this._model.backgroundColorAtYPercentFromTop(c / i))
                    }
                }
                _isOHLCPlotVisible() {
                    return this._study.isPlotVisibleAt(this._plotName, ke.StudyPlotDisplayTarget.Pane)
                }
                constructor(e, t, s, i) {
                    super(t, s, i), this._bars = [], this._invalidated = !1, this._isMarkersEnabled = (0, C.isFeaturesetEnabled)("source_selection_markers"), this._selectionData = null, this._ohlcPlotIndexes = new Map, this._study = e, this._colorProvider = (0, ys.createStudyPlotColorProvider)(e.metaInfo(), e.properties(), i), this._selectionIndexer = new ws.SelectionIndexes(s.timeScale());
                    const r = this._study.metaInfo().plots;
                    for (let e = 0; e < r.length; e++) {
                        const t = r[e];
                        "target" in t && (t.target === this._plotName && ((0, ke.isOhlcOpenPlot)(t) && this._ohlcPlotIndexes.set(Dt.SeriesPlotIndex.Open, e), (0, ke.isOhlcHighPlot)(t) && this._ohlcPlotIndexes.set(Dt.SeriesPlotIndex.High, e), (0, ke.isOhlcLowPlot)(t) && this._ohlcPlotIndexes.set(Dt.SeriesPlotIndex.Low, e), (0, ke.isOhlcClosePlot)(t) && this._ohlcPlotIndexes.set(Dt.SeriesPlotIndex.Close, e)))
                    }
                }
            }
            class ri extends ii {
                renderer() {
                    if (!this._isOHLCPlotVisible()) return null;
                    this._invalidated && (this._updateImpl(), this._invalidated = !1);
                    const e = {
                            bars: this._bars,
                            dontDrawOpen: this._series.properties().childs().barStyle.childs().dontDrawOpen.value(),
                            thinBars: this._series.properties().childs().barStyle.childs().thinBars.value()
                        },
                        t = new ds.CompositeRenderer;
                    return t.append(new si.PaneRendererBars(e)), this._isMarkersEnabled && this._selectionData && t.append(new Ss.SelectionRenderer(this._selectionData)), t
                }
            }
            var ni = s(934864);
            class ai extends ii {
                renderer() {
                    if (!this._isOHLCPlotVisible()) return null;
                    const e = this._priceScale();
                    if (!e || e.isEmpty()) return null;
                    this._invalidated && (this._updateImpl(), this._invalidated = !1);
                    const t = (0, u.ensureDefined)(this._study.properties().childs().ohlcPlots).childs()[this._plotName].childs(),
                        s = this._model.timeScale().barSpacing(),
                        i = {
                            bars: this._bars,
                            barSpacing: s,
                            wickVisible: t.drawWick.value(),
                            bodyVisible: !0,
                            borderVisible: t.drawBorder.value(),
                            barWidth: (0, js.optimalBarWidth)(s),
                            borderColor: t.borderColor.value(),
                            wickColor: t.wickColor.value(),
                            isPriceScaleInverted: e.isInverted()
                        },
                        r = new ds.CompositeRenderer;
                    return r.append(new ni.PaneRendererCandles(i)), this._isMarkersEnabled && this._selectionData && r.append(new Ss.SelectionRenderer(this._selectionData)), r
                }
            }
            var oi = s(702431),
                li = s(381170),
                hi = s(65849),
                ui = s(585503);
            class ci extends hi.HorizontalLinePaneView {
                _updateImpl() {
                    this._lineRendererData.visible = !1;
                    const e = this._study.properties().childs().styles.childs()[this._plotName].childs();
                    if (!e.trackPrice.value() || !this._study.isPlotVisibleAt(this._plotName, ke.StudyPlotDisplayTarget.Pane)) return;
                    const t = this._study.lastValueData(this._plotName, !0);
                    t.noData || (this._lineRendererData.visible = !0, this._lineRendererData.y = t.coordinate, this._lineRendererData.color = t.color, this._lineRendererData.linewidth = e.linewidth.value())
                }
                constructor(e, t) {
                    super(), this._lineRendererData.linestyle = ui.LINESTYLE_DOTTED, this._study = e, this._plotName = t
                }
            }
            var di = s(693658),
                pi = function(e) {
                    return e.TypePlots = "plot_plot", e.TypeHlines = "hline_hline", e
                }({}),
                _i = s(805363),
                fi = s(246849);
            const mi = {
                type: fi.AreaBackgroundType.Solid,
                color: "transparent"
            };
            class yi extends _i.AbstractFilledAreaPaneView {
                update(e) {
                    super.update(e), this._gradientPropsStateCache = null
                }
                isForceOverlay() {
                    return !!this._source.metaInfo().isPlotForceOverlay(this._plotAId())
                }
                _firstValue() {
                    const e = this.isForceOverlay();
                    return this._source.firstValue(void 0, e)
                }
                _minFirstBarIndex() {
                    return this._source.getMinFirstBarIndexForPlot(this._fillMetaInfo.id)
                }
                _getColorByPlotValue(e) {
                    if (e.type === fi.AreaBackgroundType.Solid) {
                        let t;
                        if (null == e.colorIndexOrRgba) return null;
                        if (this._isRGB) t = this._rgbaFromInteger(e.colorIndexOrRgba);
                        else {
                            const s = (0, u.ensureDefined)(this._palettesInfo.color),
                                i = (0, u.ensureDefined)(s.map[e.colorIndexOrRgba]);
                            t = s.values[i] ? .childs().color.value()
                        }
                        return {
                            type: fi.AreaBackgroundType.Solid,
                            color: t
                        }
                    }
                    const t = this._gradientColorPropsState();
                    let s, i;
                    if (this._isRGB) null != e.colorIndexOrRgba1 && (s = this._rgbaFromInteger(e.colorIndexOrRgba1)), null != e.colorIndexOrRgba2 && (i = this._rgbaFromInteger(e.colorIndexOrRgba2));
                    else {
                        if (null != e.colorIndexOrRgba1) {
                            const t = (0, u.ensureDefined)(this._palettesInfo.color1);
                            s = t.values[(0, u.ensureDefined)(t.map[e.colorIndexOrRgba1])].childs().color.value()
                        }
                        if (null != e.colorIndexOrRgba2) {
                            const t = (0, u.ensureDefined)(this._palettesInfo.color2);
                            i = t.values[(0, u.ensureDefined)(t.map[e.colorIndexOrRgba2])].childs().color.value()
                        }
                    }
                    const r = e.value1 ? ? t.value1,
                        n = e.value2 ? ? t.value2;
                    return s = s ? ? t.color1, i = i ? ? t.color2, void 0 === r || void 0 === n || void 0 === s && void 0 === i ? null : {
                        type: fi.AreaBackgroundType.Gradient,
                        color1: s,
                        color2: i,
                        value1: r,
                        value2: n,
                        coordinate1: NaN,
                        coordinate2: NaN
                    }
                }
                _plotAId() {
                    return this._fillMetaInfo.objAId
                }
                _plotBId() {
                    return this._fillMetaInfo.objBId
                }
                _commonColor() {
                    const e = this._fillStyleProps.childs();
                    if (this._gradientFillType) {
                        if (!this._hasAllGradientRequiredProps) return mi;
                        const e = this._gradientColorPropsState();
                        return {
                            type: fi.AreaBackgroundType.Gradient,
                            color1: e.color1,
                            color2: e.color2,
                            value1: e.value1,
                            value2: e.value2,
                            coordinate1: NaN,
                            coordinate2: NaN
                        }
                    }
                    return {
                        type: fi.AreaBackgroundType.Solid,
                        color: e.color.value()
                    }
                }
                _transparency() {
                    return this._fillStyleProps.childs().transparency ? .value() ? ? 0
                }
                _visible() {
                    return this._fillStyleProps.childs().visible.value()
                }
                _priceScale() {
                    return this.isForceOverlay() ? this._model.mainSeries().priceScale() : this._source.priceScale()
                }
                _createAreaBackgroundItem() {
                    return this._isHlineFill ? new fi.AreaBackgroundItem(!1, !1) : super._createAreaBackgroundItem()
                }
                _initBandIndexes(e, t) {
                    this._bandAKey = null, this._bandBKey = null;
                    const s = this._source.metaInfo().bands;
                    if (void 0 !== s)
                        for (let i = 0; i < s.length; ++i) {
                            const r = s[i];
                            null !== this._bandAKey || r.id !== e ? null === this._bandBKey && r.id === t && (this._bandBKey = i) : this._bandAKey = i
                        }
                }
                _gradientColorPropsState() {
                    if (null === this._gradientPropsStateCache) {
                        const e = this._fillStyleProps.state();
                        this._gradientPropsStateCache = {
                            color1: this._gradientStaticState.color1 ? ? e.topColor,
                            color2: this._gradientStaticState.color2 ? ? e.bottomColor,
                            value1: this._gradientStaticState.value1 ? ? e.topValue,
                            value2: this._gradientStaticState.value2 ? ? e.bottomValue
                        }
                    }
                    return this._gradientPropsStateCache
                }
                constructor(e, t, s, i) {
                    super(e, t, s), this._palettesInfo = {},
                        this._gradientPropsStateCache = null, this._rgbaFromInteger = (0, Z.rgbaFromIntegerCached)();
                    const r = this._source.metaInfo();
                    this._isRGB = Boolean(r.isRGB), this._isHlineFill = s.type === pi.TypeHlines, (0, u.assert)(this._isHlineFill || s.type === pi.TypePlots, "Wrong filledArea type: " + s.type), this._isHlineFill && this._initBandIndexes(s.objAId, s.objBId), this._fillMetaInfo = s, this._fillStyleProps = i, this._gradientFillType = i.hasChild("fillType") && "gradient" === i.childs().fillType ? .value(), this._gradientStaticState = {
                        color1: s.topColor,
                        color2: s.bottomColor,
                        value1: s.topValue,
                        value2: s.bottomValue
                    }, this._hasAllGradientRequiredProps = this._gradientFillType && (void 0 !== this._gradientStaticState.color1 || i.hasChild("topColor") || void 0 !== this._gradientStaticState.color2 || i.hasChild("bottomColor")) && (void 0 !== this._gradientStaticState.value1 || i.hasChild("topValue")) && (void 0 !== this._gradientStaticState.value2 || i.hasChild("bottomValue"));
                    const n = () => this._colorPlotIndex = this._colorPlotIndex ? ? {
                        type: fi.AreaBackgroundType.Gradient
                    };
                    for (let t = 0; t < r.plots.length; ++t) {
                        const i = r.plots[t];
                        if (((0, ke.isColorerPlot)(i) || (0, ke.isDataPlot)(i)) && i.target === s.id) {
                            if ((0, ke.isColorerPlot)(i)) {
                                let s;
                                void 0 !== i.targetField ? "topColor" === i.targetField ? (n().colorIndexOrRgba1 = t, s = "color1") : "bottomColor" === i.targetField && (n().colorIndexOrRgba2 = t, s = "color2") : this._colorPlotIndex = {
                                    type: fi.AreaBackgroundType.Solid,
                                    colorIndexOrRgba: t
                                }, (0, ke.isPaletteColorerPlot)(i) && (this._palettesInfo[s ? ? "color"] = {
                                    map: (0, u.ensureDefined)((0, u.ensureDefined)(r.palettes)[i.palette] ? .valToIndex),
                                    values: e.properties().palettes[i.palette].colors
                                })
                            } else(0, ke.isDataPlot)(i) && ("topValue" === i.targetField ? n().valueIndex1 = t : "bottomValue" === i.targetField && (n().valueIndex2 = t));
                            if (this._colorPlotIndex ? .type === fi.AreaBackgroundType.Solid) break
                        }
                    }
                }
            }
            var gi = s(499344),
                bi = s(350128),
                Si = s(786918);
            class vi {
                update(e) {
                    e.type !== cs.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateImpl(), this._invalidated = !1);
                    const e = {
                        y: this._points[0].y,
                        color: this._properties.childs().color.value(),
                        linewidth: this._properties.childs().linewidth.value(),
                        linestyle: this._properties.childs().linestyle.value()
                    };
                    return this._lineRenderer.setData(e), this._lineRenderer
                }
                _updateImpl() {
                    const e = this._source.priceScale();
                    if (!e || e.isEmpty()) return void(this._points[0] = new Ls.Point(-1, -1));
                    const t = this._properties.childs().value.value(),
                        s = this._source.firstValue(),
                        i = (0, c.isNumber)(t) && null !== s ? e.priceToCoordinate(t, s) : NaN;
                    this._points[0] = new Ls.Point(-1, i)
                }
                constructor(e, t) {
                    this._invalidated = !0, this._lineRenderer = new Si.HorizontalLineRenderer, this._source = t, this._points = [new Ls.Point(-1, -1)], this._invalidated = !0, this._properties = e
                }
            }
            var Pi = s(754184);
            class Ii extends Pi.MediaCoordinatesPaneRenderer {
                setData(e = null) {
                    this._data = e
                }
                hitTest() {
                    return null
                }
                _drawImpl(e) {
                    if (null === this._data || 0 === this._data.points.length) return;
                    const t = e.context,
                        s = e.mediaSize.width;
                    if (this._data.gradient) {
                        const e = t.createLinearGradient(0, this._data.coordinate1, 0, this._data.coordinate2);
                        e.addColorStop(0, this._data.backColor1 ? ? "transparent"),
                            e.addColorStop(1, this._data.backColor2 ? ? "transparent"), t.fillStyle = e
                    } else t.fillStyle = this._data.backcolor;
                    const i = Math.min(this._data.points[0], this._data.points[1]),
                        r = Math.max(this._data.points[0], this._data.points[1]);
                    t.fillRect(0, i, s, r - i)
                }
                constructor() {
                    super(), this._data = null, this._data = null
                }
            }
            class wi {
                update(e) {
                    e.type !== cs.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    return this._invalidated && (this._updateImpl(), this._invalidated = !1), this._bandBgRenderer
                }
                _updateImpl() {
                    this._bandBgRenderer.setData(null);
                    const e = this._source.properties().childs(),
                        t = e.bands;
                    if (t.childCount() < 2) return;
                    const s = e.bandsBackground;
                    if (!s ? .childs().fillBackground.value()) return;
                    const i = t[0].childs(),
                        r = t[1].childs(),
                        n = this._source.priceScale(),
                        a = this._source.firstValue();
                    if (!n || n.isEmpty() || null === a) return;
                    const o = [n.priceToCoordinate(i.value.value(), a), n.priceToCoordinate(r.value.value(), a)],
                        l = (0, u.ensureDefined)(e.bandsBackground).childs(),
                        h = (0, Is.clamp)(l.transparency ? .value() ? ? 0, 0, 100);
                    this._bandBgRenderer.setData({
                        gradient: !1,
                        points: o,
                        backcolor: (0, J.generateColor)(l.backgroundColor.value(), h)
                    })
                }
                constructor(e) {
                    this._bandBgRenderer = new Ii, this._invalidated = !0, this._source = e
                }
            }
            class Ci {
                update() {
                    this._invalidated = !0
                }
                renderer() {
                    return this._invalidated && (this._updateImpl(), this._invalidated = !1), this._bandBgRenderer
                }
                _updateImpl() {
                    if (this._bandBgRenderer.setData(null), !this._fillStyleProps.childs().visible.value()) return;
                    if (null === this._bandAKey || null === this._bandBKey) return;
                    const e = (0, u.ensureDefined)(this._source.properties().childs().bands),
                        t = e.childs()[this._bandAKey].childs(),
                        s = e.childs()[this._bandBKey].childs(),
                        i = this._source.priceScale(),
                        r = this._source.firstValue();
                    if (!i || i.isEmpty() || null === r) return;
                    const n = [i.priceToCoordinate(t.value.value(), r), i.priceToCoordinate(s.value.value(), r)],
                        a = (0, Is.clamp)(this._fillStyleProps.childs().transparency ? .value() ? ? 0, 0, 100);
                    let o;
                    const l = this._fillStyleProps.childs();
                    if (this._gradientFillType) {
                        const e = this._gradientStaticState,
                            t = l,
                            s = e.value1 ? ? t.topValue ? .value(),
                            h = e.value2 ? ? t.bottomValue ? .value();
                        if (void 0 === s || void 0 === h) return;
                        const u = e.color1 ? ? t.topColor ? .value(),
                            c = e.color2 ? ? t.bottomColor ? .value();
                        if (void 0 === u && void 0 === c) return;
                        o = {
                            gradient: !0,
                            points: n,
                            backColor1: u && (0, J.generateColor)(u, a),
                            backColor2: c && (0, J.generateColor)(c, a),
                            coordinate1: i.priceToCoordinate(s, r),
                            coordinate2: i.priceToCoordinate(h, r)
                        }
                    } else o = {
                        gradient: !1,
                        points: n,
                        backcolor: (0, J.generateColor)(l.color.value(), a)
                    };
                    this._bandBgRenderer.setData(o)
                }
                _initBandIndexes(e, t) {
                    this._bandAKey = null, this._bandBKey = null;
                    (0, u.ensureDefined)(this._source.metaInfo().bands).forEach((s, i) => {
                        null === this._bandAKey && s.id === e && (this._bandAKey = i), null === this._bandBKey && s.id === t && (this._bandBKey = i)
                    })
                }
                constructor(e, t, s) {
                    this._bandBgRenderer = new Ii, this._bandAKey = null, this._bandBKey = null, this._invalidated = !0, this._source = e, (0, u.assert)(t.type === pi.TypeHlines, "Wrong filledArea type: " + t.type), this._initBandIndexes(t.objAId, t.objBId), this._fillStyleProps = s, this._bandBgRenderer = new Ii,
                        this._gradientFillType = s.hasChild("fillType") && "gradient" === s.childs().fillType ? .value(), this._gradientStaticState = {
                            color1: t.topColor,
                            color2: t.bottomColor,
                            value1: t.topValue,
                            value2: t.bottomValue
                        }
                }
            }
            var Vi = s(825696),
                xi = s(540725),
                Ti = s(62090),
                Ai = s(722562),
                Mi = function(e) {
                    return e[e.Right = 0] = "Right", e[e.Left = 1] = "Left", e[e.NoScale = 2] = "NoScale", e
                }({}),
                Ri = s(7380),
                Di = s(915349),
                Oi = s(341456),
                Fi = s(717928),
                Bi = s(85063),
                Ei = s(897128);
            class ki extends Ei.StudyPriceAxisView {
                isPlotHighlighted() {
                    if (!this._source.hasHighlightedPlots()) return !1;
                    const e = this._source.metaInfo().plots.filter(e => "target" in e && e.target === this._data ? .plotName);
                    return Boolean(e.find(e => (0, u.ensureNotNull)(this._model.highlightedPlotInfo()).plotId === e.id))
                }
            }
            var Ni = s(14576),
                Li = s(655118);
            class Hi extends Li.AbstractBarColorer {
                applyBarStyle(e, t, s, i) {
                    if (t) return s;
                    const r = this._study.properties().childs();
                    if (!r.visible.value()) return s;
                    const n = this._study.metaInfo(),
                        a = this._study.data();
                    if (!a || 0 === a.size()) return s;
                    const o = n.plots[this._plotIndex],
                        l = this._getOffset();
                    if (this._study.getMinFirstBarIndexForPlot(o.id) > e + l) return s;
                    if (r.styles.childs()[o.id].childs().display.value() === ke.StudyPlotDisplayTarget.None) return s;
                    const h = a.valueAt(e - l);
                    if (null === h) return s;
                    let c = h[this._plotIndex + 1];
                    if (null == c) return s;
                    if (c = Math.round(c), n.isRGB) s.barColor = this._rgbaFromInteger(c), s.upColor = s.barColor, s.downColor = s.barColor;
                    else {
                        const e = n.plots[this._plotIndex];
                        if ("palette" in e) {
                            const t = e.palette,
                                i = r.palettes.childs()[t],
                                a = (0, u.ensureDefined)(n.palettes ? .[t]),
                                o = a.valToIndex ? (0, u.ensureDefined)(a.valToIndex[c]) : c,
                                l = i.childs().colors.childs()[o].childs().color.value();
                            s.barColor = l, s.upColor = l, s.downColor = l
                        }
                    }
                    return s
                }
                firstColoredBar(e) {
                    let t = e;
                    for (const s of this._backColorers) t = Math.min(t, s.firstColoredBar(e) ? ? 1 / 0);
                    const s = this._getOffset();
                    t = Math.min(t, e + s);
                    const i = this._getBars().firstIndex(),
                        r = Math.max(t, i ? ? -1 / 0),
                        n = this._study.metaInfo().plots[this._plotIndex];
                    return Math.max(this._study.getMinFirstBarIndexForPlot(n.id), r)
                }
                _getBars() {
                    return this._study.series().bars()
                }
                _getOffset() {
                    const e = this._study.metaInfo().plots[this._plotIndex];
                    return this._study.offset(e.id)
                }
                constructor(e, t) {
                    super(), this._rgbaFromInteger = (0, Z.rgbaFromIntegerCached)(), this._study = e, this._plotIndex = t
                }
            }
            var Wi = s(508956),
                Ui = s(881395),
                Gi = s(338741);
            class ji extends oi.PanePriceAxisView {
                _position() {
                    const e = this._isForceOverlay ? this._chartModel.mainPane() : this._chartModel.paneForSource(this._dataSource);
                    if (null === e) return null;
                    const t = this._isForceOverlay ? this._chartModel.mainSeries().priceScale() : this._dataSource.priceScale();
                    if (null === t) return null;
                    let s = e.priceScalePosition(t);
                    return "overlay" === s && (s = e.priceScalePosition(e.defaultPriceScale())), "overlay" === s ? null : s
                }
                constructor(e, t, s, i) {
                    super(e, t, s), this._dataSource = t, this._isForceOverlay = t.metaInfo().isPlotForceOverlay(i)
                }
            }
            var zi = s(736615),
                $i = s(489823),
                Ki = s(82750);

            function qi(e, t, s, i, r) {
                if (r) {
                    const t = (0, c.isNumber)(i) ? i : void 0,
                        r = Ki.customFormatters.studyFormatterFactory ? .(e, s, t) ? ? null;
                    if (null !== r) return r
                }
                if (null !== t) switch (e.type) {
                    case "inherit":
                    case "price":
                        return new $i.PriceFormatter({
                            priceScale: t
                        });
                    case "volume":
                        return (0, zi.getVolumeFormatter)(Math.log10(t));
                    case "percent":
                        return (0, zi.getPercentageFormatter)(Math.log10(t))
                }
                if ("inherit" === e.type) return null;
                const n = (0, c.isNumber)(e.precision) ? Math.pow(10, e.precision) : void 0;
                switch (e.type) {
                    case "price":
                        return new $i.PriceFormatter({
                            priceScale: n
                        });
                    case "volume":
                        {
                            let t = e.precision;
                            return void 0 === t && (t = s && (0, c.isNumber)(s.volume_precision) ? s.volume_precision : 0),
                            (0, zi.getVolumeFormatter)(t)
                        }
                    case "percent":
                        return (0, zi.getPercentageFormatter)(void 0 === n ? void 0 : Math.log10(n));
                    default:
                        return null
                }
            }
            var Yi = s(305919),
                Ji = s(663287),
                Xi = s(141096);

            function Zi(e, t) {
                return t === us.StudyInputType.Source ? "string" == typeof e && (e.includes("$") || Ji.studyAvailablePriceSources.includes(e)) : typeof e === function(e) {
                    switch (e) {
                        case us.StudyInputType.Integer:
                        case us.StudyInputType.Float:
                        case us.StudyInputType.Price:
                        case us.StudyInputType.Time:
                        case us.StudyInputType.BarTime:
                            return "number";
                        case us.StudyInputType.Bool:
                            return "boolean";
                        default:
                            return "string"
                    }
                }(t)
            }
            var Qi = s(377888),
                er = s(178613),
                tr = s(304535),
                sr = s(349883);
            const ir = (0, d.getLogger)("Chart.Study"),
                rr = T.t(null, {
                    context: "study status description"
                }, s(929066)),
                nr = /^([^\$]+)\$\d+$/;

            function ar() {
                return {
                    fields: [],
                    useMainSeriesRange: !1,
                    baseValueMinMax: null
                }
            }
            const or = {
                    symbolsForDisplay: !1,
                    symbolsForChartApi: !0,
                    skipHiddenInputs: !1,
                    skipFakeInputs: !1,
                    skipBooleanInputs: !1,
                    asObject: !0,
                    skippedGroups: [],
                    skippedInputs: [],
                    noExchanges: !1,
                    noResolution: !1,
                    keepOptionalSymbolsEmpty: !1,
                    skipColorInputs: !1,
                    skipTimeInputs: !1,
                    skipOptionalEmptySymbolInputs: !1,
                    skipTextareaInputs: !1,
                    priceInputsForDisplay: !1
                },
                lr = {
                    symbolsForDisplay: !1,
                    symbolsForChartApi: !0,
                    skipHiddenInputs: !0,
                    skipFakeInputs: !1,
                    skipBooleanInputs: !1,
                    skippedGroups: [],
                    skippedInputs: [],
                    noExchanges: !1,
                    noResolution: !1,
                    keepOptionalSymbolsEmpty: !1,
                    skipColorInputs: !1,
                    skipTimeInputs: !1,
                    skipOptionalEmptySymbolInputs: !1,
                    skipTextareaInputs: !1,
                    priceInputsForDisplay: !1,
                    fakeInputsForDisplay: !1,
                    doNotSkipHiddenWithMigrate: !1,
                    onlyAtomValues: !0
                },
                hr = (0, C.isFeaturesetEnabled)("study_symbol_ticker_description"),
                ur = (0, C.isFeaturesetEnabled)("hide_main_series_symbol_from_indicator_legend"),
                cr = (0, C.isFeaturesetEnabled)("datasource_copypaste"),
                dr = (0, C.isFeaturesetEnabled)("hide_unresolved_symbols_in_legend");

            function pr(e, t) {
                const s = e.plots[t];
                if (!s || !(0, ke.isOhlcPlot)(s)) return !1;
                const i = s.target,
                    r = e.defaults.styles && e.defaults.styles[i],
                    n = e.defaults.ohlcPlots && e.defaults.ohlcPlots[i],
                    a = e.ohlcPlots && e.ohlcPlots[i];
                return r && (0, ke.isOhlcPlotStyleBars)(r) || n && (0, ke.isOhlcPlotStyleBars)(n) || !!a && (0, ke.isOhlcPlotStyleBars)(a)
            }

            function _r(e, t) {
                const s = e.plots[t];
                if (!s || !(0, ke.isOhlcPlot)(s)) return !1;
                const i = s.target,
                    r = e.defaults.styles && e.defaults.styles[i],
                    n = e.defaults.ohlcPlots && e.defaults.ohlcPlots[i],
                    a = e.ohlcPlots && e.ohlcPlots[i];
                return r && (0, ke.isOhlcPlotStyleCandles)(r) || n && (0, ke.isOhlcPlotStyleCandles)(n) || !!a && (0, ke.isOhlcPlotStyleCandles)(a)
            }

            function fr(e, t) {
                (0, u.assert)(void 0 !== e, "zOrder must be defined"), (0, u.assert)(!t.has(e), "zOrder must be unique")
            }

            function mr(e) {
                if (!e.metaInfo) return;
                const t = e.metaInfo.scriptIdPart;
                if (!t) return;
                const s = (i = x()(t), btoa(String.fromCharCode.apply(null, new Uint8Array(i))));
                var i;
                const r = e.metaInfo;
                r.id = (r.id || "").replace(t, s), r.fullId = (r.fullId || "").replace(t, s), r.name = (r.name || "").replace(t, s), r.shortId = (r.shortId || "").replace(t, s), r.scriptIdPart = (r.scriptIdPart || "").replace(t, s), e.state && (e.state.id = (e.state.id || "").replace(t, s), e.state.name = (e.state.name || "").replace(t, s), e.state.scriptIdPart = (e.state.scriptIdPart || "").replace(t, s))
            }

            function yr(e, t) {
                return e.plots.some(e => ((0, ke.isColorerPlot)(e) || (0, ke.isDataPlot)(e)) && e.target === t)
            }

            function gr(e, t, s) {
                let i = 0,
                    r = 0;
                return e.inputs.filter(e => e.type === us.StudyInputType.Source).forEach(e => {
                    (0, us.getInputValue)(s[e.id]).includes("$") && i++, (0, us.getInputValue)(t[e.id]).includes("$") && r++
                }), Math.sign(r) - Math.sign(i)
            }

            function br(e) {
                const t = (0, f.combine)(e => e.map(e => br(e.parentSourcesVW().weakReference())), e);
                return (0, f.accumulate)((e, t) => Array.from(new Set(t.concat(e.flat(20)))), t.ownership(), e).ownership()
            }

            function Sr(e) {
                return "inherit" === e.type && (e.type = "price"), e
            }
            const vr = new Set(us.rangeDependentStudyInputNamesList);
            class Pr extends we.PriceDataSource {
                destroy() {
                    this._signlePerformanceValue ? .destroy(), this._aboutToBeDestroyed.fire(), null !== this._definitionsViewModel && (this._definitionsViewModel.destroy(), this._definitionsViewModel = null), this._showStudyArgumentsProperty.unsubscribeAll(this), this._model.mainSeries().dataEvents().symbolResolved().unsubscribeAll(this), this._tables ? .destroy(), this._tables = null, this._tiles ? .destroy(), this._tiles = null, this._model.symbolAliasService() ? .onAliasChanged().unsubscribeAll(this);
                    this.parentSources().forEach(e => {
                            e.currencyChanged().unsubscribeAll(this), e.unitChanged().unsubscribeAll(this), e.metricChanged().unsubscribeAll(this), e.priceRangeReadyChanged().unsubscribeAll(this), e.formatterChanged().unsubscribeAll(this), e.priceStepChanged().unsubscribeAll(this)
                        }), this._series.properties().childs().statusViewStyle.childs().symbolTextSource.unsubscribeAll(this), this._series.onIntervalChanged().unsubscribeAll(this), this._series.alertCreationAvailable().unsubscribe(this._updateAlertCreationAvailableBound), this.formatterChanged().unsubscribe(this, this.invalidateTitleCache), A.hideAllIndicators().unsubscribe(this, this._visibleChanged), this._model.collapsed().unsubscribe(this._processHibernateBound), null !== this._currencySourceSymbolInputProperty && this._currencySourceSymbolInputProperty.unsubscribeAll(this), this._legendView ? .destroy(), this._floatingTooltipView ? .destroy(), this._pineSourceCodeModel ? .get() ? .destroy(), this._visibleTimeRangeInputs ? .destroy(), this._showPineVersionInStatusLine.destroy(), this._alertStateVersion ? .destroy(), this._alertSourceModel ? .destroy(), this._metaInfo.destroy(), this._studyName.destroy(), this._allOwnerSources.destroy(), this._sources.destroy(), this._symbolSource.destroy(), this._symbolSourceSymbolInfo.destroy(), this._status.destroy(), this._compileActiveStatus.destroy(), this._compileErrorStatus.destroy(), this._plotOffsets.destroy(),
                        this._serverPlotOffsets.destroy(), this._properties.onRestoreFactoryDefaults().unsubscribe(this, this._handleRestoringFactoryDefaults), this._properties.destroy(), this._availableCurrencies.destroy(), this._availableUnits.destroy(), super.destroy()
                }
                setId(e) {
                    super.setId(e), this._properties.setNameInOwner((0, er.propertyPathForSource)(this))
                }
                properties() {
                    return this._properties
                }
                propertiesPatched() {
                    return this._propertiesPatched
                }
                isDraggable() {
                    return !this._metaInfo.value().linkedToSeries && !(0, A.lockIndicators)().value()
                }
                logs() {
                    return this._metaInfo.value().graphics.logs && this._graphics instanceof De.LiveStudyGraphics ? (0, u.ensureDefined)(this._graphics.observableLogs().get("logs")) : null
                }
                logLevelMask() {
                    const e = this._properties.childs().inputs.childs().__log_level.value();
                    if (!(0, c.isNumber)(e) || e < 0 || e > 7) throw new Error(`Value of log level is unexpected, current value is ${e}, but expected values from 0 to 7`);
                    return {
                        error: Boolean(1 & e),
                        warning: Boolean(2 & e),
                        info: Boolean(4 & e)
                    }
                }
                setLogLevelMask(e) {
                    const t = (Number(e.error) && 1) | (Number(e.warning) && 2) | (Number(e.info) && 4);
                    this._properties.childs().inputs.childs().__log_level.setValue(t)
                }
                performance() {
                    return this._graphics instanceof De.LiveStudyGraphics ? this._signlePerformanceValue : new m.WatchedValue(null)
                }
                profilingEnabled() {
                    return !!this._properties.childs().inputs.childs().__profile ? .value()
                }
                enableProfiling(e) {
                    this._properties.childs().inputs.childs().__profile ? .setValue(e)
                }
                onAboutToBeDestroyed() {
                    return this._aboutToBeDestroyed
                }
                priceScale(e) {
                    return e ? this._model.mainSeries().priceScale() : super.priceScale()
                }
                lastValueData(e, t, s) {
                    const i = {
                            noData: !0
                        },
                        r = this.metaInfo().isPlotForceOverlay(e),
                        n = r ? this._model.mainSeries().priceScale() : this.priceScale();
                    if (this._model.timeScale().isEmpty() || null === n || n.isEmpty() || this.data().isEmpty()) return i;
                    const a = this._model.timeScale().visibleBarsStrictRange(),
                        o = this.firstValue(!0, r);
                    if (null === a || null === o) return i;
                    if (!this._properties.childs().visible.value()) return i;
                    const l = this._properties.childs().styles,
                        h = this._properties.childs().ohlcPlots;
                    let u, d;
                    if (l && l.childs()[e] && (u = l.childs()[e]), h && h.childs()[e] && (u = h.childs()[e]), !u || u.childs().display.value() === ke.StudyPlotDisplayTarget.None) return i;
                    const p = this.metaInfo().plots;
                    for (d = 0; d < p.length; d++) {
                        const t = p[d];
                        if (t.id === e || (0, ke.isOhlcClosePlot)(t) && t.target === e) break
                    }
                    const _ = d + 1,
                        f = this.offset(e),
                        m = this.nearestIndex(a.lastBar() - f, S.PlotRowSearchMode.NearestLeft, _);
                    if (void 0 === m) return i;
                    const y = this._lastNonEmptyPlotRow(_),
                        g = null !== y && a.contains(y.index),
                        b = null !== y ? y.value : null,
                        v = t || g ? b : this.data().valueAt(m);
                    if (!v || !(0, c.isNumber)(v[_])) return i;
                    const P = v[_],
                        I = this._valuesProvider.getPlotColor(d, v),
                        w = n.priceToCoordinate(P, o),
                        C = this.plotFormatter(e).format(P),
                        V = { ...n.getFormattedValues(P, o, void 0, C),
                            noData: !1,
                            color: I,
                            coordinate: w
                        };
                    return s && (V.price = P), V
                }
                isFailed() {
                    return this.status().type === Q.StudyStatusType.Error
                }
                isLoading() {
                    return this.status().type === Q.StudyStatusType.Loading
                }
                isCompleted() {
                    return this.status().type === Q.StudyStatusType.Completed
                }
                isSymbolInvalid() {
                    const e = this._status.value();
                    return e.type === Q.StudyStatusType.Error && e.errorDescription.error === rr
                }
                series() {
                    return this._series
                }
                model() {
                    return this._model
                }
                state(e, t) {
                    const s = (0, u.ensureNotNull)((0, R.getStudyClassName)(this.constructor)),
                        i = this.metaInfo(),
                        r = this.properties().state(),
                        n = {
                            type: s,
                            id: this.id(),
                            state: r,
                            zorder: this.zorder(),
                            ownFirstValue: this.isVisible() ? null : this._ownFirstValue,
                            metaInfo: this._originalMetaInfo.state()
                        },
                        a = (0, h.default)(n.metaInfo, this._metaInfo.value().state());
                    (0, o.default)(a) || (n.metaInfoPatch = a), this._hasExternalViews.value() && (n.hasExternalViews = !0);
                    const l = this._sources.value().map(e => e.id());
                    if (l.length && (n.parentSources = l), e) {
                        let e = this.data();
                        const t = this._model.timeScale(),
                            s = this._seriesDataRangeToSave(e);
                        null !== s && (e = e.range(s.firstBar(), s.lastBar())), n.data = e.state(), n.data.symbols = this._resolvedSymbols, n.data.graphics = (0, De.saveStudyGraphics)(this.graphics(), t.visibleBarsStrictRange()), n.data.plotOffsets = this._serverPlotOffsets.value()
                    }
                    this.ownerSource() && (n.ownerSource = this.ownerSource() ? .id());
                    for (let e = 0; e < i.inputs.length; e++)
                        if (i.inputs[e].type === us.StudyInputType.BarTime) {
                            const t = i.inputs[e].id,
                                s = n.state.inputs[t];
                            if (s < 0) {
                                const e = this._rightOffsetToUnixTime(-s);
                                n.state.inputs[t] = e && e >= 0 ? e : 0
                            }
                        }
                    if (n.state ? .inputs) {
                        const e = n.metaInfo.inputs.find(e => "ILScript" === e.name);
                        e && delete n.state.inputs[e.id], delete n.state.inputs.__log_level, delete n.state.inputs.__profile
                    }
                    const c = this.stateCustomFields();
                    var d;
                    return c && (n.customFields = c), t && (d = n).metaInfo && d.metaInfo.scriptIdPart && d.metaInfo.scriptIdPart.startsWith("USER;") && (mr(d), function(e) {
                        const t = (e.metaInfo && e.metaInfo.inputs || []).find(e => "ILScript" === e.name);
                        t && (t.defval = "", e.state && e.state.inputs && (e.state.inputs[t.id] = ""), e.metaInfo.defaults.inputs && (e.metaInfo.defaults.inputs[t.id] = ""))
                    }(d)), n
                }
                stateCustomFields() {
                    const e = this._compileErrorStatus.value();
                    if (e) return {
                        compileErrorDescription: e.errorDescription
                    }
                }
                restoreStateCustomFields(e) {
                    const t = e.compileErrorDescription;
                    t && this.setErrorCompilation([(0, u.ensureDefined)(t.editorError)])
                }
                restoreData(e) {
                    this._invalidateLastNonEmptyPlotRowCache(), this.data().restoreState(e), this._resolvedSymbols = e.symbols ? ? {}, this._graphics = e.graphics ? (0, De.loadStudyGraphics)(e.graphics) : (0, De.emptyStudyGraphics)(), this._tileGraphics ? .clear(), this._postProcessGraphics(), this._serverPlotOffsets.setValue(e.plotOffsets ? ? {}), this._setStatus({
                        type: Q.StudyStatusType.Completed
                    }, !0)
                }
                hasStateForAlert() {
                    return (0, C.isFeaturesetEnabled)("alerts") && !this.isFailed() && !this._metaInfo.value().isTVLibrary && this._series.alertCreationAvailable().value() && (this._hasAlertConditions() || this._hasAvailableAlertPlots() || this._hasAlertFunction())
                }
                stateForAlert() {
                    if (this._stateForAlertCache) return this._stateForAlertCache;
                    const e = (0, u.ensureNotNull)(this._alertMetaInfo()),
                        t = this._plotsForAlert(),
                        s = this._collectDepsForAlert(),
                        i = s.idForAlert,
                        r = s.studyDependencies,
                        n = s.inputsForAlert,
                        a = this._formatterStateForAlert(),
                        o = w.studyIdsHideInputsMode.has((0, B.extractStudyId)(e.fullId)),
                        l = {
                            id: i,
                            type: (0, u.ensureNotNull)((0, R.getStudyClassName)(this.constructor)),
                            title: this._title(Ve.TitleDisplayTarget.Alerts, !1, {}, o, !1, !0),
                            shortTitle: this._title(Ve.TitleDisplayTarget.Alerts, !0, {}, o, !1, !0),
                            shortDescription: (0, p.decodeHTMLEntities)(e.shortDescription || "Study"),
                            fullId: e.fullId,
                            isTVScript: Boolean(e.isTVScript),
                            hasAlertFunction: Boolean(e.hasAlertFunction),
                            plots: t,
                            inputs: n,
                            alerts: e.alerts,
                            scriptIdPart: e.scriptIdPart,
                            scriptVersion: e.pine ? e.pine.version : "-1",
                            scriptVersionName: e.pine ? .versionName,
                            studyDependencies: r,
                            formatter: a,
                            isFundamentalStudy: e.isFundamentalStudy
                        },
                        h = e.defaultStrategyAlertMessage;
                    return h && (l.defaultStrategyAlertMessage = (0, p.decodeHTMLEntities)(h)), this._stateForAlertCache = l, l
                }
                async stateForAlertAsync() {
                    return this._alertMetaInfo() || await this._awaitForMetaInfo(), this.stateForAlert()
                }
                idForAlert() {
                    return null === this._idForAlertCache && (this._idForAlertCache = this._collectDepsForAlert().idForAlert), this._idForAlertCache
                }
                hasBarColorer() {
                    return this._metaInfo.value().plots.some(ke.isBarColorerPlot)
                }
                barColorer() {
                    const e = this._metaInfo.value().plots;
                    let t = null;
                    for (let s = e.length - 1; s >= 0; s--)
                        if ((0, ke.isBarColorerPlot)(e[s])) {
                            const e = new Hi(this, s);
                            null === t ? t = e : t.pushBackBarColorer(e)
                        }
                    return t
                }
                isSavedInStudyTemplates() {
                    return this._metaInfo.value().inputs.every(e => e.type !== us.StudyInputType.BarTime)
                }
                async updateBondComparisonStatus() {
                    if ((0, K.isCompareOrOverlayStudy)(this)) {
                        try {
                            await this._allSymbolsAreResolved()
                        } catch {
                            return
                        }
                        this._hasRestrictedBondSymbol() && this._showRestrictedBondComparison()
                    }
                }
                restart(e) {
                    this._restarting = !0, this.clearData();
                    const t = e || (0, C.isFeaturesetEnabled)("stop_study_on_restart");
                    t && this.stop(!0), setTimeout(() => this.start(t), 0)
                }
                stop(e, t) {
                    if (!0 === e && this._children)
                        for (const e of this._children) e.stop(!0);
                    this._stopStudyOnServer(), this.clearData(), this._unsubscribeToSessionId(), this.recalculate()
                }
                disconnect() {
                    this._isStarted = !1, this._model.isSnapshot() || (this._resolvedSymbols = {}, this._resolvedSymbolsByInput = {})
                }
                sourceId() {
                    return this._id.value()
                }
                parentSources() {
                    return this._sources.value()
                }
                parentSourcesVW() {
                    return this._sources
                }
                symbolSource() {
                    return this._symbolSource.value()
                }
                symbolSourceWV() {
                    return this._symbolSource.readonly()
                }
                valueAt(e, t) {
                    return this.symbolSource().valueAt(e, t)
                }
                barsProvider() {
                    return this._firstSourceOrSeries().barsProvider()
                }
                ownerSource() {
                    return this.isChildStudy() ? this._sources.value()[0] : super.ownerSource()
                }
                isChildStudy() {
                    return this._sources.value().length > 0
                }
                hasChildren() {
                    return this._children.length > 0
                }
                isStarted() {
                    return this._isStarted
                }
                isRestarting() {
                    return this._restarting
                }
                isActualInterval() {
                    return this._isActualInterval
                }
                onIsActualIntervalChange() {
                    return this._onIsActualIntervalChange
                }
                isVisible() {
                    const e = this._properties.childs();
                    if (this._model.collapsed().value() || !e.visible.value() || !this.isActualInterval()) return !1;
                    const t = this.metaInfo();
                    if (t.plots.length > 0)
                        for (let s = 0; s < t.plots.length; s++) {
                            const i = t.plots[s].id,
                                r = e.styles.childs()[i];
                            if (void 0 === r) continue;
                            if (r.childs().display.value() !== ke.StudyPlotDisplayTarget.None) return !0
                        }
                    if (t.bands)
                        for (let s = 0; s < t.bands.length; s++)
                            if (e.bands.childs()[s].childs().visible.value()) return !0;
                    for (const s of Object.keys(t.graphics))
                        for (const i of Object.keys(t.graphics[s])) {
                            const t = e.graphics.childs()[s] ? .childs()[i];
                            if (void 0 !== t && (t.child("visible") ? .value() ? ? !0)) return !0
                        }
                    if (t.filledAreas)
                        for (let s = 0; s < t.filledAreas.length; s++)
                            if (e.filledAreasStyle.childs()[t.filledAreas[s].id].childs().visible.value()) return !0;
                    return !(!t.isTVScriptStrategy && !t.hasAlertFunction) || !!Ie(t)
                }
                async start(e, t, s) {
                    const i = this._model.mainSeries();
                    i.isBondDataRestricted() && this.updateBondComparisonStatus(), await i.seriesCreated(), await Promise.all(this._sources.value().filter(e => e.isHibernated()).map(e => e.start()));
                    const r = !(this.isHibernationAllowed() && !this.isVisible()) || !0 === t;
                    if (this._chartApi && this._chartApi.isConnected().value() && r) try {
                        await this._allSymbolsAreResolved(), this._deferredPinePatchProps && await this._pinePatchProps(), await this._startAfterSymbolsResolved(e, t)
                    } catch (e) {
                        if (this._restarting = !1, e instanceof Error && "pine inputs patching failed" === e.message) return;
                        (0, l.default)(e) && "cause" in e && "TooManyStudies" === e.cause && (0, q.showTooManyStudiesNotice)(this._chartApi.getStudyCounter()), ir.logError(`ERROR: ${this._debugId()} start failed, ${e}`)
                    }
                    r || void 0 !== this._inputs || (this._inputs = this._apiInputs())
                }
                replaceData(e, t, s) {
                    this._invalidateLastNonEmptyPlotRowCache(), this.data().remove(e + 1), this.data().addTail(s, t)
                }
                inputs(e) {
                    const t = (0, a.default)((0, c.clone)(or), e || {});
                    t.skipOptionalEmptySymbolInputs && (t.keepOptionalSymbolsEmpty = !0);
                    return this._buildInputs(t)
                }
                data() {
                    return this._data
                }
                moveData(e) {
                    this._ongoingDataUpdate = this._ongoingDataUpdate.then(() => {
                        this._invalidateLastNonEmptyPlotRowCache(), this._moveData(e), this.data().isEmpty() || this._onIndexDiffsApplied(e)
                    })
                }
                plots() {
                    return this.data()
                }
                metaInfo() {
                    return this._metaInfo.value()
                }
                originalMetaInfo() {
                    return this._originalMetaInfo
                }
                status() {
                    return this._compoundStatus.value()
                }
                statusWV() {
                    return this._compoundStatus.readonly()
                }
                name(e) {
                    const t = this.metaInfo();
                    return e ? t.shortDescription ? (0, p.decodeHTMLEntities)(t.shortDescription) : "Study" : t.description ? (0, p.decodeHTMLEntities)(t.description) : "Study"
                }
                title(e, t, s, i, r, n) {
                    i = void 0 === i ? !this._showStudyArgumentsProperty.value() : i;
                    const a = JSON.stringify([e, t, s, i, r, n]);
                    if (this._titleStrCache[a]) return this._titleStrCache[a];
                    if (this._titleInPartsCache[a]) return this._joinTitlesParts(this._titleInPartsCache[a]);
                    const o = this._title(e, t, s, i, r, n);
                    return this._titleStrCache[a] = o, o
                }
                titleInParts(e, t, s, i, r) {
                    i = void 0 === i ? !this._showStudyArgumentsProperty.value() : i;
                    const n = JSON.stringify([e, t, s, i, r]);
                    if (this._titleInPartsCache[n]) return this._titleInPartsCache[n];
                    const a = this._titleInParts(e, t, s, i, r);
                    return this._titleInPartsCache[n] = a, a
                }
                inputsInParts(e, t = !0, s, i, r) {
                    const n = !this._showStudyArgumentsProperty.value(),
                        a = (0, C.isFeaturesetEnabled)("always_show_study_symbol_input_values_in_legend"),
                        o = n && a;
                    if (n && !a && e === Ve.TitleDisplayTarget.StatusLine) return null;
                    const l = JSON.stringify([e, t, s, i, r]);
                    if (this._inputsInPartsCache[l]) return this._inputsInPartsCache[l];
                    const h = [],
                        d = this.metaInfo(),
                        p = this._titleInputs((0, tr.toInputDisplayFlags)(e), i, !0),
                        _ = d.inputs.filter(e => p.hasOwnProperty(e.id) && (!o || e.type === us.StudyInputType.Symbol || e ? .isAlwaysShownInLegend)).map(e => {
                            let t = p[e.id];
                            if (e.type === us.StudyInputType.Symbol) {
                                const s = this._properties.childs().inputs.child(e.id) ? .value();
                                if (s) {
                                    const e = this._resolvedSymbolsByInput[s];
                                    e && (t = this._model.symbolAliasService() ? .getAliasByProName(e.pro_name) ? .aliasName ? ? t)
                                }
                            }
                            return {
                                meta: e,
                                value: t
                            }
                        }),
                        f = {};
                    if (_.length > 0) {
                        if (this.isChildStudy())
                            for (let s = 0; s < d.inputs.length; ++s) {
                                const n = d.inputs[s];
                                if (!P.StudyMetaInfo.isSourceInput(n)) continue;
                                const a = n.id,
                                    o = (0, u.ensureDefined)(this._properties.childs().inputs.child(a)).value();
                                if (o.indexOf("$") >= 0) {
                                    const s = this.parentSourceForInput(o);
                                    if (s instanceof Pr) {
                                        const n = s.metaInfo(),
                                            a = s.title(e, t, {}, !0, i, r);
                                        if (1 === n.plots.length) f[o] = a;
                                        else {
                                            const e = o.split("$")[1],
                                                t = n.plots[parseInt(e)] ? .id,
                                                s = n.styles && n.styles[t],
                                                i = s && s.title || t;
                                            f[o] = a + ": " + i
                                        }
                                    }
                                }
                            }
                        const n = (0, sr.shouldTranslateInputTitles)(d.id);
                        _.forEach(({
                            meta: e,
                            value: t
                        }) => {
                            let i;
                            i = e.type === us.StudyInputType.Time ? new Date(t).toISOString() : (0, c.isNumber)(t) ? (0, zi.getNumericFormatter)().format(t) : f && f[t.toString()] || t.toString(), s && s[i.toString()] && (i = s[i.toString()]), h.push({
                                title: n ? (0, sr.getTranslatedInputTitle)(e.name) : e.name,
                                value: i
                            })
                        })
                    }
                    return this._inputsInPartsCache[l] = h, h
                }
                invalidateTitleCache(e) {
                    if (this._titleStrCache = {}, this._titleInPartsCache = {}, this._inputsInPartsCache = {}, !0 === e && this._children)
                        for (let t = 0; t < this._children.length; ++t) this._children[t].invalidateTitleCache(e)
                }
                graphics() {
                    return this._graphics
                }
                graphicsInfo() {
                    return this._metaInfo.value().graphics
                }
                priceLabelText(e) {
                    const t = this._metaInfo.value(),
                        s = t.styles,
                        i = t.ohlcPlots;
                    let r;
                    s && s[e] && (r = s[e]), i && i[e] && (r = i[e]);
                    const n = (0, u.ensureDefined)(r).title;
                    let a;
                    return a = 1 !== this._simplePlotsCount || (0, ke.isPlotTitleDefined)(n) ? t.is_price_study && n !== t.shortDescription ? "" === n ? t.shortDescription : t.shortDescription + ":" + n : n : t.shortDescription, (0, p.decodeHTMLEntities)(a)
                }
                setOwnFirstValue(e) {
                    this._ownFirstValue = e
                }
                firstValue(e, t) {
                    if (t) return this._series.firstValue();
                    const s = this._metaInfo.value();
                    if (!this.isChildStudy() && "Compare@tv-basicstudies" === s.id || !s.is_price_study) {
                        const t = this._model.timeScale().visibleBarsStrictRange();
                        if (null === t) return null;
                        const i = this.properties().childs();
                        if (!i.visible.value() || !this.isActualInterval() || null !== this._startMovingPoint) return this._ownFirstValue;
                        const r = t.firstBar(),
                            n = t.lastBar();
                        let a = this._graphicsPriceRangeGroups ? function(e, t) {
                            const s = e.model().timeScale();
                            if (s.isEmpty()) return null;
                            const i = s.visibleBarsStrictRange();
                            if (null === i) return null;
                            const r = i.firstBar(),
                                n = i.lastBar(),
                                a = new Xt;
                            for (const e of t) {
                                const t = e.firstValue(r, n);
                                a.improve(t)
                            }
                            return a.bestPrice()
                        }(this, this._graphicsPriceRangeGroups) : null;
                        if (null === a) {
                            const t = new Set,
                                o = s.filledAreas || [];
                            for (let e = 0; e < o.length; e++) {
                                const s = o[e];
                                i.filledAreasStyle.childs()[s.id].childs().visible.value() && (t.add(s.objAId), t.add(s.objBId))
                            }
                            const l = s.plots || [],
                                h = [],
                                c = [];
                            for (let e = 0; e < l.length; ++e) {
                                const r = l[e],
                                    n = r.id;
                                if ((0, ke.isColorerPlot)(r) || s.isPlotForceOverlay(n)) continue;
                                if ((0, u.ensureDefined)(i.styles.childs()[n]).childs().display.value() !== ke.StudyPlotDisplayTarget.None || t.has(n)) {
                                    if ((0, ke.isLinePlot)(r)) {
                                        const t = i.styles.childs()[n].childs().plottype.value();
                                        (0, ke.doesLinePlotStyleSupportFillBreaks)(t) && c.push(e)
                                    }
                                    h.push(e)
                                }
                            }
                            if (c.length) {
                                const t = (0, u.ensureNotNull)(this._model.timeScale().logicalRange()),
                                    s = Math.floor(t.left());
                                for (let t = 0; t < c.length; t++) {
                                    const i = c[t],
                                        r = this._getFirstValForPlotThatSupportFillBreaks(i, s);
                                    if (!(null === r || e && Math.abs(r) < 1e-10)) {
                                        a = r;
                                        break
                                    }
                                }
                            }
                            if (null === a && 0 !== h.length)
                                for (const t of this.data().rangeIterator(r, n)) {
                                    const s = t.value;
                                    for (let t = 0; t < h.length; ++t) {
                                        const i = s[h[t] + 1];
                                        if (!(null == i || e && Math.abs(i) < 1e-10)) {
                                            a = i;
                                            break
                                        }
                                    }
                                    if (null !== a) break
                                }
                        }
                        return this._ownFirstValue = a, null !== a ? a : this._bandsFirstValue(e)
                    }
                    if (this.isChildStudy()) {
                        const e = this._getNonPriceParent();
                        if (e && this.priceScale() === e.priceScale()) return null !== e._ownFirstValue ? e._ownFirstValue : e.firstValue()
                    }
                    return this._series.firstValue()
                }
                desiredPriceScalePosition() {
                    if (this.metaInfo().isTVScriptStub) return "overlay";
                    if (this.metaInfo().linkedToSeries) return "as-series";
                    switch (this.metaInfo().priceScale) {
                        case Mi.Left:
                            return "left";
                        case Mi.Right:
                            return "right";
                        case Mi.NoScale:
                            return "overlay";
                        default:
                            return null
                    }
                }
                offset(e) {
                    return this._plotOffsets.value() ? .[e] ? ? 0
                }
                copiable() {
                    return cr && !this.isChildStudy()
                }
                setPriceScale(e) {
                    super.setPriceScale(e), (0, Wi.emit)("study_event", this.id(), "price_scale_changed")
                }
                priceRange(e) {
                    let t = null;
                    const s = this._metaInfo.value(),
                        {
                            startTimePoint: i,
                            endTimePoint: r
                        } = e,
                        n = this._fillPrecalculatedAutoscaleInfo(e);
                    let a = this.data().minMaxOnRangeCached(i, r, n.fields);
                    if (a = (0, b.mergeMinMax)(n.baseValueMinMax, a), n.useMainSeriesRange) {
                        const e = [{
                                name: "low",
                                offset: 0
                            }, {
                                name: "high",
                                offset: 0
                            }],
                            t = this.series().data().bars().minMaxOnRangeCached(i, r, e);
                        a = (0, b.mergeMinMax)(a, t)
                    }
                    if (null !== a && (t = new Ae.PriceRange(a.min, a.max)), s.bands && e.targetPriceScale === this.priceScale())
                        for (let e = 0; e < s.bands.length; e++) {
                            const s = (0, u.ensureDefined)(this._properties.childs().bands.childs()[e]).childs();
                            if (s.visible.value()) {
                                const e = s.value.value();
                                if (!(0, c.isNumber)(e)) continue;
                                t ? t.apply(e, e) : t = new Ae.PriceRange(e, e)
                            }
                        }
                    if (this._graphicsPriceRangeGroups) {
                        const s = this.priceScale() === this._series.priceScale() ? void 0 : this.priceScale() !== e.targetPriceScale,
                            n = function(e, t, s, i) {
                                let r = null;
                                for (const n of e) {
                                    const e = n.groupPriceRange(t, s, i);
                                    null !== e && (r = null === r ? e : r.merge(e))
                                }
                                return r
                            }(this._graphicsPriceRangeGroups, i, r, !!e.forceOverlayOnly || s);
                        n && (t = t ? t.merge(n) : n)
                    }
                    return this._postProcessPriceRange(t, e)
                }
                autoScaleInfo(e) {
                    const t = this.priceRange(e),
                        s = this.priceScale() === this._series.priceScale() ? void 0 : this.priceScale() !== e.targetPriceScale,
                        i = this._graphicsPriceRangeGroups ? function(e, t, s, i) {
                            const r = qt();
                            for (const n of e) {
                                const e = n.groupPixelMargins(t, s, i);
                                r.bottomPixelMargin = Math.max(r.bottomPixelMargin, e.bottomPixelMargin), r.topPixelMargin = Math.max(r.topPixelMargin, e.topPixelMargin)
                            }
                            return r
                        }(this._graphicsPriceRangeGroups, e.startTimePoint, e.endTimePoint, !!e.forceOverlayOnly || s) : {
                            topPixelMargin: 0,
                            bottomPixelMargin: 0
                        },
                        r = this._plotsPixelMargins(e);
                    return {
                        range: t,
                        topPixelMargin: Math.max(i.topPixelMargin, r.topPixelMargin),
                        bottomPixelMargin: Math.max(i.bottomPixelMargin, r.bottomPixelMargin)
                    }
                }
                formatter(e) {
                    return this._formatter ? ? this._firstSourceOrSeries().formatter(!1)
                }
                defaultFormatter() {
                    const e = this._firstSourceOrSeries();
                    return this._defaultFormatter ? ? e.defaultFormatter ? .() ? ? e.formatter()
                }
                plotFormatter(e) {
                    return this._plotFormatters.get(e) ? ? this.formatter()
                }
                isMultiPaneAvailable() {
                    return this._metaInfo.value().hasForceOverlayPlots() || (0, X.hasForceOverlayPrimitives)(this._metaInfo.value())
                }
                isMultiPaneEnabled() {
                    return this._metaInfo.value().hasForceOverlayPlots()
                }
                updateAllViews(e) {
                    const t = this._model.paneForSource(this),
                        s = this._model.mainPane(),
                        i = e.type === cs.ChangeEventType.ViewportChange && e.pane && e.pane !== s;
                    e.type === cs.ChangeEventType.ViewportChange && e.pane && e.pane !== t || (this._paneViews.forEach(t => t.update(e)), this._labelPaneViews.forEach(t => t.update(e)), this._dataWindowView ? .update(e), this._legendView ? .update(e), this._statusView ? .update(e), this._floatingTooltipView ? .update(e), this._priceAxisViews.forEach(t => t.update(e)), this._priceLinesAxisViews.forEach(t => t.update(e)), this._timeAxisViews.forEach(t => t.update(e)), this._inputsLinesPaneView ? .update(e), this._inputsAnchorsPaneView ? .update(e), this._inputsTimeAxisPaneViews.forEach(t => t.update(e)), this._inputsPriceAxisPaneViews.forEach(t => t.update(e))), i || (this._forceOverlaysPaneViews.forEach(t => t.update(e)), this._forceOverlayLabelPaneViews.forEach(t => t.update(e)), this._forceOverlayPriceAxisViews.forEach(t => t.update(e))), e.type === cs.ChangeEventType.DataSourceChange && e.sourceId === this.id() && e.clearData && this._children.forEach(e => e.updateAllViews({
                        type: cs.ChangeEventType.DataSourceChange,
                        sourceId: e.id(),
                        clearData: !0
                    }))
                }
                removeByRemoveAllStudies() {
                    return !0
                }
                studyName() {
                    return this._studyName
                }
                nearestIndex(e, t, s) {
                    return this.data().search(e, t, s) ? .index
                }
                getMinFirstBarIndexForPlot(e) {
                    const t = this._properties.childs(),
                        s = this._metaInfo,
                        i = t.styles.childs()[e] ? .child("showLast") ? .value() ? ? t.filledAreasStyle.childs()[e] ? .child("showLast") ? .value() ? ? s.value().styles ? .[e] ? .showLast ? ? t.ohlcPlots.childs()[e] ? .child("showLast") ? .value() ? ? s.value().ohlcPlots ? .[e] ? .showLast ? ? null;
                    if (null === i) return -1 / 0;
                    const r = this.data().lastIndex();
                    return null === r ? -1 / 0 : r - i + 1
                }
                guiPlotName(e, t) {
                    const s = this._metaInfo.value(),
                        i = s.plots.find(e => e.id === t);
                    if (void 0 !== i) {
                        const r = (0, ke.isOhlcPlot)(i) ? s.ohlcPlots ? .[i.target] ? .title : s.styles ? .[t] ? .title;
                        return r ? (0, p.decodeHTMLEntities)(r) : this.title(e)
                    }
                    return this.title(e)
                }
                childStudyByRebind() {
                    return this._childStudyByRebind
                }
                isPine() {
                    return this._metaInfo.value().isPine()
                }
                isStandardPine() {
                    return this._metaInfo.value().isStandardPine()
                }
                isLinkedToSeries() {
                    return !0 === this._metaInfo.value().linkedToSeries
                }
                preferredZOrder() {
                    return !1 === this._metaInfo.value().behind_chart ? Ce.PreferredZOrder.AfterMainSeries : null
                }
                defaultPlotIdForAlert() {
                    return this._metaInfo.value().plots ? .[0] ? .id ? ? null
                }
                resolvedSymbolInfoBySymbol(e) {
                    return this._resolvedSymbols && e && this._resolvedSymbols[this._getSymbolForResolve(e)] || null
                }
                hasPendingUnresolvedSymbols() {
                    return this._pendingResolveSymbols.size > 0
                }
                hasSymbolInputs() {
                    return this._metaInfo.value().inputs.some(e => e.type === us.StudyInputType.Symbol)
                }
                currency() {
                    const e = this._currencyUnitSourceSymbolInfo.value();
                    if (e) return (0, Oi.symbolCurrency)(e);
                    const t = this.metaInfo();
                    return Boolean(t) && t.is_price_study ? this._firstSourceOrSeries().currencyMetadata().value() ? .currentCurrency ? ? null : null
                }
                currencyOriginSource() {
                    return this._currencyOriginSource
                }
                currencySourceSymbolInfo() {
                    return this._currencyUnitSourceSymbolInfo.value() ? ? this.symbolSource() ? .symbolInfo() ? ? null
                }
                unit() {
                    const e = this.metaInfo();
                    return Boolean(e) && e.is_price_study ? this._firstSourceOrSeries().unit() : null
                }
                unitOriginSource() {
                    return this._unitOriginSource
                }
                canOverrideMinTick() {
                    return !1
                }
                dataWindowView() {
                    return this._dataWindowView
                }
                statusView() {
                    return this._statusView
                }
                legendView() {
                    return this._legendView
                }
                chartFloatingTooltipView() {
                    return this._floatingTooltipView
                }
                pineSourceCodeModel() {
                    return this.metaInfo().pine ? (this._pineSourceCodeModel || (this._pineSourceCodeModel = new Y.AsyncResourceWrapper(Promise.all([s.e(42096), s.e(24108)]).then(s.bind(s, 415030)).then(e => this._isDestroyed ? null : new e.PineSourceCodeModel(this)), e => {
                        e ? .destroy()
                    })), this._pineSourceCodeModel.promise()) : Promise.resolve(null)
                }
                alertSourceModel() {
                    return this._alertSourceModel
                }
                inputsForAlertState() {
                    return this.inputs({
                        forceTreatSourceInputsAsFake: !0
                    })
                }
                sessionId() {
                    return this._firstSourceOrSeries().sessionId()
                }
                sessionIdChanged() {
                    return this._firstSourceOrSeries().sessionIdChanged()
                }
                getSymbolString(e, t) {
                    return "" === e ? "" : (0, ut.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject(e, t), !0)
                }
                onStatusChanged() {
                    return this._statusChanged
                }
                onDataUpdated() {
                    return this._dataUpdated
                }
                symbolsResolved() {
                    return this._symbolsResolved
                }
                onHibernationStateChange() {
                    return this._onHibernationStateChange
                }
                valuesProvider() {
                    return this._valuesProvider
                }
                legendValuesProvider() {
                    return ot(this, this.model())
                }
                tableViewValuesProvider() {
                    return this._tableViewValuesProvider
                }
                statusProvider(e) {
                    return new pt.StudyStatusProvider(this)
                }
                chartFloatingTooltipValuesProvider() {
                    return new _t.StudyChartFloatingTooltipValuesProvider(this, this.model())
                }
                correctScaleMargins(e) {
                    const t = this.model().paneForSource(this),
                        s = null !== t && t.isOverlay(this) && t.containsMainSeries();
                    return (0, Ri.correctedStudyScaleMargins)(this.metaInfo(), s, e)
                }
                canBeHiddenByGlobalFlag() {
                    return !0
                }
                isSourceHidden() {
                    return !this.isVisible() || this.canBeHiddenByGlobalFlag() && A.hideAllIndicators().value()
                }
                wasCompletedBefore() {
                    return this._wasCompletedBefore
                }
                paneViews(e) {
                    const t = this._model.mainPane();
                    if (this.isSourceHidden()) return null;
                    if (!e.hasPriceDataSource(this)) return e !== t ? null : this._forceOverlaysPaneViews;
                    const s = [],
                        i = this._paneViews.find(e => {
                            return t = e, (0, c.isObject)(t) && "isPlotHighlighted" in t && e.isPlotHighlighted();
                            var t
                        }) ? ? null;
                    return !this._startMovingPoint && this._wasCompletedBefore && s.push(...this._paneViews.filter(e => !e.isForceOverlay ? .() && e !== i)), this._inputsLinesPaneView && (this._startMovingPoint || this._model.selection().isSelected(this)) && s.push(this._inputsLinesPaneView), this._inputsAnchorsPaneView && s.push(this._inputsAnchorsPaneView), e === t && s.push(...this._forceOverlaysPaneViews), i && s.push(i), s
                }
                labelPaneViews(e) {
                    const t = this._model.mainPane();
                    if (this.isSourceHidden() || !e.hasPriceDataSource(this)) return this._metaInfo.value().hasForceOverlayPlots() ? e !== t ? null : this._forceOverlayLabelPaneViews : null;
                    const s = [...this._labelPaneViews];
                    return e === t && s.push(...this._forceOverlayLabelPaneViews), s
                }
                timeAxisViews() {
                    const e = this._model.selection().isSelected(this);
                    return 0 === this._timeAxisViews.length ? e ? this._inputsTimeAxisPaneViews : null : e ? this._timeAxisViews.concat(this._inputsTimeAxisPaneViews) : this._timeAxisViews
                }
                priceAxisViews(e, t) {
                    if (t !== this.priceScale() && t === this._model.mainSeries().priceScale() && !e.hasDataSource(this)) return this._forceOverlayPriceAxisViews;
                    const s = this._properties.childs().oldShowLastValue;
                    if (s && !s.value()) return null;
                    let i = this._priceAxisViews.slice();
                    return this._model.selection().isSelected(this) && (i = i.concat(this._inputsPriceAxisPaneViews)), t === this._model.mainSeries().priceScale() && (i = i.concat(this._forceOverlayPriceAxisViews)), e.findTargetPriceAxisViews(this, t, i, this._priceLinesAxisViews)
                }
                movable() {
                    return null !== this._inputsAnchorsPaneView
                }
                startMoving(e, t, s, i) {
                    this._startMovingPoint = e
                }
                move(e, t, s, i) {
                    if (void 0 !== e.logical && null !== this._startMovingPoint) {
                        if (Array.isArray(t)) {
                            const s = t;
                            this._updateInputValue(e.logical, s[0]), this._updateInputValue(e.logical, s[1])
                        } else this._updateInputValue(e.logical, t);
                        this.updateAllViews((0, Fe.sourceChangeEvent)(this.id()))
                    }
                }
                endMoving(e, t) {
                    return this._startMovingPoint = null, {
                        indexesChanged: !1,
                        pricesChanged: !1
                    }
                }
                clearData() {
                    this._invalidateLastNonEmptyPlotRowCache(), this._ongoingDataUpdate = this._ongoingDataUpdate.then(() => {
                        this._clearData(), this._graphics instanceof De.LiveStudyGraphics && (this._graphics ? .clear(), this._postProcessGraphics()), this._tileGraphics ? .clear(), this._serverPlotOffsets.setValue({}), this._futureGraphicsBoundary.setValue(null)
                    }), this.hasBarColorer() && this._model.mainSeries().invalidateBarStylesCache(), this.updateAllViews((0, Fe.sourceChangeEvent)({
                        sourceId: this.id(),
                        clearData: !0
                    }))
                }
                convertYCoordinateToPriceForMoving(e, t) {
                    const s = this.priceScale();
                    if (!t || !s || s.isEmpty()) return null;
                    const i = t.firstValue();
                    return null === i ? null : s.coordinateToPrice(e, i)
                }
                processHibernate(e) {
                    const t = this.isVisible();
                    if (!this.isStarted() && t && (this._sources.value().forEach(e => {
                            e.processHibernate()
                        }), this.start(void 0, void 0, e), this._onHibernationStateChange.fire(!1)), this.isHibernationAllowed() && this.isStarted() && !t) {
                        for (const e of this._children) e.processHibernate();
                        this.stop(void 0, e), this._onHibernationStateChange.fire(!0)
                    }
                }
                isHibernationAllowed() {
                    return (!this.metaInfo().historyCalculationMayChange || !this.properties().childs().visible.value()) && (!this.hasChildren() || !!this._model.collapsed().value() && this._children.every(e => e.isHibernationAllowed()))
                }
                isPlotVisibleAt(e, t) {
                    let s;
                    const i = this.metaInfo().plots.find(t => t.id === e);
                    if (s = void 0 !== i ? (0, ke.isOhlcPlot)(i) ? this._properties.childs().ohlcPlots.childs()[i.target] : this._properties.childs().styles.childs()[e] : this._properties.childs().ohlcPlots.childs()[e], void 0 === s) throw new Error(`Study does not contain ${e} plot`);
                    const r = s.childs().display.value();
                    return null !== r && (0, Me.isPlotVisible)(r, t)
                }
                recalculate() {
                    const e = this._model.paneForSource(this);
                    this._model.recalculatePane(e, (0, Fe.sourceChangeEvent)(this.id())), this._model.updateSource(this)
                }
                maxOffset() {
                    return this._maxOffset
                }
                futureGraphicsBoundary() {
                    return this._futureGraphicsBoundary
                }
                onStart() {
                    return this._onStart
                }
                onParentSourcesChanges() {
                    return this._onParentSourcesChanges
                }
                isHibernated() {
                    return !this.isVisible() && !this.isStarted()
                }
                graphicsViewsReady() {
                    return this._graphicsViewsReady
                }
                setLoadingCompilationActive(e) {
                    this._compileActiveStatus.setValue(e ? {
                        type: Q.StudyStatusType.Loading,
                        startTime: Date.now()
                    } : null), this._statusView ? .update((0, Fe.sourceChangeEvent)(this.id())), this._model.updateSource(this), this._statusChanged.fire(this.status())
                }
                setErrorCompilation(e) {
                    {
                        const t = (0, Qt.extractPineId)(this._metaInfo.value().id);
                        if (null === e || 0 === e.length || null === t) return this._compileErrorStatus.setValue(null), void this._setStatus({
                            type: Q.StudyStatusType.Undefined
                        });
                        const s = e[0];
                        this._compileErrorStatus.setValue({
                            type: Q.StudyStatusType.Error,
                            errorDescription: {
                                error: s.message,
                                editorError: { ...s,
                                    id: t
                                },
                                title: "Compilation error"
                            }
                        }), this._statusView ? .update((0, Fe.sourceChangeEvent)(this.id())), this._model.updateSource(this), this._statusChanged.fire(this.status())
                    }
                }
                hasCompileError() {
                    return null !== this._compileErrorStatus.value()
                }
                turnaround(e) {
                    if (!e) return this._turnaround;
                    return function(e, t) {
                        let s = t.turnaround,
                            i = [t];
                        for (; i.length > 0;) {
                            let e = [];
                            const t = [];
                            i.forEach(s => {
                                const i = ls(s.sourceStudies).sort(os);
                                if (i.length > 0) {
                                    e = e.concat(i);
                                    const s = i.map(e => e.turnaround).join("_");
                                    t.push(s)
                                }
                            }), t.length && (s = t.join("_") + "_" + s), i = e
                        }
                        return e + "_" + s
                    }(this._series.seriesSource().turnaround(), hs(this))
                }
                canHaveChildren() {
                    return this._canHaveChildren = this._canHaveChildren ? ? P.StudyMetaInfo.canHaveChildren(this._metaInfo.value()), this._canHaveChildren
                }
                setChild(e) {
                    -1 === this._children.indexOf(e) && this._children.push(e)
                }
                unsetChild(e) {
                    const t = this._children.indexOf(e);
                    ~t && this._children.splice(t, 1)
                }
                children() {
                    return this._children
                }
                getAllChildren() {
                    const e = this._children.slice();
                    for (let t = 0; t < e.length; ++t) {
                        const s = e[t].getAllChildren();
                        for (let t = 0; t < s.length; ++t) ~e.indexOf(s[t]) || e.push(s[t])
                    }
                    return e
                }
                parentSourceForInput(e) {
                    if (e.includes("$")) {
                        const t = e.split("$")[0];
                        return this._sources.value().find(e => e.id() === t) ? ? null
                    }
                    return this._series
                }
                priceStep() {
                    return this._priceStep || this._firstSourceOrSeries().priceStep(!1)
                }
                recreatePriceFormatter() {
                    this._recreatePriceFormattingDependencies()
                }
                setOwnerSource(e) {
                    super.setOwnerSource(e), this._recreatePriceFormattingDependencies()
                }
                hasHighlightedPlots() {
                    return (0, Re.highlightContainsSource)(this._model.highlightedPlotInfo(), this.id())
                }
                getPropertyDefinitionsViewModel() {
                    return null === this._definitionsViewModel ? this._getPropertyDefinitionsViewModelClass().then(e => null === e || this._isDestroyed ? null : (null === this._definitionsViewModel && (this._definitionsViewModel = new e(this._model.undoModel(), this)), this._definitionsViewModel)) : Promise.resolve(this._definitionsViewModel)
                }
                calculationTime() {
                    return this._calculationTime.readonly()
                }
                contextMenuStatName() {
                    return "IndicatorContextMenu"
                }
                metaInfoWV() {
                    return this._metaInfo.readonly()
                }
                setPineVersionName(e) {
                    const t = this._metaInfo.value().state();
                    void 0 !== t.pine && t.pine.versionName !== e && (this._metaInfo.setValue(new P.StudyMetaInfo({ ...t,
                        pine: { ...t.pine,
                            versionName: e
                        }
                    })), this.invalidateTitleCache(), this._model.updateSource(this))
                }
                async patchPropertiesAfterResetDefaults() {
                    const e = this.inputs();
                    if (Object.keys(e).some(e => (0, us.isStudyInputDependsOnChart)({
                            id: e
                        }))) {
                        this._abortPatchPropsController.abort(), this._abortResetPatchPropsController.abort(), this._abortResetPatchPropsController = new AbortController;
                        const t = new P.StudyMetaInfo(this._metaInfo.value().state());
                        this._previousPatchMap = {}, this._resetPropertiesPatched = new Promise(async (s, i) => {
                            try {
                                await H(this._properties, t, e, this._abortResetPatchPropsController.signal, this._previousPatchMap, !0), this._metaInfo.setValue(t), s()
                            } catch (e) {
                                i(e)
                            }
                        })
                    }
                }
                tables() {
                    return this._isDestroyed ? null : (null === this._tables && (this._tables = new le(this)), this._tables)
                }
                tiles() {
                    return this._isDestroyed || !Ie(this.metaInfo()) ? null : (this._tiles ? ? = new be(this, this._ensureTileGraphics()), this._tiles.tiles())
                }
                hasExternalViews() {
                    return this._hasExternalViews.readonly()
                }
                setHasExternalViews(e) {
                    this._hasExternalViews.setValue(e)
                }
                _checkIntradayRestricted() {
                    return !1
                }
                _titleDependsOnSymbolTextSource() {
                    return hr
                }
                _getPropertyDefinitionsViewModelClass() {
                    return Promise.resolve(null)
                }
                _alertMetaInfo() {
                    return this.metaInfo()
                }
                _createStudyOnServer() {
                    if (this._isDestroyed) return !1;
                    this._isStarted = !0, this._startsCount++, this._incrementTurnaround();
                    const e = (0, u.ensureDefined)(this._inputs),
                        t = this._studySpec(),
                        s = this._chartApi.canCreateStudy(t);
                    let i;
                    if (s.success || "child" !== s.reason || (0, q.showTooManyStudiesNotice)(s.limitValue), i = this._chartApi.createStudy(this.sourceId(), this._turnaround, (0, u.ensureNotNull)(this._series.seriesSource().instanceId()), this._studyName.value(), e, this._handler, t), !i) return this._isStarted = !1, i;
                    if (performance.mark(`calculate_study_${this._id.value()}`), void 0 === this._oldStudyInputs) {
                        const e = this._prepareInputs(lr);
                        Object.keys(e).some(e => (0, us.isStudyInputDependsOnChart)({
                            id: e
                        })) || (this._oldStudyInputs = e)
                    }
                    return !0
                }
                _stopStudyOnServer() {
                    this._chartApi && this._chartApi.isConnected().value() && this.isStarted() && (this._chartApi.removeStudy(this.sourceId()), this._setStatus({
                        type: Q.StudyStatusType.Undefined
                    })), performance.clearMarks(`calculate_study_${this.sourceId()}`), this._isStarted = !1
                }
                _modifyStudyOnServer(e, t) {
                    this._chartApi.modifyStudy(this.sourceId(), this._turnaround, e, this._handler, t), performance.mark(`calculate_study_${this.sourceId()}`)
                }
                _sendNotifyCommand(e, t) {
                    this._chartApi.notifyStudy(this.sourceId(), e, t)
                }
                _transformData(e) {}
                _plotsDataRange() {
                    const e = this.plots().firstIndex(),
                        t = this.plots().lastIndex();
                    return null !== e && null !== t ? [e, t] : null
                }
                _invalidateLastNonEmptyPlotRowCache() {
                    this._lastNonEmptyPlotRowCache = {}
                }
                _collectDepsForAlert() {
                    const e = [this, ...this._allOwnerSources.value().filter(e => e instanceof Pr)];
                    return (0, F.collectDepsForAlert)(e)
                }
                _allInputsAreValid() {
                    if (null === this._visibleTimeRangeInputs ? .value()) return !1;
                    for (const e of this._metaInfo.value().inputs)
                        if ("bar_time" === e.type) {
                            const t = e.id;
                            if (null == this._properties.childs().inputs.childs()[t].value()) return !1
                        }
                    return !0
                }
                async _startAfterSymbolsResolved(e, t) {
                    if (await Promise.all(this._sources.value().map(e => !e.isStarted() || e.isRestarting() ? new Promise(t => {
                            e.onStart().subscribe(this, t, !0)
                        }) : Promise.resolve())), this.isStarted() && !this._restarting) return void(!0 === e && this._children.forEach(e => {
                        e.start(!0, t)
                    }));
                    if (this._restarting = !1, !this._allInputsAreValid() || this.metaInfo().isTVScriptStub) return;
                    if (this._inputs = this._apiInputs(), this._hasRestrictedBondSymbol()) return void this._showRestrictedBondComparison();
                    const s = this._intradayRestrictedSymbol();
                    null === s ? this._model.mainSeries().isBondDataRestricted() || this._createStudyOnServer() && (this._subscribeToSessionId(), this._onStart.fire(), !0 === e && this._children && await this._children.map(e => e.start(!0, t))) : this._showRestrictedIntradayComparison(s)
                }
                async _changeInputsImpl(e, t) {
                    const s = this._calcSources(),
                        i = this._metaInfo.value(),
                        r = gr(i, e, t),
                        n = () => {
                            for (const s of i.inputs) {
                                if (s.type !== us.StudyInputType.Source) continue;
                                const i = e[s.id].v,
                                    r = t[s.id].v;
                                if (i !== r) {
                                    (0, u.ensureDefined)(this._properties.childs().inputs.child(s.id)).setValue(r)
                                }
                            }
                        };
                    if (this.isStarted() && this._chartApi.isConnected().value() && r > 0 && !this._chartApi.canCreateStudy(this._studySpec(!0), !0).success) {
                        {
                            const e = window.user.pro_plan,
                                t = e === I.ExpertPlans.PremiumExpert || e === I.ExpertPlans.PremiumExpertTrial;
                            (0, W.openPaywall)(U.PAYWALL_STUDY_ON_STUDY, {
                                isMaxPlan: t
                            })
                        }
                        return void n()
                    }
                    this._inputs = e;
                    let a = !1;
                    const o = Object.values(us.RangeDependentStudyInputNames);
                    for (const s of Object.keys(e))
                        if (JSON.stringify(e[s]) !== JSON.stringify(t[s]) && !o.includes(s)) {
                            a = !0;
                            break
                        }
                    this._incrementTurnaround(), a && this.disablePriceRangeReady();
                    const l = this._startsCount;
                    try {
                        await this._updateParentSources(s, r, !0), this._isStarted && this._startsCount === l && (this._modifyStudyOnServer(e, r), this._studyModified = !0)
                    } catch (e) {
                        ir.logError(`Error applying parent sources: ${e}`), n()
                    }
                    this.invalidateTitleCache()
                }
                _getSymbolSource() {
                    return this._firstSourceOrSeries().symbolSource()
                }
                _getCurrencyInputProperty() {
                    return null
                }
                _getUnitInputProperty() {
                    return null
                }
                _createPriceAxisView(e) {
                    const t = this.metaInfo().plots.find(t => "target" in t && t.target === e);
                    return void 0 !== t && (0, ke.isOhlcPlot)(t) ? new ki(this, {
                        plotName: e
                    }) : new Ei.StudyPriceAxisView(this, {
                        plotName: e
                    })
                }
                _createPriceLineAxisView(e) {
                    return new Ni.StudyPriceLineAxisView(this, e)
                }
                _createStudyPlotPaneView(e) {
                    return new li.StudyPlotPaneView(this, this._series, this._model, e)
                }
                _createViews() {
                    this._priceAxisViewsBase = [], this._forceOverlayPriceAxisViews = [], this._priceLinesAxisViews = [], this._paneViews = [], this._forceOverlaysPaneViews = [], this._labelPaneViews = [], this._forceOverlayLabelPaneViews = [];
                    const e = new Set,
                        t = this.metaInfo(),
                        s = Boolean(t.usePlotsZOrder),
                        i = new Map,
                        r = this._properties.childs();
                    if (r.filledAreasStyle && t.filledAreas)
                        for (let e = 0; e < t.filledAreas.length; ++e) {
                            const n = t.filledAreas[e],
                                a = (0, u.ensureDefined)(r.filledAreasStyle.childs()[n.id]),
                                o = yr(t, n.id);
                            let l;
                            if (n.type === pi.TypePlots || o ? l = new yi(this, this.model(), n, a) : n.type === pi.TypeHlines ? l = new Ci(this, n, a) : ir.logWarn("Unsupported filledArea type: " + n.type), void 0 !== l) {
                                let e = !1;
                                if (n.type === pi.TypePlots && (e = t.isPlotForceOverlay(n.objAId)), e) this._forceOverlaysPaneViews.push(l);
                                else {
                                    const e = s ? (0, u.ensureDefined)(n.zorder) : i.size;
                                    fr(e, i), i.set(e, {
                                        paneViews: [l]
                                    })
                                }
                            }
                        } {
                            let r = -1e5;
                            for (let n = 0; n < t.plots.length; n++) {
                                const a = t.plots[n];
                                let o, l, h, c, d, p = t.isPlotForceOverlay(a.id);
                                if ((0, ke.isNonVisualPlot)(a)) continue;
                                let _ = a.id,
                                    f = t.styles;
                                const m = (0, ke.isBgColorerPlot)(a);
                                if (m) o = new bs(this, this._series, this._model, _);
                                else if ((0, ke.isShapesPlot)(a)) o = new Ns(this, this._series, this._model, _);
                                else if ((0, ke.isCharsPlot)(a)) o = new Ys(this, this._series, this._model, _);
                                else if ((0, ke.isArrowsPlot)(a)) o = new ti(this, this._series, this._model, _);
                                else if ((0, ke.isOhlcPlot)(a)) {
                                    const s = a.target;
                                    if (e.has(s)) continue;
                                    if (p = t.isPlotForceOverlay(s), e.add(s), pr(t, n)) o = new ri(this, this._series, this._model, s);
                                    else {
                                        if (!_r(t, n)) {
                                            ir.logError(`plot ${a.id} looks to be invalid`);
                                            continue
                                        }
                                        o = new ai(this, this._series, this._model, s)
                                    }
                                    c = this._createPriceAxisView(s), h = new oi.PanePriceAxisView(c, this, this._model), _ = s, f = t.ohlcPlots
                                } else(0, ke.isDataPlot)(a) || (c = this._createPriceAxisView(_), d = this._createPriceLineAxisView(_), o = this._createStudyPlotPaneView(_), this._properties.childs().styles.childs()[_] ? .child("trackPrice") ? .value() && (l = new ci(this, _)), h = new ji(c, this, this._model, _));
                                const y = s ? m ? r++ : (0, u.ensureDefined)(f ? .[_] ? .zorder) : i.size;
                                if (fr(y, i), p) c && this._forceOverlayPriceAxisViews.push(c), o && this._forceOverlaysPaneViews.push(o), h && this._forceOverlayLabelPaneViews.push(h);
                                else {
                                    const e = {
                                        paneViews: void 0 !== o ? [o] : [],
                                        labelView: h,
                                        priceAxisView: c,
                                        priceLineAxisView: d
                                    };
                                    void 0 !== l && e.paneViews.push(l), i.set(y, e)
                                }
                            }
                        }(this._metaInfo.value().bands ? ? []).forEach((e, t) => {
                            const n = r.bands.childs()[t];
                            if (n && n.childs().visible.value()) {
                                const t = new vi(n, this),
                                    r = s ? (0, u.ensureDefined)(e.zorder) : i.size;
                                fr(r, i), i.set(r, {
                                    paneViews: [t]
                                })
                            }
                        }), r.bandsBackground && ((0, u.assert)(!s, "'usePlotsZOrder' flag does not supported"), i.set(i.size, {
                            paneViews: [new wi(this)]
                        }));
                    const n = this._paneViews,
                        a = this._forceOverlaysPaneViews;
                    this._createGraphicsPaneViews().then(e => {
                            for (let t = 0; t < e.regularPaneViews.length; t++) n.push(e.regularPaneViews[t]);
                            for (let t = 0; t < e.forceOverlayPaneViews.length; t++) a.push(e.forceOverlayPaneViews[t]);
                            this._model.lightUpdate(), this._graphicsViewsReady = !0
                        }),
                        r.areaBackground && ((0, u.assert)(!s, "'usePlotsZOrder' flag does not supported"), i.set(i.size, {
                            paneViews: [new di.AreaBackgroundPaneView(this, this.model())]
                        }));
                    const o = Array.from(i.keys()).sort((e, t) => e - t);
                    for (let e = 0; e < o.length; e++) {
                        const t = (0, u.ensureDefined)(i.get(o[e]));
                        this._paneViews.push(...t.paneViews), t.labelView && this._labelPaneViews.push(t.labelView), t.priceAxisView && this._priceAxisViewsBase.push(t.priceAxisView), t.priceLineAxisView && this._priceLinesAxisViews.push(t.priceLineAxisView)
                    }
                    this._dataWindowView || (this._dataWindowView = new gi.StudyDataWindowView(this, this._model)), this._legendView || (this._legendView = new lt(this, this._model)), this._statusView || (this._statusView = new ht.StudyStatusView(this)), this._floatingTooltipView || (this._floatingTooltipView = this._createdChartFloatingTooltipView()), this._concatPriceAxisViews()
                }
                _createdChartFloatingTooltipView() {
                    return new bi.StudyChartFloatingTooltipView(this, this._model)
                }
                _onData(e) {
                    switch (e.method) {
                        case "study_loading":
                            this._onStudyLoading(e.time);
                            break;
                        case "study_error":
                            this._onStudyError(e.params[2]);
                            break;
                        case "study_completed":
                            if (!this._checkTurnaround(e.params[1])) return;
                            this._onStudyCompleted(e.time);
                            break;
                        case "data_update":
                            if (e.params.customId !== this.sourceId() || !this._checkTurnaround(e.params.turnaround)) return;
                            (0, u.assert)(!!e.params.nonseries, "data.params.nonseries is missing"), this._onDataUpdate(e.params.plots, (0, u.ensureDefined)(e.params.nonseries), e.params.lastBar);
                            break;
                        case "clear_data":
                            this._checkTurnaround(e.params.turnaround) && this.clearData()
                    }
                }
                _getTelemetryObjectName() {
                    return "study"
                }
                _onDataUpdated(e, t, s, i) {
                    if (this.hasBarColorer() && e.length > 0) {
                        const t = (0, u.ensureNotNull)(this.barColorer()).firstColoredBar(e[0].index);
                        null !== t && this._model.mainSeries().invalidateBarStylesCache(t)
                    }
                    null !== t && this._postProcessGraphics();
                    const r = this._model.paneForSource(this);
                    if (this._model.recalculatePane(r, (0, Fe.sourceChangeEvent)({
                            sourceId: this.id(),
                            firstUpdatedTimePointIndex: i ? ? void 0,
                            nonSeriesOnly: 0 === e.length
                        })), this._updateSources(), e.length) {
                        const t = e[e.length - 1].index,
                            s = e[0].index;
                        this._dataRangeUpdated.fire({
                            type: "partial",
                            startIndex: s,
                            endIndex: t
                        })
                    } else this.data().isEmpty() && this._dataRangeUpdated.fire({
                        type: "full"
                    })
                }
                _titleInputs(e, t, s) {
                    return this.inputs(this._titleInputsOptions(e, t, s))
                }
                _titleInputsOptions(e, t, s) {
                    return {
                        symbolsForDisplay: !0,
                        skipHiddenInputs: !0,
                        skipFakeInputs: !1,
                        fakeInputsForDisplay: !0,
                        asObject: !0,
                        skippedGroups: [],
                        skippedInputs: this._skippedTitleInputs(),
                        noExchanges: t,
                        noResolution: s,
                        priceInputsForDisplay: !0,
                        skipOptionalEmptySymbolInputs: ur,
                        displayMask: e
                    }
                }
                _postProcessGraphics() {
                    this._graphicsPriceAxisViews = this._createGraphicsPriceAxisViews(), this._graphicsTimeAxisViews = this._createGraphicsTimeAxisViews(), this._concatPriceAxisViews(), this._concatTimeAxisViews(), this._tables ? .syncGraphics(this.graphics()), this._futureGraphicsBoundary.setValue(this._computeFutureGraphicsBoundary())
                }
                _computeFutureGraphicsBoundary() {
                    return null
                }
                async _createGraphicsPaneViews() {
                    return (0, De.createGraphicsPaneViews)(this, this.model())
                }
                _createGraphicsPriceAxisViews() {
                    return (0, De.createGraphicsPriceAxisViews)(this)
                }
                _createGraphicsTimeAxisViews() {
                    return []
                }
                _subscribeToSessionId() {
                    !this._isSubscribedToSessionId && this.hasSymbolInputs() && (this.sessionIdChanged().subscribe(this, this._onSessionIdChanged), this._isSubscribedToSessionId = !0)
                }
                _recreateFormatter(e) {
                    let t = e;
                    if (t) {
                        const e = this._model.symbolAliasService() ? .getAliasByProName(t.pro_name);
                        e && (t = (0, n.default)(t), (0, a.default)(t, e.formattingOptions ? ? {}))
                    }
                    this._recreatePlotsFormatters(t), this._formatter = this._tryCreateFormatter(t), this._defaultFormatter = this._tryCreateDefaultFormatter(t), this._formatterChanged.fire();
                    const s = this.priceScale();
                    null !== s && s.updateFormatter(), this.getAllChildren().forEach(e => {
                        e.recreatePriceFormatter()
                    }), this._model.fullUpdate()
                }
                _recreatePriceFormattingDependencies(e) {
                    this._recreateFormatter(e), this._recreatePriceStep()
                }
                _title(e, t, s, i, r, n) {
                    const a = this._titleInParts(e, t, s, i, r, n);
                    return this._joinTitlesParts(a)
                }
                _postProcessPriceRange(e, t) {
                    if (e && e.minValue() === e.maxValue() && !this.metaInfo().is_price_study) {
                        const t = .005 * e.minValue();
                        e = new Ae.PriceRange(e.minValue() - t, e.maxValue() + t)
                    }
                    const s = t.targetPriceScale;
                    return s && s.isLog() && e ? new Ae.PriceRange(s.priceToLogical(e.minValue()), s.priceToLogical(e.maxValue())) : e
                }
                _titleInParts(e, t = !0, i, r, n, a) {
                    const o = [T.t(this.name(t), {
                        context: "study"
                    }, s(884693))];
                    let l = [];
                    if (!r || (0, C.isFeaturesetEnabled)("always_show_study_symbol_input_values_in_legend")) {
                        const s = this._getMTFResolutionInputTitle();
                        null !== s && s.length > 0 && o.push(s);
                        l = (this.inputsInParts(e, t, i, n, a) ? ? []).map(e => e.value)
                    }
                    if (e === Ve.TitleDisplayTarget.StatusLine && this._showPineVersionInStatusLine.value()) {
                        const e = (0, u.ensureDefined)(this._metaInfo.value().pine);
                        o.push(e.versionName || e.version)
                    }
                    return [o.join(" · "), l]
                }
                _seriesDataRangeToSave(e) {
                    return this._model.timeScale().visibleExtendedDataRange(e, Ui.ExtendDirection.LeftEdge)
                }
                _getSymbolForResolve(e) {
                    return this.getSymbolString(this._getSymbolForApi(e))
                }
                _getSymbolForApi(e) {
                    return e
                }
                _getSymbolObject(e, t) {
                    const s = {
                            symbol: e
                        },
                        i = this.currency();
                    return null !== this._currencySourceSymbolInputProperty && null !== this._currencyUnitSourceSymbolInfo.value() && this._getSymbolForApi(this._currencySourceSymbolInputProperty.value()) === e && (s["currency-id"] = i), s.session = this.sessionId(), s
                }
                _onSymbolResolved(e, t, s) {
                    {
                        const e = this._model.alertsWatcher();
                        if (null !== e) {
                            e.syncSourceAlertLabels(this);
                            const t = this.getAllChildren();
                            for (const s of t) e.syncSourceAlertLabels(s)
                        }
                    }
                    this._onCurrencyMayChange()
                }
                _onSymbolResolvingStart(e, t) {}
                _onSymbolError() {}
                _setStatus(e, t) {
                    const s = this.isFailed();
                    this._status.setValue(e), e.type === Q.StudyStatusType.Completed ? this._wasCompletedBefore = !0 : e.type !== Q.StudyStatusType.Error && e.type !== Q.StudyStatusType.Undefined || (this._wasCompletedBefore = !1), t || (this._statusView ? .update((0, Fe.sourceChangeEvent)(this.id())), this._model.updateSource(this), this._statusChanged.fire(this.status())), s !== this.isFailed() && this._updateAlertCreationAvailable()
                }
                async _onPropertiesChanged() {
                    try {
                        const e = this._metaInfo.value();
                        e.isTVScript && e.TVScriptMetaInfoExprs && !this._model.isSnapshot() && (this._restarting ? this._deferredPinePatchProps = !0 : await this._pinePatchProps()), this._restarting || (this._inputs ? await this._tryChangeInputs() : this._chartApi && this._chartApi.isConnected().value() && this.restart())
                    } catch (e) {} finally {
                        this._recreatePaneViews(), (0, Wi.emit)("study_properties_changed", this._id.value())
                    }
                }
                _lastNonEmptyPlotRow(e) {
                    if (!(0, c.isInteger)(e)) return ir.logDebug("_lastNonEmptyPlotRow: incorrect plotIndex"), null;
                    let t = this._lastNonEmptyPlotRowCache[e] ? ? null;
                    if (null !== t) return t;
                    return t = this.data().findLast((t, s) => void 0 !== s[e], 1e3), null === t ? null : (this._lastNonEmptyPlotRowCache[e] = t, t)
                }
                _onCurrencyChanged() {
                    (0, Fi.currencyUnitVisibilityProperty)().value() !== Bi.VisibilityType.AlwaysOff && this._model.fullUpdate(), this.isStarted() && this._tryChangeInputs(), this._currencyChanged.fire()
                }
                _apiInputs() {
                    return this.inputs({
                        keepOptionalSymbolsEmpty: !0
                    })
                }
                async _tryChangeInputs() {
                    const e = this.isStarted() && this._chartApi.isConnected().value(),
                        t = this._allInputsAreValid(),
                        s = (0, u.ensureDefined)((0, c.clone)(this._inputs)),
                        i = this._apiInputs(),
                        r = JSON.stringify(i),
                        n = r !== JSON.stringify(this._inputs);
                    if (e && t) try {
                        if (await this._allSymbolsAreResolved(), r !== JSON.stringify(this._apiInputs())) return this._tryChangeInputs();
                        if (this._isStopped()) return void(n && this.disablePriceRangeReady());
                        if (this._hasRestrictedBondSymbol()) return this.stop(!0), this._inputs = i, void this._showRestrictedBondComparison();
                        const e = this._intradayRestrictedSymbol();
                        if (null !== e) return this.stop(!0), this._inputs = i, void this._showRestrictedIntradayComparison(e);
                        n && (await this._changeInputsImpl(i, (0, u.ensureDefined)((0, c.clone)(this._inputs))), this.model().alertsWatcher() ? .syncSourceAlertLabels(this))
                    } catch (e) {
                        ir.logError(`ERROR: ${this._debugId()} _tryChangeInputs: cannot modify study, ${e}`)
                    } else if (e && !t && this.stop(!0), !e && t && this.start(!0), n) {
                        const e = this._calcSources(),
                            t = gr(this._metaInfo.value(), i, s);
                        this._updateParentSources(e, t, !0), this._inputs = i
                    }
                }
                _onCurrencyMayChange() {
                    if (null !== this._currencySourceSymbolInputProperty) {
                        const e = this.currency();
                        this._updateCurrencySourceSymbolInfo(), e !== this.currency() && this._onCurrencyChanged()
                    }
                }
                _fillPrecalculatedAutoscaleInfo(e) {
                    const t = this._metaInfo.value(),
                        s = this.properties().childs(),
                        i = new Set,
                        r = t.filledAreas || [];
                    for (let e = 0; e < r.length; e++) {
                        const t = r[e];
                        s.filledAreasStyle.childs()[t.id].childs().visible.value() && (i.add(t.objAId), i.add(t.objBId))
                    }
                    return t.plots.filter(e => !(0, ke.isPlotWithTechnicalValues)(e)).filter(t => this._plotMatchesTargetPriceScale(t, e)).reduce((t, s) => {
                        const r = this._getPlotDisplay(s);
                        return i.has(s.id) || null !== r && ((0, Me.isPlotVisible)(r, ke.StudyPlotDisplayTarget.Pane) || this._hasPriceScaleLabel(s, r)) ? this._applyPlotToPrecalculatedAutoscaleInfo(e, t, s) : t
                    }, {
                        fields: [],
                        useMainSeriesRange: !1,
                        baseValueMinMax: null
                    })
                }
                _firstSourceOrSeries() {
                    return this._sources.value()[0] ? ? this._series
                }
                _skipHistogramBaseOnAutoScale() {
                    return !1
                }
                _tryCreateFormatter(e) {
                    const t = void 0 === e ? this.symbolSource().symbolInfo() : e;
                    return qi(this._metaInfo.value().format, this._priceScaleByProperties(), t, this.properties().childs().precision.value(), !1)
                }
                _tryCreateDefaultFormatter(e) {
                    return this._tryCreateFormatter(e)
                }
                _mergeData(e) {
                    return this._invalidateLastNonEmptyPlotRowCache(), this.data().merge(e)
                }
                _skippedTitleInputs() {
                    return this._hideMatches.filter(e => e.plotIds.every(e => this._getPlotDisplayValue(e) === ke.StudyPlotDisplayTarget.None)).map(e => e.id)
                }
                _getPlotDisplayValue(e) {
                    return this.properties() ? .childs() ? .styles ? .childs() ? .[e] ? .childs() ? .display ? .value()
                }
                _onStudyError(e) {
                    performance.clearMarks(`calculate_study_${this.sourceId()}`), this._handleStudyError(this._createStudyError(e))
                }
                _onStudyCompleted(e) {
                    if (performance.getEntriesByName(`calculate_study_${this.sourceId()}`).length) {
                        try {
                            const e = performance.measure(`measure_study_${this.sourceId()}`, `calculate_study_${this.sourceId()}`);
                            this._calculationTime.setValue(e.duration)
                        } catch (e) {
                            ir.logError("Error during measuring study calculation time")
                        }
                        performance.clearMarks(`calculate_study_${this.sourceId()}`), performance.clearMeasures(`measure_study_${this.sourceId()}`)
                    }
                    this._studyModified && (this.clearData(), this._studyModified = !1), this._sendTelemetryCounter(this._getTelemetryObjectName() + "_loaded"), this._setStatus({
                        type: Q.StudyStatusType.Completed
                    }), this._statusView ? .update((0, Fe.sourceChangeEvent)(this.id()));
                    const t = this._model.paneForSource(this);
                    this._model.recalculatePane(t, (0, Fe.sourceChangeEvent)(this.id())), this._updateSources();
                    const s = Di.InvalidationMask.full();
                    null !== this._model.appliedTimeFrame().value() && s.lockVisibleTimeRangeOnResize(), this._model.invalidate(s)
                }
                _clearData() {
                    this._data.clear(), this._dataRangeUpdated.fire({
                        type: "full"
                    })
                }
                _moveData(e) {
                    this.data().move(e)
                }
                _defaultErrorTitle() {
                    return "Runtime error"
                }
                _handleRestoringFactoryDefaults() {
                    const e = this._properties.state();
                    (0, Yi.applyDefaultColorsToPropsState)(e, this._metaInfo.value()), this._properties.merge(e)
                }
                _initCurrencyMetaData() {
                    (0, f.combine)((e, t, s) => {
                        const i = this.currency();
                        if (null === i || t.type === Q.StudyStatusType.Error) return void this._currencyMetaData.setValue(null);
                        if (!e || null === s) return void this._currencyMetaData.setValue(s);
                        const r = s.originalCurrency;
                        this._currencyMetaData.setValue({
                            isConvertedToOtherCurrency: i !== r,
                            originalCurrency: r,
                            currentCurrency: i,
                            isCurrencyConvertible: !0,
                            baseCurrency: null,
                            currencyOriginName: this.title(Ve.TitleDisplayTarget.StatusLine, !0)
                        })
                    }, this._isCurrencyOrigin.weakReference(), this._compoundStatus.weakReference(), (0, f.accumulate)(e => e[0], (0, f.combine)(() => [this._firstSourceOrSeries().currencyMetadata().weakReference()], this._allOwnerSources.weakReference()).ownership()).ownership(), (0, rs.createWVFromProperty)(this._currencyInputProperty ? ? new Ai.Property(null)).ownership())
                }
                _initUnitMetaData() {
                    (0, f.combine)((e, t, s) => {
                        const i = this.unit();
                        if (null === i || t.type === Q.StudyStatusType.Error) return void this._unitMetaData.setValue(null);
                        if (!e || null === s) return void this._unitMetaData.setValue(s);
                        const r = s.originalUnit;
                        this._unitMetaData.setValue({
                            isConvertedToOtherUnit: i !== r,
                            currentUnit: i,
                            originalUnit: r,
                            convertibleGroups: s.convertibleGroups,
                            unitOriginName: this.title(Ve.TitleDisplayTarget.StatusLine, !0)
                        })
                    }, this._isUnitOrigin.weakReference(), this._compoundStatus.weakReference(), (0, f.accumulate)(e => e[0], (0, f.combine)(() => [this._firstSourceOrSeries().unitMetadata().weakReference()], this._allOwnerSources.weakReference()).ownership()).ownership(), (0, rs.createWVFromProperty)(this._unitInputProperty ? ? new Ai.Property(null)).ownership())
                }
                _createStudyError(e) {
                    const {
                        errorDescription: t,
                        studyFeature: s,
                        studyAccessBlocked: i
                    } = (0, xi.resolveStudyErrorDescription)(e, this.metaInfo(), this._defaultErrorTitle());
                    return (0, Q.createStudyError)(t, this.symbolSource().symbolInfo() ? .exchange, s, i)
                }
                _incrementTurnaround() {
                    this._turnaround = "st" + ++this._turnaroundCounter
                }
                _checkTurnaround(e) {
                    return e === this._turnaround || e === this._model.mainSeries().seriesSource().turnaround() || e === this.turnaround(!0)
                }
                _updateMaxOffsetValue() {
                    let e = -1 / 0;
                    for (const t of this._metaInfo.value().plots) e = Math.max(this.offset(t.id), e);
                    this._maxOffset.setValue(e)
                }
                _rightOffsetToUnixTime(e) {
                    if (this._series.bars().size() >= e) {
                        const t = (0, u.ensureNotNull)(this._series.bars().lastIndex()) - e;
                        return (0, u.ensureNotNull)(this._series.bars().valueAt(t))[Dt.SeriesPlotIndex.Time]
                    }
                    return null
                }
                _concatPriceAxisViews() {
                    this._priceAxisViews = [...this._priceAxisViewsBase, ...this._graphicsPriceAxisViews]
                }
                _concatTimeAxisViews() {
                    this._timeAxisViews = [...this._graphicsTimeAxisViews]
                }
                _onStudyLoading(e) {
                    this._setStatus({
                        type: Q.StudyStatusType.Loading,
                        startTime: Date.now()
                    }), this._statusView ? .update((0, Fe.sourceChangeEvent)(this.id())), this._model.updateSource(this)
                }
                _handleStudyError(e) {
                    this.clearData(), this._setStatus(e); {
                        const t = (0, Vi.convertStudyStatusToString)(e),
                            s = this._getTelemetryAdditionalData(),
                            i = t.indexOf("Command info");
                        s.reason = i >= 0 ? t.slice(0, i).trim() : t;
                        if (!/study in error state|the data vendor doesn\'t provide volume data for this symbol.|error in series|unsupported resolution/gi.test(s.reason ? .toLowerCase() ? ? "")) {
                            const e = this._getTelemetryObjectName();
                            this._sendTelemetryCounter(e + "_error", s)
                        }
                    }
                    this._statusView ? .update((0, Fe.sourceChangeEvent)(this.id())), this._model.updateSource(this), this._enablePriceRangeReady()
                }
                _updateSources() {
                    this._model.updateSource(this), this.hasBarColorer() && this._model.updateSource(this._model.mainSeries())
                }
                _unsubscribeToSessionId() {
                    this._isSubscribedToSessionId && (this.sessionIdChanged().unsubscribe(this, this._onSessionIdChanged), this._isSubscribedToSessionId = !1)
                }
                _onSessionIdChanged() {
                    this.restart(!0)
                }
                _recreatePriceStep() {
                    let e = null;
                    const t = this._priceScaleByProperties() ? ? this._priceScaleByMetaInfo();
                    null !== t && (e = 1 / t), this._priceStep !== e && (this._priceStep = e, this._priceStepChanged.fire())
                }
                _recreatePlotsFormatters(e) {
                    this._plotFormatters.clear();
                    const t = this._metaInfo.value(),
                        s = t.format,
                        i = this._priceScaleByProperties(),
                        r = void 0 === e ? this.symbolSource().symbolInfo() : e;
                    for (const [e, n] of Object.entries(t.ohlcPlots ? ? {}))
                        if (n ? .format) {
                            const t = qi(Sr({ ...s,
                                ...n ? .format
                            }), i, r, this.properties().childs().precision.value(), !1);
                            t && this._plotFormatters.set(e, t)
                        }
                    for (const [e, n] of Object.entries(t.styles ? ? {}))
                        if (n ? .format) {
                            const t = qi(Sr({ ...s,
                                ...n ? .format
                            }), i, r, this.properties().childs().precision.value(), !1);
                            t && this._plotFormatters.set(e, t)
                        }
                    for (const e of t.plots)
                        if ((0, ke.isOhlcPlot)(e)) {
                            const t = this._plotFormatters.get(e.target);
                            t && this._plotFormatters.set(e.id, t)
                        }
                }
                _joinTitlesParts(e) {
                    const t = e[1] ? e[1].join(", ") : "";
                    return e[0] + (t.length > 0 ? " (" + t + ")" : "")
                }
                _getMTFResolutionInputTitle() {
                    const e = this.metaInfo();
                    for (let t = 0; t < e.inputs.length; t++) {
                        const s = e.inputs[t];
                        if (s.type === us.StudyInputType.Resolution && s.isMTFResolution) return (0, u.ensureDefined)(this._properties.childs().inputs.child(s.id)).value()
                    }
                    return null
                }
                _onDataUpdate(e, t, s) {
                    this._studyModified && (this.clearData(), this._studyModified = !1);
                    const i = (r = t.d, (0, M.unpackNonSeriesDataCompressed)(r));
                    var r;
                    return this._ongoingDataUpdate = this._ongoingDataUpdate.then(() => i, () => i).then(this._onDataUnpacked.bind(this, e, t.indexes, s)), this._ongoingDataUpdate
                }
                _allSymbolsAreResolved() {
                    const e = this._inputSymbols(),
                        t = [];
                    let s = !1;
                    for (const i of e) {
                        const e = this._getSymbolForResolve(i);
                        if ("" !== e)
                            if (this._resolvedSymbols[e]) s = !0;
                            else {
                                const s = this._resolveSymbol(e, i);
                                t.push(s)
                            }
                    }
                    if (0 === t.length) {
                        const e = Promise.resolve();
                        return s ? e.then(() => this._symbolsResolved.fire()) : e
                    }
                    return Promise.all(t).catch(e => (this._inputSymbols().includes(e) && this.stop(!0), this._setStatus({
                        type: Q.StudyStatusType.Error,
                        errorDescription: {
                            error: rr
                        }
                    }), this._model.updateSource(this), Promise.reject("Invalid symbol, " + e))).then(() => {
                        this._symbolsResolved.fire(), this._recheckLineToolsActuality()
                    })
                }
                _resolveSymbol(e, t) {
                    if ("" === e) return Promise.resolve();
                    let s = this._pendingResolveSymbols.get(e);
                    return void 0 !== s || (s = new Promise((s, i) => {
                        this._onSymbolResolvingStart(e, t), this._chartApi.resolveSymbol((0, dt.makeNextSymbolId)(), e, r => {
                            if (this._isDestroyed) i("Study is destroyed");
                            else switch (this._pendingResolveSymbols.delete(e), r.method) {
                                case "symbol_resolved":
                                    {
                                        this._setStatus({
                                            type: Q.StudyStatusType.Undefined
                                        });
                                        const i = r.params[1];this._resolvedSymbols[e] = i,
                                        this._resolvedSymbolsByInput[t] = i,
                                        this.invalidateTitleCache(!0),
                                        this._onSymbolResolved(e, t, i),
                                        s();
                                        break
                                    }
                                case "symbol_error":
                                    if (this._setStatus({
                                            type: Q.StudyStatusType.Error,
                                            errorDescription: {
                                                error: r.params[1]
                                            }
                                        }), this._onSymbolError(), r.params[1] === ct.permissionDenied && r.params[2]) switch (r.params[2]) {
                                        case ct.SymbolErrorPermissionDeniedReason.Symbol:
                                            if (r.params[3]) return void this._resolveSymbol(r.params[3], t).then(s);
                                            break;
                                        case ct.SymbolErrorPermissionDeniedReason.GroupPermission:
                                        case ct.SymbolErrorPermissionDeniedReason.BondMetrics:
                                            break;
                                        default:
                                            return void this._resolveSymbol(r.params[2], t).then(s)
                                    }
                                    this._sendTelemetryCounter("symbol_error", Object.assign(this._getTelemetryAdditionalData(), {
                                        symbol: e,
                                        reason: r.params[1]
                                    })), i(t)
                            }
                        })
                    }), this._pendingResolveSymbols.set(e, s)), s
                }
                _recheckLineToolsActuality() {
                    const e = this._model.paneForSource(this);
                    null !== e && e.sourcesByGroup().lineSourcesForAllSymbols().forEach(e => {
                        e.ownerSource() === this && e.calcIsActualSymbol()
                    })
                }
                _sendTelemetryCounter(e, t) {
                    void 0 === t && (t = this._getTelemetryAdditionalData());
                    const s = {
                        count: 1,
                        additional: t
                    };
                    Zt.telemetry.sendChartReport(e, s)
                }
                _getTelemetryAdditionalData() {
                    let e = "";
                    const t = this._metaInfo.value();
                    return t.pine && t.pine.version && t.shortId.indexOf("USER") >= 0 && (e = "_v" + t.pine.version), {
                        symbol: this.series().actualSymbol(),
                        resolution: this.series().interval(),
                        study: t.shortId + e
                    }
                }
                _onSourceFormatterChanged() {
                    null === this._formatter && (null !== this._priceScale && this._priceScale.updateFormatter(), this._formatterChanged.fire())
                }
                _onSourcePriceStepChanged() {
                    null === this._priceStep && this._priceStepChanged.fire()
                }
                _bandsFirstValue(e) {
                    const t = this._metaInfo.value();
                    if (!t.bands) return null;
                    for (let s = 0; s < t.bands.length; s++) {
                        const t = (0, u.ensureDefined)(this._properties.childs().bands).childs()[s];
                        if (t.childs().visible.value()) {
                            const s = t.childs().value.value();
                            if (e && 0 === s) continue;
                            if (null !== s) return s
                        }
                    }
                    return null
                }
                _prepareInputs(e) {
                    (0, u.assert)(!!e, "options not set");
                    const t = this.metaInfo(),
                        s = {},
                        i = e.allowedInputTypes ? new Set(e.allowedInputTypes) : null,
                        r = !(!e.asObject || !e.useNameAndGroupAsKey);
                    for (let n = 0; n < t.inputs.length; n++) {
                        const a = t.inputs[n];
                        if (null !== i && !i.has(a.type)) continue;
                        if (a.isFake && e.skipFakeInputs) continue;
                        if (a.isMTFResolution && e.noResolution) continue;
                        if (void 0 !== e.displayMask && !((0, u.ensureDefined)(a.display) & e.displayMask)) continue;
                        if (e.skipHiddenInputs && (!e.doNotSkipHiddenWithMigrate || !a.migrate)) {
                            let t = !1;
                            switch (a.type) {
                                case us.StudyInputType.Bool:
                                    t = e.skipBooleanInputs;
                                    break;
                                case us.StudyInputType.Color:
                                    t = e.skipColorInputs;
                                    break;
                                case us.StudyInputType.Time:
                                    t = e.skipTimeInputs;
                                    break;
                                case us.StudyInputType.Textarea:
                                    t = e.skipTextareaInputs;
                                    break;
                                default:
                                    t = Boolean(a.isHidden)
                            }
                            if (t) continue
                        }
                        if (void 0 !== a.groupId && -1 !== e.skippedGroups.indexOf(a.groupId)) continue;
                        if (-1 !== e.skippedInputs.indexOf(a.id)) continue;
                        const o = this._prepareInput(a, e);
                        if (a.type === us.StudyInputType.Symbol && e.skipOptionalEmptySymbolInputs && "" === o) continue;
                        let l;
                        r && (l = (0, D.getStudyInputName)(a), void 0 !== l && l in s && (l = void 0)), s[l || a.id] = (0, c.clone)(o)
                    }
                    return s
                }
                _prepareInputValue(e, t) {
                    const s = e.id,
                        i = this._properties.childs();
                    if (t.valuesAsIsFromProperties) return i.inputs.childs()[s].value();
                    const r = this._metaInfo.value();
                    if ("symbol" === e.type) {
                        const r = t && t.symbolsForDisplay,
                            n = i.inputs.childs()[s].value();
                        let a = r ? n : this._getSymbolForApi(n),
                            o = this._resolvedSymbols ? .[this._getSymbolForResolve(a)] ? ? null;
                        if ("" === a && e.optional) {
                            if (t && t.keepOptionalSymbolsEmpty) return a;
                            a = this._model.mainSeries().symbol(), o = this._model.mainSeries().symbolInfo()
                        }
                        if (r)
                            if (o)
                                if (hr) {
                                    switch (this._model.mainSeries().symbolTextSourceProxyProperty().value()) {
                                        case "description":
                                            a = o.description;
                                            break;
                                        case "ticker-and-description":
                                            a = `${o.name}, ${o.description}`;
                                            break;
                                        case "ticker":
                                            a = o.name
                                    }
                                } else a = (0, Oi.symbolTitle)(o, t.noExchanges);
                        else dr && (a = "");
                        else o && (a = o.ticker || o.full_name), !this.isPine() && t && t.symbolsForChartApi && (a = this.getSymbolString(a));
                        return a
                    }
                    if ("bar_time" === e.type) {
                        let e = i.inputs.childs()[s].value();
                        if (e < 0) {
                            const t = this._rightOffsetToUnixTime(-e);
                            e = t && t >= 0 ? t : e
                        }
                        return e
                    }
                    if (r.isTVScript || r.pine) {
                        if ("text" === s) return r.defaults.inputs ? .text ? ? "";
                        if ("pineId" === s) return r.scriptIdPart;
                        if ("pineVersion" === s) return r.pine ? r.pine.version : "-1";
                        if ("color" === e.type && r.isRGB) {
                            const e = i.inputs.childs()[s].value();
                            return (0, J.colorToInteger)(e)
                        }
                        if ("price" === e.type) {
                            const e = i.inputs.childs()[s].value();
                            return t.priceInputsForDisplay ? this.formatter().format(e) : e
                        }
                    }
                    return i.inputs.childs()[s].value()
                }
                _getStudyIdWithLatestVersion() {
                    return P.StudyMetaInfo.getStudyIdWithLatestVersion(this.metaInfo())
                }
                _debugId() {
                    const e = [];
                    e.push(this._id.value());
                    const t = this._metaInfo.value();
                    return e.push(t.fullId), e.push(t.description), JSON.stringify({
                        study: e
                    })
                }
                _hasAvailableAlertPlots() {
                    if (null === this._alertMetaInfo()) return !1;
                    return this.stateForAlert().plots.length > 0
                }
                _hasAlertConditions() {
                    const e = this._alertMetaInfo();
                    if (null === e) return !1;
                    if (e.plots.some(ke.isAlertConditionPlot)) return !0;
                    const t = this.stateForAlert();
                    return Boolean(t.alerts && t.alerts.conditions)
                }
                _hasAlertFunction() {
                    const e = this._alertMetaInfo();
                    return Boolean(null !== e && e.hasAlertFunction)
                }
                async _updateParentSources(e, t, s) {
                    if (this._sources.value().forEach(e => e.unsetChild(this)), s && await Promise.all(e.map(e => e.isStarted() ? Promise.resolve() : e.start(!1, !0))), e.forEach(e => e.setChild(this)), this._setSources(e), this._recreatePriceFormattingDependencies(), 0 !== t && this._sources.value().length <= 1) {
                        const e = this._firstSourceOrSeries(),
                            t = this._priceScale,
                            s = (0, u.ensureNotNull)(e.priceScale());
                        if (t !== s) {
                            const t = this._model.paneForSource(this),
                                i = (0, u.ensureNotNull)(this._model.paneForSource(e));
                            t === i && i.move(this, s, !0)
                        }
                    }
                }
                _calcSources() {
                    const e = this._properties.childs().inputs.state();
                    return P.StudyMetaInfo.getSourceIdsByInputs(this._metaInfo.value().inputs, e).map(e => {
                        if ("high" === e || "open" === e || "low" === e || "close" === e || "hl2" === e || "ohl3" === e || "ohlc4" === e) return null;
                        return this._model.allStudies().find(t => t.canHaveChildren() && t.id() === e) ? ? null
                    }).filter(c.notNull)
                }
                _isStopped() {
                    return !this.isStarted()
                }
                _onDataUnpacked(e, t, s, i) {
                    if (this._isDestroyed) return;
                    "nochange" !== t && this._processPlotOffsets(i), this._transformData(e);
                    const r = this._mergeData(e);
                    null !== i && this._graphics instanceof De.LiveStudyGraphics && this._graphics.applyUpdate(i, t), null === i || i.indexes_replace || void 0 === i.tilesCmds || this._ensureTileGraphics().applyUpdate(i.tilesCmds), this._onDataUpdated(e, i, t, r && r.index), this.priceRangeReady() || this._enablePriceRangeReady(), this._dataUpdated.fire()
                }
                _ensureTileGraphics() {
                    return this._tileGraphics ? ? = new ve, this._tileGraphics
                }
                _processPlotOffsets(e) {
                    if (e && e.indexes_replace) return;
                    const t = this._serverPlotOffsets.value();
                    this._serverPlotOffsets.setValue(e && e.offsets || {}), (0, r.default)(t, this._serverPlotOffsets.value()) || this.updateAllViews((0, Fe.sourceChangeEvent)({
                        sourceId: this.id(),
                        clearData: !0
                    })), this._updateMaxOffsetValue()
                }
                _hasPriceScaleLabel(e, t) {
                    return ((0, ke.isLinePlot)(e) || (0, ke.isOhlcPlot)(e)) && !this._metaInfo.value().isPlotForceOverlay(e.id) && (0, Me.isPlotVisible)(t, ke.StudyPlotDisplayTarget.PriceScale)
                }
                _getPlotDisplay(e) {
                    const t = this._properties.childs(),
                        s = (0, ke.isOhlcPlot)(e) ? t.ohlcPlots.childs()[e.target] : t.styles.childs()[e.id];
                    return s ? .childs().display.value() ? ? null
                }
                _plotMatchesTargetPriceScale(e, t) {
                    return this._metaInfo.value().isPlotForceOverlay(e.id) ? t.targetPriceScale === this._model.mainSeries().priceScale() : t.targetPriceScale === this.priceScale() && !t.forceOverlayOnly
                }
                _plotsPixelMargins(e) {
                    const t = {
                            topPixelMargin: 0,
                            bottomPixelMargin: 0
                        },
                        s = this._metaInfo.value(),
                        i = this._model.timeScale().barSpacing(),
                        r = e.targetPriceScale.isInverted();
                    for (const n of s.plots) {
                        const a = (0, ke.isCharsPlot)(n);
                        if (!a && !(0, ke.isShapesPlot)(n)) continue;
                        if (!this._plotMatchesTargetPriceScale(n, e)) continue;
                        const o = (0, u.ensureDefined)(this._properties.childs().styles.childs()[n.id]).childs(),
                            l = o.display.value();
                        if (null === l || !(0, Me.isPlotVisible)(l, ke.StudyPlotDisplayTarget.Pane)) continue;
                        if (a && this._isBlankCharsPlot(n.id)) continue;
                        const h = o.location.value();
                        if (Tt(h)) continue;
                        const c = this.data().minMaxOnRangeCached(e.startTimePoint, e.endTimePoint, [{
                            name: n.id,
                            offset: this.offset(n.id)
                        }]);
                        if (null === c || h !== v.MarkLocation.Absolute && 0 === c.min && 0 === c.max) continue;
                        const d = s.styles ? .[n.id],
                            p = xt(d ? .text),
                            _ = a ? Mt(h, It(d ? .size, i), p, r) : Rt(h, wt(d ? .size, i), p, r, o.plottype.value());
                        t.topPixelMargin = Math.max(t.topPixelMargin, _.topPixelMargin), t.bottomPixelMargin = Math.max(t.bottomPixelMargin, _.bottomPixelMargin)
                    }
                    return t
                }
                _isBlankCharsPlot(e) {
                    const t = (0, u.ensureDefined)(this._properties.childs().styles.childs()[e]).childs(),
                        s = this._metaInfo.value().styles ? .[e];
                    return St(gt(t.char ? .value(), s ? .char)) && !vt(s ? .text)
                }
                _applyPlotToPrecalculatedAutoscaleInfo(e, t, s) {
                    const i = s.id,
                        r = this._properties.childs().styles.childs()[i];
                    if ((0, ke.isCharsPlot)(s) && this._isBlankCharsPlot(i)) return t;
                    const n = (0, ke.isShapesPlot)(s) || (0, ke.isCharsPlot)(s);
                    t.useMainSeriesRange = t.useMainSeriesRange || (0, ke.isArrowsPlot)(s);
                    let a = (0, ke.isLinePlot)(s) || (0, ke.isOhlcPlot)(s);
                    if (n) {
                        const e = (0, u.ensureDefined)(r).childs().location.value(),
                            s = [v.MarkLocation.Absolute, v.MarkLocation.Top, v.MarkLocation.Bottom].indexOf(e) < 0;
                        t.useMainSeriesRange = t.useMainSeriesRange || n && s, a = a || e === v.MarkLocation.Absolute
                    }
                    if (!a) return t;
                    const o = {
                            name: i,
                            offset: this.offset(i)
                        },
                        l = r.childs().plottype.value();
                    if ((0, ke.doesLinePlotStyleSupportFillBreaks)(l)) {
                        const i = this._metaInfo.value().plots.indexOf(s),
                            r = this._getMinMaxForPlotThatSupportFillBreaks(i, l, e);
                        t.baseValueMinMax = (0, b.mergeMinMax)(t.baseValueMinMax, r)
                    }
                    if (!this._skipHistogramBaseOnAutoScale() && [ke.LineStudyPlotStyle.Histogram, ke.LineStudyPlotStyle.Columns, ke.LineStudyPlotStyle.Area].indexOf(l) >= 0) {
                        const s = (this._metaInfo.value().styles ? ? {}) ? .[i] ? .histogramBase;
                        if (void 0 === s) return t;
                        const {
                            startTimePoint: r,
                            endTimePoint: n
                        } = e, a = this.data().minMaxOnRangeCached(r, n, [o]);
                        return (0, c.isNumber)(s) && null !== a && (t.baseValueMinMax = (0, b.mergeMinMax)(t.baseValueMinMax, {
                            min: s,
                            max: s
                        }), t.baseValueMinMax = (0, b.mergeMinMax)(t.baseValueMinMax, a)), t
                    }
                    return t.fields.push(o), t
                }
                _getFirstValForPlotThatSupportFillBreaks(e, t) {
                    const s = this.data().plottableRange(),
                        i = e + 1,
                        r = s.search(t, S.PlotRowSearchMode.NearestLeft, i);
                    if (r) {
                        if (s.search(t, S.PlotRowSearchMode.NearestRight, i)) return r.value[i]
                    }
                    return null
                }
                _getMinMaxForPlotThatSupportFillBreaks(e, t, s) {
                    const i = this.data().plottableRange(),
                        r = e + 1,
                        n = t === ke.LineStudyPlotStyle.StepLine || t === ke.LineStudyPlotStyle.StepLineWithDiamonds,
                        a = e => {
                            const t = i.search(e, S.PlotRowSearchMode.NearestLeft, r);
                            if (t) {
                                const s = i.search(e, S.PlotRowSearchMode.NearestRight, r);
                                if (s) {
                                    const e = t.value[r];
                                    if (n) return {
                                        min: e,
                                        max: e
                                    }; {
                                        const t = s.value[r];
                                        return {
                                            min: Math.min(e, t),
                                            max: Math.max(e, t)
                                        }
                                    }
                                }
                            }
                            return null
                        },
                        o = Math.floor(s.logicStartPoint),
                        l = Math.ceil(s.logicEndPoint),
                        h = a(o),
                        u = a(l);
                    return (0, b.mergeMinMax)(h, u)
                }
                async _onSourceInputChanged() {
                    if (!this.isStarted()) {
                        const e = this._calcSources(); {
                            const t = 1 === e.length && e[0] !== this._sources.value()[0] ? 1 : 0;
                            this._updateParentSources(e, t, !1)
                        }
                    }
                }
                _buildInputs(e) {
                    (0, u.assert)(!!e, "options not set");
                    let t = {};
                    try {
                        t = this._prepareInputs(e)
                    } catch (e) {
                        ir.logWarn("Failed to prepare study inputs: " + e)
                    }
                    if (e.asObject) {
                        const e = {};
                        return Object.keys(t).forEach(s => {
                            null != t[s] && (e[s] = t[s])
                        }), e
                    } {
                        const e = [];
                        return Object.keys(t).forEach(s => {
                            null != t[s] && e.push(t[s])
                        }), e
                    }
                }
                _prepareInput(e, t) {
                    const s = this._prepareInputValue(e, t);
                    return !(e.isFake || t.forceTreatSourceInputsAsFake && e.type === us.StudyInputType.Source) || t.fakeInputsForDisplay || t.onlyAtomValues ? s : this._createExtendedInput(s, e.type)
                }
                _createExtendedInput(e, t) {
                    return {
                        v: e,
                        f: !0,
                        t
                    }
                }
                _plotsForAlert() {
                    return (0, F.plotsForAlert)(this.metaInfo(), this.offset.bind(this))
                }
                _formatterStateForAlert() {
                    try {
                        const e = this.formatter();
                        return O.FormattersSerializer.isSerializable(e) ? O.FormattersSerializer.serialize(e) : null
                    } catch {
                        return null
                    }
                }
                _calcIsActualInterval() {
                    const e = this._isActualInterval;
                    this._isActualInterval = (0, Ti.isActualInterval)(this._series.intervalObj().value(), this._properties.childs().intervalsVisibilities), e !== this._isActualInterval && (this._onIsActualIntervalChange.fire(), this._visibleChanged(), this.processHibernate())
                }
                _visibleChanged() {
                    this._series.invalidateBarColorerCache()
                }
                _getNonPriceParent() {
                    const e = this._sources.value();
                    for (const t of e)
                        if (t instanceof Pr) {
                            const e = t.metaInfo();
                            return e.is_price_study && "Compare@tv-basicstudies" !== e.id ? t._getNonPriceParent() : t
                        }
                    return null
                }
                _updateInputValue(e, t) {
                    const s = this._properties.childs().inputs.childs();
                    if (s[t.id])
                        if (t.type === us.StudyInputType.Price) s[t.id].setValue(e.price);
                        else if (t.type === us.StudyInputType.Time) {
                        const i = this._model.timeScale().indexToTimePoint(e.index);
                        null !== i && s[t.id].setValue(1e3 * i)
                    }
                }
                _initializeStudyInputsPaneViews() {
                    const e = (0, us.editableStudyInputs)(this._metaInfo.value().inputs);
                    if (0 === e.length) return;
                    const t = {
                        convertPriceToCoordinate: e => {
                            const t = this.priceScale();
                            if (null !== t && !t.isEmpty()) {
                                const s = this.firstValue();
                                if (null !== s) return t.priceToCoordinate(e, s)
                            }
                            return null
                        },
                        formatPrice: e => {
                            const t = this.priceScale();
                            if (null !== t && !t.isEmpty()) {
                                const s = this.firstValue();
                                if (null !== s) return t.formatPrice(e, s)
                            }
                            return ""
                        },
                        getInputValue: e => this._properties.childs().inputs.child(e) ? .value() ? ? null,
                        isSelected: () => this._model.selection().isSelected(this),
                        isHovered: () => this === this._model.hoveredSource()
                    };
                    Promise.all([s.e(73234).then(s.bind(s, 92160)), s.e(73234).then(s.bind(s, 458461)), s.e(73234).then(s.bind(s, 83106)), s.e(73234).then(s.bind(s, 100108))]).then(s => {
                        const [i, r, n, a] = s;
                        this._inputsAnchorsPaneView = new i.StudyInputsAnchorsPaneView(e, this._model, t);
                        const o = e.filter(e => !Array.isArray(e));
                        this._inputsLinesPaneView = new r.StudyInputsLinesPaneView(o, this._model, t);
                        let l = !1;
                        e.forEach(e => {
                            if (Array.isArray(e)) {
                                const s = e[0].type === us.StudyInputType.Time ? e[0] : e[1],
                                    i = e[0].type === us.StudyInputType.Price ? e[0] : e[1];
                                this._inputsTimeAxisPaneViews.push(new n.StudyInputTimeAxisPaneView(s, this._model, t.getInputValue)), this._inputsPriceAxisPaneViews.push(new a.StudyInputPriceAxisPaneView(i, t)), l = !0
                            } else e.type === us.StudyInputType.Time ? this._inputsTimeAxisPaneViews.push(new n.StudyInputTimeAxisPaneView(e, this._model, t.getInputValue)) : (this._inputsPriceAxisPaneViews.push(new a.StudyInputPriceAxisPaneView(e, t)), l = !0)
                        }), l && this.formatterChanged().subscribe(this, this.invalidateTitleCache)
                    })
                }
                _updateCurrencySourceSymbolInfo() {}
                _initializeCurrencySource() {
                    const e = this.metaInfo(),
                        t = "symbolInputSymbolSource" === e.symbolSource ? .type && e.symbolSource ? .inputId,
                        s = e.inputs.find(e => e.id === t),
                        i = s ? .type === us.StudyInputType.Symbol;
                    if ("string" == typeof t && i && e.is_price_study) {
                        const e = this._properties.childs().inputs.childs()[t];
                        void 0 !== e && (e.subscribe(this, this._onCurrencyMayChange), this._currencySourceSymbolInputProperty = e)
                    }
                }
                _recreatePaneViews() {
                    this.hasBarColorer() && this._model.mainSeries().invalidateBarStylesCache(), this._createViews(), this.recalculate(), this.updateAllViews((0, Fe.sourceChangeEvent)(this.id()))
                }
                async _pinePatchProps() {
                    this._abortPatchPropsController.abort(), this._deferredPinePatchProps = !1;
                    const e = this._prepareInputs(lr);
                    if (this._areStudyInputsModified(e)) return this._propertiesPatched = new Promise(async (t, s) => {
                        const i = new AbortController;
                        try {
                            try {
                                await this._resetPropertiesPatched
                            } catch (e) {
                                throw ir.logError(`ERROR: ${this._debugId()} pine inputs patching after reset to defaults failed, reason: ${e}`), e
                            }
                            this._abortPatchPropsController = i, this._oldStudyInputs = e;
                            const s = new P.StudyMetaInfo(this._metaInfo.value().state());
                            if (await Promise.all([H(this._properties, s, e, i.signal, this._previousPatchMap), this._allSymbolsAreResolved()]), this._metaInfo.setValue(s), this._isDestroyed || i.signal.aborted) return;
                            t(), this._createViews(), this.recalculate(), this.updateAllViews((0, Fe.sourceChangeEvent)(this.id())), this.invalidateTitleCache()
                        } catch (e) {
                            if (this._isDestroyed || i.signal.aborted) return void s();
                            if ((0, D.isScriptlibRejectReason)(e)) {
                                const [{
                                    message: t
                                }] = e.errors;
                                return this._handleStudyError(this._createStudyError({
                                    title: "Indicator error",
                                    error: t
                                })), void s(new Error("pine inputs patching failed"))
                            }
                            ir.logError(`ERROR: ${this._debugId()} pine inputs patching failed, reason: ${e}`), t()
                        }
                    })
                }
                _areStudyInputsModified(e) {
                    if (0 === Object.keys(e).length) return !1;
                    if (void 0 === this._oldStudyInputs) return !0;
                    const t = Object.keys(this._oldStudyInputs);
                    (0, u.assert)(t.length === Object.keys(e).length, "keys quantity should be equal");
                    for (const s of t)
                        if ((0,
                                u.assert)(e.hasOwnProperty(s), `key '${s}' should exist in study inputs`), (0, u.ensureDefined)(this._oldStudyInputs)[s] !== e[s]) return !0;
                    return !1
                }
                _onVisibleTimeRangeInputsChanged(e) {
                    null !== e ? this._updateVisibleTimeRangeInputs(e) : this.isStarted() && this._chartApi.isConnected().value() && this.stop(!0)
                }
                _updateVisibleTimeRangeInputs(e, t = !0) {
                    const s = {
                            first_visible_bar_time: e.firstVisibleBarTime,
                            last_visible_bar_time: e.lastVisibleBarTime,
                            subscribeRealtime: e.subscribeRealtime
                        },
                        i = this.metaInfo().inputs,
                        r = [];
                    for (const e of i) s.hasOwnProperty(e.id) && r.push(e.id);
                    const n = this.properties().childs().inputs;
                    for (const e of r) n.childs()[e].setValueSilently(s[e]);
                    t && r.length > 0 && n.fireChanged()
                }
                _priceScaleByProperties() {
                    if ("default" === this.properties().childs().precision.value()) return null;
                    const e = parseInt(this.properties().childs().precision.value());
                    return isFinite(e) ? Math.pow(10, e) : null
                }
                _priceScaleByMetaInfo() {
                    const e = this.metaInfo().format,
                        t = "inherit" !== e.type ? e.precision : void 0,
                        s = (0, c.isNumber)(t) ? Math.pow(10, t) : void 0;
                    if ("price" === e.type || "percent" === e.type) return s || 100;
                    if ("volume" === e.type) {
                        if (void 0 === e.precision) {
                            const e = this.series().symbolInfo();
                            if (null !== e && (0, c.isNumber)(e.volume_precision)) return Math.pow(10, e.volume_precision)
                        }
                        return 1
                    }
                    return "inherit" === e.type || ir.logWarn("Unsupported format type: " + e.type), null
                }
                _hasRestrictedBondSymbol() {
                    return !!(0, K.isCompareOrOverlayStudy)(this) && this._inputSymbols().some(e => {
                        const t = this._resolvedSymbols[this._getSymbolForResolve(e)];
                        return void 0 !== t && (0, z.isBondDataRestricted)(t)
                    })
                }
                _showRestrictedBondComparison() {
                    this._setStatus({
                        type: Q.StudyStatusType.Error,
                        errorDescription: (0, xi.restrictedBondsCompareError)()
                    })
                }
                _intradayRestrictedSymbol() {
                    if (!this._checkIntradayRestricted() || !(0, $.isIntradayRestrictedResolution)(this._series.interval())) return null;
                    for (const e of this._inputSymbols()) {
                        const t = this._resolvedSymbols[this._getSymbolForResolve(e)];
                        if (void 0 !== t && (0, $.isIntradayExchangeRestricted)(t)) return t
                    }
                    return null
                }
                _showRestrictedIntradayComparison(e) {
                    this._setStatus({
                        type: Q.StudyStatusType.Error,
                        errorDescription: (0, xi.restrictedIntradayCompareError)(e.listed_exchange)
                    })
                }
                _updateIntradayComparisonStatus() {
                    if (!this._checkIntradayRestricted()) return;
                    const e = this.status(),
                        t = e.type === Q.StudyStatusType.Error && void 0 !== e.errorDescription.intradayRestrictedExchange,
                        s = this._intradayRestrictedSymbol();
                    null === s || t ? null === s && t && this.restart(!0) : (this.stop(!0), this._showRestrictedIntradayComparison(s))
                }
                _inputSymbols() {
                    return this.metaInfo().inputs.filter(e => e.type === us.StudyInputType.Symbol).map(e => (0, u.ensureDefined)(this._properties.childs().inputs.child(e.id)).value())
                }
                _studySpec(e) {
                    const t = this._metaInfo.value();
                    return {
                        id: t.id,
                        child: e ? ? this.isChildStudy(),
                        fundamental: (0, es.isFundamentalStudyMetaInfo)(t),
                        forecast: (0, es.isForecastStudyMetaInfo)(t),
                        stubTitle: t.description || t.shortDescription
                    }
                }
                _onFormatterPropsChanged() {
                    this._recreatePriceFormattingDependencies()
                }
                _setSources(e) {
                    this.invalidateTitleCache(), this._sources.setValue(e), this._onParentSourcesChanges.fire()
                }
                async _awaitForMetaInfo() {
                    const e = {
                            resolver: () => {}
                        },
                        t = () => e.resolver();
                    try {
                        await Promise.race([new Promise((e, t) => {
                            setTimeout(() => t(new Error("Timeout")), 3e3)
                        }), new Promise(s => {
                            e.resolver = s, this.metaInfoWV().subscribe(t)
                        })])
                    } catch (e) {
                        throw e
                    } finally {
                        this.metaInfoWV().unsubscribe(t)
                    }
                }
                constructor(e) {
                    super(e.model), this.isStudy = !0, this._onStart = new g.Delegate, this._restarting = !1, this._paneViews = [], this._forceOverlaysPaneViews = [], this._legendView = null, this._floatingTooltipView = null, this._priceAxisViews = [], this._forceOverlayPriceAxisViews = [], this._priceAxisViewsBase = [], this._timeAxisViews = [], this._resolvedSymbols = {}, this._resolvedSymbolsByInput = {}, this._priceLinesAxisViews = [], this._labelPaneViews = [], this._forceOverlayLabelPaneViews = [], this._currencyInputProperty = null, this._unitInputProperty = null, this._currencyUnitSourceSymbolInfo = new m.WatchedValue(null), this._ownFirstValue = null, this._formatter = null, this._defaultFormatter = null, this._dataUpdated = new g.Delegate, this._currencySourceSymbolInputProperty = null, this._pineSourceCodeModel = null, this._alertSourceModel = null, this._onHibernationStateChange = new g.Delegate, this._symbolsResolved = new g.Delegate, this._statusChanged = new g.Delegate, this._inputsAnchorsPaneView = null, this._inputsLinesPaneView = null, this._inputsTimeAxisPaneViews = [], this._inputsPriceAxisPaneViews = [], this._sources = new y.WatchedObject([], _.compareTwoCollectionsByIds), this._status = new m.WatchedValue({
                            type: Q.StudyStatusType.Undefined
                        }), this._compileActiveStatus = new y.WatchedObject(null), this._compileErrorStatus = new y.WatchedObject(null), this._wasCompletedBefore = !1, this._isStarted = !1, this._isSubscribedToSessionId = !1, this._titleStrCache = {}, this._titleInPartsCache = {}, this._inputsInPartsCache = {}, this._children = [], this._graphicsPriceAxisViews = [], this._graphicsTimeAxisViews = [], this._serverPlotOffsets = new y.WatchedObject({}), this._ongoingDataUpdate = Promise.resolve(), this._studyModified = !1, this._turnaround = "st0", this._pendingResolveSymbols = new Map, this._onIsActualIntervalChange = new g.Delegate, this._childStudyByRebind = new g.Delegate, this._lastNonEmptyPlotRowCache = {}, this._startMovingPoint = null, this._processHibernateBound = this.processHibernate.bind(this, xe.StudySourceStartStopReason.Hibernating), this._maxOffset = new m.WatchedValue(0), this._futureGraphicsBoundary = new y.WatchedObject(null), this._graphicsPriceRangeGroups = null, this._graphicsViewsReady = !1, this._visibleTimeRangeInputs = null, this._turnaroundCounter = 0, this._startsCount = 0, this._deferredPinePatchProps = !1, this._propertiesPatched = Promise.resolve(), this._resetPropertiesPatched = Promise.resolve(), this._abortPatchPropsController = new AbortController, this._abortResetPatchPropsController = new AbortController, this._aboutToBeDestroyed = new g.Delegate, this._definitionsViewModel = null, this._plotFormatters = new Map, this._showPineVersionInStatusLine = new m.WatchedValue(!1).spawn(), this._onParentSourcesChanges = new g.Delegate, this._statusChangesSubscriber = {}, this._calculationTime = new m.WatchedValue(0), this._stateForAlertCache = null, this._idForAlertCache = null, this._idForAlertWV = new m.WatchedValue(""), this._tables = null,
                        this._tileGraphics = null, this._tiles = null, this._hasExternalViews = new m.WatchedValue(!1);
                    const {
                        model: t,
                        properties: s,
                        parentSources: n,
                        metaInfo: a,
                        originalMetaInfo: o,
                        liveEarningsEventsService: l = null,
                        hostAnalysisServices: h = null,
                        documentsServices: c = null
                    } = e;
                    this._chartApi = t.chartApi(), this._properties = s, this._solutionOpener = e.solutionOpener ? ? null, this._liveEarningsEventsService = l, this._hostAnalysisServices = h, this._documentsServices = c, this._originalMetaInfo = o, this._metaInfo = new m.WatchedValue(a),
                        function(e, t) {
                            const s = t.childs().inputs.childs(),
                                i = e.defaults.inputs,
                                n = {},
                                a = new Set;
                            for (const t of e.inputs) {
                                if (t.isHidden && !t.migrate) continue;
                                const e = s[t.id] ? .value();
                                if (void 0 === e) continue;
                                const i = (0, D.getStudyInputName)(t) || t.id;
                                Zi(e, t.type) ? n[i] = e : a.add(i)
                            }
                            if (0 === a.size) return;
                            for (const e of a) delete n[e];
                            const o = (0, Xi.remapStudyInputsByName)(e.inputs, i, {
                                inputsInfoList: e.inputs,
                                inputDefaults: i,
                                valuesByName: n
                            });
                            for (const t of e.inputs) {
                                if (t.isHidden && !t.migrate) continue;
                                const e = s[t.id];
                                if (void 0 === e) continue;
                                const n = o[t.id] ? ? i ? .[t.id];
                                void 0 === n || (0, r.default)(e.value(), n) || e.setValue(n)
                            }
                        }(a, s), this._studyName = (0, f.combine)(e => e.useVersionFromMetaInfo ? (0, P.getStudyIdWithVersion)(e) : this._getStudyIdWithLatestVersion(), this._metaInfo.weakReference()), this._compoundStatus = (0, f.combine)((e, t, s) => e ? ? t ? ? s, this._compileActiveStatus.weakReference(), this._compileErrorStatus.weakReference(), this._status.weakReference()), this._hideMatches = a.inputs.filter(e => e.hideWhenPlotsHidden).map(e => ({
                            id: e.id,
                            plotIds: e.hideWhenPlotsHidden || []
                        })), this._series = this._model.mainSeries(), this._series.onIntervalChanged().subscribe(this, this._calcIsActualInterval), this._series.onIntervalChanged().subscribe(this, this._updateIntradayComparisonStatus), this._series.alertCreationAvailable().subscribe(this._updateAlertCreationAvailableBound), this._showStudyArgumentsProperty = (0, is.combineProperty)((e, t) => e && t, t.properties().childs().paneProperties.childs().legendProperties.childs().showStudyArguments.weakReference(), this._properties.childs().showLegendInputs.weakReference()), this._model.symbolAliasService() ? .onAliasChanged().subscribe(this, () => {
                            this._onFormatterPropsChanged(), this.invalidateTitleCache()
                        }), t.collapsed().subscribe(this._processHibernateBound), this._sources.setValue(n),
                        function(e, t, s) {
                            for (const i of e.inputs) {
                                if (!P.StudyMetaInfo.isSourceInput(i)) continue;
                                const e = s.childs().inputs && s.childs().inputs.childs()[i.id];
                                if (e) {
                                    const s = e.value(),
                                        i = nr.exec(s);
                                    if (2 === i ? .length && "{pid}" === i[1]) {
                                        const i = s.replace(/^[^\$]+/, t);
                                        e.setValue(i)
                                    }
                                }
                            }
                        }(a, n[0] ? .id(), s), n.forEach(e => {
                            e.setChild(this)
                        }), [this._series, ...n].forEach(e => {
                            e.currencyChanged().subscribe(this, this._onSourceCurrencyChanged), e.unitChanged().subscribe(this, this._onSourceUnitChanged), e.metricChanged().subscribe(this, this._onSourceMetricChanged), e.priceRangeReadyChanged().subscribe(this, this._onSourcePriceRangeReadyChanged), e.formatterChanged().subscribe(this, this._onSourceFormatterChanged), e.priceStepChanged().subscribe(this, this._onSourcePriceStepChanged)
                        }),
                        this._titleDependsOnSymbolTextSource() && this._model.mainSeries().properties().childs().statusViewStyle.childs().symbolTextSource.subscribe(this, () => {
                            this.invalidateTitleCache(!0)
                        });
                    const d = this._properties.childs();
                    for (const e of P.StudyMetaInfo.getSourceInputIds(a)) d.inputs.childs()[e] ? .subscribe(this, this._onSourceInputChanged);
                    this._plotOffsets = (0, f.combine)((e, t, s, i) => (i.plots ? ? []).reduce((i, r) => {
                        const n = r.id,
                            a = (e[n] ? ? 0) + (s ? .childs()[n] ? .childs().val.value() ? ? 0) + (t ? ? 0);
                        return i[n] = a, i
                    }, {}), this._serverPlotOffsets.weakReference(), (0, ns.createWVFromGetterAndSubscription)(() => this.properties().childs().offset ? .childs().val.value(), this.properties().childs().offset ? ? new g.Delegate).ownership(), (0, ns.createWVFromGetterAndSubscription)(() => this.properties().childs().offsets, this.properties().childs().offsets ? ? new g.Delegate).ownership(), this._metaInfo.weakReference()), this._hasExternalViews.subscribe(() => {
                        this.updateAllViews((0, Fe.sourceChangeEvent)(this.id())), this._model.updateSource(this)
                    }), this._properties.subscribe(this, this._onPropertiesChanged), d.visible.subscribe(this, this._visibleChanged), d.visible.subscribe(this, () => this.processHibernate()), d.intervalsVisibilities.subscribe(this, this._calcIsActualInterval), d.inputs.subscribe(this, this._updateMaxOffsetValue), void 0 !== d.offsets && d.offsets.subscribe(this, this._updateMaxOffsetValue), void 0 !== d.offset && d.offset.subscribe(this, this._updateMaxOffsetValue), A.hideAllIndicators().subscribe(this, this._visibleChanged);
                    for (let e = 0; e < a.plots.length; e++) {
                        const t = a.plots[e],
                            s = t.id,
                            i = d.styles.childs()[s],
                            r = (0, ke.isBarColorerPlot)(t);
                        i && !i.hasChild("display") && i.merge({
                            display: ke.StudyPlotDisplayTarget.All
                        }), i ? .childs().display.subscribe(this, () => {
                            this.processHibernate(), this.invalidateTitleCache(), r && this._series.invalidateBarColorerCache()
                        })
                    }
                    for (const e of Object.keys(a.graphics))
                        for (const t of Object.keys(a.graphics[e])) {
                            const s = d.graphics.childs()[e] ? .childs()[t];
                            s && s.childs().visible && (0, u.ensureDefined)(s.childs().visible).subscribe(this, () => this.processHibernate())
                        }
                    this._isActualInterval = (0, Ti.isActualInterval)(this._series.intervalObj().value(), d.intervalsVisibilities), this._initializeStudyInputsPaneViews(), this._handler = e => this._onData(e), this._valuesProvider = new Ee.StudyValuesProvider(this, t), this._tableViewValuesProvider = new Qi.StudyTableViewValuesProvider(this, t), this._graphicsPriceRangeGroups = Yt(this), this._graphics = new De.LiveStudyGraphics(a.graphics), this._signlePerformanceValue = (0, as.createWVFromGetterAndSubscriptions)(() => Array.from((0, u.ensureDefined)(this._graphics.performance().get("performance")))[0] ? ? null, [(0, u.ensureDefined)(this._graphics.observablePerformance().get("performance")).changed(), (0, u.ensureDefined)(this._graphics.observablePerformance().get("performance")).cleared()]), this._chartApi = t.chartApi(), this._invalidateLastNonEmptyPlotRowCache(), this._data = new b.PlotList((0, Gi.studyPlotFunctionMap)(a), Gi.studyEmptyPlotValuePredicate), this._createViews(), this._recreatePriceFormattingDependencies(this._series.symbolInfo()),
                        d.precision.subscribe(this, this._onFormatterPropsChanged), this._metaInfo.subscribe(() => this._onFormatterPropsChanged()), this._showStudyArgumentsProperty.subscribe(this, () => this.invalidateTitleCache(!0)), d.inputs.subscribe(this, () => this.invalidateTitleCache(!0)), (0, C.isFeaturesetEnabled)("update_study_formatter_on_symbol_resolve") && t.mainSeries().dataEvents().symbolResolved().subscribe(this, this._recreatePriceFormattingDependencies), t.mainSeries().dataEvents().symbolResolved().subscribe(this, () => this.invalidateTitleCache(!0));
                    const p = new Set;
                    if (this._simplePlotsCount = a.plots.filter((e, t) => {
                            if ((0, ke.isLinePlot)(e)) return !0;
                            if ((0, ke.isOhlcPlot)(e)) {
                                const t = e.target;
                                return !p.has(t) && (p.add(t), !0)
                            }
                            return !1
                        }).length, this.hasBarColorer() && d.visible.subscribe(this, () => t.mainSeries().invalidateBarStylesCache), this._definitionsViewModel = null, this._updateMaxOffsetValue(), a.inputs.some(e => vr.has(e.id))) {
                        this._visibleTimeRangeInputs = t.visibleRangeStudiesInputs().spawn();
                        const e = this._visibleTimeRangeInputs.value();
                        let s = null !== e;
                        this._visibleTimeRangeInputs.subscribe(e => {
                            const t = () => {
                                this._onVisibleTimeRangeInputsChanged(e), s !== (null !== e) && (s = null !== e, !s || this._restarting || this.isStarted() || this.start(!0))
                            };
                            this._statusChanged.unsubscribeAll(this._statusChangesSubscriber), this._status.value().type === Q.StudyStatusType.Loading ? this._statusChanged.subscribe(this._statusChangesSubscriber, t, !0) : t()
                        }), e && this._updateVisibleTimeRangeInputs(e, !1)
                    }(0, ts.isCountedUserScript)(a) && (this._showPineVersionInStatusLine = (0, f.combine)(e => (0, ts.userScriptVersionsCount)(a.scriptIdPart) > 1, (0, ts.userScriptsOnLayout)().weakReference()), this._showPineVersionInStatusLine.subscribe(() => {
                        this.invalidateTitleCache(), t.updateSource(this)
                    })), this._properties.setNameInOwner((0, er.propertyPathForSource)(this)), e.patchPropertiesOnStart && (this._deferredPinePatchProps = !0);
                    const S = br(this.parentSourcesVW().weakReference());
                    if (this._allOwnerSources = (0, f.combine)((e, t) => e, S, (0, ns.createWVFromGetterAndSubscription)(() => this.ownerSource(), this.ownerSourceChanged()).ownership()), this._availableCurrencies = t.availableCurrencies().spawn(), this._currencyOriginSource = (0, f.combine)((e, t) => e ? this : t, this._isCurrencyOrigin.weakReference(), (0, f.accumulate)(e => e[0], (0, f.combine)(() => [this._firstSourceOrSeries().currencyOriginSource().weakReference()], this._allOwnerSources.weakReference()).ownership()).ownership()), this._availableUnits = t.availableUnits().spawn(), this._unitOriginSource = (0, f.combine)((e, t) => e ? this : t, this._isUnitOrigin.weakReference(), (0, f.accumulate)(e => e[0], (0, f.combine)(() => [this._firstSourceOrSeries().unitOriginSource().weakReference()], this._allOwnerSources.weakReference()).ownership()).ownership()), this._symbolSource = (0, f.combine)(() => this._getSymbolSource(), this._allOwnerSources.weakReference()), this._symbolSourceSymbolInfo = (0, f.accumulate)(e => e[0], (0, f.combine)(e => [e.symbolInfoWV().weakReference()], this._symbolSource.weakReference()).weakReference()), a.TVScriptMetaInfoExprs && a.defaults.inputs) {
                        const e = this.inputs();
                        for (const t of a.inputs) t.isHidden || (0,
                            us.isStudyInputDependsOnChart)(t) || a.defaults.inputs[t.id] !== e[t.id] && (this._deferredPinePatchProps = !0, this._oldStudyInputs = this._oldStudyInputs ? ? this._prepareInputs(lr), this._oldStudyInputs[t.id] = a.defaults.inputs[t.id])
                    }
                    if (a.TVScriptMetaInfoExprs) {
                        this._previousPatchMap = {};
                        const e = a.TVScriptMetaInfoExprs.patchMap || {},
                            t = new P.StudyMetaInfo(this._metaInfo.value().state(), this._metaInfo.value().useVersionFromMetaInfo);
                        E([this._properties, t.defaults, t], e, (e, t, s) => {
                            const i = e[0],
                                r = e[1],
                                n = e[2];
                            r ? .hasOwnProperty(t) ? (0, u.ensureDefined)(this._previousPatchMap)[s] = i[t].value() : (0, u.ensureDefined)(this._previousPatchMap)[s] = n[t]
                        }), this._metaInfo.setValue(t)
                    } {
                        const e = (0, f.combine)(e => e.map(e => (0, Te.isStudy)(e) ? (0, ns.createWVFromGetterAndSubscription)(() => e.inputs(), e.properties().childs().inputs).ownership() : new m.WatchedValue(0).ownership()), this._allOwnerSources.weakReference()),
                            s = (0, f.accumulate)((e, t) => (t ? ? 0) + 1, e.ownership()),
                            r = (0, f.combine)((e, t, s) => (s ? ? 0) + 1, (0, ns.createWVFromGetterAndSubscription)(() => this.formatter(), this.formatterChanged()).ownership(), (0, ns.createWVFromGetterAndSubscription)(() => this.inputs(), this.properties().childs().inputs).ownership());
                        this._alertStateVersion = (0, f.combine)((e, t, s, i, r) => (r ? ? 0) + 1, this._metaInfo.weakReference(), this._plotOffsets.weakReference(), s.ownership(), r.ownership());
                        const n = (0, i.default)(() => this._idForAlertWV.setValue(this.idForAlert()), 500);
                        this._alertStateVersion.subscribe(() => {
                            this._stateForAlertCache = null, this._idForAlertCache = null, n()
                        }), n(), this._alertSourceModel = new j(t, this._idForAlertWV.weakReference());
                        const a = () => {
                            this._signature.setValue((0, ss.studySignature)(this.metaInfo().scriptIdPart, this.metaInfo().inputs, this.inputs({
                                onlyAtomValues: !0,
                                asObject: !0
                            })))
                        };
                        this._properties.childs().inputs.subscribe(this, a), a()
                    }
                    this._properties.onRestoreFactoryDefaults().subscribe(this, this._handleRestoringFactoryDefaults), this._currencyInputProperty = this._getCurrencyInputProperty(), this._currencyInputProperty && (this._isCurrencyOrigin.setValue(!0), this._currencyInputProperty.subscribe(this, () => {
                        this._currencyChanged.fire()
                    })), this._unitInputProperty = this._getUnitInputProperty(), this._unitInputProperty && (this._isUnitOrigin.setValue(!0), this._unitInputProperty.subscribe(this, () => {
                        this._unitChanged.fire()
                    })), this._initCurrencyMetaData(), this._initUnitMetaData();
                    const v = () => t.realignLineTools(this);
                    this._isCurrencyOrigin.subscribe(v), this._isUnitOrigin.subscribe(v), this._currencyMetaData.subscribe(() => {
                        this._isCurrencyOrigin.value() && t.realignLineTools(this)
                    }), this._unitMetaData.subscribe(() => {
                        this._isUnitOrigin.value() && t.realignLineTools(this)
                    })
                }
            }
        },
        242846(e, t, s) {
            s.d(t, {
                plotShapesData: () => n
            });
            var i = s(93738),
                r = s(46390);
            const n = {
                shape_arrow_down: {
                    guiName: i.t(null, void 0, s(704458)),
                    id: "shape_arrow_down",
                    paneRendererClass: "PaneRendererArrowDown",
                    pineName: "shape.arrowdown",
                    icon: r.ShapeIconName.ArrowDown
                },
                shape_arrow_up: {
                    guiName: i.t(null, void 0, s(62061)),
                    id: "shape_arrow_up",
                    paneRendererClass: "PaneRendererArrowUp",
                    pineName: "shape.arrowup",
                    icon: r.ShapeIconName.ArrowUp
                },
                shape_circle: {
                    guiName: i.t(null, void 0, s(794408)),
                    id: "shape_circle",
                    paneRendererClass: "PaneRendererCircleShape",
                    pineName: "shape.circle",
                    icon: r.ShapeIconName.Circle
                },
                shape_cross: {
                    guiName: i.t(null, void 0, s(488180)),
                    id: "shape_cross",
                    paneRendererClass: "PaneRendererCrossShape",
                    pineName: "shape.cross",
                    icon: r.ShapeIconName.Cross
                },
                shape_diamond: {
                    guiName: i.t(null, void 0, s(281248)),
                    id: "shape_diamond",
                    paneRendererClass: "PaneRendererDiamond",
                    pineName: "shape.diamond",
                    icon: r.ShapeIconName.Diamond
                },
                shape_flag: {
                    guiName: i.t(null, void 0, s(971527)),
                    id: "shape_flag",
                    paneRendererClass: "PaneRendererFlagShape",
                    pineName: "shape.flag",
                    icon: r.ShapeIconName.Flag
                },
                shape_label_down: {
                    guiName: i.t(null, void 0, s(262458)),
                    id: "shape_label_down",
                    paneRendererClass: "PaneRendererLabelDown",
                    pineName: "shape.labeldown",
                    icon: r.ShapeIconName.LabelDown
                },
                shape_label_up: {
                    guiName: i.t(null, void 0, s(464157)),
                    id: "shape_label_up",
                    paneRendererClass: "PaneRendererLabelUp",
                    pineName: "shape.labelup",
                    icon: r.ShapeIconName.LabelUp
                },
                shape_square: {
                    guiName: i.t(null, void 0, s(916215)),
                    id: "shape_square",
                    paneRendererClass: "PaneRendererSquare",
                    pineName: "shape.square",
                    icon: r.ShapeIconName.Square
                },
                shape_triangle_down: {
                    guiName: i.t(null, void 0, s(471745)),
                    id: "shape_triangle_down",
                    paneRendererClass: "PaneRendererTriangleApexDown",
                    pineName: "shape.triangledown",
                    icon: r.ShapeIconName.TriangleDown
                },
                shape_triangle_up: {
                    guiName: i.t(null, void 0, s(399688)),
                    id: "shape_triangle_up",
                    paneRendererClass: "PaneRendererTriangleApexUp",
                    pineName: "shape.triangleup",
                    icon: r.ShapeIconName.TriangleUp
                },
                shape_xcross: {
                    guiName: i.t(null, void 0, s(810222)),
                    id: "shape_xcross",
                    paneRendererClass: "PaneRendererXCross",
                    pineName: "shape.xcross",
                    icon: r.ShapeIconName.XCross
                }
            }
        },
        46390(e, t, s) {
            s.d(t, {
                ShapeIconName: () => i
            });
            var i = function(e) {
                return e.ArrowDown = "arrow_down", e.ArrowUp = "arrow_up", e.Circle = "circle", e.Cross = "cross", e.Diamond = "diamond", e.Flag = "flag", e.LabelDown = "label_down", e.LabelUp = "label_up", e.Square = "square", e.TriangleDown = "triangle_down", e.TriangleUp = "triangle_up", e.XCross = "x_cross", e
            }({})
        },
        21161(e, t, s) {
            s.d(t, {
                createWVFromGetterAndSubscriptions: () => r
            });
            var i = s(461165);

            function r(e, t) {
                const s = new i.WatchedValue(e()),
                    r = {};
                t.forEach(t => t.subscribe(r, () => {
                    s.setValue(e())
                }));
                return s.readonly().spawn(() => t.forEach(e => e.unsubscribeAll(r)))
            }
        },
        953660(e) {
            const t = 55296,
                s = 127995,
                i = 127999,
                r = [776, 2359, 2359, 2367, 2367, 2984, 3007, 3021, 3633, 3635, 3648, 3657, 4352, 4449, 4520];

            function n(e) {
                if ("string" != typeof e) throw new Error("string cannot be undefined or null");
                const t = [];
                let s = 0,
                    i = 0;
                for (; s < e.length;) i += a(s + i, e), u(e[s + i]) && i++, l(e[s + i]) && i++, h(e[s + i]) && i++, c(e[s + i]) ? i++ : (t.push(e.substring(s, s + i)), s += i, i = 0);
                return t
            }

            function a(e, r) {
                const n = r[e];
                if (! function(e) {
                        return e && p(e[0].charCodeAt(0), t, 56319)
                    }(n) || e === r.length - 1) return 1;
                const a = n + r[e + 1];
                let l = r.substring(e + 2, e + 5);
                return o(a) && o(l) || function(e) {
                    return p(d(e), s, i)
                }(l) ? 4 : 2
            }

            function o(e) {
                return p(d(e), 127462, 127487)
            }

            function l(e) {
                return "string" == typeof e && p(e.charCodeAt(0), 65024, 65039)
            }

            function h(e) {
                return "string" == typeof e && p(e.charCodeAt(0), 8400, 8447)
            }

            function u(e) {
                return "string" == typeof e && -1 !== r.indexOf(e.charCodeAt(0))
            }

            function c(e) {
                return "string" == typeof e && 8205 === e.charCodeAt(0)
            }

            function d(e) {
                return (e.charCodeAt(0) - t << 10) + (e.charCodeAt(1) - 56320) + 65536
            }

            function p(e, t, s) {
                return e >= t && e <= s
            }
            e.exports = n, e.exports.substr = function(e, t, s) {
                const i = n(e);
                if (void 0 === t) return e;
                if (t >= i.length) return "";
                const r = i.length - t;
                let a = t + (void 0 === s ? r : s);
                return a > t + r && (a = void 0), i.slice(t, a).join("")
            }
        },
        920475(e, t, s) {
            s.d(t, {
                default: () => l
            });
            const i = e => e instanceof Date,
                r = e => null != e && "object" == typeof e,
                n = (e, ...t) => Object.prototype.hasOwnProperty.call(e, ...t),
                a = e => r(e) && (e => 0 === Object.keys(e).length)(e),
                o = (e, t) => {
                    if (e === t) return {};
                    if (!r(e) || !r(t)) return t;
                    const s = Object.keys(e).reduce((e, s) => (n(t, s) || (e[s] = void 0), e), Object.create(null));
                    return i(e) || i(t) ? e.valueOf() == t.valueOf() ? {} : t : Object.keys(t).reduce((s, r) => {
                        if (!n(e, r)) return s[r] = t[r], s;
                        const l = o(e[r], t[r]);
                        return !a(l) || i(l) || !a(e[r]) && a(t[r]) ? (s[r] = l, s) : s
                    }, s)
                },
                l = o
        }
    }
]);