"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [1321, 66866], {
        601554(t, o, l) {
            l.d(o, {
                calculateFontSize: () => h,
                getPreparedTextMeasurements: () => a
            });
            var n = l(826408),
                e = l(85701),
                i = l(962611),
                r = l(998176),
                u = l(903919);

            function a(t, o, l, n) {
                if (t.size) return t;
                for (let e = n.minAllowedFontSize; e <= n.maxAllowedFontSize; e++) {
                    const r = l.get(e) ? ? new i.TextWidthCache;
                    l.set(e, r), t.set(e, f(o, e, r, n.maxSymbols))
                }
                return t
            }

            function f(t, o, l, n) {
                t.font = (0, e.makeFont)(o, r.CHART_FONT_FAMILY_WV.value());
                const i = new Map;
                for (let o = 1; o <= n; o++) i.set(o, l.measureText(t, new Array(o + 1).join("0")));
                const u = l.yMidCorrection(t, "0"),
                    a = l.getMetrics(t, "0");
                return {
                    widths: i,
                    actualFontHeight: a.fontBoundingBoxDescent + a.fontBoundingBoxAscent,
                    yCorrection: u
                }
            }

            function h(t, o, l, e, i, r) {
                const f = a(i, l, e, r),
                    {
                        maxAllowedFontSize: h,
                        minAllowedFontSize: m,
                        fontSizeCoeff: c,
                        horzCellMinMargin: s,
                        horzCellMarginsCoeff: g
                    } = r;
                let C = h;
                const d = t => m + t;
                for (const l of t) {
                    if (!C) break;
                    const {
                        box: t,
                        label: e
                    } = l, i = Math.floor(t.max.x - t.min.x) / o.horizontalPixelRatio, r = (t.max.y - t.min.y) / o.verticalPixelRatio, a = Math.round(r * c);
                    if (a < m) {
                        C = 0;
                        break
                    }
                    C > a && (C = a);
                    const h = d((0, u.lowerboundExt)(d, e, (t, o) => {
                        var l, e;
                        return (l = t, e = o, (0, n.ensureDefined)(f.get(l) ? .widths.get(e.length))) < i - Math.max(s, 2 * g * d(t))
                    }, 0, C - m + 1));
                    if (h < C + 1 && (C = h - 1), C < m) {
                        C = 0;
                        break
                    }
                }
                return C ? {
                    fontSize: C,
                    yMidCorrection: (x = C, (0, n.ensureDefined)(f.get(x) ? .yCorrection))
                } : null;
                var x
            }
        },
        913853(t, o, l) {
            l.d(o, {
                compactCandleLeftRight: () => C,
                footprintColumnsLeftRight: () => g,
                leftColumnAreaLeftRight: () => d,
                rightColumnAreaLeftRight: () => x,
                rowTopBottom: () => c,
                summaryArea2ColumnsLeftRight: () => p,
                volumeFootprintCoordinateSpace: () => b
            });
            var n = l(431172),
                e = l(903919),
                i = l(377904),
                r = l(230487),
                u = l(497504);

            function a(t, o) {
                const {
                    horizontalPixelRatio: l
                } = o, n = Math.round(1e3 * (t.right - t.left)) / 1e3, e = n * l, i = Math.round(t.center * l), r = Math.round(.35 * n * l), u = Math.round(.2 * n * .5 * l), a = i - r - u, f = i + u + 1;
                return {
                    barLeft: Math.round(t.left * l),
                    barRight: Math.round(t.right * l),
                    barWidthPx: e,
                    outerField: Math.floor(.5 * (e - (2 * r + 2 * u + 1))),
                    candleZone: {
                        left: i - u,
                        right: f
                    },
                    leftColumn: {
                        left: a,
                        right: a + r
                    },
                    rightColumn: {
                        left: f,
                        right: f + r
                    },
                    totalColumn: {
                        left: f,
                        right: f + 2 * r
                    }
                }
            }

            function f(t) {
                return Math.max(1, Math.floor(1 * t.horizontalPixelRatio))
            }

            function h(t, o) {
                const {
                    horizontalPixelRatio: l
                } = o, n = Math.max(1, Math.floor(l)), e = f(o), i = t - e >= n ? e : 0, r = Math.min(Math.round(3 * l), t - i);
                return r < n ? null : {
                    width: r,
                    offset: i
                }
            }

            function m(t, o, l, n, e) {
                const r = function(t) {
                    return t === i.VolumeFootprintTypeValues.BuyAndSell || t === i.VolumeFootprintTypeValues.Ladder
                }(o);
                return !n || t.barWidthPx < 10 * e.horizontalPixelRatio ? r ? {
                    sell: null,
                    buy: null,
                    leftColumn: t.leftColumn,
                    rightColumn: t.rightColumn
                } : {
                    sell: null,
                    buy: null,
                    leftColumn: t.totalColumn,
                    rightColumn: t.totalColumn
                } : r ? l === i.VolumeFootprintDisplayMode.Profile ? function(t, o) {
                    const l = t.leftColumn.right - t.leftColumn.left,
                        n = h(Math.floor(.25 * l), o);
                    if (null === n) return {
                        sell: null,
                        buy: null,
                        leftColumn: t.leftColumn,
                        rightColumn: t.rightColumn
                    };
                    const e = n.width + n.offset;
                    return {
                        sell: {
                            left: t.leftColumn.right - n.width,
                            right: t.leftColumn.right
                        },
                        buy: {
                            left: t.rightColumn.left,
                            right: t.rightColumn.left + n.width
                        },
                        leftColumn: {
                            left: t.leftColumn.left,
                            right: t.leftColumn.right - e
                        },
                        rightColumn: {
                            left: t.rightColumn.left + e,
                            right: t.rightColumn.right
                        }
                    }
                }(t, e) : function(t, o) {
                    const l = t.leftColumn.right - t.leftColumn.left,
                        n = Math.max(0, l - Math.max(1, Math.round(2 * o.horizontalPixelRatio))),
                        e = h(t.outerField + n, o);
                    if (null === e) return {
                        sell: null,
                        buy: null,
                        leftColumn: t.leftColumn,
                        rightColumn: t.rightColumn
                    };
                    const i = t => Math.min(n, Math.max(0, e.width + e.offset - t)),
                        r = {
                            left: t.leftColumn.left + i(t.leftColumn.left - t.barLeft),
                            right: t.leftColumn.right
                        },
                        u = {
                            left: t.rightColumn.left,
                            right: t.rightColumn.right - i(t.barRight - t.rightColumn.right)
                        },
                        a = Math.min(r.left, Math.max(t.barLeft + e.width, r.left - e.offset)),
                        f = Math.max(u.right, Math.min(t.barRight - e.width, u.right + e.offset));
                    return {
                        sell: {
                            left: a - e.width,
                            right: a
                        },
                        buy: {
                            left: f,
                            right: f + e.width
                        },
                        leftColumn: r,
                        rightColumn: u
                    }
                }(t, e) : l === i.VolumeFootprintDisplayMode.Profile ? function(t, o) {
                    const l = t.totalColumn.right - t.totalColumn.left,
                        n = Math.floor(.25 * l) - f(o),
                        e = h(Math.floor(.5 * Math.max(0, n)), o);
                    if (null === e) return {
                        sell: null,
                        buy: null,
                        leftColumn: t.totalColumn,
                        rightColumn: t.totalColumn
                    };
                    const i = t.totalColumn.left + e.offset,
                        r = i + e.width + e.offset,
                        u = {
                            left: r + e.width + e.offset,
                            right: t.totalColumn.right
                        };
                    return {
                        sell: {
                            left: i,
                            right: i + e.width
                        },
                        buy: {
                            left: r,
                            right: r + e.width
                        },
                        leftColumn: u,
                        rightColumn: u
                    }
                }(t, e) : function(t, o) {
                    const l = t.totalColumn.right - t.totalColumn.left,
                        n = h(Math.floor(.25 * l), o);
                    if (null === n) return {
                        sell: null,
                        buy: null,
                        leftColumn: t.totalColumn,
                        rightColumn: t.totalColumn
                    };
                    const e = t.totalColumn.left + n.offset,
                        i = t.totalColumn.right + n.offset,
                        r = {
                            left: e + n.width,
                            right: t.totalColumn.right
                        };
                    return {
                        sell: {
                            left: e,
                            right: e + n.width
                        },
                        buy: {
                            left: i,
                            right: i + n.width
                        },
                        leftColumn: r,
                        rightColumn: r
                    }
                }(t, e)
            }

            function c(t, o, l, n, e) {
                const i = Math.round(t.priceToCoordinate(n + l, o) * e.verticalPixelRatio),
                    r = Math.round(t.priceToCoordinate(n, o) * e.verticalPixelRatio),
                    u = Math.max(1, Math.floor(1 * e.verticalPixelRatio));
                return {
                    top: Math.min(i, r),
                    bottom: Math.max(i, r) - u
                }
            }

            function s(t, o, l, n) {
                const e = Math.round(t.priceToCoordinate(l, o) * n.verticalPixelRatio);
                return {
                    top: e - Math.max(1, Math.floor(1 * n.verticalPixelRatio)),
                    bottom: e
                }
            }

            function g(t, o, l) {
                const {
                    leftColumn: n,
                    rightColumn: e
                } = m(a(t, o), l.volumeFootprintType, l.displayMode, l.imbalanceVisible, o);
                return {
                    leftColumn: n,
                    rightColumn: e
                }
            }

            function C(t, o) {
                const {
                    horizontalPixelRatio: l
                } = o, n = (0, u.alignedCandlestickWidth)(t.right - t.left, l), e = Math.round(t.center * l) - Math.floor(.5 * n);
                return {
                    left: e,
                    right: e + n
                }
            }

            function d(t, o) {
                return a(t, o).leftColumn
            }

            function x(t, o) {
                return a(t, o).rightColumn
            }

            function p(t, o) {
                const l = a(t, o);
                return {
                    left: l.leftColumn.left,
                    right: l.rightColumn.right
                }
            }
            const M = ({
                min: t,
                max: o
            }, l) => Math.round((o.x - t.x) * l);

            function b(t) {
                const {
                    timeScale: o,
                    priceScale: l,
                    volumeFootprint: i,
                    rowSize: u,
                    firstValue: f,
                    bar: h,
                    pixelRatioInfo: g,
                    volumeFootprintType: C,
                    displayMode: d,
                    imbalanceVisible: x
                } = t, [p, b] = (0, e.minMax)([h[r.SeriesPlotIndex.Low], ...(0, e.calculateMinMax)(i.levels, t => t.price)]), w = o.barBorders(i.index), y = w.right - w.left, v = a(w, g), R = m(v, C, d, x, g), {
                    leftColumn: P,
                    rightColumn: F
                } = R, z = t => {
                    const {
                        top: o,
                        bottom: e
                    } = c(l, f, u, t, g);
                    return (0, n.box)((0, n.point)(P.left, o), (0, n.point)(P.right, e))
                }, A = t => {
                    const {
                        top: o,
                        bottom: e
                    } = c(l, f, u, t, g);
                    return (0, n.box)((0, n.point)(F.left, o), (0, n.point)(F.right, e))
                };
                return {
                    leftRowAreaBox: z,
                    rightRowAreaBox: A,
                    percentLeftRowAreaBox: (t, o) => {
                        const l = z(t),
                            {
                                min: e,
                                max: i
                            } = l;
                        return (0, n.box)((0, n.point)(i.x - M(l, o), e.y), i)
                    },
                    percentRightRowAreaBox: (t, o) => {
                        const l = A(t),
                            {
                                min: e,
                                max: i
                            } = l;
                        return (0, n.box)(e, (0, n.point)(e.x + M(l, o), i.y))
                    },
                    levelBox: t => {
                        const {
                            top: o,
                            bottom: e
                        } = s(l, f, t, g);
                        return (0, n.box)((0, n.point)(P.left, o), (0, n.point)(F.right, e))
                    },
                    profileTotalLevelBox: t => {
                        const {
                            top: o,
                            bottom: e
                        } = s(l, f, t, g);
                        return (0, n.box)((0, n.point)(v.leftColumn.right, o), (0, n.point)(v.totalColumn.right, e))
                    },
                    compactLevelBox: t => {
                        const {
                            top: o,
                            bottom: e
                        } = s(l, f, t, g);
                        return (0, n.box)((0, n.point)(Math.max(v.leftColumn.left, v.barLeft), o), (0, n.point)(Math.min(v.rightColumn.right, v.barRight), e))
                    },
                    showLevelTitles: () => y >= 330,
                    summaryArea2ColumnsMode: () => {
                        const t = c(l, f, u, p, g),
                            o = c(l, f, u, b, g),
                            e = Math.max(t.bottom, o.bottom),
                            {
                                left: i
                            } = v.leftColumn,
                            {
                                right: r
                            } = v.rightColumn;
                        return {
                            box: (0, n.box)((0, n.point)(i, e), (0, n.point)(r, e + (t.bottom - t.top))),
                            marginTop: Math.round(5 * g.verticalPixelRatio)
                        }
                    },
                    summaryArea1ColumnMode: () => {
                        const t = c(l, f, u, p, g),
                            o = c(l, f, u, b, g),
                            e = Math.max(t.bottom, o.bottom),
                            {
                                left: i
                            } = v.candleZone,
                            {
                                right: r
                            } = v.totalColumn;
                        return {
                            box: (0, n.box)((0, n.point)(i, e), (0, n.point)(r, e + (t.bottom - t.top))),
                            marginTop: Math.round(5 * g.verticalPixelRatio)
                        }
                    },
                    imbalanceBox: (t, o) => {
                        const e = "sell" === o ? R.sell : R.buy;
                        if (null === e) return null;
                        const {
                            top: i,
                            bottom: r
                        } = c(l, f, u, t, g);
                        return (0, n.box)((0, n.point)(e.left, i), (0, n.point)(e.right, r))
                    }
                }
            }
        },
        485540(t, o, l) {
            function n(t) {
                const o = t.quotesProvider().quotes().value() ? .min_contract;
                return void 0 !== o && o > 0 ? o : void 0
            }

            function e(t) {
                const o = n(t);
                return void 0 !== o ? function(t) {
                    const [o, l = "0"] = t.toString().split("e"), n = o.split(".")[1] ? ? "";
                    return Math.max(0, n.length - Number(l))
                }(o) : t.symbolInfo() ? .volume_precision ? ? 0
            }
            l.d(o, {
                volumeFootprintMinContract: () => n,
                volumeFootprintVolumePrecision: () => e
            })
        }
    }
]);