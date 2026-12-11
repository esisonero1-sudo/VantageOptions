"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [23192], {
        599846(t, e, i) {
            i.d(e, {
                LollipopTooltipManager: () => o
            });
            var l = i(167502);
            class o {
                destroy() {
                    this._destroyTooltip(), this._activeLollipop.release(), this._isDestroyed = !0
                }
                tryToHideTooltipByClickOutside(t, e, i) {
                    if (this._isClickInsideTooltip(i)) return !1;
                    if (void 0 !== i) {
                        const o = e(t, i);
                        if (null !== o && (0, l.default)(o, this._activeLollipop.value())) return !1
                    }
                    const o = !!this._activeLollipop.value();
                    return this._activeLollipop.setValue(null), o
                }
                async showTooltip(t, e, l, o, s) {
                    const n = this._lollipopTooltipRenderer;
                    if (null !== n) {
                        const t = this._activeLollipop.value();
                        this._lollipopTooltipRenderer = null, n.hide(), null !== t && null === this._activeLollipop.value() && this._activeLollipop.setValue(t)
                    }
                    const r = new AbortController;
                    this._showTooltipAbortController ? .abort(), this._showTooltipAbortController = r;
                    const a = await l(r.signal);
                    if (null === a || 0 === a.length) return;
                    const {
                        showLollipopTooltip: h
                    } = await Promise.all([i.e(39834), i.e(71755), i.e(69839), i.e(91335), i.e(20127), i.e(16703), i.e(95325), i.e(90647), i.e(99815), i.e(96927), i.e(27121), i.e(29541), i.e(85125), i.e(97765), i.e(11945), i.e(95667), i.e(32789), i.e(85376), i.e(51391), i.e(27625), i.e(15431), i.e(91317), i.e(61147), i.e(91951), i.e(41672)]).then(i.bind(i, 127846)), p = await o();
                    this._isDestroyed || r.signal.aborted || (this._lollipopTooltipRenderer = h({
                        items: a,
                        position: e,
                        customCloseSubscriptions: s.customCloseSubscriptions,
                        onClose: () => s.onClose(t),
                        onClickOutside: e => s.onClickOutside(t, e),
                        onSizeChanged: s.onSizeChanged,
                        showScrollFades: !0,
                        cardType: this._cardType,
                        theme: p
                    }))
                }
                _isClickInsideTooltip(t) {
                    return null !== this._lollipopTooltipRenderer && void 0 !== t && this._lollipopTooltipRenderer.isClickInside(t)
                }
                _destroyTooltip() {
                    this._showTooltipAbortController ? .abort(), this._showTooltipAbortController = null, this._lollipopTooltipRenderer ? .hide(), this._lollipopTooltipRenderer = null
                }
                constructor(t, e) {
                    this._isDestroyed = !1, this._lollipopTooltipRenderer = null, this._showTooltipAbortController = null, this._activeLollipop = t, this._cardType = e, this._activeLollipop.subscribe(t => {
                        null === t && this._destroyTooltip()
                    })
                }
            }
        },
        885278(t, e, i) {
            i.d(e, {
                bindProperties: () => l
            });

            function l(t, e, i = 0) {
                e.setValue(t.value());
                const l = {};
                return t.subscribe(l, t => {
                    e.setValue(t.value())
                }), 1 === i && e.subscribe(l, e => {
                    t.setValue(e.value())
                }), () => {
                    t.unsubscribeAll(l), 1 === i && e.unsubscribeAll(l)
                }
            }
        },
        470159(t, e, i) {
            i.d(e, {
                LollipopConstants: () => l,
                LollipopPaneView: () => m
            });
            var l = function(t) {
                    return t[t.SpaceBetweenRows = 25] = "SpaceBetweenRows", t[t.TooltipTopMargin = 15] = "TooltipTopMargin", t[t.SpaceBetweenCardAndLollipop = 8] = "SpaceBetweenCardAndLollipop", t
                }({}),
                o = i(167502),
                s = i(932520),
                n = i(826408),
                r = i(431172),
                a = i(478243),
                h = i(138615),
                p = i(853086),
                d = i(599846),
                c = i(710136),
                u = i(167319),
                _ = i(346016),
                y = i(233062),
                v = i(167436),
                w = i(962611),
                C = i(326612),
                b = i(998176),
                T = i(946303),
                L = i(433545),
                f = i(105011);
            class m {
                destroy() {
                    this._model.backgroundColor().unsubscribe(this._recreateStylesBound), this._model.mainSeries().onSymbolIntervalChanged().unsubscribeAll(this), b.CHART_FONT_FAMILY_WV.unsubscribe(this._recreateStylesBound),
                        this._lollipopTooltip.destroy()
                }
                processClickInside(t, e, i) {
                    const l = this._lollipops[i];
                    return !(!l || !l.visible) && (this._lollipopMouseClickHandler(t, this._getLollipopRendererData(l), (0, s.size)({
                        width: e.clientWidth,
                        height: e.clientHeight
                    }), {
                        preventDefault: () => {},
                        target: e
                    }), !0)
                }
                processClickOutside(t, e) {
                    return this._lollipopTooltip.tryToHideTooltipByClickOutside(t, this._getActiveLollipopTooltipInfo.bind(this), e)
                }
                update(t) {
                    this._invalidated = !0
                }
                afterUpdate(t, e, i, l) {}
                getStyle(t, e) {
                    let i = e;
                    if (t.stack && (i += "_stack:" + t.stack), "active" === i) return this._activeStyle;
                    if ("hovered" === i) return this._hoveredStyle;
                    if ("default" === i) return this._defaultStyle;
                    if (this._stylesCache || (this._stylesCache = {}), !this._stylesCache[i]) {
                        const o = (0, a.clone)("active" === e ? this._activeStyle : "hovered" === e ? this._hoveredStyle : this._defaultStyle);
                        t.stack && (o.lollipop.incHeight = l.SpaceBetweenRows * t.stack), this._stylesCache[i] = o
                    }
                    return this._stylesCache[i]
                }
                hasTooltip(t) {
                    return !0
                }
                clearActiveLollipop() {
                    this._activeLollipopInfo.setValue(null)
                }
                lollipopItems(t) {
                    return null === this.renderer(t) ? T.noLollipopItems : this._lollipopItems
                }
                async _specialTooltipStyles(t) {}
                _getY() {
                    let t = 0;
                    const e = this._model.panes();
                    for (let i = e.length; i--;) {
                        const l = e[i];
                        l.containsMainSeries() && (t += l.height())
                    }
                    return t
                }
                _showBarLine(t) {
                    return this.hasTooltip(t) && (t.hovered || this._isLollipopActive(t))
                }
                _getLollipopRendererData(t) {
                    const e = this._getLollipopStatus(t),
                        i = this.getStyle(t, e);
                    return {
                        id: t.id,
                        itemIndex: t.itemIndex,
                        centerPoint: new r.Point(t.basePoint.x, t.basePoint.y - i.lollipop.bottom - i.lollipop.height / 2 - (i.lollipop.incHeight || 0)),
                        style: i,
                        status: e
                    }
                }
                _createRenderers(t) {
                    this._lollipopItems = this._createLollipopItems(t), this._renderer.append(new L.LollipopItemsRenderer((0, f.orderLollipopItems)(this._lollipopItems)))
                }
                _createLollipopItems(t) {
                    const {
                        mediaSize: e
                    } = t, i = [];
                    for (const l of Object.values(this._lollipops)) {
                        if (void 0 === l || !l.visible) continue;
                        const o = this._getLollipopRendererData(l),
                            {
                                style: s
                            } = o,
                            n = {
                                cursorType: C.PaneCursorType.Default,
                                activeItem: {
                                    id: l.id,
                                    itemIndex: l.itemIndex
                                },
                                hideCrosshairLinesOnHover: !0,
                                clickHandler: (i, l) => this._lollipopMouseClickHandler(t, o, e, i),
                                tapHandler: (i, l) => this._lollipopMouseClickHandler(t, o, e, i)
                            },
                            r = this._createRendererForLollipop(o, n);
                        let a = null;
                        if (this._showBarLine(l)) {
                            const {
                                strokeStyle: t,
                                lineStyle: e,
                                lineWidth: i
                            } = s.barLine;
                            a = new v.VerticalLineRenderer, a.setData({
                                color: t,
                                linestyle: e,
                                linewidth: i,
                                x: l.basePoint.x,
                                top: 0,
                                bottom: l.basePoint.y - s.lollipop.bottom - s.lollipop.height
                            })
                        }
                        const h = a;
                        i.push({
                            index: this._lollipopIndex(l),
                            row: l.stack ? ? 0,
                            onTop: this._isLollipopActive(l),
                            hovered: l.hovered,
                            painter: {
                                drawLine: null === h ? void 0 : (t, e) => h.draw(t, e),
                                draw: (t, e) => r ? .draw(t, e),
                                contains: e => null !== (r ? .hitTest(e, t) ? ? null)
                            },
                            hitData: n
                        })
                    }
                    return i
                }
                _lollipopIndex(t) {
                    return this._model.timeScale().coordinateToIndex(t.basePoint.x)
                }
                _recreateStyles() {
                    this._stylesCache = null
                }
                _createRendererForLollipop(t, e) {
                    return new y.LollipopRenderer(t, new c.HitTestResult(u.HitTarget.Custom, e), this._textWidthCache)
                }
                _onSymbolOrIntervalChanged() {
                    this._lollipops = {}, this._lollipopsCounter = 0,
                        this._lollipopItems = T.noLollipopItems, this._renderer.clear(), this._activeLollipopInfo.setValue(null)
                }
                async _lollipopMouseClickHandler(t, e, i, s) {
                    s.preventDefault();
                    const a = {
                        id: e.id,
                        itemIndex: e.itemIndex
                    };
                    if ((0, o.default)(this._activeLollipopInfo.value(), a)) return this._activeLollipopInfo.setValue(null), !1;
                    this._activeLollipopInfo.setValue(a);
                    const h = {
                            target: s.target,
                            targetSize: i,
                            point: new r.Point(e.centerPoint.x, e.centerPoint.y - e.style.lollipop.height / 2 - l.SpaceBetweenCardAndLollipop),
                            marginTop: l.TooltipTopMargin
                        },
                        p = (0, n.ensureDefined)(this._lollipops[e.id]),
                        d = this._model.timeScale();
                    return this._lollipopTooltip.showTooltip(t, h, t => this._createTooltipContent(p, t), () => this._specialTooltipStyles(p), {
                        onClose: this.processClickOutside.bind(this),
                        onClickOutside: (t, e) => {
                            this._source.onClickOutside ? .(t, (0, n.ensureDefined)(e))
                        },
                        customCloseSubscriptions: [d.onScroll(), d.barSpacingChanged(), this._model.mainSeries().onSymbolIntervalChanged()],
                        onSizeChanged: (0, n.ensureNotNull)(this._model.paneForSource(this._source)).onSizeChanged()
                    }), !0
                }
                _getLollipopStatus(t) {
                    return this._isLollipopActive(t) ? "active" : t.hovered ? "hovered" : "default"
                }
                _isLollipopActive(t) {
                    return null !== this._activeLollipopInfo.value() && (0, o.default)(this._activeLollipopInfo.value(), {
                        id: t.id,
                        itemIndex: t.itemIndex
                    })
                }
                _getActiveLollipopTooltipInfo(t, e) {
                    const i = (0, p.getClickPosition)(e);
                    if (null === i) return null;
                    const l = this.renderer(t) ? .hitTest(new r.Point(i.x, i.y), t) ? .data() ? .activeItem ? ? null;
                    return null === l ? null : l
                }
                constructor(t, e) {
                    this._invalidated = !1, this._renderer = new _.CompositeRenderer, this._textWidthCache = new w.TextWidthCache, this._stylesCache = null, this._lollipops = {}, this._lollipopsCounter = 0, this._lollipopItems = T.noLollipopItems, this._activeLollipopInfo = new h.WatchedObject(null), this._recreateStylesBound = this._recreateStyles.bind(this), this._model = t, this._source = e, this._recreateStyles(), b.CHART_FONT_FAMILY_WV.subscribe(this._recreateStylesBound), t.backgroundColor().subscribe(this._recreateStylesBound), t.mainSeries().onSymbolIntervalChanged().subscribe(this, this._onSymbolOrIntervalChanged), this._lollipopTooltip = new d.LollipopTooltipManager(this._activeLollipopInfo.spawnOwnership()), this._activeLollipopInfo.subscribe(() => {
                        this._source.updateAllViewsAndRepaint()
                    })
                }
            }
        },
        233062(t, e, i) {
            i.d(e, {
                LollipopRenderer: () => p,
                drawLabel: () => d
            });
            var l = function(t) {
                    return t[t.SizeDelta = 1] = "SizeDelta", t
                }({}),
                o = i(745400),
                s = i(431172),
                n = i(585503),
                r = i(856057),
                a = i(681914),
                h = i(497504);
            class p {
                draw(t, e) {
                    const {
                        horizontalPixelRatio: i,
                        verticalPixelRatio: l
                    } = e, {
                        centerPoint: o,
                        style: {
                            lollipop: n
                        }
                    } = this._data, r = Math.round(o.x * i), a = Math.round(o.y * l), h = Math.max(1, Math.floor(i)) % 2 / 2, p = Math.max(1, Math.floor(l)) % 2 / 2, d = new s.Point(r + h, a - p);
                    this._matrix = (new DOMMatrixReadOnly).translate(h, -p).scale(i, l).translate(-n.width / 2, -n.height / 2).translate(o.x, o.y), this._drawLollipop(t, d, e), this._drawLabel(t, d, e)
                }
                hitTest(t) {
                    const e = this._hitTestBox();
                    return (0, o.pointInBox)(t, e) ? this._hittest : null
                }
                _hitTestBox() {
                    const t = (0,
                            h.interactionTolerance)().esd,
                        e = this._data.centerPoint.y - this._data.style.lollipop.height / 2 - t,
                        i = this._data.centerPoint.x - this._data.style.lollipop.width / 2 - t;
                    return (0, s.box)(new s.Point(i, e), new s.Point(i + this._data.style.lollipop.width + 2 * t, e + this._data.style.lollipop.height + 2 * t))
                }
                _drawLollipop(t, e, i) {
                    const o = this._data.style,
                        {
                            horizontalPixelRatio: s
                        } = i,
                        n = this._fillRadius(s);
                    o.lollipop.fillCircle && o.lollipop.backgroundColor && this._drawFilledCircle(t, e, n, o.lollipop.backgroundColor);
                    const r = this._borderLineWidth(s),
                        a = n - Math.round(l.SizeDelta * s + r / 2);
                    o.lollipop.fillCircle && o.lollipop.fillStyle && this._drawFilledCircle(t, e, a, o.lollipop.fillStyle), this._drawBorderLine(t, e, r, a)
                }
                _drawLabel(t, e, i) {
                    const l = this._data.style.lollipop.text,
                        o = l.label;
                    if ("" === o) return;
                    const {
                        horizontalPixelRatio: s,
                        verticalPixelRatio: n
                    } = i;
                    t.textAlign = "center", t.textBaseline = "middle", t.fillStyle = l.strokeStyle, t.font = l.font;
                    const r = this._textWidthCache.yMidCorrection(t, o);
                    t.translate(e.x, e.y + r * n), (0, a.drawScaled)(t, s, n, () => {
                        t.fillText(o, 0, 0)
                    })
                }
                _fillRadius(t) {
                    const e = this._data.style,
                        i = Math.max(1, Math.floor(t));
                    let l = Math.round(e.lollipop.width * t);
                    return l % 2 != i % 2 && (l += 1), l / 2
                }
                _borderLineWidth(t) {
                    return Math.max(1, Math.round(this._data.style.lollipop.lineWidth * t))
                }
                _drawBorderLine(t, e, i, l) {
                    const o = this._data.style;
                    t.strokeStyle = o.lollipop.strokeStyle, t.lineWidth = i, (0, r.setLineStyle)(t, n.LINESTYLE_SOLID), (0, r.createCircle)(t, e.x, e.y, l), t.stroke()
                }
                _drawFilledCircle(t, e, i, l) {
                    t.fillStyle = l, (0, r.createCircle)(t, e.x, e.y, i), t.fill()
                }
                constructor(t, e, i) {
                    this._matrix = new DOMMatrixReadOnly, this._data = t, this._hittest = e, this._textWidthCache = i
                }
            }

            function d(t, e, i, l) {
                try {
                    t.save(), t.fillStyle = l.fillColor, t.fill(function(t, e) {
                        const i = new Path2D;
                        return i.addPath(t, e), i
                    }(e, i), l.fillRule)
                } finally {
                    t.restore()
                }
            }
        },
        167436(t, e, i) {
            i.d(e, {
                VerticalLineRenderer: () => p
            });
            var l = i(826408),
                o = i(710136),
                s = i(167319),
                n = i(856057),
                r = i(497504),
                a = i(681914),
                h = i(847715);
            class p extends h.BitmapCoordinatesPaneRenderer {
                setData(t) {
                    this._data = t
                }
                setHitTest(t) {
                    this._hitTest = t
                }
                hitTest(t) {
                    if (null === this._data || null === this._hitTest) return null;
                    const e = (0, r.interactionTolerance)().line,
                        i = Math.abs(t.x - this._data.x) <= e + this._data.linewidth / 2,
                        l = void 0 === this._data.top || this._data.top - t.y <= e,
                        o = void 0 === this._data.bottom || t.y - this._data.bottom <= e;
                    return i && l && o ? this._hitTest : null
                }
                _isEmpty() {
                    return null === this._data || this._data.linewidth <= 0
                }
                _drawImpl(t) {
                    const e = (0, l.ensureNotNull)(this._data),
                        {
                            context: i,
                            horizontalPixelRatio: o,
                            verticalPixelRatio: s,
                            mediaSize: r
                        } = t;
                    if (e.x < -e.linewidth / 2 || e.x > r.width + e.linewidth / 2) return;
                    i.lineCap = "butt", i.strokeStyle = e.color, i.lineWidth = Math.max(1, Math.floor(e.linewidth * o)), void 0 !== e.linestyle && (0, n.setLineStyle)(i, e.linestyle);
                    const h = void 0 !== e.top ? Math.max(e.top, 0) : 0,
                        p = void 0 !== e.bottom ? Math.min(e.bottom, r.height) : r.height,
                        d = Math.round(e.x * o),
                        c = Math.floor(h * s),
                        u = Math.ceil(p * s),
                        _ = e.excludeBoundaries;
                    void 0 !== _ && (0, a.addExclusionAreaByScope)(t, _), (0, n.drawVerticalLine)(i, d, c, u)
                }
                constructor(...t) {
                    super(...t), this._data = null, this._hitTest = new o.HitTestResult(s.HitTarget.MovePoint)
                }
            }
        },
        28633(t) {
            t.exports = JSON.parse('{"light":"#F23645","dark":"#F23645"}')
        }
    }
]);