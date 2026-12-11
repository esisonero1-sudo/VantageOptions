"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [73139], {
        775812(e, t, i) {
            i.d(t, {
                IntervalsVisibilitiesProperty: () => o
            });
            var n = i(722562),
                s = i(62090);
            class o extends n.Property {
                state(e, t) {
                    return (0, s.nonDefaultIntervalsVisibilities)(super.state(e, t)) ? ? void 0
                }
                storeStateIfUndefined() {
                    return !1
                }
            }
        },
        551765(e, t, i) {
            i.d(t, {
                LiveStudyGraphics: () => r.LiveStudyGraphics,
                createGraphicsPaneViews: () => h,
                createGraphicsPriceAxisViews: () => f,
                emptyStudyGraphics: () => o.emptyStudyGraphics,
                isStudyGraphicsEmpty: () => s.isStudyGraphicsEmpty,
                loadStudyGraphics: () => o.loadStudyGraphics,
                saveStudyGraphics: () => o.saveStudyGraphics
            });
            var n = i(48580),
                s = i(133503),
                o = i(509245),
                r = i(869191),
                a = i(712072),
                l = i(486770);
            class d extends a.PriceAxisView {
                _updateRendererData(e, t, i) {
                    e.visible = !1;
                    const n = this._source.priceScale(),
                        s = this._source.properties().childs(),
                        o = s.visible.value();
                    if (!n || n.isEmpty() || !o) return;
                    const r = s.graphics.childs()[this._data.lineType] ? .childs()[this._data.styleId] ? .childs();
                    if (!(void 0 !== r && r.visible && r.visible.value() && r.showPrice && r.showPrice.value() && this._isLabelVisibleAccordinglyToProperties())) return;
                    const a = this._source.firstValue();
                    if (null === a) return;
                    const d = this._data.line.level,
                        c = (0, l.resetTransparency)(r.color.value());
                    i.background = c, i.textColor = this.generateTextColor(c), i.coordinate = n.priceToCoordinate(d, a), e.text = n.formatPrice(d, a, {
                        signPositive: n.isPercentage()
                    }), e.visible = !0, e.selectedMarkColor = this._source.model().selection().isSelected(this._source) ? c : void 0
                }
                _isLabelVisibleAccordinglyToProperties() {
                    const e = this._source.model().properties().childs().scalesProperties.childs();
                    return (e.showStudyLastValue.value() || e.showFundamentalLastValue.value()) && this._source.properties().childs().showLabelsOnPriceScale.value()
                }
                constructor(e, t) {
                    super(), this._source = e, this._data = t
                }
            }
            const c = (0, n.getLogger)("Chart.StudyGraphics"),
                u = new Set(["dwgtablecells", "tpoBlockSets", "tpoLevels", "tpoVolumeRows", "tpoSummaryInfo", "footprintLevels", "logs", "performance"]);
            async function p(e, t, n, s) {
                const o = e => ({
                        regularPaneView: new e(t, n, s)
                    }),
                    r = e => ({
                        regularPaneView: new e(t, n, !1, s),
                        forceOverlayPaneView: new e(t, n, !0, s)
                    });
                switch (e) {
                    case "hlines":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 527642))).LevelPaneView);
                    case "lines":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 669825))).LinePaneView);
                    case "shapemarks":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 645145))).ShapeMarkPaneView);
                    case "textmarks":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 469922))).TextMarkPaneView);
                    case "trendchannels":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 598043))).TrendChannelPaneView);
                    case "dwglabels":
                        return r((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 750706))).DwgLabelPaneView);
                    case "dwglines":
                        return r((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 276523))).DwgLinePaneView);
                    case "dwgpolylines":
                        return r((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 282951))).DwgPolylinePaneView);
                    case "dwgboxes":
                        return r((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 924149))).DwgBoxPaneView);
                    case "dwgtables":
                        return r((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 210647))).DwgTablePaneView);
                    case "dwglinefills":
                        return r((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 198919))).DwgLineFillPaneView);
                    case "tpos":
                        return {
                            regularPaneView: new((await Promise.all([i.e(18757), i.e(93801)]).then(i.bind(i, 718606))).TpoPaneView)(t, n, s)
                        };
                    case "footprints":
                        return {
                            regularPaneView: new((await Promise.all([i.e(54040), i.e(34049), i.e(1321), i.e(39859)]).then(i.bind(i, 155648))).VolumeFootprintPaneView)(t, n)
                        };
                    case "ovp":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 617407))).OvpPaneView);
                    case "em":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 410496))).ExpectedMovePaneView)
                }
                switch (e) {
                    case "hhists":
                        return {
                            regularPaneView: new((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 333399))).HHistPaneView)(t, n)
                        };
                    case "horizlines":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 88207))).HorizLinePaneView);
                    case "vertlines":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 246287))).VertLinePaneView);
                    case "polygons":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 527027))).PolygonPaneView);
                    case "backgrounds":
                        return o((await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 3146))).BackgroundPaneView)
                }
                return null
            }
            async function h(e, t, i) {
                const n = [],
                    s = [],
                    o = Object.keys(e.graphicsInfo());
                o.sort((e, t) => m(e) - m(t));
                for (const r of o) {
                    const o = await p(r, e, t, i);
                    null !== o ? (n.push(o.regularPaneView), o.forceOverlayPaneView && s.push(o.forceOverlayPaneView)) : u.has(r) || c.logWarn(`${r} is not supported by this build of graphics subsystem, skipping`)
                }
                return {
                    regularPaneViews: n,
                    forceOverlayPaneViews: s
                }
            }

            function m(e) {
                return s.primitivesZOrders.get(e) ? ? 0
            }

            function f(e) {
                const t = Object.keys(e.graphicsInfo()),
                    i = [];
                for (const n of t) switch (n) {
                    case "hlines":
                        e.graphics().hlines().forEach((t, s) => {
                            t.forEach(t => {
                                void 0 !== t.level && i.push(new d(e, {
                                    line: {
                                        level: t.level
                                    },
                                    styleId: s,
                                    lineType: n
                                }))
                            })
                        });
                        break;
                    case "horizlines":
                        e.graphics().horizlines().forEach((t, s) => {
                            t.forEach(t => {
                                void 0 !== t.level && i.push(new d(e, {
                                    line: {
                                        level: t.level
                                    },
                                    styleId: s,
                                    lineType: n
                                }))
                            })
                        })
                }
                return i
            }
        },
        869191(e, t, i) {
            i.d(t, {
                LiveStudyGraphics: () => R
            });
            var n = i(826408),
                s = i(903919),
                o = i(722938),
                r = i(694135),
                a = i(192107),
                l = i(18463),
                d = i(518483),
                c = i(207733),
                u = i(826419),
                p = i(209279),
                h = i(279111),
                m = i(585083),
                f = i(419107),
                x = i(692833),
                I = i(703767),
                g = i(439303),
                w = i(164747),
                v = i(272007),
                _ = i(8231),
                T = i(399891),
                y = i(877298),
                P = i(723946),
                b = i(766531),
                E = i(478243);

            function L(e) {
                const t = JSON.parse(e.pp);
                var i;
                return (0, n.assert)("s" in (i = t) && (0, E.isObject)(i.s) && "l" in i.s && "c" in i.s && "e" in i && (0, E.isObject)(i.e) && "l" in i.e && "c" in i.e, "unexpected log source"), {
                    barTime: e.t,
                    time: e.tms,
                    level: e.ll,
                    source: {
                        start: {
                            line: t.s.l,
                            column: t.s.c
                        },
                        end: {
                            line: t.e.l,
                            column: t.e.c
                        }
                    },
                    message: e.m
                }
            }
            var D = i(859223);

            function B(e) {
                return {
                    lines: e.l,
                    time: e.t,
                    invocations: e.c
                }
            }
            const V = !1;

            function S(e) {
                return {
                    total: e.total,
                    profile: e.profile.map(B)
                }
            }
            var z = i(584029),
                N = i(567190),
                k = i(370506),
                C = i(644391),
                M = i(133503),
                O = i(509245);
            class R {
                horizlines() {
                    return this._primitivesCollection.horizlines
                }
                vertlines() {
                    return this._primitivesCollection.vertlines
                }
                lines() {
                    return this._primitivesCollection.lines
                }
                hlines() {
                    return this._primitivesCollection.hlines
                }
                textmarks() {
                    return this._primitivesCollection.textmarks
                }
                shapemarks() {
                    return this._primitivesCollection.shapemarks
                }
                backgrounds() {
                    return this._primitivesCollection.backgrounds
                }
                polygons() {
                    return this._primitivesCollection.polygons
                }
                trendchannels() {
                    return this._primitivesCollection.trendchannels
                }
                hhists() {
                    return this._primitivesCollection.hhists
                }
                ovp() {
                    return this._primitivesCollection.ovp
                }
                dwglabels() {
                    return this._primitivesCollection.dwglabels
                }
                dwglines() {
                    return this._primitivesCollection.dwglines
                }
                dwgpolylines() {
                    return this._primitivesCollection.dwgpolylines
                }
                dwgboxes() {
                    return this._primitivesCollection.dwgboxes
                }
                dwgtables() {
                    return this._primitivesCollection.dwgtables
                }
                dwgtablecells() {
                    return this._primitivesCollection.dwgtablecells
                }
                dwglinefills() {
                    return this._primitivesCollection.dwglinefills
                }
                tpos() {
                    return this._primitivesCollection.tpos
                }
                tpoBlockSets() {
                    return this._primitivesCollection.tpoBlockSets
                }
                tpoLevels() {
                    return this._primitivesCollection.tpoLevels
                }
                tpoVolumeRows() {
                    return this._primitivesCollection.tpoVolumeRows
                }
                tpoSummaryInfo() {
                    return this._primitivesCollection.tpoSummaryInfo
                }
                logs() {
                    return this._primitivesCollection.logs
                }
                observableLogs() {
                    return this._primitivesCollection.logs
                }
                performance() {
                    return this._primitivesCollection.performance
                }
                observablePerformance() {
                    return this._primitivesCollection.performance
                }
                footprints() {
                    return this._primitivesCollection.footprints
                }
                footprintLevels() {
                    return this._primitivesCollection.footprintLevels
                }
                em() {
                    return this._primitivesCollection.em
                }
                observableDwgtables() {
                    return this._primitivesCollection.dwgtables
                }
                observableDwgtablecells() {
                    return this._primitivesCollection.dwgtablecells
                }
                hhistsByTimePointIndex() {
                    return this._hhistsByTimePointIndex
                }
                clear() {
                    this._indexes = [];
                    for (const e of M.regularPrimitiveNames) this._primitivesCollection[e].forEach(e => e.clear());
                    for (const e of M.groupedPrimitiveNames) this._primitivesCollection[e].forEach(e => {
                        e.forEach(e => e.clear())
                    });
                    this._hhistsByTimePointIndex = new Map
                }
                extract() {
                    const e = {
                        indexes: this._indexes,
                        horizlines: X(this._primitivesCollection.horizlines),
                        vertlines: X(this._primitivesCollection.vertlines),
                        lines: X(this._primitivesCollection.lines),
                        hlines: X(this._primitivesCollection.hlines),
                        textmarks: X(this._primitivesCollection.textmarks),
                        shapemarks: X(this._primitivesCollection.shapemarks),
                        backgrounds: X(this._primitivesCollection.backgrounds),
                        polygons: X(this._primitivesCollection.polygons),
                        trendchannels: X(this._primitivesCollection.trendchannels),
                        hhists: X(this._primitivesCollection.hhists),
                        ovp: X(this._primitivesCollection.ovp),
                        dwglabels: G(this._primitivesCollection.dwglabels),
                        dwglines: G(this._primitivesCollection.dwglines),
                        dwgpolylines: G(this._primitivesCollection.dwgpolylines),
                        dwgboxes: G(this._primitivesCollection.dwgboxes),
                        dwgtables: G(this._primitivesCollection.dwgtables),
                        dwgtablecells: X(this._primitivesCollection.dwgtablecells),
                        dwglinefills: X(this._primitivesCollection.dwglinefills),
                        tpos: X(this._primitivesCollection.tpos),
                        tpoBlockSets: G(this._primitivesCollection.tpoBlockSets),
                        tpoLevels: G(this._primitivesCollection.tpoLevels),
                        tpoVolumeRows: G(this._primitivesCollection.tpoVolumeRows),
                        tpoSummaryInfo: G(this._primitivesCollection.tpoSummaryInfo),
                        logs: new Map,
                        performance: new Map,
                        footprints: X(this._primitivesCollection.footprints),
                        footprintLevels: X(this._primitivesCollection.footprintLevels),
                        em: X(this._primitivesCollection.em)
                    };
                    return this._hhistsByTimePointIndex = new Map, new O.StaticStudyGraphics("data", e)
                }
                applyUpdate(e, t) {
                    if (e.indexes_replace) return (0, n.assert)("nochange" !== t), void this._replaceIndexesTo(t);
                    const i = e.graphicsCmds;
                    void 0 !== i ? .erase && this._processEraseCommands(i.erase), "nochange" !== t && this._replaceIndexesTo(t), void 0 !== i ? .create && this._processCreateCommands(i.create)
                }
                _replaceIndexesTo(e) {
                    this._indexes = e;
                    const t = e => e.replaceIndexesTo(this._indexes);
                    for (const e of M.regularPrimitiveNames) this._primitivesCollection[e].forEach(t);
                    for (const e of M.groupedPrimitiveNames) this._primitivesCollection[e].forEach(e => {
                        e.forEach(t)
                    });
                    this._hhistsByTimePointIndex = (0, M.splitHHistsByTimePointIndex)(this._primitivesCollection.hhists)
                }
                _processCreateCommands(e) {
                    for (const t in e) {
                        if (!e.hasOwnProperty(t)) continue;
                        const i = t;
                        switch (i) {
                            case "horizlines":
                                W(this._indexes, this._primitivesCollection.horizlines, e[i]);
                                break;
                            case "vertlines":
                                W(this._indexes, this._primitivesCollection.vertlines, e[i]);
                                break;
                            case "lines":
                                W(this._indexes, this._primitivesCollection.lines, e[i]);
                                break;
                            case "hlines":
                                W(this._indexes, this._primitivesCollection.hlines, e[i]);
                                break;
                            case "textmarks":
                                W(this._indexes, this._primitivesCollection.textmarks, e[i]);
                                break;
                            case "shapemarks":
                                W(this._indexes, this._primitivesCollection.shapemarks, e[i]);
                                break;
                            case "backgrounds":
                                W(this._indexes, this._primitivesCollection.backgrounds, e[i]);
                                break;
                            case "polygons":
                                W(this._indexes, this._primitivesCollection.polygons, e[i]);
                                break;
                            case "trendchannels":
                                W(this._indexes, this._primitivesCollection.trendchannels, e[i]);
                                break;
                            case "hhists":
                                W(this._indexes, this._primitivesCollection.hhists, e[i]);
                                break;
                            case "ovp":
                                W(this._indexes, this._primitivesCollection.ovp, e[i]);
                                break;
                            case "dwglabels":
                                j(i, this._indexes, this._primitivesCollection.dwglabels, K.dwglabels, e[i]);
                                break;
                            case "dwglines":
                                j(i, this._indexes, this._primitivesCollection.dwglines, K.dwglines, e[i]);
                                break;
                            case "dwgpolylines":
                                j(i, this._indexes, this._primitivesCollection.dwgpolylines, K.dwgpolylines, e[i]);
                                break;
                            case "dwgboxes":
                                j(i, this._indexes, this._primitivesCollection.dwgboxes, K.dwgboxes, e[i]);
                                break;
                            case "dwgtables":
                                j(i, this._indexes, this._primitivesCollection.dwgtables, K.dwgtables, e[i]);
                                break;
                            case "dwgtablecells":
                                W(this._indexes, this._primitivesCollection.dwgtablecells, e[i]);
                                break;
                            case "dwglinefills":
                                W(this._indexes, this._primitivesCollection.dwglinefills, e[i]);
                                break;
                            case "tpos":
                                W(this._indexes, this._primitivesCollection.tpos, e[i]);
                                break;
                            case "tpoBlockSets":
                                j(i, this._indexes, this._primitivesCollection.tpoBlockSets, K.tpoBlockSets, e[i]);
                                break;
                            case "tpoLevels":
                                j(i, this._indexes, this._primitivesCollection.tpoLevels, K.tpoLevels, e[i]);
                                break;
                            case "tpoVolumeRows":
                                j(i, this._indexes, this._primitivesCollection.tpoVolumeRows, K.tpoVolumeRows, e[i]);
                                break;
                            case "tpoSummaryInfo":
                                j(i, this._indexes, this._primitivesCollection.tpoSummaryInfo, K.tpoSummary, e[i]);
                                break;
                            case "logs":
                                W(this._indexes, this._primitivesCollection.logs, e[i]);
                                break;
                            case "performance":
                                W(this._indexes, this._primitivesCollection.performance, e[i]);
                                break;
                            case "footprints":
                                W(this._indexes, this._primitivesCollection.footprints, e[i]);
                                break;
                            case "footprintLevels":
                                W(this._indexes, this._primitivesCollection.footprintLevels, e[i]);
                                break;
                            case "em":
                                W(this._indexes, this._primitivesCollection.em, e[i])
                        }
                    }
                    this._hhistsByTimePointIndex = (0, M.splitHHistsByTimePointIndex)(this._primitivesCollection.hhists)
                }
                _processEraseCommands(e) {
                    for (const t of e)
                        if ("all" === t.action) {
                            for (const e of M.regularPrimitiveNames) this._primitivesCollection[e].forEach(e => e.clearPrimitives());
                            for (const e of M.groupedPrimitiveNames) this._primitivesCollection[e].forEach(e => {
                                e.forEach(e => e.clearPrimitives())
                            })
                        } else {
                            const e = e => e.deleteById(t.id);
                            (0, M.isRegularPrimiriveName)(t.type) ? this._primitivesCollection[t.type].forEach(e): this._primitivesCollection[t.type].forEach(t => {
                                t.forEach(e)
                            })
                        }
                    this._hhistsByTimePointIndex = (0, M.splitHHistsByTimePointIndex)(this._primitivesCollection.hhists)
                }
                constructor(e = {}) {
                    this._indexes = [], this._hhistsByTimePointIndex = new Map, this._primitivesCollection = function(e) {
                        const t = {};
                        for (const i of M.primitiveNames) {
                            t[i] = new Map;
                            const n = e[i];
                            if (void 0 !== n)
                                for (const e in n)
                                    if (n.hasOwnProperty(e)) switch (i) {
                                        case "horizlines":
                                            t[i].set(e, K.horizlines());
                                            break;
                                        case "vertlines":
                                            t[i].set(e, K.vertlines());
                                            break;
                                        case "lines":
                                            t[i].set(e, K.lines());
                                            break;
                                        case "hlines":
                                            t[i].set(e, K.hlines());
                                            break;
                                        case "textmarks":
                                            t[i].set(e, K.textmarks());
                                            break;
                                        case "shapemarks":
                                            t[i].set(e, K.shapemarks());
                                            break;
                                        case "backgrounds":
                                            t[i].set(e, K.backgrounds());
                                            break;
                                        case "polygons":
                                            t[i].set(e, K.polygons());
                                            break;
                                        case "trendchannels":
                                            t[i].set(e, K.trendchannels());
                                            break;
                                        case "hhists":
                                            t[i].set(e, K.hhists());
                                            break;
                                        case "ovp":
                                            t[i].set(e, K.ovp());
                                            break;
                                        case "dwglabels":
                                        case "dwglines":
                                        case "dwgpolylines":
                                        case "dwgboxes":
                                        case "dwgtables":
                                        case "tpoBlockSets":
                                        case "tpoLevels":
                                        case "tpoVolumeRows":
                                        case "tpoSummaryInfo":
                                            t[i].set(e, new Map);
                                            break;
                                        case "dwgtablecells":
                                            t[i].set(e, K.dwgtablecells());
                                            break;
                                        case "dwglinefills":
                                            t[i].set(e, K.dwglinefills());
                                            break;
                                        case "tpos":
                                            t[i].set(e, K.tpos());
                                            break;
                                        case "logs":
                                            t[i].set(e, K.logs());
                                            break;
                                        case "footprints":
                                            t[i].set(e, K.footprints());
                                            break;
                                        case "footprintLevels":
                                            t[i].set(e, K.footprintLevels());
                                            break;
                                        case "em":
                                            t[i].set(e, K.em())
                                    }
                        }
                        t.performance.set("performance", new A(S, V));
                        return t
                    }(e)
                }
            }
            class A {
                changed() {
                    return this._changed
                }
                cleared() {
                    return this._cleared
                }
                forEach(e, t) {
                    this._primitiveById.forEach(i => {
                        e.call(t, i, i, this)
                    })
                }
                has(e) {
                    let t = !1;
                    return this._primitiveById.forEach(i => {
                        t = t || i === e
                    }), t
                }
                get size() {
                    return this._primitiveById.size
                }[Symbol.iterator]() {
                    return this._primitiveById.values()
                }
                entries() {
                    throw new Error("Not implemented")
                }
                keys() {
                    throw new Error("Not implemented")
                }
                union() {
                    throw new Error("Not implemented")
                }
                intersection() {
                    throw new Error("Not implemented")
                }
                difference() {
                    throw new Error("Not implemented")
                }
                symmetricDifference() {
                    throw new Error("Not implemented")
                }
                isSubsetOf() {
                    throw new Error("Not implemented")
                }
                isSupersetOf() {
                    throw new Error("Not implemented")
                }
                isDisjointFrom() {
                    throw new Error("Not implemented")
                }
                values() {
                    return this._primitiveById.values()
                }
                hasId(e) {
                    return this._primitiveById.has(e)
                }
                addData(e, t) {
                    const i = [];
                    e.forEach(e => {
                        this._primitivesDataById.set(e.id, e);
                        const n = this._tryMaterialize(t, e);
                        null !== n && i.push(n)
                    }), i.length > 0 && this._changed.fire({
                        created: i,
                        removed: []
                    })
                }
                deleteById(e) {
                    const t = this._primitiveById.get(e);
                    this._primitiveById.delete(e), this._primitivesDataById.delete(e), void 0 !== t && this._changed.fire({
                        created: [],
                        removed: [t]
                    })
                }
                clear() {
                    this.clearPrimitives()
                }
                clearPrimitives() {
                    this._primitivesDataById.clear(), this._primitiveById.clear(), this._cleared.fire()
                }
                replaceIndexesTo(e) {
                    if (!this._isRematerializationRequiredWithNewIndexes) return;
                    const t = Array.from(this._primitiveById.values());
                    this._primitiveById.clear(), this._primitivesDataById.forEach(this._tryMaterialize.bind(this, e), this);
                    const i = Array.from(this._primitiveById.values());
                    this._changed.fire({
                        created: i,
                        removed: t
                    })
                }
                extract() {
                    const e = new Set(this._primitivesDataById.values());
                    return this.clearPrimitives(), e
                }
                _tryMaterialize(e, t) {
                    const i = this._materializePrimitive(t, e);
                    return null !== i && ((0, n.assert)(!this._primitiveById.has(t.id), "primitive with specified id should not exist"), this._primitiveById.set(t.id, i)), i
                }
                constructor(e, t) {
                    this._primitivesDataById = new Map, this._primitiveById = new Map, this._changed = new o.Delegate, this._cleared = new o.Delegate, this._materializePrimitive = e, this._isRematerializationRequiredWithNewIndexes = t
                }
            }

            function H(e, t) {
                return t ? (0, s.join)(t, e.extract()) : e.extract()
            }

            function F(e) {
                const t = new Map;
                for (const [i, n] of e) t.set(i, H(n, t.get(i)));
                return t
            }

            function X(e) {
                return F((0, s.mapEntriesGenerator)(e))
            }

            function G(e) {
                return F((0, s.nestedMapGenerator)(e))
            }

            function W(e, t, i = []) {
                for (const s of i) {
                    const i = s.styleId,
                        o = t.get(i);
                    (0, n.assert)(void 0 !== o, "Every style used by graphics primitive should be declared in study metainfo"), o.addData(s.data, e)
                }
            }

            function j(e, t, i, s, o = []) {
                for (const r of o) {
                    const o = r.styleId,
                        a = i.get(o);
                    (0, n.assert)(void 0 !== a, "Every style used by graphics primitive should be declared in study metainfo"), r.data.forEach(i => {
                        const n = (0, M.getPrimitiveDataKey)(i, e),
                            o = a.get(n) ? ? s();
                        o.addData([i], t), a.set(n, o)
                    })
                }
            }
            const K = {
                horizlines: () => new A(a.materializeHorizLine, a.containsHorizLineTimePointIndexes),
                vertlines: () => new A(l.materializeVertLine, l.containsVertLineTimePointIndexes),
                lines: () => new A(x.materializeLine, x.containsLineTimePointIndexes),
                hlines: () => new A(f.materializeLevel, f.containsLevelTimePointIndexes),
                textmarks: () => new A(g.materializeTextMark, g.containsTextMarkTimePointIndexes),
                shapemarks: () => new A(I.materializeShapeMark, I.containsShapeMarkTimePointIndexes),
                backgrounds: () => new A(c.materializeBackground, c.containsBackgroundTimePointIndexes),
                polygons: () => new A(d.materializePolygon, d.containsPolygonTimePointIndexes),
                trendchannels: () => new A(w.materializeTrendChannel, w.containsTrendChannelTimePointIndexes),
                hhists: () => new A(r.materializeHHist, r.containsHHistTimePointIndexes),
                ovp: () => new A(D.materializeOvp, D.containsOvpTimePointIndexes),
                dwglines: () => new A(p.materializeDwgLine, p.containsDwgLineTimePointIndexes),
                dwglinefills: () => new A(_.materializeDwgLineFill, _.containsDwgLineFillTimePointIndexes),
                dwglabels: () => new A(u.materializeDwgLabel, u.containsDwgLabelTimePointIndexes),
                dwgtablecells: () => new A(v.materializeDwgTableCell, v.containsDwgTableCellTimePointIndexes),
                dwgpolylines: () => new A(h.materializeDwgPolyline, h.containsDwgPolylineTimePointIndexes),
                dwgboxes: () => new A(m.materializeDwgBox, m.containsDwgBoxTimePointIndexes),
                dwgtables: () => new A(v.materializeDwgTable, v.containsDwgTableTimePointIndexes),
                tpos: () => new A(T.materializeTpo, T.containsTpoTimePointIndexes),
                tpoBlockSets: () => new A(y.materializeTpoBlockSet, y.containsTpoBlockSetTimePointIndexes),
                tpoLevels: () => new A(P.materializeTpoLevelGroup, P.containsTpoLevelGroupTimePointIndexes),
                tpoVolumeRows: () => new A(b.materializeTpoVolumeRow, b.containsTpoVolumeRowTimePointIndexes),
                tpoSummary: () => new A(k.materializeTpoSummary, k.containsTpoSummaryTimePointIndexes),
                logs: () => new A(L, false),
                footprints: () => new A(z.materializeVolumeFootprint, z.containsFootprintTimePointIndexes),
                footprintLevels: () => new A(N.materializeVolumeFootprintPriceLevel, N.containsFootprintPriceLevelTimePointIndexes),
                em: () => new A(C.materializeExpectedMove, C.containsExpectedMoveTimePointIndexes)
            }
        },
        509245(e, t, i) {
            i.d(t, {
                StaticStudyGraphics: () => S,
                emptyStudyGraphics: () => A,
                loadStudyGraphics: () => H,
                saveStudyGraphics: () => X
            });
            var n = i(478243),
                s = i(62663),
                o = i(192107),
                r = i(18463),
                a = i(694135),
                l = i(518483),
                d = i(207733),
                c = i(419107),
                u = i(692833),
                p = i(703767),
                h = i(439303),
                m = i(164747),
                f = i(826419),
                x = i(209279),
                I = i(279111),
                g = i(585083),
                w = i(272007),
                v = i(8231),
                _ = i(399891),
                T = i(877298),
                y = i(723946),
                P = i(766531),
                b = i(370506),
                E = i(859223),
                L = i(584029),
                D = i(567190),
                B = i(644391),
                V = i(133503);
            class S {
                horizlines() {
                    return this._horizlines
                }
                vertlines() {
                    return this._vertlines
                }
                lines() {
                    return this._lines
                }
                hlines() {
                    return this._hlines
                }
                textmarks() {
                    return this._textmarks
                }
                shapemarks() {
                    return this._shapemarks
                }
                backgrounds() {
                    return this._backgrounds
                }
                polygons() {
                    return this._polygons
                }
                trendchannels() {
                    return this._trendchannels
                }
                hhists() {
                    return this._hhists
                }
                ovp() {
                    return this._ovp
                }
                dwglabels() {
                    return this._dwglabels
                }
                dwglines() {
                    return this._dwglines
                }
                dwgpolylines() {
                    return this._dwgpolylines
                }
                dwgboxes() {
                    return this._dwgboxes
                }
                dwgtables() {
                    return this._dwgtables
                }
                dwgtablecells() {
                    return this._dwgtablecells
                }
                dwglinefills() {
                    return this._dwglinefills
                }
                tpos() {
                    return this._tpos
                }
                tpoBlockSets() {
                    return this._tpoBlockSets
                }
                tpoLevels(e) {
                    return this._tpoLevelGroups
                }
                tpoVolumeRows(e) {
                    return this._tpoVolumeRows
                }
                tpoSummaryInfo(e) {
                    return this._tpoSummaryInfo
                }
                logs() {
                    return this._logs
                }
                performance() {
                    return this._performance
                }
                footprints() {
                    return this._footprints
                }
                footprintLevels() {
                    return this._footprintLevels
                }
                em() {
                    return this._em
                }
                hhistsByTimePointIndex() {
                    return this._hhistsByTimePointIndex
                }
                constructor(e, t) {
                    if (this._indexes = [], this._horizlines = new Map, this._vertlines = new Map, this._lines = new Map, this._hlines = new Map, this._textmarks = new Map, this._shapemarks = new Map, this._backgrounds = new Map, this._polygons = new Map, this._trendchannels = new Map, this._hhists = new Map, this._ovp = new Map, this._dwglabels = new Map, this._dwglines = new Map, this._dwgpolylines = new Map, this._dwgboxes = new Map, this._dwgtables = new Map, this._dwgtablecells = new Map, this._dwglinefills = new Map, this._tpos = new Map, this._tpoBlockSets = new Map, this._tpoLevelGroups = new Map, this._tpoVolumeRows = new Map, this._tpoSummaryInfo = new Map, this._logs = new Map, this._performance = new Map, this._footprints = new Map, this._footprintLevels = new Map, this._em = new Map, "data" === e) {
                        const e = t;
                        this._indexes = e.indexes, this._vertlines = z(e.vertlines, this._indexes, r.materializeVertLine), this._horizlines = z(e.horizlines, this._indexes, o.materializeHorizLine), this._polygons = z(e.polygons, this._indexes, l.materializePolygon), this._hhists = z(e.hhists, this._indexes, a.materializeHHist), this._backgrounds = z(e.backgrounds, this._indexes, d.materializeBackground), this._ovp = z(e.ovp, this._indexes, E.materializeOvp), this._lines = z(e.lines, this._indexes, u.materializeLine), this._hlines = z(e.hlines, this._indexes, c.materializeLevel), this._textmarks = z(e.textmarks, this._indexes, h.materializeTextMark), this._shapemarks = z(e.shapemarks, this._indexes, p.materializeShapeMark), this._trendchannels = z(e.trendchannels, this._indexes, m.materializeTrendChannel), this._dwglabels = N("dwglabels", e.dwglabels, this._indexes, f.materializeDwgLabel), this._dwglines = N("dwglines", e.dwglines, this._indexes, x.materializeDwgLine), this._dwgpolylines = N("dwgpolylines", e.dwgpolylines, this._indexes, I.materializeDwgPolyline), this._dwgboxes = N("dwgboxes", e.dwgboxes, this._indexes, g.materializeDwgBox), this._dwgtables = N("dwgtables", e.dwgtables, this._indexes, w.materializeDwgTable), this._dwgtablecells = z(e.dwgtablecells, this._indexes, w.materializeDwgTableCell), this._dwglinefills = z(e.dwglinefills, this._indexes, v.materializeDwgLineFill), this._tpos = z(e.tpos, this._indexes, _.materializeTpo), this._tpoBlockSets = N("tpoBlockSets", e.tpoBlockSets, this._indexes, T.materializeTpoBlockSet), this._tpoVolumeRows = N("tpoVolumeRows", e.tpoVolumeRows, this._indexes, P.materializeTpoVolumeRow), this._tpoSummaryInfo = N("tpoSummaryInfo", e.tpoSummaryInfo, this._indexes, b.materializeTpoSummary), this._tpoLevelGroups = N("tpoLevels", e.tpoLevels, this._indexes, y.materializeTpoLevelGroup), this._footprints = z(e.footprints, this._indexes, L.materializeVolumeFootprint), this._footprintLevels = z(e.footprintLevels, this._indexes, D.materializeVolumeFootprintPriceLevel), this._em = z(e.em, this._indexes, B.materializeExpectedMove)
                    } else if ("state" === e) {
                        const e = t;
                        this._indexes = e.indexes || [],
                            this._vertlines = k(e.vertlines, this._indexes, r.materializeVertLine), this._horizlines = k(e.horizlines, this._indexes, o.materializeHorizLine), this._polygons = k(e.polygons, this._indexes, l.materializePolygon), this._hhists = k(e.hhists, this._indexes, a.materializeHHist), this._backgrounds = k(e.backgrounds, this._indexes, d.materializeBackground), this._ovp = k(e.ovp, this._indexes, E.materializeOvp), this._lines = k(e.lines, this._indexes, u.materializeLine), this._hlines = k(e.hlines, this._indexes, c.materializeLevel), this._textmarks = k(e.textmarks, this._indexes, h.materializeTextMark), this._shapemarks = k(e.shapemarks, this._indexes, p.materializeShapeMark), this._trendchannels = k(e.trendchannels, this._indexes, m.materializeTrendChannel), this._dwglabels = C("dwglabels", e.dwglabels, this._indexes, f.materializeDwgLabel), this._dwglines = C("dwglines", e.dwglines, this._indexes, x.materializeDwgLine), this._dwgpolylines = C("dwgpolylines", e.dwgpolylines, this._indexes, I.materializeDwgPolyline), this._dwgboxes = C("dwgboxes", e.dwgboxes, this._indexes, g.materializeDwgBox), this._dwgtables = C("dwgtables", e.dwgtables, this._indexes, w.materializeDwgTable), this._dwgtablecells = k(e.dwgtablecells, this._indexes, w.materializeDwgTableCell), this._dwglinefills = k(e.dwglinefills, this._indexes, v.materializeDwgLineFill), this._tpos = k(e.tpos, this._indexes, _.materializeTpo), this._tpoBlockSets = C("tpoBlockSets", e.tpoBlockSets, this._indexes, T.materializeTpoBlockSet), this._tpoVolumeRows = C("tpoVolumeRows", e.tpoVolumeRows, this._indexes, P.materializeTpoVolumeRow), this._tpoSummaryInfo = C("tpoSummaryInfo", e.tpoSummaryInfo, this._indexes, b.materializeTpoSummary), this._tpoLevelGroups = C("tpoLevels", e.tpoLevels, this._indexes, y.materializeTpoLevelGroup), this._footprints = k(e.footprints, this._indexes, L.materializeVolumeFootprint), this._footprintLevels = k(e.footprintLevels, this._indexes, D.materializeVolumeFootprintPriceLevel), this._em = k(e.em, this._indexes, B.materializeExpectedMove)
                    }
                    this._hhistsByTimePointIndex = (0, V.splitHHistsByTimePointIndex)(this._hhists)
                }
            }

            function z(e, t, i) {
                return new Map(Array.from(e.entries()).map(e => [e[0], new Set(Array.from(e[1]).map(e => i(e, t)).filter(n.notNull))]))
            }

            function N(e, t, i, s) {
                const o = t => {
                    const i = new Map;
                    return t.forEach(t => {
                        const n = (0, V.getPrimitiveKey)(t, e),
                            s = i.get(n) ? ? new Set;
                        s.add(t), i.set(n, s)
                    }), i
                };
                return new Map(Array.from(t.entries()).map(e => [e[0], o(Array.from(e[1]).map(e => s(e, i)).filter(n.notNull))]))
            }

            function k(e, t, i) {
                const n = new Map;
                if (void 0 === e) return n;
                for (const s of e) {
                    const e = s.styleId,
                        o = n.get(e) || new Set;
                    s.data.forEach(e => {
                        const n = i(e, t);
                        null !== n && o.add(n)
                    }), n.set(e, o)
                }
                return n
            }

            function C(e, t, i, s) {
                const o = t => {
                    const i = new Map;
                    return t.forEach(t => {
                        const n = (0, V.getPrimitiveKey)(t, e),
                            s = i.get(n) ? ? new Set;
                        s.add(t), i.set(n, s)
                    }), i
                };
                return new Map((t ? ? []).map(e => [e.styleId, o(e.data.map(e => s(e, i)).filter(n.notNull))]))
            }

            function M(e, t, i) {
                let n = null;
                for (const i of e) i.styleId === t && (n = i);
                null === n && (n = {
                    styleId: t,
                    data: []
                }, e.push(n)), n.data.push(i)
            }

            function O(e, t, i, n, s, o) {
                const r = [];
                return e.forEach((e, a) => {
                    e.forEach(e => {
                        (null === s || n(e, s)) && M(r, a, o(e, t(e), i))
                    })
                }), r.length > 0 ? r : void 0
            }

            function R(e, t, i, n, s, o) {
                const r = [];
                return e.forEach((e, a) => {
                    e.forEach(e => {
                        e.forEach(e => {
                            (null === s || n(e, s)) && M(r, a, o(e, t(e), i))
                        })
                    })
                }), r.length > 0 ? r : void 0
            }

            function A() {
                return new S
            }

            function H(e) {
                return new S("state", e)
            }

            function F(e, t) {
                return !0
            }

            function X(e, t) {
                const i = function(e) {
                        const t = new Set,
                            i = e => {
                                null != e && t.add(e)
                            };
                        e.horizlines().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.startIndex ? ? s.INVALID_TIME_POINT_INDEX), t.add(e.endIndex)
                            })
                        }), e.vertlines().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.index)
                            })
                        }), e.lines().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.startIndex), t.add(e.endIndex)
                            })
                        }), e.textmarks().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.time)
                            })
                        }), e.shapemarks().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.time)
                            })
                        }), e.backgrounds().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(null !== e.start ? e.start : s.INVALID_TIME_POINT_INDEX), t.add(e.stop)
                            })
                        }), e.polygons().forEach((e, i) => {
                            e.forEach(e => {
                                e.points.forEach(e => {
                                    t.add(e.index)
                                })
                            })
                        }), e.trendchannels().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.startIndex), t.add(e.endIndex)
                            })
                        }), e.hhists().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.firstBarTime ? ? s.INVALID_TIME_POINT_INDEX), t.add(e.lastBarTime)
                            })
                        }), e.ovp().forEach((e, i) => {
                            e.forEach(e => {
                                t.add(e.time)
                            })
                        }), e.dwglabels().forEach(e => {
                            e.forEach(e => {
                                e.forEach(e => {
                                    t.add(e.x)
                                })
                            })
                        }), e.dwglines().forEach(e => {
                            e.forEach(e => {
                                e.forEach(e => {
                                    t.add(e.x1 ? ? s.INVALID_TIME_POINT_INDEX), t.add(e.x2 ? ? s.INVALID_TIME_POINT_INDEX)
                                })
                            })
                        }), e.dwgpolylines().forEach(e => {
                            e.forEach(e => {
                                e.forEach(e => {
                                    for (const i of e.points) t.add(i.x ? ? s.INVALID_TIME_POINT_INDEX)
                                })
                            })
                        }), e.dwgboxes().forEach(e => {
                            e.forEach(e => {
                                e.forEach(e => {
                                    t.add(e.left ? ? s.INVALID_TIME_POINT_INDEX), t.add(e.right ? ? s.INVALID_TIME_POINT_INDEX)
                                })
                            })
                        }), e.tpos().forEach(e => {
                            e.forEach(e => {
                                t.add(e.firstBarTime), t.add(e.lastBarTime)
                            })
                        }), e.tpoLevels().forEach(e => {
                            e.forEach(e => {
                                e.forEach(e => {
                                    i(e.poorHighExtendTo), i(e.poorLowExtendTo), i(e.tpoPocExtendTo), i(e.tpoValExtendTo), i(e.tpoVahExtendTo), i(e.volumePocExtendTo), i(e.volumeValExtendTo), i(e.volumeVahExtendTo), (e.singleprints ? ? []).map(e => e.extendTo).map(i)
                                })
                            })
                        }), e.footprints().forEach(e => {
                            e.forEach(e => {
                                t.add(e.index)
                            })
                        }), e.footprintLevels().forEach(e => {
                            e.forEach(e => {
                                t.add(e.startIndex), i(e.extendTo)
                            })
                        }), e.em().forEach(e => {
                            e.forEach(e => {
                                t.add(e.time)
                            })
                        });
                        const n = Array.from(t);
                        return n.sort((e, t) => e - t), n
                    }(e),
                    V = {
                        indexes: i
                    };
                let S = 0;
                const z = () => ++S,
                    N = e => e.id;
                V.vertlines = O(e.vertlines(), z, i, r.isVertLineInBarsRange, t, r.dematerializeVertLine), V.horizlines = O(e.horizlines(), z, i, o.isHorizLineInBarsRange, t, o.dematerializeHorizLine), V.polygons = O(e.polygons(), z, i, l.isPolygonInBarsRange, t, l.dematerializePolygon), V.hhists = O(e.hhists(), z, i, a.isHHistInBarsRange, t, a.dematerializeHHist), V.backgrounds = O(e.backgrounds(), z, i, d.isBackgroundInBarsRange, t, d.dematerializeBackground); {
                    V.ovp = O(e.ovp(), z, i, E.isOvpInRange, t, E.dematerializeOvp), V.lines = O(e.lines(), z, i, u.isLineInBarsRange, t, u.dematerializeLine), V.hlines = O(e.hlines(), z, i, F, t, c.dematerializeLevel), V.textmarks = O(e.textmarks(), z, i, h.isTextMarkInBarsRange, t, h.dematerializeTextMark), V.shapemarks = O(e.shapemarks(), z, i, p.isShapeMarkInBarsRange, t, p.dematerializeShapeMark),
                        V.trendchannels = O(e.trendchannels(), z, i, m.isTrendChannelInBarsRange, t, m.dematerializeTrendChannel), V.dwglabels = R(e.dwglabels(), z, i, f.isDwgLabelInBarsRange, t, f.dematerializeDwgLabel), V.dwglines = R(e.dwglines(), N, i, x.isDwgLineInBarsRange, t, x.dematerializeDwgLine), V.dwgpolylines = R(e.dwgpolylines(), N, i, I.isDwgPolylineInBarsRange, t, I.dematerializeDwgPolyline), V.dwgboxes = R(e.dwgboxes(), z, i, g.isDwgBoxInBarsRange, t, g.dematerializeDwgBox), V.dwgtables = R(e.dwgtables(), N, i, F, t, w.dematerializeDwgTable), V.dwgtablecells = O(e.dwgtablecells(), z, i, F, t, w.dematerializeDwgTableCell), V.dwglinefills = O(e.dwglinefills(), z, i, F, t, v.dematerializeDwgLineFill);
                    const s = new Map(Array.from(e.tpos().get("tpo") ? .values() ? ? []).map(e => [e.id, e])),
                        o = e => s.get(e),
                        r = R(e.tpoBlockSets(), z, i, T.isTpoBlockSetInBarsRange.bind(null, o), t, T.dematerializeTpoBlockSet);
                    V.tpoLevels = R(e.tpoLevels(), z, i, y.isTpoLevelInBarsRange.bind(null, o), t, y.dematerializeTpoLevelGroup), V.tpoVolumeRows = R(e.tpoVolumeRows(), z, i, P.isTpoVolumeRowsInBarsRange.bind(null, o), t, P.dematerializeTpoVolumeRow), V.tpoSummaryInfo = R(e.tpoSummaryInfo(), z, i, b.isTpoSummaryInBarsRange.bind(null, o), t, b.dematerializeTpoSummary);
                    const a = [r ? .[0].data, V.tpoLevels ? .[0].data, V.tpoVolumeRows ? .[0].data].filter(n.notUndefined).reduce((e, t) => e.concat(t.map(e => e.tpoId)), []),
                        l = new Set(a);
                    V.tpos = O(e.tpos(), N, i, e => l.has(e.id), t, _.dematerializeTpo), V.tpoBlockSets = R(e.tpoBlockSets(), z, i, e => l.has(e.tpoId), t, T.dematerializeTpoBlockSet), V.footprints = O(e.footprints(), z, i, L.isVolumeFootprintInBarsRange, t, L.dematerializeVolumeFootprint), V.footprintLevels = O(e.footprintLevels(), z, i, D.isVolumeFootprintPriceLevelInBarsRange, t, D.dematerializeVolumeFootprintPriceLevel), V.em = O(e.em(), z, i, F, t, B.dematerializeExpectedMove)
                }
                return V
            }
        },
        305919(e, t, i) {
            i.r(t), i.d(t, {
                applyDefaultColorsToPropsState: () => C,
                blacklistedProperties: () => O,
                prepareStudyProperties: () => M,
                prepareStudyPropertiesForLoadChart: () => L,
                prepareStudyPropsStateForLoadChart: () => D,
                studyGeneralPropsState: () => S,
                studyPropsExcludeDefaultsKeys: () => R
            });
            var n = i(601969),
                s = i(478243),
                o = i(48580),
                r = i(238182),
                a = i(953716),
                l = i(585503),
                d = i(683437),
                c = i(868573),
                u = i(210095),
                p = i(775812),
                h = i(268372),
                m = i(711740),
                f = i(110464),
                x = i(654272),
                I = i(141096);

            function g(e) {
                return e._serverMetaInfoVersion ? ? r.StudyMetaInfo.versionOf(e)
            }
            const w = (0, o.getLogger)("Chart.Study"),
                v = (0, a.getHexColorByName)("color-tv-blue-500"),
                _ = (0, a.getHexColorByName)("color-tv-blue-500"),
                T = (0, a.getHexColorByName)("color-tv-blue-500"),
                y = (0, a.getHexColorByName)("color-tv-blue-500"),
                P = (0, a.getHexColorByName)("color-cold-gray-500"),
                b = (0, a.getHexColorByName)("color-tv-blue-500"),
                E = (0, a.getHexColorByName)("color-tv-blue-500");

            function L(e, t, i, n, s, o) {
                return function(e, t, i, n, s, o, r) {
                    const a = D(e, t, i, n, o);
                    return A(t || e, s, a, r, !0)
                }(e, t, i, n, r.StudyMetaInfo.getStudyPropertyRootName(e), s, o)
            }

            function D(e, t, i, o, a) {
                e.version && i.version && e.version !== i.version && w.logWarn("Serialized metaInfo version " + e.version + " is not equal to the saved state version " + i.version);
                const l = t || e,
                    c = (0,
                        s.clone)(l.defaults) ? ? {},
                    u = r.StudyMetaInfo.getStudyPropertyRootName(l),
                    p = r.StudyMetaInfo.getStudyPropertyRootName(e);
                let h = S();
                return (0, n.default)(h, V(e)), t && (0, n.default)(h, V(t)), (0, n.default)(h, (0, s.clone)(e.defaults)), (0, n.default)(h, c), (0, n.default)(h, (0, d.studyFactoryDefaults)(u)), (0, n.default)(h, (0, d.studyFactoryDefaults)(p)), (0, n.default)(h, z(l, o, u)), (0, n.default)(h, z(e, o, p)), t && function(e, t) {
                    return e.isPine() && t.isPine() && g(t) > g(e)
                }(e, t) ? function(e, t, i, s) {
                    const o = t.inputs ? ? {},
                        r = {};
                    for (const e of i.inputs) r[(0, x.getStudyInputName)(e) || e.id] = o[e.id];
                    const a = (0, I.remapStudyInputsByName)(s.inputs, s.defaults.inputs, {
                        inputsInfoList: i.inputs,
                        inputDefaults: i.defaults.inputs,
                        valuesByName: r
                    });
                    (0, n.default)(e, { ...t,
                        inputs: void 0
                    }), Object.assign(e.inputs, a);
                    for (const t of f.rangeDependentStudyInputNamesList) t in o && (e.inputs[t] = o[t])
                }(h, i, e, t) : (0, n.default)(h, i), C(h, l), h = o.updateStudyState(h, e, t), void 0 !== a && t && (h = a(i, h, e, t)), r.StudyMetaInfo.versionOf(l) >= 1 && (0, n.default)(h, N(c, h)), h
            }

            function B() {
                return {
                    display: h.StudyPlotDisplayTarget.All,
                    color: v,
                    linestyle: l.LINESTYLE_SOLID,
                    linewidth: 2,
                    plottype: h.LineStudyPlotStyle.Line,
                    trackPrice: !1
                }
            }

            function V(e) {
                const t = {};
                if (e.plots)
                    for (let i = 0; i < e.plots.length; i++) {
                        const n = e.plots[i],
                            o = n.id;
                        if ((0, h.isColorerPlot)(n)) continue;
                        const r = B();
                        (0, h.isBarColorerPlot)(n) && (r.transparency = 0), r.plottype = n.type, r.title = o, t[o] = (0, s.clone)(r)
                    }
                return {
                    styles: t
                }
            }

            function S() {
                const e = (0, s.clone)((0, d.studyDefaults)("study"));
                return e.intervalsVisibilities = (0, s.clone)(u.intervalsVisibilitiesDefaults), e
            }

            function z(e, t, i) {
                let n = (0, s.clone)((0, d.studyDefaults)(i, t));
                return "Overlay" !== e.shortId && "Compare" !== e.shortId || (n.currencyId = null, n.unitId = null), e.isTVScript && e.TVScriptSourceCode !== n.TVScriptSourceCode && (n = (0, s.clone)((0, d.studyFactoryDefaults)(i))), n
            }

            function N(e, t) {
                const i = {};
                return c.StudyVersioning.mergeInputsObjPart(i, e.inputs ? ? {}), c.StudyVersioning.mergeInputsObjPart(i, t.inputs), {
                    inputs: i
                }
            }

            function k(e, t, i, o) {
                if (r.StudyMetaInfo.versionOf(e) < 1) throw new Error("This function cannot work with metainfo of the old format version. Required format version >= 1");
                const a = r.StudyMetaInfo.getStudyPropertyRootName(e),
                    l = (0, s.clone)(e.defaults),
                    c = (0, d.studyFactoryDefaults)(a),
                    u = S();
                if ((0, n.default)(u, V(e)), (0, n.default)(u, l), (0, n.default)(u, c), (0, n.default)(u, z(e, o, a)), (0, n.default)(u, t), (0, n.default)(u, N(l, u)), C(u, e), null !== i) {
                    const t = i.model().studiesColorRotatorFactory().getColorRotator(e);
                    null !== t && ("Overlay@tv-basicstudies" === e.id ? u.lineStyle.color = t.getColor(u.lineStyle.color, c.lineStyle.color === u.lineStyle.color) : (0, n.default)(u, function(e, t) {
                        for (const i of Object.keys(e.styles)) {
                            const n = e.styles[i];
                            if ((0, s.isObject)(n) && "color" in n) {
                                const e = n.color;
                                n.color = t.getColor(e)
                            }
                        }
                        return e
                    }(u, t)))
                }
                return o.updateStudyInputsIfNeeded(u, u.version ? ? e.version, e), u
            }

            function C(e, t) {
                if (t.plots && e.styles)
                    for (let i = 0; i < t.plots.length; i++) {
                        const n = t.plots[i],
                            s = n.id;
                        if ((0, h.isLinePlot)(n)) {
                            const t = e.styles[s];
                            t && null === t.color && (t.color = v)
                        } else if ((0, h.isShapesPlot)(n)) {
                            const t = e.styles[s];
                            t && (null === t.color && (t.color = _), null === t.textColor && (t.textColor = y))
                        } else if ((0, h.isCharsPlot)(n)) {
                            const t = e.styles[s];
                            t && (null === t.color && (t.color = b), null === t.textColor && (t.textColor = E))
                        } else if ((0, h.isOhlcPlot)(n)) {
                            const t = e.ohlcPlots ? .[n.target];
                            t && null === t.color && (t.color = T)
                        }
                    }
                if (e.bands)
                    for (let t = 0; t < e.bands.length; ++t) {
                        const i = e.bands[t];
                        null === i.color && (i.color = P)
                    }
            }

            function M(e, t, i, n, o) {
                return function(e, t, i, n, o, a) {
                    const l = k(e, t, i, n),
                        d = r.StudyMetaInfo.getSourceInputIds(e);
                    return d.forEach((e, t) => {
                        const i = l.inputs[e];
                        t < a.length ? l.inputs[e] = `${a[t].id()}$0` : (0, s.isString)(i) && i.includes("$") && (l.inputs[e] = "close")
                    }), A(e, o, l)
                }(e, t, i, n, r.StudyMetaInfo.getStudyPropertyRootName(e), o)
            }
            const O = ["id", "description", "description_localized", "shortDescription", "_metainfoVersion", "is_price_study", "is_hidden_study", "priceScale", "fullId", "shortId", "scriptIdPart", "packageId", "productId", "isTVScriptStub", "defaults", "symbolSource", "historyCalculationMayChange", "format", "linkedToSeries", "isTVLibrary", "docs", "exports", "exportTypes", "extra", "usesPrivateLib", "financialPeriod", "groupingKey", "pine", "isRGB", "isTVScript", "TVScriptMetaInfoExprs", "usePlotsZOrder", "isTVScriptStrategy", "TVScriptSourceCode", "lookaheadFutureData", "hasAlertFunction", "defaultStrategyAlertMessage", "tags", "canBeChild", "canNotBeChild", "_serverMetaInfoVersion", "warnings"];

            function R(e) {
                const t = ["visible", "precision", "minTick", "intervalsVisibilities", "inputs.first_visible_bar_time", "inputs.last_visible_bar_time", "inputs.subscribeRealtime"];
                for (let i = 0; i < e.inputs.length; ++i) {
                    const n = e.inputs[i];
                    n.isHidden && (t.push(`inputs.${i}`), t.push(`inputs.${n.id}`))
                }
                return t
            }

            function A(e, t, i, n, s) {
                for (const e of O) delete i[e];
                const o = new m.StudyDefaultProperty({
                    defaultName: t,
                    state: i,
                    excludedDefaultsKeys: R(e),
                    excludedStateKeys: ["version"],
                    theme: n
                });
                o.removeProperty("intervalsVisibilities"), o.addChild("intervalsVisibilities", new p.IntervalsVisibilitiesProperty(i && i.intervalsVisibilities)), "PivotPointsStandard@tv-basicstudies" !== e.id && "PivotPointsHighLow@tv-basicstudies" !== e.id || !o.hasChild("font") || o.removeProperty("font");
                const a = r.StudyMetaInfo.versionOf(e);
                return o.hasChild("version") ? o.childs().version ? .setValue(a) : o.addProperty("version", a), e.TVScriptMetaInfoExprs && !s && o.addProperty("patchMetaInfoDefaults", !0), o
            }
        },
        711740(e, t, i) {
            i.d(t, {
                StudyDefaultProperty: () => p,
                createStudyDefaultsState: () => u
            });
            var n = i(203681),
                s = i(601969),
                o = i(48580),
                r = i(706167),
                a = i(447293),
                l = i(683437);
            const d = (0, o.getLogger)("Chart.StudyDefaultProperty"),
                c = new Set(r.lineStudies.values());

            function u(e, t, i, o) {
                t.startsWith("study_") || c.has(t) || d.logError('createStudyDefaultsState: default name should start with "study_"');
                const r = (0, n.default)((0, l.studyFactoryDefaults)("study")),
                    u = (0, n.default)((e ? l.studyDefaults : l.studyFactoryDefaults)(t, o));
                return u.inputs && delete u.inputs.symbol, (0, a.cleanUpStateKeys)(u, i), (0, s.default)(r, u), r
            }
            class p extends a.DefaultProperty {
                _userSettingsState() {
                    return u(!0, this._defaultName, [])
                }
                constructor(e) {
                    const t = e.factoryDefaultsSupplier ? ? u.bind(null, !1, e.defaultName, []);
                    super({ ...e,
                        factoryDefaultsSupplier: t
                    })
                }
            }
        },
        141096(e, t, i) {
            i.d(t, {
                remapStudyInputsByName: () => o
            });
            var n = i(654272),
                s = i(110464);

            function o(e, t, i) {
                const o = {};
                for (const r of e) {
                    if (r.isHidden && !r.migrate) continue;
                    const e = (0, n.getStudyInputName)(r) || r.id,
                        a = i.inputsInfoList.find(t => ((0, n.getStudyInputName)(t) || t.id) === e);
                    if (void 0 === a || a.isHidden && !a.migrate) continue;
                    const l = i.valuesByName[e];
                    if (void 0 === l) continue;
                    if (a.type !== r.type) continue;
                    if ((i.inputDefaults && i.inputDefaults[a.id]) === (t && t[r.id])) {
                        if ((0, s.isStudyInputOptionsInfo)(r)) {
                            if (!(0, s.isStudyInputOptionsInfo)(a)) continue;
                            if (-1 === r.options.indexOf(l)) continue
                        }
                        if (r.type === s.StudyInputType.Integer || r.type === s.StudyInputType.Float || r.type === s.StudyInputType.Price || r.type === s.StudyInputType.Time) {
                            if (void 0 !== r.max && l > r.max) continue;
                            if (void 0 !== r.min && l < r.min) continue
                        }
                        o[r.id] = l
                    }
                }
                return o
            }
        },
        654272(e, t, i) {
            i.d(t, {
                getStudyInputName: () => o,
                isScriptlibRejectReason: () => r
            });
            var n = i(880115),
                s = i(304221);

            function o(e) {
                const {
                    name: t,
                    group: i
                } = e;
                return t.length > 0 ? `${i?`${i}.`:""}${t}` : void 0
            }

            function r(e) {
                return !(e instanceof Error) && (0, n.default)(e) && "errors" in e && Array.isArray(e.errors) && e.errors.length > 0 && (0, n.default)(e.errors[0]) && "message" in e.errors[0] && (0, s.default)(e.errors[0].message)
            }
        },
        207733(e, t, i) {
            i.d(t, {
                containsBackgroundTimePointIndexes: () => r,
                dematerializeBackground: () => l,
                isBackgroundInBarsRange: () => d,
                materializeBackground: () => a
            });
            var n = i(826408),
                s = i(62663),
                o = i(528913);
            const r = !0;

            function a(e, t) {
                if (e.start >= t.length || e.stop >= t.length) return null;
                const i = t[e.start],
                    o = t[e.stop];
                return o === s.INVALID_TIME_POINT_INDEX ? null : ((0, n.assert)(i === s.INVALID_TIME_POINT_INDEX || i <= o, "start should not exceed stop"), {
                    start: i === s.INVALID_TIME_POINT_INDEX ? null : i,
                    stop: o
                })
            }

            function l(e, t, i) {
                return {
                    id: t,
                    start: (0, o.ensureTimePointIndexIndex)(i.indexOf(null !== e.start ? e.start : s.INVALID_TIME_POINT_INDEX)),
                    stop: (0, o.ensureTimePointIndexIndex)(i.indexOf(e.stop))
                }
            }

            function d(e, t) {
                if (null === e.start) return t.firstBar() <= e.stop;
                const i = Math.min(e.start, e.stop),
                    n = Math.max(e.start, e.stop);
                return t.contains(i) || t.contains(n) || i < t.firstBar() && n > t.lastBar()
            }
        },
        585083(e, t, i) {
            i.d(t, {
                containsDwgBoxTimePointIndexes: () => a,
                dematerializeDwgBox: () => d,
                isDwgBoxInBarsRange: () => c,
                materializeDwgBox: () => l
            });
            var n = i(62663),
                s = i(528913),
                o = i(193004),
                r = i(461698);
            const a = !0;

            function l(e, t) {
                if (e.x1 >= t.length || e.x2 >= t.length || null === e.y1 || null === e.y2) return null;
                let i = t[e.x1],
                    s = t[e.x2];
                return i === n.INVALID_TIME_POINT_INDEX && (i = null), s === n.INVALID_TIME_POINT_INDEX && (s = null), {
                    left: i,
                    right: s,
                    top: e.y1,
                    bottom: e.y2,
                    borderColorIndex: e.c,
                    backgroundColorIndex: e.bc,
                    extend: e.ex,
                    borderStyle: e.st,
                    borderWidth: e.w,
                    text: e.t,
                    textFormatting: e.tfrm ? ? r.DwgTextFormattingType.None,
                    wordWrap: e.tw,
                    horizontalTextAlignment: e.tha,
                    verticalTextAlignment: e.tva,
                    fontSize: e.ts,
                    textColorIndex: e.tc ? ? null,
                    fontType: e.tf ? ? null,
                    forceOverlay: e.fo
                }
            }

            function d(e, t, i) {
                return {
                    id: t,
                    x1: (0, s.ensureTimePointIndexIndex)(i.indexOf(e.left ? ? n.INVALID_TIME_POINT_INDEX)),
                    x2: (0, s.ensureTimePointIndexIndex)(i.indexOf(e.right ? ? n.INVALID_TIME_POINT_INDEX)),
                    y1: e.top,
                    y2: e.bottom,
                    c: e.borderColorIndex,
                    bc: e.backgroundColorIndex,
                    ex: e.extend,
                    st: e.borderStyle,
                    w: e.borderWidth,
                    t: e.text,
                    tw: e.wordWrap,
                    tha: e.horizontalTextAlignment,
                    tva: e.verticalTextAlignment,
                    tfrm: e.textFormatting,
                    ts: e.fontSize,
                    tf: e.fontType ? ? void 0,
                    tc: e.textColorIndex,
                    fo: e.forceOverlay
                }
            }

            function c(e, t) {
                const i = e.extend;
                if (i === o.DwgExtend.Both) return null === e.left || null === e.right;
                if (null === e.left || null === e.right) return null !== e.right ? e.right <= t.lastBar() && i === o.DwgExtend.Right : null !== e.left && (e.left >= t.firstBar() && i === o.DwgExtend.Left);
                const n = Math.min(e.left, e.right),
                    s = Math.max(e.left, e.right);
                if (t.contains(n) || t.contains(s) || n < t.firstBar() && s > t.lastBar()) return !0;
                const r = e.left < e.right ? e.extend === o.DwgExtend.Left : e.extend === o.DwgExtend.Right,
                    a = e.left < e.right ? e.extend === o.DwgExtend.Right : e.extend === o.DwgExtend.Left;
                return s < t.firstBar() && a || n > t.lastBar() && r
            }
        },
        826419(e, t, i) {
            i.d(t, {
                containsDwgLabelTimePointIndexes: () => a,
                dematerializeDwgLabel: () => d,
                isDwgLabelInBarsRange: () => c,
                materializeDwgLabel: () => l
            });
            var n = i(62663),
                s = i(528913),
                o = i(820742),
                r = i(461698);
            const a = !0;

            function l(e, t) {
                if (e.x >= t.length) return null;
                const i = t[e.x];
                return i === n.INVALID_TIME_POINT_INDEX ? null : {
                    x: i,
                    y: e.y,
                    yloc: e.yl,
                    text: e.t,
                    style: e.st,
                    size: e.sz,
                    colorIndex: e.ci,
                    textColorIndex: e.tci,
                    textAlign: e.ta || o.DwgLabelTextAlign.Center,
                    tooltip: e.tt || "",
                    fontType: e.tf ? ? null,
                    forceOverlay: e.fo,
                    textFormatting: e.tfrm ? ? r.DwgTextFormattingType.None
                }
            }

            function d(e, t, i) {
                return {
                    id: t,
                    x: (0, s.ensureTimePointIndexIndex)(i.indexOf(e.x)),
                    y: e.y,
                    yl: e.yloc,
                    t: e.text,
                    st: e.style,
                    sz: e.size,
                    ci: e.colorIndex,
                    tci: e.textColorIndex,
                    ta: e.textAlign,
                    tt: e.tooltip,
                    tf: e.fontType ? ? void 0,
                    fo: e.forceOverlay,
                    tfrm: e.textFormatting
                }
            }

            function c(e, t) {
                return t.contains(e.x)
            }
        },
        8231(e, t, i) {
            i.d(t, {
                containsDwgLineFillTimePointIndexes: () => n,
                dematerializeDwgLineFill: () => o,
                materializeDwgLineFill: () => s
            });
            const n = !1;

            function s(e) {
                return {
                    id: e.id,
                    line1: e.line1,
                    line2: e.line2,
                    colorIndex: e.ci
                }
            }

            function o(e, t) {
                return {
                    id: t,
                    line1: e.line1,
                    line2: e.line2,
                    ci: e.colorIndex
                }
            }
        },
        209279(e, t, i) {
            i.d(t, {
                containsDwgLineTimePointIndexes: () => r,
                dematerializeDwgLine: () => l,
                isDwgLineInBarsRange: () => d,
                materializeDwgLine: () => a
            });
            var n = i(62663),
                s = i(528913),
                o = i(193004);
            const r = !0;

            function a(e, t) {
                if (e.x1 >= t.length || e.x2 >= t.length || null === e.y1 || null === e.y2) return null;
                let i = t[e.x1],
                    s = t[e.x2];
                return i === n.INVALID_TIME_POINT_INDEX && (i = null), s === n.INVALID_TIME_POINT_INDEX && (s = null), null !== i && null !== s || e.y1 === e.y2 ? {
                    id: e.id,
                    x1: i,
                    y1: e.y1,
                    x2: s,
                    y2: e.y2,
                    style: e.st,
                    extend: e.ex,
                    width: e.w,
                    colorIndex: e.ci,
                    forceOverlay: e.fo
                } : null
            }

            function l(e, t, i) {
                const o = (0, s.ensureTimePointIndexIndex)(i.indexOf(e.x1 ? ? n.INVALID_TIME_POINT_INDEX)),
                    r = (0, s.ensureTimePointIndexIndex)(i.indexOf(e.x2 ? ? n.INVALID_TIME_POINT_INDEX));
                return {
                    id: t,
                    x1: o,
                    y1: e.y1,
                    x2: r,
                    y2: e.y2,
                    st: e.style,
                    ex: e.extend,
                    w: e.width,
                    ci: e.colorIndex,
                    fo: e.forceOverlay
                }
            }

            function d(e, t) {
                const i = e.extend;
                if (i === o.DwgExtend.Both) return !0;
                if (null === e.x1 || null === e.x2) return null !== e.x2 ? e.x2 <= t.lastBar() && i === o.DwgExtend.Right : null !== e.x1 && (e.x1 >= t.firstBar() && i === o.DwgExtend.Left);
                const n = Math.min(e.x1, e.x2),
                    s = Math.max(e.x1, e.x2);
                if (t.contains(n) || t.contains(s) || n < t.firstBar() && s > t.lastBar()) return !0;
                const r = e.x1 < e.x2 ? e.extend === o.DwgExtend.Left : e.extend === o.DwgExtend.Right,
                    a = e.x1 < e.x2 ? e.extend === o.DwgExtend.Right : e.extend === o.DwgExtend.Left;
                return s < t.firstBar() && a || n > t.lastBar() && r
            }
        },
        279111(e, t, i) {
            i.d(t, {
                containsDwgPolylineTimePointIndexes: () => o,
                dematerializeDwgPolyline: () => a,
                isDwgPolylineInBarsRange: () => l,
                materializeDwgPolyline: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                const i = [];
                for (const s of e.points) {
                    if (s.x >= t.length) continue;
                    const e = t[s.x];
                    e !== n.INVALID_TIME_POINT_INDEX && i.push({
                        x: e,
                        y: s.y
                    })
                }
                return 0 === i.length ? null : {
                    id: e.id,
                    points: i,
                    width: e.w,
                    curved: e.crv,
                    closed: e.cls,
                    color: e.c,
                    fillColor: e.fc,
                    style: e.st,
                    forceOverlay: e.fo
                }
            }

            function a(e, t, i) {
                return {
                    id: t,
                    points: e.points.map(e => ({
                        x: (0, s.ensureTimePointIndexIndex)(i.indexOf(e.x ? ? n.INVALID_TIME_POINT_INDEX)),
                        y: e.y
                    })),
                    w: e.width,
                    crv: e.curved,
                    cls: e.closed,
                    c: e.color,
                    fc: e.fillColor,
                    st: e.style,
                    fo: e.forceOverlay
                }
            }

            function l(e, t) {
                if (0 === e.points.length) return !1;
                const i = t.firstBar(),
                    n = t.lastBar();
                let s = !1,
                    o = !1;
                for (const r of e.points) {
                    if (t.contains(r.x)) return !0;
                    if (r.x < i ? s = !0 : r.x > n && (o = !0), s && o) return !0
                }
                return !1
            }
        },
        272007(e, t, i) {
            i.d(t, {
                containsDwgTableCellTimePointIndexes: () => a,
                containsDwgTableTimePointIndexes: () => s,
                dematerializeDwgTable: () => r,
                dematerializeDwgTableCell: () => d,
                materializeDwgTable: () => o,
                materializeDwgTableCell: () => l
            });
            var n = i(461698);
            const s = !1;

            function o(e, t) {
                return {
                    id: e.id,
                    position: e.pos,
                    rows: e.rows,
                    columns: e.cols,
                    backgroundColorIndex: e.bgc,
                    frameColorIndex: e.frmc,
                    frameWidth: e.frmw,
                    borderColorIndex: e.brdc,
                    borderWidth: e.brdw,
                    forceOverlay: e.fo
                }
            }

            function r(e, t, i) {
                return {
                    id: t,
                    pos: e.position,
                    rows: e.rows,
                    cols: e.columns,
                    bgc: e.backgroundColorIndex,
                    frmc: e.frameColorIndex,
                    frmw: e.frameWidth,
                    brdc: e.borderColorIndex,
                    brdw: e.borderWidth,
                    fo: e.forceOverlay
                }
            }
            const a = !1;

            function l(e, t) {
                return {
                    tableId: e.tid,
                    row: e.row,
                    column: e.col,
                    widthInPercentsOfPaneWidth: e.w,
                    heightInPercentOfPaneHeight: e.h,
                    text: e.t,
                    textColorIndex: e.tc,
                    horizontalTextAlignment: e.tha,
                    verticalTextAlignment: e.tva,
                    fontSize: e.ts,
                    backgroundColorIndex: e.bgc,
                    colSpan: e.colspan ? ? 1,
                    rowSpan: e.rowspan ? ? 1,
                    tooltip: e.tt,
                    fontType: e.tf ? ? null,
                    textFormatting: e.tfrm ? ? n.DwgTextFormattingType.None
                }
            }

            function d(e, t, i) {
                return {
                    id: t,
                    tid: e.tableId,
                    row: e.row,
                    col: e.column,
                    w: e.widthInPercentsOfPaneWidth,
                    h: e.heightInPercentOfPaneHeight,
                    t: e.text,
                    tc: e.textColorIndex,
                    tha: e.horizontalTextAlignment,
                    tva: e.verticalTextAlignment,
                    ts: e.fontSize,
                    bgc: e.backgroundColorIndex,
                    colspan: e.colSpan,
                    rowspan: e.rowSpan,
                    tt: e.tooltip,
                    tf: e.fontType ? ? void 0,
                    tfrm: e.textFormatting
                }
            }
        },
        461698(e, t, i) {
            i.d(t, {
                DwgTextFormattingType: () => n
            });
            var n = function(e) {
                return e[e.None = 0] = "None", e[e.Bold = 1] = "Bold", e[e.Italic = 2] = "Italic", e
            }({})
        },
        644391(e, t, i) {
            i.d(t, {
                containsExpectedMoveTimePointIndexes: () => o,
                dematerializeExpectedMove: () => a,
                materializeExpectedMove: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                if (e.time >= t.length) return null;
                const i = t[e.time];
                return i === n.INVALID_TIME_POINT_INDEX ? null : {
                    move: e.move,
                    iv: e.iv,
                    time: i,
                    exp: e.exp,
                    dte: e.dte
                }
            }

            function a(e, t, i) {
                const n = (0,
                    s.ensureTimePointIndexIndex)(i.indexOf(e.time));
                return {
                    id: t,
                    ...e,
                    time: n
                }
            }
        },
        694135(e, t, i) {
            i.d(t, {
                containsHHistTimePointIndexes: () => r,
                dematerializeHHist: () => l,
                isHHistInBarsRange: () => d,
                materializeHHist: () => a
            });
            var n = i(826408),
                s = i(62663),
                o = i(528913);
            const r = !0;

            function a(e, t) {
                if (e.lastBarTime >= t.length) return null;
                const i = t[e.firstBarTime],
                    o = t[e.lastBarTime];
                return o === s.INVALID_TIME_POINT_INDEX ? null : ((0, n.assert)(i <= o, "firstBarTime should not exceed lastBarTime"), (0, n.assert)(e.priceLow <= e.priceHigh, "priceLow should not exceed priceHigh"), {
                    firstBarTime: i === s.INVALID_TIME_POINT_INDEX ? null : i,
                    lastBarTime: o,
                    rate: e.rate,
                    priceHigh: e.priceHigh,
                    priceLow: e.priceLow
                })
            }

            function l(e, t, i) {
                const n = (0, o.ensureTimePointIndexIndex)(i.indexOf(e.firstBarTime ? ? s.INVALID_TIME_POINT_INDEX)),
                    r = (0, o.ensureTimePointIndexIndex)(i.indexOf(e.lastBarTime));
                return {
                    id: t,
                    ...e,
                    firstBarTime: n,
                    lastBarTime: r
                }
            }

            function d(e, t) {
                const i = Math.min(e.firstBarTime ? ? s.INVALID_TIME_POINT_INDEX, e.lastBarTime),
                    n = Math.max(e.firstBarTime ? ? s.INVALID_TIME_POINT_INDEX, e.lastBarTime);
                return t.contains(i) || t.contains(n) || i < t.firstBar() && n > t.lastBar()
            }
        },
        192107(e, t, i) {
            i.d(t, {
                containsHorizLineTimePointIndexes: () => r,
                dematerializeHorizLine: () => l,
                isHorizLineInBarsRange: () => d,
                materializeHorizLine: () => a
            });
            var n = i(826408),
                s = i(62663),
                o = i(528913);
            const r = !0;

            function a(e, t) {
                if (e.startIndex >= t.length || e.endIndex >= t.length) return null;
                const i = t[e.startIndex],
                    o = t[e.endIndex];
                return o === s.INVALID_TIME_POINT_INDEX ? null : ((0, n.assert)(i <= o, "startIndex should not exceed endIndex"), {
                    startIndex: i === s.INVALID_TIME_POINT_INDEX ? null : i,
                    endIndex: o,
                    level: e.level,
                    extendLeft: e.extendLeft,
                    extendRight: e.extendRight
                })
            }

            function l(e, t, i) {
                const n = (0, o.ensureTimePointIndexIndex)(i.indexOf(e.startIndex ? ? s.INVALID_TIME_POINT_INDEX)),
                    r = (0, o.ensureTimePointIndexIndex)(i.indexOf(e.endIndex));
                return {
                    id: t,
                    ...e,
                    startIndex: n,
                    endIndex: r
                }
            }

            function d(e, t) {
                if (null === e.startIndex) return t.firstBar() <= e.endIndex;
                const i = Math.min(e.startIndex, e.endIndex),
                    n = Math.max(e.startIndex, e.endIndex);
                if (t.contains(i) || t.contains(n) || i < t.firstBar() && n > t.lastBar()) return !0;
                const s = e.startIndex < e.endIndex ? e.extendLeft : e.extendRight,
                    o = e.startIndex < e.endIndex ? e.extendRight : e.extendLeft;
                return n < t.firstBar() && o || i > t.lastBar() && s
            }
        },
        419107(e, t, i) {
            i.d(t, {
                containsLevelTimePointIndexes: () => n,
                dematerializeLevel: () => o,
                materializeLevel: () => s
            });
            const n = !1;

            function s(e) {
                return {
                    level: e.level,
                    text: e.text
                }
            }

            function o(e, t, i) {
                return {
                    id: t,
                    ...e
                }
            }
        },
        692833(e, t, i) {
            i.d(t, {
                containsLineTimePointIndexes: () => r,
                dematerializeLine: () => l,
                isLineInBarsRange: () => d,
                materializeLine: () => a
            });
            var n = i(826408),
                s = i(62663),
                o = i(528913);
            const r = !0;

            function a(e, t) {
                if (e.startIndex >= t.length || e.endIndex >= t.length) return null;
                const i = t[e.startIndex],
                    o = t[e.endIndex];
                return i === s.INVALID_TIME_POINT_INDEX || o === s.INVALID_TIME_POINT_INDEX ? null : ((0, n.assert)(i <= o, "startIndex should not exceed endIndex"), {
                    startIndex: i,
                    endIndex: o,
                    startOffset: e.startOffset,
                    endOffset: e.endOffset,
                    startPrice: e.startPrice,
                    endPrice: e.endPrice
                })
            }

            function l(e, t, i) {
                const n = (0,
                        o.ensureTimePointIndexIndex)(i.indexOf(e.startIndex)),
                    s = (0, o.ensureTimePointIndexIndex)(i.indexOf(e.endIndex));
                return {
                    id: t,
                    ...e,
                    startIndex: n,
                    endIndex: s
                }
            }

            function d(e, t) {
                const i = e.startIndex + (e.startOffset ? ? 0),
                    n = e.endIndex + (e.endOffset ? ? 0),
                    s = Math.min(i, n),
                    o = Math.max(i, n);
                return t.contains(i) || t.contains(n) || s < t.firstBar() && o > t.lastBar()
            }
        },
        859223(e, t, i) {
            i.d(t, {
                containsOvpTimePointIndexes: () => o,
                dematerializeOvp: () => a,
                isOvpInRange: () => l,
                materializeOvp: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                if (e.time >= t.length) return null;
                const i = t[e.time];
                return i === n.INVALID_TIME_POINT_INDEX ? null : {
                    time: i,
                    exp: e.exp,
                    ids: e.ids,
                    rows: e.rows
                }
            }

            function a(e, t, i) {
                return {
                    id: t,
                    time: (0, s.ensureTimePointIndexIndex)(i.indexOf(e.time)),
                    exp: e.exp,
                    ids: [...e.ids],
                    rows: [...e.rows]
                }
            }

            function l(e, t) {
                return t.contains(e.time)
            }
        },
        518483(e, t, i) {
            i.d(t, {
                containsPolygonTimePointIndexes: () => o,
                dematerializePolygon: () => a,
                isPolygonInBarsRange: () => l,
                materializePolygon: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                for (const i of e.points) {
                    if (i.index >= t.length) return null;
                    if (t[i.index] === n.INVALID_TIME_POINT_INDEX) return null
                }
                return {
                    points: e.points.map(e => ({
                        index: t[e.index],
                        offset: e.offset,
                        level: e.level
                    }))
                }
            }

            function a(e, t, i) {
                return {
                    id: t,
                    points: e.points.map(e => ({ ...e,
                        index: (0, s.ensureTimePointIndexIndex)(i.indexOf(e.index))
                    }))
                }
            }

            function l(e, t) {
                if (e.points.some(e => t.contains(e.index + (e.offset ? ? 0)))) return !0;
                let i = !1,
                    n = !1;
                const s = t.firstBar();
                for (const t of e.points) t.index + (t.offset ? ? 0) < s ? i = !0 : n = !0;
                return i && n
            }
        },
        703767(e, t, i) {
            i.d(t, {
                containsShapeMarkTimePointIndexes: () => o,
                dematerializeShapeMark: () => a,
                isShapeMarkInBarsRange: () => l,
                materializeShapeMark: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                if (e.time >= t.length) return null;
                const i = t[e.time];
                return i === n.INVALID_TIME_POINT_INDEX ? null : {
                    time: i,
                    price: e.price
                }
            }

            function a(e, t, i) {
                const n = (0, s.ensureTimePointIndexIndex)(i.indexOf(e.time));
                return {
                    id: t,
                    ...e,
                    time: n
                }
            }

            function l(e, t) {
                return t.contains(e.time)
            }
        },
        133503(e, t, i) {
            i.d(t, {
                getPrimitiveDataKey: () => r,
                getPrimitiveKey: () => o,
                groupedPrimitiveNames: () => l,
                hasForceOverlayPrimitives: () => m,
                isRegularPrimiriveName: () => c,
                isStudyGraphicsEmpty: () => p,
                primitiveNames: () => d,
                primitivesZOrders: () => u,
                regularPrimitiveNames: () => a,
                splitHHistsByTimePointIndex: () => h
            });
            const n = ["dwglines", "dwgboxes", "dwglabels", "dwgpolylines", "dwgtables"];

            function s(e) {
                return n.includes(e)
            }

            function o(e, t) {
                return s(t) ? (e => !!e.forceOverlay)(e) : (e => e.tpoId)(e)
            }

            function r(e, t) {
                return s(t) ? !!e.fo : (e => e.tpoId)(e)
            }
            const a = ["horizlines", "vertlines", "lines", "hlines", "textmarks", "shapemarks", "backgrounds", "polygons", "trendchannels", "hhists", "ovp", "dwgtablecells", "dwglinefills", "tpos", "logs", "performance", "footprints", "footprintLevels", "em"],
                l = n.concat(["tpoBlockSets", "tpoLevels", "tpoVolumeRows", "tpoSummaryInfo"]),
                d = a.concat(l);

            function c(e) {
                return a.includes(e)
            }
            const u = new Map([
                ["logs", -4],
                ["performance", -4],
                ["polygons", -4],
                ["trendchannels", -3],
                ["textmarks", -2],
                ["shapemarks", -2],
                ["backgrounds", -1],
                ["footprints", 1],
                ["footprintLevels", 1],
                ["hlines", 1],
                ["horizlines", 1],
                ["hhists", 1],
                ["ovp", 1],
                ["dwglinefills", 2],
                ["vertlines", 3],
                ["lines", 3],
                ["dwglines", 3],
                ["dwgpolylines", 3],
                ["dwgboxes", 4],
                ["dwglabels", 5],
                ["dwgtables", 6],
                ["dwgtablecells", 6],
                ["tpos", 7],
                ["tpoBlockSets", 7],
                ["tpoLevels", 7],
                ["tpoVolumeRows", 7],
                ["tpoSummaryInfo", 1],
                ["em", 3]
            ]);

            function p(e) {
                return !d.some(t => {
                    const i = e[t]();
                    for (const [, e] of i)
                        if (e.size > 0) return !0;
                    return !1
                })
            }

            function h(e) {
                const t = new Map;
                return e.forEach((e, i) => {
                    e.forEach(e => {
                        const n = { ...e,
                                styleId: i
                            },
                            s = e.firstBarTime;
                        let o = t.get(s);
                        void 0 === o && (o = new Set, t.set(s, o)), o.add(n)
                    })
                }), t
            }

            function m(e) {
                return !!(e.graphics.dwglines || e.graphics.dwgboxes || e.graphics.dwglabels || e.graphics.dwgpolylines || e.graphics.dwgtables)
            }
        },
        439303(e, t, i) {
            i.d(t, {
                containsTextMarkTimePointIndexes: () => o,
                dematerializeTextMark: () => a,
                isTextMarkInBarsRange: () => l,
                materializeTextMark: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                if (e.time >= t.length) return null;
                const i = t[e.time];
                return i === n.INVALID_TIME_POINT_INDEX ? null : {
                    time: i,
                    offset: e.offset,
                    text: e.text,
                    price: e.price
                }
            }

            function a(e, t, i) {
                const n = (0, s.ensureTimePointIndexIndex)(i.indexOf(e.time));
                return {
                    id: t,
                    ...e,
                    time: n
                }
            }

            function l(e, t) {
                return t.contains(e.time + (e.offset ? ? 0))
            }
        },
        877298(e, t, i) {
            i.d(t, {
                containsTpoBlockSetTimePointIndexes: () => s,
                dematerializeTpoBlockSet: () => r,
                isTpoBlockSetInBarsRange: () => a,
                materializeTpoBlockSet: () => o
            });
            var n = i(399891);
            const s = !1;

            function o(e, t) {
                return {
                    tpoId: e.tpoId,
                    blocks: e.blocks,
                    rowIndex: e.rowIndex
                }
            }

            function r(e, t, i) {
                return {
                    id: t,
                    tpoId: e.tpoId,
                    blocks: e.blocks,
                    rowIndex: e.rowIndex
                }
            }

            function a(e, t, i) {
                const s = e(t.tpoId);
                return Boolean(s && (0, n.isTpoInBarsRange)(s, i))
            }
        },
        723946(e, t, i) {
            i.d(t, {
                containsTpoLevelGroupTimePointIndexes: () => r,
                dematerializeTpoLevelGroup: () => u,
                isTpoLevelInBarsRange: () => p,
                materializeTpoLevelGroup: () => l
            });
            var n = i(478243),
                s = i(62663),
                o = i(528913);
            const r = !0;

            function a(e, t) {
                const i = null == e ? e : t[e];
                return i === s.INVALID_TIME_POINT_INDEX ? null : i
            }

            function l(e, t) {
                return {
                    tpoId: e.tpoId,
                    tpoPocIndex: e.tpoPocIndex,
                    tpoPocExtendTo: a(e.tpoPocExtendTo, t),
                    tpoValIndex: e.tpoValIndex,
                    tpoValExtendTo: a(e.tpoValExtendTo, t),
                    tpoVahIndex: e.tpoVahIndex,
                    tpoVahExtendTo: a(e.tpoVahExtendTo, t),
                    tpoMidpointIndex: e.tpoMidpointIndex,
                    volumePocIndex: e.volumePocIndex,
                    volumePocExtendTo: a(e.volumePocExtendTo, t),
                    volumeValIndex: e.volumeValIndex,
                    volumeValExtendTo: a(e.volumeValExtendTo, t),
                    volumeVahIndex: e.volumeVahIndex,
                    volumeVahExtendTo: a(e.volumeVahExtendTo, t),
                    poorHighIndex: e.poorHighIndex,
                    poorHighExtendTo: a(e.poorHighExtendTo, t),
                    poorLowIndex: e.poorLowIndex,
                    poorLowExtendTo: a(e.poorLowExtendTo, t),
                    singleprints: e.singleprints ? .map(e => function(e, t) {
                        return {
                            index: e.index,
                            extendTo: a(e.extendTo, t)
                        }
                    }(e, t))
                }
            }

            function d(e, t) {
                return null == e ? e : (0, o.ensureTimePointIndexIndex)(t.indexOf(e))
            }

            function c(e) {
                return Object.keys(e).filter(t => void 0 === e[t]).forEach(t => delete e[t]), e
            }

            function u(e, t, i) {
                return c({
                    id: t,
                    tpoId: e.tpoId,
                    tpoPocIndex: e.tpoPocIndex,
                    tpoPocExtendTo: d(e.tpoPocExtendTo, i),
                    tpoValIndex: e.tpoValIndex,
                    tpoValExtendTo: d(e.tpoValExtendTo, i),
                    tpoVahIndex: e.tpoVahIndex,
                    tpoVahExtendTo: d(e.tpoVahExtendTo, i),
                    tpoMidpointIndex: e.tpoMidpointIndex,
                    volumePocIndex: e.volumePocIndex,
                    volumePocExtendTo: d(e.volumePocExtendTo, i),
                    volumeValIndex: e.volumeValIndex,
                    volumeValExtendTo: d(e.volumeValExtendTo, i),
                    volumeVahIndex: e.volumeVahIndex,
                    volumeVahExtendTo: d(e.volumeVahExtendTo, i),
                    poorHighIndex: e.poorHighIndex,
                    poorHighExtendTo: d(e.poorHighExtendTo, i),
                    poorLowIndex: e.poorLowIndex,
                    poorLowExtendTo: d(e.poorLowExtendTo, i),
                    singleprints: e.singleprints ? .map(e => function(e, t) {
                        return c({
                            index: e.index,
                            extendTo: d(e.extendTo, t)
                        })
                    }(e, i))
                })
            }

            function p(e, t, i) {
                const s = e(t.tpoId);
                if (!s) return !1;
                const o = s.firstBarTime,
                    r = [t.poorHighExtendTo, t.poorLowExtendTo, t.tpoPocExtendTo, t.tpoValExtendTo, t.tpoVahExtendTo, t.volumePocExtendTo, t.volumeValExtendTo, t.volumeVahExtendTo].concat((t.singleprints ? ? []).map(e => e.extendTo)).filter(n.notUndefined).map(e => e ? ? 1 / 0);
                return !(((r.length ? Math.max(...r) : null) ? ? s.lastBarTime) < i.firstBar() || o > i.lastBar())
            }
        },
        370506(e, t, i) {
            i.d(t, {
                containsTpoSummaryTimePointIndexes: () => s,
                dematerializeTpoSummary: () => r,
                isTpoSummaryInBarsRange: () => a,
                materializeTpoSummary: () => o
            });
            var n = i(399891);
            const s = !1;

            function o(e) {
                return { ...e
                }
            }

            function r(e, t) {
                return {
                    id: t,
                    ...e
                }
            }

            function a(e, t, i) {
                const s = e(t.tpoId);
                return Boolean(s && (0, n.isTpoInBarsRange)(s, i))
            }
        },
        766531(e, t, i) {
            i.d(t, {
                containsTpoVolumeRowTimePointIndexes: () => s,
                dematerializeTpoVolumeRow: () => r,
                isTpoVolumeRowsInBarsRange: () => a,
                materializeTpoVolumeRow: () => o
            });
            var n = i(399891);
            const s = !1;

            function o(e, t) {
                return {
                    tpoId: e.tpoId,
                    rowIndex: e.rowIndex,
                    volume: e.volume
                }
            }

            function r(e, t, i) {
                return {
                    id: t,
                    tpoId: e.tpoId,
                    rowIndex: e.rowIndex,
                    volume: e.volume
                }
            }

            function a(e, t, i) {
                const s = e(t.tpoId);
                return Boolean(s && (0, n.isTpoInBarsRange)(s, i))
            }
        },
        399891(e, t, i) {
            i.d(t, {
                containsTpoTimePointIndexes: () => r,
                dematerializeTpo: () => l,
                isTpoInBarsRange: () => d,
                materializeTpo: () => a
            });
            var n = i(826408),
                s = i(62663),
                o = i(528913);
            const r = !0;

            function a(e, t) {
                if (e.firstBarTime >= t.length || e.lastBarTime >= t.length) return null;
                const i = t[e.firstBarTime],
                    o = t[e.lastBarTime];
                return i === s.INVALID_TIME_POINT_INDEX || o === s.INVALID_TIME_POINT_INDEX ? null : ((0, n.assert)(i <= o, "firstBarTime should not exceed lastBarTime"), {
                    id: e.id,
                    firstBarTime: i,
                    lastBarTime: o,
                    priceRange: e.priceRange,
                    times: e.times
                })
            }

            function l(e, t, i) {
                return {
                    id: t,
                    firstBarTime: (0, o.ensureTimePointIndexIndex)(i.indexOf(e.firstBarTime)),
                    lastBarTime: (0, o.ensureTimePointIndexIndex)(i.indexOf(e.lastBarTime)),
                    priceRange: e.priceRange,
                    times: e.times
                }
            }

            function d(e, t) {
                return !(e.lastBarTime < t.firstBar() || e.firstBarTime > t.lastBar())
            }
        },
        164747(e, t, i) {
            i.d(t, {
                containsTrendChannelTimePointIndexes: () => r,
                dematerializeTrendChannel: () => l,
                isTrendChannelInBarsRange: () => d,
                materializeTrendChannel: () => a
            });
            var n = i(826408),
                s = i(62663),
                o = i(528913);
            const r = !0;

            function a(e, t) {
                if (e.startIndex >= t.length || e.endIndex >= t.length) return null;
                const i = t[e.startIndex],
                    o = t[e.endIndex];
                return i === s.INVALID_TIME_POINT_INDEX || o === s.INVALID_TIME_POINT_INDEX ? null : ((0,
                    n.assert)(i <= o, "startIndex should not exceed endIndex"), {
                    startIndex: i,
                    endIndex: o,
                    extendLeft: e.extendLeft,
                    extendRight: e.extendRight,
                    startHighPrice: e.startHighPrice,
                    startLowPrice: e.startLowPrice,
                    endHighPrice: e.endHighPrice,
                    transparency: e.transparency
                })
            }

            function l(e, t, i) {
                const n = (0, o.ensureTimePointIndexIndex)(i.indexOf(e.startIndex)),
                    s = (0, o.ensureTimePointIndexIndex)(i.indexOf(e.endIndex));
                return {
                    id: t,
                    ...e,
                    startIndex: n,
                    endIndex: s
                }
            }

            function d(e, t) {
                const i = Math.min(e.startIndex, e.endIndex),
                    n = Math.max(e.startIndex, e.endIndex);
                if (t.contains(i) || t.contains(n) || i < t.firstBar() && n > t.lastBar()) return !0;
                const s = e.startIndex < e.endIndex ? e.extendLeft : e.extendRight,
                    o = e.startIndex < e.endIndex ? e.extendRight : e.extendLeft;
                return n < t.firstBar() && o || i > t.lastBar() && s
            }
        },
        18463(e, t, i) {
            i.d(t, {
                containsVertLineTimePointIndexes: () => o,
                dematerializeVertLine: () => a,
                isVertLineInBarsRange: () => l,
                materializeVertLine: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                if (e.index >= t.length) return null;
                const i = t[e.index];
                return i === n.INVALID_TIME_POINT_INDEX ? null : {
                    startPrice: e.startPrice,
                    endPrice: e.endPrice,
                    index: i,
                    extendTop: e.extendTop,
                    extendBottom: e.extendBottom
                }
            }

            function a(e, t, i) {
                const n = (0, s.ensureTimePointIndexIndex)(i.indexOf(e.index));
                return {
                    id: t,
                    ...e,
                    index: n
                }
            }

            function l(e, t) {
                return t.contains(e.index)
            }
        },
        567190(e, t, i) {
            i.d(t, {
                containsFootprintPriceLevelTimePointIndexes: () => o,
                dematerializeVolumeFootprintPriceLevel: () => a,
                isVolumeFootprintPriceLevelInBarsRange: () => l,
                materializeVolumeFootprintPriceLevel: () => r
            });
            var n = i(62663),
                s = i(528913);
            const o = !0;

            function r(e, t) {
                if (e.startIndex >= t.length) return null;
                const i = t[e.startIndex],
                    s = null === e.extendTo ? null : t[e.extendTo];
                return i === n.INVALID_TIME_POINT_INDEX || s === n.INVALID_TIME_POINT_INDEX ? null : {
                    id: e.id,
                    price: e.price,
                    type: e.type,
                    startIndex: i,
                    extendTo: s
                }
            }

            function a(e, t, i) {
                const o = (0, s.ensureTimePointIndexIndex)(i.indexOf(e.startIndex ? ? n.INVALID_TIME_POINT_INDEX)),
                    r = null === e.extendTo ? null : (0, s.ensureTimePointIndexIndex)(i.indexOf(e.extendTo ? ? n.INVALID_TIME_POINT_INDEX));
                return {
                    id: t,
                    price: e.price,
                    type: e.type,
                    startIndex: o,
                    extendTo: r
                }
            }

            function l(e, t) {
                const i = e.startIndex;
                return !((e.extendTo ? ? 1 / 0) < t.firstBar() || i > t.lastBar())
            }
        },
        584029(e, t, i) {
            i.d(t, {
                containsFootprintTimePointIndexes: () => a,
                dematerializeVolumeFootprint: () => d,
                isVolumeFootprintInBarsRange: () => c,
                materializeVolumeFootprint: () => l
            });
            var n = i(62663),
                s = i(528913);

            function o(e) {
                return {
                    sessionCVD: e.CVD,
                    maxDelta: e.maxDelta,
                    minDelta: e.minDelta,
                    highLowRange: e.HLRange,
                    openInterestHigh: e.OIhigh,
                    openInterestLow: e.OIlow
                }
            }

            function r(e) {
                return {
                    CVD: e.sessionCVD,
                    maxDelta: e.maxDelta,
                    minDelta: e.minDelta,
                    HLRange: e.highLowRange,
                    OIhigh: e.openInterestHigh,
                    OIlow: e.openInterestLow
                }
            }
            const a = !0;

            function l(e, t) {
                if (e.index >= t.length) return null;
                let i = t[e.index];
                return i === n.INVALID_TIME_POINT_INDEX && (i = null), null === i ? null : {
                    id: e.id,
                    index: i,
                    poc: e.poc,
                    val: e.val,
                    vah: e.vah,
                    levels: e.levels,
                    summary: e.barStatistics ? o(e.barStatistics) : null
                }
            }

            function d(e, t, i) {
                return {
                    id: t,
                    index: (0, s.ensureTimePointIndexIndex)(i.indexOf(e.index ? ? n.INVALID_TIME_POINT_INDEX)),
                    poc: e.poc,
                    val: e.val,
                    vah: e.vah,
                    levels: e.levels,
                    barStatistics: e.summary ? r(e.summary) : null
                }
            }

            function c(e, t) {
                return t.contains(e.index)
            }
        },
        193004(e, t, i) {
            i.d(t, {
                DwgExtend: () => n
            });
            var n = function(e) {
                return e.None = "n", e.Left = "l", e.Right = "r", e.Both = "b", e
            }({})
        },
        820742(e, t, i) {
            i.d(t, {
                DwgLabelStyle: () => o,
                DwgLabelTextAlign: () => n,
                DwgLabelYloc: () => s
            });
            var n = function(e) {
                    return e.Left = "left", e.Center = "center", e.Right = "right", e
                }({}),
                s = function(e) {
                    return e.AboveBar = "ab", e.BelowBar = "bl", e.Price = "pr", e.Auto = "auto", e
                }({}),
                o = function(e) {
                    return e.Xcross = "xcr", e.Cross = "cr", e.Triangleup = "tup", e.Triangledown = "tdn", e.Flag = "flg", e.Circle = "cir", e.Arrowup = "aup", e.Arrowdown = "adn", e.LabelUp = "lup", e.LabelDown = "ldn", e.LabelLeft = "llf", e.LabelRight = "lrg", e.LabelCenter = "lcn", e.LabelLeftUp = "luplf", e.LabelLeftDown = "llwlf", e.LabelRightUp = "luprg", e.LabelRightDown = "llwrg", e.Square = "sq", e.Diamond = "dia", e.TextOutline = "to", e.None = "n", e
                }({})
        },
        528913(e, t, i) {
            function n(e) {
                if (e < 0) throw new Error("TimePointIndexIndex should be non-negative integer");
                return e
            }
            i.d(t, {
                ensureTimePointIndexIndex: () => n
            })
        },
        338741(e, t, i) {
            function n(e) {
                const t = new Map;
                return e.plots.forEach((e, i) => {
                    t.set(e.id, e => e[i + 1])
                }), t
            }

            function s(e, t) {
                return null == e[t]
            }
            i.d(t, {
                studyEmptyPlotValuePredicate: () => s,
                studyPlotFunctionMap: () => n
            })
        }
    }
]);