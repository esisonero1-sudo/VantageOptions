"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [17588], {
        742576(e, r, t) {
            t.d(r, {
                getChartWireFormat: () => l
            });
            var o = t(556403),
                s = t(154590),
                a = t(762304);
            let i = null;

            function l() {
                return i ? ? = {
                    unpackNonSeriesData: s.unpackNonSeriesDataCompressed,
                    encodeSymbol: o.encodeExtendedSymbolStructural,
                    extractSymbolFeaturesets: {
                        payAttentionToTickerNotSymbol: !1,
                        chartingLibrarySingleSymbolRequest: !1,
                        useTickerOnSymbolInfoUpdate: !1,
                        uppercaseInstrumentNames: (0, a.isFeaturesetEnabled)("uppercase_instrument_names")
                    }
                }, i
            }
        },
        757884(e, r, t) {
            t.d(r, {
                createChartSession: () => a
            });
            var o = t(479862),
                s = t(742576);

            function a(e, r = !1) {
                return new o.ChartSession(e, (0, s.getChartWireFormat)(), r)
            }
        },
        345228(e, r, t) {
            t.d(r, {
                AsyncResourceWrapper: () => o
            });
            class o {
                destroy() {
                    this._resource.resource && this._destroyFn ? .(this._resource.resource), this._resource = {
                        pendingResource: Promise.reject("Resource is destroyed").catch(() => {})
                    }, this._callbacks = [], this._destroyed = !0
                }
                callFunction(e) {
                    this._destroyed || (this._resource.resource ? e(this._resource.resource) : this._callbacks.push(e))
                }
                get() {
                    return this._destroyed || !this._resource.resource ? null : this._resource.resource
                }
                promise() {
                    return this._resource.pendingResource
                }
                constructor(e, r) {
                    this._destroyed = !1, this._callbacks = [], this._resource = {
                        pendingResource: e
                    }, this._destroyFn = r, e.then(e => {
                        if (this._destroyed) this._destroyFn ? .(e);
                        else {
                            this._resource.resource = e;
                            for (const r of this._callbacks) r(e)
                        }
                    }).finally(() => {
                        this._callbacks = []
                    })
                }
            }
        },
        138615(e, r, t) {
            t.d(r, {
                WatchedObject: () => i
            });
            var o = t(478243),
                s = t(461165);

            function a(e, r) {
                return (0, o.deepEquals)(e, r)[0]
            }
            class i extends s.WatchedValue {
                setValue(e, r) {
                    !r && this._comparator(this.value(), e) || super.setValue(e, r)
                }
                constructor(e, r = a) {
                    super(e), this._comparator = r
                }
            }
        },
        85964(e, r, t) {
            t.d(r, {
                DateFormatter: () => a
            });
            var o = t(800363);
            class s {
                format(e) {
                    return this._dateFormatFunc(e, !1)
                }
                formatLocal(e) {
                    return this._dateFormatFunc(e, !0)
                }
                parse(e) {
                    return "" === e ? {
                        res: !1
                    } : {
                        res: !0,
                        value: e
                    }
                }
                constructor(e = "yyyy-MM-dd", r = !1, t = "UTC") {
                    this._dateFormatFunc = r ? (0, o.getDateFormatWithWeekday)(e, t) : o.dateFormatFunctions[e]
                }
            }
            class a {
                format(e) {
                    return a._customFormatter ? a._customFormatter.format(e) : this._dateFormatterInstance.format(e)
                }
                formatLocal(e) {
                    return a._customFormatter ? a._customFormatter.formatLocal(e) : this._dateFormatterInstance.formatLocal(e)
                }
                parse(e) {
                    return a._customFormatter ? a._customFormatter.parse(e) : this._dateFormatterInstance.parse(e)
                }
                static setCustomFormatter(e) {
                    a._customFormatter = e
                }
                constructor(e, r, t) {
                    this._dateFormatterInstance = new s(e, r, t)
                }
            }
            a._customFormatter = null
        },
        768830(e, r, t) {
            t.d(r, {
                DateTimeFormatter: () => l
            });
            var o = t(476713),
                s = t(85964),
                a = t(655465);
            const i = {
                dateFormat: "yyyy-MM-dd",
                withWeekday: !1,
                timeFormat: o.hourMinuteSecondFormat,
                dateTimeSeparator: " "
            };
            class l {
                format(e, r) {
                    const t = r ? .dateTimeSeparator ? ? this._separator;
                    return `${this._dateFormatter.format(e)}${t}${this._timeFormatter.format(e)}`
                }
                formatLocal(e, r) {
                    const t = r ? .dateTimeSeparator ? ? this._separator;
                    return `${this._dateFormatter.formatLocal(e)}${t}${this._timeFormatter.formatLocal(e)}`
                }
                constructor(e = {}) {
                    const r = Object.assign({}, i, e);
                    this._dateFormatter = new s.DateFormatter(r.dateFormat, r.withWeekday, r.timezone), this._timeFormatter = new a.TimeFormatter(r.timeFormat), this._separator = r.dateTimeSeparator
                }
            }
        },
        184267(e, r, t) {
            t.d(r, {
                NumericFormatter: () => a
            });
            var o = t(368392),
                s = t(282653);
            class a {
                format(e, r = {}) {
                    if (!Number.isFinite(e)) return String(e);
                    const {
                        ignoreLocaleNumberFormat: t = this._options.ignoreLocaleNumberFormat,
                        noExponentialForm: i = this._options.noExponentialForm
                    } = r, {
                        minPrecision: l,
                        precision: n
                    } = this._options, c = (0, s.getNumberFormat)(t);
                    return void 0 === n ? a._formatNoEImpl(e, c, n, l) : (0, o.formatNumber)(e, c, n, i, l)
                }
                parse(e, r) {
                    const {
                        ignoreLocaleNumberFormat: t,
                        precision: a
                    } = this._options, i = (0, s.getNumberFormat)(t || r ? .ignoreLocaleNumberFormat);
                    let l = (0, o.parseNumber)(e, i);
                    return Number.isFinite(l) ? (a && (l = +l.toFixed(a)), {
                        res: !0,
                        value: l
                    }) : {
                        res: !1
                    }
                }
                static formatNoE(e, r) {
                    return this._formatNoEImpl(e, r)
                }
                static _formatNoEImpl(e, r, t, s) {
                    return Number.isFinite(e) ? (r = r ? ? {
                        groupingSeparator: "",
                        decimalSign: "."
                    }, (0, o.formatNumber)(e, r, t, !0, s)) : String(e)
                }
                constructor(e = {}) {
                    this._options = e
                }
            }
        },
        402536(e, r, t) {
            t.d(r, {
                PercentageFormatter: () => a
            });
            var o = t(965735),
                s = t(489823);
            class a extends s.PriceFormatter {
                state() {
                    return { ...super.state(),
                        percent: !0
                    }
                }
                parse(e, r) {
                    return e = e.replace("%", ""), super.parse(e, r)
                }
                format(e, r = {}) {
                    const {
                        useRtlFormat: t = !0
                    } = r, s = super.format(e, { ...r,
                        useRtlFormat: !1
                    }) + "%";
                    return t ? (0, o.forceLTRStr)(s) : s
                }
                static serialize(e) {
                    return e.state()
                }
                static deserialize(e) {
                    return new a(e)
                }
                constructor(e = {}) {
                    void 0 !== e.decimalPlaces && (e.priceScale = Math.pow(10, e.decimalPlaces)), super(e), this.type = "percentage"
                }
            }
        },
        476713(e, r, t) {
            t.d(r, {
                TimeHoursFormat: () => d,
                hourMinuteFormat: () => i,
                hourMinuteNonZeroSecondFormat: () => s,
                hourMinuteSecondFormat: () => o,
                hourMinuteSecondMillisecFormat: () => a,
                twelveHourMinuteFormat: () => c,
                twelveHourMinuteNonZeroSecondFormat: () => n,
                twelveHourMinuteSecondFormat: () => l
            });
            const o = "%h:%m:%s",
                s = "%h:%m:%s+",
                a = "%h:%m:%s.%ss+",
                i = "%h:%m",
                l = "%h:%m:%s %ampm",
                n = "%h:%m:%s+ %ampm",
                c = "%h:%m %ampm";
            var d = function(e) {
                return e.TwentyFourHours = "24-hours", e.TwelveHours = "12-hours", e
            }({})
        },
        655465(e, r, t) {
            t.d(r, {
                TimeFormatter: () => i
            });
            var o = t(476713),
                s = t(639081);
            class a {
                format(e) {
                    return this._formatTime(e)
                }
                formatLocal(e) {
                    return this._formatTime(e, !0)
                }
                _formatTime(e, r = !1) {
                    let t = r ? e.getHours() : e.getUTCHours();
                    const o = r ? e.getMinutes() : e.getUTCMinutes(),
                        a = r ? e.getSeconds() : e.getUTCSeconds(),
                        i = r ? e.getMilliseconds() : e.getUTCMilliseconds();
                    let l = "";
                    this._isTwelveHoursFormat && (l = t >= 12 ? "PM" : "AM", t %= 12, t = t || 12);
                    let n = "",
                        c = !1;
                    for (let e = this._valuesAndDelimiters.length - 1; e >= 0; e--) {
                        const r = this._valuesAndDelimiters[e];
                        let d;
                        switch (r) {
                            case "%h":
                                d = (0, s.numberToStringWithLeadingZero)(t, 2);
                                break;
                            case "%m":
                                d = (0, s.numberToStringWithLeadingZero)(o, 2);
                                break;
                            case "%s+":
                                0 !== a ? d = (0, s.numberToStringWithLeadingZero)(a, 2) : (d = "", c = !0);
                                break;
                            case "%s":
                                d = (0, s.numberToStringWithLeadingZero)(a, 2);
                                break;
                            case "%ss":
                                d = (0, s.numberToStringWithLeadingZero)(i, 3);
                                break;
                            case "%ss+":
                                0 !== i ? d = (0, s.numberToStringWithLeadingZero)(i, 3) : (d = "", c = !0);
                                break;
                            case "%ampm":
                                d = l;
                                break;
                            default:
                                if (c) {
                                    c = !1;
                                    continue
                                }
                                d = r
                        }
                        n = d + n
                    }
                    return n
                }
                constructor(e) {
                    this._isTwelveHoursFormat = !1, this._valuesAndDelimiters = [];
                    const r = e || o.hourMinuteSecondFormat,
                        t = new RegExp("%h|%m|%s\\+|%ss\\+|%ss|%ampm|%s", "g");
                    let s = t.exec(r),
                        a = 0;
                    for (; null !== s;) {
                        const e = s[0];
                        "%ampm" === e && (this._isTwelveHoursFormat = !0);
                        const o = r.substring(a, s.index);
                        "" !== o && this._valuesAndDelimiters.push(o), this._valuesAndDelimiters.push(e), a = s.index + e.length, s = t.exec(r)
                    }
                }
            }
            class i {
                format(e) {
                    return i._customFormatter ? i._customFormatter.format(e) : this._timeFormatterInstance.format(e)
                }
                formatLocal(e) {
                    return i._customFormatter ? i._customFormatter.formatLocal(e) : this._timeFormatterInstance.formatLocal(e)
                }
                static setCustomFormatter(e) {
                    i._customFormatter = e
                }
                constructor(e) {
                    this._timeFormatterInstance = new a(e)
                }
            }
            i._customFormatter = null
        },
        238822(e, r, t) {
            t.d(r, {
                tryParseNamedRgba: () => s
            });
            const o = new Map([
                ["aliceblue", "#f0f8ff"],
                ["antiquewhite", "#faebd7"],
                ["aqua", "#00ffff"],
                ["aquamarine", "#7fffd4"],
                ["azure", "#f0ffff"],
                ["beige", "#f5f5dc"],
                ["bisque", "#ffe4c4"],
                ["black", "#000000"],
                ["blanchedalmond", "#ffebcd"],
                ["blue", "#0000ff"],
                ["blueviolet", "#8a2be2"],
                ["brown", "#a52a2a"],
                ["burlywood", "#deb887"],
                ["cadetblue", "#5f9ea0"],
                ["chartreuse", "#7fff00"],
                ["chocolate", "#d2691e"],
                ["coral", "#ff7f50"],
                ["cornflowerblue", "#6495ed"],
                ["cornsilk", "#fff8dc"],
                ["crimson", "#dc143c"],
                ["cyan", "#00ffff"],
                ["darkblue", "#00008b"],
                ["darkcyan", "#008b8b"],
                ["darkgoldenrod", "#b8860b"],
                ["darkgray", "#a9a9a9"],
                ["darkgreen", "#006400"],
                ["darkkhaki", "#bdb76b"],
                ["darkmagenta", "#8b008b"],
                ["darkolivegreen", "#556b2f"],
                ["darkorange", "#ff8c00"],
                ["darkorchid", "#9932cc"],
                ["darkred", "#8b0000"],
                ["darksalmon", "#e9967a"],
                ["darkseagreen", "#8fbc8f"],
                ["darkslateblue", "#483d8b"],
                ["darkslategray", "#2f4f4f"],
                ["darkturquoise", "#00ced1"],
                ["darkviolet", "#9400d3"],
                ["deeppink", "#ff1493"],
                ["deepskyblue", "#00bfff"],
                ["dimgray", "#696969"],
                ["dodgerblue", "#1e90ff"],
                ["feldspar", "#d19275"],
                ["firebrick", "#b22222"],
                ["floralwhite", "#fffaf0"],
                ["forestgreen", "#228b22"],
                ["fuchsia", "#ff00ff"],
                ["gainsboro", "#dcdcdc"],
                ["ghostwhite", "#f8f8ff"],
                ["gold", "#ffd700"],
                ["goldenrod", "#daa520"],
                ["gray", "#808080"],
                ["green", "#008000"],
                ["greenyellow", "#adff2f"],
                ["honeydew", "#f0fff0"],
                ["hotpink", "#ff69b4"],
                ["indianred", "#cd5c5c"],
                ["indigo", "#4b0082"],
                ["ivory", "#fffff0"],
                ["khaki", "#f0e68c"],
                ["lavender", "#e6e6fa"],
                ["lavenderblush", "#fff0f5"],
                ["lawngreen", "#7cfc00"],
                ["lemonchiffon", "#fffacd"],
                ["lightblue", "#add8e6"],
                ["lightcoral", "#f08080"],
                ["lightcyan", "#e0ffff"],
                ["lightgoldenrodyellow", "#fafad2"],
                ["lightgreen", "#90ee90"],
                ["lightgrey", "#d3d3d3"],
                ["lightpink", "#ffb6c1"],
                ["lightsalmon", "#ffa07a"],
                ["lightseagreen", "#20b2aa"],
                ["lightskyblue", "#87cefa"],
                ["lightslateblue", "#8470ff"],
                ["lightslategray", "#778899"],
                ["lightsteelblue", "#b0c4de"],
                ["lightyellow", "#ffffe0"],
                ["lime", "#00ff00"],
                ["limegreen", "#32cd32"],
                ["linen", "#faf0e6"],
                ["magenta", "#ff00ff"],
                ["maroon", "#800000"],
                ["mediumaquamarine", "#66cdaa"],
                ["mediumblue", "#0000cd"],
                ["mediumorchid", "#ba55d3"],
                ["mediumpurple", "#9370d8"],
                ["mediumseagreen", "#3cb371"],
                ["mediumslateblue", "#7b68ee"],
                ["mediumspringgreen", "#00fa9a"],
                ["mediumturquoise", "#48d1cc"],
                ["mediumvioletred", "#c71585"],
                ["midnightblue", "#191970"],
                ["mintcream", "#f5fffa"],
                ["mistyrose", "#ffe4e1"],
                ["moccasin", "#ffe4b5"],
                ["navajowhite", "#ffdead"],
                ["navy", "#000080"],
                ["oldlace", "#fdf5e6"],
                ["olive", "#808000"],
                ["olivedrab", "#6b8e23"],
                ["orange", "#ffa500"],
                ["orangered", "#ff4500"],
                ["orchid", "#da70d6"],
                ["palegoldenrod", "#eee8aa"],
                ["palegreen", "#98fb98"],
                ["paleturquoise", "#afeeee"],
                ["palevioletred", "#d87093"],
                ["papayawhip", "#ffefd5"],
                ["peachpuff", "#ffdab9"],
                ["peru", "#cd853f"],
                ["pink", "#ffc0cb"],
                ["plum", "#dda0dd"],
                ["powderblue", "#b0e0e6"],
                ["purple", "#800080"],
                ["red", "#ff0000"],
                ["rosybrown", "#bc8f8f"],
                ["royalblue", "#4169e1"],
                ["saddlebrown", "#8b4513"],
                ["salmon", "#fa8072"],
                ["sandybrown", "#f4a460"],
                ["seagreen", "#2e8b57"],
                ["seashell", "#fff5ee"],
                ["sienna", "#a0522d"],
                ["silver", "#c0c0c0"],
                ["skyblue", "#87ceeb"],
                ["slateblue", "#6a5acd"],
                ["slategray", "#708090"],
                ["snow", "#fffafa"],
                ["springgreen", "#00ff7f"],
                ["steelblue", "#4682b4"],
                ["tan", "#d2b48c"],
                ["teal", "#008080"],
                ["thistle", "#d8bfd8"],
                ["tomato", "#ff6347"],
                ["turquoise", "#40e0d0"],
                ["violet", "#ee82ee"],
                ["violetred", "#d02090"],
                ["wheat", "#f5deb3"],
                ["white", "#ffffff"],
                ["whitesmoke", "#f5f5f5"],
                ["yellow", "#ffff00"],
                ["yellowgreen", "#9acd32"]
            ]);

            function s(e) {
                const r = o.get(e);
                if (void 0 === r) return null;
                return [parseInt(r.slice(1, 3), 16), parseInt(r.slice(3, 5), 16), parseInt(r.slice(5, 7), 16), 1]
            }
        },
        953716(e, r, t) {
            t.d(r, {
                colorsPalette: () => h,
                getHexColorByName: () => u
            });
            const o = JSON.parse('{"color-white":"#ffffff","color-black":"#000000","color-transparent":"#00000000","color-cold-gray-50":"#F9F9F9","color-cold-gray-100":"#F2F2F2","color-cold-gray-150":"#EBEBEB","color-cold-gray-200":"#DBDBDB","color-cold-gray-250":"#C9C9C9","color-cold-gray-300":"#B8B8B8","color-cold-gray-350":"#A8A8A8","color-cold-gray-400":"#9C9C9C","color-cold-gray-450":"#8C8C8C","color-cold-gray-500":"#808080","color-cold-gray-550":"#707070","color-cold-gray-600":"#636363","color-cold-gray-650":"#555555","color-cold-gray-700":"#464646","color-cold-gray-750":"#303030","color-cold-gray-800":"#222222","color-cold-gray-850":"#131313","color-cold-gray-900":"#000000","color-cold-gray-950":"#000000","color-ripe-red-50":"#FFEBEC","color-ripe-red-100":"#FCCBCD","color-ripe-red-200":"#FAA1A4","color-ripe-red-300":"#F77C80","color-ripe-red-400":"#F7525F","color-ripe-red-500":"#F23645","color-ripe-red-600":"#CC2F3C","color-ripe-red-700":"#B22833","color-ripe-red-800":"#991F29","color-ripe-red-900":"#801922","color-ripe-red-a100":"#FF8080","color-ripe-red-a200":"#FF5252","color-ripe-red-a400":"#FF3333","color-ripe-red-a600":"#CC2929","color-ripe-red-a700":"#802028","color-ripe-red-a800":"#4D191D","color-ripe-red-a900":"#331F20","color-tan-orange-50":"#FFF3E0","color-tan-orange-100":"#FFE0B2","color-tan-orange-200":"#FFCC80","color-tan-orange-300":"#ffb74d","color-tan-orange-400":"#FFA726","color-tan-orange-500":"#FF9800","color-tan-orange-600":"#FB8C00","color-tan-orange-700":"#F57C00","color-tan-orange-800":"#EF6C00","color-tan-orange-900":"#e65100","color-tan-orange-a100":"#FFD180","color-tan-orange-a200":"#ffab40","color-tan-orange-a400":"#FF9100","color-tan-orange-a500":"#E57E17","color-tan-orange-a600":"#CC7014","color-tan-orange-a700":"#8C541C","color-tan-orange-a800":"#593A1B","color-tan-orange-a900":"#33261A","color-iguana-green-50":"#E8F5E9","color-iguana-green-100":"#C8E6C9","color-iguana-green-200":"#A5D6A7","color-iguana-green-300":"#81c784","color-iguana-green-400":"#66BB6A","color-iguana-green-500":"#4caf50","color-iguana-green-600":"#43a047","color-iguana-green-700":"#388e3c","color-iguana-green-800":"#2E7D32","color-iguana-green-900":"#1B5E20","color-iguana-green-a100":"#B9F6CA","color-iguana-green-a200":"#69F0AE","color-iguana-green-a400":"#00E676","color-iguana-green-a700":"#00c853","color-banana-yellow-50":"#FFFDE7","color-banana-yellow-100":"#FFF9C4","color-banana-yellow-200":"#FFF59D","color-banana-yellow-300":"#FFF176","color-banana-yellow-400":"#ffee58","color-banana-yellow-500":"#ffeb3b","color-banana-yellow-600":"#fdd835","color-banana-yellow-700":"#fbc02d","color-banana-yellow-800":"#f9a825","color-banana-yellow-900":"#F57F17","color-banana-yellow-a100":"#FFFF8D","color-banana-yellow-a200":"#FFFF00","color-banana-yellow-a400":"#ffea00","color-banana-yellow-a700":"#EEDA01","color-tv-blue-50":"#E3EFFD","color-tv-blue-100":"#BBD9FB","color-tv-blue-200":"#90BFF9","color-tv-blue-300":"#5B9CF6","color-tv-blue-400":"#3179F5","color-tv-blue-500":"#2962FF","color-tv-blue-600":"#1E53E5","color-tv-blue-700":"#1848CC","color-tv-blue-800":"#143EB2","color-tv-blue-900":"#0C3299","color-tv-blue-a100":"#82b1ff","color-tv-blue-a200":"#448aff","color-tv-blue-a400":"#2979ff","color-tv-blue-a600":"#2962FF","color-tv-blue-a700":"#143A87","color-tv-blue-a800":"#142E61","color-tv-blue-a900":"#132042","color-deep-blue-50":"#EDE7F6","color-deep-blue-100":"#D1C4E9","color-deep-blue-200":"#B39DDB","color-deep-blue-300":"#9575cd","color-deep-blue-400":"#7e57c2","color-deep-blue-500":"#673ab7","color-deep-blue-600":"#5E35B1","color-deep-blue-700":"#512da8","color-deep-blue-800":"#4527A0","color-deep-blue-900":"#311B92","color-deep-blue-a100":"#b388ff","color-deep-blue-a200":"#7C4DFF","color-deep-blue-a400":"#651FFF","color-deep-blue-a700":"#6200EA","color-minty-green-50":"#DAF2EE","color-minty-green-100":"#ACE5DC","color-minty-green-200":"#70CCBD","color-minty-green-300":"#42BDA8","color-minty-green-400":"#22AB94","color-minty-green-500":"#089981","color-minty-green-600":"#06806B","color-minty-green-700":"#056656","color-minty-green-800":"#004D40","color-minty-green-900":"#00332A","color-minty-green-a100":"#A7FFF0","color-minty-green-a200":"#45E5CB","color-minty-green-a400":"#2BD9BC","color-minty-green-a600":"#24B29B","color-minty-green-a700":"#1B7667","color-minty-green-a800":"#10443B","color-minty-green-a900":"#082621","color-grapes-purple-50":"#F3E5F5","color-grapes-purple-100":"#E1BEE7","color-grapes-purple-200":"#CE93D8","color-grapes-purple-300":"#ba68c8","color-grapes-purple-400":"#ab47bc","color-grapes-purple-500":"#9c27b0","color-grapes-purple-600":"#8e24aa","color-grapes-purple-700":"#7b1fa2","color-grapes-purple-800":"#6A1B9A","color-grapes-purple-900":"#4A148C","color-grapes-purple-a100":"#EA80FC","color-grapes-purple-a200":"#E040FB","color-grapes-purple-a400":"#D500F9","color-grapes-purple-a700":"#aa00ff","color-berry-pink-50":"#FCE4EC","color-berry-pink-100":"#F8BBD0","color-berry-pink-200":"#f48fb1","color-berry-pink-300":"#f06292","color-berry-pink-400":"#ec407a","color-berry-pink-500":"#e91e63","color-berry-pink-600":"#D81B60","color-berry-pink-700":"#C2185B","color-berry-pink-800":"#AD1457","color-berry-pink-900":"#880E4F","color-berry-pink-a100":"#ff80ab","color-berry-pink-a200":"#ff4081","color-berry-pink-a400":"#f50057","color-berry-pink-a700":"#c51162","color-sky-blue-50":"#E0F7FA","color-sky-blue-100":"#B2EBF2","color-sky-blue-200":"#80DEEA","color-sky-blue-300":"#4dd0e1","color-sky-blue-400":"#26c6da","color-sky-blue-500":"#00bcd4","color-sky-blue-600":"#00acc1","color-sky-blue-700":"#0097A7","color-sky-blue-800":"#00838F","color-sky-blue-900":"#006064","color-sky-blue-a100":"#84FFFF","color-sky-blue-a200":"#18FFFF","color-sky-blue-a400":"#00e5ff","color-sky-blue-a700":"#00B8D4","color-forest-green-50":"#DAF2E6","color-forest-green-100":"#ACE5C9","color-forest-green-200":"#70CC9E","color-forest-green-300":"#42BD7F","color-forest-green-400":"#22AB67","color-forest-green-500":"#089950","color-forest-green-600":"#068043","color-forest-green-700":"#056636","color-forest-green-800":"#004D27","color-forest-green-900":"#1A3326","color-facebook":"#1877F2","color-deep-facebook":"#1564CA","color-twitter":"#1DA1F2","color-deep-twitter":"#188CD3","color-youtube":"#FF0000","color-linkedin":"#007BB5","color-seeking-alpha-brand":"#ff7200"}'),
                s = JSON.parse('{"color-header-bg":"color-white","color-body-bg":"color-white","color-body-secondary-bg":"color-cold-gray-100","color-bg-primary":"color-white","color-bg-primary-hover":"color-cold-gray-100","color-bg-secondary":"color-white","color-bg-highlight":"color-cold-gray-50","color-bg-scroll-buttons":"color-cold-gray-100","color-legacy-bg-scroll-buttons":"color-cold-gray-850","color-legacy-bg-widget":"color-white","color-text-primary":"color-cold-gray-900","color-text-secondary":"color-cold-gray-550","color-text-tertiary":"color-cold-gray-400","color-text-disabled":"color-cold-gray-300","color-accent-content":"color-cold-gray-900","color-box-shadow":"color-cold-gray-300","color-divider":"color-cold-gray-150","color-divider-hover":"color-cold-gray-100","color-divider-secondary":"color-cold-gray-100","color-active-hover-text":"color-cold-gray-900","color-alert-text":"color-cold-gray-900","color-border-table":"color-cold-gray-100","color-brand":"color-tv-blue-500","color-brand-active":"color-tv-blue-700","color-brand-hover":"color-tv-blue-600","color-chart-page-bg":"color-cold-gray-150","color-common-tooltip-bg":"color-cold-gray-800","color-danger":"color-ripe-red-400","color-danger-hover":"color-ripe-red-500","color-danger-active":"color-ripe-red-600","color-depthrenderer-stroke-style":"color-cold-gray-100","color-highlight-new":"color-tan-orange-50","color-input-bg":"color-white","color-input-publish-bg":"color-white","color-link":"color-tv-blue-500","color-link-hover":"color-tv-blue-600","color-link-active":"color-tv-blue-700","color-list-nth-child-bg":"color-cold-gray-50","color-pane-bg":"color-white","color-pane-secondary-bg":"color-cold-gray-100","color-popup-menu-item-hover-bg":"color-cold-gray-100","color-popup-menu-separator":"color-cold-gray-150","color-primary-symbol":"color-sky-blue-500","color-screener-description":"color-cold-gray-650","color-success":"color-minty-green-500","color-success-hover":"color-minty-green-600","color-success-active":"color-minty-green-700","color-toolbar-button-text":"color-cold-gray-900","color-toolbar-button-text-hover":"color-cold-gray-900","color-toolbar-button-text-active":"color-tv-blue-500","color-toolbar-button-text-active-hover":"color-tv-blue-600","color-toolbar-button-background-hover":"color-cold-gray-100","color-toolbar-button-background-secondary-hover":"color-cold-gray-150","color-toolbar-button-background-active":"color-tv-blue-50","color-toolbar-button-background-active-hover":"color-tv-blue-100","color-toolbar-toggle-button-background-active":"color-tv-blue-500","color-toolbar-toggle-button-background-active-hover":"color-tv-blue-600","color-toolbar-toggle-button-icon":"color-cold-gray-200","color-toolbar-interactive-element-text-normal":"color-cold-gray-900","color-toolbar-opened-element-bg":"color-cold-gray-100","color-toolbar-divider-background":"color-cold-gray-150","color-popup-background":"color-white","color-popup-element-text":"color-cold-gray-900","color-popup-element-text-hover":"color-cold-gray-900","color-popup-element-background-hover":"color-cold-gray-100","color-popup-element-secondary-text":"color-cold-gray-500","color-popup-element-hint-text":"color-cold-gray-400","color-popup-element-text-active":"color-white","color-popup-element-background-active":"color-tv-blue-500","color-popup-element-toolbox-text":"color-cold-gray-500","color-popup-element-toolbox-text-hover":"color-cold-gray-900","color-popup-element-toolbox-text-active-hover":"color-tv-blue-200","color-popup-element-toolbox-background-hover":"color-cold-gray-150","color-popup-element-toolbox-background-active-hover":"color-tv-blue-700","color-tooltip-bg":"color-cold-gray-800","color-tv-dialog-caption":"color-cold-gray-650","color-tv-dropdown-item-hover-bg":"color-cold-gray-100","color-underlined-text":"color-cold-gray-550","color-widget-pages-bg":"color-white","color-warning":"color-tan-orange-500","color-growing":"color-minty-green-500","color-falling":"color-ripe-red-500","color-forex-icon":"color-cold-gray-750","color-list-item-active-bg":"color-tv-blue-400","color-list-item-hover-bg":"color-tv-blue-50","color-list-item-text":"color-cold-gray-800","color-price-axis-label-back":"color-cold-gray-150","color-price-axis-label-text":"color-cold-gray-650","color-price-axis-gear":"color-cold-gray-900","color-price-axis-gear-hover":"color-black","color-price-axis-highlight":"color-cold-gray-150","color-bid":"color-tv-blue-500","color-border":"color-cold-gray-150","color-border-chat-fields":"color-cold-gray-250","color-border-hover":"color-cold-gray-250","color-button-hover-bg":"color-cold-gray-150","color-depthrenderer-fill-style":"color-cold-gray-650","color-disabled-border-and-color":"color-cold-gray-150","color-disabled-input":"color-cold-gray-150","color-empty-container-message":"color-cold-gray-550","color-icons":"color-cold-gray-550","color-input-textarea-readonly":"color-cold-gray-650","color-input-placeholder-text":"color-cold-gray-350","color-item-active-blue":"color-tv-blue-50","color-item-hover-active-bg":"color-tv-blue-100","color-item-hover-bg":"color-tv-blue-100","color-item-hover-blue":"color-tv-blue-100","color-item-selected-blue":"color-tv-blue-50","color-item-active-text":"color-white","color-item-active-bg":"color-tv-blue-500","color-list-item":"color-cold-gray-550","color-news-highlight":"color-tv-blue-100","color-placeholder":"color-cold-gray-350","color-row-hover-active-bg":"color-cold-gray-100","color-sb-scrollbar-body-bg":"color-cold-gray-200","color-section-separator-border":"color-cold-gray-300","color-separator-table-chat":"color-cold-gray-150","color-tag-active-bg":"color-cold-gray-200","color-tag-hover-bg":"color-cold-gray-150","color-text-regular":"color-cold-gray-700","color-tv-button-checked":"color-cold-gray-550","color-scroll-bg":"color-cold-gray-400","color-scroll-border":"color-cold-gray-100","color-widget-border":"color-cold-gray-100","color-scroll-buttons-arrow":"color-white","color-control-intent-default":"color-cold-gray-200","color-control-intent-success":"color-minty-green-500","color-control-intent-primary":"color-tv-blue-500","color-control-intent-warning":"color-tan-orange-500","color-control-intent-danger":"color-ripe-red-500","color-goto-label-background":"color-cold-gray-800","color-pre-market":"color-tan-orange-600","color-post-market":"color-tv-blue-500","color-notaccurate-mode":"color-berry-pink-600","color-delay-mode":"color-tan-orange-700","color-delay-mode-bg":"color-tan-orange-400","color-list-item-bg-highlighted":"color-tv-blue-50","color-list-item-bg-selected":"color-tv-blue-100","color-list-item-bg-highlighted-hover":"color-tv-blue-100","color-list-item-bg-selected-hover":"color-tv-blue-200","color-screener-header-bg":"color-white","color-screener-header-bg-hover":"color-cold-gray-100","color-marker-flagged":"color-ripe-red-400","color-marker-flagged-hovered":"color-ripe-red-600","color-ask":"color-ripe-red-400","color-sell":"color-ripe-red-400","color-buy":"color-tv-blue-500","color-neutral":"color-cold-gray-550","color-pro":"color-minty-green-400","color-pro-hover":"color-minty-green-600","color-pro-plus":"color-tv-blue-500","color-pro-plus-hover":"color-tv-blue-600","color-pro-premium":"color-tan-orange-500","color-pro-premium-hover":"color-tan-orange-700","color-trial":"color-cold-gray-550","color-trial-hover":"color-cold-gray-550","color-mod":"color-ripe-red-400","color-mod-hover":"color-ripe-red-600","color-ad":"color-tan-orange-500","color-broker-featured":"color-minty-green-400","color-broker-featured-hover":"color-minty-green-600","color-alert-status-active":"color-minty-green-500","color-alert-status-stopped":"color-ripe-red-500","color-alert-status-triggered":"color-tan-orange-500","color-overlay":"color-cold-gray-400","color-search-button-hover":"color-cold-gray-150","color-boost-button-content-selected":"color-tv-blue-600","color-boost-button-content-hover":"color-cold-gray-900","color-boost-button-bg-hover":"color-cold-gray-150","color-boost-button-border-hover":"color-cold-gray-150","color-boost-button-border-default":"color-cold-gray-150","color-common-tooltip-text":"color-cold-gray-100","color-replay-data-mode":"color-ripe-red-400","color-legacy-success":"color-minty-green-300","color-collapse-tabs-border":"color-cold-gray-100","color-site-widget-hover":"color-cold-gray-50","color-attention":"color-banana-yellow-700","color-x-twitter-content":"color-cold-gray-900","color-card-border":"color-cold-gray-150","color-card-border-hover":"color-cold-gray-300","color-background-special-primary":"color-white","color-stroke-special-primary":"color-cold-gray-150","color-selection-bg":"color-tv-blue-100","color-default-gray":"color-cold-gray-550","color-featured-broker-badge-bg":"color-cold-gray-900","color-featured-broker-badge-bg-hover":"color-cold-gray-800","color-featured-broker-badge-text":"color-white"}');
            var a = t(826408);
            const i = { ...o,
                    ...s
                },
                l = {},
                n = Object.keys(i).length,
                c = /^#(([a-f0-9]{2}){2,4}|[a-f0-9]{3})$/i;

            function d(e, r = [], t = i) {
                const o = t[e];
                if (!o) return null;
                if (c.test(o)) return o;
                const s = o;
                return r.push(e), -1 !== r.indexOf(s) ? (console.warn("Colors definitions cycled"), o) : r.length > n ? (console.warn("Too many variables-link in HEX-color search: " + r[0]), null) : d(s, r, t)
            }
            Object.keys(i).forEach(e => {
                const r = d(e);
                l[e] = (0, a.ensureNotNull)(r)
            });
            const h = l;

            function u(e, r = h) {
                const t = r[e];
                if (!t) {
                    if (c.test(e)) return e;
                    throw new Error("No such color " + e)
                }
                return t
            }
        },
        890649(e, r, t) {
            t.d(r, {
                SpaceLoader: () => a
            });
            var o = t(680958);
            t(583969);
            const s = "tv-space-loader tv-space-loader--position_overlay";
            class a {
                spin(e) {
                    return this._el.classList.add("tv-space-loader--shown"), void 0 === this._container && (this._container = e, void 0 !== e && e.appendChild(this._el)), this._shown = !0, this
                }
                stop(e) {
                    return e && void 0 !== this._container && this._container.removeChild(this._el), this._el && this._el.classList.remove("tv-space-loader--shown"), this._shown = !1, this
                }
                setStyle(e) {
                    return Object.keys(e).forEach(r => {
                        const t = e[r];
                        void 0 !== t && this._el.style.setProperty(r, t)
                    }), this
                }
                style() {
                    return this._el.style
                }
                setSize(e) {
                    const r = void 0 !== e ? `tv-space-loader--size_${e}` : "";
                    return this._el.className = `${s} ${r} ${this._shown?"tv-space-loader--shown":""}`, this
                }
                getEl() {
                    return this._el
                }
                destroy() {
                    this.stop(), delete this._el, delete this._container
                }
                constructor(e) {
                    this._shown = !1, this._el = (0, o.parseHtmlElement)(function(e = "") {
                        return `<div class="${s} ${e}" role="progressbar"><div class="tv-space-loader__orbit"></div><div class="tv-space-loader__spin"><div class="tv-space-loader__satellite"></div></div><div class="tv-space-loader__planet"></div></div>`
                    }()), this.setSize(e || "large")
                }
            }
        },
        479862(e, r, t) {
            t.d(r, {
                ChartSession: () => a
            });
            var o = t(722938),
                s = t(489803);
            class a extends s.Session {
                destroy() {
                    this._criticalError.destroy(), this._handler = null, this._symbolResolveMap.clear(), super.destroy()
                }
                switchTimezone(e) {
                    return this._getChartApi().switchTimezone(this.sessionId(), e)
                }
                wireFormat() {
                    return this._wireFormat
                }
                defaultResolutions() {
                    return this._getChartApi().defaultResolutions()
                }
                availableCurrencies() {
                    return this._getChartApi().availableCurrencies()
                }
                availableUnits() {
                    return this._getChartApi().availableUnits()
                }
                availableMetrics() {
                    return this._getChartApi().availableMetrics()
                }
                availablePriceSources(e) {
                    return this._getChartApi().availablePriceSources(e)
                }
                dataWatermark() {
                    return this._getChartApi().dataWatermark ? .()
                }
                resolveSymbol(e, r, t) {
                    if (this._symbolResolveMap.has(r)) {
                        const [e, o] = this._symbolResolveMap.get(r);
                        return Array.isArray(o) ? o.push(t) : o.then(t), e
                    } {
                        const o = [t];
                        return this._getChartApi().resolveSymbol(this.sessionId(), e, r, t => {
                            if ("symbol_error" === t.method) this._symbolResolveMap.delete(r);
                            else {
                                this._symbolResolveMap.set(r, [e, Promise.resolve(t)]);
                                const [, o] = t.params, s = {
                                    pro_name: o.pro_name,
                                    ticker: o.ticker
                                };
                                this._lastSymbolResolveInfoMap.set(r, s), s.pro_name && this._lastSymbolResolveInfoMap.set(s.pro_name, s), o.full_name && this._lastSymbolResolveInfoMap.set(o.full_name, s),
                                    s.ticker && this._lastSymbolResolveInfoMap.set(s.ticker, s)
                            }
                            o.forEach(e => e(t))
                        }), this._symbolResolveMap.set(r, [e, o]), e
                    }
                }
                requestFirstBarTime(e, r, t) {
                    return this._getChartApi().requestFirstBarTime(this.sessionId(), e, r, t)
                }
                lastSymbolResolveInfo(e) {
                    return this._lastSymbolResolveInfoMap.get(e) ? ? null
                }
                createSeries(e, r, t, o, s, a, i) {
                    return this._getChartApi().createSeries(this.sessionId(), e, r, t, o, s, a, i)
                }
                modifySeries(e, r, t, o, s, a, i) {
                    return this._getChartApi().modifySeries(this.sessionId(), e, r, t, o, s, a, i)
                }
                removeSeries(e) {
                    return !!this.isConnected().value() && this._getChartApi().removeSeries(this.sessionId(), e)
                }
                requestMoreData(e, r, t) {
                    return "number" == typeof e ? this._getChartApi().requestMoreData(this.sessionId(), e) : this._getChartApi().requestMoreData(this.sessionId(), e, r, t)
                }
                requestMoreTickmarks(e, r, t) {
                    return this._getChartApi().requestMoreTickmarks(this.sessionId(), e, r, t)
                }
                setFutureTickmarksMode(e) {
                    return this._getChartApi().setFutureTickmarksMode(this.sessionId(), e)
                }
                canCreateStudy(e, r) {
                    return this._getChartApi().canCreateStudy(this.sessionId(), e, r)
                }
                getStudyCounter() {
                    return this._getChartApi().getStudyCounter(this.sessionId())
                }
                getFundamentalCounter() {
                    return this._getChartApi().getFundamentalCounter(this.sessionId())
                }
                getChildStudyCounter() {
                    return this._getChartApi().getChildStudyCounter(this.sessionId())
                }
                createStudy(e, r, t, o, s, a, i) {
                    return this._getChartApi().createStudy(this.sessionId(), e, r, t, o, s, a, i)
                }
                modifyStudy(e, r, t, o, s) {
                    return this._getChartApi().modifyStudy(this.sessionId(), e, r, t, o, s)
                }
                notifyStudy(e, r, t) {
                    return this._getChartApi().notifyStudy(this.sessionId(), e, r, t)
                }
                removeStudy(e) {
                    return this._getChartApi().removeStudy(this.sessionId(), e)
                }
                createPointset(e, r, t, o, s, a, i) {
                    return this._getChartApi().createPointset(this.sessionId(), e, r, t, o, s, a, i)
                }
                modifyPointset(e, r, t, o) {
                    return this._getChartApi().modifyPointset(this.sessionId(), e, r, t, o)
                }
                removePointset(e) {
                    return this._getChartApi().removePointset(this.sessionId(), e)
                }
                setVisibleTimeRange(e, r, t, o, s, a, i) {
                    this._getChartApi().setVisibleTimeRange(this.sessionId(), e, r, t, o, !0, s, a, void 0, i)
                }
                criticalError() {
                    return this._criticalError
                }
                connect(e = null) {
                    null !== e && (this._handler = e), this._symbolResolveMap.clear(), super.connect()
                }
                setHandler(e) {
                    this._handler = e
                }
                connected() {
                    return this.isConnected().value() && !this._sessionDisabled
                }
                disable() {
                    this._sessionDisabled = !0
                }
                chartApi() {
                    return this._getChartApi()
                }
                _sendCreateSession() {
                    Object.keys(this).forEach(e => {
                        /^(s|st|symbol_)\d+$/.test(e) && delete this[e]
                    }), this._getChartApi().chartCreateSession(this.sessionId(), this._disableStatistics)
                }
                _sendRemoveSession() {
                    this._getChartApi().chartDeleteSession(this.sessionId())
                }
                _onMessage(e) {
                    this._handler && this._handler(e)
                }
                _onCriticalError(e, r) {
                    this._criticalError.fire(e, r), super._onCriticalError(e, r)
                }
                constructor(e, r, t = !1) {
                    super(e, "cs", !1), this._sessionDisabled = !1, this._handler = null, this._criticalError = new o.Delegate, this._symbolResolveMap = new Map, this._lastSymbolResolveInfoMap = new Map, this._wireFormat = r, this._disableStatistics = t
                }
            }
        },
        210864(e, r, t) {
            t.d(r, {
                ConflatedChunksBuilder: () => i
            });
            var o = t(826408),
                s = t(903919);
            const a = [{
                barsToMerge: 10,
                forBarspacingLargerThen: .03
            }, {
                barsToMerge: 30,
                forBarspacingLargerThen: .01
            }, {
                barsToMerge: 100,
                forBarspacingLargerThen: .003
            }, {
                barsToMerge: 500,
                forBarspacingLargerThen: 0
            }];
            class i {
                conflatedChunks(e, r) {
                    if (r !== this._state.priceSource) {
                        this._state.priceSource = r;
                        const e = this._plots.first();
                        e && (this._setEmptyConflatedChunks(), this._rebuildConflatedChunks(e))
                    }
                    const t = (0, o.ensureDefined)(a.find(r => r.forBarspacingLargerThen <= e));
                    return (0, o.ensureDefined)(this._state.chunks.get(t.barsToMerge))
                }
                mergeData(e) {
                    const r = this._plots.size(),
                        t = this._plots.merge(e);
                    return t && null !== this._state.priceSource && (r === this._plots.size() && t.index === this._plots.lastIndex() ? this._updateLatestChunks() : this._rebuildConflatedChunks(t)), t
                }
                moveData(e) {
                    this._plots.move(e), this._plots.size() > 0 && this._clearState()
                }
                clearData() {
                    this._plots.clear(), this._clearState()
                }
                _rebuildConflatedChunks(e) {
                    const r = this._state.priceSource;
                    if (null === r) return;
                    const t = e.index,
                        i = this._state.priceSourcesProvider(r),
                        l = (e, r, t) => {
                            let o = null;
                            for (const s of e) {
                                const e = i(s.value);
                                o && s.index - o.startTime >= t.barsToMerge && (r.push(o), o = null), o ? (o.endTime = s.index, o.high = Math.max(o.high, e), o.low = Math.min(o.low, e), o.close = e) : o = {
                                    startTime: s.index,
                                    endTime: s.index,
                                    open: e,
                                    high: e,
                                    low: e,
                                    close: e
                                }
                            }
                            o && r.push(o)
                        };
                    a.forEach(e => {
                        const r = (0, o.ensureDefined)(this._state.chunks.get(e.barsToMerge)),
                            a = (0, s.lowerbound)(r, t, (e, r) => e.endTime < r);
                        if (0 === a && r.length > 0) {
                            const t = r[0].startTime - 1,
                                s = (0, o.ensureNotNull)(this._plots.firstIndex()),
                                a = this._plots.rangeIterator(s, t),
                                i = [];
                            l(a, i, e);
                            const n = i.concat(r);
                            this._state.chunks.set(e.barsToMerge, n)
                        } else {
                            const t = (0, o.ensureNotNull)(this._plots.lastIndex());
                            r.splice(a);
                            let s = (0, o.ensureNotNull)(this._plots.firstIndex());
                            r.length && (s = r[r.length - 1].endTime + 1);
                            const i = this._plots.rangeIterator(s, t);
                            l(i, r, e)
                        }
                    })
                }
                _updateLatestChunks() {
                    const e = (0, o.ensureNotNull)(this._plots.last()),
                        r = this._state.priceSourcesProvider("close");
                    a.forEach(t => {
                        const s = (0, o.ensureDefined)(this._state.chunks.get(t.barsToMerge)),
                            a = r(e.value),
                            i = s[s.length - 1];
                        i.high = Math.max(i.high, a), i.low = Math.min(i.low, a), i.close = a, i.endTime = e.index
                    })
                }
                _setEmptyConflatedChunks() {
                    a.forEach(e => this._state.chunks.set(e.barsToMerge, []))
                }
                _clearState() {
                    this._state.chunks.clear(), this._state.priceSource = null
                }
                constructor(e, r) {
                    this._plots = e, this._state = {
                        chunks: new Map,
                        priceSource: null,
                        priceSourcesProvider: r
                    }, this._setEmptyConflatedChunks()
                }
            }
        },
        620882(e, r, t) {
            function o(e, r, t, o, s) {
                const {
                    payAttentionToTickerNotSymbol: a,
                    useTickerOnSymbolInfoUpdate: i,
                    chartingLibrarySingleSymbolRequest: l,
                    uppercaseInstrumentNames: n
                } = e;
                let c = r && (o && r.pro_name || r.full_name || r.name);
                return l && t ? c = t : (i || !s && a) && r && r.ticker && (c = r.ticker), n && c && (c = c.toUpperCase()), c
            }
            t.d(r, {
                extractSymbolNameFromSymbolInfo: () => o
            })
        },
        79046(e, r, t) {
            t.d(r, {
                FutureTickmarsMode: () => o
            });
            var o = function(e) {
                return e.Default = "default", e.FullSingleSession = "full_single_session", e
            }({})
        },
        766848(e, r, t) {
            t.d(r, {
                PlotRowSearchMode: () => o
            });
            var o = function(e) {
                return e[e.NearestLeft = -1] = "NearestLeft", e[e.Exact = 0] = "Exact", e[e.NearestRight = 1] = "NearestRight", e
            }({})
        },
        325347(e, r, t) {
            t.d(r, {
                SymbolErrorPermissionDeniedReason: () => o,
                invalidSymbol: () => a,
                permissionDenied: () => s
            });
            var o = function(e) {
                return e.Symbol = "symbol", e.GroupPermission = "group", e.BondMetrics = "bond_metrics", e
            }({});
            const s = "permission denied",
                a = "invalid symbol"
        },
        1771(e, r, t) {
            t.d(r, {
                parseNonSeriesEnvelope: () => l
            });
            var o = t(478243),
                s = t(48580),
                a = t(804461);
            const i = (0, s.getLogger)("Chart.NonSeriesEnvelope");

            function l(e) {
                if ("" === e) return null;
                const r = JSON.parse(e);
                if (!(0, o.isObject)(r) || "function" == typeof r) throw new Error("Non-object content in the non-series envelope");
                if ((0, o.hasProperty)(r, "indexes_replace")) return {
                    nsData: {
                        indexes_replace: !0
                    },
                    parsedData: r
                };
                const t = {
                    indexes_replace: !1
                };
                if ((0, o.hasProperty)(r, "offsets") && (t.offsets = r.offsets), (0, o.hasProperty)(r, "isUpdate")) {
                    if ("boolean" != typeof r.isUpdate) throw new Error('Invalid type of "isUpdate" field');
                    t.isUpdate = r.isUpdate
                }
                return (0, o.hasProperty)(r, "data") && (t.data = r.data), (0, o.hasProperty)(r, "graphicsCmds") && (t.graphicsCmds = (0, a.validateGraphicsCommands)(r.graphicsCmds)), (0, o.hasProperty)(r, "tilesCmds") && ((0, o.isObject)(r.tilesCmds) ? t.tilesCmds = r.tilesCmds : i.logError('Invalid type of "tilesCmds" field: ' + typeof r.tilesCmds)), {
                    nsData: t,
                    parsedData: r
                }
            }
        },
        154590(e, r, t) {
            t.d(r, {
                unpackNonSeriesDataCompressed: () => l
            });
            var o = t(478243),
                s = t(804461),
                a = t(926458),
                i = t(1771);
            async function l(e) {
                const r = (0, i.parseNonSeriesEnvelope)(e);
                if (null === r) return null;
                const {
                    nsData: t,
                    parsedData: l
                } = r;
                return t.indexes_replace || ((0, o.hasProperty)(l, "dataCompressed") && (t.data = await (0, a.unpack)(l.dataCompressed)), (0, o.hasProperty)(l, "graphicsCmdsCompressed") && (t.graphicsCmds = (0, s.validateGraphicsCommands)(await (0, a.unpack)(l.graphicsCmdsCompressed)))), t
            }
        },
        928731(e, r, t) {
            t.d(r, {
                SeriesDataSource: () => F
            });
            var o = t(826408),
                s = t(478243),
                a = t(48580),
                i = t(613923),
                l = t(230487),
                n = t(325347);

            function c(e) {
                return e.startDate ? e.endDate || e.count ? e.endDate ? ["from_to", e.startDate, e.endDate] : ["bar_count", e.startDate, (0, o.ensure)(e.count)] : ["from_to", e.startDate] : e.count || 300
            }
            var d = t(556403),
                h = t(722938);
            class u {
                destroy() {
                    this._created.destroy(), this._modified.destroy(), this._loading.destroy(), this._completed.destroy(), this._error.destroy(), this._symbolError.destroy(), this._symbolResolved.destroy(), this._seriesError.destroy(), this._symbolInvalid.destroy(), this._symbolNotPermitted.destroy(), this._symbolGroupNotPermitted.destroy(), this._symbolBondMetricsNotPermitted.destroy(), this._chartTypeNotPermitted.destroy(), this._intradaySpreadNotPermitted.destroy(), this._intradayExchangeNotPermitted.destroy(), this._customIntervalNotPermitted.destroy(), this._customSecondsIntervalNotPermitted.destroy(), this._secondsIntervalNotPermitted.destroy(), this._ticksIntervalNotPermitted.destroy(), this._barReceived.destroy(), this._seriesTimeFrame.destroy(), this._dataUpdated.destroy(), this._unsupportedResolutionRequested.destroy()
                }
                created() {
                    return this._created
                }
                modified() {
                    return this._modified
                }
                cleared() {
                    return this._cleared
                }
                loading() {
                    return this._loading
                }
                completed() {
                    return this._completed
                }
                error() {
                    return this._error
                }
                symbolError() {
                    return this._symbolError
                }
                symbolResolved() {
                    return this._symbolResolved
                }
                seriesError() {
                    return this._seriesError
                }
                symbolInvalid() {
                    return this._symbolInvalid
                }
                symbolNotPermitted() {
                    return this._symbolNotPermitted
                }
                symbolGroupNotPermitted() {
                    return this._symbolGroupNotPermitted
                }
                symbolBondMetricsNotPermitted() {
                    return this._symbolBondMetricsNotPermitted
                }
                chartTypeNotPermitted() {
                    return this._chartTypeNotPermitted
                }
                intradaySpreadNotPermitted() {
                    return this._intradaySpreadNotPermitted
                }
                intradayExchangeNotPermitted() {
                    return this._intradayExchangeNotPermitted
                }
                customIntervalNotPermitted() {
                    return this._customIntervalNotPermitted
                }
                customSecondsIntervalNotPermitted() {
                    return this._customSecondsIntervalNotPermitted
                }
                secondsIntervalNotPermitted() {
                    return this._secondsIntervalNotPermitted
                }
                ticksIntervalNotPermitted() {
                    return this._ticksIntervalNotPermitted
                }
                barReceived() {
                    return this._barReceived
                }
                seriesTimeFrame() {
                    return this._seriesTimeFrame
                }
                dataUpdated() {
                    return this._dataUpdated
                }
                unsupportedResolutionRequested() {
                    return this._unsupportedResolutionRequested
                }
                fireCompleted(e) {
                    this._completed.fire(e)
                }
                fireCreated(e) {
                    this._created.fire(e)
                }
                fireModified() {
                    this._modified.fire()
                }
                fireCleared() {
                    this._cleared.fire()
                }
                fireLoading(e) {
                    this._loading.fire(e)
                }
                fireError() {
                    this._error.fire()
                }
                fireSymbolError(e) {
                    this._symbolError.fire(e), this.fireError()
                }
                fireSymbolResolved(e) {
                    this._symbolResolved.fire(e)
                }
                fireSeriesError(e) {
                    this._seriesError.fire(e), this.fireError()
                }
                fireSymbolInvalid() {
                    this._symbolInvalid.fire()
                }
                fireSymbolNotPermitted(e) {
                    this._symbolNotPermitted.fire(e)
                }
                fireSymbolGroupNotPermitted(e) {
                    this._symbolGroupNotPermitted.fire(e)
                }
                fireSymbolBondMetricsNotPermitted(e) {
                    this._symbolBondMetricsNotPermitted.fire(e)
                }
                fireChartTypeNotPermitted(e) {
                    this._chartTypeNotPermitted.fire(e), this.fireError()
                }
                fireIntradaySpreadNotPermitted() {
                    this._intradaySpreadNotPermitted.fire(), this.fireError()
                }
                fireIntradayExchangeNotPermitted() {
                    this._intradayExchangeNotPermitted.fire(), this.fireError()
                }
                fireCustomIntervalNotPermitted(e) {
                    this._customIntervalNotPermitted.fire(e), this.fireError()
                }
                fireCustomSecondsIntervalNotPermitted(e) {
                    this._customSecondsIntervalNotPermitted.fire(e), this.fireError()
                }
                fireSecondsIntervalNotPermitted() {
                    this._secondsIntervalNotPermitted.fire(), this.fireError()
                }
                fireTicksIntervalNotPermitted() {
                    this._ticksIntervalNotPermitted.fire(), this.fireError()
                }
                fireBarReceived(e) {
                    this._barReceived.fire(e)
                }
                fireSeriesTimeFrame(e, r, t, o, s) {
                    this._seriesTimeFrame.fire(e, r, t, o, s)
                }
                fireDataUpdated(e, r, t, o, s) {
                    this._dataUpdated.fire(e, r, t, o, s)
                }
                fireUnsupportedResolutionRequested() {
                    this._unsupportedResolutionRequested.fire()
                }
                constructor() {
                    this._created = new h.Delegate, this._modified = new h.Delegate, this._cleared = new h.Delegate, this._loading = new h.Delegate, this._completed = new h.Delegate, this._error = new h.Delegate, this._symbolError = new h.Delegate, this._symbolResolved = new h.Delegate, this._seriesError = new h.Delegate, this._symbolNotPermitted = new h.Delegate, this._symbolInvalid = new h.Delegate, this._symbolGroupNotPermitted = new h.Delegate, this._symbolBondMetricsNotPermitted = new h.Delegate, this._chartTypeNotPermitted = new h.Delegate,
                        this._intradaySpreadNotPermitted = new h.Delegate, this._intradayExchangeNotPermitted = new h.Delegate, this._customIntervalNotPermitted = new h.Delegate, this._customSecondsIntervalNotPermitted = new h.Delegate, this._secondsIntervalNotPermitted = new h.Delegate, this._ticksIntervalNotPermitted = new h.Delegate, this._barReceived = new h.Delegate, this._seriesTimeFrame = new h.Delegate, this._dataUpdated = new h.Delegate, this._unsupportedResolutionRequested = new h.Delegate
                }
            }
            var m = t(602332),
                g = t(620882),
                b = t(652620);
            const p = /{(\w+)}/g;
            const _ = (0, a.getLogger)("Chart.SeriesDataSource");
            var f = function(e) {
                return e[e.Idle = 0] = "Idle", e[e.AwaitingConnection = 1] = "AwaitingConnection", e[e.AwaitingFirstDataUpdate = 2] = "AwaitingFirstDataUpdate", e[e.Active = 3] = "Active", e
            }(f || {});
            let y = 1;
            let v = 1;

            function S(e) {
                return (0, d.extractExtendedSymbol)(e).symbol
            }
            class F {
                destroy() {
                    this.stop(), this._gateway.isConnected().unsubscribe(this._boundOnGatewayIsConnectedChanged), this._dataEvents.destroy()
                }
                canModifySeries(e, r) {
                    const t = !(0, s.deepEquals)(this._extSymbol, e)[0],
                        o = null === this._resolution || !i.Interval.isEqual(this._resolution, r);
                    return t || o
                }
                modifySeries(e, r, t = null, a = !1, l = null) {
                    a && (_.logNormal("Due to force flag clearing symbol & resolution to force re-requesting data."), this._extSymbol = null, this._resolution = null);
                    const n = S(e),
                        c = !this.symbolSameAsResolved(n);
                    if (c && (this._lastResolvedSymbol = ""), this._extSymbol && !c) {
                        const r = S(this._extSymbol);
                        (0, d.replaceExtendedSymbol)(e, r)
                    }
                    const h = this._extSymbol,
                        u = this._resolution;
                    if (this._extSymbol = e, this._resolution = r, null === this._instanceId) return void(this._timeFrame = t);
                    const m = !(0, s.deepEquals)(h, e)[0];
                    m && (0, d.replaceExtendedSymbol)(this._extSymbol, n);
                    const g = null === u || !i.Interval.isEqual(u, r);
                    (m || g || null !== t) && (this._timeFrame = null, (m || g) && this._turnaroundCounter++, m && this._resolveSymbol(), this._gateway.modifySeries(this._instanceId, this.turnaround(), (0, o.ensureNotNull)(this._symbolInstanceId), this._resolution, l, t, this._boundOnMessage), this._dataEvents.fireModified())
                }
                requestMoreData(e) {
                    null !== this._instanceId && this._gateway.requestMoreData(this._instanceId, e, this._boundOnMessage)
                }
                requestMoreTickmarks(e) {
                    null !== this._instanceId && this._gateway.requestMoreTickmarks(this._instanceId, e, this._boundOnMessage)
                }
                setFutureTickmarksMode(e) {
                    null !== this._instanceId && this._gateway.setFutureTickmarksMode(e)
                }
                isStarted() {
                    return 0 !== this._status
                }
                isActive() {
                    return 3 === this._status
                }
                resolution() {
                    return this._resolution
                }
                start() {
                    this.isStarted() ? _.logNormal("start: data source is already started, nothing to do") : ((0, o.assert)(null !== this._extSymbol, "symbol must be set before start"), (0, o.assert)(null !== this._resolution, "resolution must be set before start"), this._gateway.isConnected().value() ? this._createSeries() : this._changeStatusTo(1))
                }
                stop() {
                    this.isStarted() ? (null !== this._instanceId && (this._gateway.removeSeries(this._instanceId), this._instanceId = null), this._symbolInstanceId = null, this._changeStatusTo(0)) : _.logNormal("stop: data source is already stopped, nothing to do")
                }
                stopWithError() {
                    this.stop(), this._dataEvents.fireError()
                }
                instanceId() {
                    return this._instanceId
                }
                data() {
                    return this._data
                }
                setData(e) {
                    this._data = e
                }
                setTimeframe(e) {
                    this._timeFrame = e
                }
                clearData() {
                    this.isStarted() ? this._enqueueUpdate(() => this._clearDataImpl()) : this._clearDataImpl()
                }
                dataEvents() {
                    return this._dataEvents
                }
                turnaround() {
                    return `${this._turnaroundPrefix}${this._turnaroundCounter}`
                }
                symbolInstanceId() {
                    return this._symbolInstanceId
                }
                symbol() {
                    return this._extSymbol
                }
                updateExtSymbol(e) {
                    this._extSymbol = e
                }
                moveData(e) {
                    return this._enqueueUpdate(() => this._data.moveData(e))
                }
                setInitialRequestOptions(e) {
                    this._createSeriesOverriddenParams = c(e)
                }
                symbolSameAsResolved(e) {
                    return null !== this._extSymbol && (0, b.symbolSameAsResolved)(e, S(this._extSymbol), this._lastResolvedSymbol)
                }
                resolvedSymbol() {
                    return null === this._extSymbol ? null : S(this._extSymbol)
                }
                _resolveSymbol() {
                    null !== this._extSymbol && (this._symbolInstanceId = this._gateway.resolveSymbol("sds_sym_" + y++, this._gateway.wireFormat().encodeSymbol(this._extSymbol), this._boundOnMessage))
                }
                _clearDataImpl() {
                    this._data.clear(), this._dataEvents.fireCleared()
                }
                _changeStatusTo(e) {
                    (0, o.assert)(this._status !== e, "Source and destination status should be distinct"), _.logNormal(`Status changed from ${f[this._status]} to ${f[e]}`), this._status = e
                }
                _createSeries() {
                    (0, o.assert)(3 !== this._status, 'Status should not be "Active" when creating a study'), this._instanceId = "sds_" + v++, this._resolveSymbol();
                    const e = this._createSeriesOverriddenParams || this._createSeriesParams;
                    this._createSeriesOverriddenParams && (this._createSeriesOverriddenParams = 0), this._gateway.createSeries(this._instanceId, this.turnaround(), (0, o.ensureNotNull)(this._symbolInstanceId), (0, o.ensureNotNull)(this._resolution), e, this._timeFrame, this._boundOnMessage), this._timeFrame = null, this._changeStatusTo(2), this._dataEvents.fireCreated(this._instanceId)
                }
                _onGatewayIsConnectedChanged(e) {
                    e ? this._onGatewayConnected() : this._onGatewayDisconnected()
                }
                _onGatewayConnected() {
                    1 === this._status && this._createSeries()
                }
                _onGatewayDisconnected() {
                    0 !== this._status && 1 !== this._status && (this._instanceId = null, this._changeStatusTo(1)), this._turnaroundCounter = 1
                }
                _onMessage(e) {
                    this._enqueueUpdate(() => this._onMessageImpl(e))
                }
                async _onMessageImpl(e) {
                    switch (e.method) {
                        case "symbol_resolved":
                            {
                                const [r, t] = e.params;
                                if (r !== this._symbolInstanceId) {
                                    null !== this._symbolInstanceId && _.logNormal(`Resolve for old symbol, expected: ${this._symbolInstanceId}, actual ${e.params[0]}`);
                                    break
                                }
                                this._onSymbolResolved(t);
                                break
                            }
                        case "symbol_error":
                            if (e.params[0] !== this._symbolInstanceId) {
                                null !== this._symbolInstanceId && _.logNormal(`Symbol error for old symbol, expected: ${this._symbolInstanceId}, actual ${e.params[0]}`);
                                break
                            }
                            this._onSymbolError(e);
                            break;
                        case "series_timeframe":
                            {
                                const [r, t, o, s, a, i, l] = e.params;
                                if (!this._checkTurnaround(r, t)) {
                                    _.logNormal(`Time frame for old data, expected: ${this._symbolInstanceId} (${this.turnaround()}), actual ${r} (${t})`);
                                    break
                                }
                                this._onSeriesTimeFrame(o, s, a, i, l);
                                break
                            }
                        case "series_error":
                            {
                                const [r, t] = e.params;
                                if (!this._checkTurnaround(r, t)) {
                                    _.logNormal(`Series error for old data, expected: ${this._symbolInstanceId} (${this.turnaround()}), actual ${r} (${t})`);
                                    break
                                }
                                this._onSeriesError(e.params[2]);
                                break
                            }
                        case "series_loading":
                            {
                                const [r, t] = e.params;
                                if (!this._checkTurnaround(r, t)) break;this._onSeriesLoading(e.time);
                                break
                            }
                        case "series_completed":
                            {
                                const [r, t, o, s] = e.params;
                                if (!this._checkTurnaround(r, o)) {
                                    _.logNormal(`Series completed for old data, expected: ${this._symbolInstanceId} (${this.turnaround()}), actual ${r} (${o})`);
                                    break
                                }
                                this._onSeriesCompleted(t, e.time, s);
                                break
                            }
                        case "data_update":
                            if (!this._checkTurnaround(e.params.customId, e.params.turnaround)) {
                                _.logNormal(`Data update for old data, expected: ${this._symbolInstanceId} (${this.turnaround()}), actual ${e.params.customId} (${e.params.turnaround})`);
                                break
                            }
                            await this._onDataUpdate(e.params.plots, e.params.nonseries, e.params.lastBar);
                            break;
                        case "clear_data":
                            {
                                if (e.params.turnaround !== this.turnaround()) {
                                    _.logNormal(`Clear data for old data, expected: ${this.turnaround()}, actual ${e.params.turnaround}`);
                                    break
                                }
                                const r = this._data.first();this._clearDataImpl(),
                                this._dataEvents.fireDataUpdated(void 0, !1, null, !1, r);
                                break
                            }
                    }
                }
                _onSeriesError(e) {
                    let r, t;
                    if ("string" == typeof e) t = {
                        error: e
                    }, r = e;
                    else if (t = e, e.ctx) {
                        const t = {};
                        Object.entries(e.ctx).forEach(([e, r]) => {
                            t[e] = r.toString()
                        }), s = e.error, a = t, r = s.replace(p, (e, r) => void 0 !== a[r] ? a[r] : e)
                    } else r = e.error;
                    var s, a;
                    if (r.startsWith("study_not_auth:")) {
                        const e = r.split(":", 2)[1].split("@", 2)[0];
                        if (["BarSetRenko", "BarSetPriceBreak", "BarSetKagi", "BarSetPnF"].includes(e)) this._dataEvents.fireChartTypeNotPermitted(e);
                        else {
                            if ("BarSetSpread" === e) return void this._dataEvents.fireIntradaySpreadNotPermitted();
                            if ("BarSetRange" === e) {
                                const e = `${(0,o.ensureNotNull)(this._extSymbol).inputs.range}R`;
                                this._dataEvents.fireCustomIntervalNotPermitted(e)
                            }
                        }
                    } else {
                        if (r.startsWith("unsupported")) return void this._dataEvents.fireUnsupportedResolutionRequested();
                        (0, m.isPlanRestrictedResolutionError)(r) && this._firePlanRestrictedResolution(r)
                    }
                    this._dataEvents.fireSeriesError(t)
                }
                _firePlanRestrictedResolution(e) {
                    ({
                        resolution_not_entitled: () => this._dataEvents.fireIntradayExchangeNotPermitted(),
                        custom_resolution: () => this._dataEvents.fireCustomIntervalNotPermitted((0, o.ensureNotNull)(this._resolution)),
                        custom_sec_resolution: () => this._dataEvents.fireCustomSecondsIntervalNotPermitted((0, o.ensureNotNull)(this._resolution)),
                        seconds_not_entitled: () => this._dataEvents.fireSecondsIntervalNotPermitted(),
                        ticks_not_entitled: () => this._dataEvents.fireTicksIntervalNotPermitted()
                    })[e]()
                }
                _onSeriesTimeFrame(e, r, t, o, s) {
                    this._dataEvents.fireSeriesTimeFrame(e, r, t, o ? ? !0, s)
                }
                _onSymbolError(e) {
                    if (e.params[1] === n.permissionDenied) switch (e.params[2]) {
                        case n.SymbolErrorPermissionDeniedReason.Symbol:
                            this._dataEvents.fireSymbolNotPermitted(e.params[3]);
                            break;
                        case n.SymbolErrorPermissionDeniedReason.GroupPermission:
                            this._dataEvents.fireSymbolGroupNotPermitted(e.params[3]);
                            break;
                        case n.SymbolErrorPermissionDeniedReason.BondMetrics:
                            this._dataEvents.fireSymbolBondMetricsNotPermitted(e.params[3]);
                            break;
                        default:
                            this._dataEvents.fireSymbolNotPermitted(e.params[2])
                    } else e.params[1] === n.invalidSymbol && this._dataEvents.fireSymbolInvalid();
                    this._dataEvents.fireSymbolError(e.params[1])
                }
                _onSymbolResolved(e) {
                    this._lastResolvedSymbol = (0, o.ensureNotNull)((0, g.extractSymbolNameFromSymbolInfo)(this._gateway.wireFormat().extractSymbolFeaturesets, e, "")), this._dataEvents.fireSymbolResolved(e)
                }
                async _onDataUpdate(e, r, t) {
                    this._onDataUnpacked(e, t, await async function(e, r) {
                        if (void 0 === e) return {
                            projectionPlots: [],
                            boxSize: null
                        };
                        if ("" === e.d || "nochange" === e.indexes) return null;
                        const t = await r(e.d);
                        if (null === t || t.indexes_replace) return null;
                        const o = e.indexes,
                            {
                                bars: s = [],
                                price: a,
                                boxSize: i,
                                reversalAmount: l
                            } = t.data;
                        return {
                            lastPrice: a,
                            projectionPlots: s.map(e => {
                                let r;
                                return "factor" in e ? r = e.factor : "additionalPrice" in e && (r = e.additionalPrice), {
                                    index: o[e.time],
                                    value: [0, e.open, e.high, e.low, e.close, e.volume, r]
                                }
                            }),
                            reversalAmount: l,
                            boxSize: i
                        }
                    }(r, this._gateway.wireFormat().unpackNonSeriesData))
                }
                _enqueueUpdate(e) {
                    return this._ongoingDataUpdate = this._ongoingDataUpdate.then(e, e), this._ongoingDataUpdate
                }
                _onDataUnpacked(e, r, t) {
                    if (0 === this._status) return;
                    2 === this._status && (this._changeStatusTo(3), this._clearDataImpl());
                    const o = this._data.bars().size(),
                        s = this._data.first(),
                        a = this._data.bars().firstIndex(),
                        i = this._data.mergeRegularBars(e);
                    null !== t && (this._data.nsBars().clear(), this._data.nsBars().merge(t.projectionPlots), this._data.lastProjectionPrice = t.lastPrice, null !== t.boxSize && (this._data.boxSize = t.boxSize), this._data.reversalAmount = t.reversalAmount);
                    const l = null === a,
                        n = l || null !== i && i.index < a;
                    this._dataEvents.fireDataUpdated(r, n, i, l, s), o !== this._data.bars().size() && null !== i && this._dataEvents.fireBarReceived(i)
                }
                _onSeriesLoading(e) {
                    this._dataEvents.fireLoading(e)
                }
                _onSeriesCompleted(e, r, t) {
                    this._dataEvents.fireCompleted({
                        updateMode: e,
                        time: r,
                        flags: t
                    })
                }
                _checkTurnaround(e, r) {
                    return this._instanceId === e && (void 0 === r || r === this.turnaround())
                }
                constructor(e, r, t, o) {
                    this._extSymbol = null, this._lastResolvedSymbol = "", this._createSeriesOverriddenParams = 0, this._instanceId = null, this._symbolInstanceId = null, this._resolution = null, this._timeFrame = null, this._data = new l.SeriesData, this._dataEvents = new u, this._status = 0, this._turnaroundCounter = 1, this._boundOnGatewayIsConnectedChanged = this._onGatewayIsConnectedChanged.bind(this), this._boundOnMessage = this._onMessage.bind(this), this._ongoingDataUpdate = Promise.resolve(), this._gateway = e, this._turnaroundPrefix = r, this._createSeriesParams = c(t ? ? {
                        count: 300
                    }), this._timeFrame = o || null, this._gateway.isConnected().subscribe(this._boundOnGatewayIsConnectedChanged)
                }
            }
        },
        330125(e, r, t) {
            t.d(r, {
                getServerInterval: () => s
            });
            var o = t(613923);

            function s(e) {
                return o.Interval.isRange(e) ? "1" : e
            }
        },
        489803(e, r, t) {
            t.d(r, {
                Session: () => c
            });
            var o = t(826408),
                s = t(461165),
                a = t(722938),
                i = t(48580),
                l = t(102352);
            const n = (0, i.getLogger)("ChartApi.AbstractSession");
            class c {
                destroy() {
                    this._logNormal("Destroying session"), this._isConnected.unsubscribe(), this.disconnect(), this._sessionIdChanged.destroy(), delete this._chartApi, this._logNormal("Session has been destroyed")
                }
                isConnected() {
                    return this._isConnected
                }
                sessionId() {
                    return this._sessionId
                }
                onSessionIdChanged() {
                    return this._sessionIdChanged
                }
                connect() {
                    0 === this._state && ((0, o.assert)(!this._isConnectForbidden, "Cannot call connect because it is forbidden at this moment"), this._setSessionId(`${this._sessionPrefix}_${(0,l.randomHash)()}`), this._logNormal("Connecting session - wait until transport stay connected"), this._state = 1, this._chartApi.createSession(this._sessionId, this))
                }
                disconnect() {
                    0 !== this._state && ((0, o.assert)("" !== this._sessionId, "sessionId must not be invalid"), this._logNormal("Disconnecting session..."), this._forbidConnectWhile(() => {
                        this._chartApi.connected() && this._sendRemoveSession(), this._processDestroyingOnServer()
                    }))
                }
                onMessage(e) {
                    switch (e.method) {
                        case "connected":
                            return void this._onChartApiConnected();
                        case "disconnected":
                            return void this._onChartApiDisconnected();
                        case "critical_error":
                            const r = String(e.params[0]),
                                t = String(e.params[1]);
                            return void this._onCriticalError(r, t)
                    }
                    this._onMessage(e)
                }
                serverTime() {
                    return this._chartApi.serverTime()
                }
                _getChartApi() {
                    return this._chartApi
                }
                _generateLogMessage(e) {
                    return `[${this._sessionId}] ${e}`
                }
                _onCriticalError(e, r) {
                    this._logError(`Critical error. Reason=${e}, info=${r}.`), this._forbidConnectWhile(() => {
                        this._processDestroyingOnServer()
                    }), this._shouldReconnectAfterCriticalError ? (this._logNormal("Reconnecting after critical error..."), this.connect()) : this._logNormal("Reconnecting after critical error skipped")
                }
                _onChartApiConnected() {
                    (0, o.assert)(1 === this._state, "Session is not registered"), this._logNormal("Transport is connected. Creating session on the server"), this._sendCreateSession(), this._state = 2, this._isConnected.setValue(!0)
                }
                _onChartApiDisconnected() {
                    this._logNormal("Transport is disconnected. Reconnecting..."), this._forbidConnectWhile(() => {
                        this._processDestroyingOnServer()
                    }), this.connect()
                }
                _setSessionId(e) {
                    const r = this._sessionId;
                    this._logNormal(`Changing sessionId: old=${r}, new=${e}`), this._sessionId = e, this._sessionIdChanged.fire(e, r)
                }
                _logNormal(e) {
                    n.logNormal(this._generateLogMessage(e))
                }
                _logError(e) {
                    n.logError(this._generateLogMessage(e))
                }
                _processDestroyingOnServer() {
                    this._state = 0, this._isConnected.setValue(!1), this._chartApi.removeSession(this._sessionId), this._setSessionId("")
                }
                _forbidConnectWhile(e) {
                    this._isConnectForbidden = !0, e(), this._isConnectForbidden = !1
                }
                constructor(e, r, t) {
                    this._isConnected = new s.WatchedValue(!1), this._state = 0, this._isConnectForbidden = !1, this._sessionId = "", this._sessionIdChanged = new a.Delegate, this._chartApi = e, this._sessionPrefix = r, this._shouldReconnectAfterCriticalError = t
                }
            }
        },
        804461(e, r, t) {
            t.d(r, {
                validateGraphicsCommands: () => a
            });
            var o = t(478243),
                s = t(826408);

            function a(e) {
                if (!(0, o.isObject)(e)) throw new Error("Graphics commands should be wrapped in an object");
                if ((0, o.hasProperty)(e, "create"), (0, o.hasProperty)(e, "erase")) {
                    const r = e.erase;
                    (0, s.assert)(Array.isArray(r), "Collection of erase commands should be array");
                    for (const e of r) {
                        if (!(0, o.isObject)(e) || !(0, o.hasProperty)(e, "action")) throw new Error("Command should be an object with 'action' property");
                        (0,
                            s.assert)("all" === e.action || "one" === e.action, "Erase command action should be 'all' or 'one'")
                    }
                }
                return e
            }
        },
        652620(e, r, t) {
            function o(e, r, t) {
                return e === r || e === t
            }
            t.d(r, {
                symbolSameAsResolved: () => o
            })
        },
        62663(e, r, t) {
            t.d(r, {
                INVALID_TIME_POINT_INDEX: () => o,
                UNPLOTTABLE_TIME_POINT_INDEX: () => s
            });
            const o = -2e6,
                s = -1e6
        },
        926458(e, r, t) {
            async function o(e) {
                const [{
                    inflateZlib: r,
                    inflateRaw: o
                }, {
                    unpackImpl: s
                }] = await Promise.all(["function" == typeof DecompressionStream ? t.e(21260).then(t.bind(t, 121449)) : Promise.all([t.e(24698), t.e(62234)]).then(t.bind(t, 988323)), t.e(21260).then(t.bind(t, 140021))]);
                return s(r, o, e)
            }
            t.d(r, {
                unpack: () => o
            })
        }
    }
]);