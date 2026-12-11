"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [66866, 91668], {
        994648(e, t, i) {
            i.d(t, {
                LocationToYMixin: () => a
            });
            var n = i(826408),
                r = i(708718),
                o = i(555318),
                s = i(230487);
            class a {
                _locationToY(e, t, i = 0) {
                    let a;
                    switch (e) {
                        case o.MarkLocation.AboveBar:
                            a = s.SeriesPlotIndex.High;
                            break;
                        case o.MarkLocation.BelowBar:
                            a = s.SeriesPlotIndex.Low
                    }
                    const l = this._provider.firstValue();
                    if (null === l) return 0;
                    i >= 1 && (i -= 1);
                    const d = (0, n.ensureNotNull)(this._provider.priceScale()),
                        h = [];
                    for (let e = -i; e <= i; e++) {
                        const i = this._provider.series().bars().valueAt(t + e);
                        if (null !== i) {
                            const e = i[a];
                            if (null == e) continue;
                            h.push(d.priceToCoordinate(e, l))
                        }
                    }
                    switch (e) {
                        case o.MarkLocation.AboveBar:
                            return (0, r.min)(h) - 15;
                        case o.MarkLocation.BelowBar:
                            return (0, r.max)(h) + 15
                    }
                }
            }
        },
        253018(e, t, i) {
            i.d(t, {
                ParallelChannelRenderer: () => x
            });
            var n = i(737371),
                r = i(826408),
                o = i(745400),
                s = i(431172),
                a = i(152145),
                l = i(249891),
                d = i(585503),
                h = i(710136),
                c = i(167319),
                u = i(497504),
                p = i(856057),
                f = i(697471),
                g = i(681914),
                _ = i(847715);
            class x extends _.BitmapCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e, this._backgroundPolygon = null, this._clippedLines.clear()
                }
                hitTest(e, t) {
                    if (null === this._data) return null;
                    const {
                        line1: i,
                        line2: n,
                        middleLine: r
                    } = this._data, s = t.mediaSize, l = (0, u.interactionTolerance)().line;
                    for (const t of [i, n, r]) {
                        if (!t) continue;
                        const i = this._getClippedLine(t, this._data, s);
                        if (i) {
                            if ((0, a.distanceToSegment)(i.points[0], i.points[1], e).distance <= l) return this._hittestResult
                        }
                    }
                    if (this._data.hittestOnBackground && this._data.fillBackground) {
                        const t = this._getBackgroundPolygon(this._data, s);
                        if (t.length > 0 && (0, o.pointInPolygon)(e, t)) return this._backHittestResult
                    }
                    return null
                }
                _isEmpty() {
                    return null === this._data
                }
                _drawImpl(e) {
                    const t = (0, r.ensureNotNull)(this._data),
                        {
                            line1: i,
                            line2: n,
                            middleLine: o,
                            skipLines: s,
                            skipTopLine: a,
                            fillBackground: l,
                            backColor: d
                        } = t,
                        h = e.context;
                    if (h.lineCap = "round", l && n) {
                        const i = this._getBackgroundPolygon(t, e.mediaSize);
                        if (i.length > 0) {
                            h.beginPath(); {
                                const t = i[0].x * e.horizontalPixelRatio,
                                    n = i[0].y * e.verticalPixelRatio;
                                h.moveTo(t, n)
                            }
                            for (let t = 1; t < i.length; t++) {
                                const n = i[t].x * e.horizontalPixelRatio,
                                    r = i[t].y * e.verticalPixelRatio;
                                h.lineTo(n, r)
                            }
                            h.fillStyle = d, h.fill()
                        }
                    }
                    void 0 !== t.excludeBoundaries && (h.save(), (0, g.addExclusionArea)(h, e, t.excludeBoundaries)), s || this._drawLine(e, i, t), s || a || !n || this._drawLine(e, n, t), o && !t.skipLines && this._drawLine(e, o, t), void 0 !== t.excludeBoundaries && h.restore()
                }
                _drawLine(e, t, i) {
                    const n = this._getClippedLine(t, i, e.mediaSize);
                    if (!n) return;
                    const r = e.context;
                    r.strokeStyle = n.color, r.lineWidth = r.lineWidth = Math.max(1, Math.floor(n.lineWidth * e.horizontalPixelRatio)), r.lineCap = n.lineStyle === d.LINESTYLE_SOLID ? "round" : "butt", (0, p.setLineStyle)(r, n.lineStyle), r.strokeStyle = n.color;
                    const [o, s] = n.points, a = o.x * e.horizontalPixelRatio, l = o.y * e.verticalPixelRatio, h = s.x * e.horizontalPixelRatio, c = s.y * e.verticalPixelRatio;
                    (0, p.drawPixelPerfectLine)(r, a, l, h, c)
                }
                _getClippedLine(e, t, i) {
                    let r = this._clippedLines.get(e);
                    if (void 0 === r) {
                        const {
                            lineWidth: o,
                            lineStyle: s,
                            points: [a, l]
                        } = e;
                        let d = !1,
                            h = !1;
                        a.x !== l.x && ({
                            extendLeft: d,
                            extendRight: h
                        } = t);
                        const c = (0,
                            f.intersectLineWithViewport)(a, l, d, h, i.width, i.height, (0, n.default)((0, p.computeDashPattern)(o, s)));
                        r = null == c ? null : { ...e,
                            points: c
                        }, this._clippedLines.set(e, r)
                    }
                    return r
                }
                _getBackgroundPolygon(e, t) {
                    return this._backgroundPolygon || (this._backgroundPolygon = this._getBackgroundPolygonImpl(e, t) ? ? []), this._backgroundPolygon
                }
                _getBackgroundPolygonImpl(e, t) {
                    if (void 0 === e.line2) return null;
                    const [i, n] = e.line1.points, [r, o] = e.line2.points;
                    if (![i, n, r, o].every(e => e.isFinite())) return null;
                    if ((0, s.equalPoints)(i, n) || (0, s.equalPoints)(r, o) || (0, s.equalPoints)(n, o) || (0, s.equalPoints)(r, i) || (0, a.distanceToLine)(i, n, r).distance < 1e-6 || (0, a.distanceToLine)(i, n, o).distance < 1e-6) return null;
                    if (t.width <= 0 || t.height <= 0) return null;
                    let l = [new s.Point(0, 0), new s.Point(t.width, 0), new s.Point(t.width, t.height), new s.Point(0, t.height)];
                    return l = v(l, i, n, o), e.extendRight || (l = v(l, n, o, r)), l = v(l, o, r, i), e.extendLeft || (l = v(l, r, i, n)), l
                }
                constructor(e, t) {
                    super(), this._data = null, this._backgroundPolygon = null, this._clippedLines = new Map, this._hittestResult = e || new h.HitTestResult(c.HitTarget.MovePoint), this._backHittestResult = t || new h.HitTestResult(c.HitTarget.MovePointBackground)
                }
            }

            function v(e, t, i, n) {
                return null !== e ? (0, l.intersectPolygonAndHalfplane)(e, (0, s.halfplaneThroughPoint)((0, s.lineThroughPoints)(t, i), n)) : null
            }
        },
        693035(e, t, i) {
            i.d(t, {
                PolygonRenderer: () => _
            });
            var n = i(826408),
                r = i(745400),
                o = i(152145),
                s = i(640741),
                a = i(370294),
                l = i(710136),
                d = i(167319),
                h = i(486770),
                c = i(754184),
                u = i(497504),
                p = i(856057),
                f = i(585503),
                g = i(553497);
            class _ extends c.MediaCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e, this._points = e.points
                }
                hitTest(e) {
                    if (null === this._data || this._data.disableInteractions) return null;
                    const t = Math.max((0, u.interactionTolerance)().line, Math.ceil(this._data.linewidth / 2)),
                        i = this._points.length;
                    if (1 === i) {
                        return (0, r.pointInCircle)(e, this._points[0], t) ? this._hittest : null
                    }
                    for (let n = 1; n < i; n++) {
                        const i = this._points[n - 1],
                            r = this._points[n];
                        if ((0, o.distanceToSegment)(i, r, e).distance <= t) return this._hittest
                    }
                    if (this._data.filled && this._data.fillBackground && i > 0) {
                        const n = this._points[0],
                            r = this._points[i - 1];
                        if ((0, o.distanceToSegment)(n, r, e).distance <= t) return this._hittest
                    }
                    return this._data.filled && this._data.fillBackground && (0, r.pointInPolygon)(e, this._data.points) ? this._backHittest : null
                }
                _isEmpty() {
                    return null === this._data || 0 === this._points.length
                }
                _drawImpl(e) {
                    const t = (0, n.ensureNotNull)(this._data),
                        i = e.context,
                        r = this._points.length,
                        o = i.globalAlpha;
                    try {
                        if (void 0 !== t.globalAlpha && (i.globalAlpha = t.globalAlpha), 1 === r) return void this._drawPoint(i, this._points[0], t.linewidth / 2, t.color);
                        i.beginPath();
                        const e = t.linestyle === f.LINESTYLE_SOLID ? "round" : "butt",
                            n = t.linecap ? ? e;
                        i.lineCap = n, i.strokeStyle = t.color, i.lineWidth = t.linewidth, i.lineJoin = t.linejoin ? ? "round", (0, p.setLineStyle)(i, t.linestyle);
                        const o = this._points[0];
                        i.moveTo(o.x, o.y);
                        for (const e of this._points) i.lineTo(e.x, e.y);
                        if (t.filled && t.fillBackground && (i.fillStyle = (0, h.generateColor)(t.backcolor, t.transparency), i.fill()), t.filled && !t.skipClosePath && i.closePath(), r > 1) {
                            if (t.leftend === a.LineEnd.Arrow) {
                                const e = this._correctArrowPoints(this._points[1], this._points[0], i.lineWidth, n);
                                (0, s.drawArrow)(e[0], e[1], i, i.lineWidth, g.dpr1PixelRatioInfo)
                            }
                            if (t.rightend === a.LineEnd.Arrow) {
                                const e = this._correctArrowPoints(this._points[r - 2], this._points[r - 1], i.lineWidth, n);
                                (0, s.drawArrow)(e[0], e[1], i, i.lineWidth, g.dpr1PixelRatioInfo)
                            }
                        }
                        t.linewidth > 0 && i.stroke()
                    } finally {
                        i.globalAlpha = o
                    }
                }
                _drawPoint(e, t, i, n) {
                    0 !== i && (e.beginPath(), e.fillStyle = n, e.arc(t.x, t.y, i, 0, 2 * Math.PI, !0), e.fill(), e.closePath())
                }
                _correctArrowPoints(e, t, i, n) {
                    const r = t.subtract(e),
                        o = r.length();
                    if ("butt" === n || o < 1) return [e, t];
                    const s = o + i / 2;
                    return [e, r.scaled(s / o).add(e)]
                }
                constructor(e) {
                    super(), this._data = null, this._backHittest = new l.HitTestResult(d.HitTarget.MovePointBackground), this._points = [], this._hittest = e ? ? new l.HitTestResult(d.HitTarget.MovePoint)
                }
            }
        },
        601554(e, t, i) {
            i.d(t, {
                calculateFontSize: () => h,
                getPreparedTextMeasurements: () => l
            });
            var n = i(826408),
                r = i(85701),
                o = i(962611),
                s = i(998176),
                a = i(903919);

            function l(e, t, i, n) {
                if (e.size) return e;
                for (let r = n.minAllowedFontSize; r <= n.maxAllowedFontSize; r++) {
                    const s = i.get(r) ? ? new o.TextWidthCache;
                    i.set(r, s), e.set(r, d(t, r, s, n.maxSymbols))
                }
                return e
            }

            function d(e, t, i, n) {
                e.font = (0, r.makeFont)(t, s.CHART_FONT_FAMILY_WV.value());
                const o = new Map;
                for (let t = 1; t <= n; t++) o.set(t, i.measureText(e, new Array(t + 1).join("0")));
                const a = i.yMidCorrection(e, "0"),
                    l = i.getMetrics(e, "0");
                return {
                    widths: o,
                    actualFontHeight: l.fontBoundingBoxDescent + l.fontBoundingBoxAscent,
                    yCorrection: a
                }
            }

            function h(e, t, i, r, o, s) {
                const d = l(o, i, r, s),
                    {
                        maxAllowedFontSize: h,
                        minAllowedFontSize: c,
                        fontSizeCoeff: u,
                        horzCellMinMargin: p,
                        horzCellMarginsCoeff: f
                    } = s;
                let g = h;
                const _ = e => c + e;
                for (const i of e) {
                    if (!g) break;
                    const {
                        box: e,
                        label: r
                    } = i, o = Math.floor(e.max.x - e.min.x) / t.horizontalPixelRatio, s = (e.max.y - e.min.y) / t.verticalPixelRatio, l = Math.round(s * u);
                    if (l < c) {
                        g = 0;
                        break
                    }
                    g > l && (g = l);
                    const h = _((0, a.lowerboundExt)(_, r, (e, t) => {
                        var i, r;
                        return (i = e, r = t, (0, n.ensureDefined)(d.get(i) ? .widths.get(r.length))) < o - Math.max(p, 2 * f * _(e))
                    }, 0, g - c + 1));
                    if (h < g + 1 && (g = h - 1), g < c) {
                        g = 0;
                        break
                    }
                }
                return g ? {
                    fontSize: g,
                    yMidCorrection: (x = g, (0, n.ensureDefined)(d.get(x) ? .yCorrection))
                } : null;
                var x
            }
        },
        167436(e, t, i) {
            i.d(t, {
                VerticalLineRenderer: () => h
            });
            var n = i(826408),
                r = i(710136),
                o = i(167319),
                s = i(856057),
                a = i(497504),
                l = i(681914),
                d = i(847715);
            class h extends d.BitmapCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e
                }
                setHitTest(e) {
                    this._hitTest = e
                }
                hitTest(e) {
                    if (null === this._data || null === this._hitTest) return null;
                    const t = (0, a.interactionTolerance)().line,
                        i = Math.abs(e.x - this._data.x) <= t + this._data.linewidth / 2,
                        n = void 0 === this._data.top || this._data.top - e.y <= t,
                        r = void 0 === this._data.bottom || e.y - this._data.bottom <= t;
                    return i && n && r ? this._hitTest : null
                }
                _isEmpty() {
                    return null === this._data || this._data.linewidth <= 0
                }
                _drawImpl(e) {
                    const t = (0, n.ensureNotNull)(this._data),
                        {
                            context: i,
                            horizontalPixelRatio: r,
                            verticalPixelRatio: o,
                            mediaSize: a
                        } = e;
                    if (t.x < -t.linewidth / 2 || t.x > a.width + t.linewidth / 2) return;
                    i.lineCap = "butt", i.strokeStyle = t.color, i.lineWidth = Math.max(1, Math.floor(t.linewidth * r)), void 0 !== t.linestyle && (0, s.setLineStyle)(i, t.linestyle);
                    const d = void 0 !== t.top ? Math.max(t.top, 0) : 0,
                        h = void 0 !== t.bottom ? Math.min(t.bottom, a.height) : a.height,
                        c = Math.round(t.x * r),
                        u = Math.floor(d * o),
                        p = Math.ceil(h * o),
                        f = t.excludeBoundaries;
                    void 0 !== f && (0, l.addExclusionAreaByScope)(e, f), (0, s.drawVerticalLine)(i, c, u, p)
                }
                constructor(...e) {
                    super(...e), this._data = null, this._hitTest = new r.HitTestResult(o.HitTarget.MovePoint)
                }
            }
        },
        3146(e, t, i) {
            i.r(t), i.d(t, {
                BackgroundPaneView: () => d
            });
            var n = i(826408),
                r = i(346016),
                o = i(681914),
                s = i(486770);
            class a {
                hitTest(e) {
                    return null
                }
                draw(e, t) {}
                drawBackground(e, t) {
                    const i = this._data,
                        n = (0, s.generateColor)(this._data.color, this._data.transparency),
                        r = Math.round(i.x1 * t.horizontalPixelRatio),
                        a = Math.round(i.x2 * t.verticalPixelRatio);
                    (0, o.fillRect)(e, r, 0, a - r, t.bitmapSize.height, n)
                }
                constructor(e) {
                    this._data = e
                }
            }
            var l = i(994836);
            class d {
                update(e) {
                    e.type !== l.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new r.CompositeRenderer;
                    for (const t of this._data) e.append(new a(t));
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().backgrounds();
                    if (0 === i.size) return;
                    const r = t.visibleBarsStrictRange();
                    if (null === r) return;
                    const o = r.firstBar(),
                        s = r.lastBar(),
                        a = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().backgrounds);
                    i.forEach((e, i) => {
                        const r = a.childs()[i] ? .childs();
                        if (!r ? .visible.value()) return;
                        let l, d;
                        e.forEach(e => {
                            const i = null !== e.start ? e.start : (0, n.ensureNotNull)(t.points().range().value()).firstIndex,
                                a = e.stop;
                            if (a < o || s < i) return;
                            let h = t.barBorders(i).left;
                            const c = t.barBorders(a).right;
                            d === i - 1 && (h = l || h), l = c, d = a, h < 0 && c < 0 || h > t.width() && c > t.width() || this._data.push({
                                x1: h,
                                x2: c,
                                color: r.color.value(),
                                transparency: r.transparency.value()
                            })
                        })
                    })
                }
                constructor(e, t, i) {
                    this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._data = []
                }
            }
        },
        924149(e, t, i) {
            i.r(t), i.d(t, {
                DwgBoxPaneView: () => D,
                getDwgBoxDrawPattern: () => M
            });
            var n = i(826408),
                r = i(431172),
                o = function(e) {
                    return e.Solid = "sol", e.Dotted = "dot", e.Dashed = "dsh", e.LeftArrow = "al", e.RightArrow = "ar", e.BothArrow = "ab", e
                }({}),
                s = i(193004),
                a = i(776701),
                l = i(802888),
                d = i(962611),
                h = i(82652),
                c = i(123166),
                u = i(745400),
                p = i(497504),
                f = i(710136),
                g = i(167319),
                _ = i(856057),
                x = i(888772),
                v = i(406099);

            function w(e, t) {
                const i = e.style.extendLeft ? 0 : e.leftTop.x,
                    n = e.style.extendRight ? t : e.rightBottom.x;
                return (0, r.box)((0, r.point)(i, e.leftTop.y), (0, r.point)(n, e.rightBottom.y))
            }
            class m {
                setData(e) {
                    this._locs = e
                }
                draw(e, t) {
                    if (null === this._locs) return;
                    const {
                        horizontalPixelRatio: i,
                        verticalPixelRatio: r,
                        bitmapSize: o
                    } = t;
                    e.lineCap = "butt";
                    const s = Math.max(1, Math.floor(i));
                    this._locs.forEach(a => {
                        const {
                            backgroundColor: l,
                            borderColor: d,
                            extendLeft: h,
                            extendRight: c,
                            borderWidth: u,
                            dashPattern: f,
                            text: g
                        } = a.style, x = 0 === u ? 0 : (0, p.roundToMax)(u * i), w = h ? -x : Math.round(a.leftTop.x * i), m = Math.round(a.leftTop.y * r), y = c ? o.width + x : Math.round(a.rightBottom.x * i), b = Math.round(a.rightBottom.y * r);
                        if ((0, _.fillRectWithBorder)({
                                context: e,
                                ...t
                            }, w, m, y, b, s, void 0 === l ? void 0 : {
                                color: l
                            }, void 0 === d || 0 === u ? void 0 : {
                                color: d,
                                borderWidth: x,
                                borderMode: "center",
                                dashPattern: f
                            }), g) {
                            let o = !1;
                            const s = Math.abs(a.rightBottom.x - a.leftTop.x),
                                l = Math.abs(a.rightBottom.y - a.leftTop.y),
                                d = Math.min(a.rightBottom.x, a.leftTop.x),
                                h = Math.min(a.rightBottom.y, a.leftTop.y);
                            "auto" !== g.fontSizeMode && "auto" !== g.wordWrap || (e.save(), e.beginPath(), e.rect(d * i, h * r, s * i, l * r), e.clip(), o = !0);
                            const c = {
                                    textSizeMode: g.fontSizeMode,
                                    fontSize: g.fontSize
                                },
                                u = {
                                    horizontalTextAlignment: g.horizontalTextAlignment,
                                    verticalTextAlignment: g.verticalTextAlignment,
                                    text: g.text,
                                    textColor: g.textColor,
                                    sizeOptions: c,
                                    fontType: a.style.fontType,
                                    textFormatting: g.textFormatting
                                },
                                p = (0, v.textBoxData)(d, h, s, l, u);
                            p.wordWrapWidth = "auto" === g.wordWrap ? Math.max(1, s - (0, n.ensureDefined)(p.fontSize) / 6) : void 0, this._textRenderer.setData(p), this._textRenderer.draw(e, t), o && e.restore()
                        }
                    })
                }
                hitTest(e, t) {
                    if (null === this._locs) return null;
                    for (const i of this._locs)
                        if ((0, u.pointInBox)(e, w(i, t.mediaSize.width))) return new f.HitTestResult(g.HitTarget.Regular);
                    return null
                }
                constructor(e) {
                    this._locs = null, this._textRenderer = new x.TextRenderer, this._locs = e ? ? null
                }
            }
            var y = i(967934);
            class b extends y.AbstractMapContainer {
                get(e) {
                    const t = this._keysForData(e);
                    if (null === t) return null;
                    const [i, n, r] = t, o = (0, y.getDefault2)(this._map, i, n, new Map);
                    let s = o.get(r);
                    return void 0 !== s || (this._size >= this._maxSize ? this._deleteFirstKey() : ++this._size, this._keysQueue.push(t), s = this._createValueItem(e), o.set(r, s)), s
                }
                _deleteFirstKey() {
                    const e = (0, n.ensureDefined)(this._keysQueue.shift()),
                        [t, i, r] = e,
                        o = (0, n.ensureDefined)(this._map.get(t)),
                        s = (0, n.ensureDefined)(o.get(i));
                    s.delete(r), 0 === s.size && o.delete(i), 0 === o.size && this._map.delete(t)
                }
                constructor(e) {
                    super(), this._maxSize = e, this._keysQueue = []
                }
            }
            var T = i(998176);
            const C = () => ({
                bold: !1,
                italic: !1,
                font: T.CHART_FONT_FAMILY_WV.value()
            });
            class P extends b {
                _keysForData(e) {
                    return [e.lines.join("\n"), e.boxWidth, e.boxHeight]
                }
                _createValueItem(e) {
                    return (0, v.calculateFontSizeForBox)(this._measureContext, this._fontOptions, e.lines, e.boxWidth, e.boxHeight)
                }
                constructor(e, t = C()) {
                    super(e), this._fontOptions = t, this._measureCanvas = document.createElement("canvas"), this._measureContext = (0, n.ensureNotNull)(this._measureCanvas.getContext("2d"))
                }
            }
            var R = i(114566),
                S = i(994836);
            const L = new Map([
                [o.Solid, []],
                [o.Dashed, [5, 6]],
                [o.Dotted, [1, 2]]
            ]);

            function M(e) {
                const t = L.get(e);
                if (void 0 === t) throw new Error(`Unsupported box style: ${e}`);
                return t
            }
            class D {
                update(e) {
                    e.type !== S.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer(e) {
                    return this._invalidated && (this._invalidated = !1, this._updateRenderer(e)), this._renderer
                }
                _updateRenderer(e) {
                    this._renderer.setData(null);
                    const t = this._graphicsProvider.priceScale(this._forceOverlay),
                        i = this._model.timeScale();
                    if (!t || t.isEmpty() || i.isEmpty()) return;
                    const o = this._graphicsProvider.graphics().dwgboxes();
                    if (0 === o.size) return;
                    if (null === i.visibleBarsStrictRange()) return;
                    const a = this._graphicsProvider.properties().childs().palettes.childs(),
                        l = this._graphicsProvider.metaInfo().isRGB;
                    if (!l && (void 0 === a || void 0 === a.palette_common)) return;
                    const d = l ? void 0 : (0,
                            n.ensureDefined)(a.palette_common).childs().colors.childs(),
                        c = this._graphicsProvider.firstValue(void 0, this._forceOverlay);
                    if (null === c) return;
                    const u = {
                            x1: 0,
                            y1: 0,
                            x2: 0,
                            y2: 0,
                            extend: s.DwgExtend.None
                        },
                        p = [],
                        f = (0, n.ensureDefined)(this._graphicsProvider.properties().childs().graphics.childs().dwgboxes),
                        {
                            mediaSize: {
                                width: g,
                                height: _
                            }
                        } = e;
                    o.forEach((e, o) => {
                        if (!(0, n.ensureDefined)(f.childs()[o]).childs().visible.value()) return;
                        const a = e.get(this._forceOverlay);
                        a ? .forEach(e => {
                            if (null === e.backgroundColorIndex && null === e.borderColorIndex) return;
                            let o, a, f;
                            if (l ? (o = null === e.backgroundColorIndex ? void 0 : this._rgbaFromInteger(e.backgroundColorIndex), a = null === e.borderColorIndex ? void 0 : this._rgbaFromInteger(e.borderColorIndex), f = null === e.textColorIndex ? void 0 : this._rgbaFromInteger(e.textColorIndex)) : (o = null !== e.backgroundColorIndex ? (0, n.ensureDefined)(d)[e.backgroundColorIndex].childs().color.value() : void 0, a = null !== e.borderColorIndex ? (0, n.ensureDefined)(d)[e.borderColorIndex].childs().color.value() : void 0, f = null !== e.textColorIndex ? (0, n.ensureDefined)(d)[e.textColorIndex].childs().color.value() : void 0), void 0 === o && void 0 === a) return;
                            const x = (0, h.convertPointsToScreenDimension)(e.left, e.top, e.right, e.bottom, e.extend, t, i, g, c, u);
                            if (null === x) return;
                            const {
                                x1: v,
                                x2: w,
                                y1: m,
                                y2: y,
                                extend: b
                            } = x, T = Math.min(v, w), C = Math.max(v, w), P = Math.min(m, y), R = Math.max(m, y), S = {
                                borderWidth: e.borderWidth,
                                borderColor: a,
                                backgroundColor: o,
                                dashPattern: M(e.borderStyle),
                                extendLeft: (0, h.isExtendInSameDirection)(b, s.DwgExtend.Left),
                                extendRight: (0, h.isExtendInSameDirection)(b, s.DwgExtend.Right),
                                text: this._getTextStyleData(e, f, C - T, R - P),
                                fontType: e.fontType
                            }, L = {
                                leftTop: new r.Point(Math.min(T, C), P),
                                rightBottom: new r.Point(Math.max(T, C), R),
                                style: S
                            }, D = L.rightBottom.x < -L.style.borderWidth && !L.style.extendRight, B = L.leftTop.x > g + L.style.borderWidth && !L.style.extendLeft, z = L.rightBottom.y < -L.style.borderWidth, A = L.leftTop.y > _ + L.style.borderWidth;
                            D || B || z || A || p.push(L)
                        })
                    }), this._renderer.setData(p)
                }
                _getTextStyleData(e, t, i, r) {
                    const o = e.fontSize,
                        s = e.text && t ? {
                            text: e.text,
                            wordWrap: e.wordWrap,
                            textColor: t,
                            horizontalTextAlignment: e.horizontalTextAlignment,
                            verticalTextAlignment: e.verticalTextAlignment,
                            textFormatting: e.textFormatting
                        } : void 0;
                    if (s && void 0 !== o) {
                        const t = s;
                        if (o === a.PlotSymbolSize.Auto || 0 === o) {
                            const o = {
                                lines: (0, R.wordWrap)((0, n.ensureDefined)(e.text), "", this._textWidthCache, !0, void 0).map(e => e.text),
                                boxWidth: i,
                                boxHeight: r
                            };
                            t.fontSizeMode = "auto";
                            const s = `${e.fontType??"default"}-${e.textFormatting}`;
                            let a;
                            if (this._cache.has(s)) a = (0, n.ensureDefined)(this._cache.get(s));
                            else {
                                const {
                                    bold: t,
                                    italic: i
                                } = (0, c.convertDwgTextFormattingToObject)(e.textFormatting), n = e.fontType ? T.CHART_MONOSPACE_FONT_FAMILY : C().font;
                                a = new P(5e3, {
                                    bold: t,
                                    italic: i,
                                    font: n
                                }), this._cache.set(s, a)
                            }
                            t.fontSize = (0, n.ensureNotNull)(a.get(o))
                        } else t.fontSizeMode = "fixed", t.fontSize = o;
                        return t
                    }
                }
                constructor(e, t, i, n) {
                    this._invalidated = !0, this._renderer = new m, this._rgbaFromInteger = (0, l.rgbaFromIntegerCached)(), this._textWidthCache = new d.TextWidthCache, this._cache = new Map, this._graphicsProvider = e, this._model = t, this._forceOverlay = i
                }
            }
        },
        750706(e, t, i) {
            i.r(t), i.d(t, {
                DwgLabelPaneView: () => E
            });
            var n = i(826408),
                r = i(820742),
                o = i(802888),
                s = i(346016),
                a = i(230487),
                l = i(666182),
                d = i(236264),
                h = i(514887),
                c = i(175791),
                u = i(913883),
                p = i(166865),
                f = i(138605),
                g = i(431172),
                _ = i(800067);
            class x extends _.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center,
                        i = e.center + e.shapeWidth,
                        n = e.y - e.shapeHeight + e.vertOffset,
                        r = e.y + e.vertOffset,
                        o = new g.Point(t, n),
                        s = new g.Point(i, r);
                    return (0, g.box)(o, s)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = this._lineWidth(e) % 2 ? .5 : 0, s = this._getArrowSize(t), a = Math.round(t.center * n) + o, l = Math.round((t.y + t.vertOffset) * r) + o, d = Math.round((t.center + s) * n) + o, h = Math.round((t.y + t.vertOffset - s) * r) + o, c = Math.round((t.y + t.vertOffset - 2 * s) * r) + o;
                    i.moveTo(d, h), i.lineTo(a, l), i.lineTo(d, c);
                    const u = Math.round((t.y + t.vertOffset - t.shapeHeight - s) * r) + o,
                        p = Math.round((t.center + t.shapeWidth + s) * n) + o;
                    this._drawCorner(e, d, u, _.CornerVectorsClockwise.leftUp), this._drawCorner(e, p, u, _.CornerVectorsClockwise.rightUp), this._drawCorner(e, p, h, _.CornerVectorsClockwise.rightDown), i.lineTo(d, h)
                }
                _getArrowSize(e) {
                    return e.stepX / Math.sqrt(2)
                }
                _getHorizontalTextOffset(e) {
                    return e.shapeWidth / 2 + this._getArrowSize(e)
                }
                _getVerticalTextOffset(e) {
                    return -e.shapeHeight / 2 - this._getArrowSize(e)
                }
            }
            class v extends _.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center,
                        i = e.center + e.shapeWidth,
                        n = e.y + e.vertOffset,
                        r = e.y + e.shapeHeight + e.vertOffset,
                        o = new g.Point(t, n),
                        s = new g.Point(i, r);
                    return (0, g.box)(o, s)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = this._lineWidth(e) % 2 ? .5 : 0, s = this._getArrowSize(t), a = Math.round(t.center * n) + o, l = Math.round((t.y + t.vertOffset) * r) + o, d = Math.round((t.center + s) * n) + o, h = Math.round((t.y + t.vertOffset + 2 * s) * r) + o, c = Math.round((t.y + t.vertOffset + s) * r) + o, u = Math.round((t.center + t.shapeWidth + s) * n) + o, p = Math.round((t.y + t.vertOffset + t.shapeHeight + s) * r) + o;
                    i.moveTo(d, h), i.lineTo(a, l), i.lineTo(d, c), this._drawCorner(e, u, c, _.CornerVectorsClockwise.rightUp), this._drawCorner(e, u, p, _.CornerVectorsClockwise.rightDown), this._drawCorner(e, d, p, _.CornerVectorsClockwise.leftDown), i.lineTo(d, h)
                }
                _getArrowSize(e) {
                    return e.stepX / Math.sqrt(2)
                }
                _getHorizontalTextOffset(e) {
                    return e.shapeWidth / 2 + this._getArrowSize(e)
                }
                _getVerticalTextOffset(e) {
                    return e.shapeHeight / 2 + this._getArrowSize(e)
                }
            }
            class w extends _.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center - e.shapeWidth,
                        i = e.center,
                        n = e.y - e.shapeHeight + e.vertOffset,
                        r = e.y + e.vertOffset,
                        o = new g.Point(t, n),
                        s = new g.Point(i, r);
                    return (0, g.box)(o, s)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = this._lineWidth(e) % 2 ? .5 : 0, s = this._getArrowSize(t), a = Math.round(t.center * n) + o, l = Math.round((t.y + t.vertOffset) * r) + o, d = Math.round((t.center - s) * n) + o, h = Math.round((t.y + t.vertOffset - 2 * s) * r) + o, c = Math.round((t.y + t.vertOffset - s) * r) + o, u = Math.round((t.center - t.shapeWidth - s) * n) + o, p = Math.round((t.y + t.vertOffset - t.shapeHeight - s) * r) + o;
                    i.moveTo(d, h), i.lineTo(a, l), i.lineTo(d, c), this._drawCorner(e, u, c, _.CornerVectorsClockwise.leftDown),
                        this._drawCorner(e, u, p, _.CornerVectorsClockwise.leftUp), this._drawCorner(e, d, p, _.CornerVectorsClockwise.rightUp), i.lineTo(d, h)
                }
                _getArrowSize(e) {
                    return e.stepX / Math.sqrt(2)
                }
                _getVerticalTextOffset(e) {
                    return -e.shapeHeight / 2 - this._getArrowSize(e)
                }
                _getHorizontalTextOffset(e) {
                    return -e.shapeWidth / 2 - this._getArrowSize(e)
                }
            }
            class m extends _.PaneRendererLabelBase {
                _calcBoundingBox(e) {
                    const t = e.center - e.shapeWidth,
                        i = e.center,
                        n = e.y + e.vertOffset,
                        r = e.y + e.shapeHeight + e.vertOffset,
                        o = new g.Point(t, n),
                        s = new g.Point(i, r);
                    return (0, g.box)(o, s)
                }
                _drawItemShape(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e, o = this._lineWidth(e) % 2 ? .5 : 0, s = this._getArrowSize(t), a = Math.round(t.center * n) + o, l = Math.round((t.y + t.vertOffset) * r) + o, d = Math.round((t.center - s) * n) + o, h = Math.round((t.y + t.vertOffset + s) * r) + o, c = Math.round((t.y + t.vertOffset + 2 * s) * r) + o, u = Math.round((t.center - t.shapeWidth - s) * n) + o, p = Math.round((t.y + t.vertOffset + t.shapeHeight + s) * r) + o;
                    i.moveTo(d, h), i.lineTo(a, l), i.lineTo(d, c), this._drawCorner(e, d, p, _.CornerVectorsClockwise.rightDown), this._drawCorner(e, u, p, _.CornerVectorsClockwise.leftDown), this._drawCorner(e, u, h, _.CornerVectorsClockwise.leftUp), i.lineTo(d, h)
                }
                _getArrowSize(e) {
                    return e.stepX / Math.sqrt(2)
                }
                _getHorizontalTextOffset(e) {
                    return -e.shapeWidth / 2 - this._getArrowSize(e)
                }
                _getVerticalTextOffset(e) {
                    return e.shapeHeight / 2 + this._getArrowSize(e)
                }
            }
            var y = i(845478),
                b = i(141064),
                T = i(370294),
                C = i(384157);
            class P extends C.PaneRendererAbstractFillStrokeShape {
                setItems(e, t) {
                    this._setBaseData(e, t);
                    for (const e of this._items) 0 === e.vertOffset && (e.textVertOffset = 0)
                }
                _drawItemText(e, t) {
                    const i = this._getTextCache(t);
                    if (null === i) return;
                    const n = t.center,
                        r = t.y + t.textVertOffset,
                        o = t.style ? .textColor || this._textColor,
                        s = t.vertOffset,
                        a = {
                            style: {
                                fillStyle: o
                            },
                            location: {
                                x: n,
                                y: r,
                                horzAlign: T.HorizontalAlign.Center,
                                vertAlign: s > 0 ? T.VerticalAlign.Top : T.VerticalAlign.Bottom
                            }
                        };
                    i.paintTo(e, a)
                }
                _calcBoundingBox(e) {
                    const t = e.vertOffset,
                        i = this._getTextCache(e);
                    if (!i) return;
                    const n = i.textImageWidth,
                        r = i.textImageHeight,
                        o = n / 2,
                        s = e.y + e.textVertOffset,
                        a = t > 0 ? 0 : -r,
                        l = t > 0 ? r : 0,
                        d = new g.Point(e.center - o, s + a),
                        h = new g.Point(e.center + o, s + l);
                    return (0, g.box)(d, h)
                }
            }
            class R extends f.PaneRendererLabelCenter {
                _drawItemText(e, t) {
                    const i = this._getTextCache(t);
                    if (null === i) return;
                    const r = t.textHorizOffset || 0,
                        o = t.center + r,
                        s = t.vertOffset,
                        a = t.y + s + t.textVertOffset,
                        l = t.style ? .textColor || this._textColor,
                        d = t.style ? .borderColor || this._borderColor,
                        h = {
                            style: {
                                fillStyle: (0, n.ensureDefined)(l),
                                strokeStyle: d,
                                lineWidth: 4
                            },
                            location: {
                                x: o,
                                y: a,
                                horzAlign: T.HorizontalAlign.Center,
                                vertAlign: T.VerticalAlign.Middle
                            }
                        };
                    i.paintTo(e, h)
                }
                _drawItemShape(e, t) {}
            }
            var S = i(994836),
                L = i(268372),
                M = i(437228),
                D = i(979266),
                B = i(486282),
                z = i(998176),
                A = i(114689),
                I = i(123166);
            const H = {
                [r.DwgLabelTextAlign.Left]: D.TextAlign.Left,
                [r.DwgLabelTextAlign.Center]: D.TextAlign.Center,
                [r.DwgLabelTextAlign.Right]: D.TextAlign.Right
            };

            function k(e, t, i) {
                switch (function(e) {
                    if (e.length < 2) return 0;
                    let t = Math.abs(e[0].center - e[1].center);
                    for (let i = 2; i < Math.min(5, e.length); ++i) t = Math.max(t, Math.abs(e[i - 1].center - e[i].center));
                    return t < 30 ? 2 : t < 60 ? 1 : 0
                }(e)) {
                    case 0:
                        return e;
                    case 1:
                        const n = e.length;
                        return e.filter((e, r) => (t - i + (n - r)) % 2 == 0);
                    case 2:
                        return []
                }
            }
            class E {
                update(e) {
                    e.type !== S.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    return this._invalidated && (this._invalidated = !1, this._updateViewInternal(this._model.timeScale().barSpacing())), this._renderer
                }
                _shiftLabels() {
                    if (!this._isFundamental) return !1;
                    const e = this._graphicsProvider.metaInfo();
                    if (1 !== e.plots.length) return !1;
                    const t = this._graphicsProvider.properties().childs().styles.childs()[e.plots[0].id].childs().plottype.value();
                    return t === L.LineStudyPlotStyle.StepLine || t === L.LineStudyPlotStyle.StepLineWithDiamonds
                }
                _updateViewInternal(e) {
                    this._renderer.clear();
                    const t = this._graphicsProvider.priceScale(this._forceOverlay),
                        i = this._model.timeScale();
                    if (!t || t.isEmpty() || i.isEmpty()) return;
                    const o = this._graphicsProvider.graphics().dwglabels(),
                        s = i.visibleBarsStrictRange(),
                        a = this._graphicsProvider.firstValue(void 0, this._forceOverlay);
                    if (0 === o.size || null === s || null === a) return;
                    const l = s.firstBar(),
                        d = s.lastBar(),
                        h = Math.round(e * B.DwgLabelPaneViewConstants.AUTO_SIZE_MULT);
                    let c = null;
                    const u = [],
                        p = (0, n.ensureDefined)(this._graphicsProvider.properties().childs().graphics.childs().dwglabels);
                    o.forEach((e, i) => {
                        if (!(0, n.ensureDefined)(p.childs()[i]).childs().visible.value()) return;
                        const r = e.get(this._forceOverlay);
                        if (!r) return;
                        const o = r.size;
                        let s = -1;
                        r.forEach(e => {
                            s += 1;
                            const i = e.x;
                            if (i < l || d < i) return;
                            let r, p;
                            if (this._graphicsProvider.metaInfo().isRGB) r = null === e.colorIndex ? void 0 : this._rgbaFromInteger(e.colorIndex), p = null === e.textColorIndex ? void 0 : this._rgbaFromInteger(e.textColorIndex);
                            else {
                                const t = this._graphicsProvider.properties().childs().palettes.childs();
                                if (void 0 === t || void 0 === t.palette_common) return;
                                const i = t.palette_common.childs(),
                                    n = null === e.colorIndex ? null : i.colors.childs()[e.colorIndex],
                                    o = null === e.textColorIndex ? null : i.colors.childs()[e.textColorIndex];
                                if (void 0 === n || void 0 === o) return;
                                r = null === n ? void 0 : n.childs().color.value(), p = null === o ? void 0 : o.childs().color.value()
                            }
                            if (void 0 === r && void 0 === p) return;
                            const f = e.size,
                                g = e.style,
                                _ = (0, B.calculateLabelHeight)(B.DwgLabelPaneViewConstants.NORMAL_SIZE, f, h),
                                x = this._getInvertedYloc(e.yloc, t.isInverted()),
                                v = void 0 === p ? "" : e.text,
                                w = H[e.textAlign],
                                m = e.tooltip,
                                y = "monospace" === e.fontType ? z.CHART_MONOSPACE_FONT_FAMILY : z.CHART_FONT_FAMILY_WV.value(),
                                {
                                    bold: b,
                                    italic: T
                                } = (0, I.convertDwgTextFormattingToObject)(e.textFormatting),
                                C = _ * B.DwgLabelPaneViewConstants.FONT_SIZE_MULT,
                                P = Math.round(.16666666666666666 * C),
                                R = v.length ? (0, n.ensureNotNull)(this._textCache.get({
                                    text: v,
                                    bold: b,
                                    italic: T,
                                    font: y,
                                    fontSize: C,
                                    lineSpacing: P,
                                    align: w
                                })).textImageHeight : 0,
                                S = this._getLocationData({
                                    index: i,
                                    price: e.y,
                                    yloc: x,
                                    size: _,
                                    style: g,
                                    firstValue: a,
                                    hideShape: void 0 === r || "n" === g,
                                    textHeight: R
                                }),
                                L = {
                                    center: this._shiftLabels() ? S.right : S.center,
                                    left: NaN,
                                    right: NaN,
                                    timePointIndex: NaN,
                                    y: S.y0,
                                    width: S.shapeWidth,
                                    height: S.shapeHeight,
                                    vertOffset: S.vertOffset,
                                    text: v,
                                    fontSize: S.fontSize,
                                    font: y,
                                    bold: b,
                                    italic: T,
                                    style: {
                                        color: r,
                                        borderColor: r,
                                        textColor: p
                                    },
                                    textAlign: w,
                                    lineSpacing: P,
                                    tooltip: m
                                };
                            let M;
                            S.style !== c ? (M = {
                                items: [],
                                allItemsIncludingInvisibleSize: o,
                                endVisibleItemIndex: s,
                                style: S.style
                            }, u.push(M), c = S.style) : M = u[u.length - 1], M.items.push(L), M.endVisibleItemIndex = s
                        })
                    }), u.forEach(t => {
                        let i = t.items;
                        if (this._isFundamental) switch (t.style) {
                            case r.DwgLabelStyle.LabelUp:
                            case r.DwgLabelStyle.LabelDown:
                            case r.DwgLabelStyle.LabelLeft:
                            case r.DwgLabelStyle.LabelRight:
                            case r.DwgLabelStyle.LabelCenter:
                            case r.DwgLabelStyle.LabelLeftUp:
                            case r.DwgLabelStyle.LabelLeftDown:
                            case r.DwgLabelStyle.LabelRightUp:
                            case r.DwgLabelStyle.LabelRightDown:
                            case r.DwgLabelStyle.TextOutline:
                                i = k(i, t.allItemsIncludingInvisibleSize, t.endVisibleItemIndex)
                        }
                        const o = new((0, n.ensureDefined)(this._rendererTypeByStyle.get(t.style)))({
                            items: i,
                            barSpacing: e
                        }, {
                            textCache: this._textCache,
                            skipRenderingOptimizations: !0
                        });
                        this._renderer.append(o)
                    })
                }
                _getLocationData(e) {
                    const t = B.DwgLabelPaneViewConstants,
                        i = e.size * t.FONT_SIZE_MULT,
                        n = this._model.timeScale(),
                        o = this._graphicsProvider.priceScale(this._forceOverlay);
                    let s = NaN;
                    if (e.yloc === r.DwgLabelYloc.Price || e.yloc === r.DwgLabelYloc.Auto) s = o.priceToCoordinate(e.price, e.firstValue);
                    else {
                        const t = e.yloc === r.DwgLabelYloc.AboveBar ? a.SeriesPlotIndex.High : a.SeriesPlotIndex.Low,
                            i = this._graphicsProvider.series().bars().valueAt(e.index);
                        if (null !== i) {
                            const n = i[t];
                            null != n && (s = o.priceToCoordinate(n, e.firstValue))
                        }
                    }
                    const l = e.size * t.SHAPE_WIDTH_MULT,
                        d = e.size * t.SHAPE_HEIGHT_MULT,
                        h = e.hideShape ? .5 * d : (e.style === r.DwgLabelStyle.TextOutline ? 1.1 : 1.2) * d,
                        c = h * this._getYLocSign(e.yloc, s, o.height(), h, e.textHeight);
                    return { ...n.barBorders(e.index),
                        y0: s,
                        shapeWidth: l,
                        shapeHeight: d,
                        vertOffset: c,
                        fontSize: i,
                        style: e.style
                    }
                }
                _getYLocSign(e, t, i, n, o) {
                    switch (e) {
                        case r.DwgLabelYloc.Price:
                            return 0;
                        case r.DwgLabelYloc.AboveBar:
                            return -1;
                        case r.DwgLabelYloc.BelowBar:
                            return 1;
                        case r.DwgLabelYloc.Auto:
                            return i < 130 ? t > .5 * i ? -1 : 1 : -Math.sign(t - i + n + 2 * o)
                    }
                }
                _getInvertedYloc(e, t) {
                    if (t) {
                        if (e === r.DwgLabelYloc.AboveBar) return r.DwgLabelYloc.BelowBar;
                        if (e === r.DwgLabelYloc.BelowBar) return r.DwgLabelYloc.AboveBar
                    }
                    return e
                }
                constructor(e, t, i, n) {
                    this._rendererTypeByStyle = new Map([
                            [r.DwgLabelStyle.Arrowdown, d.PaneRendererArrowDown],
                            [r.DwgLabelStyle.Arrowup, d.PaneRendererArrowUp],
                            [r.DwgLabelStyle.Circle, h.PaneRendererCircleShape],
                            [r.DwgLabelStyle.Cross, c.PaneRendererCrossShape],
                            [r.DwgLabelStyle.Diamond, u.PaneRendererDiamond],
                            [r.DwgLabelStyle.Flag, p.PaneRendererFlagShape],
                            [r.DwgLabelStyle.LabelDown, f.PaneRendererLabelDown],
                            [r.DwgLabelStyle.LabelUp, f.PaneRendererLabelUp],
                            [r.DwgLabelStyle.LabelLeft, f.PaneRendererLabelLeft],
                            [r.DwgLabelStyle.LabelRight, f.PaneRendererLabelRight],
                            [r.DwgLabelStyle.LabelCenter, f.PaneRendererLabelCenter],
                            [r.DwgLabelStyle.LabelLeftUp, v],
                            [r.DwgLabelStyle.LabelLeftDown, x],
                            [r.DwgLabelStyle.LabelRightUp, m],
                            [r.DwgLabelStyle.LabelRightDown, w],
                            [r.DwgLabelStyle.Square, y.PaneRendererSquare],
                            [r.DwgLabelStyle.Triangleup, l.PaneRendererTriangleApexUp],
                            [r.DwgLabelStyle.Triangledown, l.PaneRendererTriangleApexDown],
                            [r.DwgLabelStyle.Xcross, b.PaneRendererXCross],
                            [r.DwgLabelStyle.None, P],
                            [r.DwgLabelStyle.TextOutline, R]
                        ]), this._invalidated = !0, this._rgbaFromInteger = (0, o.rgbaFromIntegerCached)(),
                        this._graphicsProvider = e, this._model = t, this._renderer = new s.CompositeRenderer, this._textCache = new M.TextImageCachesContainer(5e3), this._isFundamental = (0, A.isFundamentalStudyMetaInfo)(e.metaInfo()), this._forceOverlay = i
                }
            }
        },
        198919(e, t, i) {
            i.r(t), i.d(t, {
                DwgLineFillPaneView: () => _
            });
            var n = i(826408),
                r = i(431172),
                o = i(193004),
                s = i(802888),
                a = i(82652),
                l = i(346016),
                d = i(693035),
                h = i(710136),
                c = i(167319),
                u = i(994836);
            const p = {
                    x1: 0,
                    y1: 0,
                    x2: 0,
                    y2: 0,
                    extend: o.DwgExtend.None
                },
                f = {
                    x1: 0,
                    y1: 0,
                    x2: 0,
                    y2: 0,
                    extend: o.DwgExtend.None
                };

            function g(e, t, i, n) {
                const o = t.subtract(e).normalized();
                if (Math.abs(o.x) > Math.abs(o.y)) {
                    const t = (i - e.x) / o.x;
                    return new r.Point(e.addScaled(o, t).x, e.addScaled(o, t).y)
                } {
                    const t = (n - e.y) / o.y;
                    return new r.Point(e.addScaled(o, t).x, e.addScaled(o, t).y)
                }
            }
            class _ {
                update(e) {
                    e.type !== u.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new l.CompositeRenderer;
                    for (const t of this._data) {
                        const i = new d.PolygonRenderer(this._hitTestResult);
                        i.setData(t), e.append(i)
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.properties().childs().palettes,
                        t = this._provider.metaInfo().isRGB;
                    if ((void 0 === e || void 0 === e.childs().palette_common) && !t) return;
                    const i = t ? void 0 : (0, n.ensureDefined)(e.childs().palette_common).childs(),
                        s = this._provider.priceScale(this._forceOverlay),
                        l = this._model.timeScale();
                    if (!s || s.isEmpty() || l.isEmpty()) return;
                    if (null === l.visibleBarsStrictRange()) return;
                    const d = this._provider.firstValue(void 0, this._forceOverlay);
                    if (null === d) return;
                    const h = this._provider.graphics().dwglines(),
                        c = this._provider.graphics().dwglinefills();
                    if (0 === c.size || 0 === h.size) return;
                    const u = new Map;
                    h.forEach(e => {
                        const t = e.get(this._forceOverlay);
                        t ? .forEach(e => {
                            u.set(e.id, e)
                        })
                    });
                    const _ = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().dwglinefills);
                    c.forEach((e, h) => {
                        (0, n.ensureDefined)(_.childs()[h]).childs().visible.value() && e.forEach(e => {
                            const h = u.get(e.line1),
                                c = u.get(e.line2);
                            if (h && c) {
                                const u = function(e, t, i, n, s) {
                                    const l = n.width(),
                                        d = (0, a.convertPointsToScreenDimension)(e.x1, e.y1, e.x2, e.y2, e.extend, i, n, l, s, p),
                                        h = (0, a.convertPointsToScreenDimension)(t.x1, t.y1, t.x2, t.y2, t.extend, i, n, l, s, f);
                                    if (null === d || null === h) return null;
                                    let c = new r.Point(d.x1, d.y1),
                                        u = new r.Point(d.x2, d.y2),
                                        _ = new r.Point(h.x1, h.y1),
                                        x = new r.Point(h.x2, h.y2);
                                    if ((0, r.equalPoints)(c, u) || (0, r.equalPoints)(_, x)) return [c, u, x, _];
                                    const v = (0, a.isExtendInSameDirection)(d.extend, o.DwgExtend.Left),
                                        w = (0, a.isExtendInSameDirection)(d.extend, o.DwgExtend.Right),
                                        m = (0, a.isExtendInSameDirection)(h.extend, o.DwgExtend.Left),
                                        y = (0, a.isExtendInSameDirection)(h.extend, o.DwgExtend.Right),
                                        b = v && m,
                                        T = w && y,
                                        C = i.height(),
                                        P = -l,
                                        R = 2 * l,
                                        S = -C,
                                        L = 2 * C;
                                    let M = P,
                                        D = R;
                                    c.x > u.x && (M = R, D = P);
                                    let B = S,
                                        z = L;
                                    c.y > u.y && (B = L, z = S);
                                    let A = P,
                                        I = R;
                                    _.x > x.x && (A = R, I = P);
                                    let H = S,
                                        k = L;
                                    return _.y > x.y && (H = L, k = S), (b || null === e.x1 && v) && (c = g(u, c, M, B)), (b || null === t.x1 && m) && (_ = g(x, _, A, H)), (T || null === e.x2 && w) && (u = g(c, u, D, z)), (T || null === t.x2 && y) && (x = g(_, x, I, k)), [c, u, x, _]
                                }(h, c, s, l, d);
                                if (null !== u) {
                                    let r;
                                    if (t) r = this._rgbaFromInteger(e.colorIndex);
                                    else {
                                        const t = (0, n.ensureDefined)(i).colors.childs()[e.colorIndex];
                                        r = t ? t.childs().color.value() : "transparent"
                                    }
                                    this._data.push({
                                        points: u,
                                        fillBackground: !0,
                                        filled: !0,
                                        backcolor: r,
                                        color: r,
                                        linewidth: 0,
                                        linestyle: 0
                                    })
                                }
                            }
                        })
                    })
                }
                constructor(e, t, i, n) {
                    this._data = [], this._invalidated = !0, this._rgbaFromInteger = (0, s.rgbaFromIntegerCached)(), this._provider = e, this._model = t, this._forceOverlay = i, this._hitTestResult = void 0 !== n ? new h.HitTestResult(c.HitTarget.Custom, n) : new h.HitTestResult(c.HitTarget.Regular)
                }
            }
        },
        276523(e, t, i) {
            i.r(t), i.d(t, {
                DwgLinePaneView: () => y
            });
            var n = i(826408),
                r = i(431172),
                o = i(193004),
                s = i(802888),
                a = i(82652),
                l = i(152145),
                d = function(e) {
                    return e.Solid = "sol", e.Dotted = "dot", e.Dashed = "dsh", e.LeftArrow = "al", e.RightArrow = "ar", e.BothArrow = "ab", e
                }({}),
                h = i(710136),
                c = i(167319),
                u = i(847715),
                p = i(497504);
            const f = {
                    [d.Solid]: {
                        dashPattern: [],
                        dashPatternSize: 0,
                        drawLeftArrow: !1,
                        drawRightArrow: !1
                    },
                    [d.Dashed]: {
                        dashPattern: [5, 6],
                        dashPatternSize: 11,
                        drawLeftArrow: !1,
                        drawRightArrow: !1
                    },
                    [d.Dotted]: {
                        dashPattern: [1, 2],
                        dashPatternSize: 3,
                        drawLeftArrow: !1,
                        drawRightArrow: !1
                    },
                    [d.LeftArrow]: {
                        dashPattern: [],
                        dashPatternSize: 0,
                        drawLeftArrow: !0,
                        drawRightArrow: !1
                    },
                    [d.RightArrow]: {
                        dashPattern: [],
                        dashPatternSize: 0,
                        drawLeftArrow: !1,
                        drawRightArrow: !0
                    },
                    [d.BothArrow]: {
                        dashPattern: [],
                        dashPatternSize: 0,
                        drawLeftArrow: !0,
                        drawRightArrow: !0
                    }
                },
                g = new Map;

            function _(e, t) {
                let i = g.get(e);
                void 0 === i && (i = new Map, g.set(e, i));
                let n = i.get(t);
                return void 0 === n && (n = e.map(e => e * t), i.set(t, n)), n
            }

            function x(e, t, i, n) {
                if (i.subtract(t).length() < 1) return;
                const r = (0, p.getArrowPoints)(t, i, n, !0);
                for (const t of r) {
                    const i = t[0].x,
                        n = t[0].y,
                        r = t[1].x,
                        o = t[1].y;
                    e.moveTo(i, n), e.lineTo(r, o)
                }
            }
            class v extends u.BitmapCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e
                }
                hitTest(e) {
                    if (null === this._data) return null;
                    const t = (0, p.interactionTolerance)().line,
                        {
                            items: i,
                            itemCount: n
                        } = this._data;
                    let r = 0;
                    for (const o of i) {
                        if (r === n) break;
                        const i = Math.max(t, o.width / 2);
                        if ((0, l.distanceToSegment)(o.extP1, o.extP2, e).distance <= i) return new h.HitTestResult(c.HitTarget.Regular);
                        r += 1
                    }
                    return null
                }
                _drawImpl(e) {
                    if (null === this._data) return;
                    const t = e.context;
                    t.lineCap = "butt";
                    const {
                        horizontalPixelRatio: i,
                        verticalPixelRatio: n
                    } = e;
                    for (const [e, o] of this._data.itemsByColor) {
                        let s;
                        t.strokeStyle = e;
                        for (const e of o) {
                            const o = f[e.style],
                                a = _(o.dashPattern, e.width * i),
                                l = (0, p.roundToMax)(e.width * i);
                            void 0 !== s && s.lineWidth === e.width && s.pattern === a || (void 0 !== s ? (t.stroke(), s.lineWidth = e.width, s.pattern = a) : s = {
                                lineWidth: e.width,
                                pattern: a
                            }, t.beginPath(), t.lineWidth = l, t.setLineDash(a));
                            const d = l % 2 && Math.abs(e.extP1.y - e.extP2.y) > 1e-8 ? .5 : 0,
                                h = l % 2 && Math.abs(e.extP1.x - e.extP2.x) > 1e-8 ? .5 : 0,
                                c = (0, r.point)(Math.round(e.p1.x * i) + d, Math.round(e.p1.y * n) + h),
                                u = (0, r.point)(Math.round(e.p2.x * i) + d, Math.round(e.p2.y * n) + h),
                                g = Math.round(e.extP1.x * i) + d,
                                v = Math.round(e.extP1.y * n) + h,
                                w = Math.round(e.extP2.x * i) + d,
                                m = Math.round(e.extP2.y * n) + h;
                            t.moveTo(g, v), t.lineTo(w, m);
                            const y = e.width * i;
                            o.drawLeftArrow && x(t, u, c, y), o.drawRightArrow && x(t, c, u, y)
                        }
                        void 0 !== s && t.stroke()
                    }
                }
                constructor(e) {
                    super(), this._data = e ? ? null
                }
            }
            var w = i(697471),
                m = i(994836);
            class y {
                update(e) {
                    e.type !== m.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer(e) {
                    return this._invalidated && (this._invalidated = !1, this._updateRenderer(e)), this._renderer
                }
                _updateRenderer(e) {
                    this._renderer.setData(null);
                    const t = this._graphicsProvider.priceScale(this._forceOverlay),
                        i = this._model.timeScale();
                    if (!t || t.isEmpty() || i.isEmpty()) return;
                    const s = this._graphicsProvider.graphics().dwglines();
                    if (0 === s.size) return;
                    if (null === i.visibleBarsStrictRange()) return;
                    const l = this._graphicsProvider.firstValue(void 0, this._forceOverlay);
                    if (null === l) return;
                    const d = {
                            x1: 0,
                            y1: 0,
                            x2: 0,
                            y2: 0,
                            extend: o.DwgExtend.None
                        },
                        h = new Map;
                    let c = 0;
                    const u = (0, n.ensureDefined)(this._graphicsProvider.properties().childs().graphics.childs().dwglines),
                        {
                            mediaSize: {
                                width: p,
                                height: g
                            }
                        } = e;
                    for (const [e, _] of s) {
                        if (!(0, n.ensureDefined)(u.childs()[e]).childs().visible.value()) continue;
                        const s = _.get(this._forceOverlay);
                        if (s)
                            for (const e of s) {
                                if (null === e.colorIndex) continue;
                                let n;
                                if (this._graphicsProvider.metaInfo().isRGB) n = this._rgbaFromInteger(e.colorIndex);
                                else {
                                    const t = this._graphicsProvider.properties().childs().palettes;
                                    if (void 0 === t || void 0 === t.childs().palette_common) continue;
                                    n = t.childs().palette_common.childs().colors.childs()[e.colorIndex].childs().color.value()
                                }
                                if (void 0 === n) continue;
                                const s = (0, a.convertPointsToScreenDimension)(e.x1, e.y1, e.x2, e.y2, e.extend, t, i, p, l, d);
                                if (null === s) continue;
                                const {
                                    x1: u,
                                    x2: _,
                                    y1: x,
                                    y2: v,
                                    extend: m
                                } = s, y = m === o.DwgExtend.Both || m === o.DwgExtend.Left, b = m === o.DwgExtend.Both || m === o.DwgExtend.Right, T = new r.Point(u, x), C = new r.Point(_, v), P = (0, w.intersectLineWithViewport)(T, C, y, b, p, g, f[e.style].dashPatternSize * e.width);
                                if (null === P) continue;
                                let R;
                                this._locationDataCache.length > c ? (R = this._locationDataCache[c], R.p1 = T, R.p2 = C, R.extP1 = P[0], R.extP2 = P[1], R.width = e.width > 0 ? e.width : 1, R.style = e.style) : (R = {
                                    p1: T,
                                    p2: C,
                                    extP1: P[0],
                                    extP2: P[1],
                                    width: e.width > 0 ? e.width : 1,
                                    style: e.style
                                }, this._locationDataCache.push(R));
                                let S = h.get(n);
                                void 0 === S && (S = [], h.set(n, S)), S.push(R), c += 1
                            }
                    }
                    this._renderer.setData({
                        items: this._locationDataCache,
                        itemCount: c,
                        itemsByColor: h
                    })
                }
                constructor(e, t, i, n) {
                    this._locationDataCache = [], this._invalidated = !0, this._renderer = new v, this._rgbaFromInteger = (0, s.rgbaFromIntegerCached)(), this._graphicsProvider = e, this._model = t, this._forceOverlay = i
                }
            }
        },
        282951(e, t, i) {
            i.r(t), i.d(t, {
                DwgPolylinePaneView: () => L
            });
            var n = i(826408),
                r = i(431172),
                o = function(e) {
                    return e.Solid = "sol", e.Dotted = "dot", e.Dashed = "dsh", e.ArrowLeft = "al", e.ArrowRight = "ar", e.ArrowBoth = "ab", e
                }({}),
                s = i(802888),
                a = i(994836),
                l = i(43410),
                d = i(663046),
                h = i(152145),
                c = i(754184),
                u = i(710136),
                p = i(167319),
                f = i(497504);
            const g = {
                    [o.Solid]: [],
                    [o.Dashed]: [5, 6],
                    [o.Dotted]: [1, 2],
                    [o.ArrowLeft]: [],
                    [o.ArrowRight]: [],
                    [o.ArrowBoth]: []
                },
                _ = (0, d.default)((e, t) => g[e].map(e => e * t), (e, t) => `${e}_${t}`);

            function x(e, t) {
                let i = !0;
                for (const n of t.points) i ? (e.moveTo(n.x, n.y), i = !1) : e.lineTo(n.x, n.y)
            }

            function v(e, t) {
                for (const i of t.bezierCurves) {
                    const [t, n, r, o] = i;
                    e.lineTo(t.x, t.y), e.bezierCurveTo(n.x, n.y, r.x, r.y, o.x, o.y)
                }
            }

            function w(e, t, i, n) {
                if (i.subtract(t).length() < 1) return;
                const r = (0, f.getArrowPoints)(t, i, n, !0);
                for (const t of r) e.moveTo(t[0].x, t[0].y), e.lineTo(t[1].x, t[1].y)
            }
            class m extends c.MediaCoordinatesPaneRenderer {
                setData(e) {
                    this._data = e
                }
                hitTest(e) {
                    if (null === this._data) return null;
                    const t = (0, f.interactionTolerance)().line;
                    for (const i of this._data.items) {
                        const n = Math.max(t, i.width / 2);
                        if (i.curved)
                            for (const t of i.bezierCurves) {
                                const [i, r, o, s] = t;
                                if ((0, l.cubicBezierHitTest)(i, r, o, s, e, n)) return new u.HitTestResult(p.HitTarget.Regular)
                            } else
                                for (let t = 1; t < i.points.length; t += 1) {
                                    const r = i.points[t],
                                        o = i.points[t - 1];
                                    if ((0, h.distanceToSegment)(o, r, e).distance <= n) return new u.HitTestResult(p.HitTarget.Regular)
                                }
                    }
                    return null
                }
                _drawImpl(e) {
                    if (null === this._data) return;
                    const t = e.context;
                    t.lineCap = "butt";
                    for (const e of this._data.items) {
                        t.strokeStyle = e.color;
                        const i = Math.max(1, e.width),
                            n = _(e.style, i);
                        t.lineWidth = i, t.setLineDash(n), t.beginPath(), e.curved ? v(t, e) : x(t, e), e.closed && t.closePath(), e.fillColor && (t.fillStyle = e.fillColor, t.fill()), e.leftArrowPoints && w(t, e.leftArrowPoints[0], e.leftArrowPoints[1], i), e.rightArrowPoints && w(t, e.rightArrowPoints[0], e.rightArrowPoints[1], i), t.stroke()
                    }
                }
                constructor(e) {
                    super(), this._data = e ? ? null
                }
            }
            var y = i(279111);

            function b(e) {
                return e === o.ArrowLeft || e === o.ArrowBoth
            }

            function T(e) {
                return e === o.ArrowRight || e === o.ArrowBoth
            }

            function C(e) {
                return (0, r.point)(e.x, e.y)
            }

            function P(e) {
                return {
                    x: e.x,
                    y: e.y
                }
            }

            function R(e) {
                return e.map(C)
            }

            function S(e) {
                const t = [],
                    i = e.points,
                    n = e.closed,
                    r = i.length,
                    o = n ? r - 1 : r - 2;
                let s = i[r - 1];
                for (let e = 0; e <= o; e += 1) {
                    const a = i[e],
                        l = i[(e + 1) % r],
                        d = i[(e + 2) % r],
                        h = (l.x - s.x) / 3,
                        c = (l.y - s.y) / 3,
                        u = (d.x - a.x) / 3,
                        p = (d.y - a.y) / 3,
                        f = [a, {
                            x: a.x + h,
                            y: a.y + c
                        }, {
                            x: l.x - u,
                            y: l.y - p
                        }, l];
                    n || (0 === e ? (f[1].x = (a.x + f[2].x) / 2, f[1].y = (a.y + f[2].y) / 2) : e === o && (f[2].x = (l.x + f[1].x) / 2, f[2].y = (l.y + f[1].y) / 2)), t.push(f), s = a
                }
                const a = e.style;
                let d, h;
                if (b(a)) {
                    const [e, i, n, r] = R(t[0]);
                    d = [P((0, l.cubicBezierPoint)(e, i, n, r, .1)), P(e)]
                }
                if (T(a)) {
                    const [e, i, r, o] = R(t[t.length - (n ? 2 : 1)]);
                    h = [P((0, l.cubicBezierPoint)(e, i, r, o, .9)), P(o)]
                }
                return {
                    bezierCurvePoints: t,
                    leftArrowPoints: d,
                    rightArrowPoints: h
                }
            }
            class L {
                update(e) {
                    e.type !== a.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    return this._invalidated && (this._invalidated = !1, this._updateRenderer()), this._renderer
                }
                _updateRenderer() {
                    this._renderer.setData(null);
                    const e = this._graphicsProvider.priceScale(this._forceOverlay),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._graphicsProvider.graphics().dwgpolylines();
                    if (0 === i.size) return;
                    const o = t.visibleBarsStrictRange();
                    if (null === o) return;
                    const s = this._graphicsProvider.firstValue(void 0, this._forceOverlay);
                    if (null === s) return;
                    const a = i => (0, r.point)(t.indexToCoordinate(i.x), e.priceToCoordinate(i.y, s)),
                        l = e => e.map(a),
                        d = (0, n.ensureDefined)(this._graphicsProvider.properties().childs().graphics.childs().dwgpolylines),
                        h = [],
                        c = this._graphicsProvider.metaInfo().isRGB;
                    let u;
                    if (!c) {
                        const e = this._graphicsProvider.properties().childs().palettes;
                        if (void 0 === e || void 0 === e.childs().palette_common) return;
                        u = e.childs().palette_common.childs().colors.childs()
                    }
                    for (const [e, t] of i) {
                        if (!(0,
                                n.ensureDefined)(d.childs()[e]).childs().visible.value()) continue;
                        const i = t.get(this._forceOverlay);
                        if (i)
                            for (const e of i) {
                                if (!(0, y.isDwgPolylineInBarsRange)(e, o)) continue;
                                let t, i;
                                if (c ? (t = this._rgbaFromInteger(e.color), null !== e.fillColor && (i = this._rgbaFromInteger(e.fillColor))) : (t = (0, n.ensureDefined)(u)[e.color].childs().color.value(), null !== e.fillColor && (i = (0, n.ensureDefined)(u)[e.fillColor].childs().color.value())), void 0 !== t)
                                    if (!e.curved || e.points.length < 3) {
                                        const n = e.points.map(a),
                                            r = b(e.style) && n.length > 1 ? [n[1], n[0]] : void 0,
                                            o = T(e.style) && n.length > 1 ? [n[n.length - 2], n[n.length - 1]] : void 0;
                                        h.push({ ...e,
                                            curved: !1,
                                            points: n,
                                            color: t,
                                            fillColor: i,
                                            leftArrowPoints: r,
                                            rightArrowPoints: o
                                        })
                                    } else {
                                        let n = this._curvedLinesDataCache.get(e);
                                        void 0 === n && (n = S(e), this._curvedLinesDataCache.set(e, n));
                                        const r = n.bezierCurvePoints.map(l);
                                        let o, s;
                                        if (n.leftArrowPoints) {
                                            const e = a(n.leftArrowPoints[0]),
                                                t = a(n.leftArrowPoints[1]);
                                            o = [t.add(e.subtract(t).normalized().scaled(10)), t]
                                        }
                                        if (n.rightArrowPoints) {
                                            const e = a(n.rightArrowPoints[0]),
                                                t = a(n.rightArrowPoints[1]);
                                            s = [t.add(e.subtract(t).normalized().scaled(10)), t]
                                        }
                                        h.push({ ...e,
                                            curved: !0,
                                            bezierCurves: r,
                                            leftArrowPoints: o,
                                            rightArrowPoints: s,
                                            color: t,
                                            fillColor: i
                                        })
                                    }
                            }
                    }
                    this._renderer.setData({
                        items: h
                    })
                }
                constructor(e, t, i, n) {
                    this._invalidated = !0, this._renderer = new m, this._curvedLinesDataCache = new WeakMap, this._rgbaFromInteger = (0, s.rgbaFromIntegerCached)(), this._graphicsProvider = e, this._model = t, this._forceOverlay = i
                }
            }
        },
        210647(e, t, i) {
            i.r(t), i.d(t, {
                DwgTablePaneView: () => y
            });
            var n = i(826408),
                r = i(802888),
                o = i(346016),
                s = i(994836),
                a = i(431172),
                l = i(465730),
                d = i(998176),
                h = i(710136),
                c = i(167319),
                u = i(888772),
                p = i(962611),
                f = i(85701),
                g = i(406099),
                _ = i(123166);
            const x = new u.TextRenderer;

            function v(e, t, i, n) {
                const {
                    horizontalPixelRatio: r,
                    verticalPixelRatio: o
                } = n;
                t.cells.forEach(t => {
                    if (t.merged) return;
                    const s = i.cells[t.cell.row][t.cell.column],
                        a = i.position.x + s.offsetX,
                        l = i.position.y + s.offsetY,
                        d = function(e, t, i, n, r) {
                            return (0, g.textBoxData)(e, t, i, n, {
                                horizontalTextAlignment: r.cell.horizontalTextAlignment,
                                verticalTextAlignment: r.cell.verticalTextAlignment,
                                text: r.cell.text,
                                textColor: r.style.textColor,
                                sizeOptions: {
                                    textSizeMode: "fixed",
                                    fontSize: r.cell.fontSize
                                },
                                fontType: r.cell.fontType,
                                textFormatting: r.cell.textFormatting
                            })
                        }(a / r, l / o, s.width / r, s.height / o, t);
                    e.save();
                    const h = new Path2D;
                    h.rect(a, l, s.width, s.height), e.clip(h, "evenodd"), x.setData(d), x.draw(e, n), e.restore()
                })
            }
            class w {
                setData(e) {
                    this._data = e, this._precalculated = null
                }
                draw(e, t) {
                    if (null === this._data) return;
                    const i = this._precalculateData(t),
                        n = this._data;
                    ! function(e, t, i) {
                        e.fillStyle = t.style.backgroundColor, e.fillRect(i.position.x, i.position.y, i.totalWidth, i.totalHeight)
                    }(e, n, i),
                    function(e, t, i) {
                        t.cells.forEach(t => {
                            if (t.merged) return;
                            const n = i.cells[t.cell.row][t.cell.column],
                                r = i.position.x + n.offsetX,
                                o = i.position.y + n.offsetY,
                                s = n.width,
                                a = n.height;
                            e.fillStyle = t.style.backgroundColor, e.fillRect(r, o, s, a)
                        })
                    }(e, n, i), v(e, n, i, t),
                        function(e, t, i, n) {
                            if (t.table.borderWidth > 0) {
                                const r = Math.max(1, Math.round(t.table.borderWidth * n.horizontalPixelRatio)),
                                    o = Math.max(1, Math.round(t.table.borderWidth * n.verticalPixelRatio));
                                e.fillStyle = t.style.borderColor;
                                for (let n = 0; n < t.table.columns; n++)
                                    for (let s = 0; s < t.table.rows; s++) {
                                        const t = i.cells[s][n];
                                        null === t.mergedMainCell && (t.height > 0 && t.endRow < i.lastNonEmptyRowEnd && e.fillRect(i.position.x + t.offsetX, i.position.y + t.offsetY + t.height, t.width + (t.endColumn < i.lastNonEmptyColumnEnd ? r : 0), o), t.width > 0 && t.endColumn < i.lastNonEmptyColumnEnd && e.fillRect(i.position.x + t.offsetX + t.width, i.position.y + t.offsetY, r, t.height))
                                    }
                            }
                        }(e, n, i, t),
                        function(e, t, i, n) {
                            if (t.table.frameWidth > 0) {
                                const r = Math.max(1, Math.round(t.table.frameWidth * n.horizontalPixelRatio)),
                                    o = Math.max(1, Math.round(t.table.frameWidth * n.verticalPixelRatio));
                                e.fillStyle = t.style.frameColor, e.fillRect(i.position.x - r, i.position.y - o, i.totalWidth + 2 * r, o), e.fillRect(i.position.x - r, i.position.y + i.totalHeight, i.totalWidth + 2 * r, o), e.fillRect(i.position.x - r, i.position.y, r, i.totalHeight), e.fillRect(i.position.x + i.totalWidth, i.position.y, r, i.totalHeight)
                            }
                        }(e, n, i, t)
                }
                hitTest(e, t) {
                    if (null === this._data) return null;
                    const i = this._precalculateData(t),
                        n = this._data,
                        {
                            horizontalPixelRatio: r,
                            verticalPixelRatio: o
                        } = t,
                        s = e.x * r,
                        a = e.y * o,
                        l = Math.max(1, n.table.frameWidth * r),
                        d = Math.max(1, n.table.frameWidth * o);
                    if (!(s >= i.position.x - l && s <= i.position.x + i.totalWidth + 2 * l && a >= i.position.y - d && a <= i.position.y + i.totalHeight + 2 * d)) return null;
                    const u = i.cellsWithTooltip.find(e => {
                            const t = i.position.x + e.offsetX,
                                n = i.position.y + e.offsetY;
                            return s >= t && s <= t + e.width && a >= n && a <= n + e.height
                        }),
                        p = void 0 === u ? void 0 : {
                            tooltip: { ...u.tooltip,
                                rect: {
                                    x: (i.position.x + u.offsetX) / r,
                                    y: (i.position.y + u.offsetY) / o,
                                    w: u.width / r,
                                    h: u.height / o
                                }
                            }
                        };
                    return new h.HitTestResult(c.HitTarget.Regular, p)
                }
                _precalculateData(e) {
                    if (null !== this._precalculated) return this._precalculated;
                    const t = (0, n.ensureNotNull)(this._data);
                    let i = -1,
                        r = -1;
                    const o = Array.from({
                            length: t.table.rows
                        }, (e, i) => Array.from({
                            length: t.table.columns
                        }, (e, t) => ({
                            mergedMainCell: null,
                            nextColumnCell: null,
                            nextRowCell: null,
                            startColumn: t,
                            endColumn: t,
                            startRow: i,
                            endRow: i,
                            width: 0,
                            height: 0,
                            offsetX: 0,
                            offsetY: 0,
                            colSpan: -1,
                            rowSpan: -1,
                            merged: !1,
                            empty: !0
                        }))),
                        s = [],
                        {
                            horizontalPixelRatio: l,
                            verticalPixelRatio: d
                        } = e;
                    t.cells.forEach(i => {
                        if (i.merged) {
                            return void(o[i.cell.row][i.cell.column].empty = !1)
                        }
                        const n = Math.ceil(this._cellWidth(e, i, t) * l),
                            r = Math.ceil(this._cellHeight(e, i, t) * d),
                            a = i.cell.row,
                            h = i.cell.row + i.cell.rowSpan - 1,
                            c = i.cell.column,
                            u = i.cell.column + i.cell.colSpan - 1,
                            p = i.cell.colSpan,
                            f = i.cell.rowSpan;
                        let g = null;
                        for (let e = i.cell.row; e < Math.min(i.cell.row + i.cell.rowSpan, t.table.rows); ++e)
                            for (let l = i.cell.column; l < Math.min(i.cell.column + i.cell.colSpan, t.table.columns); ++l) {
                                const t = o[e][l],
                                    d = e !== a || l !== c;
                                d || (g = t, void 0 !== i.cell.tooltip && "" !== i.cell.tooltip && (t.tooltip = {
                                    content: {
                                        type: "text",
                                        data: i.cell.tooltip
                                    }
                                }, s.push(t))), t.mergedMainCell = d ? g : null, t.startRow = a, t.endRow = h, t.startColumn = c, t.endColumn = u, t.width = n, t.height = r, t.colSpan = p, t.rowSpan = f, t.empty = !1
                            }
                    });
                    const h = 0 === t.table.borderWidth ? 0 : Math.max(1, Math.round(t.table.borderWidth * l)),
                        c = 0 === t.table.borderWidth ? 0 : Math.max(1, Math.round(t.table.borderWidth * d)),
                        u = Math.max(1, Math.round(20 * l)),
                        p = Math.max(1, Math.round(5 * d));
                    for (let e = 0; e < t.table.columns; ++e) {
                        let n = [],
                            r = !1,
                            s = !1;
                        for (let a = 0; a < t.table.rows; ++a) {
                            const t = o[a][e];
                            t.empty ? s = !0 : (r = !0, i = e), null === t.mergedMainCell ? (n.forEach(e => e.nextRowCell = t), n = [t]) : n.push(t)
                        }
                        if (r && s)
                            for (let i = 0; i < t.table.rows; ++i) {
                                const t = o[i][e];
                                t.empty && (t.width = u)
                            }
                    }
                    for (let e = 0; e < t.table.rows; ++e) {
                        let i = [],
                            n = !1,
                            s = !1;
                        for (let a = 0; a < t.table.columns; ++a) {
                            const t = o[e][a];
                            t.empty ? s = !0 : (n = !0, r = e), null === t.mergedMainCell ? (i.forEach(e => e.nextColumnCell = t), i = [t]) : i.push(t)
                        }
                        if (n && s)
                            for (let i = 0; i < t.table.columns; ++i) {
                                const t = o[e][i];
                                t.empty && (t.height = p)
                            }
                    }
                    let f = 0,
                        g = 0,
                        _ = 0;
                    for (let e = 0; e < t.table.columns; ++e) {
                        const n = [];
                        let r = !1;
                        for (let i = 0; i < t.table.rows; ++i) {
                            const t = o[i][e];
                            if (t.endColumn === e) {
                                const e = t.mergedMainCell ? ? t;
                                _ = Math.max(_, e.offsetX + e.width), n.push(e), r = r || !e.empty
                            }
                        }
                        for (const e of n) e.width += _ - (e.offsetX + e.width), f = Math.max(f, e.offsetX + e.width);
                        if (n.length > 0) {
                            const n = r && i > e ? h : 0;
                            for (let i = 0; i < t.table.rows; ++i) {
                                const t = o[i][e];
                                null !== t.nextColumnCell && (t.nextColumnCell.offsetX = Math.max(t.nextColumnCell.offsetX, _ + n))
                            }
                        }
                    }
                    let x = 0;
                    for (let e = 0; e < t.table.rows; ++e) {
                        const i = [];
                        let n = !1;
                        for (let r = 0; r < t.table.columns; ++r) {
                            const t = o[e][r];
                            if (t.endRow === e) {
                                const e = t.mergedMainCell ? ? t;
                                x = Math.max(x, e.offsetY + e.height), i.push(e), n = n || !e.empty
                            }
                        }
                        for (const e of i) e.height += x - (e.offsetY + e.height), g = Math.max(g, e.offsetY + e.height);
                        if (i.length > 0) {
                            const i = n && r > e ? c : 0;
                            for (let n = 0; n < t.table.columns; ++n) {
                                const t = o[e][n];
                                null !== t.nextRowCell && (t.nextRowCell.offsetY = Math.max(t.nextRowCell.offsetY, x + i))
                            }
                        }
                    }
                    const v = function(e, t, i, n) {
                        const {
                            horizontalPixelRatio: r,
                            verticalPixelRatio: o,
                            bitmapSize: s
                        } = t, l = Math.round(10 * o), d = Math.round(10 * r);
                        let h = 0;
                        e.table.position.startsWith("top_") ? h = l : e.table.position.startsWith("middle_") ? h = Math.round((s.height - n) / 2) : e.table.position.startsWith("bottom_") && (h = s.height - l - n);
                        let c = 0;
                        return e.table.position.endsWith("left") ? c = d : e.table.position.endsWith("center") ? c = Math.round((s.width - i) / 2) : e.table.position.endsWith("right") && (c = s.width - i - d), new a.Point(c, h)
                    }(t, e, f, g);
                    return this._precalculated = {
                        position: v,
                        totalWidth: f,
                        totalHeight: g,
                        cells: o,
                        cellsWithTooltip: s,
                        lastNonEmptyColumnEnd: i,
                        lastNonEmptyRowEnd: r
                    }, this._precalculated
                }
                _cellWidth(e, t, i) {
                    const r = t.cell.widthInPercentsOfPaneWidth;
                    if (t.merged || "" === t.cell.text && 0 === r) return 0;
                    if (r) {
                        return (e.mediaSize.width - 20) * r / 100
                    }
                    const o = t.cell.text.split("\n"),
                        {
                            bold: s,
                            italic: a
                        } = (0, _.convertDwgTextFormattingToObject)(t.cell.textFormatting),
                        h = t.cell.fontType === l.DwgTableCellFontType.Monospace ? d.CHART_MONOSPACE_FONT_FAMILY : d.CHART_FONT_FAMILY_WV.value(),
                        c = (0, n.ensureDefined)((0, g.getFontSize)(t.cell.fontSize)),
                        u = `${t.cell.fontType??"default"}-${c}-${t.cell.textFormatting}`;
                    let x;
                    this._widthsCaches.has(u) ? x = (0, n.ensureDefined)(this._widthsCaches.get(u)) : (x = new p.TextWidthCache, this._widthsCaches.set(u, x)), this._measureCtx.font = (0,
                        f.makeFont)(c, h, a ? "italic" : void 0, s ? "bold" : void 0);
                    const v = o.map(e => x.measureText(this._measureCtx, e));
                    return Math.max(...v) + 2 * i.table.borderWidth + 2 * c / 3
                }
                _cellHeight(e, t, i) {
                    const r = t.cell.heightInPercentOfPaneHeight;
                    if (t.merged || "" === t.cell.text && 0 === r) return 0;
                    if (r) {
                        return (e.mediaSize.height - 20) * r / 100
                    }
                    const o = t.cell.text.split("\n").length,
                        s = (0, n.ensureDefined)((0, g.getFontSize)(t.cell.fontSize));
                    return s * o + s * (2 / 3) + 2 * i.table.borderWidth
                }
                constructor(e) {
                    this._data = null, this._widthsCaches = new Map, this._precalculated = null, this.setData(e), this._measureCanvas = document.createElement("canvas"), this._measureCtx = (0, n.ensureNotNull)(this._measureCanvas.getContext("2d"))
                }
            }

            function m(e) {
                e.allCells.forEach(t => {
                    if (t.cell.rowSpan > 1 || t.cell.colSpan > 1)
                        for (let i = t.cell.row; i < t.cell.row + t.cell.rowSpan; ++i)
                            for (let n = t.cell.column; n < t.cell.column + t.cell.colSpan; ++n) {
                                const r = e.cellsByRowAndColumn.get(i) ? .get(n);
                                void 0 !== r && r !== t && (r.merged = !0)
                            }
                })
            }
            class y {
                renderer() {
                    this._invalidated && (this._invalidated = !1, this._updateViewInternal());
                    const e = new o.CompositeRenderer;
                    return this._data.forEach((t, i) => {
                        this._renderers.length <= i ? this._renderers.push(new w(t)) : this._renderers[i].setData(t), e.append(this._renderers[i])
                    }), this._renderers.splice(this._data.length), e
                }
                update(e) {
                    e.type !== s.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._source;
                    if (function(e) {
                            return "hasExternalViews" in e
                        }(e) && e.hasExternalViews().value()) return;
                    const t = this._source.properties().childs().palettes.childs(),
                        i = this._source.metaInfo().isRGB;
                    if ((void 0 === t || void 0 === t.palette_common) && !i) return;
                    const r = i ? void 0 : (0, n.ensureDefined)(t.palette_common).childs(),
                        o = this._source.graphics().dwgtables(),
                        s = this._source.graphics().dwgtablecells(),
                        a = new Map;
                    s.forEach((e, t) => {
                        e.forEach(e => {
                            let t, o, s = a.get(e.tableId);
                            if (void 0 === s && (s = {
                                    allCells: [],
                                    cellsByRowAndColumn: new Map
                                }, a.set(e.tableId, s)), i) t = this._rgbaFromInteger(e.backgroundColorIndex), o = this._rgbaFromInteger(e.textColorIndex);
                            else {
                                const i = (0, n.ensureDefined)(r).colors.childs()[e.backgroundColorIndex],
                                    s = (0, n.ensureDefined)(r).colors.childs()[e.textColorIndex];
                                if (!s) return;
                                t = i ? i.childs().color.value() : "transparent", o = s.childs().color.value()
                            }
                            const l = {
                                cell: e,
                                merged: !1,
                                style: {
                                    backgroundColor: t,
                                    textColor: o
                                }
                            };
                            s.allCells.push(l);
                            let d = s.cellsByRowAndColumn.get(e.row);
                            void 0 === d && (d = new Map, s.cellsByRowAndColumn.set(e.row, d)), d.set(e.column, l)
                        })
                    }), a.forEach(m);
                    const l = (0, n.ensureDefined)(this._source.properties().childs().graphics.childs().dwgtables);
                    o.forEach((e, t) => {
                        if ((0, n.ensureDefined)(l.childs()[t]).childs().visible.value()) {
                            const t = e.get(this._forceOverlay);
                            t ? .forEach(e => {
                                let t, o, s;
                                if (i) t = this._rgbaFromInteger(e.backgroundColorIndex), o = this._rgbaFromInteger(e.borderColorIndex), s = this._rgbaFromInteger(e.frameColorIndex);
                                else {
                                    const i = (0, n.ensureDefined)(r).colors.childs()[e.backgroundColorIndex],
                                        a = (0, n.ensureDefined)(r).colors.childs()[e.borderColorIndex],
                                        l = (0, n.ensureDefined)(r).colors.childs()[e.frameColorIndex];
                                    t = i ? i.childs().color.value() : "transparent",
                                        o = a ? a.childs().color.value() : "transparent", s = l ? l.childs().color.value() : "transparent"
                                }
                                this._data.push({
                                    table: e,
                                    style: {
                                        backgroundColor: t,
                                        borderColor: o,
                                        frameColor: s
                                    },
                                    cells: a.get(e.id) ? .allCells ? ? []
                                })
                            })
                        }
                    })
                }
                constructor(e, t, i, n) {
                    this._invalidated = !0, this._data = [], this._renderers = [], this._rgbaFromInteger = (0, r.rgbaFromIntegerCached)(), this._source = e, this._forceOverlay = i
                }
            }
        },
        722071(e, t, i) {
            function n(e, t) {
                if (!t.visible) return null;
                const i = t.index;
                for (const t of e.em().values())
                    for (const e of t)
                        if (e.time === i) return i;
                return null
            }
            i.d(t, {
                highlightedExpiration: () => n
            })
        },
        410496(e, t, i) {
            i.r(t), i.d(t, {
                ExpectedMovePaneView: () => b
            });
            var n = i(346016),
                r = i(431172),
                o = i(152145),
                s = i(856057),
                a = i(150139),
                l = i(847715),
                d = i(497504),
                h = i(43410),
                c = i(192997);

            function u(e, t, i, n) {
                e.beginPath(), e.arc(t, i, n, 0, 2 * Math.PI), e.fill()
            }
            class p extends l.BitmapCoordinatesPaneRenderer {
                hitTest(e, t) {
                    const i = (0, d.interactionTolerance)().line;
                    for (const n of [this._data.topLine, this._data.bottomLine]) {
                        if (null === n || n.points.length < 2) continue;
                        const s = Math.max(i, n.linewidth / 2);
                        for (const [t, i, r, o] of n.segments)
                            if ((0, h.cubicBezierHitTest)(t, i, r, o, e, s)) return this._hitTest;
                        const a = n.points[0];
                        if ((0, o.distanceToSegment)((0, r.point)(a.x, n.closeY), a, e).distance <= s) return this._hitTest;
                        const l = n.points[n.points.length - 1],
                            d = (0, r.point)(Math.max(l.x, t.mediaSize.width), l.y);
                        if ((0, o.distanceToSegment)(l, d, e).distance <= s) return this._hitTest
                    }
                    return null
                }
                _drawImpl(e) {
                    const t = [this._data.bottomLine, this._data.topLine].filter(e => null !== e && e.points.length >= 2);
                    for (const i of t) this._drawFill(e, i);
                    for (const i of t) this._drawLine(e, i)
                }
                _drawFill(e, t) {
                    const {
                        context: i,
                        verticalPixelRatio: n
                    } = e, r = t.closeY * n, o = t.points[t.points.length - 1], s = this._lineEndX(e, t);
                    i.fillStyle = t.backgroundColor, this._addLinePath(e, t), i.lineTo(s, o.y * n), i.lineTo(s, r), i.fill()
                }
                _drawLine(e, t) {
                    if (t.linewidth <= 0) return;
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e;
                    i.lineCap = "butt", i.lineJoin = "round", i.strokeStyle = t.color, i.lineWidth = Math.max(1, Math.floor(t.linewidth * n)), (0, s.setLineStyle)(i, t.linestyle), this._addLinePath(e, t), i.stroke();
                    const o = t.points[t.points.length - 1],
                        l = o.x * n,
                        d = this._lineEndX(e, t);
                    d > l && ((0, s.setLineStyle)(i, a.LineStyle.Dotted), (0, s.drawLine)(i, l, o.y * r, d, o.y * r));
                    const h = c.expirationPointDiameter / 2 * n,
                        p = (e, r, o) => {
                            t.highlightedPoint ? .index === e && (i.fillStyle = t.highlightedPoint.borderColor, u(i, r, o, h + c.highlightedPointBorderWidth * n)), i.fillStyle = t.color, u(i, r, o, h)
                        };
                    for (let e = t.startIsExpiration ? 0 : 1; e < t.points.length; e++) p(e, t.points[e].x * n, t.points[e].y * r)
                }
                _addLinePath(e, t) {
                    const {
                        context: i,
                        horizontalPixelRatio: n,
                        verticalPixelRatio: r
                    } = e;
                    i.beginPath();
                    const o = t.points[0];
                    i.moveTo(o.x * n, t.closeY * r), i.lineTo(o.x * n, o.y * r);
                    for (const [, e, o, s] of t.segments) i.bezierCurveTo(e.x * n, e.y * r, o.x * n, o.y * r, s.x * n, s.y * r)
                }
                _lineEndX(e, t) {
                    const i = t.points[t.points.length - 1];
                    return Math.max(i.x * e.horizontalPixelRatio, e.bitmapSize.width)
                }
                constructor(e, t) {
                    super(), this._data = e, this._hitTest = t
                }
            }
            var f = i(710136),
                g = i(167319),
                _ = i(994836),
                x = i(329690),
                v = i(722071),
                w = i(600801),
                m = i(677772);

            function y(e, t, i, n) {
                return e.visible.value() ? {
                    points: t,
                    segments: (0, m.expectedMoveSegments)(t),
                    closeY: i,
                    startIsExpiration: n,
                    highlightedPoint: null,
                    color: e.color.value(),
                    linewidth: e.width.value(),
                    linestyle: e.style.value(),
                    backgroundColor: e.backgroundColor.value()
                } : null
            }
            class b {
                update(e) {
                    e.type !== _.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = (0, v.highlightedExpiration)(this._provider.graphics(), this._model.crosshairSource()),
                        t = new n.CompositeRenderer;
                    for (const i of this._items) {
                        const n = null === e ? void 0 : i.pointIndexes.get(e),
                            r = void 0 === n ? i.data : {
                                topLine: this._highlightLine(i.data.topLine, n),
                                bottomLine: this._highlightLine(i.data.bottomLine, n)
                            };
                        t.append(new p(r, this._hitTestResult))
                    }
                    return t
                }
                _highlightLine(e, t) {
                    if (null === e) return null;
                    const i = this._provider.priceScale() ? .height() ? ? 0,
                        n = {
                            index: t,
                            borderColor: this._model.backgroundColorAtYPercentFromTop(i > 0 ? e.points[t].y / i : 0)
                        };
                    return { ...e,
                        highlightedPoint: n
                    }
                }
                _updateViewInternal() {
                    this._items = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (null === e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().em();
                    if (0 === i.size) return;
                    const n = (0, x.expectedMoveAnchor)(this._provider);
                    if (null === n) return;
                    const {
                        index: r,
                        close: o
                    } = n, s = this._provider.firstValue();
                    if (null === s) return;
                    const a = this._provider.properties().childs().graphics.childs().em;
                    i.forEach((i, n) => {
                        const l = a ? .childs()[n] ? .childs(),
                            d = l ? .topLine ? .childs(),
                            h = l ? .bottomLine ? .childs();
                        if (void 0 === d || void 0 === h) return;
                        const c = (0, w.expirationsFromLastBar)(i, r);
                        if (0 === c.length) return;
                        const u = (0, m.expectedMoveLinePoints)(t, e, s, r, o, c, 1),
                            p = (0, m.expectedMoveLinePoints)(t, e, s, r, o, c, -1),
                            f = e.priceToCoordinate(o, s),
                            g = c[0].time === r,
                            _ = new Map;
                        c.forEach((e, t) => {
                            _.has(e.time) || _.set(e.time, g ? t : t + 1)
                        }), this._items.push({
                            data: {
                                topLine: y(d, u, f, g),
                                bottomLine: y(h, p, f, g)
                            },
                            pointIndexes: _
                        })
                    })
                }
                constructor(e, t, i) {
                    this._items = [], this._invalidated = !0, this._provider = e, this._model = t, this._hitTestResult = void 0 !== i ? new f.HitTestResult(g.HitTarget.Custom, i) : new f.HitTestResult(g.HitTarget.Regular)
                }
            }
        },
        192997(e, t, i) {
            i.d(t, {
                expirationPointDiameter: () => n,
                expirationPointOuterRadius: () => o,
                highlightedPointBorderWidth: () => r
            });
            const n = 7,
                r = 2,
                o = n / 2 + r
        },
        333399(e, t, i) {
            i.r(t), i.d(t, {
                HHistPaneView: () => h
            });
            var n = i(141182),
                r = i(826408),
                o = i(317446),
                s = i(346016),
                a = i(275801),
                l = i(486770),
                d = i(994836);
            class h {
                setHitTest(e) {
                    this._hhistRenderer.setHitTest(e)
                }
                update(e) {
                    e.type !== d.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new s.CompositeRenderer;
                    return e.append(this._hhistRenderer), e
                }
                _resetRenderersData() {
                    this._rendererData.histograms = [], this._rendererData.styles = {}, this._rendererData.histBoxBgColor = void 0
                }
                _prepareStyles() {
                    const e = (0, r.ensureDefined)(this._provider.graphicsInfo().hhists),
                        t = Object.keys(e),
                        i = (0, r.ensureDefined)(this._provider.properties().childs().graphics.childs().hhists),
                        n = this._provider.properties().child("inputs") ? .child("volume") ? .value() === o.HHistVolumeMode.Delta;
                    for (const o of t) {
                        const t = (0,
                                r.ensureDefined)(i.childs()[o]).childs(),
                            s = (0, r.ensureDefined)(e[o]);
                        if (n) this._rendererData.styles[o + "UpDominate"] = {
                            colors: c(t.colors[0].value(), t.transparencies[0].value()),
                            visible: t.visible.value(),
                            percentWidth: t.percentWidth.value(),
                            location: s.location,
                            direction: t.direction.value(),
                            showValues: t.showValues.value(),
                            addToTotalValue: !1,
                            valuesColor: t.valuesColor.value()
                        }, this._rendererData.styles[o + "DownDominate"] = {
                            colors: c(t.colors[1].value(), t.transparencies[1].value()),
                            visible: t.visible.value(),
                            percentWidth: t.percentWidth.value(),
                            location: s.location,
                            direction: t.direction.value(),
                            showValues: t.showValues.value(),
                            addToTotalValue: !1,
                            valuesColor: t.valuesColor.value()
                        };
                        else {
                            const e = (0, l.generateColor)(t.colors[0].value(), t.transparencies[0].value()),
                                i = t.colors[1] ? (0, l.generateColor)(t.colors[1].value(), t.transparencies[1].value()) : e;
                            this._rendererData.styles[o] = {
                                colors: [e, i],
                                visible: t.visible.value(),
                                percentWidth: t.percentWidth.value(),
                                location: s.location,
                                direction: t.direction.value(),
                                showValues: t.showValues.value(),
                                addToTotalValue: !0,
                                valuesColor: t.valuesColor.value()
                            }
                        }
                    }
                    if (this._histBoxBgStyle) {
                        const e = this._histBoxBgStyle.childs();
                        this._rendererData.histBoxBgColor = (0, l.generateColor)(e.color.value(), e.transparency.value())
                    }
                }
                _updateViewInternal() {
                    this._resetRenderersData();
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    if (null === this._provider.firstValue()) return;
                    const i = this._provider.graphics().hhistsByTimePointIndex();
                    if (0 === i.size) return;
                    const n = t.visibleBarsStrictRange();
                    if (null === n) return;
                    const o = n.firstBar(),
                        s = n.lastBar();
                    this._prepareStyles(), (0, r.ensureDefined)(i).forEach(i => {
                        let n = 1 / 0,
                            r = -1 / 0;
                        for (const e of i) {
                            const t = this._hhistFirstBarTime(e);
                            if (null === t) return;
                            n = Math.min(n, t), r = Math.max(r, e.lastBarTime)
                        }!this._alwaysVisible && (r < o || n > s) || this._updateDataForRenderers(i, e, t)
                    })
                }
                _updateDataForRenderers(e, t, i) {
                    if (e.size <= 0) return;
                    let n = null;
                    if (e.forEach(e => {
                            n = n || e
                        }), null === n) return;
                    let s = n;
                    e.forEach(e => {
                        e.priceLow < s.priceLow && (s = e)
                    });
                    const l = this._provider.properties().child("inputs") ? .child("volume") ? .value() === o.HHistVolumeMode.Delta,
                        d = function(e, t, i, n) {
                            const r = t.barBorders(e.firstBarTime ? ? n),
                                o = t.barBorders(e.lastBarTime);
                            return i ? (0, a.range)(r.left, o.right) : (0, a.range)(r.center, o.center)
                        }(n, i, this._extendToBarsEndings, (0, r.ensureNotNull)(this._hhistFirstBarTime(n))),
                        h = (0, r.ensureNotNull)(this._provider.firstValue()),
                        c = [];
                    e.forEach(e => {
                        null == e.rate[e.rate.length - 1] && e.rate.splice(-1, 1);
                        let i = [],
                            n = [],
                            r = e.styleId;
                        if (l) {
                            const [t, o, s] = e.rate[0] > e.rate[1] ? [e.rate[1], e.rate[0], "UpDominate"] : [e.rate[0], e.rate[1], "DownDominate"];
                            i = [o - t, t, t], n = [o - t], r += s
                        } else i = e.rate, n = e.rate;
                        const o = function(e, t, i) {
                            return (0, a.range)(t.priceToCoordinate(e.priceHigh, i), t.priceToCoordinate(e.priceLow, i))
                        }(e, t, h);
                        c.push({
                            height: o.max - o.min,
                            y: o.min,
                            subBarValues: i,
                            displayedValues: n,
                            styleId: r
                        })
                    }), c.sort((e, t) => e.y - t.y), this._rendererData.histograms.push({
                        xRange: d,
                        yRange: (0, a.range)(c[0].y, c[c.length - 1].y + c[c.length - 1].height),
                        bars: c
                    })
                }
                _hhistFirstBarTime(e) {
                    return e.firstBarTime ? ? this._alternateLeftIndex()
                }
                constructor(e, t, i, n = !1, r = () => null, o = !1) {
                    this._invalidated = !0, this._histBoxBgStyle = null, this._provider = e, this._model = t, this._histBoxBgStyle = i ? ? null, this._alternateLeftIndex = r, this._extendToBarsEndings = n, this._alwaysVisible = o, this._rendererData = {
                        histograms: [],
                        styles: {}
                    }, this._hhistRenderer = new a.HHistRenderer(this._rendererData)
                }
            }

            function c(e, t) {
                let i;
                if ((0, l.isHexColor)(e)) i = 100 - t;
                else {
                    const r = (0, n.tryParseRgba)(e);
                    i = 100 - (null !== r ? (0, l.alphaToTransparency)(r[3]) : t)
                }
                return [(0, l.generateColor)(e, 100 - i, !0), (0, l.generateColor)(e, 100 - i / 2, !0), (0, l.generateColor)(e, 100 - i / 4, !0)]
            }
        },
        275801(e, t, i) {
            i.d(t, {
                HHistRenderer: () => _,
                fontSizeToStartTextHiding: () => g,
                range: () => f,
                suggestFontSize: () => v
            });
            var n = i(431172),
                r = i(141182),
                o = i(743153),
                s = i(681914),
                a = i(710136),
                l = i(167319),
                d = i(998176),
                h = i(497504),
                c = i(736615);
            const u = (0, c.getVolumeFormatter)();

            function p(e, t) {
                return t === o.HHistDirection.RightToLeft && (e = e.slice()).reverse(), e.map(e => u.format(e)).join(" × ")
            }

            function f(e, t) {
                return {
                    min: Math.min(e, t),
                    max: Math.max(e, t)
                }
            }
            const g = 7.5;
            class _ {
                setHitTest(e) {
                    this._hitTestResult = e
                }
                hitTest(e, t) {
                    const i = this._data;
                    for (const n of i.histograms) {
                        if (n.yRange.min >= e.y || e.y >= n.yRange.max) continue;
                        let r = null;
                        for (const s of n.bars) {
                            const a = i.styles[s.styleId];
                            if (!a.visible) continue;
                            if (a.location === o.HHistLocation.Absolute && (n.xRange.min >= e.x || e.x >= n.xRange.max)) continue;
                            null === r && (r = 0, n.bars.forEach(e => {
                                const t = e.subBarValues.reduce((e, t) => e + t);
                                r = Math.max(r, t)
                            }));
                            const l = x(n.xRange, a, t.mediaSize.width),
                                {
                                    xBasePoint: d,
                                    sign: h,
                                    xRangeWidth: c
                                } = l,
                                u = Math.max(a.percentWidth * c / 100 - s.subBarValues.length, 0);
                            let p = d;
                            for (let t = 0; t < s.subBarValues.length; t++) {
                                const i = s.y,
                                    n = s.y + s.height,
                                    o = p,
                                    a = o + h * (u * s.subBarValues[t] / r);
                                if (p = a, (e.x >= o && e.x <= a || e.x >= a && e.x <= o) && e.y >= i && e.y <= n) return this._hitTestResult
                            }
                        }
                    }
                    return null
                }
                draw(e, t) {
                    const i = this._data,
                        {
                            horizontalPixelRatio: n,
                            verticalPixelRatio: o
                        } = t;
                    e.save(), i.histograms.forEach(s => {
                        if (i.histBoxBgColor) {
                            e.beginPath(), e.fillStyle = i.histBoxBgColor;
                            const t = Math.round(s.xRange.min * n),
                                r = Math.round(s.yRange.min * o),
                                a = Math.round(s.xRange.max * n) - t,
                                l = Math.round(s.yRange.max * o) - r;
                            e.rect(t, r, a, l), e.fill()
                        }
                        const a = [];
                        let l = 0,
                            d = 0;
                        s.bars.forEach(e => {
                            const t = e.subBarValues.reduce((e, t) => e + t);
                            l = Math.max(l, t), d += e.height
                        });
                        const c = d / s.bars.length,
                            u = function(e, t) {
                                const i = Math.floor(e * t);
                                return i >= 1 * t ? (0, h.roundToMax)(t) : 0
                            }(c, n),
                            f = [];
                        if (s.bars.forEach(r => {
                                const d = i.styles[r.styleId];
                                if (!d.visible) return;
                                if (d.showValues && d.addToTotalValue)
                                    for (let e = 0; e < r.subBarValues.length; e++) a[e] = (a[e] || 0) + r.subBarValues[e];
                                const h = x(s.xRange, d, t.mediaSize.width),
                                    {
                                        xBasePoint: c,
                                        sign: g,
                                        xRangeWidth: _
                                    } = h;
                                if (r.y > t.mediaSize.height || r.y + r.height < 0) return;
                                const v = Math.max(d.percentWidth * _ / 100 - r.subBarValues.length, 0);
                                let m = c;
                                for (let t = 0; t < r.subBarValues.length; t++) {
                                    const i = r.y,
                                        s = r.y + r.height,
                                        a = m,
                                        h = a + g * (v * r.subBarValues[t] / l);
                                    if (Math.abs(h - a) < .5) continue;
                                    m = h, e.beginPath(), e.fillStyle = d.colors[t];
                                    const c = Math.round(a * n),
                                        p = Math.round(i * o),
                                        f = Math.round(h * n) - c,
                                        _ = Math.max(Math.round(s * o) - p - u, 1);
                                    e.rect(c, p, f, _), e.fill()
                                }
                                if (!d.showValues) return;
                                const y = p(r.displayedValues, d.direction),
                                    b = w(_, r.y, r.height, h, d, y);
                                f.push(b)
                            }), a.length > 0) {
                            const e = i.styles[s.bars[0].styleId],
                                n = x(s.xRange, e, t.mediaSize.width),
                                o = p(a, e.direction),
                                l = s.bars[s.bars.length - 1],
                                d = w(n.xRangeWidth, l.y + l.height, c, n, e, o);
                            d.color = (0, r.shiftColor)(d.color, 1.5), f.push(d)
                        }
                        const _ = Math.min(...f.map(e => e.fontSize));
                        if (_ >= g)
                            for (const i of f) i.fontSize = _, m(e, t, i)
                    }), e.restore()
                }
                constructor(e) {
                    this._hitTestResult = new a.HitTestResult(l.HitTarget.Regular), this._data = e
                }
            }

            function x(e, t, i) {
                const n = t.location === o.HHistLocation.Absolute,
                    r = t.location === o.HHistLocation.Relative,
                    s = t.direction === o.HHistDirection.LeftToRight,
                    a = t.direction === o.HHistDirection.RightToLeft;
                let l, d;
                if (n && s) l = e.min, d = 1;
                else if (n && a) l = e.max, d = -1;
                else if (r && s) l = 0, d = 1;
                else {
                    if (!r || !a) throw new Error(`Unknown location/direction values: ${t.location}/${t.direction}`);
                    l = i, d = -1
                }
                var h;
                return {
                    xBasePoint: l,
                    sign: d,
                    xRangeWidth: r ? i : (h = e).max - h.min
                }
            }

            function v(e, t, i) {
                return {
                    fontSize: Math.min(Math.round(1.7 * e / i.length), Math.round(.6 * t)),
                    verticalOffset: .7 * t
                }
            }

            function w(e, t, i, r, s, a) {
                const {
                    fontSize: l,
                    verticalOffset: d
                } = v(e, i, a), h = s.direction === o.HHistDirection.LeftToRight ? "left" : "right", {
                    xBasePoint: c,
                    sign: u
                } = r, p = c + 3 * u, f = t + d;
                return {
                    text: a,
                    color: s.valuesColor,
                    fontSize: l,
                    align: h,
                    point: new n.Point(p, f)
                }
            }

            function m(e, t, i) {
                const {
                    text: n,
                    color: r,
                    fontSize: o,
                    align: a,
                    point: l
                } = i;
                e.font = `${o}px ${d.CHART_FONT_FAMILY_WV.value()}`, e.fillStyle = r, e.textAlign = a, (0, s.drawScaled)(e, t.horizontalPixelRatio, t.verticalPixelRatio, () => e.fillText(n, l.x, l.y))
            }
        },
        88207(e, t, i) {
            i.r(t), i.d(t, {
                HorizLinePaneView: () => d
            });
            var n = i(826408),
                r = i(710136),
                o = i(167319),
                s = i(346016),
                a = i(786918),
                l = i(994836);
            class d {
                update(e) {
                    e.type !== l.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new s.CompositeRenderer;
                    for (const t of this._data) {
                        const i = new a.HorizontalLineRenderer;
                        i.setData(t), i.setHitTest(this._hitTestResult), e.append(i)
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().horizlines();
                    if (0 === i.size) return;
                    const r = t.visibleBarsStrictRange();
                    if (null === r) return;
                    const o = this._provider.firstValue();
                    if (null === o) return;
                    const s = r.firstBar(),
                        a = r.lastBar(),
                        l = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().horizlines);
                    i.forEach((i, r) => {
                        const d = (0, n.ensureDefined)(l.childs()[r]).childs();
                        d.visible.value() && i.forEach(i => {
                            const r = i.startIndex ? ? this._alternateStartIndex(),
                                l = i.endIndex;
                            if (null === r) return;
                            if (!i.extendRight && Math.max(r, l) < s || !i.extendLeft && Math.min(r, l) > a) return;
                            let h, c;
                            if (!i.extendLeft) {
                                const e = t.barBorders(r);
                                h = this._extendToBarsEndings ? e.left : e.center
                            }
                            if (!i.extendRight) {
                                const e = t.barBorders(l);
                                c = this._extendToBarsEndings ? e.right : e.center
                            }
                            this._data.push({
                                y: e.priceToCoordinate((0, n.ensureDefined)(i.level), o),
                                left: h,
                                right: c,
                                color: d.color.value(),
                                linewidth: d.width.value(),
                                linestyle: d.style.value()
                            })
                        })
                    })
                }
                constructor(e, t, i, n = !1, s = () => null) {
                    this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._extendToBarsEndings = n, this._alternateStartIndex = s, this._hitTestResult = void 0 !== i ? new r.HitTestResult(o.HitTarget.Custom, i) : new r.HitTestResult(o.HitTarget.Regular)
                }
            }
        },
        527642(e, t, i) {
            i.r(t), i.d(t, {
                LevelPaneView: () => u
            });
            var n = i(826408),
                r = i(431172),
                o = function(e) {
                    return e[e.TopLeft = 0] = "TopLeft", e[e.TopCenter = 1] = "TopCenter", e[e.TopRight = 2] = "TopRight", e[e.MiddleLeft = 3] = "MiddleLeft", e[e.MiddleCenter = 4] = "MiddleCenter", e[e.MiddleRight = 5] = "MiddleRight", e[e.BottomLeft = 6] = "BottomLeft", e[e.BottomCenter = 7] = "BottomCenter", e[e.BottomRight = 8] = "BottomRight", e
                }({}),
                s = i(370294),
                a = i(346016),
                l = i(786918),
                d = i(888772),
                h = i(994836),
                c = i(998176);
            class u {
                update(e) {
                    e.type !== h.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    return this._invalidated && (this._updateViewInternal(), this._invalidated = !1), this._renderer
                }
                _updateViewInternal() {
                    this._renderer.clear();
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().hlines();
                    if (0 === i.size) return;
                    const a = this._provider.firstValue();
                    if (null === a) return;
                    const h = this._provider.properties().childs().graphics,
                        u = (0, n.ensureDefined)(h.childs().hlines),
                        p = (0, n.ensureDefined)(this._provider.graphicsInfo().hlines);
                    let f = 0,
                        g = 0;
                    for (i.forEach((i, h) => {
                            const _ = (0, n.ensureDefined)(u.childs()[h]).childs(),
                                x = (0, n.ensureDefined)(p[h]).enableText && (0, n.ensureDefined)(_.showText).value(),
                                v = _.visible.value();
                            (x || v) && i.forEach(i => {
                                const h = e.priceToCoordinate((0, n.ensureDefined)(i.level), a);
                                if (x) {
                                    const e = (0, n.ensureDefined)(_.textPos).value(),
                                        [a, l] = function(e, t) {
                                            if (e === o.TopLeft || e === o.MiddleLeft || e === o.BottomLeft) return [s.HorizontalAlign.Left, 4];
                                            if (e === o.TopCenter || e === o.MiddleCenter || e === o.BottomCenter) return [s.HorizontalAlign.Center, t / 2];
                                            if (e === o.TopRight || e === o.MiddleRight || e === o.BottomRight) return [s.HorizontalAlign.Right, t];
                                            throw new Error("Unsupported TextPos value")
                                        }(e, t.width()),
                                        [u, p] = function(e, t) {
                                            if (e === o.TopLeft || e === o.TopCenter || e === o.TopRight) return [s.VerticalAlign.Bottom, t - 4];
                                            if (e === o.MiddleLeft || e === o.MiddleCenter || e === o.MiddleRight) return [s.VerticalAlign.Middle, t - 2];
                                            if (e === o.BottomLeft || e === o.BottomCenter || e === o.BottomRight) return [s.VerticalAlign.Top, t];
                                            throw new Error("Unsupported TextPos value")
                                        }(e, h),
                                        g = {
                                            points: [new r.Point(l, p)],
                                            offsetX: 0,
                                            offsetY: 0,
                                            text: i.text || "",
                                            color: _.color.value(),
                                            font: c.CHART_FONT_FAMILY_WV.value(),
                                            fontsize: (0, n.ensureDefined)(_.fontSize).value(),
                                            horzAlign: a,
                                            vertAlign: u
                                        };
                                    let x;
                                    void 0 === this._textRenderers[f] ? (x = new d.TextRenderer, this._textRenderers[f] = x) : x = this._textRenderers[f], x.setData(g), f++
                                }
                                if (v) {
                                    const e = {
                                        visible: !0,
                                        y: h,
                                        color: _.color.value(),
                                        linewidth: _.width.value(),
                                        linestyle: _.style.value()
                                    };
                                    let t;
                                    void 0 === this._lineRenderers[g] ? (t = new l.HorizontalLineRenderer, this._lineRenderers[g] = t) : t = this._lineRenderers[g], t.setData(e), g++
                                }
                            })
                        }); this._textRenderers.length > f;) this._textRenderers.pop();
                    for (; this._lineRenderers.length > g;) this._lineRenderers.pop();
                    for (const e of this._lineRenderers) this._renderer.append(e);
                    for (const e of this._textRenderers) this._renderer.append(e)
                }
                constructor(e, t) {
                    this._lineRenderers = [], this._textRenderers = [], this._renderer = new a.CompositeRenderer, this._invalidated = !0, this._provider = e, this._model = t
                }
            }
        },
        669825(e, t, i) {
            i.r(t), i.d(t, {
                LinePaneView: () => c
            });
            var n = i(826408),
                r = i(431172),
                o = i(710136),
                s = i(167319),
                a = i(346016),
                l = i(370294),
                d = i(640741),
                h = i(994836);
            class c {
                update(e) {
                    e.type !== h.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new a.CompositeRenderer;
                    for (const t of this._data) {
                        const i = new d.TrendLineRenderer;
                        i.setData(t), i.setHitTest(this._hitTestResult), e.append(i)
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().lines();
                    if (0 === i.size) return;
                    const o = t.visibleBarsStrictRange();
                    if (null === o) return;
                    const s = this._provider.firstValue();
                    if (null === s) return;
                    const a = o.firstBar(),
                        d = o.lastBar(),
                        h = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().lines);
                    i.forEach((i, o) => {
                        const c = (0, n.ensureDefined)(h.childs()[o]).childs();
                        c.visible.value() && i.forEach(i => {
                            const o = i.startIndex + (i.startOffset || 0),
                                h = i.endIndex + (i.endOffset || 0);
                            if (Math.max(o, h) < a || Math.min(o, h) > d) return;
                            const u = t.indexToCoordinate(o),
                                p = t.indexToCoordinate(h),
                                f = e.priceToCoordinate((0, n.ensureDefined)(i.startPrice), s),
                                g = e.priceToCoordinate((0, n.ensureDefined)(i.endPrice), s),
                                _ = new r.Point(u, f),
                                x = new r.Point(p, g);
                            this._data.push({
                                points: [_, x],
                                extendleft: !1,
                                extendright: !1,
                                leftend: l.LineEnd.Normal,
                                rightend: l.LineEnd.Normal,
                                color: c.color.value(),
                                linewidth: c.width.value(),
                                linestyle: c.style.value()
                            })
                        })
                    })
                }
                constructor(e, t, i) {
                    this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._hitTestResult = void 0 !== i ? new o.HitTestResult(s.HitTarget.Custom, i) : new o.HitTestResult(s.HitTarget.Regular)
                }
            }
        },
        720844(e, t, i) {
            i.d(t, {
                buildOvpRendererRows: () => w,
                calcOvpRowBand: () => r,
                findOvpBarAtPoint: () => p,
                isOvpColumnLabelWidthAvailable: () => d,
                isOvpColumnRenderable: () => a,
                isOvpColumnVisible: () => o,
                isOvpRowLabelHeightAvailable: () => l,
                isOvpRowVisible: () => s,
                isOvpSegmentDrawn: () => c,
                ovpColumnLengthScale: () => h,
                ovpRowBarLength: () => u,
                resolveOvpWallLabels: () => _
            });
            var n = i(903919);

            function r(e, t, i) {
                const n = Math.max(Math.round(t * i), 1);
                return {
                    top: Math.round(e * i) - Math.floor(n / 2),
                    height: n
                }
            }

            function o(e, t, i, n) {
                const r = i > 0 ? e : e - t;
                return r <= n && r + t >= 0
            }

            function s(e, t, i) {
                return e + t / 2 >= 0 && e - t / 2 <= i
            }

            function a(e) {
                return e >= 2
            }

            function l(e) {
                return e >= 2
            }

            function d(e) {
                return e >= 32
            }

            function h(e) {
                return e <= 0 ? 1 : Math.max((e - 8) / e, .9)
            }

            function c(e, t) {
                return e * t >= .5
            }

            function u(e) {
                let t = 0;
                for (const i of e.segments) t += i.length;
                return t
            }

            function p(e, t, i, r, o) {
                const s = e.x + t * e.maxLength;
                if (i < Math.min(e.x, s) || i > Math.max(e.x, s)) return null;
                const a = t * (i - e.x);
                if (a < 0) return null;
                const l = Math.max(e.barHeight, 1) / 2,
                    d = function(e, t) {
                        if (0 === e.length) return 0;
                        const i = e[0].y <= e[e.length - 1].y;
                        return (0,
                            n.lowerbound)(e, t, (e, t) => i ? e.y < t : e.y > t)
                    }(e.rows, r);
                for (let t = Math.max(d - 1, 0); t < Math.min(d + 1, e.rows.length); t++) {
                    const i = e.rows[t];
                    if (!f(i, r, l)) continue;
                    const n = g(i, a, o);
                    if (null !== n) return n
                }
                return null
            }

            function f(e, t, i) {
                return t >= e.y - i && t < e.y + i
            }

            function g(e, t, i) {
                let n = 0;
                for (const r of e.segments)
                    if (c(r.length, i) && (n += r.length, t <= n)) return {
                        strike: e.strike,
                        kind: r.kind
                    };
                return null
            }

            function _(e, t, i, n) {
                if (void 0 === e) return [];
                const r = [];
                return "pw" !== e && t.callsVolumeVisible && r.push({
                    text: t.cvwText,
                    color: t.cvwColor,
                    backgroundColor: n,
                    side: "axis",
                    showText: i
                }), "cw" !== e && t.putsVolumeVisible && r.push({
                    text: t.pvwText,
                    color: t.pvwColor,
                    backgroundColor: n,
                    side: "tip",
                    showText: i
                }), r
            }

            function x(e, t, i) {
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

            function w(e, t, i, n, r) {
                const o = [];
                for (let s = 0; s < e.rows.length; s++) {
                    const a = e.rows[s];
                    if (a.totalLength <= 0) continue;
                    const l = e.profile.rows[s];
                    o.push({
                        y: a.y,
                        strike: l.price,
                        segments: x(a, t, i),
                        label: null === n ? null : n(l),
                        wallLabels: null === r ? [] : r(l, a.y)
                    })
                }
                return o
            }
        },
        635046(e, t, i) {
            i.r(t), i.d(t, {
                OvpHistogramPaneView: () => S
            });
            var n = i(93738),
                r = i(486770),
                o = i(146883),
                s = i(994836),
                a = i(346016),
                l = i(9017),
                d = i(720844),
                h = i(710136),
                c = i(167319),
                u = i(284352);
            class p {
                draw(e, t) {
                    const {
                        sign: i,
                        profiles: n
                    } = this._data, {
                        horizontalPixelRatio: r,
                        verticalPixelRatio: o,
                        mediaSize: s
                    } = t;
                    e.save();
                    for (const t of n) {
                        if (!(0, d.isOvpColumnVisible)(t.x, t.maxLength, i, s.width)) continue;
                        const n = Math.round(t.x * r);
                        for (const a of t.rows) {
                            if (!(0, d.isOvpRowVisible)(a.y, t.barHeight, s.height)) continue;
                            const l = (0, d.calcOvpRowBand)(a.y, t.barHeight, o);
                            let h = -1;
                            for (let e = 0; e < a.segments.length; e++)(0, d.isOvpSegmentDrawn)(a.segments[e].length, r) && (h = e);
                            let c = n,
                                u = 0;
                            for (let t = 0; t <= h; t++) {
                                const o = a.segments[t];
                                if (!(0, d.isOvpSegmentDrawn)(o.length, r)) continue;
                                u += o.length * r;
                                const s = n + i * (t === h ? u : Math.round(u));
                                e.fillStyle = o.color, e.fillRect(Math.min(c, s), l.top, Math.abs(s - c), l.height), c = s
                            }
                        }
                    }
                    e.restore()
                }
                hitTest(e, t) {
                    for (const i of this._data.profiles) {
                        const n = (0, d.findOvpBarAtPoint)(i, this._data.sign, e.x, e.y, t.horizontalPixelRatio);
                        if (null === n) continue;
                        const r = i.actionsProvider ? .(n.strike, n.kind);
                        return new h.HitTestResult(c.HitTarget.Regular, r ? .length ? {
                            customActions: r,
                            customActionsPlacement: u.ActionPlacement.AfterSourceActions
                        } : void 0)
                    }
                    return null
                }
                constructor(e) {
                    this._data = e
                }
            }
            var f = i(826408),
                g = i(431172),
                _ = i(85701),
                x = i(681914),
                v = i(998176),
                w = i(601554),
                m = i(962611);
            const y = {
                maxAllowedFontSize: 42,
                minAllowedFontSize: 7,
                maxSymbols: 24,
                fontSizeCoeff: .6,
                horzCellMinMargin: 2,
                horzCellMarginsCoeff: .2
            };
            class b {
                draw(e, t) {
                    const {
                        verticalPixelRatio: i
                    } = t;
                    e.save();
                    const n = this._computeFontSize(t),
                        r = v.CHART_FONT_FAMILY_WV.value();
                    e.textBaseline = "middle";
                    const o = (0, _.makeFont)(10, r, void 0, 600),
                        s = (this._preparedMeasurements.get(10) ? .yCorrection ? ? 0) / i;
                    null !== n && this._drawValueLabels(e, t, (0, _.makeFont)(n.fontSize, r), n.yMidCorrection / i),
                        this._drawWallLabels(e, t, o, s), e.restore()
                }
                hitTest() {
                    return null
                }
                _computeFontSize(e) {
                    return (0, w.calculateFontSize)(function*(e, t, i) {
                        for (const n of e)
                            for (const e of n.rows) null !== e.label && (yield {
                                box: (0, g.box)((0, g.point)(0, 0), (0, g.point)(n.maxLength * t, n.rowHeight * i)),
                                label: e.label
                            })
                    }(this._data.profiles, e.horizontalPixelRatio, e.verticalPixelRatio), e, this._measureCtx, this._textCaches, this._preparedMeasurements, y)
                }
                _drawValueLabels(e, t, i, n) {
                    const {
                        sign: r,
                        profiles: o
                    } = this._data, {
                        horizontalPixelRatio: s,
                        verticalPixelRatio: a,
                        mediaSize: l
                    } = t;
                    e.fillStyle = this._data.labelColor, e.font = i, e.textAlign = r > 0 ? "left" : "right";
                    for (const t of o) {
                        if (!(0, d.isOvpColumnVisible)(t.x, t.maxLength, r, l.width)) continue;
                        const i = t.x + 3 * r;
                        for (const r of t.rows) null !== r.label && (0, d.isOvpRowVisible)(r.y, t.barHeight, l.height) && (0, x.drawScaled)(e, s, a, () => e.fillText(r.label, i, r.y + n))
                    }
                }
                _drawWallLabels(e, t, i, n) {
                    const {
                        sign: r,
                        profiles: o
                    } = this._data, {
                        horizontalPixelRatio: s,
                        verticalPixelRatio: a,
                        mediaSize: l
                    } = t;
                    e.font = i, e.lineWidth = 2;
                    for (const t of o)
                        if ((0, d.isOvpColumnVisible)(t.x, t.maxLength, r, l.width))
                            for (const i of t.rows)
                                if (0 !== i.wallLabels.length && (0, d.isOvpRowVisible)(i.y, t.barHeight, l.height))
                                    for (const o of i.wallLabels) {
                                        e.fillStyle = o.color;
                                        const l = "axis" === o.side,
                                            h = l ? -r : r;
                                        e.textAlign = h > 0 ? "left" : "right";
                                        const c = (l ? t.x : t.x + r * (0, d.ovpRowBarLength)(i)) + 3 * h,
                                            u = c + 4 * h,
                                            p = u + 3 * h;
                                        (0, x.drawScaled)(e, s, a, () => {
                                            e.beginPath(), e.moveTo(c, i.y), e.lineTo(u, i.y - 3.5), e.lineTo(u, i.y + 3.5), e.closePath(), e.fill(), o.showText && (e.strokeStyle = o.backgroundColor, e.strokeText(o.text, p, i.y + n), e.fillText(o.text, p, i.y + n))
                                        })
                                    }
                }
                constructor(e) {
                    this._measureCtx = (0, f.ensureNotNull)(document.createElement("canvas").getContext("2d")), this._textCaches = new Map([
                        [0, new m.TextWidthCache]
                    ]), this._preparedMeasurements = new Map, this._data = e
                }
            }
            var T = i(94249),
                C = i(581563);
            const P = n.t(null, {
                    context: "Option volume profile call volume wall"
                }, i(383586)),
                R = n.t(null, {
                    context: "Option volume profile put volume wall"
                }, i(224245));
            class S {
                update(e) {
                    e.type !== s.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer(e) {
                    return this._invalidated && (this._updateViewInternal(e.mediaSize.height), this._invalidated = !1), this._renderer
                }
                _updateViewInternal(e) {
                    this._rendererData.profiles = [];
                    const t = this._provider.properties().childs().graphics ? .childs().ovp ? .childs().ovp ? .childs().values.childs();
                    if (void 0 === t) return;
                    if (this._model.timeScale().isEmpty()) return;
                    const i = l.displayModes[t.display.value()];
                    this._histogramGeometry.updateParams({
                        mode: i,
                        stacked: !0,
                        fallbackColumnWidth: 100,
                        fallbackRowHeight: 8
                    });
                    const n = "left" === t.placement.value() ? -1 : 1,
                        o = t.visible.value();
                    this._rendererData.sign = n, this._rendererData.labelColor = t.color.value();
                    const s = this._provider.properties().childs().graphics ? .childs().ovp ? .childs().ovp ? .childs().volume.childs(),
                        a = void 0 === s ? null : {
                            callsVolumeVisible: s.callsVolumeVisible.value(),
                            putsVolumeVisible: s.putsVolumeVisible.value(),
                            cvwColor: s.callsVolumeColor.value(),
                            pvwColor: s.putsVolumeColor.value(),
                            cvwText: P,
                            pvwText: R
                        },
                        h = function(e, t) {
                            const i = (0, C.ovpModeColorProps)(e, t);
                            if (null === i) return {
                                stacked: !0,
                                call: (0,
                                    r.generateColor)(e.callsColor.value(), e.callsTransparency.value()),
                                put: (0, r.generateColor)(e.putsColor.value(), e.putsTransparency.value())
                            };
                            return {
                                stacked: !1,
                                single: (0, r.generateColor)(i.color.value(), i.transparency.value())
                            }
                        }(t, i),
                        c = [];
                    for (const t of this._histogramGeometry.geometry()) {
                        if (!(0, d.isOvpColumnRenderable)(t.maxLength)) continue;
                        const n = (0, d.ovpColumnLengthScale)(t.maxLength),
                            r = (0, d.isOvpRowLabelHeightAvailable)(t.rowHeight) && (0, d.isOvpColumnLabelWidthAvailable)(t.maxLength),
                            s = o ? e => (0, T.formatOvpRowLabel)(e, i, this._formatVolume) : null,
                            l = null === a ? null : (t, i) => (0, d.resolveOvpWallLabels)(t.type, a, r, this._model.backgroundColorAtYPercentFromTop(i / e)),
                            u = (0, d.buildOvpRendererRows)(t, n, h, s, l);
                        0 !== u.length && c.push({
                            x: t.x,
                            rowHeight: t.rowHeight,
                            barHeight: t.barHeight,
                            maxLength: t.maxLength * n,
                            rows: u,
                            actionsProvider: null === this._getRowActions ? null : this._getRowActions(t.profile, i)
                        })
                    }
                    this._rendererData.profiles = c
                }
                constructor(e, t, i, n) {
                    this._rendererData = {
                        sign: 1,
                        labelColor: "",
                        profiles: []
                    }, this._renderer = new a.CompositeRenderer, this._formatVolume = (0, o.getVolumeFormatterCached)(5e4), this._invalidated = !0, this._provider = e, this._model = t, this._histogramGeometry = i, this._getRowActions = n, this._renderer.append(new p(this._rendererData)), this._renderer.append(new b(this._rendererData))
                }
            }
        },
        617407(e, t, i) {
            i.r(t), i.d(t, {
                OvpPaneView: () => c
            });
            var n = i(953716),
                r = i(150139),
                o = i(710136),
                s = i(167319),
                a = i(994836),
                l = i(346016),
                d = i(167436),
                h = i(859223);
            class c {
                update(e) {
                    e.type !== a.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new l.CompositeRenderer;
                    for (const t of this._data) {
                        const i = new d.VerticalLineRenderer;
                        i.setData(t), i.setHitTest(this._hitTestResult), e.append(i)
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.properties().childs().graphics ? .childs().ovp ? .childs().ovp ? .childs().vertLine ? .childs();
                    if (!e ? .visible.value()) return;
                    const t = this._model.timeScale();
                    if (t.isEmpty()) return;
                    const i = t.logicalRange();
                    if (null === i) return;
                    const o = this._model.dark().value() ? n.colorsPalette["color-cold-gray-600"] : n.colorsPalette["color-cold-gray-200"];
                    this._provider.graphics().ovp().forEach(e => {
                        e.forEach(e => {
                            if (!(0, h.isOvpInRange)(e, i)) return;
                            const {
                                center: n
                            } = t.barBorders(e.time);
                            this._data.push({
                                x: n,
                                color: o,
                                linewidth: 1,
                                linestyle: r.LineStyle.Solid
                            })
                        })
                    })
                }
                constructor(e, t, i) {
                    this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._hitTestResult = void 0 !== i ? new o.HitTestResult(s.HitTarget.Custom, i) : new o.HitTestResult(s.HitTarget.Regular)
                }
            }
        },
        581563(e, t, i) {
            function n(e, t) {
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
                ovpModeColorProps: () => n
            })
        },
        527027(e, t, i) {
            i.r(t), i.d(t, {
                PolygonPaneView: () => c
            });
            var n = i(826408),
                r = i(431172),
                o = i(710136),
                s = i(167319),
                a = i(346016),
                l = i(585503),
                d = i(693035),
                h = i(994836);
            class c {
                update(e) {
                    e.type !== h.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new a.CompositeRenderer;
                    for (const t of this._data) {
                        const i = new d.PolygonRenderer(this._hitTestResult);
                        i.setData(t), e.append(i)
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().polygons();
                    if (0 === i.size) return;
                    const o = t.visibleBarsStrictRange();
                    if (null === o) return;
                    const s = this._provider.firstValue();
                    if (null === s) return;
                    const a = o.firstBar(),
                        d = o.lastBar(),
                        h = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().polygons),
                        c = (0, n.ensureDefined)(this._provider.graphicsInfo().polygons);
                    i.forEach((i, o) => {
                        const u = (0, n.ensureDefined)(h.childs()[o]).childs(),
                            p = (0, n.ensureDefined)(c[o]);
                        100 !== u.transparency.value() && i.forEach(i => {
                            let o = 1 / 0,
                                h = -1 / 0;
                            for (const e of i.points) {
                                const t = e.index + (e.offset || 0);
                                o = Math.min(o, t), h = Math.max(h, t)
                            }
                            if (h < a || d < o) return;
                            const c = i.points.map(i => {
                                const o = t.indexToCoordinate(i.index + (i.offset || 0)),
                                    a = e.priceToCoordinate((0, n.ensureDefined)(i.level), s);
                                return new r.Point(o, a)
                            });
                            this._data.push({
                                points: c,
                                color: u.color.value(),
                                backcolor: u.color.value(),
                                linewidth: p.showBorder ? 1 : 0,
                                linestyle: l.LINESTYLE_SOLID,
                                filled: !0,
                                fillBackground: !0,
                                transparency: u.transparency.value(),
                                disableInteractions: !p.mouseTouchable
                            })
                        })
                    })
                }
                constructor(e, t, i) {
                    this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._hitTestResult = void 0 !== i ? new o.HitTestResult(s.HitTarget.Custom, i) : new o.HitTestResult(s.HitTarget.Regular)
                }
            }
        },
        645145(e, t, i) {
            i.r(t), i.d(t, {
                ShapeMarkPaneView: () => w
            });
            var n = i(826408),
                r = i(431172),
                o = i(42224),
                s = i(555318),
                a = i(346016),
                l = i(745400),
                d = i(710136),
                h = i(167319),
                c = i(681914);
            class u {
                draw(e, t) {
                    const i = "down" === this._data.direction ? 1 : "up" === this._data.direction ? -1 : 0,
                        n = this._data.point.x,
                        r = this._data.point.y;
                    (0, c.drawScaled)(e, t.horizontalPixelRatio, t.verticalPixelRatio, () => {
                        e.fillStyle = this._data.color, e.beginPath(), e.arc(n + 1, r + 2 * this._data.size * i, this._data.size, 0, 2 * Math.PI), e.closePath(), e.fill(), e.stroke()
                    })
                }
                hitTest(e) {
                    const t = "down" === this._data.direction ? 1 : "up" === this._data.direction ? -1 : 0,
                        i = new r.Point(this._data.point.x + .5, this._data.point.y + .5 + 2 * this._data.size * t);
                    return (0, l.pointInCircle)(e, i, this._data.size) ? new d.HitTestResult(h.HitTarget.Regular) : null
                }
                constructor(e) {
                    this._data = e
                }
            }
            class p {
                draw(e, t) {
                    const i = "down" === this._data.direction ? 1 : "up" === this._data.direction ? -1 : 0,
                        n = this._data.size,
                        o = new r.Point(this._data.point.x - n / 2, this._data.point.y - n / 2 + i * n),
                        s = new r.Point(this._data.point.x + n / 2, this._data.point.y + n / 2 + i * n).subtract(o),
                        {
                            horizontalPixelRatio: a,
                            verticalPixelRatio: l
                        } = t,
                        d = Math.max(1, Math.floor(a)),
                        h = d / 2,
                        c = d % 2 ? .5 : 0,
                        u = Math.round(o.x * a) + c,
                        p = Math.round((o.x + s.x) * a) + c,
                        f = Math.round(o.y * l) + c,
                        g = Math.round((o.y + s.y) * l) + c;
                    e.beginPath(), e.fillStyle = this._data.color, e.rect(u + h, f + h, p - u - d, g - f - d), e.fill(), e.lineWidth = d, e.beginPath(), e.rect(u, f, p - u, g - f), e.stroke()
                }
                hitTest(e) {
                    const t = "down" === this._data.direction ? 1 : "up" === this._data.direction ? -1 : 0,
                        i = this._data.size,
                        n = new r.Point(this._data.point.x - i / 2, this._data.point.y - i / 2 + t * i),
                        o = new r.Point(this._data.point.x + i / 2, this._data.point.y + i / 2 + t * i);
                    return (0, l.pointInBox)(e, (0, r.box)(n, o)) ? new d.HitTestResult(h.HitTarget.Regular) : null
                }
                constructor(e) {
                    this._data = e
                }
            }
            class f {
                draw(e, t) {
                    const i = this._arrowDirection,
                        n = this._data.size,
                        r = this._data.color,
                        o = this._data.point.x + 1;
                    let s = this._data.point.y;
                    const a = 1.1 * n;
                    switch (i) {
                        case "up":
                            s -= a;
                            break;
                        case "down":
                            s += a
                    }
                    const l = n / 6,
                        d = n / 4,
                        h = n / 3,
                        u = n / 2,
                        p = .6666666 * n;
                    (0, c.drawScaled)(e, t.horizontalPixelRatio, t.verticalPixelRatio, () => {
                        switch (e.fillStyle = r, e.beginPath(), i) {
                            case "up":
                                e.moveTo(o, s), e.lineTo(o - u, s + p), e.lineTo(o - d, s + p), e.lineTo(o, s + h), e.lineTo(o + d, s + p), e.lineTo(o + u, s + p), e.lineTo(o, s);
                                break;
                            case "down":
                                e.moveTo(o, s + n), e.lineTo(o - u, s + h), e.lineTo(o - d, s + h), e.lineTo(o, s + p), e.lineTo(o + d, s + h), e.lineTo(o + u, s + h), e.lineTo(o, s + n);
                                break;
                            case "right":
                                e.moveTo(o + l, s), e.lineTo(o - l, s - d), e.lineTo(o - l, s + d), e.lineTo(o + l, s);
                                break;
                            case "left":
                                e.moveTo(o - l, s), e.lineTo(o + l, s - d), e.lineTo(o + l, s + d), e.lineTo(o - l, s)
                        }
                        e.closePath(), e.fill(), e.stroke()
                    })
                }
                hitTest(e) {
                    const [t, i, n] = this._hitTriangle();
                    return (0, l.pointInTriangle)(e, t, i, n) ? new d.HitTestResult(h.HitTarget.Regular) : null
                }
                _hitTriangle() {
                    const e = this._data.point.x;
                    let t = this._data.point.y;
                    const i = this._arrowDirection,
                        n = this._data.size,
                        o = 1.1 * n;
                    switch (i) {
                        case "up":
                            t -= o;
                            break;
                        case "down":
                            t += o
                    }
                    const s = n / 6,
                        a = n / 4,
                        l = n / 3,
                        d = n / 2,
                        h = .6666666 * n;
                    switch (i) {
                        case "up":
                            return [new r.Point(e, t), new r.Point(e + d, t + h), new r.Point(e - d, t + h)];
                        case "down":
                            return [new r.Point(e, t + n), new r.Point(e + d, t + l), new r.Point(e - d, t + l)];
                        case "right":
                            return [new r.Point(e + s, t), new r.Point(e - s, t - a), new r.Point(e - s, t + a)];
                        case "left":
                            return [new r.Point(e - s, t), new r.Point(e + s, t - a), new r.Point(e + s, t + a)]
                    }
                }
                constructor(e, t) {
                    this._data = e, this._arrowDirection = t
                }
            }
            var g = i(994648),
                _ = i(486770),
                x = i(994836);
            const v = (0, i(48580).getLogger)("Chart.ShapeMarkPaneView");
            class w extends g.LocationToYMixin {
                update(e) {
                    e.type !== x.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new a.CompositeRenderer;
                    for (const t of this._data) switch (t.shape) {
                        case "circle":
                            e.append(new u(t));
                            break;
                        case "square":
                            e.append(new p(t));
                            break;
                        case "arrowUp":
                            e.append(new f(t, "up"));
                            break;
                        case "arrowDown":
                            e.append(new f(t, "down"));
                            break;
                        case "arrowRight":
                            e.append(new f(t, "right"));
                            break;
                        case "arrowLeft":
                            e.append(new f(t, "left"))
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().shapemarks();
                    if (0 === i.size) return;
                    const s = t.visibleBarsStrictRange();
                    if (null === s) return;
                    const a = this._provider.firstValue();
                    if (null === a) return;
                    const l = s.firstBar(),
                        d = s.lastBar(),
                        h = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().shapemarks),
                        c = (0, n.ensureDefined)(this._provider.graphicsInfo().shapemarks);
                    i.forEach((i, s) => {
                        const u = (0, n.ensureDefined)(h.childs()[s]).childs(),
                            p = (0, n.ensureDefined)(c[s]);
                        u.visible.value() && i.forEach(i => {
                            const n = i.time;
                            if (n < l || d < n) return;
                            if (null === this._provider.series().bars().valueAt(n)) return;
                            const s = p.location,
                                h = p.shape,
                                c = u.size.value(),
                                f = (0, _.generateColor)(u.color.value(), u.transparency.value()),
                                {
                                    center: g,
                                    left: x,
                                    right: v,
                                    y: w,
                                    direction: m
                                } = this._calcCoordsForShape(s, n, c, i.price, a, e, t);
                            let y;
                            switch (p.halign) {
                                case o.HAlign.Left:
                                    y = x;
                                    break;
                                case o.HAlign.Right:
                                    y = v;
                                    break;
                                case o.HAlign.Center:
                                    y = g
                            }
                            switch (h) {
                                case "circle":
                                case "square":
                                    this._data.push({
                                        shape: h,
                                        color: f,
                                        direction: m,
                                        point: new r.Point(y, w),
                                        size: c
                                    });
                                    break;
                                case "arrowUp":
                                case "arrowDown":
                                case "arrowRight":
                                case "arrowLeft":
                                    this._data.push({
                                        shape: h,
                                        color: f,
                                        point: new r.Point(y, w),
                                        size: c
                                    })
                            }
                        })
                    })
                }
                _calcCoordsForShape(e, t, i, r, o, a, l) {
                    const d = l.barBorders(t);
                    switch (e) {
                        case s.MarkLocation.Absolute:
                            return { ...d,
                                y: a.priceToCoordinate((0, n.ensureDefined)(r), o),
                                direction: ""
                            };
                        case s.MarkLocation.AbsoluteDown:
                            return { ...d,
                                y: a.priceToCoordinate((0, n.ensureDefined)(r), o),
                                direction: "down"
                            };
                        case s.MarkLocation.AbsoluteUp:
                            return { ...d,
                                y: a.priceToCoordinate((0, n.ensureDefined)(r), o),
                                direction: "up"
                            };
                        case s.MarkLocation.AboveBar:
                            return { ...d,
                                y: this._locationToY(e, t, Math.floor(2 * i / l.barSpacing()) + 1),
                                direction: "up"
                            };
                        case s.MarkLocation.BelowBar:
                            return { ...d,
                                y: this._locationToY(e, t, Math.floor(2 * i / l.barSpacing()) + 1),
                                direction: "down"
                            };
                        default:
                            return v.logWarn("Bad location value: " + e), { ...d,
                                y: NaN,
                                direction: "up"
                            }
                    }
                }
                constructor(e, t, i) {
                    super(), this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._data = []
                }
            }
        },
        469922(e, t, i) {
            i.r(t), i.d(t, {
                TextMarkPaneView: () => w
            });
            var n = i(826408),
                r = i(431172),
                o = i(617634),
                s = i(555318),
                a = i(346016),
                l = i(745400),
                d = i(710136),
                h = i(167319),
                c = i(681914),
                u = i(965735);
            class p {
                draw(e, t) {
                    if (!this._data) return;
                    const i = f(this._data.direction);
                    let n = this._data.point.x;
                    "left" === this._data.halign ? n -= this._data.size : "right" === this._data.halign && (n += this._data.size);
                    const r = this._data.point.y;
                    e.font = this._fontStyle();
                    const o = e.measureText(this._data.text).width;
                    this._textCache.textWidth = o;
                    const s = this._data.fontSize;
                    e.textAlign = (0, u.isRtl)() ? "right" : "left";
                    const a = (0, c.calcTextHorizontalShift)(e, o),
                        l = .65 * s,
                        d = 1 * s;
                    (0, c.drawScaled)(e, t.horizontalPixelRatio, t.verticalPixelRatio, () => {
                        e.translate(n, r), e.beginPath(), e.moveTo(0, 0), e.lineTo(l, d * i), e.lineTo(.5 * o + l, d * i), e.lineTo(.5 * o + l, (d + 1.75 * s) * i), e.lineTo(.5 * -o - l, (d + 1.75 * s) * i), e.lineTo(.5 * -o - l, d * i), e.lineTo(-l, d * i), e.lineTo(0, 0), e.strokeStyle = this._data.borderColor, e.stroke(), e.fillStyle = this._data.color, e.fill(),
                            e.fillStyle = this._data.fontColor, e.fillText(this._data.text, .5 * -o + a, i < 0 ? i * d - .5 * s : d + 1.25 * s)
                    })
                }
                hitTest(e) {
                    const t = this._textCache.textWidth || 0,
                        i = this._data.fontSize,
                        n = f(this._data.direction),
                        o = .65 * i,
                        s = 1 * i;
                    let a = this._data.point.x;
                    "left" === this._data.halign ? a -= this._data.size : "right" === this._data.halign && (a += this._data.size);
                    const c = this._data.point.y,
                        u = a - .5 * t - o,
                        p = a + .5 * t + o;
                    let g = c + s * n,
                        _ = c + (s + 1.75 * i) * n;
                    if (_ < g) {
                        const e = g;
                        g = _, _ = e
                    }
                    if ((0, l.pointInBox)(e, (0, r.box)(new r.Point(u, g), new r.Point(p, _)))) return new d.HitTestResult(h.HitTarget.Regular);
                    const x = [new r.Point(this._data.point.x, this._data.point.y), new r.Point(this._data.point.x + .65 * i, this._data.point.y + i * n), new r.Point(this._data.point.x - .65 * i, this._data.point.y + i * n)],
                        v = (e.x - x[0].x) * (x[1].y - x[0].y) - (e.y - x[0].y) * (x[1].x - x[0].x);
                    return ((e.x - x[1].x) * (x[2].y - x[1].y) - (e.y - x[1].y) * (x[2].x - x[1].x)) * v > 0 && ((e.x - x[2].x) * (x[0].y - x[2].y) - (e.y - x[2].y) * (x[0].x - x[2].x)) * v > 0 ? new d.HitTestResult(h.HitTarget.Regular) : null
                }
                _fontStyle() {
                    return (this._data.bold ? "bold " : "") + (this._data.italic ? "italic " : "") + `${this._data.fontSize}px ${this._data.font}`
                }
                constructor(e, t) {
                    this._data = e, this._textCache = t
                }
            }

            function f(e) {
                if ("up" === e) return 1;
                if ("down" === e) return -1;
                throw new Error(`${e} is not supported by TriangleTextMarkRenderer`)
            }
            class g {
                draw(e, t) {
                    const i = this._data.point.x,
                        n = this._data.point.y;
                    e.font = this._fontStyle();
                    const r = e.measureText(this._data.text).width;
                    this._textCache.textWidth = r, (0, c.drawScaled)(e, t.horizontalPixelRatio, t.verticalPixelRatio, () => {
                        switch (e.translate(i, n), e.beginPath(), e.moveTo(0, 0), e.textAlign = this._data.halign, this._data.valign) {
                            case "middle":
                                e.textBaseline = "middle";
                                break;
                            case "top":
                                e.textBaseline = "bottom";
                                break;
                            case "bottom":
                                e.textBaseline = "hanging"
                        }
                        e.fillStyle = this._data.fontColor, e.fillText(this._data.text, 0, 0)
                    })
                }
                hitTest(e) {
                    let t = this._data.point.x,
                        i = this._data.point.y;
                    const n = this._textCache.textWidth || 0,
                        o = this._data.fontSize;
                    switch (this._data.halign) {
                        case "right":
                            t -= n;
                            break;
                        case "center":
                            t -= n / 2
                    }
                    switch (this._data.valign) {
                        case "middle":
                            i -= o / 2;
                            break;
                        case "bottom":
                            i -= o
                    }
                    const s = new r.Point(t, i),
                        a = new r.Point(t + n, i + o);
                    return (0, l.pointInBox)(e, (0, r.box)(s, a)) ? new d.HitTestResult(h.HitTarget.Regular) : null
                }
                _fontStyle() {
                    return (this._data.bold ? "bold " : "") + (this._data.italic ? "italic " : "") + `${this._data.fontSize}px ${this._data.font}`
                }
                constructor(e, t) {
                    this._data = e, this._textCache = t
                }
            }
            var _ = i(994648),
                x = i(486770),
                v = i(994836);
            class w extends _.LocationToYMixin {
                update(e) {
                    e.type !== v.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new a.CompositeRenderer;
                    for (let t = 0; t < this._data.length; t++) {
                        const i = this._data[t],
                            n = this._textCache[t];
                        switch (i.shape) {
                            case "triangle":
                                e.append(new p(i, n));
                                break;
                            case "rectangle":
                                e.append(new g(i, n))
                        }
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().textmarks();
                    if (0 === i.size) return;
                    const s = t.visibleBarsStrictRange();
                    if (null === s) return;
                    const a = this._provider.firstValue();
                    if (null === a) return;
                    const l = s.firstBar(),
                        d = s.lastBar(),
                        h = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().textmarks),
                        c = (0, n.ensureDefined)(this._provider.graphicsInfo().textmarks);
                    i.forEach((i, s) => {
                        const u = (0, n.ensureDefined)(h.childs()[s]).childs(),
                            p = (0, n.ensureDefined)(c[s]);
                        u.visible.value() && i.forEach(i => {
                            let n = i.time;
                            if (n < l || d < n) return;
                            if (null === this._provider.series().bars().valueAt(n)) return;
                            n = i.time + (i.offset || 0);
                            const s = {
                                    text: i.text ? i.text : "",
                                    bold: u.fontBold.value(),
                                    italic: u.fontItalic.value(),
                                    font: u.fontFamily.value(),
                                    fontColor: (0, x.generateColor)(u.fontColor.value(), u.transparency.value()),
                                    fontSize: u.fontSize.value()
                                },
                                h = p.location,
                                c = p.shape;
                            switch (c) {
                                case o.TextMarkType.Triangle:
                                    {
                                        const {
                                            x: o,
                                            y: l,
                                            direction: d
                                        } = this._calcCoordsForTriangleShape(h, n, 50, i.price, a, e, t);this._data.push({
                                            shape: c,
                                            color: (0, x.generateColor)(u.color.value(), u.transparency.value()),
                                            borderColor: "rgb(0, 0, 0)",
                                            direction: d,
                                            point: new r.Point(o, l),
                                            halign: p.halign,
                                            size: .5 * t.barSpacing(),
                                            ...s
                                        })
                                    }
                                    break;
                                case o.TextMarkType.Rectangle:
                                    {
                                        const {
                                            x: o,
                                            y: l
                                        } = this._calcCoordsForRectangleShape(h, n, i.price, a, e, t);this._data.push({
                                            shape: c,
                                            point: new r.Point(o, l),
                                            halign: p.halign,
                                            valign: p.valign ? ? "middle",
                                            ...s
                                        })
                                    }
                            }
                            this._textCache.push({})
                        })
                    })
                }
                _calcCoordsForTriangleShape(e, t, i, r, o, a, l) {
                    const d = Math.round(l.indexToCoordinate(t));
                    switch (e) {
                        case s.MarkLocation.Top:
                            return {
                                x: d,
                                y: a.height() - i,
                                direction: "down"
                            };
                        case s.MarkLocation.Bottom:
                            return {
                                x: d,
                                y: i,
                                direction: "up"
                            };
                        case s.MarkLocation.AbsoluteDown:
                            return {
                                x: d,
                                y: a.priceToCoordinate((0, n.ensureDefined)(r), o),
                                direction: "down"
                            };
                        case s.MarkLocation.AbsoluteUp:
                            return {
                                x: d,
                                y: a.priceToCoordinate((0, n.ensureDefined)(r), o),
                                direction: "up"
                            };
                        case s.MarkLocation.AboveBar:
                            return {
                                x: d,
                                y: this._locationToY(e, t),
                                direction: "down"
                            };
                        case s.MarkLocation.BelowBar:
                            return {
                                x: d,
                                y: this._locationToY(e, t),
                                direction: "up"
                            };
                        default:
                            return {
                                x: d,
                                y: NaN,
                                direction: "up"
                            }
                    }
                }
                _calcCoordsForRectangleShape(e, t, i, r, o, a) {
                    const l = Math.round(a.indexToCoordinate(t));
                    switch (e) {
                        case s.MarkLocation.AbsoluteDown:
                        case s.MarkLocation.AbsoluteUp:
                        case s.MarkLocation.Absolute:
                            return {
                                x: l,
                                y: o.priceToCoordinate((0, n.ensureDefined)(i), r)
                            };
                        case s.MarkLocation.AboveBar:
                        case s.MarkLocation.BelowBar:
                            return {
                                x: l,
                                y: this._locationToY(e, t)
                            };
                        case s.MarkLocation.Right:
                        case s.MarkLocation.Left:
                            return {
                                x: a.width(),
                                y: o.priceToCoordinate((0, n.ensureDefined)(i), r)
                            };
                        default:
                            return {
                                x: l,
                                y: NaN
                            }
                    }
                }
                constructor(e, t, i) {
                    super(), this._data = [], this._textCache = [], this._invalidated = !0, this._provider = e, this._model = t
                }
            }
        },
        598043(e, t, i) {
            i.r(t), i.d(t, {
                TrendChannelPaneView: () => u
            });
            var n = i(826408),
                r = i(431172),
                o = i(249891),
                s = i(710136),
                a = i(167319),
                l = i(346016),
                d = i(585503),
                h = i(693035),
                c = i(994836);
            class u {
                update(e) {
                    e.type !== c.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new l.CompositeRenderer;
                    for (const t of this._data) {
                        const i = new h.PolygonRenderer(this._hitTestResult);
                        i.setData(t), e.append(i)
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphics().trendchannels();
                    if (0 === i.size) return;
                    const o = t.visibleBarsStrictRange();
                    if (null === o) return;
                    const s = this._provider.firstValue();
                    if (null === s) return;
                    const a = o.firstBar(),
                        l = o.lastBar(),
                        h = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().trendchannels),
                        c = (0, n.ensureDefined)(this._provider.graphicsInfo().trendchannels);
                    i.forEach((i, o) => {
                        const u = (0, n.ensureDefined)(h.childs()[o]).childs(),
                            f = (0, n.ensureDefined)(c[o]);
                        i.forEach(i => {
                            const o = i.startIndex,
                                h = i.endIndex;
                            if (Math.max(o, h) < a && !i.extendRight || Math.min(o, h) > l && !i.extendLeft) return;
                            const c = e.priceToCoordinate((0, n.ensureDefined)(i.startHighPrice), s),
                                g = e.priceToCoordinate((0, n.ensureDefined)(i.startLowPrice), s),
                                _ = e.priceToCoordinate((0, n.ensureDefined)(i.endHighPrice), s),
                                x = _ - (c - g),
                                v = t.indexToCoordinate(o),
                                w = t.indexToCoordinate(h),
                                [m, y] = p(new r.Point(v, c), new r.Point(w, _), t.width(), e.height(), i.extendLeft, i.extendRight),
                                [b, T] = p(new r.Point(v, g), new r.Point(w, x), t.width(), e.height(), i.extendLeft, i.extendRight);
                            this._data.push({
                                points: [m, b, T, y],
                                color: u.color.value(),
                                backcolor: u.color.value(),
                                linewidth: f.borderWidth ? ? 0,
                                linestyle: d.LINESTYLE_SOLID,
                                filled: !0,
                                fillBackground: !0,
                                transparency: i.transparency ? Math.min(i.transparency + u.transparency.value(), 100) : u.transparency.value()
                            })
                        })
                    })
                }
                constructor(e, t, i) {
                    this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._data = [], this._hitTestResult = void 0 !== i ? new s.HitTestResult(a.HitTarget.Custom, i) : new s.HitTestResult(a.HitTarget.Regular)
                }
            }

            function p(e, t, i, n, s, a) {
                if ((0, r.equalPoints)(e, t)) return [e, t];
                const l = new r.Point(0, 0),
                    d = new r.Point(i, n);
                if (s) {
                    const n = e.subtract(t),
                        s = (0, o.intersectRayAndBox)(e, e.add(n), (0, r.box)(l, d));
                    s ? e = s : t = new r.Point(i, t.y)
                }
                if (a) {
                    const n = t.subtract(e),
                        s = (0, o.intersectRayAndBox)(t, t.add(n), (0, r.box)(l, d));
                    t = s || new r.Point(i, t.y)
                }
                return [e, t]
            }
        },
        246287(e, t, i) {
            i.r(t), i.d(t, {
                VertLinePaneView: () => h
            });
            var n = i(826408),
                r = i(710136),
                o = i(167319),
                s = i(42224),
                a = i(346016),
                l = i(167436),
                d = i(994836);
            class h {
                update(e) {
                    e.type !== d.ChangeEventType.HoverChange && (this._invalidated = !0)
                }
                renderer() {
                    this._invalidated && (this._updateViewInternal(), this._invalidated = !1);
                    const e = new a.CompositeRenderer;
                    for (const t of this._data) {
                        const i = new l.VerticalLineRenderer;
                        i.setData(t), i.setHitTest(this._hitTestResult), e.append(i)
                    }
                    return e
                }
                _updateViewInternal() {
                    this._data = [];
                    const e = this._provider.priceScale(),
                        t = this._model.timeScale();
                    if (!e || e.isEmpty() || t.isEmpty()) return;
                    const i = this._provider.graphicsInfo().vertlines,
                        r = this._provider.graphics().vertlines();
                    if (0 === r.size || void 0 === i) return;
                    const o = t.visibleBarsStrictRange();
                    if (null === o) return;
                    const a = this._provider.firstValue();
                    if (null === a) return;
                    const l = o.firstBar(),
                        d = o.lastBar(),
                        h = (0, n.ensureDefined)(this._provider.properties().childs().graphics.childs().vertlines);
                    r.forEach((r, o) => {
                        const c = (0, n.ensureDefined)(h.childs()[o]).childs(),
                            u = (0, n.ensureDefined)(i[o]);
                        c.visible.value() && r.forEach(i => {
                            const r = i.index;
                            if (r < l || d < r) return;
                            const {
                                left: o,
                                center: h,
                                right: p
                            } = t.barBorders(r);
                            let f;
                            switch (u.halign) {
                                case s.HAlign.Left:
                                    f = o;
                                    break;
                                case s.HAlign.Right:
                                    f = p;
                                    break;
                                default:
                                    f = h
                            }
                            this._data.push({
                                x: f,
                                top: i.extendTop ? void 0 : e.priceToCoordinate((0, n.ensureDefined)(i.endPrice), a),
                                bottom: i.extendBottom ? void 0 : e.priceToCoordinate((0, n.ensureDefined)(i.startPrice), a),
                                color: c.color.value(),
                                linewidth: c.width.value(),
                                linestyle: c.style.value()
                            })
                        })
                    })
                }
                constructor(e, t, i) {
                    this._data = [], this._invalidated = !0, this._provider = e, this._model = t, this._hitTestResult = void 0 !== i ? new r.HitTestResult(o.HitTarget.Custom, i) : new r.HitTestResult(o.HitTarget.Regular)
                }
            }
        },
        337521(e, t, i) {
            i.d(t, {
                LinearRegressionPaneView: () => c
            });
            var n = i(710136),
                r = i(167319),
                o = i(486770),
                s = i(346016),
                a = i(253018),
                l = i(640741),
                d = i(888772),
                h = i(921768);
            class c {
                update() {
                    this._invalidated = !0
                }
                renderer() {
                    this._invalidated && (this._updateImpl(), this._invalidated = !1);
                    const e = new s.CompositeRenderer,
                        t = [this._lines[1], this._lines[0], this._lines[2]],
                        i = [];
                    for (const e of t) e && i.push(e);
                    for (let s = 1; s < i.length; s++) {
                        const i = t[s].color,
                            l = t[s].linewidth,
                            d = t[s].linestyle,
                            h = t[s].extendright,
                            c = {
                                line1: {
                                    color: i,
                                    lineStyle: d,
                                    lineWidth: l,
                                    points: [t[s].points[0], t[s].points[1]]
                                },
                                line2: {
                                    color: i,
                                    lineStyle: d,
                                    lineWidth: l,
                                    points: [t[s - 1].points[0], t[s - 1].points[1]]
                                },
                                extendLeft: !1,
                                extendRight: h,
                                backColor: (0, o.generateColor)(t[s].color, this._source.properties().styles.transparency.value()),
                                skipLines: !0,
                                fillBackground: !0
                            },
                            u = new a.ParallelChannelRenderer(new n.HitTestResult(r.HitTarget.Regular), new n.HitTestResult(r.HitTarget.Regular));
                        u.setData(c), e.append(u)
                    }
                    for (const t of function(e) {
                            return e.map(e => {
                                const t = { ...e
                                };
                                return t.color = (0, o.resetTransparency)(t.color), t
                            })
                        }(this._lines)) {
                        const i = new l.TrendLineRenderer;
                        i.setData(t), i.setHitTest(new n.HitTestResult(r.HitTarget.Regular)), e.append(i)
                    }
                    return this._pearsons && (this._pearsons.color = (0, o.resetTransparency)(this._pearsons.color), this._pearsonsTextRenderer.setData(this._pearsons), e.append(this._pearsonsTextRenderer)), e
                }
                _updateImpl() {
                    const e = (0, h.prepareLinearRegressionRenderersData)(this._model, this._source);
                    this._lines = e.lines, this._pearsons = e.pearsons
                }
                constructor(e, t) {
                    this._invalidated = !0, this._lines = [], this._pearsonsTextRenderer = new d.TextRenderer, this._pearsons = null, this._model = e, this._source = t
                }
            }
        },
        921768(e, t, i) {
            i.d(t, {
                prepareLinearRegressionRenderersData: () => d
            });
            var n = i(826408),
                r = i(431172),
                o = i(370294),
                s = i(230487),
                a = i(998176),
                l = i(268372);

            function d(e, t) {
                const i = {
                    lines: [],
                    pearsons: null,
                    baseLinePoints: null
                };
                if (!t.properties().visible.value()) return i;
                const d = e.timeScale(),
                    h = t.priceScale(),
                    c = e.mainSeries().firstBar();
                if (!h || h.isEmpty() || d.isEmpty() || !c) return i;
                const u = t.startIndex(),
                    p = t.endIndex();
                if (null === u || null === p) return i;
                const f = [t.baseLine(), t.downLine(), t.upLine()],
                    g = Math.round(d.indexToCoordinate(u)),
                    _ = Math.round(d.indexToCoordinate(p)),
                    x = t.properties(),
                    v = [x.styles.baseLine, x.styles.downLine, x.styles.upLine],
                    w = c[s.SeriesPlotIndex.Close];
                for (let e = 0; e < f.length; e++) {
                    if ((v[e].display.value() & l.StudyPlotDisplayTarget.Pane) !== l.StudyPlotDisplayTarget.Pane) continue;
                    const t = (0,
                            n.ensureNotNull)(f[e]).startPrice,
                        s = (0, n.ensureNotNull)(f[e]).endPrice;
                    if (void 0 === t || void 0 === s) continue;
                    const a = h.priceToCoordinate(t, w),
                        d = h.priceToCoordinate(s, w),
                        c = {
                            points: [new r.Point(g, a), new r.Point(_, d)],
                            color: v[e].color.value(),
                            linewidth: v[e].linewidth.value(),
                            linestyle: v[e].linestyle.value(),
                            extendleft: !1,
                            extendright: x.styles.extendLines.value(),
                            leftend: o.LineEnd.Normal,
                            rightend: o.LineEnd.Normal
                        };
                    i.lines.push(c)
                }
                const m = (0, n.ensureNotNull)(f[0]);
                if (void 0 !== m.startPrice && void 0 !== m.endPrice) {
                    const e = h.priceToCoordinate(m.startPrice, w),
                        t = h.priceToCoordinate(m.endPrice, w);
                    Number.isFinite(e) && Number.isFinite(t) && (i.baseLinePoints = [new r.Point(g, e), new r.Point(_, t)])
                }
                const y = (0, n.ensureNotNull)(t.downLine());
                if (x.styles.showPearsons.value() && void 0 !== y.startPrice) {
                    const e = h.priceToCoordinate(y.startPrice, w),
                        n = new r.Point(g, e);
                    i.pearsons = {
                        points: [n],
                        text: "" + t.pearsons(),
                        color: x.styles.downLine.color.value(),
                        vertAlign: o.VerticalAlign.Top,
                        horzAlign: o.HorizontalAlign.Center,
                        font: a.CHART_FONT_FAMILY_WV.value(),
                        offsetX: 0,
                        offsetY: 4,
                        fontsize: 12
                    }
                }
                return i
            }
        },
        42224(e, t, i) {
            i.d(t, {
                HAlign: () => n
            });
            var n = function(e) {
                return e.Left = "left", e.Center = "center", e.Right = "right", e
            }({})
        },
        617634(e, t, i) {
            i.d(t, {
                TextMarkType: () => n
            });
            var n = function(e) {
                return e.Triangle = "triangle", e.Rectangle = "rectangle", e
            }({})
        },
        737371(e, t, i) {
            i.d(t, {
                default: () => o
            });
            const n = function(e, t) {
                for (var i, n = -1, r = e.length; ++n < r;) {
                    var o = t(e[n]);
                    void 0 !== o && (i = void 0 === i ? o : i + o)
                }
                return i
            };
            var r = i(232854);
            const o = function(e) {
                return e && e.length ? n(e, r.default) : 0
            }
        }
    }
]);