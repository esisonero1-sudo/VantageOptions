(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [15196, 47538], {
        583304(e, t, i) {
            "use strict";
            i.d(t, {
                PAYWALL_BAR_DETALIZATION: () => s
            });
            const s = (0, i(39883).createPaywallDescriptor)("barDetalization")
        },
        197617(e, t, i) {
            "use strict";
            i.d(t, {
                PAYWALL_SCRIPT_EXECUTION_ON_HISTORY_BAR: () => s
            });
            const s = (0, i(39883).createPaywallDescriptor)("scriptExecutionOnHistoryBar")
        },
        433545(e, t, i) {
            "use strict";
            i.d(t, {
                LollipopItemsRenderer: () => a
            });
            var s = i(710136),
                r = i(167319);
            class a {
                draw(e, t) {
                    for (const {
                            painter: i
                        } of this._items) void 0 !== i.drawLine && (e.save(), i.drawLine(e, t), e.restore());
                    for (const {
                            painter: i
                        } of this._items) e.save(), i.draw(e, t), e.restore()
                }
                hitTest(e, t) {
                    for (let t = this._items.length - 1; t >= 0; t--) {
                        const {
                            painter: i,
                            hitData: a
                        } = this._items[t];
                        if (i.contains(e)) return new s.HitTestResult(r.HitTarget.Custom, a)
                    }
                    return null
                }
                constructor(e) {
                    this._items = e
                }
            }
        },
        105011(e, t, i) {
            "use strict";

            function s(e, t) {
                return Number(e.item.hovered) - Number(t.item.hovered) || Number(e.item.onTop) - Number(t.item.onTop) || e.item.index - t.item.index || e.item.row - t.item.row || e.zorder - t.zorder
            }

            function r(e) {
                return e.map(e => ({
                    item: e,
                    zorder: 0,
                    ordered: {
                        painter: e.painter,
                        hitData: e.hitData,
                        provider: null
                    }
                })).sort(s).map(e => e.ordered)
            }
            i.d(t, {
                LollipopItemsOrder: () => a,
                orderLollipopItems: () => r
            });
            class a {
                order(e, t) {
                    if (this._isSame(e)) return this._ordered;
                    this._entries = e.slice();
                    const i = [];
                    for (const {
                            provider: s,
                            items: r
                        } of e) {
                        const a = s.zorder();
                        for (const o of r) {
                            const r = this._wrapHitData(o.hitData, s, e, t);
                            this._providers.set(r, s), i.push({
                                item: o,
                                zorder: a,
                                ordered: {
                                    painter: o.painter,
                                    hitData: r,
                                    provider: s
                                }
                            })
                        }
                    }
                    return this._ordered = i.sort(s).map(e => e.ordered), this._ordered
                }
                providerOf(e) {
                    return null === e ? null : this._providers.get(e) ? ? null
                }
                _isSame(e) {
                    return e.length === this._entries.length && e.every((e, t) => {
                        const i = this._entries[t];
                        return e.provider === i.provider && e.items === i.items
                    })
                }
                _wrapHitData(e, t, i, s) {
                    const r = e => {
                            for (const r of i) r.provider !== t && r.provider.onClickOutside ? .(s, e)
                        },
                        {
                            clickHandler: a,
                            tapHandler: o
                        } = e;
                    return { ...e,
                        clickHandler: void 0 === a ? void 0 : (...e) => (r(e[0]), a(...e)),
                        tapHandler: void 0 === o ? void 0 : (...e) => (r(e[0]), o(...e))
                    }
                }
                constructor() {
                    this._entries = [], this._ordered = [], this._providers = new WeakMap
                }
            }
        },
        567864(e, t, i) {
            "use strict";
            i.d(t, {
                lollipopRow: () => a,
                lollipopRowOf: () => o
            });
            var s = i(946303),
                r = i(357581);

            function a(e, t, i) {
                const s = t.zorder();
                let r = 0;
                for (const a of e) a !== t && a.isVisible() && a.zorder() > s && (r += a.lollipopsAtIndex(i));
                return r
            }

            function o(e, t, i) {
                const o = e.dataSourceForId(r.LollipopProxyId.Value);
                return (0, s.isLollipopProxy)(o) ? o.rowOf(t, i) : a(e.mainPane() ? .lollipopDataSources() ? ? [], t, i)
            }
        },
        120750(e, t, i) {
            "use strict";
            i.d(t, {
                Sessions: () => p
            });
            var s = i(826408),
                r = i(762304),
                a = i(238182),
                o = i(203301),
                n = i(551765),
                l = i(489823),
                u = i(584713),
                h = i(393614),
                d = i(904187);
            const c = new l.PriceFormatter;
            class p extends u.CustomSourceBase {
                start() {
                    this._isStarted = !0, this._processHibernate()
                }
                restart() {
                    this._clearData(), (0, r.isFeaturesetEnabled)("stop_study_on_restart") && this.stop(), this.start()
                }
                isStarted() {
                    return this._isStarted
                }
                stop() {
                    this._isStarted = !1, null !== this._studySource && this._studySource.stop()
                }
                isHoveredEnabled() {
                    return !1
                }
                paneViews(e) {
                    return this._paneViews
                }
                updateAllViews(e) {
                    this._paneViews.forEach(t => t.update(e))
                }
                updateViewsForPane(e, t) {
                    this.updateAllViews(t)
                }
                destroy() {
                    this._destroyed = !0, null !== this._studySource && (this._studySource.dataCleared().unsubscribeAll(this), this._studySource.dataUpdated().unsubscribeAll(this), this._studySource.destroy(), this._studySource = null), this._model.timeScale().logicalRangeChanged().unsubscribeAll(this), this._model.timeScale().onReset().unsubscribeAll(this), this._model.mainSeries().properties().childs().interval.unsubscribeAll(this), this._properties.unsubscribeAll(this)
                }
                series() {
                    return this._model.mainSeries()
                }
                priceScale() {
                    return this.series().priceScale()
                }
                graphics() {
                    return this._loadedGraphics || (0, s.ensureNotNull)(this._studySource).graphics()
                }
                valueAt(e, t) {
                    return null
                }
                properties() {
                    return this._properties
                }
                graphicsInfo() {
                    return (0, s.ensureNotNull)(this._metaInfo).graphics
                }
                firstValue(e) {
                    return this._model.mainSeries().firstValue()
                }
                formatter() {
                    return c
                }
                stateData() {
                    return null !== this._metaInfo ? {
                        graphics: (0, n.saveStudyGraphics)(this.graphics(), this._model.timeScale().visibleBarsStrictRange()),
                        metaInfo: this._metaInfo.state()
                    } : null
                }
                restoreStateData(e) {
                    void 0 !== e && (this._loadStudyGraphics(e.graphics), this._setMetaInfo(new a.StudyMetaInfo(e.metaInfo)), this._createPaneViews())
                }
                metaInfo() {
                    return (0, s.ensureNotNull)(this._metaInfo)
                }
                async _requestAndProcessMetaInfo() {
                    if (this._model.isSnapshot()) return;
                    const e = await (0, d.studyMetaInfoRepository)().findById({
                        type: "java",
                        studyId: "Sessions@tv-basicstudies"
                    });
                    this._destroyed || null === this._loadedGraphics && (this._setMetaInfo(e), null !== this._metaInfo && (this._studySource = new o.ExtendedStudyDataSource(this._model.chartApi(), this._model.mainSeries(), "sessions_", this._metaInfo), this._createPaneViews(), this._studySource.dataCleared().subscribe(this, this.updateAllViews.bind(this, (0, h.sourceChangeEvent)(this.id()))), this._studySource.dataUpdated().subscribe(this, this.updateAllViews.bind(this, (0, h.sourceChangeEvent)(this.id()))), this._studySource.setInputs({}), this._processHibernate()))
                }
                _loadStudyGraphics(e) {
                    const t = e.backgrounds;
                    if (void 0 !== t) {
                        const e = t.findIndex(e => "inSession" === e.styleId); - 1 !== e && t.splice(e, 1)
                    }
                    this._loadedGraphics = (0, n.loadStudyGraphics)(e)
                }
                _setMetaInfo(e) {
                    const t = e.graphics.backgrounds;
                    void 0 !== t && void 0 !== t.inSession && delete t.inSession, this._metaInfo = e
                }
                _clearData() {
                    null !== this._studySource && this._studySource.clearData()
                }
                _createPaneViews() {
                    const e = {
                        doubleClickHandler: this._doubleClickHandler
                    };
                    (0, n.createGraphicsPaneViews)(this, this._model, e).then(e => {
                        this._paneViews = e.regularPaneViews, this._model.lightUpdate()
                    })
                }
                _onPropertiesChanged() {
                    this._processHibernate(), this.updateAllViews((0, h.sourceChangeEvent)(this.id()))
                }
                _processHibernate() {
                    if (null !== this._studySource) {
                        const e = this._canBeHibernated(),
                            t = this._isHibernated(),
                            i = this._studySource.isStarted();
                        !t && e && i ? this._studySource.stop() : t && !e && !i && this._canStartStudySource() && this._studySource.start()
                    }
                }
                _canStartStudySource() {
                    return this._isStarted && !this._model.mainSeries().isBondDataRestricted()
                }
                _canBeHibernated() {
                    if (this._model.mainSeries().isDWM()) return !0;
                    const e = this._properties.childs().sessionHighlight.childs(),
                        {
                            preMarket: t,
                            postMarket: i,
                            nightMarket: s,
                            preMarket24h: r,
                            postMarket24h: a,
                            preMarket23h: o,
                            postMarket23h: n,
                            overnightMarket: l,
                            electronic: u,
                            outOfSession: h
                        } = e.backgrounds.childs(),
                        {
                            sessBreaks: d
                        } = e.vertlines.childs(),
                        c = t.childs().available.value() && t.childs().visible.value() || i.childs().available.value() && i.childs().visible.value() || s.childs().available.value() && s.childs().visible.value() || r.childs().available.value() && r.childs().visible.value() || a.childs().available.value() && a.childs().visible.value() || o.childs().available.value() && o.childs().visible.value() || n.childs().available.value() && n.childs().visible.value() || l.childs().available.value() && l.childs().visible.value() || u.childs().available.value() && u.childs().visible.value() || h.childs().available.value() && h.childs().visible.value(),
                        p = d.childs().available.value() && d.childs().visible.value();
                    return !c && !p
                }
                _isHibernated() {
                    return this._isStarted && (null === this._studySource || !this._studySource.isStarted())
                }
                constructor(e, t, i, s) {
                    super(e, t), this._studySource = null, this._paneViews = [], this._metaInfo = null, this._destroyed = !1, this._isStarted = !1, this._loadedGraphics = null, this._doubleClickHandler = s, this._properties = i, this._properties.subscribe(this, this._onPropertiesChanged), this._requestAndProcessMetaInfo(), t.timeScale().onReset().subscribe(this, this._clearData), t.timeScale().logicalRangeChanged().subscribe(this, this.updateAllViews.bind(this, (0, h.viewportChangeEvent)())), t.mainSeries().properties().childs().interval.subscribe(this, this._processHibernate)
                }
            }
        },
        904727(e, t, i) {
            "use strict";
            i.d(t, {
                study_ESD$TV_DIVIDENDS: () => Oe,
                study_ESD$TV_EARNINGS: () => Ne,
                study_ESD$TV_SPLITS: () => Fe
            });
            var s = i(722938),
                r = i(556403),
                a = i(53074),
                o = i(747777);
            const n = 1e3 * i(170037).DOCUMENT_MATCH_THRESHOLD_SECONDS;
            const l = new Set(["spread", "expression", "index", "economic", "forex", "crypto", "bitcoin", "futures", "commodity", "bond"]);
            class u {
                liveEventsUpdate() {
                    return this._liveEventsUpdate
                }
                hasLiveEvent() {
                    if (this._isInReplay.value()) return !1;
                    const e = this._provider ? .snapshot.value() ? ? null;
                    if (null === e) return !1;
                    const t = (0, o.chartApiServerTime)();
                    return e.items.some(e => (0, a.isEarningsCallLive)(e, t))
                }
                eventForDate(e) {
                    if (this._isInReplay.value()) return null;
                    const t = this._provider ? .snapshot.value() ? ? null;
                    return null === t ? null : function(e, t) {
                        let i = null,
                            s = Number.POSITIVE_INFINITY;
                        for (const r of e) {
                            const e = Date.parse(r.event.date);
                            if (Number.isNaN(e)) continue;
                            const a = Math.abs(e - t);
                            if (a > n) continue;
                            const o = a < s,
                                l = a === s && null !== i && r.event.id > i.event.id;
                            (o || l) && (i = r, s = a)
                        }
                        return i
                    }(t.items, e)
                }
                isLiveAtDate(e) {
                    const t = this.eventForDate(e);
                    return null !== t && (0, a.isEarningsCallLive)(t, (0, o.chartApiServerTime)())
                }
                destroy() {
                    const e = this._model.mainSeries(),
                        t = e.dataEvents();
                    t.symbolResolved().unsubscribeAll(this), t.symbolInvalid().unsubscribeAll(this), t.symbolError().unsubscribeAll(this);
                    const i = e.quotesProvider();
                    i.quotesUpdate().unsubscribeAll(this),
                        i.quoteSymbolChanged().unsubscribeAll(this), this._isInReplay.destroy(), this._releaseProvider(), this._clearOverdueTimer(), this._liveEventsUpdate.destroy()
                }
                _rearmOverdueTimer() {
                    this._clearOverdueTimer();
                    const e = this._provider ? .snapshot.value() ? ? null;
                    if (null === e) return;
                    const t = (0, o.chartApiServerTime)();
                    let i = Number.POSITIVE_INFINITY;
                    for (const s of e.items) {
                        if ("scheduled" !== s.event.state) continue;
                        const e = Date.parse(s.event.date);
                        !Number.isNaN(e) && e > t && (i = Math.min(i, e))
                    }
                    const s = i - t;
                    s > 864e5 || (this._overdueTimeoutId = setTimeout(this._fireUpdate, s))
                }
                _clearOverdueTimer() {
                    null !== this._overdueTimeoutId && (clearTimeout(this._overdueTimeoutId), this._overdueTimeoutId = null)
                }
                _syncAcquiredSymbol() {
                    const e = this._model.mainSeries(),
                        t = e.symbolInfo(),
                        i = null === t || l.has(t.type) || ! function(e) {
                            return 1 === e.quotes() ? .documents
                        }(e) ? null : (0, r.unwrapSimpleSymbol)(e.proSymbol());
                    i !== this._acquiredSymbol && (this._releaseProvider(), this._acquiredSymbol = i, null !== i && (this._provider = this._service.acquireEvents(i), this._provider.snapshot.subscribe(this._fireUpdate)), this._fireUpdate())
                }
                _releaseOnSymbolFailure() {
                    null !== this._acquiredSymbol && (this._releaseProvider(), this._acquiredSymbol = null, this._fireUpdate())
                }
                _releaseProvider() {
                    null !== this._provider && (this._provider.snapshot.unsubscribe(this._fireUpdate), this._provider.destroy(), this._provider = null)
                }
                constructor(e, t) {
                    this._liveEventsUpdate = new s.Delegate, this._provider = null, this._acquiredSymbol = null, this._overdueTimeoutId = null, this._fireUpdate = () => {
                        this._rearmOverdueTimer(), this._liveEventsUpdate.fire()
                    }, this._model = e, this._service = t;
                    const i = e.mainSeries(),
                        r = i.dataEvents();
                    r.symbolResolved().subscribe(this, this._syncAcquiredSymbol), r.symbolInvalid().subscribe(this, this._releaseOnSymbolFailure), r.symbolError().subscribe(this, this._releaseOnSymbolFailure);
                    const a = i.quotesProvider();
                    a.quotesUpdate().subscribe(this, this._syncAcquiredSymbol), a.quoteSymbolChanged().subscribe(this, this._syncAcquiredSymbol), this._isInReplay = e.isInReplay().spawn(), this._isInReplay.subscribe(this._fireUpdate), this._syncAcquiredSymbol()
                }
            }
            var h = i(585503),
                d = i(826408),
                c = i(431172),
                p = i(915349),
                _ = i(932520),
                y = i(681914);
            const m = {
                    offsetX: 13,
                    offsetY: -7,
                    dotCenterX: 6,
                    dotCenterY: 12,
                    dotRadius: 3.5,
                    outlineWidth: 1,
                    boxSize: 18
                },
                S = {
                    nearArc: new Path2D("M6.9 5.56a6.5 6.5 0 0 1 5.5 5.31l.09.5-.5.08-.73.13-.74.13-.5.09-.08-.5a4 4 0 0 0-3.38-3.26l-.5-.07.07-.5L6.34 6l.07-.5z"),
                    farArc: new Path2D("M7.32 2.6a9.5 9.5 0 0 1 8.04 7.75l.08.5-.49.08-.74.13-.74.13-.49.09-.09-.5a7 7 0 0 0-5.92-5.71L6.47 5l.08-.5.2-1.48.08-.5z")
                },
                v = new Map;

            function g(e, t, i, s, r) {
                const a = m,
                    o = (0, y.createDisconnectedCanvas)(document, (0, _.size)({
                        width: a.boxSize * t,
                        height: a.boxSize * i
                    }), 1),
                    n = (0, y.getContext2D)(o),
                    l = Math.max(1, Math.floor(t)) % 2 / 2,
                    u = Math.max(1, Math.floor(i)) % 2 / 2;
                return n.setTransform(t, 0, 0, i, l, -u), n.fillStyle = s, n.fill(e), void 0 !== r && (n.lineWidth = a.outlineWidth, n.strokeStyle = r, n.stroke(e)), o
            }
            class f {
                setFrame(e) {
                    this._frame = e
                }
                draw(e, t) {
                    const {
                        fillColor: i,
                        outlineColor: s
                    } = this._data, r = m, a = function(e, t, i, s) {
                        const r = `${e}:${t}:${i}:${s??""}`;
                        let a = v.get(r);
                        if (void 0 === a) {
                            if (v.size >= 8) {
                                const e = v.keys().next();
                                e.done || v.delete(e.value)
                            }
                            a = {
                                nearArc: g(S.nearArc, e, t, i, s),
                                farArc: g(S.farArc, e, t, i, s)
                            }, v.set(r, a)
                        }
                        return a
                    }(t.horizontalPixelRatio, t.verticalPixelRatio, i, s);
                    e.save(), e.setTransform(this._badgeMatrix(t)), e.globalAlpha = 1, e.beginPath(), e.arc(r.dotCenterX, r.dotCenterY, r.dotRadius, 0, 2 * Math.PI), e.fillStyle = i, e.fill(), void 0 !== s && (e.strokeStyle = s, e.lineWidth = r.outlineWidth, e.stroke()), e.setTransform(1, 0, 0, 1, this._originX, this._originY), b(e, a.nearArc, this._frame.arc1Alpha), b(e, a.farArc, this._frame.arc2Alpha), e.restore()
                }
                hitTest() {
                    return null
                }
                _badgeMatrix(e) {
                    const {
                        horizontalPixelRatio: t,
                        verticalPixelRatio: i
                    } = e;
                    if (null === this._matrix || this._matrixHorizontalRatio !== t || this._matrixVerticalRatio !== i) {
                        const {
                            centerPoint: e,
                            glyphWidth: s,
                            glyphHeight: r
                        } = this._data, a = m, o = Math.max(1, Math.floor(t)) % 2 / 2, n = Math.max(1, Math.floor(i)) % 2 / 2;
                        this._originX = Math.round((e.x - s / 2 + a.offsetX) * t), this._originY = Math.round((e.y - r / 2 + a.offsetY) * i), this._matrix = (new DOMMatrixReadOnly).translate(this._originX + o, this._originY - n).scale(t, i), this._matrixHorizontalRatio = t, this._matrixVerticalRatio = i
                    }
                    return this._matrix
                }
                constructor(e) {
                    this._frame = {
                        arc1Alpha: 0,
                        arc2Alpha: 0
                    }, this._matrix = null, this._matrixHorizontalRatio = 0, this._matrixVerticalRatio = 0, this._originX = 0, this._originY = 0, this._data = e
                }
            }

            function b(e, t, i) {
                i <= 0 || (e.globalAlpha = i, e.drawImage(t, 0, 0))
            }
            var w = i(953716),
                C = i(904584);
            const P = {
                    dark: (0, w.getHexColorByName)("color-cold-gray-900"),
                    light: (0, w.getHexColorByName)("color-white")
                },
                x = {
                    width: 25,
                    height: 25,
                    bottom: 0
                };

            function I(e) {
                return e ? P.dark : P.light
            }

            function D() {
                return (0, w.getHexColorByName)("color-ripe-red-500")
            }

            function T(e) {
                return e === C.EarningType.Future || e === C.EarningType.EstimatedDate
            }

            function A(e) {
                return function(e) {
                    const t = e.type,
                        i = t === C.EarningTimeType.FutureApproximateWithIncorrectActual,
                        s = e.standardized,
                        r = e.estimate,
                        a = e.period,
                        o = e.date,
                        n = i ? null : e.reported,
                        l = null != n && null != r ? n - r : null,
                        u = e.revenueEstimate,
                        h = i ? null : e.revenueValue;
                    let d;
                    return null != t ? t < C.EarningTimeType.History ? d = t === C.EarningTimeType.FutureApproximate ? C.EarningType.EstimatedDate : C.EarningType.Future : null !== l && (d = l < 0 ? C.EarningType.Negative : C.EarningType.Positive) : null !== l ? d = l < 0 ? C.EarningType.Negative : C.EarningType.Positive : o > Date.now() && (d = C.EarningType.Future), {
                        standardized: s,
                        reported: n,
                        estimate: r,
                        revenueValue: h,
                        revenueEstimate: u,
                        period: a,
                        date: o,
                        type: d,
                        timeType: t ? ? void 0
                    }
                }({
                    type: e[8],
                    standardized: e[1],
                    estimate: e[2],
                    period: e[3],
                    date: e[4],
                    reported: e[5],
                    revenueEstimate: e[6],
                    revenueValue: e[7]
                })
            }
            var V = i(753199);
            class L extends V.LollipopStudyPaneViewBase {
                destroy() {
                    this._liveEventsEsdModel.liveEventsUpdate().unsubscribe(this, this._onLiveEventsUpdate), super.destroy()
                }
                renderer(e) {
                    const t = super.renderer(e);
                    if (null === t || null === this._liveEventIndicatorRenderer) return this._animationStartTime = null, null;
                    const i = this._model.drawTime().value();
                    return null === this._animationStartTime && (this._animationStartTime = i), this._liveEventIndicatorRenderer.setFrame(function(e) {
                        const t = Math.max(0, e) % 1500,
                            i = t % 500,
                            s = i < 200 ? 0 : (i - 200) / 300;
                        switch (Math.floor(t / 500)) {
                            case 0:
                                return {
                                    arc1Alpha: s,
                                    arc2Alpha: 0
                                };
                            case 1:
                                return {
                                    arc1Alpha: 1,
                                    arc2Alpha: s
                                };
                            default:
                                return {
                                    arc1Alpha: 1 - s,
                                    arc2Alpha: 1 - s
                                }
                        }
                    }(i - this._animationStartTime)), this._model.invalidate(p.InvalidationMask.cursor()), t
                }
                extraData(e) {
                    return A(e)
                }
                hasTooltip() {
                    return !1
                }
                async _createTooltipContent() {
                    return null
                }
                _onSymbolOrIntervalChanged() {
                    this._liveEventIndicatorRenderer = null, super._onSymbolOrIntervalChanged()
                }
                _updateImpl(e) {
                    this._liveEventIndicatorRenderer = null, super._updateImpl(e)
                }
                _getLollipopRendererData(e) {
                    const t = super._getLollipopRendererData(e),
                        i = (e.type === C.EarningType.Negative ? .5 : x.bottom) - t.style.lollipop.bottom;
                    return 0 !== i && (t.centerPoint = new c.Point(t.centerPoint.x, t.centerPoint.y - i)), t
                }
                _createRendererForLollipop(e, t) {
                    if (null !== this._liveEventIndicatorRenderer) return null;
                    const i = (0, d.ensureDefined)(this._lollipops[e.id]);
                    if (!this._liveEventsEsdModel.isLiveAtDate(i.date)) return null;
                    const {
                        centerPoint: s,
                        style: {
                            lollipop: r
                        }
                    } = e;
                    return this._liveEventIndicatorRenderer = new f({
                        centerPoint: s,
                        glyphWidth: r.width,
                        glyphHeight: r.height,
                        fillColor: r.strokeStyle,
                        outlineColor: r.backgroundColor
                    }), this._liveEventIndicatorRenderer
                }
                _recreateStyles() {
                    const e = this._model.dark().value(),
                        t = {
                            barLine: {
                                lineStyle: h.LINESTYLE_SOLID,
                                lineWidth: 1,
                                strokeStyle: "transparent"
                            },
                            lollipop: { ...x,
                                lineWidth: 1,
                                strokeStyle: D(),
                                backgroundColor: I(e),
                                fillCircle: !1,
                                text: {
                                    label: "",
                                    strokeStyle: "transparent",
                                    font: ""
                                }
                            }
                        };
                    this._defaultStyle = t, this._hoveredStyle = t, this._activeStyle = t, super._recreateStyles()
                }
                _onLiveEventsUpdate() {
                    this._source.updateAllViewsAndRepaint()
                }
                constructor(e, t, i, s) {
                    super(e, t, s), this._liveEventIndicatorRenderer = null, this._animationStartTime = null, this._liveEventsEsdModel = i, this._liveEventsEsdModel.liveEventsUpdate().subscribe(this, this._onLiveEventsUpdate)
                }
            }
            var k = i(122626),
                E = i(178674),
                R = i(535575),
                M = i(918693),
                B = i(478243),
                O = i(96533);
            const F = JSON.parse('{"light":"#2962ff26","dark":"#448aff33"}'),
                N = JSON.parse('{"light":"#9c27b026","dark":"#ea80fc33"}');
            var H = i(981561),
                W = i(389879);
            const U = JSON.parse('{"light":"#08998126","dark":"#22ab9433"}'),
                G = JSON.parse('{"light":"#ff980026","dark":"#ff980033"}');
            var z = i(17704),
                q = i(131721),
                $ = i(760641),
                Y = i(710136),
                j = i(167319),
                Z = function(e) {
                    return e.PositiveEarningFillPath = "m14.59 1.75 6.36 3.49A3.7 3.7 0 0 1 23 8.7v8.8q0 5.5-5.5 5.5h-10Q2 23 2 17.5V8.7q0-2.34 2.05-3.46l6.36-3.49a4.1 4.1 0 0 1 4.18 0", e.PositiveEarningStrokePath = "m13.75 3.29 6.36 3.48a2.1 2.1 0 0 1 1.14 1.93v8.8q0 3.75-3.75 3.75h-10q-3.75 0-3.75-3.75V8.7q0-1.3 1.14-1.93l6.36-3.48a2.4 2.4 0 0 1 2.5 0", e.PositiveEarningLabelPath = "M10 17.5v-9h5.5V10h-4v2.25h3v1.5h-3V16h4v1.5z", e.NegativeEarningFillPath = "M7.5 2h10Q23 2 23 7.5v8.8q0 2.34-2.05 3.46l-6.36 3.49a4.1 4.1 0 0 1-4.18 0l-6.36-3.49A3.7 3.7 0 0 1 2 16.3V7.5Q2 2 7.5 2", e.NegativeEarningStrokePath = "M7.5 3.75h10q3.75 0 3.75 3.75v8.8q0 1.3-1.14 1.93l-6.36 3.48q-1.25.69-2.5 0l-6.36-3.48a2.1 2.1 0 0 1-1.14-1.93V7.5q0-3.75 3.75-3.75", e.NegativeEarningLabelPath = "M10 16.5v-9h5.5V9h-4v2.25h3v1.5h-3V15h4v1.5z", e.DefaultEarningFillPath = "M7.5 2h10A5.5 5.5 0 0 1 23 7.5v10a5.5 5.5 0 0 1-5.5 5.5h-10A5.5 5.5 0 0 1 2 17.5v-10A5.5 5.5 0 0 1 7.5 2",
                        e.DefaultEarningStrokePath = "M7.5 3.75h10a3.76 3.76 0 0 1 3.75 3.75v10a3.76 3.76 0 0 1-3.75 3.75h-10a3.76 3.76 0 0 1-3.75-3.75v-10A3.76 3.76 0 0 1 7.5 3.75", e.DefaultEarningLabelPath = "M10 17V8h5.5v1.5h-4v2.25h3v1.5h-3v2.25h4V17z", e
                }({});
            var Q = i(233062),
                K = i(856057);

            function X(e, t, i) {
                Array.isArray(t) ? t.forEach(t => {
                    X(e, t, i)
                }) : "fill" === t.mode ? (e.fillStyle = i, e.fill(t.path)) : "stroke" === t.mode && (e.strokeStyle = i, e.stroke(t.path))
            }

            function J(e, t) {
                return {
                    background: {
                        bodyPath: {
                            path: new Path2D(e),
                            mode: "fill"
                        }
                    },
                    foreground: {
                        bodyPath: {
                            path: new Path2D(t),
                            mode: "fill"
                        },
                        borderPath: {
                            path: new Path2D(t),
                            mode: "stroke"
                        }
                    }
                }
            }
            const ee = J(Z.PositiveEarningFillPath, Z.PositiveEarningStrokePath),
                te = J(Z.NegativeEarningFillPath, Z.NegativeEarningStrokePath),
                ie = J(Z.DefaultEarningFillPath, Z.DefaultEarningStrokePath),
                se = {
                    background: {
                        bodyPath: [{
                            path: new Path2D("M7.5 2h10A5.5 5.5 0 0 1 23 7.5v10a5.5 5.5 0 0 1-5.5 5.5h-10A5.5 5.5 0 0 1 2 17.5v-10A5.5 5.5 0 0 1 7.5 2M2.58 15.1c-.7 0-1.23.27-1.58.7V9.7c.35-.39.89-.7 1.63-.7 1.02 0 1.92.9 2.79.9.69 0 1.23-.26 1.58-.7v6.1c-.35.4-.89.7-1.63.7-1.02 0-1.92-.9-2.79-.9"),
                            mode: "fill"
                        }]
                    },
                    foreground: {
                        bodyPath: [{
                            path: new Path2D("M7.5 3h10A4.47 4.47 0 0 1 22 7.5v10a4.47 4.47 0 0 1-4.5 4.5h-10A4.47 4.47 0 0 1 3 17.5v-10A4.47 4.47 0 0 1 7.5 3M2.58 15.1c-.7 0-1.23.27-1.58.7V9.7c.35-.39.89-.7 1.63-.7 1.02 0 1.92.9 2.79.9.69 0 1.23-.26 1.58-.7v6.1c-.35.4-.89.7-1.63.7-1.02 0-1.92-.9-2.79-.9"),
                            mode: "fill"
                        }],
                        borderPath: [{
                            path: new Path2D("M7.5 3h10A4.47 4.47 0 0 1 22 7.5v10a4.47 4.47 0 0 1-4.5 4.5h-10A4.47 4.47 0 0 1 3 17.5v-2.34c.48.14.98.45 1.5.65v1.69a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-10a3 3 0 0 0-3-3h-10a3 3 0 0 0-3 3v2.15c-.48-.22-.97-.51-1.5-.61V7.5A4.47 4.47 0 0 1 7.5 3"),
                            mode: "fill"
                        }, {
                            path: new Path2D("M5.37 12.3c-1.02 0-1.92-.9-2.79-.9q-1.05.02-1.58.7v-1.39c.35-.4.89-.71 1.63-.71 1.02 0 1.92.91 2.79.91.69 0 1.23-.27 1.58-.71v1.4c-.35.4-.89.7-1.63.7m0 2.7c-1.02 0-1.92-.91-2.79-.91-.7 0-1.23.27-1.58.71v-1.35c.35-.4.89-.7 1.63-.7 1.02 0 1.92.9 2.79.9.69 0 1.23-.26 1.58-.7v1.34c-.35.4-.89.71-1.63.71"),
                            mode: "fill"
                        }],
                        activePath: {
                            path: new Path2D("M5.37 12.3c-1.02 0-1.92-.9-2.79-.9q-1.05.02-1.58.7v-1.39c.35-.4.89-.71 1.63-.71 1.02 0 1.92.91 2.79.91.69 0 1.23-.27 1.58-.71v1.4c-.35.4-.89.7-1.63.7m0 2.7c-1.02 0-1.92-.91-2.79-.91-.7 0-1.23.27-1.58.71v-1.35c.35-.4.89-.7 1.63-.7 1.02 0 1.92.9 2.79.9.69 0 1.23-.26 1.58-.7v1.34c-.35.4-.89.71-1.63.71"),
                            mode: "fill"
                        }
                    }
                },
                re = {
                    background: {
                        path: new Path2D("M27 4C26.9999 1.23879 24.7612 -0.999853 22 -1C19.2387 -1 17.0001 1.23869 17 4C17 6.76142 19.2386 9 22 9C24.7613 8.99985 27 6.76133 27 4ZM22.502 0.999999V4.99609H19.5V3.99609H21.502V0.999999H22.502ZM15.3486 0.297851L16.0635 0.997069L19.291 -2.30078L18.5762 -3L15.3486 0.297851ZM24.709 -2.30078L27.9365 0.997069L28.6504 0.297851L25.4229 -3L24.709 -2.30078ZM16.3574 1.95312C16.0187 2.05693 15.6353 1.97706 15.3643 1.71191L14.6494 1.01269C14.4598 0.827208 14.3515 0.573841 14.3486 0.308593C14.3458 0.0434971 14.4484 -0.211849 14.6338 -0.401368L17.8613 -3.69922C18.2475 -4.09385 18.8807 -4.10096 19.2754 -3.71484L19.9902 -3.01563C20.1799 -2.83014 20.2881 -2.57677 20.291 -2.31152C20.2935 -2.08266 20.2163 -1.86185 20.0762 -1.68359C20.6802 -1.88799 21.327 -2 22 -2C22.6724 -1.99996 23.3184 -1.88763 23.9219 -1.68359C23.6106 -2.07951 23.6408 -2.65516 24.0088 -3.01563L24.7227 -3.71484L24.7969 -3.78027C24.9764 -3.9243 25.2014 -4.00246 25.4336 -4C25.6988 -3.99715 25.9522 -3.88878 26.1377 -3.69922L29.3652 -0.401368C29.7512 -0.00676301 29.7449 0.626414 29.3506 1.01269L28.6367 1.71191C28.4472 1.89755 28.1911 1.99987 27.9258 1.99707C27.8282 1.99602 27.7322 1.98053 27.6406 1.95215C27.8727 2.59123 28 3.28075 28 4C28 7.31367 25.3135 9.99982 22 10C18.6863 10 16 7.31371 16 4C16 3.28131 16.1257 2.5918 16.3574 1.95312Z"),
                        mode: "fill"
                    },
                    foreground: {
                        path: new Path2D("M22 -1C24.7612 -0.999853 26.9999 1.23879 27 4C27 6.76133 24.7613 8.99985 22 9C19.2386 9 17 6.76142 17 4C17.0001 1.23869 19.2387 -1 22 -1ZM21.502 0.999999V3.99609H19.5V4.99609H22.502V0.999999H21.502ZM19.291 -2.30078L16.0635 0.997069L15.3486 0.297851L18.5762 -3L19.291 -2.30078ZM28.6504 0.297851L27.9365 0.997069L24.709 -2.30078L25.4229 -3L28.6504 0.297851Z"),
                        mode: "fill"
                    }
                };

            function ae(e, t, i, s, r) {
                e.save(), e.setTransform(t), i.lollipop.fillCircle && i.lollipop.backgroundColor && X(e, s.background.bodyPath, i.lollipop.backgroundColor), i.lollipop.fillCircle && i.lollipop.fillStyle && X(e, s.foreground.bodyPath, i.lollipop.fillStyle), e.lineWidth = i.lollipop.lineWidth, (0, K.setLineStyle)(e, h.LINESTYLE_SOLID), s.foreground.borderPath && X(e, s.foreground.borderPath, i.lollipop.strokeStyle), i.lollipop.active && s.foreground.activePath && X(e, s.foreground.activePath, i.lollipop.text.strokeStyle), void 0 !== r ? function(e, t, i) {
                    const s = m;
                    e.beginPath(), e.arc(s.offsetX + s.dotCenterX, s.offsetY + s.dotCenterY, s.dotRadius, 0, 2 * Math.PI), e.fillStyle = t, e.fill(), void 0 !== i && (e.strokeStyle = i, e.lineWidth = s.outlineWidth, e.stroke())
                }(e, r, i.lollipop.backgroundColor) : i.lollipop.hasAlert && (X(e, re.background, i.lollipop.backgroundColor || "transparent"), X(e, re.foreground, i.lollipop.strokeStyle)), e.restore()
            }
            class oe extends Q.LollipopRenderer {
                _hitTestBox() {
                    const e = super._hitTestBox();
                    return (0, c.box)(e.min.add((0, c.point)(2, 2)), e.max.subtract((0, c.point)(2, 2)))
                }
                _drawLollipop(e) {
                    const t = this._data.style;
                    switch (t.type) {
                        case "Positive":
                            ! function(e, t, i, s) {
                                ae(e, t, i, ee, s)
                            }(e, this._matrix, t, this._data.liveEventColor);
                            break;
                        case "Negative":
                            ! function(e, t, i, s) {
                                ae(e, t, i, te, s)
                            }(e, this._matrix, t, this._data.liveEventColor);
                            break;
                        case "EstimatedDate":
                            ! function(e, t, i, s) {
                                ae(e, t, i, se, s)
                            }(e, this._matrix, t, this._data.liveEventColor);
                            break;
                        default:
                            ! function(e, t, i, s) {
                                ae(e, t, i, ie, s)
                            }(e, this._matrix, t, this._data.liveEventColor)
                    }
                }
                _drawLabel(e) {
                    let t;
                    const i = this._data.style;
                    switch (i.type) {
                        case "Positive":
                            t = new Path2D(Z.PositiveEarningLabelPath);
                            break;
                        case "EstimatedDate":
                            t = new Path2D(Z.DefaultEarningLabelPath);
                            break;
                        default:
                            t = new Path2D(Z.NegativeEarningLabelPath)
                    }(0, Q.drawLabel)(e, t, this._matrix, {
                        fillColor: i.lollipop.text.strokeStyle
                    })
                }
            }
            class ne extends Q.LollipopRenderer {
                _drawLabel(e) {
                    (0, Q.drawLabel)(e, ne._labelPath, this._matrix, {
                        fillColor: this._data.style.lollipop.text.strokeStyle
                    })
                }
            }
            ne._labelPath = new Path2D("M9.68 16.66q.77.34 1.82.34 1.07 0 1.86-.37.78-.38 1.21-1.04.43-.67.43-1.6 0-.74-.28-1.25a2 2 0 0 0-.86-.87 5 5 0 0 0-1.54-.56l-.97-.22q-.55-.13-.9-.3a1.3 1.3 0 0 1-.51-.45 1 1 0 0 1-.17-.6q0-.4.22-.7t.61-.45q.39-.16.88-.16.51 0 .9.16t.62.45q.17.2.25.46h1.56q-.08-.66-.45-1.19-.42-.6-1.15-.95A4 4 0 0 0 11.5 7q-.97 0-1.72.36-.76.36-1.18 1t-.42 1.5q0 .7.27 1.25.29.54.86.91.6.37 1.5.58l.96.2q.88.21 1.26.54.37.32.37.83v.01q0 .41-.23.73-.24.3-.65.49-.42.17-.96.17-.57 0-1.01-.16-.45-.17-.71-.47-.18-.2-.25-.44H8q.1.67.47 1.2.45.6 1.21.96");
            class le extends Q.LollipopRenderer {
                _drawLabel(e) {
                    (0, Q.drawLabel)(e, le._labelPath, this._matrix, {
                        fillColor: this._data.style.lollipop.text.strokeStyle
                    })
                }
            }
            le._labelPath = new Path2D("M14.5 11.5a3 3 0 0 0-3-3h-2v6h2V16H8V7h3.5a4.5 4.5 0 1 1 0 9v-1.5a3 3 0 0 0 3-3");
            var ue = i(470159),
                he = i(258130);

            function de(e, t, i) {
                if (null === e || i.aborted) return;
                const s = (0, he.createWVFromGetterAndSubscription)(() => e.eventForDate(t), e.liveEventsUpdate());
                return i.addEventListener("abort", () => s.destroy(), {
                    once: !0
                }), s
            }
            var ce = i(93738),
                pe = i(452938),
                _e = i(965735),
                ye = i(153855),
                me = i(186983),
                Se = i.n(me);
            const ve = "operator-IGrh36Fw",
                ge = ce.t(null, {
                    context: "Financial events lolipops"
                }, i(844009)),
                fe = ce.t(null, {
                    context: "Financial events lolipops"
                }, i(497096));

            function be(e) {
                if (!(0, ye.isFeatureEnabled)("alerts-on-lollipop") || 0 === e.length) return;
                const t = [ge, ...e.slice(0, 5).map(we)],
                    s = e.length - 5;
                var r;
                return s > 0 && t.push((r = s, ce.t(null, {
                    plural: "and {count} more alerts",
                    replace: {
                        count: r.toString()
                    },
                    count: r,
                    context: "Financial events lolipops"
                }, i(518719)))), {
                    icon: Se(),
                    tooltip: t.join("<br>"),
                    ariaLabel: fe
                }
            }

            function we(e) {
                const t = e.financialConditionTokens();
                return t ? function(e) {
                    const {
                        series: t,
                        operator: i,
                        value: s
                    } = e, r = [(0, pe.htmlEscape)(t), `<span class="${ve}">${(0,pe.htmlEscape)(i)}</span>`];
                    s && r.push((0, pe.htmlEscape)(s));
                    return (0, _e.forceRTLMarksStr)(r.join(" "))
                }(t) : ""
            }
            var Ce = i(461165);

            function Pe(e) {
                return JSON.stringify(e.map(e => {
                    const t = e.financialConditionTokens();
                    return [e.id().value(), t ? [t.series, t.operator, t.value] : null]
                }))
            }
            class xe {
                destroy() {
                    this._alertsCollection.destroy(), this._destroyAlertsListSubscriptions ? .(), this._model.mainSeries().dataEvents().symbolResolved().unsubscribe(this, this._updateAlerts)
                }
                matchingAlerts() {
                    return this._matchingAlerts.readonly()
                }
                _updateAlertsList(e) {
                    this._destroyAlertsListSubscriptions ? .(), this._destroyAlertsListSubscriptions = void 0,
                        e && (e.alerts().subscribe(this._updateAlerts), this._destroyAlertsListSubscriptions = () => e.alerts().unsubscribe(this._updateAlerts)), this._updateAlerts()
                }
                constructor(e) {
                    this._matchingAlerts = new Ce.WatchedValue([]), this._matchingAlertsSignature = Pe([]), this._updateAlerts = () => {
                        const e = this._alertsCollection.value();
                        let t = [];
                        if (e) {
                            const i = (0, r.unwrapSimpleSymbol)(this._model.mainSeries().actualSymbol()),
                                s = (0, r.unwrapSimpleSymbol)(this._model.mainSeries().proSymbol());
                            t = e.alerts().value().filter(e => (e.canDisplayOnEarningsLollipop(i) || e.canDisplayOnEarningsLollipop(s)) && e.active().value())
                        }
                        const i = Pe(t);
                        i !== this._matchingAlertsSignature && (this._matchingAlertsSignature = i, this._matchingAlerts.setValue(t))
                    }, this._model = e, this._alertsCollection = e.alertsCollection().spawn(), this._alertsCollection.subscribe(this._updateAlertsList.bind(this), {
                        callWithLast: !0
                    }), e.mainSeries().dataEvents().symbolResolved().subscribe(this, this._updateAlerts)
                }
            }
            class Ie extends V.LollipopStudyPaneViewBase {}
            class De extends Ie {
                destroy() {
                    this._esdAlertInfo.destroy(), this._hasAlert.destroy(), this._esdAlertModel.destroy(), super.destroy()
                }
                styles(e) {
                    return e ? $.darkThemeEarningsStyle : $.lightThemeEarningsStyle
                }
                extraData(e) {
                    return A(e)
                }
                afterUpdate(e, t, i, s) {
                    const r = this._source.getEstimate();
                    if (r && !this._source.hideLollipops()) {
                        const a = r.value.slice();
                        a[4] *= 1e3, this.addLollipop(e, t, i, s, r.index, a)
                    }
                }
                getStyle(e) {
                    const t = this._getLollipopStatus(e);
                    if (void 0 === e.type) return super.getStyle(e, t);
                    const i = t;
                    let s = i;
                    e.stack && (s += "_stack:" + e.stack);
                    let r = this._getStyleObject(e.type, s);
                    if (null !== r) return this._withAlertFlag(r, e.type);
                    if (this._stylesCache || (this._stylesCache = {}), !this._stylesCache[s]) {
                        r = this._getStyleObject(e.type, i);
                        const t = (0, B.clone)(r);
                        t && (e.stack && (t.lollipop.incHeight = ue.LollipopConstants.SpaceBetweenRows * e.stack), this._stylesCache[s] = t)
                    }
                    return this._withAlertFlag(this._stylesCache[s], e.type)
                }
                async _createTooltipContent(e, t) {
                    return (0, z.createEarningsLollipopTooltipContentProps)(e, {
                        dataSourceHub: this._model,
                        symbolInfo: this._model.mainSeries().symbolInfo(),
                        darkTheme: this._model.dark().value(),
                        formatDate: (e, t) => this._formatDate(e, t),
                        abortSignal: t,
                        alertEditorService: this._alertEditorService,
                        newsReadService: this._source.newsReadService(),
                        documents: this._documentsServices,
                        hostAnalysisServices: this._hostAnalysisServices,
                        alert: this._getEsdAlertInfo(e.type),
                        earningsCallItem: de(this._liveEventsEsdModel, e.date, t),
                        openSolution: this._openSolution
                    })
                }
                _showBarLine(e) {
                    return super._showBarLine(e) || this._model.mainSeries().properties().childs().esdShowBreaks.value()
                }
                _getLollipopRendererData(e) {
                    const t = super._getLollipopRendererData(e);
                    return this._liveEventsEsdModel ? .isLiveAtDate(e.date) && (t.liveEventColor = D()), t
                }
                _createRendererForLollipop(e, t) {
                    return new oe(e, new Y.HitTestResult(j.HitTarget.Custom, t), this._textWidthCache)
                }
                _recreateStyles() {
                    const e = this._model.dark().value(),
                        t = (0, $.earningsStyles)(e),
                        i = t.unknown,
                        s = {
                            barLine: {
                                lineStyle: h.LINESTYLE_DASHED,
                                lineWidth: 1,
                                strokeStyle: i
                            },
                            lollipop: { ...x,
                                lineWidth: 1.5,
                                importance: "earnings",
                                strokeStyle: i,
                                backgroundColor: I(e),
                                fillCircle: !0,
                                text: {
                                    label: "",
                                    strokeStyle: i,
                                    font: ""
                                }
                            }
                        },
                        r = {
                            lollipop: {
                                fillStyle: e ? W.dark : W.light
                            }
                        },
                        a = {
                            lollipop: {
                                active: !0,
                                fillStyle: i,
                                text: {
                                    strokeStyle: e ? O.dark : O.light
                                }
                            }
                        };
                    this._defaultStyle = (0, M.deepCopy)(s), this._hoveredStyle = (0, B.merge)((0, M.deepCopy)(s), r), this._activeStyle = (0, B.merge)((0, M.deepCopy)(s), a);
                    const o = (e, t, i) => {
                        const o = (0, M.deepCopy)(s);
                        return o.barLine.strokeStyle = e, o.lollipop.strokeStyle = e, o.lollipop.text.strokeStyle = e, o.type = t, r.lollipop.fillStyle = i, a.lollipop.fillStyle = e, {
                            default: o,
                            hovered: (0, B.merge)((0, M.deepCopy)(o), r),
                            active: (0, B.merge)((0, M.deepCopy)(o), a)
                        }
                    };
                    a.lollipop.text.strokeStyle = e ? O.dark : O.light;
                    const n = o(t.future, C.EarningType.Future, e ? N.dark : N.light),
                        l = o(t.estimatedDate, C.EarningType.EstimatedDate, e ? N.dark : N.light);
                    a.lollipop.text.strokeStyle = e ? O.dark : O.light;
                    const u = o(t.positive, C.EarningType.Positive, e ? U.dark : U.light);
                    s.lollipop.bottom = .5, a.lollipop.text.strokeStyle = e ? O.dark : O.light;
                    const d = o(t.negative, C.EarningType.Negative, e ? H.dark : H.light);
                    this._earningTypeStyles = {
                        Future: n,
                        Positive: u,
                        Negative: d,
                        EstimatedDate: l
                    }, this._stylesCache = null
                }
                _getStyleObject(e, t) {
                    const i = this._earningTypeStyles[e];
                    switch (t) {
                        case "default":
                            return i.default;
                        case "hovered":
                            return i.hovered;
                        case "active":
                            return i.active
                    }
                    return null
                }
                _onHasAlertChanged() {
                    this._source.updateAllViewsAndRepaint()
                }
                _withAlertFlag(e, t) {
                    return e.lollipop.hasAlert = T(t) && this._hasAlert.value(), e
                }
                _getEsdAlertInfo(e) {
                    return T(e) ? this._esdAlertInfo : void 0
                }
                constructor(e, t, i, s, r, a = null) {
                    super(e, t, s), this._alertEditorService = (0, E.serviceOrNull)(R.ALERT_EDITOR_SERVICE), this._liveEventsEsdModel = i, this._documentsServices = r, this._openSolution = a, this._esdAlertModel = new xe(e), this._esdAlertInfo = (0, k.combine)(be, this._esdAlertModel.matchingAlerts().weakReference()), this._hasAlert = (0, k.combine)(Te, this._esdAlertModel.matchingAlerts().weakReference()), this._hasAlert.subscribe(this._onHasAlertChanged.bind(this))
                }
            }

            function Te(e) {
                return e.length > 0
            }
            class Ae extends Ie {
                extraData(e) {
                    const t = e[1];
                    return {
                        numerator: e[2],
                        denominator: t,
                        date: e[3]
                    }
                }
                _createRendererForLollipop(e, t) {
                    return new ne(e, new Y.HitTestResult(j.HitTarget.Custom, t), this._textWidthCache)
                }
                async _createTooltipContent(e) {
                    return (0, z.createSplitsLollipopTooltipContentProps)(e, this._model.mainSeries().symbolInfo(), this._model.dark().value(), (e, t) => this._formatDate(e, t), this._hostAnalysisServices)
                }
                _recreateStyles() {
                    const e = this._model.dark().value(),
                        t = (0, q.splitsStyle)(e),
                        i = {
                            barLine: {
                                lineStyle: h.LINESTYLE_DASHED,
                                lineWidth: 1,
                                strokeStyle: t
                            },
                            lollipop: {
                                width: 23,
                                height: 23,
                                bottom: 1,
                                lineWidth: 1.5,
                                importance: "splits",
                                strokeStyle: t,
                                backgroundColor: e ? P.dark : P.light,
                                fillCircle: !0,
                                text: {
                                    label: "",
                                    strokeStyle: t,
                                    font: ""
                                }
                            }
                        },
                        s = {
                            lollipop: {
                                fillStyle: e ? G.dark : G.light
                            }
                        },
                        r = {
                            lollipop: {
                                fillStyle: t,
                                text: {
                                    strokeStyle: e ? O.dark : O.light
                                }
                            }
                        };
                    this._defaultStyle = i, this._hoveredStyle = (0, B.merge)((0, M.deepCopy)(i), s), this._activeStyle = (0, B.merge)((0, M.deepCopy)(i), r), this._stylesCache = null
                }
            }
            class Ve extends Ie {
                extraData(e) {
                    return {
                        amountDividends: e[1],
                        date: e[2],
                        adjustedAmountDividends: e[3],
                        paymentDate: e[4]
                    }
                }
                _createRendererForLollipop(e, t) {
                    return new le(e, new Y.HitTestResult(j.HitTarget.Custom, t), this._textWidthCache)
                }
                async _createTooltipContent(e) {
                    return (0, z.createDividendsLollipopTooltipContentProps)(e, this._model.mainSeries().symbolInfo(), this._model.dark().value(), (e, t) => this._formatDate(e, t), this._hostAnalysisServices)
                }
                _recreateStyles() {
                    const e = this._model.dark().value(),
                        t = (0, q.dividendsStyles)(e),
                        i = {
                            barLine: {
                                lineStyle: h.LINESTYLE_DASHED,
                                lineWidth: 1,
                                strokeStyle: t
                            },
                            lollipop: {
                                width: 23,
                                height: 23,
                                bottom: 1,
                                lineWidth: 1.5,
                                importance: "dividends",
                                strokeStyle: t,
                                backgroundColor: e ? P.dark : P.light,
                                fillCircle: !0,
                                active: !1,
                                text: {
                                    label: "",
                                    strokeStyle: t,
                                    font: ""
                                }
                            }
                        },
                        s = {
                            lollipop: {
                                fillStyle: e ? F.dark : F.light
                            }
                        },
                        r = {
                            lollipop: {
                                fillStyle: t,
                                text: {
                                    strokeStyle: e ? O.dark : O.light
                                }
                            }
                        };
                    this._defaultStyle = i, this._hoveredStyle = (0, B.merge)((0, M.deepCopy)(i), s), this._activeStyle = (0, B.merge)((0, M.deepCopy)(i), r), this._stylesCache = null
                }
                _getMoreFinancialsLinkText() {
                    return (0, z.getMoreFinancialsDividendsLinkText)(this._model.mainSeries().symbolInfo())
                }
            }
            var Le = i(556423),
                ke = i(572193),
                Ee = i(137195);
            const Re = Le.sortSourcesPreOrdered.Dividends,
                Me = Le.sortSourcesPreOrdered.Splits,
                Be = Le.sortSourcesPreOrdered.Earnings;
            class Oe extends ke.LollipopStudyBase {
                id() {
                    return Ee.ESDEntityIds.Dividends
                }
                zorder() {
                    return Re
                }
                isValid(e) {
                    const t = e[2];
                    return (0, B.isNumber)(t)
                }
                state(e, t) {
                    const i = super.state(e, t);
                    return i.data.version = 2, i
                }
                restoreData(e) {
                    (e.version ? ? 1) < 2 && e.data.forEach(e => {
                        e.value[3] = null
                    }), super.restoreData(e)
                }
                _createViews() {
                    this._paneView = new Ve(this._model, this, this._hostAnalysisServices), super._createViews()
                }
                _externalVisibilityProperty() {
                    return this._model.mainSeries().properties().childs().esdShowDividends
                }
            }
            class Fe extends ke.LollipopStudyBase {
                id() {
                    return Ee.ESDEntityIds.Splits
                }
                zorder() {
                    return Me
                }
                isValid(e) {
                    const t = e[3];
                    return (0, B.isNumber)(t)
                }
                _createViews() {
                    this._paneView = new Ae(this._model, this, this._hostAnalysisServices), super._createViews()
                }
                _externalVisibilityProperty() {
                    return this._model.mainSeries().properties().childs().esdShowSplits
                }
            }
            class Ne extends ke.LollipopStudyBase {
                destroy() {
                    this._liveEventsEsdTopPaneView ? .destroy(), this._liveEventsEsdTopPaneView = null, this._liveEventsEsdModel ? .destroy(), this._liveEventsEsdModel = null, super.destroy()
                }
                id() {
                    return Ee.ESDEntityIds.Earnings
                }
                zorder() {
                    return Be
                }
                isValid(e) {
                    const t = e[3],
                        i = e[4];
                    return (0, B.isNumber)(t) && (0, B.isNumber)(i)
                }
                isLollipopHiddenAt(e) {
                    return super.isLollipopHiddenAt(e) && e !== function(e) {
                        const t = e.last();
                        return null === t ? null : T(A(t.value).type) ? t.index : null
                    }(this.data())
                }
                restoreData(e) {
                    super.restoreData(e);
                    let t = null;
                    if (e.estimate || e.pointSets && null == e.pointSetsVersion);
                    else if (e.pointSets && "1" === e.pointSetsVersion) {
                        const i = this._getSymbol();
                        if (null !== i) {
                            const s = i.split(":")[1].toUpperCase();
                            e.pointSets[i] ? t = e.pointSets[i].estimate : e.pointSets[s] && (t = e.pointSets[s].estimate)
                        }
                    } else null != e.estimatePlotRow && "2" === e.pointSetsVersion && (t = e.estimatePlotRow);
                    this._estimatePlotRow = t
                }
                getEstimate() {
                    return this._estimatePlotRow
                }
                newsReadService() {
                    return this._newsReadService
                }
                topPaneViews(e) {
                    return window.TradingView.printing || this.isSourceHidden() || !this.wasCompletedBefore() ? null : this._liveEventsEsdTopPaneView && this._liveEventsEsdModel ? .hasLiveEvent() ? [this._liveEventsEsdTopPaneView] : null
                }
                updateAllViews(e) {
                    super.updateAllViews(e), this._liveEventsEsdTopPaneView ? .update(e)
                }
                _createViews() {
                    var e, t;
                    this._liveEventsEsdModel || (this._liveEventsEsdModel = (e = this._model, null === (t = this._liveEarningsEventsService) ? null : new u(e, t))), null === this._liveEventsEsdModel || this._liveEventsEsdTopPaneView || (this._liveEventsEsdTopPaneView = new L(this._model, this, this._liveEventsEsdModel, this._hostAnalysisServices)), this._paneView = new De(this._model, this, this._liveEventsEsdModel ? ? null, this._hostAnalysisServices, this._documentsServices, this._solutionOpener), super._createViews()
                }
                _externalVisibilityProperty() {
                    return this._model.mainSeries().properties().childs().esdShowEarnings
                }
                _getSymbol() {
                    return this._series.symbolInfo() ? .base_name[0].toLowerCase() ? ? null
                }
                constructor(e) {
                    super(e), this._estimatePlotRow = null, this._newsReadService = e.newsReadService ? ? null
                }
            }
        },
        494756(e, t, i) {
            "use strict";
            i.d(t, {
                ExpectedMoveStudy: () => L
            });
            var s = i(767402),
                r = i(502692),
                a = i(299594),
                o = i(329690),
                n = i(722071),
                l = i(486770),
                u = i(712072),
                h = i(677772),
                d = i(600801);
            class c extends u.PriceAxisView {
                _updateRendererData(e, t, i) {
                    e.visible = !1;
                    const s = this._source.properties().childs();
                    if (!s.visible.value() || !this._isLabelVisibleAccordinglyToProperties()) return;
                    const r = s.graphics.childs().em ? .childs()[this._data.styleId] ? .childs()[this._data.line] ? .childs();
                    if (void 0 === r || !r.visible.value()) return;
                    const a = this._source.priceScale();
                    if (null === a || a.isEmpty()) return;
                    const n = (0, o.expectedMoveAnchor)(this._source),
                        u = this._source.firstValue(),
                        c = this._source.model().timeScale();
                    if (null === n || null === u || c.isEmpty()) return;
                    const p = "topLine" === this._data.line ? 1 : -1,
                        _ = (0, d.expirationsFromLastBar)(this._data.expirations, n.index);
                    if (0 === _.length) return;
                    const y = (0, h.expectedMoveLineAtX)({
                        ts: c,
                        ps: a,
                        firstValue: u,
                        lastBarIndex: n.index,
                        close: n.close,
                        expirations: _
                    }, p, c.width());
                    if (null === y) return;
                    const {
                        y: m,
                        price: S
                    } = y, v = (0, l.resetTransparency)(r.color.value());
                    i.background = v, i.textColor = this.generateTextColor(v), i.coordinate = m, e.text = a.getFormattedValues(S, u, a.isPercentage(), this._source.formatter().format(S)).text, e.visible = !0, e.selectedMarkColor = this._source.model().selection().isSelected(this._source) ? v : void 0
                }
                _isLabelVisibleAccordinglyToProperties() {
                    return this._source.model().properties().childs().scalesProperties.childs().showStudyLastValue.value() && this._source.properties().childs().showLabelsOnPriceScale.value()
                }
                constructor(e, t) {
                    super(), this._source = e, this._data = t
                }
            }
            var p = i(192997);
            var _ = i(999053),
                y = i(402536),
                m = i(345224),
                S = i(880098),
                v = i(938029),
                g = i(93738);
            const f = ["emHigh", "emLow", "emMove", "emIv", "emExpiration", "emDte"];

            function b() {
                return f.map((e, t) => ({
                    id: e,
                    index: t,
                    orderIndex: t,
                    title: w[t],
                    visible: !1
                }))
            }
            const w = ["", "", g.t(null, {
                context: "Expected move tooltip"
            }, i(403742)), g.t(null, {
                context: "Expected move tooltip"
            }, i(968661)), g.t(null, {
                context: "Expected move tooltip"
            }, i(871959)), g.t(null, {
                context: "Expected move tooltip, days to expiration"
            }, i(915633))];
            var C = i(620399);
            var P = i(590863);
            const x = new y.PercentageFormatter({
                decimalPlaces: 1
            });
            class I {
                getItems() {
                    return this._emptyValues
                }
                getValues() {
                    const e = (0, o.expectedMoveAnchor)(this._study),
                        t = this._study.graphics().em().values().next().value,
                        i = this._model.crosshairSource(),
                        s = null === e || void 0 === t ? null : (r = (0, d.expirationsFromLastBar)(t, e.index), a = e.index, null === (n = i.visible ? i.index : null) || n < a || 0 === r.length ? null : r.find(e => e.time >= n) ? ? null);
                    var r, a, n;
                    const l = this._study.isVisible(),
                        u = (0, C.expectedMoveCrosshairLines)(this._study, this._model);
                    return function(e) {
                        const {
                            expectedMove: t,
                            high: i,
                            low: s,
                            expiration: r,
                            close: a,
                            formatPrice: o,
                            formatPercent: n,
                            formatExpiration: l,
                            notAvailable: u,
                            valueColor: h
                        } = e, d = new Array(f.length).fill(u), c = new Array(f.length).fill(h), p = new Array(f.length).fill(null !== t), _ = (e, i) => {
                            p[e] = null !== t && null !== i, c[e] = void 0, null !== i && null !== i.price && (d[e] = o(i.price), c[e] = i.color)
                        };
                        if (_(0, i), _(1, s), null !== t) {
                            const e = null === a || 0 === a ? null : t.move / a * 100;
                            d[2] = `±${o(t.move)}${null===e?"":` (±${n(e)})`}`, d[3] = n(t.iv), d[5] = String(t.dte), null !== r && (d[4] = l(r))
                        }
                        return b().map((e, t) => ({ ...e,
                            value: d[t],
                            visible: p[t],
                            color: c[t]
                        }))
                    }({
                        expectedMove: s,
                        high: u ? .high ? ? null,
                        low: u ? .low ? ? null,
                        expiration: null === s ? null : new Date(1e3 * s.exp),
                        close: e ? .close ? ? null,
                        formatPrice: (0, P.expectedMovePriceFormatter)(this._study),
                        formatPercent: e => x.format(e),
                        formatExpiration: e => this._formatExpiration(e),
                        notAvailable: S.notAvailable,
                        valueColor: this._model.dark().value() ? m.dark : m.light
                    }).map(e => ({ ...e,
                        visible: e.visible && l
                    }))
                }
                _formatExpiration(e) {
                    return function(e, t) {
                        const i = new Date((0, v.toChartClockTime)(e, t.timezone, t.isDWM));
                        return t.isDWM ? t.formatDate(i) : t.formatDateTime(i)
                    }(e.getTime(), {
                        isDWM: this._model.mainSeries().isDWM(),
                        timezone: (0, v.getTimezoneName)({
                            model: () => this._model
                        }) ? ? null,
                        formatDate: e => this._model.dateFormatter().format(e),
                        formatDateTime: e => this._model.dateTimeFormatter().format(e)
                    })
                }
                constructor(e, t) {
                    this._emptyValues = b().map(e => ({ ...e,
                        value: S.notAvailable
                    })), this._study = e, this._model = t
                }
            }
            var D = i(350128);
            class T extends D.StudyChartFloatingTooltipView {
                _itemTitle(e, t, i, s) {
                    return 0 === t ? {
                        titleText: i,
                        titleInputs: s
                    } : {
                        titleText: e.title,
                        titleInputs: ""
                    }
                }
            }
            var A = i(739561);
            const V = new Map([
                ["RE10161", {
                    title: "No listed options for this symbol",
                    error: "Select an underlying with listed options."
                }],
                ["RE10162", {
                    title: "Expected move isn't available on this interval",
                    error: "Switch to a time-based interval of 1 minute or higher to view the indicator."
                }]
            ]);
            class L extends a.Study {
                destroy() {
                    const e = this.model().crosshairSource();
                    e.moved().unsubscribe(this, this._onCrosshairChanged), e.cleared().unsubscribe(this, this._onCrosshairChanged), this.series().isInReplay().unsubscribe(this._onReplayChanged), super.destroy()
                }
                expectedMoveAnchor() {
                    if (!this.series().isInReplay().value()) return this._latestBarAnchor();
                    const e = this.model().timeScale();
                    return (0, o.replayAnchor)(this._replayStartBar, this.symbolSource().symbol(), this._lastTradeBar(), t => e.timePointToIndex(t, r.SearchMode.Exact))
                }
                chartFloatingTooltipValuesProvider() {
                    return null === this._chartFloatingTooltipValuesProvider && (this._chartFloatingTooltipValuesProvider = new I(this, this.model())), this._chartFloatingTooltipValuesProvider
                }
                firstValue() {
                    return this.series().firstValue()
                }
                preferredZOrder() {
                    return s.PreferredZOrder.AfterMainSeries
                }
                _createGraphicsPriceAxisViews() {
                    const e = [];
                    return this.graphics().em().forEach((t, i) => {
                        const s = Array.from(t, ({
                            time: e,
                            move: t
                        }) => ({
                            time: e,
                            move: t
                        }));
                        0 !== s.length && e.push(new c(this, {
                            styleId: i,
                            line: "topLine",
                            expirations: s
                        }), new c(this, {
                            styleId: i,
                            line: "bottomLine",
                            expirations: s
                        }))
                    }), e
                }
                _createdChartFloatingTooltipView() {
                    return new T(this, this.model())
                }
                _postProcessGraphics() {
                    super._postProcessGraphics(), this._requestExpirationTickmarks()
                }
                _computeFutureGraphicsBoundary() {
                    return function(e, t) {
                        const i = new Set;
                        for (const [, s] of e)
                            for (const e of (0, d.expirationsFromLastBar)(s, t)) i.add(e.time);
                        if (0 === i.size) return null;
                        const s = Array.from(i).sort((e, t) => e - t);
                        null !== t && s.unshift(t);
                        const r = s[s.length - 1];
                        let a = 1 / 0;
                        for (let e = 1; e < s.length; e++) a = Math.min(a, s[e] - s[e - 1]);
                        return {
                            index: Number.isFinite(a) ? r + a : r,
                            rightMarginPx: Math.ceil(p.expirationPointOuterRadius)
                        }
                    }(this.graphics().em(), this.expectedMoveAnchor() ? .index ? ? null)
                }
                async _getPropertyDefinitionsViewModelClass() {
                    const {
                        ExpectedMoveDefinitionsViewModel: e
                    } = await Promise.all([i.e(1397), i.e(64751), i.e(61779), i.e(66518), i.e(68381)]).then(i.bind(i, 314118));
                    return e
                }
                _createStudyError(e) {
                    const t = function(e) {
                        return (0, A.resolveStudyErrorByCode)(e, V)
                    }(e);
                    return void 0 === t ? super._createStudyError(e) : (0, _.createStudyError)(t, this.symbolSource().symbolInfo() ? .exchange)
                }
                _requestExpirationTickmarks() {
                    const e = this.futureGraphicsBoundary().value(),
                        t = this.series().bars().lastIndex();
                    null !== e && null !== t && e.index > t && this.series().requestFutureTickmarks(e.index - t, !0)
                }
                _latestBarAnchor() {
                    const e = this.series();
                    return (0, o.withLastTradeClose)((0, o.latestBarAnchor)(e.data().bars()), e.style(), e.data().lastProjectionPrice ? ? e.quotes() ? .last_price)
                }
                _lastTradeBar() {
                    const e = this.series().quotes(),
                        t = this.series().syncModel() ? .barBuilder();
                    return null === e || void 0 === e.last_price || void 0 === e.lp_time || void 0 === t ? null : {
                        time: t.alignTimeIfPossible(1e3 * e.lp_time) / 1e3,
                        close: e.last_price
                    }
                }
                _onCrosshairChanged() {
                    const e = (0, n.highlightedExpiration)(this.graphics(), this.model().crosshairSource());
                    e !== this._highlightedExpiration && (this._highlightedExpiration = e, this.model().lightUpdate())
                }
                constructor(e) {
                    super(e), this._highlightedExpiration = null, this._replayStartBar = null, this._chartFloatingTooltipValuesProvider = null, this._onReplayChanged = e => {
                        const t = e ? this._latestBarAnchor() : null,
                            i = null === t ? null : this.model().timeScale().indexToTimePoint(t.index);
                        this._replayStartBar = null === t || null === i ? null : {
                            symbol: this.symbolSource().symbol(),
                            time: i,
                            close: t.close
                        }
                    };
                    const t = this.model().crosshairSource();
                    t.moved().subscribe(this, this._onCrosshairChanged), t.cleared().subscribe(this, this._onCrosshairChanged), this.series().isInReplay().subscribe(this._onReplayChanged)
                }
            }
        },
        203301(e, t, i) {
            "use strict";
            i.d(t, {
                ExtendedStudyDataSource: () => l
            });
            var s = i(826408),
                r = i(780807),
                a = i(999053),
                o = i(540725),
                n = i(551765);
            class l extends r.StudyDataSource {
                graphics() {
                    return this._graphics
                }
                stopAndStealData() {
                    (0, s.assert)(this.isActive(), "Couldn't steal data from non-active data source"), this.stop();
                    const e = this.plots(),
                        t = this._graphics.extract();
                    return this._createPlots(), {
                        plots: e,
                        graphics: t
                    }
                }
                clearData() {
                    this._graphics.clear(), super.clearData()
                }
                _createStudyError(e) {
                    const {
                        errorDescription: t,
                        studyFeature: i,
                        studyAccessBlocked: s
                    } = (0, o.resolveStudyErrorDescription)(e, this.metaInfo());
                    return (0, a.createStudyError)(t, this._series.symbolInfo() ? .exchange, i, s)
                }
                constructor(e, t, i, s) {
                    super(e, t.seriesSource(), i, s), this._updateGraphics = (e, t, i) => {
                        null !== t && this._graphics.applyUpdate(t, i)
                    }, this._series = t, this._graphics = new n.LiveStudyGraphics(s.graphics), this.dataUpdated().subscribe(this, this._updateGraphics)
                }
            }
        },
        560999(e, t, i) {
            "use strict";
            i.d(t, {
                Fundamental: () => b
            });
            var s = i(826408),
                r = i(93738);
            const a = new Set(["STD;Fund_buyback_yield", "STD;Fund_dividend_yield_calculated", "STD;Fund_earnings_yield", "STD;Fund_market_cap_basic", "STD;Fund_price_earnings_growth_ratio", "STD;Fund_price_book", "STD;Fund_price_cash_flow", "STD;Fund_price_earnings", "STD;Fund_price_free_cash_flow", "STD;Fund_price_sales", "STD;Fund_price_tangible_book"]);
            var o = i(299594),
                n = i(960475),
                l = i(307866),
                u = i(897128);
            class h extends u.StudyPriceAxisView {
                _updatePaneRendererData(e) {
                    e.text = "", this._showPaneLabel() && (e.text = this._fundamental.labelTitle(), e.visible = !0)
                }
                constructor(e, t) {
                    super(e, t), this._fundamental = e
                }
            }
            var d = i(14576);
            class c extends d.StudyPriceLineAxisView {
                _isVisible() {
                    return this._model.properties().childs().scalesProperties.childs().showFundamentalLastValue.value() && this._study.properties().childs().styles.childs()[this._plotname].childs().trackPrice.value()
                }
                constructor(e, t) {
                    super(e, t), this._model = e.model()
                }
            }
            var p = i(110464),
                _ = i(735931),
                y = i(999053);
            const m = r.t(null, void 0, i(842635));
            class S extends _.StudyStatusProvider {
                sourceStatusText() {
                    const e = this._source.status();
                    return e.type === y.StudyStatusType.Error && ["resolve_error", "Symbol resolve error:", "Invalid symbol:"].some(t => e.errorDescription.error.startsWith(t)) ? m : super.sourceStatusText()
                }
            }
            var v = i(304535),
                g = i(546798),
                f = i(608996);
            class b extends o.Study {
                symbol() {
                    return this._symbolProperty ? .value() || this.symbolSource().symbol()
                }
                hasOwnSymbol() {
                    return Boolean(this._symbolProperty ? .value())
                }
                currency() {
                    if (!this._currencyInputProperty) return super.currency();
                    const e = this._currencyInputProperty.value();
                    if (e && "Default" !== e) {
                        const t = this._availableCurrencies.value();
                        return null !== t ? t.currencyIdByCode(e) : null
                    }
                    return this.symbolSource().currency()
                }
                setCurrency(e) {
                    if (!this._currencyInputProperty) return super.setCurrency(e);
                    const t = this._availableCurrencies.value();
                    if (null === t) return void(this._pendingCurrencyId = e);
                    const i = e ? t.currencyCodeById(e) ? ? "Default" : "Default";
                    this._currencyInputProperty.setValue(i)
                }
                labelTitle() {
                    return this.title(g.TitleDisplayTarget.StatusLine, !0)
                }
                hasStateForAlert() {
                    const e = this.metaInfo().scriptIdPart,
                        t = this.symbolSource().symbolInfo() ? .type;
                    return function(e) {
                        return a.has(e)
                    }(e) && "stock" === t && super.hasStateForAlert()
                }
                titleInParts(e, t, i, s, r) {
                    return [this._title(e, !!t)]
                }
                statusProvider(e) {
                    return new S(this)
                }
                destroy() {
                    this.symbolSource().symbolChanged().unsubscribe(null, this._updateAlertCreationAvailableBound), super.destroy()
                }
                _getCurrencyInputProperty() {
                    const e = this.metaInfo().inputs.find(e => "Currency" === e.name);
                    return e ? (0, s.ensureDefined)(this.properties().childs().inputs.child(e.id)) : null
                }
                _createPriceAxisView(e) {
                    return new h(this, {
                        plotName: e
                    })
                }
                _createPriceLineAxisView(e) {
                    return new c(this, e)
                }
                _defaultErrorTitle() {
                    return "Metric error"
                }
                _title(e, t) {
                    const s = this.metaInfo();
                    let a = r.t(this.name(t), {
                        context: "study"
                    }, i(884693));
                    const o = s.financialPeriod;
                    if (void 0 !== o && !(0, l.isNoAggregatedFinancialPeriod)(o)) {
                        a = `${a} · ${t?(0,n.financialPeriodToShortString)(o):(0,n.financialPeriodToString)(o)}`
                    }
                    const u = e === g.TitleDisplayTarget.Alerts ? {} : this._titleInputs((0, v.toInputDisplayFlags)(e), !0),
                        h = Object.keys(u);
                    return h.length > 0 && (a = `${r.t(u[h[0]],{context:"study"},i(884693))} · ${a}`), a
                }
                _titleInputsOptions(e, t, i) {
                    return { ...super._titleInputsOptions(e, t, i),
                        skipOptionalEmptySymbolInputs: !0,
                        allowedInputTypes: [p.StudyInputType.Symbol]
                    }
                }
                _titleInputs(e, t, i) {
                    const s = super._titleInputs(e, t, i);
                    if (!this.hasOwnSymbol()) return s;
                    const r = this.resolvedSymbolInfoBySymbol(this.symbol());
                    if (!(null !== r && (0, f.isCryptoSymbol)(r.typespecs) && !(0, l.isNoAggregatedFinancialPeriod)(this.metaInfo().financialPeriod))) return s;
                    const a = r ? .base_currency || null;
                    return this._symbolInput && a && (s[this._symbolInput.id] = a), s
                }
                constructor(...e) {
                    super(...e), this._symbolProperty = null, this._symbolInput = null, this._availableCurrencies.subscribe(e => {
                        void 0 !== this._pendingCurrencyId && null !== e && (this.setCurrency(this._pendingCurrencyId), this._pendingCurrencyId = void 0)
                    }, {
                        once: !0
                    }), this._symbolInput = this.metaInfo().inputs.find(e => e.type === p.StudyInputType.Symbol) ? ? null, this._symbolInput && (this._symbolProperty = this.properties().childs().inputs.child(this._symbolInput.id) ? ? null), this.symbolSource().symbolChanged().subscribe(null, this._updateAlertCreationAvailableBound)
                }
            }
        },
        722071(e, t, i) {
            "use strict";

            function s(e, t) {
                if (!t.visible) return null;
                const i = t.index;
                for (const t of e.em().values())
                    for (const e of t)
                        if (e.time === i) return i;
                return null
            }
            i.d(t, {
                highlightedExpiration: () => s
            })
        },
        192997(e, t, i) {
            "use strict";
            i.d(t, {
                expirationPointDiameter: () => s,
                expirationPointOuterRadius: () => a,
                highlightedPointBorderWidth: () => r
            });
            const s = 7,
                r = 2,
                a = s / 2 + r
        },
        720844(e, t, i) {
            "use strict";
            i.d(t, {
                buildOvpRendererRows: () => g,
                calcOvpRowBand: () => r,
                findOvpBarAtPoint: () => p,
                isOvpColumnLabelWidthAvailable: () => u,
                isOvpColumnRenderable: () => n,
                isOvpColumnVisible: () => a,
                isOvpRowLabelHeightAvailable: () => l,
                isOvpRowVisible: () => o,
                isOvpSegmentDrawn: () => d,
                ovpColumnLengthScale: () => h,
                ovpRowBarLength: () => c,
                resolveOvpWallLabels: () => m
            });
            var s = i(903919);

            function r(e, t, i) {
                const s = Math.max(Math.round(t * i), 1);
                return {
                    top: Math.round(e * i) - Math.floor(s / 2),
                    height: s
                }
            }

            function a(e, t, i, s) {
                const r = i > 0 ? e : e - t;
                return r <= s && r + t >= 0
            }

            function o(e, t, i) {
                return e + t / 2 >= 0 && e - t / 2 <= i
            }

            function n(e) {
                return e >= 2
            }

            function l(e) {
                return e >= 2
            }

            function u(e) {
                return e >= 32
            }

            function h(e) {
                return e <= 0 ? 1 : Math.max((e - 8) / e, .9)
            }

            function d(e, t) {
                return e * t >= .5
            }

            function c(e) {
                let t = 0;
                for (const i of e.segments) t += i.length;
                return t
            }

            function p(e, t, i, r, a) {
                const o = e.x + t * e.maxLength;
                if (i < Math.min(e.x, o) || i > Math.max(e.x, o)) return null;
                const n = t * (i - e.x);
                if (n < 0) return null;
                const l = Math.max(e.barHeight, 1) / 2,
                    u = function(e, t) {
                        if (0 === e.length) return 0;
                        const i = e[0].y <= e[e.length - 1].y;
                        return (0, s.lowerbound)(e, t, (e, t) => i ? e.y < t : e.y > t)
                    }(e.rows, r);
                for (let t = Math.max(u - 1, 0); t < Math.min(u + 1, e.rows.length); t++) {
                    const i = e.rows[t];
                    if (!_(i, r, l)) continue;
                    const s = y(i, n, a);
                    if (null !== s) return s
                }
                return null
            }

            function _(e, t, i) {
                return t >= e.y - i && t < e.y + i
            }

            function y(e, t, i) {
                let s = 0;
                for (const r of e.segments)
                    if (d(r.length, i) && (s += r.length, t <= s)) return {
                        strike: e.strike,
                        kind: r.kind
                    };
                return null
            }

            function m(e, t, i, s) {
                if (void 0 === e) return [];
                const r = [];
                return "pw" !== e && t.callsVolumeVisible && r.push({
                    text: t.cvwText,
                    color: t.cvwColor,
                    backgroundColor: s,
                    side: "axis",
                    showText: i
                }), "cw" !== e && t.putsVolumeVisible && r.push({
                    text: t.pvwText,
                    color: t.pvwColor,
                    backgroundColor: s,
                    side: "tip",
                    showText: i
                }), r
            }

            function S(e, t, i) {
                return i.stacked ? [{
                    length: (e.callLength ? ? 0) * t,
                    color: i.call,
                    kind: "call"
                }, {
                    length: (e.putLength ? ? 0) * t,
                    color: i.put,
                    kind: "put"
                }] : [{
                    length: e.totalLength * t,
                    color: i.single,
                    kind: v(e)
                }]
            }

            function v(e) {
                return null !== e.callLength && null === e.putLength ? "call" : null !== e.putLength && null === e.callLength ? "put" : null
            }

            function g(e, t, i, s, r) {
                const a = [];
                for (let o = 0; o < e.rows.length; o++) {
                    const n = e.rows[o];
                    if (n.totalLength <= 0) continue;
                    const l = e.profile.rows[o];
                    a.push({
                        y: n.y,
                        strike: l.price,
                        segments: S(n, t, i),
                        label: null === s ? null : s(l),
                        wallLabels: null === r ? [] : r(l, n.y)
                    })
                }
                return a
            }
        },
        581563(e, t, i) {
            "use strict";

            function s(e, t) {
                switch (t) {
                    case "onlyCalls":
                        return {
                            color: e.callsColor,
                            transparency: e.callsTransparency
                        };
                    case "onlyPuts":
                        return {
                            color: e.putsColor,
                            transparency: e.putsTransparency
                        };
                    case "callsAndPuts":
                        return null;
                    case "callsPlusPuts":
                        return {
                            color: e.callsPlusPutsColor,
                            transparency: e.callsPlusPutsTransparency
                        };
                    case "callsMinusPuts":
                        return {
                            color: e.callsMinusPutsColor,
                            transparency: e.callsMinusPutsTransparency
                        };
                    case "putCall":
                        return {
                            color: e.putcDividedWithCallsColor,
                            transparency: e.putcDividedWithCallsTransparency
                        }
                }
            }
            i.d(t, {
                ovpModeColorProps: () => s
            })
        },
        503856(e, t, i) {
            "use strict";
            i.d(t, {
                LinearRegressionStudy: () => n
            });
            var s = i(826408),
                r = i(62663),
                a = i(38115),
                o = i(268372);
            class n extends a.NonSeriesStudy {
                startIndex() {
                    const e = this.customData();
                    if (null == e || null == this._indexes) return null;
                    const t = this._indexes[e.startIndex];
                    return t !== r.INVALID_TIME_POINT_INDEX ? t : null
                }
                endIndex() {
                    const e = this.customData();
                    if (null == e || null == this._indexes) return null;
                    const t = this._indexes[e.endIndex];
                    return t !== r.INVALID_TIME_POINT_INDEX ? t : null
                }
                baseLine() {
                    const e = this.customData();
                    return null != e ? e.baseLine : null
                }
                downLine() {
                    const e = this.customData();
                    return null != e ? e.downLine : null
                }
                upLine() {
                    const e = this.customData();
                    return null != e ? e.upLine : null
                }
                pearsons() {
                    const e = this.customData();
                    return null != e && void 0 !== e.pearsons ? e.pearsons : null
                }
                isVisible() {
                    if (!this.properties().childs().visible.value() || !this.isActualInterval()) return !1;
                    const e = (0, s.ensureDefined)(this.properties().childs().styles.childs());
                    return e.upLine.childs().display.value() !== o.StudyPlotDisplayTarget.None || e.downLine.childs().display.value() !== o.StudyPlotDisplayTarget.None || e.baseLine.childs().display.value() !== o.StudyPlotDisplayTarget.None
                }
                _createViews() {
                    super._createViews(), Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 337521)).then(({
                        LinearRegressionPaneView: e
                    }) => {
                        this._setPaneViews([new e(this.model(), this)])
                    })
                }
            }
        },
        572193(e, t, i) {
            "use strict";
            i.d(t, {
                LollipopStudyBase: () => c
            });
            var s = i(299594),
                r = i(62663),
                a = i(725050),
                o = i(916031),
                n = i(885278),
                l = i(393614);
            var u = i(946303);

            function h(e) {
                return !e.isSourceHidden() && e.wasCompletedBefore()
            }
            const d = Date.UTC(2024, 1, 1);
            class c extends s.Study {
                destroy() {
                    this._paneView.destroy(), this._destroyPropertyBinder ? .(), super.destroy()
                }
                updateAllViewsAndRepaint() {
                    this.updateAllViews((0, l.sourceChangeEvent)(this.id())), this._model.updateSource(this)
                }
                autoScaleInfo() {
                    return {
                        range: null
                    }
                }
                lollipopsAtIndex(e) {
                    return h(this) && !this.isLollipopHiddenAt(e) && this.data().contains(e) ? 1 : 0
                }
                lollipopItems(e) {
                    return h(this) ? this._paneView.lollipopItems(e) : u.noLollipopItems
                }
                paneViews(e) {
                    return (0, u.isPaintedByLollipopProxy)(this._model) ? null : super.paneViews(e)
                }
                hideLollipops() {
                    return function(e, t) {
                        return !(e < 864e5) && (e < 3456e5 ? t < 2 : e < 432e6 ? t < 4 : e / t > 36e5 * (e < 6048e5 ? 36 : 48))
                    }(this._model.mainSeries().intervalObj().value().inMilliseconds(d), this._model.timeScale().barSpacing())
                }
                isLollipopHiddenAt(e) {
                    return this.hideLollipops()
                }
                async start() {
                    const e = super.start();
                    return this._model.mainSeries().dataEvents().symbolResolved().subscribe(this, this._initPlotStash), this._initPlotStash(), e
                }
                stop() {
                    super.stop(), this._model.mainSeries().dataEvents().symbolResolved().unsubscribe(this, this._initPlotStash)
                }
                restoreData(e) {
                    e.data = e.data.filter(e => e.index !== r.INVALID_TIME_POINT_INDEX && this.isValid(e.value)), this._transformData(e.data), e.end = e.data.length, super.restoreData(e)
                }
                onClickOutside(e, t) {
                    this._paneView.processClickOutside(e, t)
                }
                preferNoScale() {
                    return !0
                }
                showInObjectTree() {
                    return !1
                }
                isSavedInStudyTemplates() {
                    return !1
                }
                isRemovedByStudyTemplates() {
                    return !1
                }
                removeByRemoveAllStudies() {
                    return !1
                }
                isDraggable() {
                    return !1
                }
                copiable() {
                    return !1
                }
                statusView() {
                    return null
                }
                hasStateForAlert() {
                    return !1
                }
                isSavedInChart(e) {
                    return Boolean(e)
                }
                isSpeciallyZOrderedSource() {
                    return !0
                }
                isUserDeletable() {
                    return !1
                }
                canHaveChildren() {
                    return !1
                }
                isIncludedInAutoScale() {
                    return !1
                }
                isCurrencySource() {
                    return !1
                }
                isUnitSource() {
                    return !1
                }
                _externalVisibilityProperty() {
                    return null
                }
                _transformData(e) {
                    for (let t = e.length - 1; t >= 0; --t) {
                        const i = e[t],
                            s = i.index !== r.INVALID_TIME_POINT_INDEX && this.isValid(i.value);
                        this._updatePlotStash(i, s)
                    }
                }
                _createViews() {
                    this._paneViews = [this._paneView], this._priceAxisViews = [], this._dataWindowView || (this._dataWindowView = new a.DataWindowView), this._legendView = null, this._statusView || (this._statusView = new o.StudyStatusView(this))
                }
                _seriesDataRangeToSave(e) {
                    return this._model.timeScale().visibleBarsStrictRange()
                }
                _initPlotStash() {
                    this._plotStash = {}
                }
                _updatePlotStash(e, t) {
                    if (this._restartRequired || !this._plotStash) return;
                    const i = e.value.slice(),
                        s = i.shift(),
                        r = String(s);
                    t ? this._plotStash[r] ? String(this._plotStash[r]) !== String(i) && (this._restartRequired = !0) : this._plotStash[r] = i : this._plotStash[r] && (this._restartRequired = !0)
                }
                constructor(e) {
                    super(e), this.isLollipop = !0, this._restartRequired = !1;
                    const {
                        model: t
                    } = e;
                    this.setOwnerSource(t.mainSeries());
                    const i = this._externalVisibilityProperty();
                    null !== i && (this._destroyPropertyBinder = (0, n.bindProperties)(i, this._properties.childs().visible))
                }
            }
        },
        753199(e, t, i) {
            "use strict";
            i.d(t, {
                LollipopStudyPaneViewBase: () => _
            });
            var s = i(431172),
                r = i(826408),
                a = i(970862),
                o = i(17704),
                n = i(880912),
                l = i(421977),
                u = i(999837),
                h = i(470159),
                d = i(952027),
                c = i(946303),
                p = i(567864);
            class _ extends h.LollipopPaneView {
                addLollipop(e, t, i, r, a, o, n) {
                    if (null === this._symbolName && (this._symbolName = this._model.mainSeries().symbolInfo() ? .name ? ? null, null === this._symbolName)) return;
                    const l = `${this._source.metaInfo().id}_${this._lollipopId(o)}_${this._symbolName}`,
                        u = this._lollipops[l],
                        h = void 0 !== u ? u.itemIndex : this._lollipopsCounter++,
                        d = this._model.lastHittestData(),
                        p = null !== d && (0, c.isLollipopSourceHovered)(this._model, this._source) && d.activeItem && d.activeItem.itemIndex === h;
                    this._lollipops[l] = {
                        id: l,
                        itemIndex: h,
                        visible: !0,
                        basePoint: new s.Point(i.indexToCoordinate(a), e),
                        hovered: p,
                        stack: n,
                        ...this.extraData(o)
                    }
                }
                renderer(e) {
                    return this._invalidated && (this._updateImpl(e), this._invalidated = !1), this._source.hideLollipops() && 0 === this._lollipopItems.length ? null : this._renderer
                }
                _lollipopId(e) {
                    return e[0].toString()
                }
                _updateImpl(e) {
                    this._renderer.clear(), this._lollipopItems = c.noLollipopItems;
                    const t = this._source.data(),
                        i = this._model.timeScale(),
                        s = i.visibleBarsStrictRange(),
                        a = this._model.mainSeries().bars(),
                        o = this._model.mainSeries(),
                        n = o.priceScale(),
                        l = o.firstBar();
                    if (n.isEmpty() || i.isEmpty() || !l || !t || null === s) return;
                    if (!this._model.mainPane()) return;
                    for (const e in this._lollipops) this._lollipops.hasOwnProperty(e) && ((0, r.ensureDefined)(this._lollipops[e]).visible = !1);
                    const u = this._getY(),
                        h = s.firstBar(),
                        d = s.lastBar();
                    t.range(h, d).each((e, t) => (this._source.isLollipopHiddenAt(e) || this.addLollipop(u, a, i, n, e, t, (0, p.lollipopRowOf)(this._model, this._source, e)), !1)), this.afterUpdate(u, a, i, n), this._source.hideLollipops() && !this._hasVisibleActiveLollipop() && this._activeLollipopInfo.setValue(null), this._createRenderers(e)
                }
                _formatDate(e, t) {
                    let i, s = !0;
                    if (s = l.Version.parse(this._source.metaInfo().version).isLessOrEqual(new l.Version(137, 0)), s) {
                        let t = "Etc/UTC";
                        this._model.mainSeries().isDWM() || (t = this._model.timezoneExceptExchange().value() ? ? "");
                        const s = (0, a.get_timezone)(t);
                        i = (0, a.utc_to_cal)(s, e)
                    } else i = new Date(e);
                    return (t ? "≈ " : "") + this._model.dateFormatter().format(i)
                }
                _getMoreFinancialsLink() {
                    if (!/\betf\b/i.test(this._model.mainSeries().symbolInfo() ? .description || "")) return {
                        children: this._getMoreFinancialsLinkText(),
                        onClick: () => {
                            n.globalCloseDelegate.fire(), (0, d.openFinancials)(this._hostAnalysisServices, this._getMoreFinancialsLinkInitialTabId)
                        }
                    }
                }
                _getMoreFinancialsLinkText() {
                    return (0,
                        o.getMoreFinancialsLinkText)(this._model.mainSeries().symbolInfo())
                }
                _onSymbolOrIntervalChanged() {
                    super._onSymbolOrIntervalChanged(), this._symbolName = null
                }
                _hasVisibleActiveLollipop() {
                    return Object.values(this._lollipops).some(e => void 0 !== e && e.visible && this._isLollipopActive(e))
                }
                constructor(e, t, i) {
                    super(e, t), this._getMoreFinancialsLinkInitialTabId = u.PageId.Overview, this._symbolName = null, this._hostAnalysisServices = i
                }
            }
        },
        987203(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                migrateJavaStateToPine: () => p,
                pineIdForJavaId: () => h
            });
            var s = i(953716),
                r = i(268372);
            const a = (0,
                    s.getHexColorByName)("color-tan-orange-600"),
                o = new Map([
                    ["studyADR@tv-basicstudies", "STD;Advance_Decline_Ratio_Bars"],
                    ["ATR@tv-basicstudies", "STD;Average_True_Range"],
                    ["ACCD@tv-basicstudies", "STD;Accumulation_Distribution"],
                    ["AROON@tv-basicstudies", "STD;Aroon"],
                    ["AwesomeOscillator@tv-basicstudies", "STD;Awesome_Oscillator"],
                    ["BB@tv-basicstudies", "STD;Bollinger_Bands"],
                    ["BollingerBandsR@tv-basicstudies", "STD;Bollinger_Bands_B"],
                    ["BollingerBandsWidth@tv-basicstudies", "STD;Bollinger_Bands_Width"],
                    ["CCI@tv-basicstudies", "STD;CCI"],
                    ["CMF@tv-basicstudies", "STD;Chaikin_Money_Flow"],
                    ["ChaikinOscillator@tv-basicstudies", "STD;Chaikin_Oscillator"],
                    ["chandeMO@tv-basicstudies", "STD;Chande_Momentum_Oscillator"],
                    ["ChoppinessIndex@tv-basicstudies", "STD;Choppiness_Index"],
                    ["Compare@tv-basicstudies", "STD;Compare"],
                    ["CRSI@tv-basicstudies", "STD;Connors_RSI"],
                    ["CorrelationCoefficient@tv-basicstudies", "STD;Correlation_Coeff"],
                    ["DoubleEMA@tv-basicstudies", "STD;DEMA"],
                    ["DM@tv-basicstudies", "STD;DMI"],
                    ["DetrendedPriceOscillator@tv-basicstudies", "STD;DPO"],
                    ["DONCH@tv-basicstudies", "STD;Donchian_Channels"],
                    ["EaseOfMovement@tv-basicstudies", "STD;EOM"],
                    ["EFI@tv-basicstudies", "STD;EFI"],
                    ["ENV@tv-basicstudies", "STD;ENV"],
                    ["MAExp@tv-basicstudies", "STD;EMA"],
                    ["FisherTransform@tv-basicstudies", "STD;Fisher_Transform"],
                    ["HV@tv-basicstudies", "STD;Historical_Volatility"],
                    ["hullMA@tv-basicstudies", "STD;Hull%1MA"],
                    ["IchimokuCloud@tv-basicstudies", "STD;Ichimoku%1Cloud"],
                    ["KST@tv-basicstudies", "STD;Know_Sure_Thing"],
                    ["KLTNR@tv-basicstudies", "STD;Keltner_Channels"],
                    ["LinearRegression@tv-basicstudies", "STD;Linear_Regression"],
                    ["MACD@tv-basicstudies", "STD;MACD"],
                    ["MAWeighted@tv-basicstudies", "STD;WMA"],
                    ["MOM@tv-basicstudies", "STD;Momentum"],
                    ["MF@tv-basicstudies", "STD;Money_Flow"],
                    ["MTPC@tv-basicstudies", "STD;Multi-Time%Period%Charts"],
                    ["OBV@tv-basicstudies", "STD;On_Balance_Volume"],
                    ["PSAR@tv-basicstudies", "STD;PSAR"],
                    ["PivotPointsHighLow@tv-basicstudies", "STD;Pivot%1Points%1High%1Low"],
                    ["PivotPointsStandard@tv-basicstudies", "STD;Pivot%1Points%1Standard"],
                    ["PriceOsc@tv-basicstudies", "STD;Price_Oscillator"],
                    ["PriceVolumeTrend@tv-basicstudies", "STD;Price_Volume_Trend"],
                    ["RSI@tv-basicstudies", "STD;RSI"],
                    ["ROC@tv-basicstudies", "STD;ROC"],
                    ["VigorIndex@tv-basicstudies", "STD;Relative_Vigor_Index"],
                    ["VolatilityIndex@tv-basicstudies", "STD;Relative_Volatility_Index"],
                    ["SMIErgodicIndicator@tv-basicstudies", "STD;SMI_Ergodic_Indicator_Oscillator"],
                    ["SMIErgodicOscillator@tv-basicstudies", "STD;SMI_Ergodic_Oscillator"],
                    ["MASimple@tv-basicstudies", "STD;SMA"],
                    ["Stochastic@tv-basicstudies", "STD;Stochastic"],
                    ["StochasticRSI@tv-basicstudies", "STD;Stochastic_RSI"],
                    ["TripleEMA@tv-basicstudies", "STD;TEMA"],
                    ["Trix@tv-basicstudies", "STD;TRIX"],
                    ["UltimateOsc@tv-basicstudies", "STD;Ultimate_Oscillator"],
                    ["VWAP@tv-basicstudies", "STD;VWAP"],
                    ["MAVolumeWeighted@tv-basicstudies", "STD;VWMA"],
                    ["VSTOP@tv-basicstudies", "STD;Volatility_Stop"],
                    ["WilliamsAlligator@tv-basicstudies", "STD;Williams_Alligator"],
                    ["WilliamsFractal@tv-basicstudies", "STD;Whilliams_Fractals"],
                    ["WilliamR@tv-basicstudies", "STD;Willams_R"],
                    ["ZigZag@tv-basicstudies", "STD;Zig_Zag"],
                    ["MoonPhases@tv-basicstudies", "STD;Moon%1Phases"],
                    ["PriceVolumeTrend@tv-basicstudies", "STD;Price_Volume_Trend"],
                    ["CorrelationCoefficient@tv-basicstudies", "STD;Correlation_Coeff"]
                ]),
                n = new Map([
                    ["AROON@tv-basicstudies", new Map([
                        ["AroonDown", "Aroon Down"],
                        ["AroonUp", "Aroon Up"]
                    ])],
                    ["DM@tv-basicstudies", new Map([
                        ["DI_N", "-DI"],
                        ["DI_P", "+DI"]
                    ])],
                    ["DONCH@tv-basicstudies", new Map([
                        ["DonchianBasis", "Basis"],
                        ["DonchianLower", "Lower"],
                        ["DonchianUpper", "Upper"]
                    ])],
                    ["MAExp@tv-basicstudies", new Map([
                        ["MovAvgExp", "EMA"]
                    ])],
                    ["ENV@tv-basicstudies", new Map([
                        ["envbasis", "Basis"],
                        ["envupper", "Upper"],
                        ["envlower", "Lower"]
                    ])],
                    ["IchimokuCloud@tv-basicstudies", new Map([
                        ["TurningLine", "Conversion Line"],
                        ["StandardLine", "Base Line"],
                        ["CloseLine", "Lagging Span"],
                        ["Lead1Line", "Leading Span A"],
                        ["Lead2Line", "Leading Span B"]
                    ])],
                    ["KLTNR@tv-basicstudies", new Map([
                        ["KeltnerUpper", "Upper"],
                        ["KeltnerCenter", "Basis"],
                        ["KeltnerLower", "Lower"]
                    ])],
                    ["KST@tv-basicstudies", new Map([
                        ["SIG", "Signal"]
                    ])],
                    ["MASimple@tv-basicstudies", new Map([
                        ["MovAvgSimple", "MA"]
                    ])],
                    ["RSI@tv-basicstudies", new Map([
                        ["RelativeStrengthIndex", "RSI"]
                    ])],
                    ["Stochastic@tv-basicstudies", new Map([
                        ["K", "%K"],
                        ["D", "%D"]
                    ])],
                    ["VigorIndex@tv-basicstudies", new Map([
                        ["SIG", "Signal"]
                    ])]
                ]),
                l = new Map([
                    ["KST@tv-basicstudies", new Map([
                        ["Zero Line", "Zero"]
                    ])],
                    ["RSI@tv-basicstudies", new Map([
                        ["Upper Band", "RSI Upper Band"],
                        ["Lower Band", "RSI Lower Band"]
                    ])]
                ]),
                u = new Map([
                    ["CRSI@tv-basicstudies", new Map([
                        ["LenROC", {
                            name: "ROC Length"
                        }],
                        ["LenRSI", {
                            name: "RSI Length"
                        }],
                        ["LenUP", {
                            name: "UpDown Length"
                        }]
                    ])],
                    ["PivotPointsHighLow@tv-basicstudies", new Map([
                        ["length high", {
                            group: "LENGTH LEFT / RIGHT",
                            name: "Pivot High"
                        }],
                        ["length low", {
                            group: "LENGTH LEFT / RIGHT",
                            name: "Pivot Low"
                        }]
                    ])],
                    ["IchimokuCloud@tv-basicstudies", new Map([
                        ["turning line periods", {
                            name: "Conversion Line Length"
                        }],
                        ["standard line periods", {
                            name: "Base Line Length"
                        }],
                        ["leading span 2 periods", {
                            name: "Leading Span B Length"
                        }],
                        ["displacement", {
                            name: "Lagging Span"
                        }]
                    ])]
                ]);

            function h(e) {
                return o.get(e) ? ? null
            }
            const d = new Set([r.StudyPlotType.Line, r.StudyPlotType.Shapes, r.StudyPlotType.Chars, r.StudyPlotType.Arrows, r.StudyPlotType.OhlcOpen, r.StudyPlotType.OhlcHigh, r.StudyPlotType.OhlcLow, r.StudyPlotType.OhlcClose]);

            function c(e, t, i) {
                return e.inputs.find(e => (e.name.startsWith(t) || e.name.endsWith(t)) && e.group === i) ? .id ? ? null
            }

            function p(e, t, i) {
                ! function(e) {
                    if (e.areaBackground) {
                        e.filledAreasStyle = e.filledAreasStyle ? ? {};
                        const t = e.filledAreasStyle ? .fill_0 ? ? {};
                        t.color = e.areaBackground.backgroundColor, t.transparency = e.areaBackground.transparency, t.visible = e.areaBackground.fillBackground, e.filledAreasStyle.fill_0 = t
                    }
                    delete e.areaBackground
                }(e),
                function(e, t, i) {
                    const s = {},
                        r = u.get(t.id) ? ? new Map;
                    i.inputs.forEach(t => {
                        const i = t.name.toLowerCase(),
                            a = t.group;
                        for (const o of Object.keys(e.inputs)) {
                            const n = r.get(o) ? .name ? ? o,
                                l = r.get(o) ? .group ? ? a;
                            if (n.toLowerCase() === i && l === a) {
                                s[t.id] = e.inputs[o];
                                break
                            }
                        }
                        "offset" === i && e.offset && (s[t.id] = e.offset.val)
                    }), e.inputs = s, delete e.offset
                }(e, t, i),
                function(e, t, i) {
                    const s = t.palettes ? ? {},
                        r = i.palettes ? ? {},
                        a = Object.keys(s),
                        o = Object.keys(r);
                    1 === a.length && 1 === o.length && (e.palettes[o[0]] = e.palettes[a[0]], delete e.palettes[a[0]])
                }(e, t, i),
                function(e, t, i) {
                    const s = n.get(t.id) ? ? new Map,
                        r = i.styles ? ? {},
                        a = e.styles,
                        o = {},
                        l = t.plots.filter(e => d.has(e.type)),
                        u = i.plots.filter(e => d.has(e.type));
                    if (1 === u.length && 1 === l.length) {
                        const e = u[0].id,
                            t = l[0].id;
                        t && (o[e] = a[t])
                    } else
                        for (const e of u) {
                            const t = e.id,
                                i = r[t];
                            if (i) {
                                const e = i.title.toLowerCase();
                                for (const i of Object.keys(a))
                                    if ((s.get(i) ? ? i).toLowerCase() === e) {
                                        o[t] = a[i];
                                        break
                                    }
                            }
                        }
                    e.styles = o
                }(e, t, i),
                function(e, t, i) {
                    const s = i.bands,
                        r = e.bands,
                        a = l.get(t.id) ? ? new Map;
                    if (s && r) {
                        const o = i.defaults.bands ? .length ? ? 0,
                            n = Array.from({
                                length: o
                            });
                        (i.defaults.bands ? ? []).forEach((e, i) => {
                            const o = s[i];
                            if (o) {
                                const s = o.name.toLowerCase(),
                                    l = t.bands ? ? [];
                                n[i] = e;
                                for (let e = 0; e < l.length; e++) {
                                    const t = l[e].name;
                                    if ((a.get(t) ? ? t).toLowerCase() === s) {
                                        n[i] = r[e];
                                        break
                                    }
                                }
                            }
                        }), e.bands = n
                    }
                }(e, t, i),
                function(e, t, i) {
                    if (e.bandsBackground) {
                        const t = (i.filledAreas ? ? []).find(e => "hline_hline" === e.type);
                        if (t) {
                            e.filledAreasStyle = e.filledAreasStyle ? ? {};
                            const i = t.id,
                                s = e.filledAreasStyle[i] ? ? {};
                            s.color = e.bandsBackground.backgroundColor, s.visible = e.bandsBackground.fillBackground, s.transparency = e.bandsBackground.transparency, e.filledAreasStyle[i] = s
                        }
                    }
                    delete e.bandsBackground
                }(e, 0, i), "PivotPointsStandard@tv-basicstudies" !== t.id && "PivotPointsStandard" !== t.id || function(e, t, i) {
                    e.graphics = e.graphics ? ? {}, e.graphics.dwglabels = e.graphics.dwglabels ? ? {}, e.graphics.dwglabels.labels = e.graphics.dwglabels.labels ? ? {
                        visible: e.levelsStyle ? .showLabels ? ? !0
                    }, e.palettes = e.palettes ? ? {}, e.palettes.palette_common = e.palettes.palette_common ? ? {}, e.palettes.palette_common.colors = e.palettes.palette_common.colors ? ? {};
                    let s = 1;
                    ["P", "S1/R1", "S2/R2", "S3/R3", "S4/R4", "S5/R5"].forEach(t => {
                        const r = e.levelsStyle ? .colors ? .[t] ? ? a;
                        t.split("/").forEach(t => {
                            const a = c(i, t, "levels");
                            a && (e.inputs[a] = r), e.palettes.palette_common.colors[s] = e.palettes.palette_common.colors[s] ? ? {}, e.palettes.palette_common.colors[s].color = r, s++
                        })
                    });
                    const r = c(i, "Line Width", "levels");
                    if (r) {
                        const t = e.levelsStyle ? .widths ? .P ? ? 1;
                        e.inputs[r] = t
                    }
                }(e, 0, i)
            }
        },
        38115(e, t, i) {
            "use strict";
            i.d(t, {
                NonSeriesStudy: () => a
            });
            var s = i(826408),
                r = i(299594);
            class a extends r.Study {
                isLinkedToSeries() {
                    return !0
                }
                clearData() {
                    this._customData = null, this._indexes = null
                }
                restoreData(e, t, i) {
                    super.restoreData(e), this._customData = t, this._indexes = i
                }
                state(e) {
                    const t = super.state(e);
                    return e && (t.nonSeriesData = this._customData, t.indexes = this._indexes), t
                }
                customData() {
                    return this._customData
                }
                _setPaneViews(e) {
                    this._paneViews = e, this.model().lightUpdate()
                }
                _onDataUpdated(e, t, i) {
                    null !== t && (t.indexes_replace ? ((0, s.assert)("nochange" !== i), this._indexes = i) : (this._customData = t.data, "nochange" !== i && (this._indexes = i))), super._onDataUpdated(e, t, i)
                }
            }
        },
        670861(e, t, i) {
            "use strict";
            i.d(t, {
                OptionsVolumeProfileStudy: () => q
            });
            var s = i(756067),
                r = i(767402),
                a = i(994836),
                o = i(802774),
                n = i(903919),
                l = i(48580),
                u = i(720844);
            const h = {
                    mode: "callsAndPuts",
                    stacked: !0,
                    fallbackColumnWidth: 0,
                    fallbackRowHeight: 0
                },
                d = (0, l.getLogger)("Chart.OvpHistogramGeometry");
            class c {
                geometry() {
                    if (this._geometryInvalidated) {
                        const e = this._computeGeometry();
                        null !== e && (this._geometry = e, this._geometryInvalidated = !1)
                    }
                    return this._geometry
                }
                updateParams(e) {
                    var t, i;
                    t = this._params, i = e, (t.mode !== i.mode || t.stacked !== i.stacked || t.fallbackColumnWidth !== i.fallbackColumnWidth || t.fallbackRowHeight !== i.fallbackRowHeight) && (this._params = { ...e
                    }, this._geometryInvalidated = !0)
                }
                legendData(e, t, i) {
                    const s = this._columnUnderCursor(e, i);
                    if (null === s) return null;
                    const r = function(e, t, i) {
                        const s = function(e, t) {
                            if (1 === e.length) return 0;
                            const i = e[0].y <= e[e.length - 1].y,
                                s = (0, n.lowerbound)(e, t, (e, t) => i ? e.y < t : e.y > t);
                            if (0 === s) return 0;
                            if (s === e.length) return e.length - 1;
                            return Math.abs(e[s].y - t) < Math.abs(e[s - 1].y - t) ? s : s - 1
                        }(e, t);
                        return Math.abs(e[s].y - t) <= i / 2 ? s : null
                    }(s.rows, t, s.rowHeight);
                    return null === r ? null : {
                        profile: s.profile,
                        row: s.profile.rows[r]
                    }
                }
                update(e) {
                    switch (e.type) {
                        case a.ChangeEventType.DataSourceChange:
                            if (e.clearData) break;
                            this._maximaByProfile = null, this._geometryInvalidated = !0;
                            break;
                        case a.ChangeEventType.ViewportChange:
                        case a.ChangeEventType.GlobalChange:
                            this.invalidateGeometry();
                        case a.ChangeEventType.SelectionChange:
                        case a.ChangeEventType.HoverChange:
                        case a.ChangeEventType.CrosshairMove:
                    }
                }
                invalidateGeometry() {
                    this._geometryInvalidated = !0
                }
                rightBoundary() {
                    const e = this._params.fallbackColumnWidth > 0 ? this._params.fallbackColumnWidth : 100;
                    return function(e, t) {
                        if (0 === e.length) return null;
                        const i = [...new Set(e.map(e => e.time))].sort((e, t) => e - t),
                            s = i[i.length - 1];
                        if (1 === i.length) return {
                            index: s,
                            rightMarginPx: t
                        };
                        let r = 1 / 0;
                        for (let e = 1; e < i.length; e++) r = Math.min(r, i[e] - i[e - 1]);
                        return {
                            index: s + r,
                            rightMarginPx: 0
                        }
                    }(this._source.profiles(), e)
                }
                visiblePriceRange(e) {
                    const t = this._source.paneWidth();
                    let i = 1 / 0,
                        s = -1 / 0;
                    for (const r of this.geometry())
                        if ((0, u.isOvpColumnRenderable)(r.maxLength) && (0, u.isOvpColumnVisible)(r.x, r.maxLength, e, t))
                            for (const e of r.profile.rows) i = Math.min(i, e.price), s = Math.max(s, e.price);
                    return Number.isFinite(i) ? {
                        min: i,
                        max: s
                    } : null
                }
                _columnUnderCursor(e, t) {
                    const i = this.geometry(),
                        s = t > 0 ? (0, n.upperbound)(i, e, (e, t) => e < t.x) - 1 : (0, n.lowerbound)(i, e, (e, t) => e.x < t),
                        r = s >= 0 && s < i.length ? i[s] : null;
                    if (null === r || 0 === r.rows.length) return null;
                    const a = r.x + t * r.maxLength;
                    return e >= Math.min(r.x, a) && e <= Math.max(r.x, a) ? r : null
                }
                _computeGeometry() {
                    if (!this._source.priceRangeReady()) return null;
                    const e = this._source.firstValue();
                    if (null === e) return [];
                    const t = function(e) {
                        const t = [];
                        let i = 0;
                        for (const s of e) t.length > 0 && t[t.length - 1].time === s.time ? i++ : t.push(s);
                        i > 0 && d.logWarn(`Dropped ${i} duplicate profile(s) anchored to an already used bar index`);
                        return t
                    }([...this._source.profiles()].sort((e, t) => e.time - t.time || e.exp - t.exp));
                    if (0 === t.length) return [];
                    const i = t.map(e => ({
                        x: e.time
                    }));
                    this._source.timedValuesToCoordinates(i);
                    const s = function(e) {
                            if (e.length < 2) return null;
                            const t = e.map(e => e.x).sort((e, t) => e - t);
                            let i = null;
                            for (let e = 1; e < t.length; e++) i = null === i ? t[e] - t[e - 1] : Math.min(i, t[e] - t[e - 1]);
                            return i
                        }(i) ? ? this._params.fallbackColumnWidth,
                        r = [];
                    for (const e of t)
                        for (const t of e.rows) r.push(t.price);
                    this._source.pricesArrayToCoordinates(r, e);
                    const a = function(e, t) {
                            let i = null,
                                s = 0;
                            for (const r of e) {
                                for (let e = 1; e < r.rows.length; e++) {
                                    const r = Math.abs(t[s + e] - t[s + e - 1]);
                                    i = null === i ? r : Math.min(i, r)
                                }
                                s += r.rows.length
                            }
                            return i
                        }(t, r) ? ? this._params.fallbackRowHeight,
                        o = a - function(e) {
                            return e <= 2 ? 0 : e <= 6 ? 1 : e <= 10 ? 2 : e <= 20 ? 4 : 6
                        }(a),
                        n = [];
                    let l = 0;
                    for (let e = 0; e < t.length; e++) {
                        const u = t[e],
                            h = this._volumeMaxima(u),
                            d = [];
                        let c = 0;
                        for (let e = 0; e < u.rows.length; e++) {
                            const t = _(u.rows[e], r[l + e], this._params, h, s);
                            c = Math.max(c, t.totalLength), d.push(t)
                        }
                        l += u.rows.length, n.push({
                            profile: u,
                            x: i[e].x,
                            rowHeight: a,
                            barHeight: o,
                            maxLength: c,
                            rows: d
                        })
                    }
                    return n
                }
                _volumeMaxima(e) {
                    null === this._maximaByProfile && (this._maximaByProfile = new Map);
                    let t = this._maximaByProfile.get(e);
                    return void 0 === t && (t = function(e) {
                        const t = {
                            call: 0,
                            put: 0,
                            single: 0,
                            sum: 0,
                            diff: 0,
                            pcr: 0
                        };
                        for (const i of e) t.call = Math.max(t.call, i.call), t.put = Math.max(t.put, i.put), t.sum = Math.max(t.sum, i.call + i.put), t.diff = Math.max(t.diff, Math.abs(i.call - i.put)), i.call > 0 && (t.pcr = Math.max(t.pcr, i.put / i.call));
                        return t.single = Math.max(t.call, t.put), t
                    }(e.rows), this._maximaByProfile.set(e, t)), t
                }
                constructor(e) {
                    this._geometry = [], this._geometryInvalidated = !0, this._params = h, this._maximaByProfile = null, this._source = e
                }
            }

            function p(e, t, i) {
                return e > 0 && t > 0 && i > 0 ? Math.log1p(e) / Math.log1p(t) * i : 0
            }

            function _(e, t, i, s, r) {
                switch (i.mode) {
                    case "onlyCalls":
                        {
                            const i = p(e.call, s.call, r);
                            return {
                                y: t,
                                totalLength: i,
                                callLength: i,
                                putLength: null
                            }
                        }
                    case "onlyPuts":
                        {
                            const i = p(e.put, s.put, r);
                            return {
                                y: t,
                                totalLength: i,
                                callLength: null,
                                putLength: i
                            }
                        }
                    case "callsAndPuts":
                        return i.stacked ? function(e, t, i, s) {
                            const r = p(e.call + e.put, i.sum, s),
                                a = Math.log1p(e.call),
                                o = a + Math.log1p(e.put),
                                n = o > 0 ? r * a / o : 0;
                            return {
                                y: t,
                                totalLength: r,
                                callLength: n,
                                putLength: r - n
                            }
                        }(e, t, s, r) : function(e, t, i, s) {
                            const r = p(e.call, i.single, s),
                                a = p(e.put, i.single, s);
                            return {
                                y: t,
                                totalLength: Math.max(r, a),
                                callLength: r,
                                putLength: a
                            }
                        }(e, t, s, r);
                    case "callsPlusPuts":
                        return {
                            y: t,
                            totalLength: p(e.call + e.put, s.sum, r),
                            callLength: null,
                            putLength: null
                        };
                    case "callsMinusPuts":
                        return {
                            y: t,
                            totalLength: p(Math.abs(e.call - e.put), s.diff, r),
                            callLength: null,
                            putLength: null
                        };
                    case "putCall":
                        return {
                            y: t,
                            totalLength: e.call > 0 ? p(e.put / e.call, s.pcr, r) : 0,
                            callLength: null,
                            putLength: null
                        }
                }
            }
            var y = i(953716),
                m = i(27281),
                S = i(859223),
                v = i(94249);
            class g extends m.TimeAxisView {
                _getBgColor() {
                    return this._model.dark().value() ? y.colorsPalette["color-cold-gray-200"] : y.colorsPalette["color-cold-gray-900"]
                }
                _getText(e) {
                    const t = this._model.timeScale().indexToUserTime(e),
                        i = null !== t ? this._model.dateFormatter().format(t) : "",
                        s = this._showContractNames ? (0, v.formatOvpContractNames)(this._block.ids) : null;
                    return null === s ? i : `${i}・${s}`
                }
                _textLayoutKey() {
                    return this._model.dateFormatter()
                }
                _getIndex() {
                    return this._block.time
                }
                _isVisible() {
                    if (!this._source.properties().childs().visible.value()) return !1;
                    const e = this._source.properties().childs().graphics ? .childs().ovp ? .childs().ovp ? .childs().timeAxisLabel.childs();
                    if (!e ? .visible.value()) return !1;
                    const t = this._model.timeScale().logicalRange();
                    return null !== t && (0, S.isOvpInRange)(this._block, t)
                }
                constructor(e, t, i) {
                    super(e.model()), this._source = e, this._block = t, this._showContractNames = i
                }
            }
            var f = i(299594),
                b = i(471278),
                w = i(350128),
                C = i(265796);
            class P extends w.StudyChartFloatingTooltipView {
                _itemTitle(e, t, i, s) {
                    if (t > 0) return {
                        titleText: e.title,
                        titleInputs: ""
                    };
                    const r = (0, C.ovpValuesProps)(this._ovpStudy) ? .display.value();
                    return {
                        titleText: i,
                        titleInputs: [s, void 0 === r ? "" : b.ovpValuesDisplayLabels[r]].filter(e => "" !== e).join(" ")
                    }
                }
                constructor(e, t) {
                    super(e, t), this._ovpStudy = e
                }
            }
            var x = i(880098),
                I = i(146883),
                D = i(131630),
                T = i(9017),
                A = i(581563),
                V = i(93738);
            const L = ["ovpCalls", "ovpPuts", "ovpTotal", "ovpStrike", "ovpExpiration", "ovpDte", "ovpImbalance", "ovpPcr", "ovpCallsVolume", "ovpPutsVolume"];

            function k() {
                return L.map((e, t) => ({
                    id: e,
                    index: t,
                    orderIndex: t,
                    title: E[t],
                    visible: !1
                }))
            }
            const E = ["", "", "", V.t(null, {
                    context: "OVP tooltip"
                }, i(73021)), V.t(null, {
                    context: "OVP tooltip"
                }, i(683178)), V.t(null, {
                    context: "OVP tooltip, days to expiration"
                }, i(46980)), V.t(null, {
                    context: "OVP tooltip"
                }, i(848291)), V.t(null, {
                    context: "OVP tooltip, put/call ratio"
                }, i(15279)), V.t(null, {
                    context: "OVP tooltip"
                }, i(943857)), V.t(null, {
                    context: "OVP tooltip"
                }, i(556092))],
                R = {
                    calls: V.t(null, {
                        context: "OVP tooltip imbalance side"
                    }, i(536310)),
                    puts: V.t(null, {
                        context: "OVP tooltip imbalance side"
                    }, i(917484))
                };
            class M {
                getItems() {
                    return this._emptyValues
                }
                getValues(e) {
                    const t = this._emptyValues.map(e => ({ ...e
                        })),
                        i = this._study.isVisible();
                    for (const e of t) e.visible = i, e.value = x.notAvailable;
                    const s = (0, C.ovpValuesProps)(this._study);
                    if (void 0 === s) return t;
                    const r = s.display.value(),
                        a = function(e) {
                            const {
                                display: t,
                                data: i,
                                now: s,
                                formatVolume: r,
                                formatStrike: a,
                                formatDate: o,
                                colors: n,
                                notAvailable: l
                            } = e, u = i ? .row ? ? null, h = "CallsAndPuts" === t, d = "CallsPlusPuts" === t || "CallsMinusPuts" === t || "PutsDividedByCalls" === t, c = null === i ? null : (0, v.ovpExpirationDate)(i.profile.exp), p = null === i ? null : (0, v.ovpDaysToExpiration)(i.profile.exp, s), _ = new Array(L.length).fill(l), y = new Array(L.length).fill(void 0);
                            if (null !== c && (_[4] = o(c)), null !== p && (_[5] = String(p)), null !== u) {
                                _[0] = h ? r(u.call) : (0, v.formatOvpRowLabel)(u, T.displayModes[t], r) ? ? l, _[1] = r(u.put), _[2] = r(u.call + u.put), _[3] = a(u.price), _[7] = u.call > 0 ? (0, v.formatOvpRatio)(u.put / u.call) : l, _[8] = r(u.call), _[9] = r(u.put);
                                const e = (0, v.ovpRowImbalance)(u);
                                _[6] = null === e.side ? r(e.volume) : `${R[e.side]} ${r(e.volume)}`, y[0] = h ? n.calls : n.single ? ? void 0, y[1] = n.puts, y[2] = n.total, y[7] = n.single ? ? void 0, y[8] = n.calls, y[9] = n.puts, null !== e.side && (y[6] = "calls" === e.side ? n.calls : n.puts)
                            }
                            for (let e = 0; e < _.length; e++) _[e] === l && (y[e] = void 0);
                            const m = [!0, h, h, !0, !0, !0, "CallsMinusPuts" === t, "PutsDividedByCalls" === t, d, d];
                            return k().map((e, t) => ({ ...e,
                                value: _[t],
                                visible: m[t],
                                color: y[t]
                            }))
                        }({
                            display: r,
                            data: (0, C.ovpRowUnderCrosshair)(this._study, this._model, (0, C.ovpValuesSign)(s)),
                            now: new Date,
                            formatVolume: this._formatVolume,
                            formatStrike: (0, D.getPriceValueFormatterForSource)(this._model.mainSeries()),
                            formatDate: e => this._model.dateFormatter().format(e),
                            colors: B(s, r),
                            notAvailable: x.notAvailable
                        });
                    for (let e = 0; e < t.length; e++) t[e].value = a[e].value, t[e].visible = a[e].visible && i, t[e].color = a[e].color;
                    return t
                }
                constructor(e, t) {
                    this._formatVolume = (0, I.getVolumeFormatterCached)(), this._emptyValues = k().map(e => ({ ...e,
                        value: x.notAvailable
                    })), this._study = e, this._model = t
                }
            }

            function B(e, t) {
                const i = (0, A.ovpModeColorProps)(e, T.displayModes[t]);
                return {
                    single: null === i ? null : i.color.value(),
                    calls: e.callsColor.value(),
                    puts: e.putsColor.value(),
                    total: e.callsPlusPutsColor.value()
                }
            }
            var O = i(999053);
            const F = JSON.parse('{"light":"#DBDBDB","dark":"#636363"}'),
                N = JSON.parse('{"light":"#000000","dark":"#DBDBDB"}');
            var H = i(345224);
            const W = {
                vertLine: [F.light, F.dark],
                timeAxisLabel: [N.light, N.dark],
                values: [H.light, H.dark]
            };
            let U = null;
            var G = i(739561);
            const z = new Map([
                ["RE10149", {
                    title: "No options volume data on this interval",
                    error: "Switch to 1 day, 1 week, or 1 month to view it."
                }],
                ["RE10150", {
                    title: "No listed options for this symbol",
                    error: "Select an underlying with listed options."
                }]
            ]);
            class q extends f.Study {
                preferredZOrder() {
                    return r.PreferredZOrder.AfterMainSeries
                }
                chartFloatingTooltipValuesProvider() {
                    return null === this._chartFloatingTooltipValuesProvider && (this._chartFloatingTooltipValuesProvider = new M(this, this._model)), this._chartFloatingTooltipValuesProvider
                }
                histogramGeometry() {
                    return this._histogramGeometry
                }
                updateAllViews(e) {
                    super.updateAllViews(e);
                    const t = this._lastBarWidth();
                    switch (e.type) {
                        case a.ChangeEventType.DataSourceChange:
                            {
                                const i = this.model().mainSeries();e.sourceId === this.id() ? this._histogramGeometry.update(e) : e.sourceId === i.id() && t !== this._prevLastBarWidth && this._histogramGeometry.invalidateGeometry();
                                break
                            }
                        case a.ChangeEventType.ViewportChange:
                        case a.ChangeEventType.GlobalChange:
                            this._histogramGeometry.update(e)
                    }
                    this._prevLastBarWidth = t
                }
                _getPropertyDefinitionsViewModelClass() {
                    return Promise.all([i.e(1397), i.e(64751), i.e(61779), i.e(66518), i.e(68381)]).then(i.bind(i, 780558)).then(e => e.OptionsVolumeProfileDefinitionsViewModel)
                }
                _createdChartFloatingTooltipView() {
                    return new P(this, this._model)
                }
                _skippedTitleInputs() {
                    const e = super._skippedTitleInputs();
                    return e.includes("groupBy") || e.push("groupBy"), e
                }
                async _createGraphicsPaneViews() {
                    const [e, {
                        OvpHistogramPaneView: t
                    }, s] = await Promise.all([super._createGraphicsPaneViews(), Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 635046)), this._createRowActionsFactory()]);
                    return e.regularPaneViews.push(new t(this, this.model(), this.histogramGeometry(), s)), e
                }
                _createStudyError(e) {
                    const t = function(e) {
                        return (0, G.resolveStudyErrorByCode)(e, z)
                    }(e);
                    return void 0 === t ? super._createStudyError(e) : (0, O.createStudyError)(t, this.symbolSource().symbolInfo() ? .exchange)
                }
                _createGraphicsPriceAxisViews() {
                    return []
                }
                _createGraphicsTimeAxisViews() {
                    const e = this._profiles(),
                        t = (0, v.ovpContractNamesDiffer)(e.map(e => e.ids));
                    return e.map(e => new g(this, e, t))
                }
                _computeFutureGraphicsBoundary() {
                    return this._histogramGeometry.rightBoundary()
                }
                _lastBarWidth() {
                    const e = this.model().mainSeries();
                    if (e.style() !== o.ChartStyle.VolCandle) return null;
                    const t = e.bars().lastIndex();
                    if (null === t) return null;
                    const i = this.model().timeScale().barBorders(t);
                    return i.right - i.left
                }
                async _createRowActionsFactory() {
                    if (s.isAnyMobile) return null;
                    const e = await Promise.all([i.e(79225), i.e(50898)]).then(i.bind(i, 307848)).catch(() => null);
                    return null === e ? null : e.createOvpRowActionsFactory({
                        isGroupedByPeriod: "None" !== this.inputs().groupBy,
                        optionsBuilderDialogService: this._optionsBuilderDialogService,
                        dateFormatter: this.model().dateFormatter()
                    })
                }
                _profiles() {
                    const e = [];
                    for (const [, t] of this.graphics().ovp())
                        for (const i of t) e.push(i);
                    return e
                }
                _createGeometrySource() {
                    return {
                        profiles: () => this._profiles(),
                        timedValuesToCoordinates: e => this.model().timeScale().timedValuesToCoordinates(e),
                        pricesArrayToCoordinates: (e, t) => this.priceScale() ? .pricesArrayToCoordinates(e, t),
                        firstValue: () => null === this.priceScale() ? null : this.firstValue(),
                        paneWidth: () => this.model().timeScale().width(),
                        priceRangeReady: () => null != this.priceScale() ? .priceRange()
                    }
                }
                constructor(e) {
                    super(e), this._histogramGeometry = new c(this._createGeometrySource()), this._prevLastBarWidth = null, this._chartFloatingTooltipValuesProvider = null;
                    const {
                        properties: t
                    } = e;
                    this._optionsBuilderDialogService = e.optionsBuilderDialogService ? ? null, t.setThemedColors(function() {
                        if (!U) {
                            const e = "graphics.ovp.ovp";
                            U = [{
                                path: `${e}.vertLine.color`,
                                colors: W.vertLine
                            }, {
                                path: `${e}.timeAxisLabel.color`,
                                colors: W.timeAxisLabel
                            }, {
                                path: `${e}.values.color`,
                                colors: W.values
                            }]
                        }
                        return U
                    }())
                }
            }
        },
        746068(e, t, i) {
            "use strict";
            i.d(t, {
                overlayChartStyles: () => o
            });
            var s = i(802774),
                r = i(208756);
            const a = [s.ChartStyle.Bar, s.ChartStyle.Candle, s.ChartStyle.HollowCandle, s.ChartStyle.Column, s.ChartStyle.Line, s.ChartStyle.LineWithMarkers, s.ChartStyle.Stepline, s.ChartStyle.Area, s.ChartStyle.HLCArea, s.ChartStyle.Baseline, s.ChartStyle.HLCBars];

            function o() {
                const e = [...a];
                return (0, r.isHiloEnabled)() && e.push(s.ChartStyle.HiLo), e
            }
        },
        171333(e, t, i) {
            "use strict";
            i.d(t, {
                study_PivotPointsStandard: () => k
            });
            var s = i(826408),
                r = i(38115),
                a = i(932520),
                o = i(681914);
            class n {
                destroy() {
                    delete this._canvas, delete this._cache
                }
                canvas() {
                    return this._canvas
                }
                reset(e) {
                    this._renderParams = e, this._prices = [], this._cache.font = e.fontSize + "px " + e.font, this._labelWidth = ["P", "S1", "R1", "S2", "R2", "S3", "R3", "S4", "R4", "S5", "R5", "/"].reduce((e, t) => {
                        const i = this._cache.measureText(t).width;
                        return Math.max(i, e)
                    }, 0)
                }
                rowHeight() {
                    return this._priceAxisFontSize + 4
                }
                labelRectByIndex(e) {
                    return {
                        left: 0,
                        top: Math.round(this._topByIndex(e)),
                        width: Math.round(this._labelWidth + 4),
                        height: Math.round(this._renderParams.fontSize + 8)
                    }
                }
                setPrices(e) {
                    let t = !1;
                    const i = (e, t) => {
                        const i = void 0 === e,
                            r = void 0 === t;
                        return (!i && !r || i === r) && (0, s.ensureDefined)(e).formatted === (0, s.ensureDefined)(t).formatted
                    };
                    if (e.length !== this._prices.length) t = !0;
                    else
                        for (let s = 0; s < this._prices.length; s++)
                            if (!i(this._prices[s], e[s])) {
                                t = !0;
                                break
                            } if (t) {
                        const t = this._labelWidth + 6,
                            i = this._renderParams.fontSize,
                            s = Math.max(e.length, 22) * (i + 8);
                        this._recreateCanvasAndContext((0, a.size)({
                            width: t,
                            height: s
                        })), this._prices = e, this._cache.save(), (0, o.drawScaled)(this._cache, this._pixelRatioParams.horizontalPixelRatio, this._pixelRatioParams.verticalPixelRatio, () => {
                            this._cache.translate(.5, .5), this._cache.font = this._renderParams.fontSize + "px " + this._renderParams.font, this._cache.textBaseline = "middle";
                            for (let e = 0; e < this._prices.length; e++) {
                                if (!this._prices[e]) continue;
                                const t = ["P", "S1", "R1", "S2", "R2", "S3", "R3", "S4", "R4", "S5", "R5"][e];
                                this._cache.fillStyle = this._renderParams.backColors[e], this._cache.fillText(t, 0, this._centerByIndex(e)), this._cache.fillText("/", 0, this._centerByIndex(e + 11))
                            }
                        }), this._cache.restore(), this._prices = e
                    }
                }
                _recreateCanvasAndContext(e) {
                    this._canvas = document.createElement("canvas"), this._canvas.width = e.width * this._pixelRatioParams.horizontalPixelRatio, this._canvas.height = e.height * this._pixelRatioParams.verticalPixelRatio, this._cache = (0, s.ensureNotNull)(this._canvas.getContext("2d"))
                }
                _centerByIndex(e) {
                    return Math.round((e + .5) * (this._renderParams.fontSize + 8))
                }
                _topByIndex(e) {
                    return Math.round(e * (this._renderParams.fontSize + 8))
                }
                constructor(e, t, i, s) {
                    this._priceAxisFontSize = 11, this._prices = [], this._labelWidth = 0, this._pixelRatioParams = e, this._recreateCanvasAndContext((0, a.size)({
                        width: 0,
                        height: 0
                    })), this.reset({
                        font: t,
                        fontSize: i,
                        backColors: s
                    })
                }
            }
            var l = i(998176),
                u = i(712072),
                h = i(486770);
            const d = ["P", "S1", "R1", "S2", "R2", "S3", "R3", "S4", "R4", "S5", "R5"];
            class c extends u.PriceAxisView {
                _updateRendererData(e, t, i) {
                    e.visible = !1, t.visible = !1;
                    const s = this._source.properties().childs();
                    if (!s.visible.value()) return;
                    const r = this._completeName,
                        a = s.levelsStyle.childs().visibility.childs();
                    if (!a[r] || !a[r].value()) return;
                    const o = this._source.model(),
                        n = o.timeScale(),
                        l = this._source.priceScale();
                    if (n.isEmpty() || null === n.visibleBarsStrictRange() || null !== l && l.isEmpty()) return;
                    const u = this._source.customData();
                    if (!u || !u.pivots) return;
                    const c = this._source.pricesView().prices()[d.indexOf(this._data.name.toUpperCase())];
                    if (!c) return;
                    const p = (0, h.resetTransparency)(c.color);
                    i.background = p, i.textColor = this.generateTextColor(i.background), i.coordinate = c.coordinate;
                    const _ = this._source.model().properties().childs().scalesProperties.childs();
                    _.showStudyLastValue.value() && (e.text = c.formatted, e.visible = !0), _.showStudyPlotLabels.value() && (t.text = this._source.priceLabelText(this._data.name), t.visible = !0), e.selectedMarkColor = o.selection().isSelected(this._source) ? p : void 0
                }
                constructor(e, t) {
                    super(), this._source = e, this._data = t;
                    const i = t.name;
                    this._completeName = "P" === i.toUpperCase() ? "P" : `S${i[1]}/R${i[1]}`
                }
            }
            var p = i(702431),
                _ = i(499344),
                y = i(916031),
                m = i(766848);
            const S = ["p", "s1", "r1", "s2", "r2", "s3", "r3", "s4", "r4", "s5", "r5"],
                v = {
                    P: "P",
                    S1: "S1/R1",
                    S2: "S2/R2",
                    S3: "S3/R3",
                    S4: "S4/R4",
                    S5: "S5/R5",
                    R1: "S1/R1",
                    R2: "S2/R2",
                    R3: "S3/R3",
                    R4: "S4/R4",
                    R5: "S5/R5"
                };
            class g {
                visiblePivots() {
                    return this._visiblePivots
                }
                update() {
                    this._invidated = !0
                }
                prices() {
                    return this._invidated && (this._updateImpl(), this._invidated = !1), this._prices
                }
                _updateImpl() {
                    this._visiblePivots.clear();
                    const e = this._source.model(),
                        t = this._source.priceScale();
                    if (null === t) return;
                    if (e.timeScale().isEmpty() || t.isEmpty()) return;
                    const i = e.timeScale().visibleBarsStrictRange();
                    if (null === i) return;
                    if (!this._source.customData() || !this._source.customData().pivots) return;
                    const s = e.mainSeries().bars().search(i.lastBar(), m.PlotRowSearchMode.NearestLeft);
                    if (null === s) return;
                    const r = this._source.indexes();
                    if (!r) return;
                    const a = s.index,
                        o = this._source.customData().pivots,
                        n = this._source.properties().childs(),
                        l = this._source.firstValue();
                    for (let e = 0; e < o.length; e++) {
                        if (!o[e]) continue;
                        const i = r[o[e].startIndex],
                            s = r[o[e].endIndex],
                            u = n.inputs.childs().showHistoricalPivots.value();
                        if (i <= a && (s >= a || u)) {
                            this._visiblePivots.add(o[e]), this._prices = [];
                            for (let i = 0; i < S.length; i++) {
                                const s = S[i],
                                    r = o[e][s];
                                if (void 0 === r || null === l) continue;
                                const a = t.priceToCoordinate(r, l),
                                    u = s.toUpperCase(),
                                    h = v[u],
                                    d = n.levelsStyle.childs().colors.childs()[h].value();
                                this._prices.push({
                                    formatted: t.formatPrice(r, l),
                                    price: r,
                                    coordinate: a,
                                    color: d
                                })
                            }
                        }
                    }
                }
                constructor(e) {
                    this._visiblePivots = new Set, this._invidated = !0, this._prices = [], this._source = e
                }
            }
            var f = i(431172),
                b = i(585503),
                w = i(346016),
                C = i(786918),
                P = i(710136),
                x = i(167319),
                I = i(847715);
            class D extends I.BitmapCoordinatesPaneRenderer {
                hitTest(e) {
                    for (const t of this._drawRects)
                        if (e.x >= t.left && e.x <= t.left + t.width && e.y >= t.top && e.y <= t.top + t.height) return new P.HitTestResult(x.HitTarget.Regular);
                    return null
                }
                _drawImpl(e) {
                    const t = this._cacheProvider(e),
                        {
                            horizontalPixelRatio: i,
                            verticalPixelRatio: s,
                            context: r
                        } = e;
                    this._drawRects = [];
                    const a = e => {
                            const a = t.labelRectByIndex(e),
                                o = {
                                    left: Math.round(this._point.x - a.width + n),
                                    top: Math.round(this._point.y - a.height / 2),
                                    width: a.width,
                                    height: a.height
                                };
                            return r.drawImage(t.canvas(), Math.round(a.left * i), Math.round(a.top * s), a.width * i, a.height * s, Math.round(o.left * i), Math.round(o.top * s), o.width * i, o.height * s), this._drawRects.push(o), a.width
                        },
                        o = this._label.split("/");
                    let n = 0;
                    for (let e = 0; e < o.length; e++) {
                        const t = ["P", "S1", "R1", "S2", "R2", "S3", "R3", "S4", "R4", "S5", "R5"].indexOf(o[e]);
                        e > 0 && (n += a(t + 11) / 2), n += a(t) / 2
                    }
                }
                constructor(e, t, i) {
                    super(), this._drawRects = [], this._cacheProvider = e, this._point = t, this._label = i
                }
            }

            function T(e) {
                return "P" === e ? e : "S" + e[1] + "/R" + e[1]
            }

            function A(e, t, i) {
                const s = t;
                void 0 === e[s] ? e[s] = {
                    text: i,
                    ids: [T(i)]
                } : (e[s].text += "/" + i, e[s].ids.push(T(i)))
            }
            class V {
                update(e) {
                    this._invalidated = !0
                }
                renderer() {
                    return this._invalidated && (this._updateImpl(), this._invalidated = !1), this._renderer
                }
                _updateImpl() {
                    this._renderer.clear();
                    const e = this._source.ownerSource();
                    if (null === e) return;
                    this._source.pricesView().prices(), this._pivots = [];
                    const t = this._source.customData();
                    if (!t || !t.pivots) return;
                    const i = this._source.properties().childs();
                    if (!i.visible.value()) return;
                    const r = t.pivots,
                        a = this._source.indexes(),
                        o = this._model.timeScale(),
                        n = this._source.priceScale(),
                        l = e.firstValue();
                    if (!n || n.isEmpty() || o.isEmpty() || !r || !a || null === l) return;
                    const u = (0, s.ensureNotNull)(o.visibleBarsStrictRange()),
                        h = u.firstBar(),
                        d = u.lastBar();
                    for (let e = 0; e < r.length; e++) {
                        if (!r[e]) continue;
                        const t = a[r[e].startIndex],
                            s = a[r[e].endIndex];
                        if (s < h || t > d) continue;
                        const u = {},
                            c = i.levelsStyle.childs().visibility.childs();
                        c.P.value() && A(u, r[e].p, "P"), c["S1/R1"].value() && (A(u, r[e].s1, "S1"), A(u, r[e].r1, "R1")), c["S2/R2"].value() && (A(u, r[e].s2, "S2"), A(u, r[e].r2, "R2")), c["S3/R3"].value() && (A(u, r[e].s3, "S3"), A(u, r[e].r3, "R3")), c["S4/R4"].value() && (A(u, r[e].s4, "S4"), A(u, r[e].r4, "R4")), c["S5/R5"].value() && (A(u, r[e].s5, "S5"), A(u, r[e].r5, "R5"));
                        const p = o.indexToCoordinate(t),
                            _ = o.indexToCoordinate(s);
                        for (const t of Object.keys(u)) {
                            const i = parseFloat(t),
                                s = n.priceToCoordinate(i, l);
                            this._pivots.push({
                                x1: p,
                                x2: _,
                                y: s,
                                label: u[t].text,
                                labelIds: u[t].ids,
                                src: r[e]
                            })
                        }
                    }
                    const c = i.levelsStyle.childs().colors,
                        p = i.levelsStyle.childs().widths,
                        _ = this._source.visiblePivots();
                    for (let e = 0; e < this._pivots.length; e++) {
                        const t = this._pivots[e];
                        if (!_.has(t.src)) continue;
                        const s = {
                                color: c.childs()[t.labelIds[0]].value(),
                                linewidth: p.childs()[t.labelIds[0]].value(),
                                linestyle: b.LINESTYLE_SOLID,
                                y: t.y,
                                left: t.x1,
                                right: t.x2
                            },
                            r = new C.HorizontalLineRenderer;
                        r.setData(s), r.setHitTest(new P.HitTestResult(x.HitTarget.Regular)), this._renderer.append(r), i.levelsStyle.childs().showLabels.value() && this._renderer.append(new D(this._cacheProvider, new f.Point(t.x1, t.y), t.label))
                    }
                }
                constructor(e, t) {
                    this._pivots = [], this._invalidated = !0, this._renderer = new w.CompositeRenderer, this._model = e, this._source = t, this._cacheProvider = this._source.getCache.bind(this._source)
                }
            }
            var L = i(780207);
            class k extends r.NonSeriesStudy {
                pricesView() {
                    return this._pricesView
                }
                indexes() {
                    return this._indexes
                }
                properties() {
                    return this._properties
                }
                getCache(e) {
                    if (null === this._cache || null == this._cachedPixelRatioParams || (t = e, i = this._cachedPixelRatioParams,
                            t.horizontalPixelRatio !== i.horizontalPixelRatio || t.verticalPixelRatio !== i.verticalPixelRatio)) {
                        this._cache && this._cache.destroy();
                        const t = this._getActualCacheParams(),
                            i = {
                                horizontalPixelRatio: e.horizontalPixelRatio,
                                verticalPixelRatio: e.verticalPixelRatio
                            };
                        this._cache = new n(i, t.font, t.fontSize, t.backColors), this._cache.setPrices((0, s.ensureNotNull)(this._pricesView).prices()), this._cachedPixelRatioParams = i, this._cache.reset(t)
                    }
                    var t, i;
                    return this._cache
                }
                priceLabelText(e) {
                    return this._metaInfo.value().shortDescription + ":" + e.toUpperCase()
                }
                updateAllViews(e) {
                    super.updateAllViews(e), this._pricesView.update()
                }
                visiblePivots() {
                    return this._pricesView.visiblePivots()
                }
                isVisible() {
                    if (!this.properties().childs().visible.value() || !this.isActualInterval()) return !1;
                    const e = ["P", "S1/R1", "S2/R2", "S3/R3", "S4/R4", "S5/R5"],
                        t = this.properties().childs().levelsStyle.childs().visibility;
                    for (let i = 0; i < e.length; i++)
                        if (t.childs()[e[i]].value()) return !0;
                    return !1
                }
                stop() {
                    super.stop(), this._cache && (this._cache.destroy(), this._cache = null)
                }
                priceRange(e) {
                    if (e.targetPriceScale !== this.priceScale()) return null;
                    const t = this.customData() ? .pivots;
                    if (!t || !this._indexes) return null;
                    if (!this.priceScale()) return null;
                    const i = t,
                        s = this._indexes,
                        {
                            startTimePoint: r,
                            endTimePoint: a
                        } = e;
                    let o = null;
                    for (let e = 0; e < i.length; e++) {
                        if (!i[e]) continue;
                        const t = s[i[e].startIndex];
                        if (s[i[e].endIndex] < r || t > a) continue;
                        const n = [],
                            l = this.properties().childs().levelsStyle.childs().visibility.childs();
                        l.P.value() && n.push(i[e].p), l["S1/R1"].value() && n.push(i[e].s1, i[e].r1), l["S2/R2"].value() && n.push(i[e].s2, i[e].r2), l["S3/R3"].value() && n.push(i[e].s3, i[e].r3), l["S4/R4"].value() && n.push(i[e].s4, i[e].r4), l["S5/R5"].value() && n.push(i[e].s5, i[e].r5);
                        for (let e = 0; e < n.length; e++) n[e] && (null === o ? o = new L.PriceRange(n[e], n[e]) : o.apply(n[e], n[e]))
                    }
                    const n = this.priceScale();
                    return n && n.isLog() && o ? new L.PriceRange(n.priceToLogical(o.minValue()), n.priceToLogical(o.maxValue())) : o
                }
                _createViews() {
                    this._cache && (this._cache.destroy(), this._cache = null), this._priceAxisViews = [];
                    const e = ["P", "S1", "R1", "S2", "R2", "S3", "R3", "S4", "R4", "S5", "R5"];
                    this._paneViews.length = 0, this._labelPaneViews = [];
                    const t = new V(this._model, this);
                    this._paneViews.push(t);
                    for (let t = 0; t < e.length; t++) {
                        const i = new c(this, {
                            name: e[t]
                        });
                        this._priceAxisViews.push(i), this._labelPaneViews.push(new p.PanePriceAxisView(i, this, this._model))
                    }
                    this._dataWindowView || (this._dataWindowView = new _.StudyDataWindowView(this, this._model)), this._statusView || (this._statusView = new y.StudyStatusView(this)), this._legendView = null, this._pricesView = new g(this)
                }
                _postProcessGraphics() {}
                _getActualCacheParams() {
                    const e = this.properties().childs(),
                        t = e.levelsStyle.childs().colors.childs();
                    return {
                        font: l.CHART_FONT_FAMILY_WV.value(),
                        fontSize: e.fontsize.value(),
                        backColors: [t.P.value(), t["S1/R1"].value(), t["S1/R1"].value(), t["S2/R2"].value(), t["S2/R2"].value(), t["S3/R3"].value(), t["S3/R3"].value(), t["S4/R4"].value(), t["S4/R4"].value(), t["S5/R5"].value(), t["S5/R5"].value()]
                    }
                }
                constructor(e) {
                    super(e), this._cache = null, this._cachedPixelRatioParams = null;
                    const t = ["P", "S1/R1", "S2/R2", "S3/R3", "S4/R4", "S5/R5"],
                        i = this.properties().childs().levelsStyle.childs().visibility;
                    for (let e = 0; e < t.length; e++) i.childs()[t[e]].subscribe(this, () => this.processHibernate())
                }
            }
        },
        361770(e, t, i) {
            "use strict";
            i.d(t, {
                study_ESD$TV_ROLLDATES: () => N
            });
            var s = i(572193),
                r = i(203681),
                a = i(601969),
                o = i(953716),
                n = i(334650);
            const l = JSON.parse('{"light":"#651FFF","dark":"#7C4DFF"}');
            var u = i(136369),
                h = i(93738),
                d = i(669569),
                c = i(753199),
                p = i(585503),
                _ = i(85701),
                y = i(998176),
                m = i(96533);
            const S = JSON.parse('{"light":"#5e35b126","dark":"#b388ff33"}');
            var v = i(32673);
            const g = [h.t(null, void 0, i(944784)), h.t(null, void 0, i(33630)), h.t(null, void 0, i(635643)), h.t(null, void 0, i(155852)), h.t(null, void 0, i(849973)), h.t(null, void 0, i(402482)), h.t(null, void 0, i(924689)), h.t(null, void 0, i(959772)), h.t(null, void 0, i(415261)), h.t(null, void 0, i(814501)), h.t(null, void 0, i(971561)), h.t(null, void 0, i(309666))];
            var f = i(710136),
                b = i(167319),
                w = i(233062);
            const C = new Path2D("m18.06 12.03.53-.53-.53-.53-3.5-3.5-1.06 1.06 2.22 2.22h-5.38L6.06 6.47 5 7.53l4.5 4.5.22.22h6l-2.22 2.22 1.06 1.06zm-10.56.44-3 3 1.06 1.06 3-3z");
            class P extends w.LollipopRenderer {
                _drawLabel(e) {
                    (0, w.drawLabel)(e, C, this._matrix, {
                        fillColor: this._data.style.iconColor
                    })
                }
            }
            var x = i(826253),
                I = i.n(x);
            const D = h.t(null, void 0, i(219104)),
                T = h.t(null, void 0, i(616494)),
                A = h.t(null, void 0, i(383751)),
                V = h.t(null, void 0, i(507729)),
                L = {
                    dark: {
                        background: (0, o.getHexColorByName)("color-cold-gray-900"),
                        foreground: l.dark,
                        linkColor: n.dark
                    },
                    light: {
                        background: (0, o.getHexColorByName)("color-white"),
                        foreground: l.light,
                        linkColor: n.light
                    }
                },
                k = {
                    barLine: {
                        lineStyle: p.LINESTYLE_DASHED,
                        lineWidth: 1,
                        strokeStyle: ""
                    },
                    lollipop: {
                        width: 23,
                        height: 23,
                        bottom: 1,
                        lineWidth: 1.5,
                        strokeStyle: "",
                        backgroundColor: "",
                        fillCircle: !0,
                        fillStyle: "",
                        text: {
                            label: "",
                            strokeStyle: "",
                            font: ""
                        }
                    },
                    iconColor: "",
                    backgroundColor: "",
                    outerBorderColor: ""
                },
                E = ["F", "G", "H", "J", "K", "M", "N", "Q", "U", "V", "X", "Z"];

            function R(e, t) {
                const i = Math.floor(t / 100),
                    s = t - 100 * i - 1;
                return {
                    name: `${e}${E[s]}${i}`,
                    expirationDate: `${g[s]} ${i}`
                }
            }
            class M extends c.LollipopStudyPaneViewBase {
                extraData(e) {
                    const t = [];
                    for (let i = 0; i < 4; ++i) {
                        const s = 3 * i + 1;
                        if (!Boolean(e[s])) break;
                        t.push({
                            currentContractCode: e[s],
                            nextContractCode: e[s + 1],
                            switchDate: e[s + 2]
                        })
                    }
                    return {
                        items: t
                    }
                }
                _createRendererForLollipop(e, t) {
                    return new P(e, new f.HitTestResult(b.HitTarget.Custom, t), this._textWidthCache)
                }
                async _createTooltipContent(e) {
                    return e.items.map(e => {
                        const t = [{
                                name: V,
                                value: (0, v.formatYYYYMMDD)(this._model.dateFormatter(), e.switchDate)
                            }],
                            s = this._model.dark().value() ? L.dark : L.light,
                            r = this._model.mainSeries(),
                            a = this._model.mainSeries().symbolInfo();
                        if (null !== a && void 0 !== a.root) {
                            const i = a.listed_exchange,
                                o = {
                                    color: s.linkColor,
                                    cursor: "pointer"
                                },
                                n = R(a.root, e.currentContractCode);
                            t.push({
                                name: T,
                                value: n.name,
                                valueStyle: o,
                                onValueClick: () => this._model.undoModel().setSymbol(r, `${i}:${n.name}`)
                            }), t.push({
                                name: " ",
                                value: n.expirationDate
                            });
                            const l = R(a.root, e.nextContractCode);
                            t.push({
                                name: A,
                                value: l.name,
                                valueStyle: o,
                                onValueClick: () => this._model.undoModel().setSymbol(r, `${i}:${l.name}`)
                            }), t.push({
                                name: " ",
                                value: l.expirationDate
                            })
                        }
                        return {
                            title: D,
                            informationButtonProps: {
                                ariaLabel: h.t(null, void 0, i(869867)),
                                icon: u.IconQuestionInformationIcon.Question,
                                onClick: () => this._openSolution ? .({
                                    kind: "solution",
                                    solution: d.solutionIds.SWITCHING_CONTINUOUS_FUTURES_CONTRACTS
                                })
                            },
                            icon: I(),
                            style: {
                                color: s.foreground
                            },
                            main: {
                                type: "common",
                                title: t
                            }
                        }
                    })
                }
                _lollipopId(e) {
                    return e[3].toString()
                }
                _showBarLine(e) {
                    return super._showBarLine(e) || this._model.mainSeries().properties().childs().showContinuousContractSwitchesBreaks.value()
                }
                _recreateStyles() {
                    const e = this._model.dark().value(),
                        t = e ? L.dark : L.light,
                        i = t.foreground,
                        s = t.background,
                        o = (0, a.default)((0, r.default)(k), {
                            lollipop: {
                                text: {
                                    font: (0, _.makeFont)(12, y.CHART_FONT_FAMILY_WV.value(), "bold")
                                }
                            }
                        });
                    o.iconColor = i, o.lollipop.strokeStyle = i, o.lollipop.backgroundColor = s, o.barLine.strokeStyle = i, this._defaultStyle = o; {
                        const t = (0, r.default)(o);
                        t.lollipop.fillStyle = e ? S.dark : S.light, this._hoveredStyle = t
                    } {
                        const t = (0, r.default)(o);
                        t.lollipop.fillStyle = i, t.iconColor = e ? m.dark : m.light, this._activeStyle = t
                    }
                    this._stylesCache = null
                }
                constructor(e, t, i, s = null) {
                    super(e, t, i), this._openSolution = s
                }
            }
            var B = i(556423),
                O = i(478243),
                F = i(817326);
            class N extends s.LollipopStudyBase {
                id() {
                    return F.RollDatesEntityId.Value
                }
                zorder() {
                    return B.sortSourcesPreOrdered.RollDates
                }
                isValid(e) {
                    const t = e[4];
                    return (0, O.isNumber)(t)
                }
                _createViews() {
                    this._paneView = new M(this._model, this, this._hostAnalysisServices, this._solutionOpener), super._createViews()
                }
                _externalVisibilityProperty() {
                    return this._model.mainSeries().properties().childs().showContinuousContractSwitches
                }
            }
        },
        968938(e, t, i) {
            "use strict";
            i.d(t, {
                showStrategyInputPaywallIfNeeded: () => _
            });
            var s = i(238182),
                r = i(17862),
                a = i(583304),
                o = i(197617),
                n = i(283947),
                l = i(173067),
                u = i(509818),
                h = i(110464);
            const d = {
                calcOnEveryHistoryTick: !1,
                barDetalization: !1
            };

            function c(e, t, i) {
                const s = e[t];
                if (void 0 === s) return !1;
                const r = i ? .[s.id] ? ? s.defval;
                return void 0 !== r && !0 === (0, h.getInputValue)(r)
            }
            var p = i(683437);

            function _(e, t) {
                const i = function(e, t) {
                    if (!e.inputs.some(h.isStrategyInput)) return d;
                    const i = new u.MetaInfoHelper(e).getStrategyProperties();
                    return {
                        calcOnEveryHistoryTick: c(i, h.StudyStrategyInputInternalID.CalcOnHistoryBar, t),
                        barDetalization: c(i, h.StudyStrategyInputInternalID.BarDetalization, t)
                    }
                }(e, function(e, t) {
                    const i = (0, p.studyDefaults)(s.StudyMetaInfo.getStudyPropertyRootName(e));
                    return { ...e.defaults.inputs,
                        ...i.inputs,
                        ...t
                    }
                }(e, t));
                !i.calcOnEveryHistoryTick || (0, n.enabled)(l.ProductFeatures.SCRIPT_EXECUTION_ON_HISTORY_BARS) ? i.barDetalization && !(0, n.enabled)(l.ProductFeatures.BAR_DETALIZATION) && (0, r.openPaywall)(a.PAYWALL_BAR_DETALIZATION) : (0, r.openPaywall)(o.PAYWALL_SCRIPT_EXECUTION_ON_HISTORY_BAR)
            }
        },
        646530(e, t, i) {
            "use strict";
            i.d(t, {
                ReplayStudyStrategy: () => u
            });
            var s = i(167502),
                r = i(648625),
                a = i(999053),
                o = i(227406);

            function n(e, t) {
                return e.sequenceNumber - t.sequenceNumber
            }

            function l(e) {
                try {
                    return JSON.parse(e)
                } catch {
                    return {}
                }
            }
            class u extends r.StudyStrategy {
                destroy() {
                    const e = [...this._notificationsInProgress.values(), ...this._notificationsAwaitingCompletion];
                    for (const t of e) t.result.reject("The study has been destroyed");
                    this.onStatusChanged().unsubscribeAll(this), this._model.mainSeries().onIntervalChanged().unsubscribeAll(this), this._replayStudyProperties ? .unsubscribeAll(this), super.destroy()
                }
                isHibernationAllowed() {
                    return !1
                }
                clearRecoveryStateAndReport() {
                    const e = this.properties().childs().inputs;
                    "recoveryState" in e.childs() && e.childs().recoveryState.setValue("{}"), this._reportData = null
                }
                recoveryState() {
                    const e = JSON.stringify(this._recoveryState());
                    return "{}" === e ? null : e
                }
                restoreRecoveryState(e) {
                    const t = this.properties().childs().inputs;
                    "recoveryState" in t.childs() && t.childs().recoveryState.setValue(e)
                }
                clearData() {
                    this._assignRecoveryState(), super.clearData()
                }
                showInObjectTree() {
                    return !1
                }
                statusView() {
                    return null
                }
                notifyStudy(e) {
                    const t = {
                        data: e,
                        result: (0, o.createDeferredPromise)(),
                        sequenceNumber: ++this._notificationsCounter,
                        attemptsLeft: 3
                    };
                    return this.status().type === a.StudyStatusType.Completed ? this._sendNotification(t) : this._notificationsAwaitingCompletion.add(t), t.result.promise
                }
                removeByRemoveAllStudies() {
                    return !1
                }
                isRemovedByStudyTemplates() {
                    return !1
                }
                isSavedInChart(e) {
                    return !1
                }
                isSavedInStudyTemplates() {
                    return !1
                }
                _onData(e) {
                    if ("notify_study_ok" === e.method && this._takeNotificationInProgress(e.params[1]) ? .result.resolve(), "notify_study_error" === e.method) {
                        const t = this._takeNotificationInProgress(e.params[1]);
                        t && this._onNotificationRejected(t, e.params[2])
                    }
                    super._onData(e)
                }
                _modifyStudyOnServer(e, t) {
                    super._modifyStudyOnServer(e, t), this._setStatus({
                        type: a.StudyStatusType.Loading,
                        startTime: Date.now()
                    })
                }
                _sendNotification(e) {
                    const t = "notify_" + ++this._notifyStudyTurnaroundCounter;
                    this._notificationsInProgress.set(t, e);
                    try {
                        this._sendNotifyCommand(t, e.data)
                    } catch (e) {
                        this._takeNotificationInProgress(t) ? .result.reject(e)
                    }
                }
                _takeNotificationInProgress(e) {
                    const t = this._notificationsInProgress.get(e);
                    return this._notificationsInProgress.delete(e), t
                }
                _onNotificationRejected(e, t) {
                    e.attemptsLeft--, "Can't perform notify study command for non completed study" === t && e.attemptsLeft > 0 ? this._notificationsAwaitingCompletion.add(e) : e.result.reject(t)
                }
                _recoveryState() {
                    const e = this.reportData();
                    if (!e) return l(this.properties().childs().inputs.childs().recoveryState.value());
                    const {
                        activeOrders: t,
                        filledOrders: i,
                        ordersBrackets: s
                    } = e;
                    return {
                        activeOrders: t,
                        filledOrders: i,
                        ordersBrackets: s
                    }
                }
                constructor(e) {
                    e.properties.merge({
                        strategy: {
                            orders: {
                                showLabels: !0,
                                showQty: !0,
                                visible: !0
                            }
                        }
                    }), super(e, !0), this._notifyStudyTurnaroundCounter = 0, this._notificationsCounter = 0, this._notificationsInProgress = new Map, this._notificationsAwaitingCompletion = new Set, this._replayStudyProperties = null, this._onStatusChanged = e => {
                        if (e.type !== a.StudyStatusType.Completed && e.type !== a.StudyStatusType.Error) return;
                        const t = [...this._notificationsAwaitingCompletion].sort(n);
                        if (this._notificationsAwaitingCompletion.clear(), e.type === a.StudyStatusType.Completed)
                            for (const e of t) this._sendNotification(e);
                        else
                            for (const i of t) i.result.reject(e.errorDescription)
                    }, this._assignRecoveryState = () => {
                        const e = this.properties().childs().inputs;
                        if ("recoveryState" in e.childs()) {
                            const r = e.childs().recoveryState,
                                a = this._recoveryState();
                            t = a, i = l(r.value()), (0, s.default)(t.activeOrders ? ? [], i.activeOrders ? ? []) && (0, s.default)(t.filledOrders ? ? [], i.filledOrders ? ? []) && (0, s.default)(t.ordersBrackets ? ? [], i.ordersBrackets ? ? []) || r.setValue(JSON.stringify(a))
                        }
                        var t, i
                    };
                    const {
                        model: t
                    } = e, i = this.properties().childs().inputs;
                    t.mainSeries().onIntervalChanged().subscribe(this, this._assignRecoveryState), t.replayStudyStrategyProperties().then(e => {
                        this._isDestroyed || (this._replayStudyProperties = e, this._replayStudyProperties.subscribe(this, () => {
                            this.properties().childs().inputs.mergeAndFire(e.state())
                        }), this.properties().childs().inputs.mergeAndFire(e.state()))
                    }), i.subscribe(this, (e, t) => {
                        "recoveryState" !== t && this._assignRecoveryState()
                    }), this.onStatusChanged().subscribe(this, this._onStatusChanged)
                }
            }
        },
        739561(e, t, i) {
            "use strict";

            function s(e, t) {
                const i = "string" == typeof e ? void 0 : e.ctx ? .code,
                    s = void 0 === i ? void 0 : t.get(String(i));
                return void 0 === s ? void 0 : { ...s
                }
            }
            i.d(t, {
                resolveStudyErrorByCode: () => s
            })
        },
        674468(e, t, i) {
            "use strict";
            i.d(t, {
                study_ScriptWithDataOffset: () => l
            });
            var s = i(826408),
                r = i(478243),
                a = i(317701),
                o = i(299594),
                n = i(338741);
            class l extends o.Study {
                clearData() {
                    super.clearData(), this._underlyingData.clear()
                }
                _mergeData(e) {
                    this._invalidateLastNonEmptyPlotRowCache();
                    const t = this._underlyingData.firstIndex();
                    this._underlyingData.merge(e), t !== this._underlyingData.firstIndex() && (this._data = new a.PlotList((0, n.studyPlotFunctionMap)(this._metaInfo.value()), n.studyEmptyPlotValuePredicate));
                    let i = null;
                    const s = this._data.lastIndex() ? ? this._underlyingData.firstIndex(),
                        o = this._underlyingData.lastIndex();
                    if (null !== s && null !== o)
                        for (const e of this._underlyingData.rangeIterator(s, o)) null === i && (i = e), this._data.add(e.index, (0, r.clone)(e.value));
                    for (const e of this._plotsForStrategyProcessing()) {
                        new u(e.strategyIndex, e.targetIndex, s).rebuildData(this._data)
                    }
                    return i
                }
                _plotsForStrategyProcessing() {
                    const e = this._metaInfo.value(),
                        t = [];
                    return e.plots.forEach((i, r) => {
                        if ("dataoffset" !== i.type) return;
                        const a = e.plots.findIndex(e => e.id === i.target);
                        (0, s.assert)(a >= 0, `target plot not found for strategy plot ${i.id}`), t.push({
                            strategyIndex: r,
                            targetIndex: a
                        })
                    }), t
                }
                constructor(e) {
                    super(e);
                    const {
                        metaInfo: t
                    } = e;
                    this._underlyingData = new a.PlotList((0, n.studyPlotFunctionMap)(t), n.studyEmptyPlotValuePredicate)
                }
            }
            class u {
                rebuildData(e) {
                    const t = this._targetPlotIndex + 1,
                        i = this._strategyPlotIndex + 1;
                    let s = null,
                        r = null;
                    const a = this._startIndex ? ? e.firstIndex(),
                        o = e.lastIndex();
                    if (null !== a && null !== o)
                        for (const {
                                index: n,
                                value: l
                            } of e.rangeIterator(a, o)) {
                            const a = l[t],
                                o = l[i] ? Math.round(l[i]) : null;
                            if (l[t] = null, l[i] = null, !o || o > 0) continue;
                            const u = n + o,
                                h = {
                                    pointIndex: u,
                                    value: a
                                };
                            if (r) {
                                if (r.pointIndex !== h.pointIndex) {
                                    if (u >= 0) {
                                        const i = e.valueAt(u);
                                        i && (i[t] = a)
                                    }
                                    let i = !1;
                                    if (s && r && (i = s.value <= r.value && r.value <= a || s.value >= r.value && r.value >= a), i) {
                                        if (r.pointIndex >= 0) {
                                            const i = e.valueAt(r.pointIndex);
                                            i && (i[t] = null)
                                        }
                                    } else s = r;
                                    r = h
                                }
                            } else r = h
                        }
                }
                constructor(e, t, i) {
                    this._strategyPlotIndex = e, this._targetPlotIndex = t, this._startIndex = i
                }
            }
        },
        456278(e, t, i) {
            "use strict";
            i.d(t, {
                CumulativeVolumeDeltaStudy: () => b,
                VolumeDeltaStudy: () => f
            });
            var s = i(826408),
                r = i(299594),
                a = i(642032),
                o = i(461165),
                n = i(54842),
                l = i(465353),
                u = i(245340),
                h = i(122626),
                d = i(550880),
                c = i(855525);
            class p {
                destroy() {
                    this._isEnabled.destroy(), this._isSupported.destroy()
                }
                isEnabled() {
                    return this._isEnabled
                }
                setEnabled(e) {
                    const t = this._anchorPeriod,
                        i = e && null !== t && (0, u.isAnchorPeriodAboveOneDay)(String(t.value()));
                    i && (this._undoModel.beginUndoMacro(l.tickCalculationUndoText), this._undoModel.setProperty(t, u.tickCalculationAnchorPeriod, null)), this._undoModel.setProperty(this._dataAggregation, e ? u.tickDataAggregation : u.dataAggregationWithoutTicks, l.tickCalculationUndoText), i && this._undoModel.endUndoMacro()
                }
                isSupported() {
                    return this._isSupported
                }
                infoTooltip() {
                    return null !== this._anchorPeriod ? c.cumulativeVolumeDeltaTickCalculationTooltip : c.volumeDeltaTickCalculationTooltip
                }
                constructor(e, t, i = null) {
                    this._undoModel = e, this._dataAggregation = t, this._anchorPeriod = i, this._isEnabled = (0, h.combine)(e => e === u.tickDataAggregation, (0, d.createWVFromProperty)(t).ownership()), this._isSupported = (0, a.createTickCalculationSupportedWV)(e.mainSeries())
                }
            }
            var _ = i(93738),
                y = i(968594);
            const m = _.t(null, {
                    context: "Volume footprint tick data empty state button"
                }, i(112032)),
                S = _.t(null, {
                    context: "Volume footprint tick data empty state button"
                }, i(375230)),
                v = new Map([
                    ["RE10159", "insufficient_tick_history"],
                    ["RE11500", "insufficient_tick_history_for_bar"]
                ]);
            class g {
                destroy() {
                    this._volumeSideMethod.setValue(null), this._incompleteData.setValue(!1)
                }
                volumeSideMethod() {
                    return this._volumeSideMethod.readonly()
                }
                incompleteData() {
                    return this._incompleteData.readonly()
                }
                applyNonSeriesData(e) {
                    const {
                        volumeSideMethod: t,
                        incompleteData: i
                    } = e ? ? {};
                    void 0 !== t && this._volumeSideMethod.setValue(t), void 0 !== i && this._incompleteData.setValue(i)
                }
                clearData() {
                    this._incompleteData.setValue(!1)
                }
                createStatusWidgets(e) {
                    const t = this._dataAggregation();
                    if (!(0, a.isTickCalculationVisible)() || null === t) return [];
                    const i = {
                            study: () => this,
                            status: () => this._host.status(),
                            onStatusChanged: () => this._host.onStatusChanged()
                        },
                        s = this._anchorPeriod();
                    return e.createTickCalculationStatusWidgets({
                        isApplicable: () => new o.WatchedValue(!0).readonly().ownership(),
                        studyProvider: i,
                        symbolInfo: this._host.chartSymbolInfo(),
                        describeIncompleteData: null !== s ? c.cumulativeVolumeDeltaIncompleteTickDataDescription : c.volumeDeltaIncompleteTickDataDescription,
                        createSetting: () => new p(e.undoModel, t, s)
                    })
                }
                fallBackFromTickCalculation() {
                    const e = this._dataAggregation();
                    e ? .value() === u.tickDataAggregation && this._isTickCalculationPossible() && ((0, a.showTickCalculationPaywallIfNotIncluded)(), e.setValue(u.dataAggregationWithoutTicks))
                }
                customErrorStatus(e) {
                    const t = this._anchorPeriod(),
                        s = this._tickDataErrorReason(this._host.status(), t),
                        r = this._dataAggregation();
                    return null === s || null === r ? null : function(e, t, s) {
                        const r = {
                            text: m,
                            onClick: t.turnTickCalculationOff
                        };
                        switch (e) {
                            case "not_entitled":
                                return {
                                    title: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(64632)),
                                    description: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(767231)),
                                    action: {
                                        text: _.t(null, {
                                            context: "Volume delta tick data error button"
                                        }, i(627668)),
                                        onClick: t.showPaywall
                                    },
                                    secondaryAction: r
                                };
                            case "unavailable_for_symbol":
                                return {
                                    title: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(958209)),
                                    description: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(819054)),
                                    action: r
                                };
                            case "unsupported_resolution":
                                return {
                                    title: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(131441)),
                                    description: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(765012)),
                                    action: {
                                        text: S,
                                        onClick: t.switchToOneDay
                                    },
                                    secondaryAction: r
                                };
                            case "unsupported_anchor_period":
                                return {
                                    title: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(108684)),
                                    description: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(838962)),
                                    action: {
                                        text: S,
                                        onClick: t.switchAnchorPeriodToOneDay
                                    },
                                    secondaryAction: r
                                };
                            case "insufficient_tick_history":
                                return {
                                    title: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(159202)),
                                    description: _.t(null, {
                                        context: "Volume delta tick data error",
                                        replace: {
                                            symbol: s.symbol,
                                            period: s.anchorPeriod
                                        }
                                    }, i(477442)),
                                    action: r
                                };
                            case "insufficient_tick_history_for_bar":
                                return {
                                    title: _.t(null, {
                                        context: "Volume delta tick data error"
                                    }, i(159202)),
                                    description: _.t(null, {
                                        context: "Volume delta tick data error",
                                        replace: {
                                            symbol: s.symbol
                                        }
                                    }, i(125054)),
                                    action: r
                                }
                        }
                    }(s, {
                        turnTickCalculationOff: () => e.setProperty(r, u.dataAggregationWithoutTicks, l.tickCalculationUndoText),
                        switchToOneDay: () => e.setResolution(e.mainSeries(), "1D"),
                        switchAnchorPeriodToOneDay: () => {
                            null !== t && e.setProperty(t, u.tickCalculationAnchorPeriod, l.tickCalculationUndoText)
                        },
                        showPaywall: () => (0, a.enableTickCalculationOrGoPro)(() => {})
                    }, {
                        symbol: this._host.chartSymbolInfo().value() ? .name ? ? "",
                        anchorPeriod: null !== t ? (o = String(t.value()), null !== (0, n.getTranslatedResolutionModel)(o, !0) ? (0, n.getTranslatedResolution)(o) : o) : ""
                    });
                    var o
                }
                holdBackTickCalculation(e, t) {
                    const i = (0, u.dataAggregationInputId)(this._host.metaInfo());
                    if (null === i) return !1;
                    if (!(e[i] === u.tickDataAggregation && t[i] !== u.tickDataAggregation) || !(0, a.isTickCalculationVisible)() || (0, a.isTickCalculationIncludedInPlan)()) return !1;
                    const s = this._host.inputProperty(i);
                    return s.setValue(t[i]), (0, a.enableTickCalculationOrGoPro)(() => s.setValue(u.tickDataAggregation)), !0
                }
                apiInputs(e) {
                    const t = (0, u.dataAggregationInputId)(this._host.metaInfo());
                    return null === t || e[t] !== u.tickDataAggregation || (0, a.isTickCalculationVisible)() ? e : { ...e,
                        [t]: u.dataAggregationWithoutTicks
                    }
                }
                _dataAggregation() {
                    const e = (0, u.dataAggregationInputId)(this._host.metaInfo());
                    return null !== e ? this._host.inputProperty(e) : null
                }
                _anchorPeriod() {
                    const e = (0, u.anchorPeriodInputId)(this._host.metaInfo());
                    return null !== e ? this._host.inputProperty(e) : null
                }
                _isTickCalculationPossible() {
                    const e = this._anchorPeriod();
                    return (0, a.isTickDataAvailableForResolution)(this._host.chartInterval()) && (null === e || !(0, u.isAnchorPeriodAboveOneDay)(String(e.value())))
                }
                _tickDataErrorReason(e, t) {
                    const i = function(e) {
                        const t = (0, y.studyErrorCode)(e);
                        return (null !== t ? v.get(t) : void 0) ? ? (0, y.tickCalculationErrorReason)(e)
                    }(e);
                    return "unsupported_resolution" === i && null !== t && (0, u.isAnchorPeriodAboveOneDay)(String(t.value())) && (0, a.isTickDataAvailableForResolution)(this._host.chartInterval()) ? "unsupported_anchor_period" : i
                }
                constructor(e) {
                    this._volumeSideMethod = new o.WatchedValue(null), this._incompleteData = new o.WatchedValue(!1), this._host = e
                }
            }
            class f extends r.Study {
                destroy() {
                    this._tickCalculation.destroy(), super.destroy()
                }
                volumeSideMethod() {
                    return this._tickCalculation.volumeSideMethod()
                }
                incompleteData() {
                    return this._tickCalculation.incompleteData()
                }
                createStatusWidgets(e) {
                    return this._tickCalculation.createStatusWidgets(e)
                }
                customErrorStatus(e) {
                    return this._tickCalculation.customErrorStatus(e)
                }
                inputsForAlertState() {
                    return this._tickCalculation.apiInputs(super.inputsForAlertState())
                }
                _apiInputs() {
                    return this._tickCalculation.apiInputs(super._apiInputs())
                }
                async _changeInputsImpl(e, t) {
                    if (!this._tickCalculation.holdBackTickCalculation(e, t)) return super._changeInputsImpl(e, t)
                }
                _clearData() {
                    super._clearData(), this._tickCalculation.clearData()
                }
                _onDataUpdated(e, t, i, s) {
                    super._onDataUpdated(e, t, i, s), t ? .indexes_replace || this._tickCalculation.applyNonSeriesData(t ? .data)
                }
                constructor(e) {
                    super(e), this._tickCalculation = new g({
                        metaInfo: () => this.metaInfo(),
                        inputProperty: e => (0, s.ensureDefined)(this._properties.childs().inputs.child(e)),
                        status: () => this.status(),
                        onStatusChanged: () => this.onStatusChanged(),
                        chartInterval: () => this._model.mainSeries().intervalObj().value(),
                        chartSymbolInfo: () => this._model.mainSeries().symbolInfoWV()
                    }), (0, a.isTickCalculationFallbackRequired)(e.model) && this._tickCalculation.fallBackFromTickCalculation()
                }
            }
            class b extends f {}
        },
        855525(e, t, i) {
            "use strict";
            i.d(t, {
                cumulativeVolumeDeltaIncompleteTickDataDescription: () => n,
                cumulativeVolumeDeltaTickCalculationTooltip: () => a,
                volumeDeltaIncompleteTickDataDescription: () => o,
                volumeDeltaTickCalculationTooltip: () => r
            });
            var s = i(93738);
            const r = s.t(null, void 0, i(112782)),
                a = s.t(null, void 0, i(599319));

            function o(e) {
                return s.t(null, {
                    replace: {
                        symbol: e
                    }
                }, i(709051))
            }

            function n(e) {
                return s.t(null, {
                    replace: {
                        symbol: e
                    }
                }, i(559151))
            }
        },
        245340(e, t, i) {
            "use strict";
            i.d(t, {
                anchorPeriodInputId: () => d,
                dataAggregationInputId: () => h,
                dataAggregationWithoutTicks: () => o,
                isAnchorPeriodAboveOneDay: () => c,
                tickCalculationAnchorPeriod: () => n,
                tickDataAggregation: () => a
            });
            var s = i(613923),
                r = i(642032);
            const a = "1 tick",
                o = "Time",
                n = "1D",
                l = "Data aggregation",
                u = "Anchor period";

            function h(e) {
                return e.inputs.some(e => e.id === l) ? l : null
            }

            function d(e) {
                return e.inputs.some(e => e.id === u) ? u : null
            }

            function c(e) {
                return !(0, r.isTickDataAvailableForResolution)(s.Interval.parse(e))
            }
        },
        899206(e, t, i) {
            "use strict";
            i.d(t, {
                SessionVolume2Study: () => A
            });
            var s = i(826408);
            class r {
                size() {
                    return this._size
                }
                capacity() {
                    return this._buffer.length
                }
                enqueue(e) {
                    this._size < this._buffer.length ? this._size++ : this._start = (this._start + 1) % this._buffer.length;
                    const t = (this._start + this._size - 1) % this._buffer.length;
                    this._buffer[t] = e
                }
                dequeue() {
                    if (0 === this._size) throw new Error("Buffer is empty");
                    const e = this._buffer[this._start];
                    return this._buffer[this._start] = void 0, this._start = (this._start + 1) % this._buffer.length, this._size--, e
                }
                get(e) {
                    if (e >= this._size) throw new Error("Index is out of range");
                    const t = (this._start + e) % this._buffer.length;
                    return this._buffer[t]
                }
                forEach(e, t) {
                    for (let i = 0; i < this._size; i++) {
                        const s = (this._start + i) % this._buffer.length;
                        e.call(t, this._buffer[s], s, this)
                    }
                }
                clear() {
                    const e = this._buffer.length;
                    for (let t = 0; t < e; t++) this._buffer[t] = void 0;
                    this._start = 0, this._size = 0
                }
                constructor(e) {
                    this._start = 0, this._size = 0, this._buffer = new Array(e)
                }
            }
            var a = i(317701),
                o = i(978120),
                n = i(110464),
                l = i(249688),
                u = i(999053),
                h = i(540725),
                d = i(203301),
                c = i(338741),
                p = i(551765);
            class _ {
                forEach(e, t) {
                    this._mostDetailedHorizLines().forEach(i => {
                        e.call(t, i, i, this)
                    })
                }
                has(e) {
                    let t = !1;
                    return this._mostDetailedHorizLines().forEach(i => {
                        t = t || i === e
                    }), t
                }
                get size() {
                    return this._rough.size
                }[Symbol.iterator]() {
                    const e = this._mostDetailedHorizLines().entries();
                    return {
                        [Symbol.iterator]() {
                            return this
                        },
                        next() {
                            const t = e.next();
                            return !0 === t.done ? t : {
                                value: t.value[1]
                            }
                        }
                    }
                }
                entries() {
                    throw new Error("Not implemented")
                }
                keys() {
                    throw new Error("Not implemented")
                }
                values() {
                    throw new Error("Not implemented")
                }
                _mostDetailedHorizLines() {
                    const e = new Map;
                    this._rough.forEach(t => e.set(t.startIndex, t));
                    for (let t = this._detailed.length - 1; t >= 0; t--) {
                        this._detailed[t].forEach(t => {
                            e.has(t.startIndex) && e.set(t.startIndex, t)
                        })
                    }
                    return e
                }
                constructor(e, t) {
                    this._rough = e, this._detailed = t
                }
            }
            class y {
                [Symbol.iterator]() {
                    return this
                }
                next() {
                    const e = this._roughIterator.next();
                    if (!0 === e.done) return e;
                    const t = e.value[0];
                    return {
                        value: [t, (0, s.ensureDefined)(this._mergedHorizLinesSet.get(t))]
                    }
                }
                constructor(e, t) {
                    this._mergedHorizLinesSet = e, this._roughIterator = t
                }
            }
            class m {
                forEach(e, t) {
                    this._roughHorizLineSets.forEach((i, r) => {
                        e.call(t, (0, s.ensureDefined)(this.get(r)), r, this)
                    })
                }
                get(e) {
                    const t = this._roughHorizLineSets.get(e);
                    if (void 0 !== t) return new _(t, this._detailedHorizLineSets.map(t => t.get(e)).filter(e => void 0 !== e))
                }
                has(e) {
                    return this._roughHorizLineSets.has(e)
                }
                get size() {
                    return this._roughHorizLineSets.size
                }[Symbol.iterator]() {
                    return new y(this, this._roughHorizLineSets.entries())
                }
                entries() {
                    throw new Error("Not implemented")
                }
                keys() {
                    throw new Error("Not implemented")
                }
                values() {
                    throw new Error("Not implemented")
                }
                constructor(e, t) {
                    this._roughHorizLineSets = e, this._detailedHorizLineSets = t
                }
            }
            class S {
                forEach(e, t) {
                    this._rough.forEach((i, s) => {
                        for (const i of this._detailed) {
                            const r = i.get(s);
                            if (void 0 !== r) return void e.call(t, r, s, this)
                        }
                        e.call(t, i, s, this)
                    })
                }
                get(e) {
                    for (const t of this._detailed) {
                        const i = t.get(e);
                        if (void 0 !== i) return i
                    }
                    return this._rough.get(e)
                }
                has(e) {
                    for (const t of this._detailed) {
                        if (t.has(e)) return !0
                    }
                    return this._rough.has(e)
                }
                get size() {
                    return this._rough.size
                }[Symbol.iterator]() {
                    throw new Error("Not implemented")
                }
                entries() {
                    throw new Error("Not implemented")
                }
                keys() {
                    throw new Error("Not implemented")
                }
                values() {
                    throw new Error("Not implemented")
                }
                constructor(e, t) {
                    this._rough = e, this._detailed = t
                }
            }
            class v {
                forEach(e, t) {
                    this._graphics.hhistsByTimePointIndex().forEach(i => {
                        i.forEach(i => {
                            if (i.styleId === this._styleId) {
                                const s = {
                                    firstBarTime: i.firstBarTime,
                                    lastBarTime: i.lastBarTime,
                                    rate: i.rate,
                                    priceHigh: i.priceHigh,
                                    priceLow: i.priceLow
                                };
                                e.call(t, s, s, this)
                            }
                        })
                    })
                }
                has(e) {
                    let t = !1;
                    return this._graphics.hhistsByTimePointIndex().forEach(i => {
                        i.forEach(i => {
                            i.styleId === this._styleId && i === e && (t = !0)
                        })
                    }), t
                }
                get size() {
                    let e = 0;
                    return this._graphics.hhistsByTimePointIndex().forEach(t => {
                        t.forEach(t => {
                            t.styleId === this._styleId && e++
                        })
                    }), e
                }[Symbol.iterator]() {
                    const e = this._graphics.hhistsByTimePointIndex()[Symbol.iterator]();
                    let t, i;
                    return {
                        [Symbol.iterator]() {
                            return this
                        },
                        next() {
                            for (;;) {
                                if (void 0 === t && (i = void 0, t = e.next(), !t.done && !t.value)) return {
                                    done: !0,
                                    value: void 0
                                };
                                const s = t.value;
                                i || (i = s[Symbol.iterator]());
                                const r = i.next();
                                if (!r.done) return {
                                    value: r.value
                                }; {
                                    const e = t;
                                    if (t = void 0, r.value) return {
                                        value: r.value,
                                        done: e.done
                                    }
                                }
                            }
                        }
                    }
                }
                entries() {
                    throw new Error("Not implemented")
                }
                keys() {
                    throw new Error("Not implemented")
                }
                values() {
                    throw new Error("Not implemented")
                }
                constructor(e, t) {
                    this._graphics = e, this._styleId = t
                }
            }
            class g {
                forEach(e, t) {
                    if (void 0 === this._graphicsInfo.hhists) return;
                    const i = Object.keys(this._graphicsInfo.hhists);
                    for (const r of i) e.call(t, (0, s.ensureDefined)(this.get(r)), r, this)
                }
                get(e) {
                    if (void 0 !== this._graphicsInfo.hhists) return new v(this._graphics, e)
                }
                has(e) {
                    return void 0 !== this._graphicsInfo.hhists && e in this._graphicsInfo.hhists
                }
                get size() {
                    return void 0 === this._graphicsInfo.hhists ? 0 : Object.keys(this._graphicsInfo.hhists).length
                }[Symbol.iterator]() {
                    const e = Object.keys(this._graphicsInfo ? .hhists ? ? {})[Symbol.iterator]();
                    return {
                        [Symbol.iterator]() {
                            return this
                        },
                        next: () => {
                            const t = e.next();
                            return t.done ? {
                                done: !0,
                                value: t.value ? [t.value, (0, s.ensureDefined)(this.get(t.value))] : void 0
                            } : {
                                value: [t.value, (0, s.ensureDefined)(this.get(t.value))],
                                done: t.done
                            }
                        }
                    }
                }
                entries() {
                    throw new Error("Not implemented")
                }
                keys() {
                    throw new Error("Not implemented")
                }
                values() {
                    throw new Error("Not implemented")
                }
                constructor(e, t) {
                    this._graphicsInfo = e, this._graphics = t
                }
            }
            class f {
                horizlines() {
                    return new m(this._roughStudyGraphics.horizlines(), this._detailedStudyGraphics.map(e => e.horizlines()))
                }
                vertlines() {
                    return this._roughStudyGraphics.vertlines()
                }
                lines() {
                    return this._roughStudyGraphics.lines()
                }
                hlines() {
                    return this._roughStudyGraphics.hlines()
                }
                textmarks() {
                    return this._roughStudyGraphics.textmarks()
                }
                shapemarks() {
                    return this._roughStudyGraphics.shapemarks()
                }
                backgrounds() {
                    return this._roughStudyGraphics.backgrounds()
                }
                polygons() {
                    return this._roughStudyGraphics.polygons()
                }
                trendchannels() {
                    return this._roughStudyGraphics.trendchannels()
                }
                hhists() {
                    return new g(this._graphicsInfo, this)
                }
                hhistsByTimePointIndex() {
                    return new S(this._roughStudyGraphics.hhistsByTimePointIndex(), this._detailedStudyGraphics.map(e => e.hhistsByTimePointIndex()))
                }
                ovp() {
                    return this._roughStudyGraphics.ovp()
                }
                dwglabels() {
                    return this._roughStudyGraphics.dwglabels()
                }
                dwglines() {
                    return this._roughStudyGraphics.dwglines()
                }
                dwgpolylines() {
                    return this._roughStudyGraphics.dwgpolylines()
                }
                dwgboxes() {
                    return this._roughStudyGraphics.dwgboxes()
                }
                dwgtables() {
                    return this._roughStudyGraphics.dwgtables()
                }
                dwgtablecells() {
                    return this._roughStudyGraphics.dwgtablecells()
                }
                dwglinefills() {
                    return this._roughStudyGraphics.dwglinefills()
                }
                tpos() {
                    return this._roughStudyGraphics.tpos()
                }
                tpoBlockSets() {
                    return this._roughStudyGraphics.tpoBlockSets()
                }
                tpoLevels() {
                    return this._roughStudyGraphics.tpoLevels()
                }
                tpoVolumeRows() {
                    return this._roughStudyGraphics.tpoVolumeRows()
                }
                tpoSummaryInfo() {
                    return this._roughStudyGraphics.tpoSummaryInfo()
                }
                logs() {
                    return this._roughStudyGraphics.logs()
                }
                performance() {
                    return this._roughStudyGraphics.performance()
                }
                footprints() {
                    return this._roughStudyGraphics.footprints()
                }
                footprintLevels() {
                    return this._roughStudyGraphics.footprintLevels()
                }
                em() {
                    return this._roughStudyGraphics.em()
                }
                constructor(e, t, i) {
                    this._graphicsInfo = e, this._roughStudyGraphics = t, this._detailedStudyGraphics = i
                }
            }
            var b = i(266136),
                w = i(393614),
                C = i(904187);
            const P = "tv-volumebyprice",
                x = (0, o.studyIdString)("VbPSessionsRough", P),
                I = (0, o.studyIdString)("VbPSessionsDetailed", P),
                D = (0, o.studyIdString)("VbPSessionsDetailedAlerts", P),
                T = Number.MAX_SAFE_INTEGER;
            class A extends l.VolumeProfileWithPriceRangeStudy {
                destroy() {
                    null !== this._detailedDataSource && (this._detailedDataSource.dataUpdated().unsubscribe(this, this._onRoughOrDetailedDataUpdated), this._detailedDataSource.dataCleared().unsubscribe(this, this._onRoughOrDetailedDataCleared), this._detailedDataSource.studyStatusChanged().unsubscribe(this, this._onStudyStatusChanged), this._detailedDataSource.destroy(), this._detailedDataSource = null), null !== this._roughDataSource && (this._roughDataSource.dataUpdated().unsubscribe(this, this._onRoughOrDetailedDataUpdated), this._roughDataSource.dataCleared().unsubscribe(this, this._onRoughOrDetailedDataCleared), this._roughDataSource.studyStatusChanged().unsubscribe(this, this._onStudyStatusChanged), this._roughDataSource.destroy(), this._roughDataSource = null), super.destroy()
                }
                data() {
                    return this._loadedPlots || this._mergedPlots
                }
                graphics() {
                    return this._loadedGraphics || this._mergedGraphics
                }
                clearData() {
                    null !== this._roughDataSource && this._roughDataSource.clearData(), null !== this._detailedDataSource && this._detailedDataSource.clearData()
                }
                restoreData(e) {
                    this._invalidateLastNonEmptyPlotRowCache(), this._loadedPlots = this._emptyPlotList(), this._loadedPlots.restoreState(e), void 0 !== e.graphics && (this._loadedGraphics = (0, p.loadStudyGraphics)(e.graphics)), this._postProcessGraphics(), this._setStatus({
                        type: u.StudyStatusType.Completed
                    }, !0)
                }
                isFailed() {
                    return !this._isPackageAvailable || null !== this._roughDataSource && this._roughDataSource.studyStatus().type === u.StudyStatusType.Error || null !== this._detailedDataSource && this._detailedDataSource.studyStatus().type === u.StudyStatusType.Error
                }
                isLoading() {
                    return null !== this._roughDataSource && this._roughDataSource.studyStatus().type === u.StudyStatusType.Loading || null !== this._detailedDataSource && this._detailedDataSource.studyStatus().type === u.StudyStatusType.Loading
                }
                isStarted() {
                    return null !== this._roughDataSource && this._roughDataSource.isStarted() || null !== this._detailedDataSource && this._detailedDataSource.isStarted()
                }
                sourceId() {
                    throw new Error("Invalid operation")
                }
                idForAlert() {
                    return super._collectDepsForAlert().idForAlert
                }
                canHaveChildren() {
                    return !1
                }
                isChildStudy() {
                    return !1
                }
                hasChildren() {
                    return !1
                }
                getAllChildren() {
                    return []
                }
                isHibernated() {
                    return !(this.isVisible() || null !== this._roughDataSource && this._roughDataSource.isStarted() || null !== this._detailedDataSource && this._detailedDataSource.isStarted())
                }
                _alertMetaInfo() {
                    return this._alertsStudyMetaInfo
                }
                _stopStudyOnServer() {
                    this._chartApi && this._chartApi.isConnected().value() && (this._roughDataSource ? .isStarted() && this._roughDataSource.stop(), this._detailedDataSource ? .isStarted() && this._detailedDataSource.stop())
                }
                async _startAfterSymbolsResolved(e, t) {
                    if (!this.isStarted() || this.isRestarting()) {
                        if (this._restarting = !1, this._isPackageAvailable = b.shopConfService.hasPackage(P), !this._isPackageAvailable) {
                            const {
                                errorDescription: e,
                                studyFeature: t
                            } = (0, h.paidStudyAccessError)(this.metaInfo());
                            return void this._setStatus({
                                type: u.StudyStatusType.Error,
                                errorDescription: { ...e,
                                    studyFeature: t
                                }
                            })
                        }
                        if (this._allInputsAreValid()) {
                            if (this._inputs = this._apiInputs(), null === this._roughDataSource) {
                                const e = await (0, C.studyMetaInfoRepository)().findById({
                                    type: "java",
                                    studyId: x
                                });
                                this._roughDataSource = new d.ExtendedStudyDataSource(this.model().chartApi(), this.model().mainSeries(), "vbpsessionsrough_", e), this._roughDataSource.studyStatusChanged().subscribe(this, this._onStudyStatusChanged), this._roughDataSource.dataCleared().subscribe(this, this._onRoughOrDetailedDataCleared), this._roughDataSource.dataUpdated().subscribe(this, this._onRoughOrDetailedDataUpdated)
                            } else this._roughDataSource.stop();
                            if (this._roughDataSource.setInputs(V(this._roughDataSource.metaInfo().inputs, this._inputs)), null === this._detailedDataSource) {
                                const e = await (0, C.studyMetaInfoRepository)().findById({
                                    type: "java",
                                    studyId: I
                                });
                                this._detailedDataSource = new d.ExtendedStudyDataSource(this.model().chartApi(), this.model().mainSeries(), "vbpsessionsdetailed_", e), this._detailedDataSource.studyStatusChanged().subscribe(this, this._onStudyStatusChanged), this._detailedDataSource.dataCleared().subscribe(this, this._onRoughOrDetailedDataCleared), this._detailedDataSource.dataUpdated().subscribe(this, this._onRoughOrDetailedDataUpdated)
                            } else this._detailedDataSource.stop();
                            this._detailedDataSource.setInputs(L(this._inputs)), this._roughDataSource.start(), this._detailedDataSource.start(), this._createStudyGraphics(), this._subscribeToSessionId(), this._setStatus(this._statusValueFromDataSources()), this._onStart.fire(), null === this._alertsStudyMetaInfo && await this._setAlertsStudyMetaInfo()
                        }
                    }
                }
                async _changeInputsImpl(e, t) {
                    if (null !== this._roughDataSource) {
                        if ((0, n.areStudyInputsEqual)(this._roughDataSource.metaInfo().inputs, t, e)) {
                            if (null !== this._detailedDataSource) {
                                const t = L(e),
                                    i = (0, n.rangeDependentStudyInputsToTimeRange)(t);
                                if (this._moreDetailedDataRequiredForTimeRange(i)) {
                                    if (this._detailedDataSource.isActive()) {
                                        const e = this._detailedDataSource.stopAndStealData();
                                        if (e.plots.size() > 0 || !(0, p.isStudyGraphicsEmpty)(e.graphics)) {
                                            const t = (0, s.ensureNotNull)(this._detailedDataSource.inputs());
                                            e.plots = this._extractEffectiveDetailedPlotValues(e.plots, t), this._detailedDataBuffer.enqueue({
                                                lod: k(t),
                                                value: e
                                            })
                                        }
                                    }
                                    this._detailedDataSource.setInputs(t), this._detailedDataSource.start()
                                }
                            }
                        } else this._inputs = e,
                            this._roughDataSource.setInputs(V(this._roughDataSource.metaInfo().inputs, e)), this._detailedDataBuffer.clear(), null !== this._detailedDataSource && this._detailedDataSource.setInputs(L(e));
                        null !== this._detailedDataSource && this._createStudyGraphics()
                    }
                }
                _collectDepsForAlert() {
                    const e = super._collectDepsForAlert();
                    if (null === this._alertsStudyMetaInfo) throw new Error("Alerts study metainfo is not ready yet. Have you checked the alert availability using hasStateForAlert()?");
                    return { ...e,
                        studyDependencies: e.studyDependencies.map(e => {
                            const t = e.study === E(this.metaInfo());
                            return {
                                id: e.id,
                                inputs: t ? (i = e.inputs, { ...i,
                                    subscribeRealtime: !0
                                }) : e.inputs,
                                study: t && null !== this._alertsStudyMetaInfo ? E(this._alertsStudyMetaInfo) : e.study
                            };
                            var i
                        })
                    }
                }
                _getAlertCreationAvailable() {
                    return !1
                }
                _statusValueFromDataSources() {
                    const e = {
                        type: u.StudyStatusType.Undefined
                    };
                    if (null === this._roughDataSource || null === this._detailedDataSource) return e;
                    const t = this._roughDataSource.studyStatus(),
                        i = this._detailedDataSource.studyStatus();
                    if (t.type === u.StudyStatusType.Error) return t;
                    if (i.type === u.StudyStatusType.Error) return i;
                    if (t.type === u.StudyStatusType.Loading || i.type === u.StudyStatusType.Loading) {
                        const e = t.type === u.StudyStatusType.Loading ? t.startTime : 1 / 0,
                            s = i.type === u.StudyStatusType.Loading ? i.startTime : 1 / 0;
                        return {
                            type: u.StudyStatusType.Loading,
                            startTime: Math.min(e, s)
                        }
                    }
                    return t.type === u.StudyStatusType.Completed ? {
                        type: u.StudyStatusType.Completed
                    } : e
                }
                _emptyPlotList() {
                    return new a.PlotList((0, c.studyPlotFunctionMap)(this.metaInfo()), c.studyEmptyPlotValuePredicate)
                }
                _createStudyPlots() {
                    const e = (0, s.ensureNotNull)(this._roughDataSource),
                        t = (0, s.ensureNotNull)(this._detailedDataSource);
                    this._mergedPlots.clear();
                    const i = [];
                    i.push({
                        lod: T,
                        value: e.plots()
                    }), this._detailedDataBuffer.forEach(e => {
                        i.push({
                            lod: e.lod,
                            value: e.value.plots
                        })
                    });
                    const r = (0, s.ensureNotNull)(t.inputs());
                    i.push({
                        lod: k(r),
                        value: this._extractEffectiveDetailedPlotValues(t.plots(), r)
                    }), i.sort((e, t) => t.lod - e.lod);
                    for (const e of i) e.value.each((e, t) => {
                        for (const e of t)
                            if (void 0 === e) return !1;
                        return this._mergedPlots.add(e, t), !1
                    });
                    this._invalidateLastNonEmptyPlotRowCache()
                }
                _createStudyGraphics() {
                    const e = (0, s.ensureNotNull)(this._roughDataSource),
                        t = (0, s.ensureNotNull)(this._detailedDataSource),
                        i = [];
                    this._detailedDataBuffer.forEach(e => {
                        i.push({
                            lod: e.lod,
                            value: e.value.graphics
                        })
                    }), void 0 !== this._inputs && i.push({
                        lod: k(this._inputs),
                        value: t.graphics()
                    }), i.sort((e, t) => e.lod - t.lod);
                    const r = i.map(e => e.value);
                    this._mergedGraphics = new f(this.metaInfo().graphics, e.graphics(), r), this._postProcessGraphics()
                }
                _extractEffectiveDetailedPlotValues(e, t) {
                    const i = (0, n.rangeDependentStudyInputsToTimeRange)(t),
                        r = this.model().timeScale().timePointToIndex(i.from),
                        a = this.model().timeScale().timePointToIndex(i.to);
                    return e.size() > 0 ? e.range(r || (0, s.ensureNotNull)(e.firstIndex()), a || (0, s.ensureNotNull)(e.lastIndex())) : this._emptyPlotList()
                }
                _moreDetailedDataRequiredForTimeRange(e) {
                    const {
                        from: t,
                        to: i
                    } = e;
                    let r = !1;
                    return (0, s.ensureNotNull)(this._roughDataSource).graphics().hhistsByTimePointIndex().forEach((e, s) => {
                        if (r) return;
                        if (null === s) return;
                        const a = this.model().timeScale().indexToTimePoint(s);
                        if (null === a || a < t || i < a) return;
                        const o = i - t;
                        let n = !1;
                        this._detailedDataBuffer.forEach(e => {
                            if (e.lod <= o) {
                                e.value.graphics.hhistsByTimePointIndex().has(s) && (n = !0)
                            }
                        }), n || (r = !0)
                    }), r
                }
                _onStudyStatusChanged() {
                    const e = this.status();
                    this._setStatus(this._statusValueFromDataSources()), e.type !== this.status().type && this._updateAlertCreationAvailable(), (0, s.ensureDefined)(this._statusView).update((0, w.sourceChangeEvent)(this.id()))
                }
                _onRoughOrDetailedDataCleared() {
                    null !== this._roughDataSource && null !== this._detailedDataSource && (this._invalidateLastNonEmptyPlotRowCache(), this._detailedDataBuffer.clear(), this._createStudyPlots(), this._createStudyGraphics(), this.updateAllViews((0, w.sourceChangeEvent)({
                        sourceId: this.id(),
                        clearData: !0
                    })), this.model().updateSource(this))
                }
                _onRoughOrDetailedDataUpdated(e) {
                    null !== this._roughDataSource && null !== this._detailedDataSource && (e.length > 0 && this._createStudyPlots(), this.updateAllViews((0, w.sourceChangeEvent)(this.id())), this.model().updateSource(this))
                }
                async _setAlertsStudyMetaInfo() {
                    this._alertsStudyMetaInfo = await (0, C.studyMetaInfoRepository)().findById({
                        type: "java",
                        studyId: D
                    }), this._updateAlertCreationAvailable()
                }
                constructor(e) {
                    if (super(e), this._isPackageAvailable = b.shopConfService.hasPackage(P), this._alertsStudyMetaInfo = null, this._roughDataSource = null, this._detailedDataSource = null, this._detailedDataBuffer = new r(7), this._loadedGraphics = null, this._loadedPlots = null, this._mergedGraphics = (0, p.emptyStudyGraphics)(), this._mergedPlots = this._emptyPlotList(), !this._isPackageAvailable) {
                        const {
                            errorDescription: e,
                            studyFeature: t
                        } = (0, h.paidStudyAccessError)(this.metaInfo());
                        this._setStatus({
                            type: u.StudyStatusType.Error,
                            errorDescription: { ...e,
                                studyFeature: t
                            }
                        })
                    }
                    this._setAlertsStudyMetaInfo()
                }
            }

            function V(e, t) {
                const i = {};
                for (const s of e) i[s.id] = t[s.id];
                return i
            }

            function L(e) {
                const t = e.last_visible_bar_time - e.first_visible_bar_time;
                return { ...e,
                    first_visible_bar_time: e.first_visible_bar_time - t,
                    last_visible_bar_time: e.last_visible_bar_time + t
                }
            }

            function k(e) {
                const {
                    from: t,
                    to: i
                } = (0, n.rangeDependentStudyInputsToTimeRange)(e);
                return i - t
            }

            function E(e) {
                return `${e.id}-${e.version}`
            }
        },
        710451(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                SessionVolumeStudy: () => _,
                createSessionVolumeStudy: () => m
            });
            var s = i(826408),
                r = i(305919),
                a = i(904187),
                o = i(350128),
                n = i(29197),
                l = i(249688),
                u = i(653998),
                h = i(328540),
                d = i(715681);
            class c extends d.StudyChartFloatingTooltipValuesProvider {
                getItems() {
                    return [...super.getItems(), this._seriesValuesProvider.getItems()[h.SeriesItemIndex.Volume]]
                }
                getValues(e) {
                    return [...super.getValues(e), this._seriesValuesProvider.getValues(e)[h.SeriesItemIndex.Volume]]
                }
                constructor(e, t, i, s) {
                    super(e, t, s), this._seriesValuesProvider = new u.SeriesChartFloatingTooltipValuesProvider(i, t)
                }
            }
            var p = i(876585);
            class _ extends l.VolumeProfileWithPriceRangeStudy {}
            class y extends _ {
                paneViews(e) {
                    return this._paneViews
                }
                priceScale() {
                    return this._model.mainSeries().priceScale()
                }
                hasStateForAlert() {
                    return !1
                }
                chartFloatingTooltipValuesProvider() {
                    return null === this._chartFloatingTooltipValuesProvider && (this._chartFloatingTooltipValuesProvider = new c(this, this._model, this._model.mainSeries())), this._chartFloatingTooltipValuesProvider
                }
                _createdChartFloatingTooltipView() {
                    return new o.StudyChartFloatingTooltipView(this, this._model, !0)
                }
                constructor(...e) {
                    super(...e), this._chartFloatingTooltipValuesProvider = null
                }
            }
            async function m(e) {
                const t = await (0, a.studyMetaInfoRepository)().findById({
                        type: "java",
                        studyId: p.studyVbPSessionsId
                    }),
                    i = (0, r.prepareStudyProperties)(t, {}, null, (0, a.studyMetaInfoRepository)().studyVersioning(), []),
                    o = "SessionVolumeAsChartStyle";
                (0, n.addStudyInfoToMap)(o, (0, n.createStudyInfo)(async () => y, "noRotations"));
                const l = (0, s.ensureDefined)((0, n.getStudyInfoByName)(o));
                return l.studyConstructor || (l.studyConstructor = y), new y({
                    model: e,
                    properties: i,
                    parentSources: [],
                    metaInfo: t,
                    originalMetaInfo: t,
                    restoring: !1
                })
            }
        },
        249688(e, t, i) {
            "use strict";
            i.d(t, {
                VbPVisibleWrapper: () => S,
                VolumeProfileStudyWithThemedColors: () => y,
                VolumeProfileWithPriceRangeStudy: () => m
            });
            var s = i(826408),
                r = i(461165),
                a = i(767402),
                o = i(780207);
            var n = i(712072),
                l = i(119855),
                u = i(486770);
            class h extends n.PriceAxisView {
                _updateRendererData(e, t, i) {
                    e.visible = !1;
                    const s = this._source.priceScale(),
                        r = this._source.properties().childs();
                    if (!s || s.isEmpty() || !r.visible.value()) return;
                    const a = this._source.properties().childs().graphics.childs().horizlines ? .childs()[this._styleId].childs();
                    if (!(a && a.visible && a.visible.value() && this._isLabelVisibleAccordinglyToProperties())) return;
                    const o = this._source.model().timeScale().logicalRange(),
                        n = this._source.firstValue();
                    if (null === n || null === o) return;
                    const h = {
                            price: NaN,
                            time: -1 / 0
                        },
                        d = this._source.graphics().horizlines().get(this._styleId);
                    if (void 0 === d) return;
                    for (const e of d) {
                        if (void 0 === e.level) continue;
                        const t = o.contains(e.startIndex, !0);
                        t === o.contains(e.endIndex, !0) && t !== l.ContainsResult.Contains || h.time < e.endIndex && (h.time = e.endIndex, h.price = e.level)
                    }
                    if (isNaN(h.price)) return;
                    const c = (0, u.resetTransparency)(a.color.value());
                    i.background = c, i.textColor = this.generateTextColor(c), i.coordinate = s.priceToCoordinate(h.price, n), e.text = s.formatPrice(h.price, n, {
                        signPositive: s.isPercentage()
                    }), e.visible = !0, e.selectedMarkColor = this._source.model().selection().isSelected(this._source) ? c : void 0
                }
                _isLabelVisibleAccordinglyToProperties() {
                    const e = this._source.model().properties().childs().scalesProperties.childs();
                    return (e.showStudyLastValue.value() || e.showFundamentalLastValue.value()) && this._source.properties().childs().showLabelsOnPriceScale.value()
                }
                constructor(e, t) {
                    super(), this._source = e, this._styleId = t
                }
            }
            var d = i(299594),
                c = i(381170),
                p = i(714453);
            class _ extends d.Study {
                preferredZOrder() {
                    return a.PreferredZOrder.AfterMainSeries
                }
                async _createGraphicsPaneViews() {
                    const e = this.metaInfo().graphics,
                        t = this.model(),
                        s = {
                            regularPaneViews: [],
                            forceOverlayPaneViews: []
                        },
                        r = this._needExtendToBarsEnding();
                    if (e.hhists) {
                        const {
                            HHistPaneView: e
                        } = await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 333399)), a = this.properties().childs().graphics.childs().polygons ? .childs();
                        s.regularPaneViews.push(new e(this, t, a ? .histBoxBg, r))
                    }
                    if (e.horizlines) {
                        const {
                            HorizLinePaneView: e
                        } = await Promise.all([i.e(76470), i.e(11551), i.e(91668)]).then(i.bind(i, 88207));
                        s.regularPaneViews.push(new e(this, t, void 0, r))
                    }
                    return s
                }
                _createGraphicsPriceAxisViews() {
                    return Object.keys(this.metaInfo().graphics.horizlines ? ? {}).map(e => new h(this, e))
                }
                _createStudyPlotPaneView(e) {
                    return new c.StudyPlotPaneView(this, this._series, this._model, e, this._needExtendToBarsEnding())
                }
                _apiInputs() {
                    return { ...super._apiInputs(),
                        mapRightBoundaryToBarStartTime: !!this._needExtendToBarsEnding() || void 0
                    }
                }
                _needExtendToBarsEnding() {
                    return void 0 !== this.metaInfo().defaults.inputs ? .mapRightBoundaryToBarStartTime
                }
                constructor(e) {
                    super(e)
                }
            }
            class y extends _ {
                constructor(e) {
                    const {
                        properties: t
                    } = e;
                    t.setThemedColors((0, p.volumeProfileThemedColors)(t.childs().graphics.childs().polygons ? .hasChild("histBoxBg"))), super(e)
                }
            }
            class m extends y {
                priceRange(e) {
                    if (e.targetPriceScale !== this.priceScale()) return null;
                    let t = !1;
                    this.graphics().hhists().forEach((e, i) => {
                        t = t || (0, s.ensureDefined)(this.properties().childs().graphics.childs().hhists ? .childs()[i]).value()
                    });
                    const i = function(e, t, i, s) {
                        let r = null;
                        return e.forEach(e => {
                            e.forEach(e => {
                                const s = e.firstBarTime;
                                null !== s && s <= i && e.lastBarTime >= t && (null === r ? r = {
                                    low: {
                                        l: e.priceLow,
                                        h: e.priceHigh
                                    },
                                    high: {
                                        h: e.priceHigh
                                    }
                                } : (e.priceLow < r.low.l && (r.low.l = e.priceLow, r.low.h = e.priceHigh), r.high.h = Math.max(r.high.h, e.priceHigh)))
                            })
                        }), null === r ? null : s ? new o.PriceRange(r.low.l - .8 * (r.low.h - r.low.l), r.high.h) : new o.PriceRange(r.low.l, r.high.h)
                    }(this.graphics().hhists(), e.startTimePoint, e.endTimePoint, t);
                    if (null === i) return null;
                    const r = (0, s.ensureNotNull)(this.priceScale());
                    return r.isLog() ? new o.PriceRange(r.priceToLogical(i.minValue()), r.priceToLogical(i.maxValue())) : i
                }
            }
            class S extends m {
                alertCreationAvailable() {
                    return new r.WatchedValue(!1).readonly()
                }
                _needExtendToBarsEnding() {
                    return !1
                }
            }
        },
        714453(e, t, i) {
            "use strict";
            i.d(t, {
                volumeProfileThemedColors: () => p
            });
            var s = i(891318);
            const {
                colorColdGray200: r,
                colorColdGray900: a,
                colorBerryPink400Alpha50: o,
                colorBerryPink400Alpha75: n,
                colorSkyBlue400Alpha50: l,
                colorSkyBlue400Alpha5: u,
                colorSkyBlue400Alpha75: h,
                colorSkyBlue500: d
            } = s.colors, c = {
                val: [a, r],
                poc: [a, r],
                vah: [a, r],
                developingPoc: [a, r],
                developingVA: [d, d],
                valuesColor: [a, r],
                volumeColorUp: [l, l],
                volumeColorDown: [o, o],
                valueAreaColorUp: [h, h],
                valueAreaColorDown: [n, n],
                histogramBoxColor: [u, u]
            };

            function p(e) {
                const t = "graphics.horizlines",
                    i = "graphics.hhists",
                    s = [{
                        path: `${t}.pocLines.color`,
                        colors: c.poc
                    }, {
                        path: `${t}.vahLines.color`,
                        colors: c.vah
                    }, {
                        path: `${t}.valLines.color`,
                        colors: c.val
                    }, {
                        path: `${i}.histBars2.colors.0`,
                        colors: c.volumeColorUp
                    }, {
                        path: `${i}.histBars2.colors.1`,
                        colors: c.volumeColorDown
                    }, {
                        path: `${i}.histBars2.valuesColor`,
                        colors: c.valuesColor
                    }, {
                        path: `${i}.histBarsVA.colors.0`,
                        colors: c.valueAreaColorUp
                    }, {
                        path: `${i}.histBarsVA.colors.1`,
                        colors: c.valueAreaColorDown
                    }, {
                        path: `${i}.histBarsVA.valuesColor`,
                        colors: c.valuesColor
                    }, {
                        path: "styles.developingPoc.color",
                        colors: c.developingPoc
                    }, {
                        path: "styles.developingVAHigh.color",
                        colors: c.developingVA
                    }, {
                        path: "styles.developingVALow.color",
                        colors: c.developingVA
                    }];
                return e && s.push({
                    path: "graphics.polygons.histBoxBg.color",
                    colors: c.histogramBoxColor
                }), s
            }
        },
        553284(e, t, i) {
            "use strict";
            i.d(t, {
                VolumeStudy: () => o
            });
            var s = i(299594),
                r = i(93738);
            var a = i(268372);
            class o extends s.Study {
                base() {
                    return 1
                }
                destroy() {
                    super.destroy()
                }
                showOnTopOnHovering() {
                    return !1
                }
                chartFloatingTooltipView() {
                    return this._model.paneForSource(this) === this._model.mainPane() ? null : super.chartFloatingTooltipView()
                }
                _titleInParts(e, t, i, s, r, a) {
                    const o = super._titleInParts(e, t, i, s, r),
                        n = this._getVolumeUnit();
                    return n && !a && (o[0] += ` · ${n}`), o
                }
                _skippedTitleInputs() {
                    const e = super._skippedTitleInputs();
                    this._getPlotDisplayValue("vol_ma") === a.StudyPlotDisplayTarget.None && !e.includes("length") && e.push("length");
                    return e
                }
                _getVolumeUnit() {
                    const e = this.symbolSource().symbolInfo();
                    return e ? function(e) {
                        switch (e.volume_type) {
                            case "base":
                                return e.base_currency || void 0;
                            case "quote":
                                return e.currency || void 0;
                            case "tick":
                                return r.t(null, void 0, i(370243))
                        }
                    }({ ...e,
                        currency: e.original_currency_code || e.currency_code
                    }) : void 0
                }
            }
        },
        568427(e, t, i) {
            "use strict";
            i.d(t, {
                study_Overlay: () => je
            });
            var s = i(826408),
                r = i(478243),
                a = i(461165),
                o = i(122626),
                n = i(48580),
                l = i(210864),
                u = i(230487),
                h = i(317701),
                d = i(766848),
                c = i(762304),
                p = i(274757),
                _ = i(120679),
                y = i(657673),
                m = i(756067),
                S = i(299594),
                v = i(612123),
                g = i(116528),
                f = i(717928),
                b = i(802774),
                w = i(341456),
                C = i(527755),
                P = i(135948),
                x = i(761225),
                I = i(292676),
                D = i(722562),
                T = i(556403),
                A = i(531517),
                V = i(904284),
                L = i(922157),
                k = i(938284),
                E = i(652620),
                R = i(780207),
                M = i(82750),
                B = i(916031),
                O = i(613700),
                F = i(712072),
                N = i(600535),
                H = i(269043),
                W = i(486770);
            const U = (0, c.isFeaturesetEnabled)("force_exchange_as_title");
            class G extends F.PriceAxisView {
                _updateRendererData(e, t, i) {
                    e.visible = !1, t.visible = !1;
                    const r = this._source.lastValueData("close", !1);
                    if (r.noData) return;
                    const a = this._source.model(),
                        o = this._source.priceScale();
                    if (null === o) return;
                    if (!a.isPriceScaleVisible(o)) return;
                    const n = a.timeScale().visibleBarsStrictRange(),
                        l = a.mainSeries().bars().lastIndex();
                    if (null === n || null === l) return;
                    let u;
                    if (l <= n.lastBar()) i.background = (0, W.resetTransparency)(r.color), i.textColor = this.generateTextColor(r.color), e.borderVisible = !1, t.borderVisible = !1, u = i.background;
                    else {
                        const o = a.backgroundColorAtYPercentFromTop(r.coordinate / (0, s.ensureNotNull)(a.paneForSource(this._source)).height());
                        i.background = o, i.textColor = (0, W.resetTransparency)(r.color), i.borderColor = i.textColor, u = i.borderColor, e.borderVisible = !0, t.borderVisible = !0
                    }
                    i.coordinate = r.coordinate;
                    const h = this._source.model().properties().childs().scalesProperties.childs();
                    h.showSeriesLastValue.value() && (e.text = (0, H.getCurrentModePriceText)(o, r), h.seriesLastValueMode.value() !== N.PriceAxisLastValueMode.LastPriceAndPercentageValue ? e.secondLine = "" : e.secondLine = (0, H.getOppositeModePriceText)(o, r), e.visible = !0), t.text = "", h.showSymbolLabels.value() && (t.text = this._paneText(), t.visible = t.text.length > 0), e.selectedMarkColor = a.selection().isSelected(this._source) ? u : void 0
                }
                _paneText() {
                    let e = "";
                    const t = this._source.aliasSymbolInfo();
                    return U ? e = (0,
                        w.displayedSymbolExchange)(t) : this._source.model().properties().childs().scalesProperties.childs().showSymbolLabels.value() && (e = (0, x.displayedSymbolName)(t)), e
                }
                constructor(e) {
                    super(), this._source = e
                }
            }
            var z = i(14576);
            class q extends z.PriceLineAxisView {
                _value() {
                    return this._study.lastValueData("", !0)
                }
                _priceLineColor(e) {
                    return e
                }
                _lineWidth() {
                    return 1
                }
                _isVisible() {
                    const e = this._study.model().properties().childs().scalesProperties.childs().showSeriesLastValue.value();
                    return this._study.properties().childs().showPriceLine.value() && e
                }
                constructor(e) {
                    super(), this._study = e
                }
            }
            var $ = i(585503),
                Y = i(786918);
            class j {
                update() {
                    if (this._visible = !1, !this._source.properties().childs().showPriceLine.value()) return;
                    const e = this._source.lastValueData("", !0);
                    e.noData || (this._visible = !0, this._lineRenderer.setData({
                        y: e.coordinate,
                        color: e.color,
                        linewidth: 1,
                        linestyle: $.LINESTYLE_DOTTED,
                        visible: this._visible
                    }))
                }
                renderer() {
                    return this._visible ? this._lineRenderer : null
                }
                constructor(e) {
                    this._lineRenderer = new Y.HorizontalLineRenderer, this._visible = !1, this._source = e
                }
            }
            var Z = i(739643),
                Q = i(729623),
                K = i(546798),
                X = function(e) {
                    return e[e.Open = 0] = "Open", e[e.High = 1] = "High", e[e.Low = 2] = "Low", e[e.Close = 3] = "Close", e[e.Source = 4] = "Source", e[e.LastPrice = 5] = "LastPrice", e[e.Change = 6] = "Change", e[e.LastDayChange = 7] = "LastDayChange", e
                }({}),
                J = i(93738),
                ee = i(965735),
                te = i(736615),
                ie = i(568110),
                se = i(336625),
                re = i(546881),
                ae = i(131630),
                oe = i(880098);
            const ne = se.lastDayChangeAvailable || se.alwaysShowLastPriceAndLastDayChange,
                le = m.isAnyMobile,
                ue = (0, te.getPercentageFormatter)(),
                he = oe.notAvailable,
                de = `${he} (${he}%)`;
            class ce {
                getItems() {
                    return this._emptyValues
                }
                getValues(e) {
                    const t = this._emptyValues.map(e => ({ ...e
                    }));
                    if (this._model.timeScale().isEmpty()) return t;
                    const i = this._study.data(),
                        s = i.lastIndex();
                    if (0 === i.size() || null === s) return t;
                    const a = this._searchNearestLeftValue ? d.PlotRowSearchMode.NearestLeft : d.PlotRowSearchMode.Exact,
                        o = i.search(s, a, u.SeriesPlotIndex.Open);
                    if (null === o) return t;
                    const n = this._showLastPriceAndChangeOnly();
                    if ((0, r.isNumber)(e) || (n ? e = s : (e = this._model.crosshairSource().appliedIndex(), (0, r.isNumber)(e) || (e = s))), null === e || !(0, r.isNumber)(e)) return t;
                    t[X.Open].value = he, t[X.High].value = he, t[X.Low].value = he, t[X.Close].value = he, t[X.LastDayChange].value = de, t[X.Change].value = de;
                    const l = i.search(e, a, u.SeriesPlotIndex.Open),
                        h = this._model.backgroundTopColor().value();
                    if (null === l) return t;
                    const c = l.index,
                        p = l.value,
                        _ = p[u.SeriesPlotIndex.Open],
                        y = p[u.SeriesPlotIndex.High],
                        m = p[u.SeriesPlotIndex.Low],
                        S = p[u.SeriesPlotIndex.Close];
                    for (const e of t) e.visible = !n;
                    const v = t[X.Source];
                    v.visible = !1;
                    const {
                        barChange: g,
                        lastDayChange: f
                    } = (0, ie.changesData)(i, this._study.quotes(), l.value, l.index, o.value), w = (0, ae.getPriceValueFormatterForSource)(this._study);
                    if ((0, ae.shouldBeFormattedAsPercent)(this._study) || (0, ae.shouldBeFormattedAsIndexedTo100)(this._study)) t[X.LastDayChange].value = "", t[X.Change].value = "";
                    else {
                        const e = this._study.formatter(),
                            i = {
                                signPositive: !0
                            };
                        if (void 0 !== g) {
                            const {
                                currentPrice: s,
                                prevPrice: r,
                                change: a
                            } = g, o = e.formatChange ? .(s, r, i) ? ? e.format(a, i);
                            t[X.Change].value = (0,
                                ee.forceLTRStr)(`${o} (${ue.format(g.percentChange,i)})`)
                        }
                        if (void 0 !== f) {
                            const {
                                currentPrice: s,
                                prevPrice: r,
                                change: a,
                                percentChange: o
                            } = f, n = e.formatChange ? .(s, r, i) ? ? e.format(a, i);
                            t[X.LastDayChange].value = (0, ee.forceLTRStr)(`${n} (${ue.format(o,i)})`)
                        }
                    }
                    let C = null;
                    if (n) t[X.LastPrice].value = null == S ? he : w(S), t[X.LastPrice].visible = !0, C = this._getChangeColor(f ? .change), t[X.Change].visible = void 0 !== g, t[X.LastDayChange].visible = void 0 !== f || ne;
                    else {
                        t[X.Open].value = null == _ ? he : w(_), t[X.High].value = null == y ? he : w(y), t[X.Low].value = null == m ? he : w(m), t[X.Close].value = null == S ? he : w(S), v.value = w(this._study.barFunction()(p)), t[X.LastPrice].visible = !1;
                        const e = this._model.mainSeries().intervalObj().value().is1Tick(),
                            i = this._study.properties().childs().style.value() !== b.ChartStyle.HLCBars;
                        t[X.Open].visible = !e && i, t[X.High].visible = !e, t[X.Low].visible = !e, t[X.LastDayChange].visible = void 0 !== f || ne, t[X.Change].visible = void 0 !== g;
                        const s = this._study.barColorer().barStyle(c, !1),
                            r = s.barBorderColor ? ? s.barColor;
                        C = (0, ie.calculateColor)(h, r)
                    }
                    C = (0, W.resetTransparency)((0, ie.calculateColor)(h, C));
                    for (const e of t) e.color || (e.color = C);
                    return t[X.LastDayChange].visible && (t[X.LastDayChange].color = (0, W.resetTransparency)((0, ie.calculateColor)(h, this._getChangeColor(f ? .change)))), t
                }
                _mobileNonTrackingMode() {
                    return le && (null === this._model.crosshairSource().pane || (0, Z.isLineToolName)(Q.tool.value()) || null !== this._model.lineBeingEdited())
                }
                _showLastPriceAndChangeOnly() {
                    return se.alwaysShowLastPriceAndLastDayChange || this._mobileNonTrackingMode()
                }
                _getChangeColor(e) {
                    const t = void 0 === e || e >= 0 ? re.SeriesBarColorer.upColor(this._study.properties()) : re.SeriesBarColorer.downColor(this._study.properties());
                    return t.barBorderColor ? ? t.barColor
                }
                constructor(e, t, s = !0) {
                    this._study = e, this._model = t, this._searchNearestLeftValue = s, this._emptyValues = [{
                        title: J.t(null, void 0, i(97781)),
                        visible: !1,
                        value: "",
                        index: X.Open,
                        orderIndex: X.Open,
                        id: "open"
                    }, {
                        title: J.t(null, void 0, i(845563)),
                        visible: !1,
                        value: "",
                        index: X.High,
                        orderIndex: X.High,
                        id: "high"
                    }, {
                        title: J.t(null, void 0, i(888678)),
                        visible: !1,
                        value: "",
                        index: X.Low,
                        orderIndex: X.Low,
                        id: "low"
                    }, {
                        title: J.t(null, {
                            context: "input"
                        }, i(312297)),
                        visible: !1,
                        value: "",
                        index: X.Close,
                        orderIndex: X.Close,
                        id: "close"
                    }, {
                        title: "",
                        visible: !1,
                        value: "",
                        index: X.Source,
                        orderIndex: X.Source,
                        id: "source"
                    }, {
                        title: "",
                        visible: !1,
                        value: "",
                        index: X.LastPrice,
                        orderIndex: X.LastPrice,
                        id: "lastPrice"
                    }, {
                        title: J.t(null, void 0, i(673487)),
                        visible: !1,
                        value: "",
                        index: X.Change,
                        orderIndex: X.Change,
                        id: "change"
                    }, {
                        title: J.t(null, void 0, i(31467)),
                        visible: !1,
                        value: "",
                        index: X.LastDayChange,
                        orderIndex: X.LastDayChange,
                        id: "lastDayChange"
                    }]
                }
            }
            var pe = i(499344);
            const _e = m.isAnyMobile;
            class ye extends pe.StudyDataWindowView {
                _updateImpl() {
                    this._header = this._study.title(K.TitleDisplayTarget.DataWindow);
                    let e;
                    this._showLastPriceAndChangeOnly() ? e = this._study.data().lastIndex() : (e = this._model.crosshairSource().appliedIndex(), (null === e || isNaN(e)) && (e = this._study.data().lastIndex(), (0, c.isFeaturesetEnabled)("use_last_visible_bar_value_in_legend") && (e = this._model.timeScale().visibleBarsStrictRange() ? .lastBar() ? ? NaN)));
                    const t = this._valueProvider.getValues(e);
                    for (let e = 0; e < t.length; ++e) {
                        const i = t[e],
                            s = this._items[e];
                        s.setValue(i.value), s.setVisible(i.visible), s.setColor(i.color)
                    }
                }
                _showLastPriceAndChangeOnly() {
                    return _e && (null === this._model.crosshairSource().pane || (0, Z.isLineToolName)(Q.tool.value()) || null !== this._model.lineBeingEdited())
                }
                _createValuesProvider(e, t) {
                    return new ce(e, t)
                }
            }
            var me = i(393614);
            class Se extends ce {
                getValues(e) {
                    const t = super.getValues(e),
                        i = this._study.properties().childs(),
                        s = i.style.value(),
                        r = s !== b.ChartStyle.HiLo,
                        a = this._showSeriesOHLC(),
                        o = r && this._showBarChangeProp.value(),
                        n = r && this._showLastDayChangeProp.value();
                    if (this._showLastPriceAndChangeOnly()) return t[X.LastDayChange].visible && = o, t[X.Change].visible = !1, t;
                    const l = (0, w.isPriceSourceStyle)(s),
                        u = s !== b.ChartStyle.HiLo && s !== b.ChartStyle.HLCArea && s !== b.ChartStyle.HLCBars,
                        h = s !== b.ChartStyle.HiLo,
                        d = this._model.mainSeries().intervalObj().value().is1Tick(),
                        c = a && !l,
                        p = a && l;
                    if (t[X.Open].visible = c && u && !d, t[X.High].visible = c && !d, t[X.Low].visible = c && !d, t[X.Close].visible = c && h, t[X.LastDayChange].visible && = n, t[X.Change].visible && = o, t[X.Source].visible = p, s === b.ChartStyle.HLCArea) {
                        const e = i.hlcAreaStyle.childs();
                        t[X.High].color = e.highLineColor.value(), t[X.Low].color = e.lowLineColor.value(), t[X.Close].color = e.closeLineColor.value()
                    }
                    return t
                }
                _showSeriesOHLC() {
                    return this._showSeriesOHLCProp.value()
                }
                constructor(e, t) {
                    super(e, t);
                    const i = t.properties().childs().paneProperties.childs().legendProperties.childs();
                    this._showBarChangeProp = i.showBarChange, this._showLastDayChangeProp = i.showLastDayChange, this._showSeriesOHLCProp = i.showSeriesOHLC
                }
            }
            var ve = i(537420),
                ge = i(61664);
            class fe extends ye {
                areValuesVisible() {
                    return this._visibilityProperty.value()
                }
                additional() {
                    return this._invalidated && (this._updateImpl(), this._invalidated = !1), this._additional
                }
                destroy() {
                    this._backgroundColorSpawn.destroy(), this._visibilityProperty.destroy()
                }
                _updateImpl() {
                    super._updateImpl(); {
                        const e = (0, ge.getDataVendorString)(this._studyOverlay.symbolInfo());
                        this._additional = e ? J.t(null, void 0, i(367538)) + " " + e : null
                    }
                }
                _createValuesProvider(e, t) {
                    return new Se(e, t)
                }
                constructor(e, t) {
                    super(e, t), this._additional = null, this._studyOverlay = e, this._backgroundColorSpawn = t.backgroundTopColor().spawn(), this._backgroundColorSpawn.subscribe(this.update.bind(this, (0, me.sourceChangeEvent)(e.id())));
                    const i = t.properties().childs().paneProperties.childs().legendProperties.childs();
                    this._visibilityProperty = (0, ve.combineProperty)((e, t) => e || t, i.showBarChange.weakReference(), i.showSeriesOHLC.weakReference()), this._visibilityProperty.subscribe(this, this.update.bind(this, (0, me.sourceChangeEvent)(e.id())))
                }
            }
            var be = i(702431),
                we = i(85063),
                Ce = i(7681),
                Pe = i(793483),
                xe = i(598093),
                Ie = i(311337),
                De = i(700213),
                Te = i(693722),
                Ae = i(386909),
                Ve = i(761505),
                Le = i(989309),
                ke = i(746068),
                Ee = i(840425),
                Re = i(994836),
                Me = i(735931);
            class Be extends Me.StudyStatusProvider {
                getSplitTitle() {
                    return (0, L.buildOverlaySplitTitle)(this._titleSource, !1)
                }
                text() {
                    return this._source.isActualInterval() ? this._source.isFailed() ? `${this._source.title(K.TitleDisplayTarget.StatusLine,!0,void 0,!1,!1)}: ${this.sourceStatusText()}` : `${this._source.title(K.TitleDisplayTarget.StatusLine,!0,void 0,!1,!1)} ${this.sourceStatusText()}` : this._source.title(K.TitleDisplayTarget.StatusLine, !0, void 0, !1, !1)
                }
                constructor(e) {
                    super(e), this._titleSource = e
                }
            }
            var Oe = i(350128);
            class Fe extends Se {
                _showSeriesOHLC() {
                    return !0
                }
            }
            var Ne = i(821213),
                He = i(28768);
            class We {
                getItems() {
                    const e = this._valuesProvider.getItems(),
                        t = this._study.style();
                    return (0, He.fillSymbolSourceValuesProviderItemsVisibility)(e, this._study.priceSource(), t, this._model), e[X.LastDayChange].visible = !1, e
                }
                getValues(e) {
                    const t = this._study.data().lastIndex(),
                        i = this._study.data().firstIndex();
                    return null === t || null === i || e > t || e < i ? null : this._valuesProvider.getValues(e)
                }
                constructor(e, t) {
                    this._study = e, this._model = t, this._valuesProvider = new ce(e, t, !1)
                }
            }
            var Ue = i(921679);
            (0, c.isFeaturesetEnabled)("legend_last_day_change");
            const Ge = (m.isAnyMobile, !0),
                ze = ((0, c.isFeaturesetEnabled)("secondary_series_extend_time_scale"), !(0, c.isFeaturesetEnabled)("hide_study_overlay_legend_item")),
                qe = (0, n.getLogger)("Chart.StudyOverlay");

            function $e(e, t) {
                return null == e[t]
            }

            function Ye(e) {
                e.hasChild("currencyId") || e.addChild("currencyId", new D.Property(null)), e.hasChild("unitId") || e.addChild("unitId", new D.Property(null)), e.hasChild("metricId") || e.addChild("metricId", new D.Property(null));
                (0, ke.overlayChartStyles)().includes(e.childs().style.value()) || e.childs().style.setValueSilently(b.ChartStyle.Line);
                const t = e.childs();
                if (t.lineStyle.hasChild("styleType")) {
                    const e = t.lineStyle.childs(),
                        i = e.styleType.value();
                    let s, r;
                    i === b.OldLineStyleTypes.Markers && (r = b.ChartStyle.LineWithMarkers, s = t.lineWithMarkersStyle.childs()), i === b.OldLineStyleTypes.Stepline && (r = b.ChartStyle.Stepline, s = t.steplineStyle.childs()), s && (s.color.setValueSilently(e.color.value()), s.linestyle.setValueSilently(e.linestyle.value()), s.linewidth.setValueSilently(e.linewidth.value()), s.priceSource.setValueSilently(e.priceSource.value())), void 0 !== r && t.style.value() === b.ChartStyle.Line && t.style.setValueSilently(r), t.lineStyle.removeProperty("styleType")
                }
                return e.addExcludedKey("currencyId", Ee.PropertyKeyType.DefaultsKey), e.addExcludedKey("unitId", Ee.PropertyKeyType.DefaultsKey), e.addExcludedKey("metricId", Ee.PropertyKeyType.DefaultsKey), e
            }
            class je extends S.Study {
                destroy() {
                    (0, s.ensureDefined)(this._model.mainSeries().properties().childs().dividendsAdjustment).unsubscribeAll(this), this._model.mainSeries().onIntervalChanged().unsubscribeAll(this), this._quotesProvider.destroy(), this._aliasSymbolInfoWV ? .release(), super.destroy()
                }
                base() {
                    return this._base
                }
                precomputedBarStyle(e) {
                    return this._precomputedBarStyles.get(e)
                }
                setPrecomputedBarStyle(e, t) {
                    this._precomputedBarStyles.set(e, t)
                }
                properties() {
                    return this._properties
                }
                barColorer() {
                    return new re.SeriesBarColorer({
                        data: () => this.data(),
                        bars: () => this.data(),
                        nsBars: () => new h.PlotList,
                        priceScale: () => (0, s.ensureNotNull)(this.priceScale()),
                        properties: () => this.properties(),
                        firstValue: () => this.firstValue(),
                        barFunction: () => this.barFunction(),
                        lineColorAtYPercentFromTop: e => this.lineColorAtYPercentFromTop(e)
                    })
                }
                symbolParams() {
                    return (0, k.symbolParams)(this)
                }
                compareSymbolParams(e) {
                    return (0, k.compareSymbolParams)(this, e, this._model.unitConversionEnabled(), this._model.metricConversionEnabled())
                }
                async setSymbolParams(e) {
                    this._setSymbolParamsInternal(e)
                }
                symbol() {
                    return this.properties().childs().inputs.childs().symbol.value()
                }
                symbolOrAlias() {
                    const e = this.symbol(),
                        t = this._model.symbolAliasService() ? .getAliasByProName(e);
                    return t ? .aliasName ? ? e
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
                    const e = this._properties.childs().inputs.childs().symbol.value();
                    if (!e) return null;
                    let t;
                    return t = this._model.isSnapshot() ? this._resolvedSymbols.___snapshot || null : this._resolvedSymbols[this._getSymbolForResolve(e)] || null, this._model.isSnapshot() && null === t && (t = (0, p.getObsoleteIdeaSymbolInfo)(this._resolvedSymbols, e, this.currency()), null !== t && (this._resolvedSymbols.___snapshot = t)), t
                }
                symbolInfoWV() {
                    return this._currencyUnitSourceSymbolInfo.readonly()
                }
                aliasSymbolInfo() {
                    return (this._aliasSymbolInfoWV ? ? this._currencyUnitSourceSymbolInfo ? ? new a.WatchedValue(null)).value()
                }
                supportsConflatedChunks() {
                    return !0
                }
                conflatedChunks(e, t) {
                    return this._conflatedChunksBuilder.conflatedChunks(e, t)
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
                    return (0, k.symbolSameAsCurrent)(e, this.symbolInfo())
                }
                symbolSameAsResolved(e) {
                    return (0, E.symbolSameAsResolved)(e, this._lastResolvedSymbolSource, this.symbol())
                }
                priceSource() {
                    const e = this.properties().childs();
                    switch (e.style.value()) {
                        case b.ChartStyle.Line:
                            return e.lineStyle.childs().priceSource.value();
                        case b.ChartStyle.LineWithMarkers:
                            return e.lineWithMarkersStyle.childs().priceSource.value();
                        case b.ChartStyle.Stepline:
                            return e.steplineStyle.childs().priceSource.value();
                        case b.ChartStyle.Area:
                            return e.areaStyle.childs().priceSource.value();
                        case b.ChartStyle.Baseline:
                            return e.baselineStyle.childs().priceSource.value();
                        case b.ChartStyle.Column:
                            return e.columnStyle.childs().priceSource.value()
                    }
                    return null
                }
                barFunction() {
                    return this._barFunction
                }
                quotesProvider() {
                    return this._quotesProvider
                }
                quotes() {
                    return this._quotesProvider.quotes().value()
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
                metric() {
                    return this.properties().childs().metricId.value() || null
                }
                setMetric(e) {
                    this.setSymbolParams({
                        metric: e
                    })
                }
                style() {
                    return this.properties().childs().style.value()
                }
                setStyle(e) {
                    this.setSymbolParams({
                        style: e
                    })
                }
                interval() {
                    return this._model.mainSeries().interval()
                }
                setInterval(e) {}
                valueAt(e, t) {
                    return this.data().search(e) ? .value[t] ? ? null
                }
                barsProvider() {
                    return this
                }
                state(e, t) {
                    const i = super.state(e, t);
                    this._model.unitConversionEnabled() || delete i.state.unitId;
                    const r = this.symbol();
                    return i.state.inputs.symbol = (0, x.symbolToSaveInState)(this.symbolInfo() ? ? this._model.chartApi().lastSymbolResolveInfo(r), r), e && ((0, s.ensureDefined)(i.data).symbols = {
                        ___snapshot: this.symbolInfo() || void 0
                    }), i
                }
                symbolTitle(e, t, i) {
                    return this.title(e, !0, {}, !1, t)
                }
                title(e, t, i, s, r) {
                    const a = this._titleInParts(e, t, i, s, r);
                    return [a[0], ...a[1] ? ? []].join(` ${w.symbolTitleSeparator} `)
                }
                titleInParts(e, t, i, s, r) {
                    return [this.title(e, t, i, s, r)]
                }
                firstValue() {
                    const e = this._model.timeScale().visibleBarsStrictRange();
                    if (null === e) return null;
                    const t = e.firstBar();
                    if (0 === this.data().size()) return this._ownFirstValue;
                    const i = this.data().search(t, d.PlotRowSearchMode.NearestRight, u.SeriesPlotIndex.Open);
                    if (null === i) return this._ownFirstValue = null, this._ownFirstValue;
                    const s = this._barFunction(i.value, u.BarFunctionTargetValue.FirstPrice);
                    return this._ownFirstValue = (0, g.resolveBaseValue)(s, this.data(), i.index, this._readFirstPrice, u.SeriesPlotIndex.Open), this._ownFirstValue
                }
                lineColorAtYPercentFromTop(e) {
                    switch (this.style()) {
                        case b.ChartStyle.Line:
                            return this.properties().childs().lineStyle.childs().color.value();
                        case b.ChartStyle.LineWithMarkers:
                            return this.properties().childs().lineWithMarkersStyle.childs().color.value();
                        case b.ChartStyle.Stepline:
                            return this.properties().childs().steplineStyle.childs().color.value()
                    }
                    return null
                }
                lastValueData(e, t, i) {
                    const s = {
                            noData: !0
                        },
                        a = this.priceScale();
                    if (this._model.timeScale().isEmpty() || null === a || a.isEmpty() || this.data().isEmpty()) return s;
                    const o = this._model.timeScale().visibleBarsStrictRange();
                    if (null === o) return s;
                    const n = this.properties().childs();
                    if (!n.visible.value()) return s;
                    const l = this.nearestIndex(o.lastBar(), d.PlotRowSearchMode.NearestLeft, u.SeriesPlotIndex.Open);
                    if (void 0 === l) return s;
                    const h = this.firstValue();
                    if (null === h) return s;
                    const c = this._lastNonEmptyPlotRow(u.SeriesPlotIndex.Close),
                        p = null !== c && o.contains(c.index),
                        _ = null !== c ? c.value : null,
                        y = t || p ? _ : this.data().valueAt(l);
                    if (null === y) return s;
                    const m = this._barFunction(y, u.BarFunctionTargetValue.LastValuePrice);
                    if (!(0, r.isNumber)(m)) return s;
                    const S = a.priceToCoordinate(m, h);
                    let v;
                    switch (n.style.value()) {
                        case b.ChartStyle.Bar:
                            v = y[u.SeriesPlotIndex.Open] <= y[u.SeriesPlotIndex.Close] ? n.barStyle.childs().upColor.value() : n.barStyle.childs().downColor.value();
                            break;
                        case b.ChartStyle.Candle:
                            v = y[u.SeriesPlotIndex.Open] <= y[u.SeriesPlotIndex.Close] ? n.candleStyle.childs().upColor.value() : n.candleStyle.childs().downColor.value();
                            break;
                        case b.ChartStyle.HollowCandle:
                            v = y[u.SeriesPlotIndex.Open] <= y[u.SeriesPlotIndex.Close] ? n.hollowCandleStyle.childs().upColor.value() : n.hollowCandleStyle.childs().downColor.value();
                            break;
                        case b.ChartStyle.Column:
                            v = y[u.SeriesPlotIndex.Open] <= y[u.SeriesPlotIndex.Close] ? n.columnStyle.childs().upColor.value() : n.columnStyle.childs().downColor.value();
                            break;
                        case b.ChartStyle.Line:
                            v = n.lineStyle.childs().color.value();
                            break;
                        case b.ChartStyle.LineWithMarkers:
                            v = n.lineWithMarkersStyle.childs().color.value();
                            break;
                        case b.ChartStyle.Stepline:
                            v = n.steplineStyle.childs().color.value();
                            break;
                        case b.ChartStyle.Area:
                            v = n.areaStyle.childs().linecolor.value();
                            break;
                        case b.ChartStyle.HLCArea:
                            v = n.hlcAreaStyle.childs().closeLineColor.value();
                            break;
                        case b.ChartStyle.Baseline:
                            {
                                const e = n.baselineStyle.childs();v = S < Math.round(a.height() * (Math.abs(100 - e.baseLevelPercentage.value()) / 100)) ? e.topLineColor.value() : e.bottomLineColor.value();
                                break
                            }
                        case b.ChartStyle.HiLo:
                            v = n.hiloStyle.childs().color.value();
                            break;
                        case b.ChartStyle.HLCBars:
                            v = n.hlcBarsStyle.childs().color.value();
                            break;
                        default:
                            throw new Error("Not supported overlay style")
                    }
                    const g = { ...a.getFormattedValues(m, h, !0),
                        noData: !1,
                        coordinate: S,
                        color: v
                    };
                    return i && (g.price = m), g
                }
                priceRange(e) {
                    const {
                        startTimePoint: t,
                        endTimePoint: i
                    } = e;
                    if (e.forceOverlayOnly) return null;
                    if (!(0, r.isInteger)(t)) return qe.logDebug("priceRange: incorrect startBar"), null;
                    if (!(0, r.isInteger)(i)) return qe.logDebug("priceRange: incorrect endBar"), null;
                    if (0 === this.data().size()) return null;
                    const s = this.priceSource();
                    let a;
                    a = null !== s ? this.data().minMaxOnRangeCached(t, i, [{
                        name: s,
                        offset: 0
                    }]) : this.data().minMaxOnRangeCached(t, i, [{
                        name: "low",
                        offset: 0
                    }, {
                        name: "high",
                        offset: 0
                    }]);
                    const o = null !== a ? new R.PriceRange(a.min, a.max) : null;
                    return this._postProcessPriceRange(o, e)
                }
                bars() {
                    return this.data()
                }
                open(e) {
                    return (0, s.ensureNotNull)(this.bars().valueAt(e))[u.SeriesPlotIndex.Open]
                }
                high(e) {
                    return (0, s.ensureNotNull)(this.bars().valueAt(e))[u.SeriesPlotIndex.High]
                }
                low(e) {
                    return (0, s.ensureNotNull)(this.bars().valueAt(e))[u.SeriesPlotIndex.Low]
                }
                close(e) {
                    return (0, s.ensureNotNull)(this.bars().valueAt(e))[u.SeriesPlotIndex.Close]
                }
                hl2(e) {
                    return (this.high(e) + this.low(e)) / 2
                }
                hlc3(e) {
                    return (this.high(e) + this.low(e) + this.close(e)) / 3
                }
                ohlc4(e) {
                    return (this.open(e) + this.high(e) + this.low(e) + this.close(e)) / 4
                }
                canBeHiddenByGlobalFlag() {
                    return !1
                }
                async start(e, t) {
                    this._formatter = null, this._defaultFormatter = null;
                    const i = super.start(e, t);
                    return this.priceScale() ? .updateFormatter(), Ge && this._setQuotesSymbol((0, T.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject(this.symbol()), !0)), i
                }
                stop(e) {
                    super.stop(e), this._quotesProvider.setQuotesSessionSymbol(null)
                }
                formatter() {
                    return this._formatter || this._recreateFormatter(), (0, s.ensureNotNull)(this._formatter)
                }
                statusView() {
                    return ze ? super.statusView() : null
                }
                moveItem(e, t, i) {
                    if (this.style() === b.ChartStyle.Baseline && 0 === t) {
                        const t = (0, s.ensureNotNull)(this.priceScale()),
                            i = this.properties().childs().baselineStyle,
                            r = t.height(),
                            a = 100 - e.y / r * 100,
                            o = a < 0 ? 0 : Math.round(10 * a) / 10;
                        i.childs().baseLevelPercentage.setValue(Math.max(Math.min(o, 100), 0))
                    }
                }
                measureUnitId() {
                    return this.symbolInfo() ? .metrics ? null : (0, x.measureUnitId)(this.symbolInfo())
                }
                dataUpdated() {
                    return this._dataUpdated
                }
                alertCreationAvailable() {
                    return new a.WatchedValue(!this.priceScale() ? .isPercentage() && super.alertCreationAvailable().value()).readonly()
                }
                legendValuesProvider() {
                    return this._overlayLegendValuesProvider
                }
                tableViewValuesProvider() {
                    return this._overlayTableViewValuesProvider
                }
                valuesProvider() {
                    return this._overlayValuesProvider
                }
                chartFloatingTooltipValuesProvider() {
                    return this._overlayChartFloatingTooltipValuesProvider
                }
                defaultPlotIdForAlert() {
                    return ""
                }
                statusProvider(e) {
                    return new Be(this)
                }
                inputsInParts(e, t, i, s, r) {
                    return null
                }
                getSymbolStringForPriceSource() {
                    return this.getSymbolString(this._getSymbolForApi(this.symbol()))
                }
                _checkIntradayRestricted() {
                    return !0
                }
                async _onPropertiesChanged() {
                    await super._onPropertiesChanged(), this._precomputedBarStyles = new WeakMap
                }
                async _tryChangeInputs() {
                    await super._tryChangeInputs(), this._formatter = null, this._defaultFormatter = null, this.priceScale() ? .updateFormatter()
                }
                _tryCreateFormatter() {
                    M.customFormatters ? .priceFormatterFactory ? .(this.symbolInfo(), this.properties().childs().minTick.value());
                    return (0, P.createSeriesFormatter)(this.aliasSymbolInfo(), this.properties().childs().minTick.value())
                }
                _tryCreateDefaultFormatter() {
                    return (0, P.createSeriesFormatter)(this.aliasSymbolInfo(), "default")
                }
                _getSymbolSource() {
                    return this
                }
                _titleDependsOnSymbolTextSource() {
                    return super._titleDependsOnSymbolTextSource() || true
                }
                _onUnitChanged() {
                    (0, f.currencyUnitVisibilityProperty)().value() !== we.VisibilityType.AlwaysOff && this._model.fullUpdate(), this._model.unitConversionEnabled() && this.isStarted() && this._tryChangeInputs(), this._unitChanged.fire()
                }
                _onMetricChanged() {
                    (0, f.metricVisibilityProperty)().value() !== we.VisibilityType.AlwaysOff && this._model.fullUpdate(), this._model.metricConversionEnabled() && this.isStarted() && this._tryChangeInputs(), this._metricChanged.fire()
                }
                _getSymbolObject(e, t) {
                    const i = super._getSymbolObject(e),
                        r = this.currency();
                    null !== r && (i["currency-id"] = r);
                    const a = this.unit();
                    this._model.unitConversionEnabled() && null !== a && (i["unit-id"] = a);
                    const o = this.metric();
                    return !t && this._model.metricConversionEnabled() && null !== o && (i.metric = o), i.adjustment = (0, s.ensureDefined)(this._model.mainSeries().properties().childs().dividendsAdjustment).value() ? "dividends" : "splits", i
                }
                _onSymbolResolvingStart(e, t) {
                    this._lastResolvedSymbolSource = t, super._onSymbolResolvingStart(e, t), this._symbolResolvingActive.setValue(!0)
                }
                _onSymbolError() {
                    super._onSymbolError(), this._symbolResolvingActive.setValue(!1)
                }
                _onSymbolResolved(e, t, i) {
                    super._onSymbolResolved(e, t, i), this._base = i ? i.pricescale / i.minmov : 100, this._recreatePriceFormattingDependencies();
                    const s = t === this.symbol() ? (0, I.extractSymbolNameFromSymbolInfo)(i, this.symbol()) : null,
                        r = (0, w.symbolCurrency)(i),
                        a = (0, x.symbolUnit)(i, this._model.unitConversionEnabled()),
                        o = (0, x.symbolMetric)(i, this._model.metricConversionEnabled());
                    this._setSymbolParamsInternal({
                        symbol: s ? ? void 0,
                        currency: r,
                        unit: a,
                        metric: o
                    }, i), (0, y.resetConversionIfRestricted)(this, i, this._model), Ge && this._setQuotesSymbol((0, T.encodeExtendedSymbolOrGetSimpleSymbolString)(this._getSymbolObject(this.symbol()), !0)), this._checkStyle(), this._symbolResolvingActive.setValue(!1)
                }
                async _changeInputsImpl(e, t) {
                    await super._changeInputsImpl(e, t), this._realignLineToolsIfParamsChanged()
                }
                _getPropertyDefinitionsViewModelClass() {
                    return Promise.all([i.e(1397), i.e(64751), i.e(61779), i.e(66518), i.e(68381)]).then(i.bind(i, 772701)).then(e => e.StudyOverlayDefinitionsViewModel)
                }
                _setQuotesSymbol(e) {
                    const t = this.symbolInfo(),
                        i = (0, I.extractSymbolNameFromSymbolInfo)(t, e),
                        s = i && this.getSymbolString(i, !0);
                    this._quotesProvider.setQuotesSessionSymbol(s)
                }
                _onQuotesUpdate(e, t) {
                    !this._legendView || void 0 === t.values.change && void 0 === t.values.change_percent || (this._legendView.update((0, me.sourceChangeEvent)(this.id())), this._model.updateSource(this))
                }
                _createViews() {
                    this._priceAxisViews = [];
                    const e = new G(this);
                    this._priceAxisViewsBase = [e];
                    const t = new q(this);
                    this._priceLinesAxisViews = [t], this._paneViews = [], this._labelPaneViews = [];
                    let i = null,
                        r = null;
                    switch (this.properties().childs().style.value()) {
                        case b.ChartStyle.Bar:
                            r = new Ce.SeriesBarsPaneView(this, this._model);
                            break;
                        case b.ChartStyle.Candle:
                            r = new Pe.SeriesCandlesPaneView(this, this._model);
                            break;
                        case b.ChartStyle.HollowCandle:
                            r = new Ae.SeriesHollowCandlesPaneView(this, this._model);
                            break;
                        case b.ChartStyle.Column:
                            r = new Ve.SeriesColumnsPaneView(this, this._model);
                            break;
                        case b.ChartStyle.Line:
                        case b.ChartStyle.LineWithMarkers:
                        case b.ChartStyle.Stepline:
                            r = new xe.SeriesLinePaneView(this, this._model);
                            break;
                        case b.ChartStyle.Area:
                            r = new Ie.SeriesAreaPaneView(this, this._model);
                            break;
                        case b.ChartStyle.HLCArea:
                            r = new De.SeriesHLCAreaPaneView(this, this._model);
                            break;
                        case b.ChartStyle.Baseline:
                            {
                                r = new Te.SeriesBaselinePaneView(this, this._model);
                                const e = this.properties().childs().baselineStyle.childs();i = new O.SeriesWaterlinePaneView({
                                    paneHeight: () => (0, s.ensureNotNull)(this.priceScale()).height(),
                                    color: () => e.baselineColor.value(),
                                    baseLevelPercentage: () => e.baseLevelPercentage.value()
                                });
                                break
                            }
                        case b.ChartStyle.HiLo:
                            r = new Le.SeriesHiLoPaneView(this, this._model);
                            break;
                        case b.ChartStyle.HLCBars:
                            r = new Ne.SeriesHLCBarsPaneView(this, this._model)
                    }
                    r && this._paneViews.push(r), null !== i && this._paneViews.push(i), this._paneViews.push(new j(this)), this._dataWindowView || (this._dataWindowView = new ye(this, this._model)), this._legendView || (this._legendView = new fe(this, this._model)), this._statusView || (this._statusView = new B.StudyStatusView(this)), this._floatingTooltipView || (this._floatingTooltipView = new Oe.StudyChartFloatingTooltipView(this, this._model)), this._priceAxisViews = [...this._priceAxisViewsBase], this._labelPaneViews.push(new be.PanePriceAxisView(e, this, this._model))
                }
                _createStudyOnServer() {
                    const e = super._createStudyOnServer();
                    return this._realignLineToolsIfParamsChanged(), e
                }
                _modifyStudyOnServer(e) {
                    super._modifyStudyOnServer(e, 0)
                }
                _titleInParts(e, t, i, s, r) {
                    return (0, V.splitTitleToTitleParts)((0, L.buildOverlaySplitTitle)(this, r))
                }
                _mergeData(e) {
                    return this._invalidateLastNonEmptyPlotRowCache(), this._conflatedChunksBuilder.mergeData(e)
                }
                _clearData() {
                    this._conflatedChunksBuilder.clearData()
                }
                _moveData(e) {
                    this._conflatedChunksBuilder.moveData(e)
                }
                _initCurrencyMetaData() {
                    (0, o.combine)(e => {
                        const t = (0, w.symbolCurrency)(e);
                        null !== e && null !== t ? this._currencyMetaData.setValue({
                            originalCurrency: (0, w.symbolOriginalCurrency)(e),
                            currentCurrency: t,
                            baseCurrency: (0,
                                x.symbolBaseCurrency)(e),
                            isCurrencyConvertible: (0, x.symbolCurrencyConvertible)(e),
                            isConvertedToOtherCurrency: (0, w.isConvertedToOtherCurrency)(e),
                            currencyOriginName: (0, x.proSymbol)(e, this.symbol())
                        }) : this._currencyMetaData.setValue(null)
                    }, this._symbolSourceSymbolInfo.weakReference())
                }
                _initUnitMetaData() {
                    (0, o.combine)((e, t) => {
                        const i = this._model,
                            s = (0, x.symbolUnit)(e, i.unitConversionEnabled());
                        null !== e && null !== s && null !== t ? this._unitMetaData.setValue({
                            unitOriginName: (0, x.proSymbol)(e, this.symbol()),
                            convertibleGroups: (0, Ue.unitConvertibleGroups)(e, s, t),
                            isConvertedToOtherUnit: (0, x.isConvertedToOtherUnit)(e, i.unitConversionEnabled()),
                            originalUnit: (0, x.symbolOriginalUnit)(e, i.unitConversionEnabled()),
                            currentUnit: s
                        }) : this._unitMetaData.setValue(null)
                    }, this._symbolSourceSymbolInfo.weakReference(), this._availableUnits.weakReference())
                }
                _onAllowExtendTimeScaleChanged() {}
                _setSymbolParamsInternal(e, t) {
                    const {
                        symbol: i,
                        currency: s,
                        unit: r,
                        metric: a,
                        style: o
                    } = e, n = this.properties().childs(), l = n.inputs.childs().symbol.value(), u = n.currencyId.value(), h = n.unitId.value(), d = n.metricId.value(), c = n.style.value();
                    if (void 0 !== i && n.inputs.childs().symbol.setValueSilently(i), void 0 !== s && n.currencyId.setValueSilently(s), void 0 !== r && n.unitId.setValueSilently(r), void 0 !== a && n.metricId.setValueSilently(a), void 0 !== o && n.style.setValueSilently(o), t) this._resolvedSymbolsByInput[this.symbol()] = t, this._resolvedSymbols[this._getSymbolForResolve(this.symbol())] = t, this._realignToolsLastParams = null;
                    else {
                        const e = this.symbolInfo();
                        null !== e && (n.currencyId.setValueSilently((0, w.symbolCurrency)(e)), n.unitId.setValueSilently((0, x.symbolUnit)(e, this._model.unitConversionEnabled())), n.metricId.setValueSilently((0, x.symbolMetric)(e, this._model.metricConversionEnabled())), this._currencyUnitSourceSymbolInfo.setValue(e))
                    }
                    n.inputs.childs().symbol.value() !== l && n.inputs.childs().symbol.fireChanged(), n.currencyId.value() !== u && n.currencyId.fireChanged(), n.unitId.value() !== h && n.unitId.fireChanged(), n.metricId.value() !== d && n.metricId.fireChanged(), n.style.value() !== c && n.style.fireChanged(), this._checkStyle(), this._realignLineToolsIfParamsChanged()
                }
                _updateBarFunction() {
                    this._barFunction = (0, v.barFunctionByStyle)(this.style(), this.priceSource())
                }
                _onMinTickChanged() {
                    this._recreatePriceFormattingDependencies(), this.updateAllViews({
                        type: Re.ChangeEventType.GlobalChange
                    }), this._model.fullUpdate()
                }
                _onChartStyleChanged() {
                    this._updateBarFunction(), this._styleToRecover ? .originalStyle !== this.style() && (this._styleToRecover = null)
                }
                _checkStyle() {
                    const e = this.style();
                    (0, x.isCloseBasedSymbol)(this.symbolInfo()) || this.model().mainSeries().intervalObj().value().is1Tick() ? (0, C.isSingleValueBasedStyle)(e) || (this.setStyle(b.ChartStyle.Line), this._styleToRecover = {
                        correctedStyle: this.style(),
                        originalStyle: e
                    }) : null !== this._styleToRecover && (this.setStyle(this._styleToRecover.originalStyle), this._styleToRecover = null)
                }
                _realignLineToolsIfParamsChanged() {
                    let e = null === this._realignToolsLastParams;
                    if (null !== this._realignToolsLastParams) {
                        const t = this.compareSymbolParams(this._realignToolsLastParams);
                        e = t.symbolChanged || t.intervalChanged || t.currencyChanged || t.unitChanged || t.metricChanged
                    }
                    e && (this._model.realignLineTools(this), this._realignToolsLastParams = this.symbolParams())
                }
                constructor(e) {
                    super({ ...e,
                        properties: Ye(e.properties)
                    }), this._symbolResolvingActive = new a.WatchedValue(!1), this._symbolHibernated = new a.WatchedValue(!1), this._styleToRecover = null, this._realignToolsLastParams = null, this._base = 100, this._precomputedBarStyles = new WeakMap, this._lastResolvedSymbolSource = "", this._readFirstPrice = e => this._barFunction(e, u.BarFunctionTargetValue.FirstPrice);
                    const {
                        model: t
                    } = e;
                    this._data = new h.PlotList((0, u.seriesPlotFunctionMap)(), $e), this._quotesProvider = new A.QuotesProvider(void 0, t.collapsed().spawnOwnership()), Ge && this._quotesProvider.quotesUpdate().subscribe(this, this._onQuotesUpdate);
                    const i = this.properties().childs();
                    i.currencyId.subscribe(this, this._onCurrencyChanged), i.unitId.subscribe(this, this._onUnitChanged), i.metricId.subscribe(this, this._onMetricChanged), i.allowExtendTimeScale.subscribe(this, this._onAllowExtendTimeScaleChanged), this._onAllowExtendTimeScaleChanged(), (0, s.ensureDefined)(this._model.mainSeries().properties().childs().dividendsAdjustment).subscribe(this, () => {
                        this._tryChangeInputs()
                    }), i.style.subscribe(this, this._onChartStyleChanged), i.lineStyle.childs().priceSource.subscribe(this, this._updateBarFunction), i.lineWithMarkersStyle.childs().priceSource.subscribe(this, this._updateBarFunction), i.steplineStyle.childs().priceSource.subscribe(this, this._updateBarFunction), i.areaStyle.childs().priceSource.subscribe(this, this._updateBarFunction), i.baselineStyle.childs().priceSource.subscribe(this, this._updateBarFunction), i.columnStyle.childs().priceSource.subscribe(this, this._updateBarFunction), this._updateBarFunction(), i.minTick.subscribe(this, this._onMinTickChanged), this._formatter = null, this._defaultFormatter = null, t.mainSeries().onIntervalChanged().subscribe(this, () => t.realignLineTools(this)), t.mainSeries().onIntervalChanged().subscribe(this, () => this._checkStyle()), this._conflatedChunksBuilder = new l.ConflatedChunksBuilder(this._data, e => u.barFunctions[e]);
                    const r = () => this._currencyUnitSourceSymbolInfo.setValue(this.symbolInfo());
                    this.symbolResolved().subscribe(this, r), this.onStatusChanged().subscribe(this, r), r(), this._aliasSymbolInfoWV = (0, _.createAliasSymbolInfoWV)(this._currencyUnitSourceSymbolInfo.weakReference(), this._model.symbolAliasService()), (this._aliasSymbolInfoWV || this._currencyUnitSourceSymbolInfo).subscribe(() => this._recreatePriceFormattingDependencies()), this._overlayValuesProvider = new ce(this, t), this._overlayLegendValuesProvider = new Se(this, t), this._overlayTableViewValuesProvider = new We(this, t), this._overlayChartFloatingTooltipValuesProvider = new Fe(this, t), this._isCurrencyOrigin.setValue(!0), this._isUnitOrigin.setValue(!0)
                }
            }
        },
        648625(e, t, i) {
            "use strict";
            i.d(t, {
                StudyStrategy: () => F
            });
            var s = i(167502),
                r = i(826408),
                a = i(461165),
                o = i(722938),
                n = i(762304),
                l = i(299594),
                u = i(953716),
                h = i(431172),
                d = i(141182),
                c = i(710136),
                p = i(167319),
                _ = i(553497),
                y = i(681914),
                m = i(708718);

            function S(e, t, i) {
                return i ? Math.sign(e) * (Math.round(Math.abs(e)) + t) : Math.round(e) + t
            }
            class v {
                draw(e, t) {
                    const {
                        horizontalPixelRatio: i,
                        verticalPixelRatio: s
                    } = t;
                    void 0 !== this._textWidths.renderingInfo && (0, _.equalRenderingInfos)(this._textWidths.renderingInfo, t) || (this._textWidths.renderingInfo = t, this._textWidths.width.clear());
                    const r = this._data;
                    e.lineJoin = "miter", e.miterLimit = Math.round(2 * i), e.strokeStyle = r.bgColor, e.lineWidth = Math.max(2, (0, m.ceiledEven)(2 * i));
                    for (const i of r.items) {
                        e.beginPath();
                        const a = "lower" === i.pos;
                        e.save();
                        const o = Math.round(r.orderArrow.vMargin * s);
                        e.translate(0, a ? o : -o), this._drawOrderArrow(e, i.orderPoint, r.orderArrow, r.exitLineWidth, a, t), e.restore(), e.save(), this._drawPriceArrow(e, i.pricePoint, r.priceArrow, !a, t), e.restore(), e.closePath(), e.stroke(), e.fillStyle = r.exitLineWidth ? r.exitColor : "buy" === i.type ? r.buyColor : r.sellColor, e.fill()
                    }
                    const a = r.text;
                    a.visible && (0, y.drawScaled)(e, i, s, () => {
                        e.font = a.fontSize + "px " + a.font, e.textAlign = "center", e.textBaseline = "top", e.fillStyle = r.labelColor, e.strokeStyle = r.bgColor, e.lineWidth = Math.min(2, Math.floor(2 * i));
                        for (const t of r.items) {
                            const i = "lower" === t.pos;
                            e.save();
                            const s = i ? 1 : -1,
                                o = r.orderArrow;
                            e.translate(0, (o.height + o.vMargin + r.exitLineWidth) * s);
                            const n = i ? a.vMargin : -a.fontSize - a.vMargin,
                                l = s * (a.fontSize + a.lineSpacing);
                            if (t.label && (e.translate(0, n), e.strokeText(t.label, Math.ceil(t.orderPoint.x), t.orderPoint.y), e.fillText(t.label, Math.ceil(t.orderPoint.x), t.orderPoint.y), this._textWidths.width.has(t.label) || this._textWidths.width.set(t.label, e.measureText(t.label).width)), t.qty) {
                                const i = Boolean(t.label) ? l : n;
                                e.translate(0, i), e.strokeText(t.qty, Math.ceil(t.orderPoint.x), t.orderPoint.y), e.fillText(t.qty, Math.ceil(t.orderPoint.x), t.orderPoint.y), this._textWidths.width.has(t.qty) || this._textWidths.width.set(t.qty, e.measureText(t.qty).width)
                            }
                            e.restore()
                        }
                    })
                }
                hitTest(e) {
                    const t = this._testOrderArrows(e),
                        i = !t && this._data.text && this._testText(e);
                    return t || i ? new c.HitTestResult(p.HitTarget.Regular) : null
                }
                _drawOrderArrow(e, t, i, s, r, a) {
                    let o, n;
                    r ? (e.rotate(Math.PI), o = -t.x, n = -t.y) : (o = t.x, n = t.y), n -= i.height + s;
                    const {
                        horizontalPixelRatio: l,
                        verticalPixelRatio: u
                    } = a, h = Math.max(1, Math.floor(l)), d = h % 2 ? .5 : 0, c = r ? "floor" : "ceil";
                    o = S(o * l, d, r), n = Math.round((Math[c](n) + .5) * u), e.translate(o, n);
                    const p = (0, m.ceiledEven)(i.width * l) / 2 + d,
                        _ = (0, m.ceiledEven)(i.tailWidth * l) / 2 + d,
                        y = Math.round(i.tailHeight * u);
                    if (e.moveTo(-_, 0), e.lineTo(_, 0), e.lineTo(_, y), e.lineTo(p, y), e.lineTo(0, Math.round(i.height * u)), s) {
                        const t = Math.floor(h / 2);
                        e.lineTo(p + t, Math.round(i.height * u)), e.lineTo(p + t, Math.round((i.height + s) * u)), e.lineTo(-p - t, Math.round((i.height + s) * u)), e.lineTo(-p - t, Math.round(i.height * u)), e.lineTo(0, Math.round(i.height * u))
                    }
                    e.lineTo(-p, y), e.lineTo(-_, y), e.lineTo(-_, 0), e.lineTo(_, 0)
                }
                _drawPriceArrow(e, t, i, s, r) {
                    let a, o;
                    s ? (e.rotate(Math.PI), a = -t.x, o = -t.y) : (a = t.x, o = t.y);
                    const {
                        horizontalPixelRatio: n,
                        verticalPixelRatio: l
                    } = r, u = Math.max(1, Math.floor(n)), h = u % 2 ? .5 : 0;
                    a = S(a * n, h, s) - u, o = S(o * l, h, s);
                    const d = (0, m.ceiledEven)(2 * i.width * l) / 2,
                        c = -(Math.round(i.width * n) + h);
                    e.translate(a, o), e.moveTo(0, 0), e.lineTo(c, -d), e.lineTo(c, d), e.lineTo(0, 0),
                        e.lineTo(c, -d)
                }
                _testOrderArrows(e) {
                    const t = this._data,
                        i = t.orderArrow.width / 2;
                    for (const s of t.items) {
                        const r = s.orderPoint;
                        if (e.x < r.x - i || e.x > r.x + i) continue;
                        const a = "lower" === s.pos;
                        let o = t.orderArrow.height + t.exitLineWidth;
                        a || (o = -o);
                        const n = r.y + (a ? t.orderArrow.vMargin : -t.orderArrow.vMargin),
                            l = Math.min(n, n + o),
                            u = Math.max(n, n + o);
                        if (!(e.y < l || e.y > u)) return !0
                    }
                    return !1
                }
                _testText(e) {
                    const t = this._data,
                        i = t.text;
                    if (!i.visible) return !1;
                    for (const s of t.items) {
                        const r = s.orderPoint,
                            a = "lower" === s.pos;
                        let o = t.orderArrow.vMargin + t.orderArrow.height + t.exitLineWidth;
                        a || (o = -o);
                        const n = r.y + o,
                            l = (s.label ? 1 : 0) + (s.qty ? 1 : 0);
                        let u = i.vMargin + i.fontSize * l + i.lineSpacing * Math.max(0, l - 1);
                        a || (u = -u);
                        const h = Math.min(n, n + u),
                            d = Math.max(n, n + u);
                        if (e.y < h || e.y > d) continue;
                        const c = s.label && s.qty ? a && e.y < n + i.fontSize || !a && e.y > n - i.fontSize ? s.label : s.qty : s.label || s.qty,
                            p = this._textWidths.width.get(c);
                        if (!(void 0 === p || e.x < r.x - p / 2 || e.x > r.x + p / 2)) return !0
                    }
                    return !1
                }
                constructor(e, t) {
                    this._data = e, this._textWidths = t
                }
            }
            var g = i(998176),
                f = i(766848),
                b = i(346016),
                w = i(230487);
            const C = {
                BuyColor: (0, u.getHexColorByName)("color-tv-blue-500"),
                SellColor: "#FF1744",
                ExitColor: "#D500F9",
                LabelDarkColor: (0, u.getHexColorByName)("color-cold-gray-300"),
                LabelLightColor: (0, u.getHexColorByName)("color-cold-gray-900")
            };

            function P(e) {
                return !1 === e.e ? "exit" : e.b ? "entryBuy" : "entrySell"
            }

            function x(e) {
                return e.b ? "buy" : "sell"
            }

            function I(e, t) {
                return t ? !e.b : e.b
            }

            function D(e, t) {
                return I(e, t) ? "lower" : "upper"
            }

            function T(e, t, i) {
                let s = e[t].get(i);
                return void 0 === s && (s = 0, e[t].set(i, s)), s
            }

            function A(e, t, i, s) {
                const a = (0, r.ensureDefined)(e[t].get(i));
                e[t].set(i, a + s)
            }

            function V(e, t) {
                return t && (e.c || e.id || "Untitled") || ""
            }

            function L(e, t) {
                return t && (e.b ? "+" : "-") + e.q || ""
            }

            function k(e, t, i) {
                return (0, r.ensureNotNull)(e.b ? i.valueAt(t, w.SeriesPlotIndex.Low) : i.valueAt(t, w.SeriesPlotIndex.High))
            }

            function E(e, t) {
                return ("exit" === P(e) ? 2 : 0) + t.vMargin + t.height
            }
            class R {
                update() {
                    this._invalidated = !0
                }
                clearItems() {
                    this._items.entryBuy = [], this._items.entrySell = [], this._items.exit = []
                }
                renderer() {
                    const e = this._study.properties().childs();
                    if (!e.visible.value() || !e.strategy.childs().orders.childs().visible.value()) return null;
                    if (this._invalidated && (this._updateImpl(), this._invalidated = !1), this._items.entryBuy.length || this._items.entrySell.length || this._items.exit.length) {
                        const e = new b.CompositeRenderer;
                        return this._items.entryBuy.length && e.append(this._strategyOrdersRenderer(this._items.entryBuy, !1)), this._items.entrySell.length && e.append(this._strategyOrdersRenderer(this._items.entrySell, !1)), this._items.exit.length && e.append(this._strategyOrdersRenderer(this._items.exit, !0)), e
                    }
                    return null
                }
                _strategyOrdersRenderer(e, t) {
                    const i = this._model.backgroundColor().value(),
                        s = "black" === (0, d.rgbToBlackWhiteString)((0, d.parseRgb)(i), 150);
                    return new v({
                        items: e,
                        buyColor: C.BuyColor,
                        sellColor: C.SellColor,
                        exitColor: C.ExitColor,
                        labelColor: s ? C.LabelDarkColor : C.LabelLightColor,
                        bgColor: i,
                        orderArrow: this._orderArrow,
                        exitLineWidth: t ? 2 : 0,
                        priceArrow: this._priceArrow,
                        text: this._text
                    }, this._textWidths)
                }
                _updateImpl() {
                    this.clearItems(),
                        this._previousFont !== g.CHART_FONT_FAMILY_WV.value() && (this._textWidths.width.clear(), this._previousFont = g.CHART_FONT_FAMILY_WV.value(), this._text.font = this._previousFont);
                    const e = this._study.ordersData();
                    if (!e || !e.length) return;
                    const t = this._model.timeScale(),
                        i = this._series.priceScale(),
                        s = t.visibleBarsStrictRange();
                    if (t.isEmpty() || i.isEmpty() || null === s) return;
                    const a = this._study.barsIndexes(),
                        o = this._series.nearestIndex(s.firstBar(), f.PlotRowSearchMode.NearestRight),
                        n = this._series.nearestIndex(s.lastBar(), f.PlotRowSearchMode.NearestLeft);
                    if (void 0 === o || void 0 === n) return;
                    const [l, u] = function(e, t, i, s) {
                        const r = [],
                            a = [];
                        for (let o = 0; o < e.length; ++o) {
                            const n = s[o];
                            n < t || n > i || (r.push(e[o]), a.push(n))
                        }
                        return [r, a]
                    }(e, o, n, a), [d, c] = this._labelAndQtyVisibility(l.length), p = d || c, _ = this._textHeight(d, c), y = (0, r.ensureNotNull)(this._series.firstValue()), m = i.isInverted(), S = {
                        upper: new Map,
                        lower: new Map
                    };
                    for (let e = 0; e < l.length; e++) {
                        const s = l[e],
                            r = I(s, m),
                            a = u[e],
                            o = t.indexToCoordinate(a),
                            n = k(s, a, this._series);
                        let p = i.priceToCoordinate(n, y);
                        const v = D(s, m),
                            g = T(S, v, a);
                        p += r ? g : -g;
                        A(S, v, a, E(s, this._orderArrow) + _);
                        const f = i.priceToCoordinate(s.p, y),
                            b = P(s);
                        this._items[b].push({
                            orderPoint: new h.Point(o, p),
                            pricePoint: new h.Point(o, f),
                            label: V(s, d),
                            qty: L(s, c),
                            pos: v,
                            type: x(s)
                        })
                    }
                    this._text.visible = p
                }
                _labelAndQtyVisibility(e) {
                    const t = this._model.timeScale();
                    if (t.barSpacing() < 10 && this._orderArrow.width * e * 2 > t.width()) return [!1, !1];
                    const i = this._study.properties().childs().strategy.childs().orders.childs();
                    return [i.showLabels.value(), i.showQty.value()]
                }
                _textHeight(e, t) {
                    return e || t ? e && t ? 2 * this._text.fontSize + this._text.vMargin + this._text.lineSpacing : this._text.fontSize + this._text.vMargin : 0
                }
                constructor(e, t, i) {
                    this._invalidated = !0, this._textWidths = {
                        width: new Map
                    }, this._study = e, this._series = t, this._model = i, this._orderArrow = {
                        vMargin: 11,
                        width: 10,
                        height: 15,
                        tailWidth: 2,
                        tailHeight: 10
                    }, this._priceArrow = {
                        width: 5
                    }, this._previousFont = g.CHART_FONT_FAMILY_WV.value(), this._text = {
                        vMargin: 7,
                        font: this._previousFont,
                        fontSize: 12,
                        lineSpacing: 2,
                        visible: !0
                    }, this._items = {
                        entryBuy: [],
                        entrySell: [],
                        exit: []
                    }, this._study.properties().childs().strategy.childs().orders.subscribe(this, this.update)
                }
            }
            var M = i(933129),
                B = i(345228);
            const O = ["strategy_props"];
            class F extends l.Study {
                destroy() {
                    this._properties.childs().visible.unsubscribeAll(this), this.model().removeStrategySource(this, M.StudySourceStartStopReason.UserAction), super.destroy()
                }
                properties() {
                    return this._properties
                }
                hasStateForAlert() {
                    return (0, n.isFeaturesetEnabled)("alerts") && this._series.alertCreationAvailable().value()
                }
                canHasAlertOnLineTools() {
                    return !1
                }
                inputsForAlertState() {
                    const e = this.inputs();
                    return this._metaInfo.value().inputs.forEach(t => {
                        const i = e[t.id];
                        i && t.internalID && (i.internalID = t.internalID)
                    }), e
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
                clearData() {
                    super.clearData(), this._reportDataBuffer = null, this._reportData = null, this._strategyOrdersPaneView && this._strategyOrdersPaneView.clearItems(), this._reportChanged.fire({
                        activeOrdersChanged: !0,
                        filledOrdersChanged: !0,
                        positionChanged: !0
                    })
                }
                reportChanged() {
                    return this._reportChanged
                }
                strategyOrdersPaneView() {
                    return this.isSourceHidden() ? null : this._strategyOrdersPaneView
                }
                restoreData(e) {
                    super.restoreData(e);
                    const t = e;
                    this.model().addStrategySource(this, M.StudySourceStartStopReason.UserAction), t.reportData && t.barsIndexes && (this._reportData = t.reportData, this._barsIndexes = t.barsIndexes, this.watchedData.setValue({
                        method: "data_update",
                        nonSeriesData: {
                            indexes_replace: !1,
                            data: {
                                report: this._reportData
                            }
                        }
                    })), t.activeState && (this._activeState = !0)
                }
                activeState() {
                    return this._activeState
                }
                updateAllViews(e) {
                    super.updateAllViews(e), this._strategyOrdersPaneView && this._strategyOrdersPaneView.update()
                }
                state(e, t) {
                    const i = super.state(e, t);
                    return e && this._reportData && this._barsIndexes && (i.data || (i.data = {}), i.data.reportData = this._reportData, i.data.barsIndexes = this._barsIndexes, i.data.activeState = this.model().activeStrategySource().value() === this), i
                }
                pineSourceCodeModel() {
                    return this.metaInfo().pine ? (this._pineSourceCodeModel || (this._pineSourceCodeModel = new B.AsyncResourceWrapper(Promise.all([i.e(42096), i.e(24108)]).then(i.bind(i, 144)).then(e => this._isDestroyed ? null : new e.PineStrategySourceCodeModel(this)), e => {
                        e ? .destroy()
                    })), this._pineSourceCodeModel.promise()) : Promise.resolve(null)
                }
                _onData(e) {
                    e.method && "data_update" !== e.method && this.watchedData.setValue({
                        method: e.method
                    }), super._onData(e)
                }
                _onDataUpdated(e, t, i, a) {
                    let o = t && !t.indexes_replace && t.data && t.data.report;
                    if (o) {
                        const e = !(0, s.default)(o.activeOrders, this._reportData ? .activeOrders),
                            i = !(0, s.default)(o.filledOrders, this._reportData ? .filledOrders),
                            a = !(0, s.default)(o.position, this._reportData ? .position);
                        t && !t.indexes_replace && t.isUpdate && this._reportDataBuffer && (o = { ...this._reportDataBuffer,
                            ...o
                        }), this._reportData = { ...this._reportDataBuffer,
                            ...o
                        }, this._reportDataBuffer = this._reportData, this.watchedData.setValue({
                            method: "data_update",
                            nonSeriesData: (0, r.ensureNotNull)(t)
                        }), this._reportChanged.fire({
                            activeOrdersChanged: e,
                            filledOrdersChanged: i,
                            positionChanged: a
                        })
                    } else this.watchedData.setValue({
                        method: "data_update",
                        nonSeriesData: {
                            indexes_replace: !1,
                            data: {
                                report: this._reportDataBuffer
                            }
                        }
                    });
                    const n = !(!t || !t.indexes_replace);
                    ("nochange" !== i && i.length > 0 || (this._reportData ? .filledOrders ? .length ? ? 0) !== this._barsIndexes.length) && (o || n) && this._collateBarsIndexes(Array.isArray(i) ? i : this._srcBarsIndexes), super._onDataUpdated(e, t, i, a)
                }
                _createViews() {
                    super._createViews(), this._strategyOrdersPaneView = new R(this, this._series, this._model)
                }
                _titleInputs(e, t, i) {
                    return this.inputs({
                        symbolsForDisplay: !0,
                        skipHiddenInputs: !0,
                        skipFakeInputs: !1,
                        fakeInputsForDisplay: !0,
                        asObject: !0,
                        skippedGroups: O,
                        noExchanges: t,
                        displayMask: e
                    })
                }
                _getTelemetryObjectName() {
                    return "strategy"
                }
                _collateBarsIndexes(e) {
                    this._srcBarsIndexes = e;
                    const t = this._reportData ? .filledOrders;
                    if (t && t.length) {
                        this._barsIndexes.length = 0;
                        for (let i = 0; i < t.length; i++) this._barsIndexes[i] = e[t[i].tm]
                    }
                }
                _processChangeVisibility(e) {
                    const t = !0 === e ? M.StudySourceStartStopReason.Restoring : M.StudySourceStartStopReason.UserAction;
                    this.isSourceHidden() ? this.model().removeStrategySource(this, t) : this.model().addStrategySource(this, t)
                }
                constructor(e, t) {
                    super(e), this.isStudyStrategy = !0, this.watchedData = new a.WatchedValue, this._reportData = null, this._reportChanged = new o.Delegate, this._barsIndexes = [], this._srcBarsIndexes = [], this._reportDataBuffer = null, this._activeState = !1;
                    const {
                        properties: i,
                        restoring: s
                    } = e;
                    t || (i.childs().visible.subscribe(this, () => {
                        this._processChangeVisibility()
                    }), this.onIsActualIntervalChange().subscribe(this, () => this._processChangeVisibility()), this._processChangeVisibility(s))
                }
            }
        },
        960475(e, t, i) {
            "use strict";
            i.d(t, {
                financialPeriodToShortString: () => o,
                financialPeriodToString: () => a
            });
            var s = i(826408),
                r = i(93738);

            function a(e) {
                switch (e) {
                    case "FQ":
                    case "NFQ":
                    case "N4FQ":
                        return r.t(null, {
                            context: "financial period"
                        }, i(233856));
                    case "FY":
                    case "NFY":
                    case "N4FY":
                        return r.t(null, {
                            context: "financial period"
                        }, i(346421));
                    case "FH":
                    case "NFH":
                    case "N4FH":
                        return r.t(null, {
                            context: "financial period"
                        }, i(611640));
                    case "TTM":
                        return r.t(null, {
                            context: "financial period"
                        }, i(588221));
                    case "NTM":
                        return r.t(null, {
                            context: "financial period"
                        }, i(442511));
                    case "AGG":
                        return r.t(null, {
                            context: "financial metric aggregated data"
                        }, i(193728));
                    case "NOAGG":
                        return r.t(null, {
                            context: "financial metric non-aggregated data"
                        }, i(360820))
                }(0, s.ensureNever)(e)
            }

            function o(e) {
                switch (e) {
                    case "FQ":
                        return r.t(null, {
                            context: "financial period"
                        }, i(295288));
                    case "FY":
                        return r.t(null, {
                            context: "financial period"
                        }, i(324614));
                    case "FH":
                        return r.t(null, {
                            context: "financial period"
                        }, i(679991));
                    case "TTM":
                        return r.t(null, {
                            context: "financial period"
                        }, i(588221));
                    case "NTM":
                        return r.t(null, {
                            context: "financial period"
                        }, i(287949));
                    case "AGG":
                        return r.t(null, {
                            context: "financial metric aggregated data"
                        }, i(784910));
                    case "NOAGG":
                        return r.t(null, {
                            context: "financial metric non-aggregated data"
                        }, i(730966));
                    case "NFY":
                        return r.t(null, {
                            context: "financial period"
                        }, i(587882));
                    case "NFH":
                        return r.t(null, {
                            context: "financial period"
                        }, i(334929));
                    case "NFQ":
                        return r.t(null, {
                            context: "financial period"
                        }, i(866050));
                    case "N4FQ":
                        return r.t(null, {
                            context: "financial period"
                        }, i(571040));
                    case "N4FY":
                        return r.t(null, {
                            context: "financial period"
                        }, i(197930));
                    case "N4FH":
                        return r.t(null, {
                            context: "financial period"
                        }, i(900582))
                }(0, s.ensureNever)(e)
            }
        },
        53074(e, t, i) {
            "use strict";
            i.d(t, {
                getEarningsCallDisplayState: () => r,
                isEarningsCallLive: () => a
            });
            var s = i(92311);

            function r(e, t) {
                const {
                    state: i
                } = e.event;
                return "completed" !== i || e.audio ? .fileUrl ? "failed" === i && "no_access" === (0, s.resolveFailedReason)(e) ? null : "failed" === i || "scheduled" === i && function(e, t) {
                    return Date.parse(e.event.date) <= t
                }(e, t) ? "live" : i : null
            }

            function a(e, t) {
                return "live" === r(e, t)
            }
        },
        92311(e, t, i) {
            "use strict";
            i.d(t, {
                STARTING_SOON_THRESHOLD_MS: () => s,
                resolveFailedReason: () => o,
                startingSoonMsLeft: () => a
            });
            const s = 36e5,
                r = {
                    liveFailedInterrupted: "interrupted",
                    liveFailedNoAccess: "no_access",
                    liveFailedNotStarted: "not_started"
                };

            function a(e, t) {
                const i = e - t;
                return i > s ? null : Math.max(i, 0)
            }

            function o(e) {
                return n(e.liveAudio) ? ? n(e.liveTranscript) ? ? "not_started"
            }

            function n(e) {
                return void 0 === e ? .state ? void 0 : r[e.state]
            }
        },
        32673(e, t, i) {
            "use strict";

            function s(e, t) {
                const i = Math.floor(t / 1e4) % 1e4,
                    s = Math.floor(t / 100) % 100 - 1,
                    r = t % 100;
                return e.format(new Date(Date.UTC(i, s, r)))
            }
            i.d(t, {
                formatYYYYMMDD: () => s
            })
        },
        712401(e, t, i) {
            "use strict";
            i.d(t, {
                makeNextStudyId: () => r
            });
            let s = 0;

            function r() {
                return s++, "st" + s
            }
        },
        780807(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                StudyDataSource: () => p
            });
            var s = i(826408),
                r = i(722938),
                a = i(48580),
                o = i(317701),
                n = i(238182),
                l = i(611119),
                u = i(712401),
                h = i(338741);
            const d = (0, a.getLogger)("Chart.StudyDataSource");
            var c = function(e) {
                return e[e.Idle = 0] = "Idle", e[e.AwaitingConnection = 1] = "AwaitingConnection", e[e.AwaitingParent = 2] = "AwaitingParent", e[e.AwaitingFirstDataUpdate = 3] = "AwaitingFirstDataUpdate", e[e.Active = 4] = "Active", e
            }(c || {});
            class p {
                destroy() {
                    this.stop(), this._gateway.isConnected().unsubscribe(this._boundOnGatewayIsConnectedChanged), this._seriesSource.dataEvents().created().unsubscribeAll(this)
                }
                metaInfo() {
                    return this._metaInfo
                }
                inputs() {
                    return this._inputs
                }
                setInputs(e) {
                    this._inputs = e, null !== this._studyId && (this._turnaroundCounter++, this._onStudyStatusChangedTo({
                        type: l.StudyStatusType.Undefined
                    }), this._gateway.modifyStudy(this._studyId, this._turnaround(), e, this._onMessage.bind(this)), 4 === this._status && this._changeStatusTo(3))
                }
                isStarted() {
                    return 0 !== this._status
                }
                isActive() {
                    return 4 === this._status
                }
                start() {
                    this.isStarted() ? d.logNormal("start: data source is already started, nothing to do") : ((0, s.assert)(null !== this._inputs, "Inputs should be defined when starting a study data source"), this._gateway.isConnected().value() ? this._createStudy() : this._changeStatusTo(1))
                }
                stop() {
                    this.isStarted() ? (null !== this._studyId && (this._gateway.isConnected().value() && this._gateway.removeStudy(this._studyId), this._studyId = null, this._onStudyStatusChangedTo({
                        type: l.StudyStatusType.Undefined
                    })), this._changeStatusTo(0)) : d.logNormal("stop: data source is already stopped, nothing to do")
                }
                studyId() {
                    return this._studyId
                }
                studyStatus() {
                    return this._studyStatus
                }
                studyStatusChanged() {
                    return this._studyStatusChanged
                }
                plots() {
                    return this._plots
                }
                clearData() {
                    this._plots.clear(), this._dataCleared.fire()
                }
                dataCleared() {
                    return this._dataCleared
                }
                dataUpdated() {
                    return this._dataUpdated
                }
                moveData(e) {
                    this._ongoingDataUpdate = this._ongoingDataUpdate.then(() => {
                        this._plots.move(e)
                    })
                }
                pendingUpdatesReady() {
                    return this._ongoingDataUpdate
                }
                _createStudyError(e) {
                    return {
                        type: l.StudyStatusType.Error,
                        errorDescription: this._getStudyErrorDescription(e)
                    }
                }
                _getStudyErrorDescription(e) {
                    return "string" == typeof e ? {
                        error: e.split(":", 2)[0]
                    } : e
                }
                _createPlots() {
                    this._plots = new o.PlotList((0, h.studyPlotFunctionMap)(this.metaInfo()), h.studyEmptyPlotValuePredicate)
                }
                _changeStatusTo(e) {
                    (0, s.assert)(this._status !== e, "Source and destination status should be distinct"), d.logNormal(`Status changed from ${c[this._status]} to ${c[e]}`), this._status = e
                }
                _createStudy() {
                    const e = this._seriesSource.instanceId();
                    null !== e ? this._createStudyUsingParentId(e) : (this._changeStatusTo(2), this._seriesSource.dataEvents().created().subscribe(this, this._onSeriesCreated, !0))
                }
                _createStudyUsingParentId(e) {
                    (0,
                        s.assert)(4 !== this._status, 'Status should not be "Active" when creating a study'), (0, s.assert)(this._studyStatus.type === l.StudyStatusType.Undefined, 'Study status should be "Undefined" when creating a study'), (0, s.assert)(null === this._studyId, "Study id should be empty when creating a study"), this._studyId = (0, u.makeNextStudyId)(), this._gateway.createStudy(this._studyId, this._turnaround(), e, n.StudyMetaInfo.getStudyIdWithLatestVersion(this.metaInfo(), this._forceUseExclamationMark), (0, s.ensureNotNull)(this._inputs), this._onMessage.bind(this), {
                        id: this._metaInfo.id
                    }), this._changeStatusTo(3)
                }
                _onGatewayIsConnectedChanged(e) {
                    e ? this._onGatewayConnected() : this._onGatewayDisconnected()
                }
                _onGatewayConnected() {
                    1 === this._status && this._createStudy()
                }
                _onGatewayDisconnected() {
                    0 !== this._status && 1 !== this._status && (this._studyId = null, this._changeStatusTo(1), this._studyStatus.type !== l.StudyStatusType.Undefined && this._onStudyStatusChangedTo({
                        type: l.StudyStatusType.Undefined
                    })), this._turnaroundCounter = 1
                }
                _onSeriesCreated() {
                    2 === this._status && this._createStudyUsingParentId((0, s.ensure)(this._seriesSource.instanceId()))
                }
                _onStudyStatusChangedTo(e) {
                    const t = this._studyStatus;
                    this._studyStatus = e, d.logNormal(`Study status type changed from ${l.StudyStatusType[t.type]} to ${l.StudyStatusType[e.type]}`), this._studyStatusChanged.fire(t, e)
                }
                _onMessage(e) {
                    if ("data_update" === e.method) {
                        const {
                            customId: t,
                            turnaround: i,
                            plots: r,
                            nonseries: a
                        } = e.params;
                        t === this._studyId && this._checkTurnaround(i) && this._onDataUpdate(r, (0, s.ensureDefined)(a))
                    } else if ("study_loading" === e.method) {
                        const [t, i] = e.params;
                        t === this._studyId && this._checkTurnaround(i) && this._onStudyLoading(e.time)
                    } else if ("study_completed" === e.method) {
                        const [t, i] = e.params;
                        t === this._studyId && this._checkTurnaround(i) && this._onStudyCompleted(e.time)
                    } else if ("study_error" === e.method) {
                        const [t, i, s, r] = e.params;
                        t === this._studyId && this._checkTurnaround(i) && this._onStudyError(s, r, e.time)
                    } else "clear_data" === e.method && this._checkTurnaround(e.params.turnaround) && this.clearData()
                }
                _onDataUpdate(e, t) {
                    const i = this._gateway.wireFormat().unpackNonSeriesData(t.d);
                    return this._ongoingDataUpdate = this._ongoingDataUpdate.then(() => i, () => i).then(this._onDataUnpacked.bind(this, e, t.indexes)), this._ongoingDataUpdate
                }
                _onDataUnpacked(e, t, i) {
                    0 !== this._status && (3 === this._status && (this._changeStatusTo(4), this.clearData()), this._mergePlots(e), this._dataUpdated.fire(e, i, t))
                }
                _onStudyLoading(e) {
                    this._onStudyStatusChangedTo({
                        type: l.StudyStatusType.Loading,
                        startTime: Date.now()
                    })
                }
                _onStudyError(e, t, i) {
                    this.clearData(), this._onStudyStatusChangedTo(this._createStudyError(e))
                }
                _onStudyCompleted(e) {
                    this._onStudyStatusChangedTo({
                        type: l.StudyStatusType.Completed
                    })
                }
                _mergePlots(e) {
                    this._plots.merge(e)
                }
                _turnaround() {
                    return `${this._turnaroundPrefix}${this._turnaroundCounter}`
                }
                _checkTurnaround(e) {
                    const t = this._turnaround();
                    return e === t || e === this._seriesSource.turnaround() || e === `${this._seriesSource.turnaround()}_${t}`
                }
                constructor(e, t, i, s, a = !1) {
                    this._inputs = null, this._status = 0, this._studyId = null, this._turnaroundCounter = 1, this._studyStatus = {
                        type: l.StudyStatusType.Undefined
                    }, this._studyStatusChanged = new r.Delegate, this._dataCleared = new r.Delegate, this._dataUpdated = new r.Delegate, this._boundOnGatewayIsConnectedChanged = this._onGatewayIsConnectedChanged.bind(this), this._ongoingDataUpdate = Promise.resolve(), this._gateway = e, this._metaInfo = s, this._forceUseExclamationMark = a, this._seriesSource = t, this._turnaroundPrefix = i, this._createPlots(), this._gateway.isConnected().subscribe(this._boundOnGatewayIsConnectedChanged)
                }
            }
        },
        826253(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M14 2a12 12 0 1 1 0 24 12 12 0 1 1 0-24m0 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 1 1 0-21"/><path fill="currentColor" d="m10.52 16.24-3.43 3.43-1.06-1.06 3.43-3.43zm2.06-2.99h6.46l-2.72-2.72 1.06-1.06L21.91 14l-4.53 4.53-1.06-1.06 2.72-2.72h-7.08L6.6 9.39l1.06-1.06z"/></svg>'
        },
        186983(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M9 5a5.5 5.5 0 1 1 0 11A5.5 5.5 0 0 1 9 5m-.5 5H6v1.5h4V7H8.5zM6.002 3.063 2.06 6.995 1 5.933 4.943 2zm11 2.87-1.06 1.062L12 3.063 13.059 2z"/></svg>'
        },
        96533(e) {
            "use strict";
            e.exports = JSON.parse('{"light":"#ffffff","dark":"#ffffff"}')
        },
        389879(e) {
            "use strict";
            e.exports = JSON.parse('{"light":"#63636326","dark":"#b8b8b833"}')
        },
        345224(e) {
            "use strict";
            e.exports = JSON.parse('{"light":"#000000","dark":"#B8B8B8"}')
        }
    }
]);