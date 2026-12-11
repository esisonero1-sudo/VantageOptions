"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [11551], {
        437228(t, e, n) {
            n.d(e, {
                TextImageCachesContainer: () => a
            });
            var o = n(826408),
                r = n(967934),
                i = n(85701),
                s = n(637261);
            class a extends r.AbstractMapContainer {
                get(t) {
                    const {
                        fontSize: e,
                        text: n,
                        align: o,
                        font: a,
                        bold: l,
                        italic: c,
                        lineSpacing: h = 0
                    } = t;
                    if (!n || !e || !o) return null;
                    const d = (0, i.makeFont)(e, a, c ? "italic" : "", l ? "bold" : ""),
                        u = (0, r.getDefault3)(this._map, h, o, d, new Map);
                    let f = u.get(n);
                    return void 0 !== f || (this._size >= this._maxSize ? this._deleteFirstKey() : ++this._size, this._keysQueue.push([d, o, h, n]), f = new s.TextImageCache(n, l, c, a, e, o, h), u.set(n, f)), f
                }
                _deleteFirstKey() {
                    const t = this._keysQueue.shift(),
                        [e, n, r, i] = t,
                        s = (0, o.ensureDefined)(this._map.get(r)),
                        a = (0, o.ensureDefined)(s.get(n)),
                        l = (0, o.ensureDefined)(a.get(e));
                    l.delete(i), 0 === l.size && a.delete(e), 0 === a.size && s.delete(n), 0 === s.size && this._map.delete(r)
                }
                constructor(t) {
                    super(), this._maxSize = t, this._keysQueue = []
                }
            }
        },
        979266(t, e, n) {
            n.d(e, {
                TextAlign: () => o
            });
            var o = function(t) {
                return t.Left = "left", t.Center = "center", t.Right = "right", t
            }({})
        },
        637261(t, e, n) {
            n.d(e, {
                TextAlign: () => o.TextAlign,
                TextImageCache: () => c
            });
            var o = n(979266),
                r = n(932520),
                i = n(826408),
                s = n(85701),
                a = n(681914);
            const l = (0, a.createDisconnectedCanvas)(document, (0, r.size)({
                width: 0,
                height: 0
            }), 1);
            class c {
                paintTo(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: r
                    } = t;
                    n.save();
                    const i = e.location;
                    n.translate(Math.round(function(t, e, n) {
                        let o = t;
                        switch (e) {
                            case "left":
                                break;
                            case "right":
                                o -= n;
                                break;
                            case "center":
                                o -= n / 2
                        }
                        return Math.round(o)
                    }(i.x, i.horzAlign, this.textImageWidth) * o), Math.round(function(t, e, n) {
                        let o = t;
                        switch (e) {
                            case "top":
                                break;
                            case "bottom":
                                o -= n;
                                break;
                            case "middle":
                                o -= n / 2
                        }
                        return Math.round(o)
                    }(i.y, i.vertAlign, this.textImageHeight) * r));
                    const s = e.style;
                    let l;
                    switch (n.textBaseline = "top", n.font = this._font, n.lineJoin = "round", n.fillStyle = s.fillStyle, s.strokeStyle && (n.strokeStyle = s.strokeStyle), s.lineWidth && (n.lineWidth = s.lineWidth), this._textAlign) {
                        case "left":
                            l = 0, n.textAlign = "left";
                            break;
                        case "right":
                            l = this.textImageWidth - 1, n.textAlign = "right";
                            break;
                        default:
                            l = this.textImageWidth / 2, n.textAlign = "center"
                    }
                    let c = this._verticalPadding;
                    (0, a.drawScaled)(n, o, r, () => {
                        for (const t of this._lines) s.strokeStyle && n.strokeText(t, l, c), n.fillText(t, l, c), c += this._fontSize, c += this._lineSpacing
                    }), n.restore()
                }
                constructor(t, e, n, r, a, c = o.TextAlign.Center, h = 0) {
                    this._lines = t.split(/[^\S\r\n]*(?:\r\n|\r|\n)/), this._font = function(t, e, n, o) {
                        return (0, s.makeFont)(o, n, `${t?"bold ":""}${e?"italic ":""}`)
                    }(e, n, r, a), this._fontSize = a, this._verticalPadding = ~~(a / 6), this._textAlign = c, this._lineSpacing = h;
                    const d = (0, i.ensureNotNull)(l.getContext("2d"));
                    d.font = this._font, d.textBaseline = "top";
                    let u = 0;
                    for (let t = 0; t < this._lines.length; ++t) {
                        const e = this._lines[t],
                            n = d.measureText(e).width;
                        u = Math.max(u, n)
                    }
                    this.textImageWidth = u + 1, this.textImageHeight = this._lines.length * a + (this._lines.length - 1) * this._lineSpacing + this._verticalPadding
                }
            }
        },
        146883(t, e, n) {
            n.d(e, {
                getVolumeFormatterCached: () => s
            });
            var o = n(663046),
                r = n(109646),
                i = n(736615);

            function s(t = 1e3) {
                const e = (0, i.getVolumeFormatter)(),
                    n = o.default.Cache;
                o.default.Cache = r.CircularCacheBuffer.bind(r.CircularCacheBuffer, t);
                const s = (0, o.default)(t => e.format(t));
                return o.default.Cache = n, s
            }
        },
        43410(t, e, n) {
            n.d(e, {
                bezierBodyIsFullyVisible: () => M,
                chainVisibleParts: () => B,
                cubicBezierHitTest: () => h,
                cubicBezierLength: () => w,
                cubicBezierPoint: () => c,
                extendQuadroBezier: () => d,
                quadroBezierHitTest: () => l,
                quadroBezierLength: () => _,
                visibleCubicBezierParts: () => C,
                visibleQuadroBezierParts: () => y
            });
            var o = n(431172),
                r = n(152145),
                i = n(708718);
            const s = [-.906179845938664, -.5384693101056831, 0, .5384693101056831, .906179845938664],
                a = [.23692688505618908, .47862867049936647, .5688888888888889, .47862867049936647, .23692688505618908];

            function l(t, e, n, o, i) {
                const s = n.subtract(t).length() + n.subtract(e).length(),
                    a = Math.max(3 / s, .02);
                let l;
                for (let s = 0;; s += a) {
                    s > 1 && (s = 1);
                    const a = t.scaled((1 - s) * (1 - s)),
                        c = n.scaled(2 * s * (1 - s)),
                        h = e.scaled(s * s),
                        d = a.add(c).add(h);
                    if (void 0 !== l) {
                        if ((0, r.distanceToSegment)(d, l, o).distance < i) return !0
                    } else if (d.subtract(o).length() < i) return !0;
                    if (l = d, 1 === s) break
                }
                return !1
            }

            function c(t, e, n, o, r) {
                r = (0, i.clamp)(r, 0, 1);
                const s = t.scaled((1 - r) * (1 - r) * (1 - r)),
                    a = e.scaled(3 * (1 - r) * (1 - r) * r),
                    l = n.scaled(3 * (1 - r) * r * r),
                    c = o.scaled(r * r * r);
                return s.add(a).add(l).add(c)
            }

            function h(t, e, n, o, i, s) {
                const a = e.subtract(t).length() + n.subtract(e).length() + o.subtract(n).length(),
                    l = Math.max(3 / a, .02);
                let h;
                for (let a = 0;; a += l) {
                    const l = c(t, e, n, o, a);
                    if (void 0 !== h) {
                        if ((0, r.distanceToSegment)(l, h, i).distance < s) return !0
                    } else if (l.subtract(i).length() < s) return !0;
                    if (h = l, a >= 1) break
                }
                return !1
            }

            function d(t, e, n, o, r) {
                const i = n.subtract(t).length() + n.subtract(e).length();
                if (!i) return [];
                const s = u(t, e, n, o, r).filter(t => t > 1).sort((t, e) => t - e);
                e.x >= 0 && e.x <= o && e.y >= 0 && e.y <= r && s.unshift(1);
                const a = 3 / i,
                    l = [];
                for (let o = 0; o < s.length - 1; o += 2) {
                    let r = a,
                        i = s[o],
                        c = s[o + 1] + r;
                    const h = [];
                    for (; i <= c;) {
                        const o = t.scaled((1 - i) * (1 - i)),
                            s = n.scaled(2 * i * (1 - i)),
                            a = e.scaled(i * i),
                            l = o.add(s).add(a);
                        if (h.length > 0) {
                            h[h.length - 1].subtract(l).length() < 2 && (c += r, r *= 2)
                        }
                        h.push(l), i += r
                    }
                    h.length > 0 && l.push(h)
                }
                return l
            }

            function u(t, e, n, o, r) {
                const i = [],
                    s = f(t.y, e.y, n.y, 0).concat(f(t.y, e.y, n.y, r));
                for (let r = 0; r < s.length; r++) {
                    const a = g(t.x, e.x, n.x, s[r]);
                    a >= 0 && a <= o && i.push(s[r])
                }
                const a = f(t.x, e.x, n.x, 0).concat(f(t.x, e.x, n.x, o));
                for (let o = 0; o < a.length; o++) {
                    const s = g(t.y, e.y, n.y, a[o]);
                    s >= 0 && s <= r && i.push(a[o])
                }
                return i
            }

            function f(t, e, n, o) {
                const r = [],
                    i = t - 2 * n + e,
                    s = 2 * n - 2 * t,
                    a = t - o;
                if (Math.abs(i) > 1e-8) {
                    const t = s * s - 4 * i * a;
                    t >= 0 && (r.push((-s + Math.sqrt(t)) / (2 * i)), r.push((-s - Math.sqrt(t)) / (2 * i)))
                } else r.push(-a / s);
                return r
            }

            function g(t, e, n, o) {
                return (1 - o) * (1 - o) * t + 2 * (1 - o) * o * n + o * o * e
            }

            function x(t, e, n) {
                const o = (n - e) / 32;
                let r = 0;
                for (let n = 0; n < 16; n++) {
                    const i = e + (2 * n + 1) * o;
                    for (let e = 0; e < s.length; e++) r += a[e] * t(i + o * s[e])
                }
                return r * o
            }

            function p(t, e) {
                const n = [0, ...e.filter(t => t > 0 && t < 1), 1].sort((t, e) => t - e);
                let o = 0;
                for (let e = 0; e < n.length - 1; e++) o += x(t, n[e], n[e + 1]);
                return o
            }

            function _(t, e, n) {
                const o = 2 * (n.x - t.x),
                    r = 2 * (n.y - t.y),
                    i = 2 * (e.x - n.x) - o,
                    s = 2 * (e.y - n.y) - r,
                    a = i * i + s * s;
                return p(t => Math.hypot(o + i * t, r + s * t), 0 === a ? [] : [-(o * i + r * s) / a])
            }

            function w(t, e, n, o) {
                const r = e.subtract(t),
                    i = n.subtract(e).subtract(r).scaled(2),
                    s = o.subtract(n).subtract(e.subtract(t)).subtract(i);
                return p(t => 3 * Math.hypot(r.x + i.x * t + s.x * t * t, r.y + i.y * t + s.y * t * t), T(4 * s.dotProduct(s), 6 * i.dotProduct(s), 2 * (i.dotProduct(i) + 2 * r.dotProduct(s)), 2 * r.dotProduct(i)))
            }

            function m(t, e, n, o, r) {
                const i = [0, ...e.filter(t => t > 0 && t < 1), 1].sort((t, e) => t - e),
                    s = [];
                for (let e = 0; e < i.length - 1; e++) {
                    const a = i[e],
                        l = i[e + 1];
                    if (a === l) continue;
                    const c = t((a + l) / 2);
                    if (c.x < -r || c.x > n + r || c.y < -r || c.y > o + r) continue;
                    const h = s[s.length - 1];
                    void 0 !== h && h[1] === a ? h[1] = l : s.push([a, l])
                }
                return s
            }

            function b(t, e, n, o) {
                const r = (0, i.clamp)(Math.ceil(o / 3), 1, 4096),
                    s = [];
                for (let o = 0; o <= r; o++) s.push(t(e + (n - e) * o / r));
                return s
            }

            function S(t, e, n, o) {
                const r = t.addScaled(n.subtract(t), o),
                    i = n.addScaled(e.subtract(n), o);
                return _(t, r.addScaled(i.subtract(r), o), r)
            }

            function y(t, e, n, r, i) {
                if (!(n.subtract(t).length() + n.subtract(e).length())) return [];
                const s = r => new o.Point(g(t.x, e.x, n.x, r), g(t.y, e.y, n.y, r)),
                    a = new o.Point(8, 8),
                    l = u(t.add(a), e.add(a), n.add(a), r + 16, i + 16);
                return m(s, l, r, i, 8).map(([o, r]) => {
                    const i = S(t, e, n, o);
                    return {
                        points: b(s, o, r, S(t, e, n, r) - i),
                        startDistance: i
                    }
                })
            }

            function T(t, e, n, o) {
                if (Math.abs(t) < 1e-12) {
                    if (Math.abs(e) < 1e-12) return Math.abs(n) < 1e-12 ? [] : [-o / n];
                    const t = n * n - 4 * e * o;
                    if (t < 0) return [];
                    const r = Math.sqrt(t);
                    return [(-n + r) / (2 * e), (-n - r) / (2 * e)]
                }
                const r = e / (3 * t),
                    s = (3 * t * n - e * e) / (3 * t * t),
                    a = (2 * e * e * e - 9 * t * e * n + 27 * t * t * o) / (27 * t * t * t),
                    l = a * a / 4 + s * s * s / 27;
                if (l >= 0) {
                    const t = Math.sqrt(l);
                    return [Math.cbrt(-a / 2 + t) + Math.cbrt(-a / 2 - t) - r]
                }
                const c = 2 * Math.sqrt(-s / 3),
                    h = Math.acos((0, i.clamp)(3 * a / (s * c), -1, 1)) / 3;
                return [0, 1, 2].map(t => c * Math.cos(h - 2 * Math.PI * t / 3) - r)
            }

            function v(t, e, n, o, r) {
                return T(3 * e - t - 3 * n + o, 3 * t - 6 * e + 3 * n, -3 * t + 3 * e, t - r)
            }

            function P(t, e, n, o, r) {
                const i = t.addScaled(e.subtract(t), r),
                    s = e.addScaled(n.subtract(e), r),
                    a = n.addScaled(o.subtract(n), r),
                    l = i.addScaled(s.subtract(i), r),
                    c = s.addScaled(a.subtract(s), r);
                return w(t, i, l, l.addScaled(c.subtract(l), r))
            }

            function C(t, e, n, o, r, i) {
                if (!(e.subtract(t).length() + n.subtract(e).length() + o.subtract(n).length())) return [];
                const s = r => c(t, e, n, o, r),
                    a = [];
                for (const l of [-8, r + 8])
                    for (const r of v(t.x, e.x, n.x, o.x, l)) {
                        const t = s(r);
                        t.y >= -8 && t.y <= i + 8 && a.push(r)
                    }
                for (const l of [-8, i + 8])
                    for (const i of v(t.y, e.y, n.y, o.y, l)) {
                        const t = s(i);
                        t.x >= -8 && t.x <= r + 8 && a.push(i)
                    }
                return m(s, a, r, i, 8).map(([r, i]) => {
                    const a = P(t, e, n, o, r);
                    return {
                        points: b(s, r, i, P(t, e, n, o, i) - a),
                        startDistance: a
                    }
                })
            }

            function M(t, e, n) {
                return t.every(t => t.x >= -8 && t.x <= e + 8 && t.y >= -8 && t.y <= n + 8)
            }

            function B(t) {
                const e = [];
                let n = 0;
                for (const o of t) {
                    for (const t of o.parts) e.push({
                        points: t.points,
                        startDistance: t.startDistance + n
                    });
                    n += o.length
                }
                return e
            }
        },
        82652(t, e, n) {
            n.d(e, {
                convertPointsToScreenDimension: () => a,
                doesItemAffectVisibleRange: () => l,
                isExtendInSameDirection: () => s
            });
            var o = n(826408),
                r = n(193004);

            function i(t, e) {
                return t === r.DwgExtend.None ? e : e === r.DwgExtend.None ? t : t === r.DwgExtend.Both || e === r.DwgExtend.Both ? r.DwgExtend.Both : t === e ? e : r.DwgExtend.Both
            }

            function s(t, e) {
                return t === r.DwgExtend.Both || t === e
            }

            function a(t, e, n, s, a, l, c, h, d, u) {
                let f, g;
                if (null === t && null === n) {
                    if (a !== r.DwgExtend.Right && a !== r.DwgExtend.Both) return null;
                    a = r.DwgExtend.Both, f = 0, g = h
                } else null === t ? (f = c.indexToCoordinate((0, o.ensureNotNull)(n) - 1), a = i(a, r.DwgExtend.Left)) : f = c.indexToCoordinate(t), null === n ? (g = c.indexToCoordinate((0, o.ensureNotNull)(t) - 1), a = i(a, r.DwgExtend.Right)) : g = c.indexToCoordinate(n);
                const x = f,
                    p = l.priceToCoordinate(e, d),
                    _ = g,
                    w = l.priceToCoordinate(s, d);
                return void 0 !== u ? (u.x1 = x, u.y1 = p, u.x2 = _, u.y2 = w, u.extend = a, u) : {
                    x1: x,
                    y1: p,
                    x2: _,
                    y2: w,
                    extend: a
                }
            }

            function l(t, e, n, o, i) {
                let s = !1;
                switch (n) {
                    case r.DwgExtend.Both:
                        s = !0;
                        break;
                    case r.DwgExtend.Right:
                        s = null === e || null === t || t <= i;
                        break;
                    case r.DwgExtend.Left:
                        s = null === e || e >= o;
                        break;
                    default:
                        null !== t && null !== e ? s = (t >= o || e >= o) && (t <= i || e <= i) : null !== t && null === e ? s = t <= i : null === t && null !== e && (s = e >= o)
                }
                return s
            }
        },
        486282(t, e, n) {
            n.d(e, {
                DwgLabelPaneViewConstants: () => o,
                calculateDwgLabelsMargins: () => a,
                calculateLabelHeight: () => s
            });
            var o, r = n(776701),
                i = n(820742);

            function s(t, e, n) {
                let i = n;
                switch (e) {
                    case r.PlotSymbolSize.Tiny:
                        i = .6 * t;
                        break;
                    case r.PlotSymbolSize.Small:
                        i = .8 * t;
                        break;
                    case r.PlotSymbolSize.Normal:
                        i = t;
                        break;
                    case r.PlotSymbolSize.Large:
                        i = 1.5 * t;
                        break;
                    case r.PlotSymbolSize.Huge:
                        i = 2 * t;
                        break;
                    default:
                        "number" == typeof e && e > 0 && (i = e / o.FONT_SIZE_MULT)
                }
                return i
            }

            function a(t, e, n) {
                const r = t.model().timeScale().barSpacing(),
                    a = Math.round(r * o.AUTO_SIZE_MULT),
                    l = s(o.NORMAL_SIZE, e.size, a) * o.SHAPE_HEIGHT_MULT,
                    c = Math.round(l / 2);
                switch (e.style) {
                    case i.DwgLabelStyle.LabelUp:
                    case i.DwgLabelStyle.LabelLeftUp:
                    case i.DwgLabelStyle.LabelRightUp:
                        return {
                            bottomPixelMargin: c,
                            topPixelMargin: 0
                        };
                    case i.DwgLabelStyle.LabelDown:
                    case i.DwgLabelStyle.LabelLeftDown:
                    case i.DwgLabelStyle.LabelRightDown:
                        return {
                            bottomPixelMargin: 0,
                            topPixelMargin: c
                        };
                    case i.DwgLabelStyle.LabelLeft:
                    case i.DwgLabelStyle.LabelRight:
                    case i.DwgLabelStyle.LabelCenter:
                        return {
                            bottomPixelMargin: c,
                            topPixelMargin: c
                        }
                }
                return {
                    bottomPixelMargin: 0,
                    topPixelMargin: 0
                }
            }! function(t) {
                t.NORMAL_SIZE = 50, t.AUTO_SIZE_MULT = 1, t.SHAPE_HEIGHT_MULT = .5, t.SHAPE_WIDTH_MULT = .6, t.FONT_SIZE_MULT = .24
            }(o || (o = {}))
        },
        329690(t, e, n) {
            n.d(e, {
                expectedMoveAnchor: () => l,
                latestBarAnchor: () => i,
                replayAnchor: () => a,
                withLastTradeClose: () => s
            });
            var o = n(230487),
                r = n(352857);

            function i(t) {
                const e = t.last(),
                    n = e ? .value[o.SeriesPlotIndex.Close];
                return null === e || null == n ? null : {
                    index: e.index,
                    close: n
                }
            }

            function s(t, e, n) {
                return null !== t && void 0 !== n && r.SYNTHETIC_CHART_STYLES.includes(e) ? {
                    index: t.index,
                    close: n
                } : t
            }

            function a(t, e, n, o) {
                if (null !== t && t.symbol === e) {
                    const e = o(t.time);
                    if (null !== e) return {
                        index: e,
                        close: t.close
                    }
                }
                const r = null === n ? null : o(n.time);
                return null === n || null === r ? null : {
                    index: r,
                    close: n.close
                }
            }

            function l(t) {
                return function(t) {
                    return "function" == typeof t.expectedMoveAnchor
                }(t) ? t.expectedMoveAnchor() : i(t.series().data().bars())
            }
        },
        677772(t, e, n) {
            n.d(e, {
                curveYAtX: () => l,
                expectedMoveLineAtX: () => h,
                expectedMoveLinePoints: () => s,
                expectedMoveSegments: () => a,
                moveCurveSegments: () => c
            });
            var o = n(431172),
                r = n(43410);

            function i(t, e) {
                return e[0] ? .time === t ? e : [{
                    time: t,
                    move: 0
                }, ...e]
            }

            function s(t, e, n, r, s, a, l) {
                return i(r, a).map(({
                    time: r,
                    move: i
                }) => (0, o.point)(t.indexToCoordinate(r), e.priceToCoordinate(s + l * i, n)))
            }

            function a(t) {
                return function(t, e = !1) {
                    const n = t.length;
                    if (n < 2) return [];
                    const r = [],
                        i = [];
                    for (let e = 0; e < n - 1; e++) {
                        const n = t[e + 1].x - t[e].x;
                        r.push(n), i.push(n > 0 ? (t[e + 1].y - t[e].y) / n : 0)
                    }
                    const s = [i[0]];
                    for (let t = 1; t < n - 1; t++) {
                        const e = i[t - 1],
                            n = i[t];
                        if (e * n <= 0) s.push(0);
                        else {
                            const o = 2 * r[t] + r[t - 1],
                                i = r[t] + 2 * r[t - 1];
                            s.push((o + i) / (o / e + i / n))
                        }
                    }
                    s.push(e && 2 === n ? i[0] / 2 : i[n - 2]);
                    const a = [];
                    for (let i = 0; i < n - 1; i++) {
                        const n = t[i],
                            l = t[i + 1],
                            c = r[i] / 3;
                        c <= 0 ? a.push([n, n, l, l]) : a.push([n, e && 0 === i ? (0, o.point)(n.x, n.y + (l.y - n.y) / 3) : (0, o.point)(n.x + c, n.y + s[i] * c), (0, o.point)(l.x - c, l.y - s[i + 1] * c), l])
                    }
                    return a
                }(t, !0)
            }

            function l(t, e) {
                if (0 === t.length || e < t[0][0].x) return null;
                const n = t[t.length - 1][3];
                if (e >= n.x) return n.y;
                const o = t.find(([, , , t]) => e <= t.x) ? ? t[t.length - 1],
                    [i, s, a, l] = o;
                let c = 0,
                    h = 1;
                for (let t = 0; t < 30; t++) {
                    const t = (c + h) / 2;
                    (0, r.cubicBezierPoint)(i, s, a, l, t).x < e ? c = t : h = t
                }
                return (0, r.cubicBezierPoint)(i, s, a, l, (c + h) / 2).y
            }

            function c(t, e) {
                return a(i(t, e).map(({
                    time: t,
                    move: e
                }) => (0, o.point)(t, e)))
            }

            function h(t, e, n) {
                const {
                    ts: o,
                    ps: r,
                    firstValue: i,
                    lastBarIndex: c,
                    close: h,
                    expirations: d
                } = t, u = l(a(s(o, r, i, c, h, d, e)), n);
                return null === u ? null : {
                    y: u,
                    price: r.coordinateToPrice(u, i)
                }
            }
        },
        600801(t, e, n) {
            function o(t, e) {
                const n = [];
                for (const o of t)(null === e || o.time >= e) && n.push(o);
                return n.sort((t, e) => t.time - e.time)
            }
            n.d(e, {
                expirationsFromLastBar: () => o
            })
        },
        9017(t, e, n) {
            n.d(e, {
                displayModes: () => o
            });
            const o = {
                CallsAndPuts: "callsAndPuts",
                OnlyCalls: "onlyCalls",
                OnlyPuts: "onlyPuts",
                CallsPlusPuts: "callsPlusPuts",
                CallsMinusPuts: "callsMinusPuts",
                PutsDividedByCalls: "putCall"
            }
        },
        94249(t, e, n) {
            n.d(e, {
                formatOvpContractNames: () => h,
                formatOvpRatio: () => f,
                formatOvpRowLabel: () => s,
                ovpContractNamesDiffer: () => d,
                ovpDaysToExpiration: () => l,
                ovpExpirationDate: () => a,
                ovpRowImbalance: () => c
            });
            var o = n(903919),
                r = n(184267);
            const i = new r.NumericFormatter({
                precision: 2,
                minPrecision: 0
            });

            function s(t, e, n) {
                switch (e) {
                    case "onlyCalls":
                        return n(t.call);
                    case "onlyPuts":
                        return n(t.put);
                    case "callsAndPuts":
                        return n(t.call) + " x " + n(t.put);
                    case "callsPlusPuts":
                        return n(t.call + t.put);
                    case "callsMinusPuts":
                        return n(t.call - t.put);
                    case "putCall":
                        return t.call > 0 ? i.format(t.put / t.call) : null
                }
            }

            function a(t) {
                if (!Number.isInteger(t)) return null;
                const e = Math.trunc(t / 1e4),
                    n = Math.trunc(t / 100) % 100,
                    o = t % 100,
                    r = new Date(Date.UTC(e, n - 1, o));
                return r.getUTCFullYear() !== e || r.getUTCMonth() !== n - 1 || r.getUTCDate() !== o ? null : r
            }

            function l(t, e) {
                const n = a(t);
                if (null === n) return null;
                const o = Date.UTC(e.getUTCFullYear(), e.getUTCMonth(), e.getUTCDate()),
                    r = Math.round((n.getTime() - o) / 864e5);
                return r < 0 ? null : r
            }

            function c(t) {
                return t.call === t.put ? {
                    side: null,
                    volume: 0
                } : t.call > t.put ? {
                    side: "calls",
                    volume: t.call - t.put
                } : {
                    side: "puts",
                    volume: t.put - t.call
                }
            }

            function h(t) {
                const e = u(t);
                return 0 === e.size ? null : e.size > 3 ? `${e.size} cts` : Array.from(e).join(", ")
            }

            function d(t) {
                let e = null;
                for (const n of t) {
                    const t = u(n);
                    if (null === e) e = t;
                    else if (!(0, o.compareTwoSets)(e, t)) return !0
                }
                return !1
            }

            function u(t) {
                const e = new Set;
                for (const n of t) {
                    const t = n.split(";")[1];
                    t && e.add(t)
                }
                return e
            }

            function f(t) {
                return i.format(t)
            }
        },
        406099(t, e, n) {
            n.d(e, {
                calculateFontSizeForBox: () => g,
                getFontSize: () => f,
                textBoxData: () => u
            });
            var o = n(206673),
                r = n(431172),
                i = n(776701),
                s = n(370294),
                a = n(998176),
                l = n(903919),
                c = n(85701),
                h = n(123166);
            const d = new Map;

            function u(t, e, n, o, i) {
                let l = t,
                    c = s.HorizontalAlign.Left;
                "center" === i.horizontalTextAlignment ? (c = s.HorizontalAlign.Center, l += n / 2) : "right" === i.horizontalTextAlignment && (c = s.HorizontalAlign.Right, l += n - 1);
                let d = e,
                    u = s.VerticalAlign.Top;
                "center" === i.verticalTextAlignment ? (u = s.VerticalAlign.Middle, d += o / 2) : "bottom" === i.verticalTextAlignment && (u = s.VerticalAlign.Bottom, d += o - 1);
                const {
                    bold: g,
                    italic: x
                } = (0, h.convertDwgTextFormattingToObject)(i.textFormatting);
                return {
                    points: [new r.Point(l, d)],
                    text: i.text,
                    color: i.textColor,
                    bold: g,
                    italic: x,
                    vertAlign: u,
                    horzAlign: c,
                    font: "monospace" === i.fontType ? a.CHART_MONOSPACE_FONT_FAMILY : a.CHART_FONT_FAMILY_WV.value(),
                    fontSize: f(i.sizeOptions.fontSize),
                    offsetX: 0,
                    offsetY: 0
                }
            }

            function f(t) {
                return (0, o.default)(t) ? t > 0 ? t : d.get(i.PlotSymbolSize.Auto) : d.get(t)
            }

            function g(t, e, n, o, r) {
                const i = function(t, e) {
                    return Math.floor(.9 * e / (t + .33))
                }(n.length, r);
                return (0, l.lowerboundExt)(t => t, void 0, r => function(t, e, n, o) {
                    t.font = (0, c.makeFont)(o, e.font, e.italic ? "italic " : void 0, e.bold ? "bold " : void 0);
                    const r = o / 3;
                    return n.reduce((e, n) => Math.max(e, t.measureText(n).width + r), 0)
                }(t, e, n, r) <= o, 2, i) - 1
            }
            d.set(i.PlotSymbolSize.Auto, 14), d.set(i.PlotSymbolSize.Tiny, 8), d.set(i.PlotSymbolSize.Small, 10), d.set(i.PlotSymbolSize.Normal, 14), d.set(i.PlotSymbolSize.Large, 20), d.set(i.PlotSymbolSize.Huge, 36)
        },
        384157(t, e, n) {
            n.d(e, {
                PaneRendererAbstractFillStrokeShape: () => w,
                PaneRendererAbstractShape: () => p,
                PaneRendererAbstractStrokeShape: () => _
            });
            var o = n(826408),
                r = n(431172),
                i = n(745400),
                s = n(478243),
                a = n(370294),
                l = n(710136),
                c = n(167319),
                h = n(437228),
                d = n(637261),
                u = n(998176),
                f = n(847715),
                g = n(681914),
                x = n(756067);
            class p extends f.BitmapCoordinatesPaneRenderer {
                hitTest(t) {
                    const e = c.HitTarget.Regular;
                    let n = null;
                    for (const o of this._items) {
                        if (!o) continue;
                        const r = this._calcBoundingBox(o);
                        if (r && (0, i.pointInBox)(t, r)) {
                            const t = {
                                tooltip: this._getTooltip(o, r)
                            };
                            n = new l.HitTestResult(e, t)
                        }
                    }
                    return n
                }
                setData(t) {
                    if (this._height = void 0 !== t.height ? t.height : t.width, this._width = void 0 !== t.width ? t.width : t.height, this._color = t.color, this._borderColor = t.borderColor, this._vertOffset = t.vertOffset || 0, t.text && (this._text = t.text, this._fontSize = t.fontSize, this._lineSpacing = t.lineSpacing, this._textColor = t.textColor, this._textAlign = t.textAlign || d.TextAlign.Center), void 0 !== t.items && void 0 !== t.barSpacing) {
                        const e = t.visibleItemsRange ? .startItemIndex ? ? 0,
                            n = t.visibleItemsRange ? .endItemIndex ? ? t.items.length;
                        this.setItems(n > e ? t.items.slice(e, n) : [], t.barSpacing)
                    }
                }
                setItems(t, e) {
                    this._setBaseData(t, e)
                }
                _drawImpl(t) {
                    this._preDrawInit(), this._drawOperation(t)
                }
                _calcBoundingBox(t) {
                    const e = t.vertOffset,
                        n = this._getTextCache(t);
                    if (!n) return;
                    const o = n.textImageWidth,
                        i = n.textImageHeight,
                        s = o / 2,
                        a = t.y + e + t.textVertOffset,
                        l = e > 0 ? 0 : -i,
                        c = e > 0 ? i : 0,
                        h = new r.Point(t.center - s, a + l),
                        d = new r.Point(t.center + s, a + c);
                    return (0, r.box)(h, d)
                }
                _unionBox(t, e) {
                    const n = Math.min(t.min.x, e.min.x),
                        o = Math.max(t.max.x, e.max.x),
                        i = Math.min(t.min.y, e.min.y),
                        s = Math.max(t.max.y, e.max.y),
                        a = new r.Point(n, i),
                        l = new r.Point(o, s);
                    return (0,
                        r.box)(a, l)
                }
                _getTooltip(t, e) {
                    if (t.tooltip) return {
                        content: {
                            type: "text",
                            data: t.tooltip
                        },
                        tooltipDelay: 200,
                        extendMargin: !0,
                        rect: {
                            x: e.min.x,
                            y: e.min.y,
                            w: Math.abs(e.max.x - e.min.x),
                            h: Math.abs(e.max.y - e.min.y)
                        }
                    }
                }
                _setBaseData(t, e) {
                    this._items.length = 0, this._barSpacing = e;
                    for (const e of t) {
                        if ((0, s.isNaN)(e.y)) continue;
                        const t = void 0 === e.width ? (0, o.ensureDefined)(this._width) : e.width,
                            n = void 0 === e.height ? (0, o.ensureDefined)(this._height) : e.height,
                            r = void 0 === e.vertOffset ? this._vertOffset : e.vertOffset,
                            i = r > 0 ? n : -n;
                        this._items.push({
                            width: t,
                            height: n,
                            vertOffset: r,
                            textVertOffset: i,
                            shapeWidth: 0,
                            shapeHeight: 0,
                            stepX: 0,
                            stepY: 0,
                            ...e
                        })
                    }
                }
                _drawItemText(t, e) {
                    const n = this._getTextCache(e);
                    if (null === n) return;
                    const o = e.center,
                        r = e.vertOffset,
                        i = e.y + r + e.textVertOffset;
                    let s;
                    s = e.style && void 0 !== e.style.textColor ? e.style.textColor : this._textColor;
                    const l = {
                        style: {
                            fillStyle: s
                        },
                        location: {
                            x: o,
                            y: i,
                            horzAlign: a.HorizontalAlign.Center,
                            vertAlign: r > 0 ? a.VerticalAlign.Top : a.VerticalAlign.Bottom
                        }
                    };
                    n.paintTo(t, l)
                }
                _drawWithOptimizations(t) {
                    let e, n, o = null,
                        r = !1;
                    for (const i of this._items)(0, s.isNaN)(i.y) || (i.style && void 0 !== i.style.color ? (e = i.style.color || "rgba(0, 0, 0, 0)", n = i.style.borderColor || "rgba(0, 0, 0, 0)") : (e = this._color, n = this._borderColor), (o !== e || x.isSafari) && (o = e, r && this._endPath(t), this._startPath(t, e, n)), this._drawItemShape(t, i), r = !0);
                    r && this._endPath(t);
                    for (const e of this._items)(0, s.isNaN)(e.y) || this._drawItemText(t, e)
                }
                _drawWithoutOptimizations(t) {
                    let e, n;
                    for (const r of this._items) {
                        if ((0, s.isNaN)(r.y)) continue;
                        const i = (0, o.ensureDefined)(r.style);
                        e = i.color || "rgba(0, 0, 0, 0)", n = i.borderColor || "rgba(0, 0, 0, 0)", this._startPath(t, e, n), this._drawItemShape(t, r), this._endPath(t), this._drawItemText(t, r)
                    }
                }
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: r
                    } = t;
                    (0, g.drawScaled)(n, o, r, () => this._drawItemShapeUsingCSSPixels(n, e))
                }
                _drawItemShapeUsingCSSPixels(t, e) {}
                _preDrawInit() {}
                _startPath(t, e, n) {}
                _endPath(t) {}
                _getTextCache(t) {
                    const e = t.text || this._text,
                        n = t.fontSize || this._fontSize,
                        o = t.lineSpacing ? ? this._lineSpacing,
                        r = t.textAlign || this._textAlign,
                        i = t.font ? ? u.CHART_FONT_FAMILY_WV.value(),
                        s = t.bold ? ? !1,
                        a = t.italic ? ? !1;
                    return this._textCache.get({
                        text: e,
                        bold: s,
                        italic: a,
                        font: i,
                        fontSize: n,
                        lineSpacing: o,
                        align: r
                    })
                }
                constructor(t, e = {
                    skipRenderingOptimizations: !1
                }) {
                    super(), this._items = [], this._barSpacing = 0, this._vertOffset = 0, this._textCache = e.textCache || new h.TextImageCachesContainer(5e3), this._drawOperation = e.skipRenderingOptimizations ? this._drawWithoutOptimizations.bind(this) : this._drawWithOptimizations.bind(this), null !== t && this.setData(t)
                }
            }
            class _ extends p {
                _startPath(t, e, n) {
                    const o = t.context;
                    o.beginPath(), o.lineWidth = this._lineWidth(t), o.lineCap = "butt", o.strokeStyle = e
                }
                _endPath(t) {
                    t.context.stroke()
                }
                _lineWidth(t) {
                    return Math.max(1, Math.floor(2 * t.horizontalPixelRatio))
                }
            }
            class w extends p {
                _startPath(t, e, n) {
                    const o = t.context;
                    o.beginPath(), o.lineWidth = this._lineWidth(t), o.lineCap = "butt", o.fillStyle = e, o.strokeStyle = n
                }
                _endPath(t) {
                    const e = t.context;
                    e.fill(), e.stroke()
                }
                _lineWidth(t) {
                    return Math.max(1, Math.floor(t.horizontalPixelRatio))
                }
            }
        },
        236264(t, e, n) {
            n.d(e, {
                PaneRendererArrowDown: () => l,
                PaneRendererArrowUp: () => a
            });
            var o = n(431172),
                r = n(384157),
                i = n(708718);
            class s extends r.PaneRendererAbstractFillStrokeShape {
                setItems(t, e) {
                    this._setBaseData(t, e)
                }
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: r
                    } = t, s = this._lineWidth(t) % 2 ? .5 : 0, a = this._sign, l = this._arrowWidth, c = this._headHeight, h = Math.abs(e.height), d = Math.round(e.center * o) + s, u = e.vertOffset, f = Math.round((e.y + u + a * h / 2) * r) + s, g = (0, i.ceiledEven)(l * o), x = g / 2, p = Math.round(h * r), _ = Math.round(c * r);
                    n.translate(d, f), this._thinArrow ? (n.moveTo(0, 0), n.lineTo(-x, -x * a), n.moveTo(0, 0), n.lineTo(x, -x * a), n.moveTo(0, 0), n.lineTo(0, -p * a), n.moveTo(-x, -p * a), n.lineTo(x, -p * a)) : (n.moveTo(0, 0), p < _ ? (n.lineTo(g, -p * a), n.lineTo(-g, -p * a)) : (n.lineTo(g, -_ * a), n.lineTo(x, -_ * a), n.lineTo(x, -p * a), n.lineTo(-x, -p * a), n.lineTo(-x, -_ * a), n.lineTo(-g, -_ * a)), n.lineTo(0, 0)), n.translate(-d, -f)
                }
                _preDrawInit() {
                    const t = this._calculateWidth();
                    this._arrowWidth = t, this._sign = this._isUp() ? -1 : 1, this._thinArrow = t < 4, this._thinArrowLineWidth = Math.max(t / 2, 1), this._headHeight = Math.round(t)
                }
                _startPath(t, e, n) {
                    const o = t.context;
                    o.beginPath(), o.fillStyle = e, o.strokeStyle = n, o.lineWidth = this._lineWidth(t)
                }
                _lineWidth(t) {
                    return this._thinArrow ? this._thinArrowLineWidth : super._lineWidth(t)
                }
                _calcBoundingBox(t) {
                    const e = t.vertOffset,
                        n = this._sign,
                        r = this._arrowWidth,
                        i = this._headHeight,
                        s = Math.abs(t.height),
                        a = t.center - r,
                        l = a + 2 * r,
                        c = t.y + e + n * Math.round(s / 2),
                        h = c + (-s - i) * n,
                        d = new o.Point(a, c),
                        u = new o.Point(l, h);
                    let f = (0, o.box)(d, u);
                    const g = super._calcBoundingBox(t);
                    return g && (f = this._unionBox(f, g)), f
                }
                _calculateWidth() {
                    return Math.round(this._barSpacing / 4)
                }
                constructor(...t) {
                    super(...t), this._sign = 0, this._thinArrow = !1, this._thinArrowLineWidth = 0, this._headHeight = 0, this._arrowWidth = 0
                }
            }
            class a extends s {
                _isUp() {
                    return !0
                }
            }
            class l extends s {
                _isUp() {
                    return !1
                }
            }
        },
        514887(t, e, n) {
            n.d(e, {
                PaneRendererCircleShape: () => s
            });
            var o = n(431172),
                r = n(384157);
            const i = 2 * Math.PI;
            class s extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShapeUsingCSSPixels(t, e) {
                    const n = Math.max(e.width, e.height) / 2,
                        o = e.center,
                        r = e.vertOffset,
                        s = e.y + r;
                    t.moveTo(o + n, s), t.arc(o, s, n, 0, i, !1)
                }
                _calcBoundingBox(t) {
                    const e = Math.max(t.width, t.height) / 2,
                        n = t.center,
                        r = t.vertOffset,
                        i = t.y + r,
                        s = n - e,
                        a = n + e,
                        l = i - e,
                        c = i + e,
                        h = new o.Point(s, l),
                        d = new o.Point(a, c);
                    let u = (0, o.box)(h, d);
                    const f = super._calcBoundingBox(t);
                    return f && (u = this._unionBox(u, f)), u
                }
            }
        },
        175791(t, e, n) {
            n.d(e, {
                PaneRendererCrossShape: () => i
            });
            var o = n(431172),
                r = n(384157);
            class i extends r.PaneRendererAbstractStrokeShape {
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: r
                    } = t, i = e.width, s = e.height, a = e.center - i / 2, l = e.vertOffset, c = e.y - s / 2 + l, h = this._lineWidth(t), d = h % 2 ? .5 : 0, u = Math.round(a * o);
                    let f = Math.round((a + i) * o);
                    (f - u) % 2 != h % 2 && (f += 1);
                    const g = Math.floor((u + f) / 2) + d,
                        x = Math.round(c * r);
                    let p = Math.round((c + s) * r);
                    (p - x) % 2 != h % 2 && (p += 1);
                    const _ = Math.floor((x + p) / 2) + d;
                    n.moveTo(g, x), n.lineTo(g, p), n.moveTo(u, _), n.lineTo(f, _)
                }
                _calcBoundingBox(t) {
                    const e = t.width,
                        n = t.height,
                        r = t.center - e / 2,
                        i = t.vertOffset,
                        s = t.y - n / 2 + i,
                        a = r,
                        l = r + e,
                        c = s,
                        h = s + n,
                        d = new o.Point(a, c),
                        u = new o.Point(l, h);
                    let f = (0, o.box)(d, u);
                    const g = super._calcBoundingBox(t);
                    return g && (f = this._unionBox(f, g)), f
                }
            }
        },
        913883(t, e, n) {
            n.d(e, {
                PaneRendererDiamond: () => i
            });
            var o = n(431172),
                r = n(384157);
            class i extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShapeUsingCSSPixels(t, e) {
                    const n = Math.round(e.height / 2),
                        o = e.center,
                        r = e.vertOffset,
                        i = e.y + r;
                    t.moveTo(o, i - n), t.lineTo(o + n, i), t.lineTo(o, i + n), t.lineTo(o - n, i), t.lineTo(o, i - n)
                }
                _calcBoundingBox(t) {
                    const e = Math.round(t.height / 2),
                        n = t.center,
                        r = t.vertOffset,
                        i = t.y + r,
                        s = n - e,
                        a = n + e,
                        l = i - e,
                        c = i + e,
                        h = new o.Point(s, l),
                        d = new o.Point(a, c);
                    let u = (0, o.box)(h, d);
                    const f = super._calcBoundingBox(t);
                    return f && (u = this._unionBox(u, f)), u
                }
            }
        },
        166865(t, e, n) {
            n.d(e, {
                PaneRendererFlagShape: () => i
            });
            var o = n(431172),
                r = n(384157);
            class i extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShapeUsingCSSPixels(t, e) {
                    const n = e.width,
                        o = e.height,
                        r = o / 2,
                        i = (n - 3) / 3,
                        s = e.center - n / 2,
                        a = e.vertOffset,
                        l = e.y - r + a;
                    t.moveTo(s, l), t.lineTo(s + 3, l), t.bezierCurveTo(s + i, l - i, s + 2 * i, l + i, s + n, l), t.lineTo(s + n, l + r), t.bezierCurveTo(s + n - i, l + r + i, s + n - 2 * i, l + r - i, s + 3, l + r), t.lineTo(s + 3, l + o), t.lineTo(s, l + o), t.lineTo(s, l)
                }
                _calcBoundingBox(t) {
                    const e = t.width,
                        n = t.height,
                        r = n / 2,
                        i = t.center - e / 2,
                        s = t.vertOffset,
                        a = t.y - r + s,
                        l = i,
                        c = i + e,
                        h = a,
                        d = a + n,
                        u = new o.Point(l, h),
                        f = new o.Point(c, d);
                    let g = (0, o.box)(u, f);
                    const x = super._calcBoundingBox(t);
                    return x && (g = this._unionBox(g, x)), g
                }
            }
        },
        800067(t, e, n) {
            n.d(e, {
                CornerVectorsClockwise: () => o,
                PaneRendererLabelBase: () => a
            });
            var o, r = n(826408),
                i = n(370294),
                s = n(384157);
            class a extends s.PaneRendererAbstractFillStrokeShape {
                setItems(t, e) {
                    this._setBaseData(t, e);
                    for (const t of this._items) {
                        if (t.fontSize) {
                            const e = t.fontSize;
                            t.stepX = Math.round(e / 1.5), t.stepY = Math.round(e / 2) - 1
                        } else {
                            const e = t.height;
                            t.stepX = Math.round(e / 2 * .65) + .5, t.stepY = t.stepX
                        }
                        t.vertOffset = this._calcVertOffset(t);
                        const e = this._getTextCache(t);
                        if (null === e) {
                            t.shapeWidth = 2 * t.stepX, t.shapeHeight = 2.5 * t.stepY;
                            continue
                        }
                        const n = e.textImageWidth,
                            o = e.textImageHeight;
                        t.shapeWidth = n + 2 * t.stepX, t.shapeHeight = o + 2 * t.stepY, t.vertOffset = this._calcVertOffset(t), t.textHorizOffset = this._getHorizontalTextOffset(t), t.textVertOffset = this._getVerticalTextOffset(t)
                    }
                }
                _calcVertOffset(t) {
                    return t.vertOffset
                }
                _drawCorner(t, e, n, o) {
                    const {
                        context: r,
                        horizontalPixelRatio: i
                    } = t, s = Math.max(1, Math.floor(2 * i));
                    r.lineTo(e - s * o.prevPointSignX, n - s * o.prevPointSignY), r.arcTo(e, n, e + s * o.nextPointSignX, n + s * o.nextPointSignY, s)
                }
                _getArrowSize(t) {
                    return t.stepX
                }
                _getHorizontalTextOffset(t) {
                    return 0
                }
                _getVerticalTextOffset(t) {
                    return 0
                }
                _hasText(t) {
                    return Boolean(t.text) || Boolean(this._text)
                }
                _drawItemText(t, e) {
                    const n = this._getTextCache(e);
                    if (null === n) return;
                    const o = e.textHorizOffset || 0,
                        s = e.center + o,
                        a = e.vertOffset,
                        l = e.y + a + e.textVertOffset,
                        c = e.style ? .textColor || this._textColor,
                        h = {
                            style: {
                                fillStyle: (0, r.ensureDefined)(c)
                            },
                            location: {
                                x: s,
                                y: Math.floor(l),
                                horzAlign: i.HorizontalAlign.Center,
                                vertAlign: i.VerticalAlign.Middle
                            }
                        };
                    n.paintTo(t, h)
                }
            }
            class l {
                constructor(t, e, n, o) {
                    this.prevPointSignX = t, this.prevPointSignY = e, this.nextPointSignX = n, this.nextPointSignY = o
                }
            }! function(t) {
                t.rightUp = new l(1, 0, 0, 1), t.rightDown = new l(0, 1, -1, 0), t.leftDown = new l(-1, 0, 0, -1),
                    t.leftUp = new l(0, -1, 1, 0)
            }(o || (o = {}))
        },
        138605(t, e, n) {
            n.d(e, {
                PaneRendererLabelCenter: () => c,
                PaneRendererLabelDown: () => s,
                PaneRendererLabelLeft: () => a,
                PaneRendererLabelRight: () => l,
                PaneRendererLabelUp: () => i
            });
            var o = n(431172),
                r = n(800067);
            class i extends r.PaneRendererLabelBase {
                _calcBoundingBox(t) {
                    const e = t.center - t.shapeWidth / 2,
                        n = t.center + t.shapeWidth / 2,
                        r = t.y + t.vertOffset,
                        i = t.y + t.shapeHeight + t.vertOffset,
                        s = new o.Point(e, r),
                        a = new o.Point(n, i);
                    return (0, o.box)(s, a)
                }
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: i
                    } = t, s = this._lineWidth(t) % 2 ? .5 : 0, a = Math.max(1, Math.floor(o)) % 2 ? .5 : 0, l = this._getArrowSize(e);
                    let c = Math.round(l * o);
                    (a + c) % 1 != s % 1 && (c += .5);
                    let h = Math.round(e.shapeWidth / 2 * o);
                    (a + h) % 1 != s % 1 && (h += .5);
                    const d = Math.round(e.center * o) + a,
                        u = Math.round((e.y + e.vertOffset) * i) + s,
                        f = d - c,
                        g = Math.round((e.y + e.vertOffset + l) * i) + s,
                        x = d + c,
                        p = d + h,
                        _ = Math.round((e.y + e.vertOffset + l + e.shapeHeight) * i) + s,
                        w = d - h;
                    n.moveTo(f, g), n.lineTo(d, u), n.lineTo(x, g), e.shapeWidth <= 2 * l ? (n.lineTo(p, g), this._drawCorner(t, p, _, r.CornerVectorsClockwise.rightDown), this._drawCorner(t, w, _, r.CornerVectorsClockwise.leftDown), n.lineTo(w, g)) : (this._drawCorner(t, p, g, r.CornerVectorsClockwise.rightUp), this._drawCorner(t, p, _, r.CornerVectorsClockwise.rightDown), this._drawCorner(t, w, _, r.CornerVectorsClockwise.leftDown), this._drawCorner(t, w, g, r.CornerVectorsClockwise.leftUp)), n.lineTo(f, g)
                }
                _getVerticalTextOffset(t) {
                    return t.shapeHeight / 2 + this._getArrowSize(t)
                }
                _calcVertOffset(t) {
                    return Math.sign(t.vertOffset) >= 0 ? t.vertOffset : t.vertOffset - t.shapeHeight
                }
            }
            class s extends r.PaneRendererLabelBase {
                _calcBoundingBox(t) {
                    const e = t.center - t.shapeWidth / 2,
                        n = t.center + t.shapeWidth / 2,
                        r = t.y - t.shapeHeight + t.vertOffset,
                        i = t.y + t.vertOffset,
                        s = new o.Point(e, r),
                        a = new o.Point(n, i);
                    return (0, o.box)(s, a)
                }
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: i
                    } = t, s = this._lineWidth(t) % 2 ? .5 : 0, a = Math.max(1, Math.floor(o)) % 2 ? .5 : 0, l = this._getArrowSize(e);
                    let c = Math.round(l * o);
                    (a + c) % 1 != s % 1 && (c += .5);
                    let h = Math.round(e.shapeWidth / 2 * o);
                    (a + h) % 1 != s % 1 && (h += .5);
                    const d = Math.round(e.center * o) + a,
                        u = Math.round((e.y + e.vertOffset) * i) + s,
                        f = d + c,
                        g = Math.round((e.y + e.vertOffset - l) * i) + s,
                        x = d - c,
                        p = d + h,
                        _ = Math.round((e.y + e.vertOffset - e.shapeHeight - l) * i) + s,
                        w = d - h;
                    n.moveTo(f, g), n.lineTo(d, u), n.lineTo(x, g), e.shapeWidth <= 2 * l ? (n.lineTo(w, g), this._drawCorner(t, w, _, r.CornerVectorsClockwise.leftUp), this._drawCorner(t, p, _, r.CornerVectorsClockwise.rightUp), n.lineTo(p, g)) : (this._drawCorner(t, w, g, r.CornerVectorsClockwise.leftDown), this._drawCorner(t, w, _, r.CornerVectorsClockwise.leftUp), this._drawCorner(t, p, _, r.CornerVectorsClockwise.rightUp), this._drawCorner(t, p, g, r.CornerVectorsClockwise.rightDown)), n.lineTo(f, g)
                }
                _getVerticalTextOffset(t) {
                    return -t.shapeHeight / 2 - this._getArrowSize(t)
                }
                _calcVertOffset(t) {
                    return Math.sign(t.vertOffset) <= 0 ? t.vertOffset : t.vertOffset + t.shapeHeight
                }
            }
            class a extends r.PaneRendererLabelBase {
                _calcBoundingBox(t) {
                    const e = t.center,
                        n = t.center + t.shapeWidth,
                        r = t.y - t.shapeHeight / 2 + t.vertOffset,
                        i = t.y + t.shapeHeight / 2 + t.vertOffset,
                        s = new o.Point(e, r),
                        a = new o.Point(n, i);
                    return (0, o.box)(s, a)
                }
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: i
                    } = t, s = this._lineWidth(t) % 2 ? .5 : 0, a = this._getArrowSize(e), l = this._hasText(e), c = l ? e.shapeHeight / 2 : a, h = Math.round(e.center * o) + s, d = Math.round((e.y + e.vertOffset) * i) + s, u = Math.round((e.center + a) * o) + s, f = Math.round((e.y + e.vertOffset + a) * i) + s, g = Math.round((e.y + e.vertOffset - a) * i) + s, x = Math.round((e.y + e.vertOffset - c) * i) + s, p = Math.round((e.center + e.shapeWidth + a) * o) + s, _ = Math.round((e.y + e.vertOffset + c) * i) + s;
                    n.moveTo(u, f), n.lineTo(h, d), n.lineTo(u, g), l ? this._drawCorner(t, u, x, r.CornerVectorsClockwise.leftUp) : n.lineTo(u, x), this._drawCorner(t, p, x, r.CornerVectorsClockwise.rightUp), this._drawCorner(t, p, _, r.CornerVectorsClockwise.rightDown), l ? this._drawCorner(t, u, _, r.CornerVectorsClockwise.leftDown) : n.lineTo(u, _), n.lineTo(u, f)
                }
                _getHorizontalTextOffset(t) {
                    return t.shapeWidth / 2 + this._getArrowSize(t)
                }
            }
            class l extends r.PaneRendererLabelBase {
                _calcBoundingBox(t) {
                    const e = t.center - t.shapeWidth,
                        n = t.center,
                        r = t.y - t.shapeHeight / 2 + t.vertOffset,
                        i = t.y + t.shapeHeight / 2 + t.vertOffset,
                        s = new o.Point(e, r),
                        a = new o.Point(n, i);
                    return (0, o.box)(s, a)
                }
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: i
                    } = t, s = this._lineWidth(t) % 2 ? .5 : 0, a = this._getArrowSize(e), l = this._hasText(e), c = l ? e.shapeHeight / 2 : a, h = Math.round(e.center * o) + s, d = Math.round((e.y + e.vertOffset) * i) + s, u = Math.round((e.center - a) * o) + s, f = Math.round((e.y + e.vertOffset - a) * i) + s, g = Math.round((e.y + e.vertOffset + a) * i) + s, x = Math.round((e.y + e.vertOffset - c) * i) + s, p = Math.round((e.center - e.shapeWidth - a) * o) + s, _ = Math.round((e.y + e.vertOffset + c) * i) + s;
                    n.moveTo(u, f), n.lineTo(h, d), n.lineTo(u, g), l ? this._drawCorner(t, u, _, r.CornerVectorsClockwise.rightDown) : n.lineTo(u, _), this._drawCorner(t, p, _, r.CornerVectorsClockwise.leftDown), this._drawCorner(t, p, x, r.CornerVectorsClockwise.leftUp), l ? this._drawCorner(t, u, x, r.CornerVectorsClockwise.rightUp) : n.lineTo(u, x), n.lineTo(u, f)
                }
                _getHorizontalTextOffset(t) {
                    return -t.shapeWidth / 2 - this._getArrowSize(t)
                }
            }
            class c extends r.PaneRendererLabelBase {
                _calcBoundingBox(t) {
                    const e = t.center - t.shapeWidth / 2,
                        n = t.center + t.shapeWidth / 2,
                        r = t.y - t.shapeHeight / 2 + t.vertOffset,
                        i = t.y + t.shapeHeight / 2 + t.vertOffset,
                        s = new o.Point(e, r),
                        a = new o.Point(n, i);
                    return (0, o.box)(s, a)
                }
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: i
                    } = t, s = this._lineWidth(t) % 2 ? .5 : 0, a = e.shapeHeight / 2, l = e.shapeWidth / 2, c = Math.round(e.center * o) + s, h = Math.round((e.center - l) * o) + s, d = Math.round((e.center + l) * o) + s, u = Math.round((e.y + e.vertOffset - a) * i) + s, f = Math.round((e.y + e.vertOffset + a) * i) + s;
                    n.moveTo(c, u), this._drawCorner(t, d, u, r.CornerVectorsClockwise.rightUp), this._drawCorner(t, d, f, r.CornerVectorsClockwise.rightDown), this._drawCorner(t, h, f, r.CornerVectorsClockwise.leftDown), this._drawCorner(t, h, u, r.CornerVectorsClockwise.leftUp), n.lineTo(c, u)
                }
            }
        },
        845478(t, e, n) {
            n.d(e, {
                PaneRendererSquare: () => i
            });
            var o = n(431172),
                r = n(384157);
            class i extends r.PaneRendererAbstractFillStrokeShape {
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: r
                    } = t, i = Math.max(1, Math.floor(o)) % 2 ? .5 : 0, s = this._lineWidth(t) % 2 ? .5 : 0;
                    let a = Math.round(e.height / 2 * r);
                    (i + a) % 1 != s % 1 && (a += .5);
                    const l = Math.round(e.center * o) + i,
                        c = Math.round((e.y + e.vertOffset) * r) + i,
                        h = l - a,
                        d = c - a,
                        u = l + a,
                        f = c + a;
                    n.rect(h, d, u - h, f - d)
                }
                _calcBoundingBox(t) {
                    const e = t.height,
                        n = Math.round(e / 2),
                        r = t.center - n,
                        i = t.vertOffset,
                        s = t.y + i - n,
                        a = r,
                        l = r + e,
                        c = s,
                        h = s + e,
                        d = new o.Point(a, c),
                        u = new o.Point(l, h);
                    let f = (0, o.box)(d, u);
                    const g = super._calcBoundingBox(t);
                    return g && (f = this._unionBox(f, g)), f
                }
            }
        },
        666182(t, e, n) {
            n.d(e, {
                PaneRendererTriangleApexDown: () => a,
                PaneRendererTriangleApexUp: () => s
            });
            var o = n(431172),
                r = n(384157);
            class i extends r.PaneRendererAbstractFillStrokeShape {
                _calcBoundingBox(t) {
                    const e = t.width,
                        n = t.height,
                        r = e / 2,
                        i = Math.round(n / 3),
                        s = t.center,
                        a = t.vertOffset - 2 * i,
                        l = t.y + a,
                        c = s - r,
                        h = s + r,
                        d = l,
                        u = l + n,
                        f = new o.Point(c, d),
                        g = new o.Point(h, u);
                    let x = (0, o.box)(f, g);
                    const p = super._calcBoundingBox(t);
                    return p && (x = this._unionBox(x, p)), x
                }
            }
            class s extends i {
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: r
                    } = t, i = e.width, s = e.height, a = Math.round(s / 3), l = e.vertOffset - 2 * a, c = this._lineWidth(t) % 2 ? .5 : 0, h = Math.max(1, Math.floor(o)), d = h % 2 ? .5 : 0;
                    let u = Math.round(i * o);
                    u % 2 != h % 2 && (u += 1);
                    const f = Math.round(e.center * o) + d,
                        g = Math.round((e.y + l) * r),
                        x = f + u / 2,
                        p = Math.round((e.y + l + s) * r) + c,
                        _ = f - u / 2;
                    n.moveTo(f, g), n.lineTo(x, p), n.lineTo(_, p), n.lineTo(f, g)
                }
            }
            class a extends i {
                _drawItemShape(t, e) {
                    const {
                        context: n,
                        horizontalPixelRatio: o,
                        verticalPixelRatio: r
                    } = t, i = e.width, s = e.height, a = Math.round(s / 3), l = e.vertOffset - a, c = this._lineWidth(t) % 2 ? .5 : 0, h = Math.max(1, Math.floor(o)), d = h % 2 ? .5 : 0;
                    let u = Math.round(i * o);
                    u % 2 != h % 2 && (u += 1);
                    const f = Math.round(e.center * o) + d,
                        g = Math.round((e.y + l) * r) + c,
                        x = f + u / 2,
                        p = Math.round((e.y + l + s) * r),
                        _ = f - u / 2;
                    n.moveTo(_, g), n.lineTo(x, g), n.lineTo(f, p), n.lineTo(_, g)
                }
            }
        },
        141064(t, e, n) {
            n.d(e, {
                PaneRendererXCross: () => i
            });
            var o = n(431172),
                r = n(384157);
            class i extends r.PaneRendererAbstractStrokeShape {
                _drawItemShapeUsingCSSPixels(t, e) {
                    const n = e.width,
                        o = e.height,
                        r = e.center - n / 2,
                        i = e.vertOffset,
                        s = e.y - o / 2 + i;
                    t.moveTo(r, s), t.lineTo(r + n, s + o), t.moveTo(r, s + o), t.lineTo(r + n, s)
                }
                _calcBoundingBox(t) {
                    const e = t.width,
                        n = t.height,
                        r = t.center - e / 2,
                        i = t.vertOffset,
                        s = t.y - n / 2 + i,
                        a = r,
                        l = r + e,
                        c = s,
                        h = s + n,
                        d = new o.Point(a, c),
                        u = new o.Point(l, h);
                    let f = (0, o.box)(d, u);
                    const g = super._calcBoundingBox(t);
                    return g && (f = this._unionBox(f, g)), f
                }
            }
        },
        352857(t, e, n) {
            n.d(e, {
                SYNTHETIC_CHART_STYLES: () => r
            });
            var o = n(23132);
            const r = [o.ChartStyle.HeikinAshi, o.ChartStyle.Renko, o.ChartStyle.Kagi, o.ChartStyle.Range, o.ChartStyle.LineBreak, o.ChartStyle.PnF]
        },
        123166(t, e, n) {
            n.d(e, {
                convertDwgTextFormattingToObject: () => r
            });
            var o = n(461698);

            function r(t) {
                return {
                    bold: (t & o.DwgTextFormattingType.Bold) === o.DwgTextFormattingType.Bold,
                    italic: (t & o.DwgTextFormattingType.Italic) === o.DwgTextFormattingType.Italic
                }
            }
        },
        465730(t, e, n) {
            n.d(e, {
                DwgTableCellFontType: () => o
            });
            var o = function(t) {
                return t.Monospace = "monospace", t
            }({})
        },
        555318(t, e, n) {
            n.d(e, {
                MarkLocation: () => o
            });
            var o = function(t) {
                return t.AboveBar = "AboveBar", t.BelowBar = "BelowBar", t.Top = "Top", t.Bottom = "Bottom", t.Right = "Right", t.Left = "Left", t.Absolute = "Absolute", t.AbsoluteUp = "AbsoluteUp", t.AbsoluteDown = "AbsoluteDown", t
            }({})
        },
        776701(t, e, n) {
            n.d(e, {
                PlotSymbolSize: () => o
            });
            var o = function(t) {
                return t.Auto = "auto", t.Tiny = "tiny", t.Small = "small", t.Normal = "normal", t.Large = "large", t.Huge = "huge", t
            }({})
        }
    }
]);