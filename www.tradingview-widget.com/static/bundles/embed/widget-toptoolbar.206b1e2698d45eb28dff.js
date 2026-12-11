(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [6657, 43926], {
        914487(e, t) {
            var i;
            ! function() {
                "use strict";
                var s = {}.hasOwnProperty;

                function a() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var i = arguments[t];
                        if (i) {
                            var r = typeof i;
                            if ("string" === r || "number" === r) e.push(i);
                            else if (Array.isArray(i) && i.length) {
                                var n = a.apply(null, i);
                                n && e.push(n)
                            } else if ("object" === r)
                                for (var o in i) s.call(i, o) && i[o] && e.push(o)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (a.default = a, e.exports = a) : void 0 === (i = function() {
                    return a
                }.apply(t, [])) || (e.exports = i)
            }()
        },
        837474(e, t, i) {
            "use strict";
            i.d(t, {
                AbstractJsonStoreService: () => r,
                CommonJsonStoreService: () => n
            });
            var s = i(722938);
            const a = Symbol("NO_VALUE_SENTINEL");
            class r {
                get() {
                    const e = this._jsonKeyValueStore.getJSON(this.JSON_STORE_KEY, this.defaultStoreValue);
                    return this._deserialize(e)
                }
                set(e, t) {
                    const i = this._serialize(e);
                    this._jsonKeyValueStore.setJSON(this.JSON_STORE_KEY, i, t), this._crossTabEvents.emit(this.CROSSTAB_EVENT_NAME), this._onChange.fire(e)
                }
                hasValue() {
                    return this._jsonKeyValueStore.getJSON(this.JSON_STORE_KEY, a) !== a
                }
                getOnChange() {
                    return this._onChange
                }
                destroy() {
                    this._unsubscribe(), this._onChange.destroy(), delete this._onChange
                }
                _subscribe() {
                    this._crossTabEvents.on(this.CROSSTAB_EVENT_NAME, this._handleChange), this._jsonKeyValueStore.onSync.subscribe(this, this._handleChange)
                }
                _unsubscribe() {
                    this._crossTabEvents.off(this.CROSSTAB_EVENT_NAME, this._handleChange), this._jsonKeyValueStore.onSync.unsubscribe(this, this._handleChange)
                }
                constructor(e, t, i, a, r) {
                    this._onChange = new s.Delegate, this._handleChange = () => {
                        this._onChange.fire(this.get())
                    }, this._crossTabEvents = e, this._jsonKeyValueStore = t, this.CROSSTAB_EVENT_NAME = i, this.JSON_STORE_KEY = a, this.defaultStoreValue = this._serialize(r), this._subscribe()
                }
            }
            class n extends r {
                _serialize(e) {
                    return e
                }
                _deserialize(e) {
                    return e
                }
            }
        },
        786516(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                FavoriteScriptsModel: () => h
            });
            var s = i(441035),
                a = i(960048),
                r = i(978120),
                n = i(665217);
            const o = JSON.parse('{"ACCD@tv-basicstudies":"STD;Accumulation_Distribution","studyADR@tv-basicstudies":"STD;Advance_Decline_Ratio_Bars","AROON@tv-basicstudies":"STD;Aroon","ATR@tv-basicstudies":"STD;Average_True_Range","AwesomeOscillator@tv-basicstudies":"STD;Awesome_Oscillator","BB@tv-basicstudies":"STD;Bollinger_Bands","BollingerBandsR@tv-basicstudies":"STD;Bollinger_Bands_B","BollingerBandsWidth@tv-basicstudies":"STD;Bollinger_Bands_Width","CMF@tv-basicstudies":"STD;Chaikin_Money_Flow","ChaikinOscillator@tv-basicstudies":"STD;Chaikin_Oscillator","ChoppinessIndex@tv-basicstudies":"STD;Choppiness_Index","DoubleEMA@tv-basicstudies":"STD;DEMA","WilliamR@tv-basicstudies":"STD;Willams_R","CCI@tv-basicstudies":"STD;CCI","CRSI@tv-basicstudies":"STD;Connors_RSI","DetrendedPriceOscillator@tv-basicstudies":"STD;DPO","DM@tv-basicstudies":"STD;DMI","DONCH@tv-basicstudies":"STD;Donchian_Channels","EaseOfMovement@tv-basicstudies":"STD;EOM","EFI@tv-basicstudies":"STD;EFI","ENV@tv-basicstudies":"STD;ENV","FisherTransform@tv-basicstudies":"STD;Fisher_Transform","HV@tv-basicstudies":"STD;Historical_Volatility","KLTNR@tv-basicstudies":"STD;Keltner_Channels","MOM@tv-basicstudies":"STD;Momentum","MF@tv-basicstudies":"STD;Money_Flow","UltimateOsc@tv-basicstudies":"STD;Ultimate_Oscillator","Trix@tv-basicstudies":"STD;TRIX","Stochastic@tv-basicstudies":"STD;Stochastic","StochasticRSI@tv-basicstudies":"STD;Stochastic_RSI","RSI@tv-basicstudies":"STD;RSI","ROC@tv-basicstudies":"STD;ROC","PriceOsc@tv-basicstudies":"STD;Price_Oscillator","MASimple@tv-basicstudies":"STD;SMA","OBV@tv-basicstudies":"STD;On_Balance_Volume","PSAR@tv-basicstudies":"STD;PSAR","VigorIndex@tv-basicstudies":"STD;Relative_Vigor_Index","VolatilityIndex@tv-basicstudies":"STD;Relative_Volatility_Index","SMIErgodicIndicator@tv-basicstudies":"STD;SMI_Ergodic_Indicator_Oscillator","SMIErgodicOscillator@tv-basicstudies":"STD;SMI_Ergodic_Oscillator","MACD@tv-basicstudies":"STD;MACD","MAWeighted@tv-basicstudies":"STD;WMA","MAExp@tv-basicstudies":"STD;EMA","hullMA@tv-basicstudies":"STD;Hull%1MA","chandeMO@tv-basicstudies":"STD;Chande_Momentum_Oscillator","TripleEMA@tv-basicstudies":"STD;TEMA","MAVolumeWeighted@tv-basicstudies":"STD;VWMA","WilliamsAlligator@tv-basicstudies":"STD;Williams_Alligator","WilliamsFractal@tv-basicstudies":"STD;Whilliams_Fractals"}');
            var l = i(722938);
            const c = "studyMarket.favorites",
                d = o;
            let u = null;
            class h {
                isFav(e) {
                    const t = this.favId(e);
                    return -1 !== this._findFavIndex(t)
                }
                toggleFavorite(e) {
                    this.isFav(e) ? this.removeFavorite(e) : this.addFavorite(e)
                }
                addFavorite(e) {
                    const t = this.favId(e);
                    this._favorites.push(p(t)), this._favoritesChanged.fire(t), this._saveFavs()
                }
                removeFavorite(e) {
                    const t = this.favId(e),
                        i = this._findFavIndex(t); - 1 !== i && (this._favorites.splice(i, 1), this._favoritesChanged.fire(t)), this._saveFavs()
                }
                favId(e) {
                    return (0, n.isPineIdString)(e) ? e : (0, n.extractPineId)(e) || (0, r.extractStudyId)(e)
                }
                favorites() {
                    return this._favorites
                }
                favoritePineIds() {
                    return this._favorites.filter(e => "pine" === e.type).map(e => e.pineId)
                }
                favoritesChanged() {
                    return this._favoritesChanged
                }
                static getInstance() {
                    return null === u && (u = new h), u
                }
                static create(e) {
                    return new h(e)
                }
                _loadFavs() {
                    const e = this._settings.getJSON(c, []);
                    this._loadFromState(e)
                }
                _saveFavs() {
                    const e = this._stateToSave();
                    this._settings.setJSON(c, e, {
                        forceFlush: !0
                    }), a.TVXWindowEvents.emit("StudyFavoritesChanged", JSON.stringify({
                        favorites: e
                    }))
                }
                _stateToSave() {
                    return this._favorites.map(v)
                }
                _loadFromState(e) {
                    this._favorites = e.map(e => p(function(e) {
                        return e in d ? d[e] : e
                    }(e))), this._favoritesChanged.fire()
                }
                _findFavIndex(e) {
                    return this._favorites.findIndex(t => e === v(t))
                }
                constructor(e = s) {
                    this._favorites = [], this._favoritesChanged = new l.Delegate, this._settings = e, a.TVXWindowEvents.on("StudyFavoritesChanged", e => {
                        const t = JSON.parse(e);
                        this._loadFromState(t.favorites || [])
                    }), this._settings.onSync.subscribe(this, this._loadFavs), this._loadFavs()
                }
            }

            function v(e) {
                return "java" === e.type ? e.studyId : e.pineId
            }

            function p(e) {
                return (0, n.isPineIdString)(e) ? {
                    type: "pine",
                    pineId: e
                } : {
                    type: "java",
                    studyId: e
                }
            }
        },
        870574(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                FavoriteChartStylesService: () => r
            });
            var s = i(837474),
                a = i(824158);
            class r extends s.CommonJsonStoreService {
                constructor(e, t, i = []) {
                    super(e, t, "FAVORITE_CHART_STYLES_CHANGED", a.SettingsKey.FavoriteChartStyles, i)
                }
            }
        },
        157481(e, t, i) {
            "use strict";
            i.d(t, {
                isTemplatesTabEnabled: () => s
            });
            const s = (0, i(762304).isFeaturesetEnabled)("show_new_menu_items_in_chart_menus")
        },
        205060(e, t, i) {
            "use strict";
            i.d(t, {
                customIntervalsServiceInstance: () => f
            });
            var s = i(441035),
                a = i(960048),
                r = i(563923),
                n = i(173067),
                o = i(415376),
                l = i(52479),
                c = i(879882),
                d = i(525634),
                u = i(837474),
                h = i(824158),
                v = i(448232),
                p = i(613923),
                m = i(395953),
                S = i(274007),
                g = i(643688);
            const b = ["2", "10"];
            class y extends u.AbstractJsonStoreService {
                set(e, t) {
                    (0, r.trackGoProFeature)("customIntervals");
                    const i = () => {
                            (0, d.onWidget)() || this._jsonKeyValueStore.setJSON(v.WorkspaceContainersSettingsKey.CustomIntervalsDefaults2and10MinutesMigration, !0), super.set(e, t)
                        },
                        s = this.get();
                    if (e.length < s.length) i();
                    else {
                        e.some(e => !s.includes(e) && p.Interval.isSeconds(e) && !(0, m.isStandardSecondsResolution)(e)) ? (0, o.runOrGoPro)(c.PAYWALL_CUSTOM_SECOND_INTERVALS, () => i(), n.ProductFeatures.CUSTOM_SECONDS_INTERVALS) : (0, o.runOrGoPro)(l.PAYWALL_CUSTOM_INTERVALS, () => i(), n.ProductFeatures.CUSTOM_INTERVALS)
                    }
                }
                _serialize(e) {
                    return (0, g.uniq)(e.map(S.normalizeIntervalString))
                }
                _deserialize(e) {
                    const t = [];
                    return (0, d.onWidget)() || this._jsonKeyValueStore.getJSON(v.WorkspaceContainersSettingsKey.CustomIntervalsDefaults2and10MinutesMigration, !1) || t.push(...b), (0, g.uniq)([...t, ...(0, S.normalizeResolutionsList)(e).filter(m.isResolutionMultiplierValid).map(S.normalizeIntervalString)])
                }
                constructor(e, t, i = ((0, d.onWidget)() ? [] : b)) {
                    super(e, t, "CUSTOM_INTERVALS_CHANGED", h.SettingsKey.CustomIntervals, i)
                }
            }
            const f = new y(a.TVXWindowEvents, s)
        },
        31103(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                FavoriteIntervalsService: () => o
            });
            var s = i(643688),
                a = i(274007),
                r = i(837474),
                n = i(824158);
            class o extends r.AbstractJsonStoreService {
                _serialize(e) {
                    return (0, s.uniq)(e.map(a.normalizeIntervalString))
                }
                _deserialize(e) {
                    return (0, s.uniq)((0,
                        a.normalizeResolutionsList)(e).filter(this._isResolutionValid).map(a.normalizeIntervalString))
                }
                constructor(e, t, i, s = () => !0) {
                    super(e, t, "FAVORITE_INTERVALS_CHANGED", n.SettingsKey.FavoriteIntervals, i), this._isResolutionValid = s
                }
            }
        },
        81326(e, t, i) {
            "use strict";
            i.d(t, {
                DEFAULT_INTERVAL_SUFFIX: () => n,
                getIntervals: () => o
            });
            var s = i(93738),
                a = (i(195539), i(395953)),
                r = i(153855);
            const n = "";

            function o(e = !1) {
                const t = [];
                return a.isCustomSecondsAvailable && t.push({
                    name: "S",
                    label: s.t(null, {
                        context: "interval"
                    }, i(319052))
                }), t.push({
                    name: n,
                    label: s.t(null, {
                        context: "interval"
                    }, i(343757))
                }, {
                    name: "H",
                    label: s.t(null, {
                        context: "interval"
                    }, i(800009))
                }, {
                    name: "D",
                    label: s.t(null, {
                        context: "interval"
                    }, i(31729))
                }, {
                    name: "W",
                    label: s.t(null, {
                        context: "interval"
                    }, i(548374))
                }, {
                    name: "M",
                    label: s.t(null, {
                        context: "interval"
                    }, i(554651))
                }), t.push({
                    name: "R",
                    label: s.t(null, {
                        context: "interval"
                    }, i(973347))
                }), (0, r.isFeatureEnabled)("custom_ticks") && t.push({
                    name: "T",
                    label: s.t(null, {
                        context: "interval"
                    }, i(369129))
                }), t
            }
        },
        448232(e, t, i) {
            "use strict";
            i.d(t, {
                WorkspaceContainersSettingsKey: () => s
            });
            var s = function(e) {
                return e.AiCopilotAreaHint = "hint.aiCopilotArea", e.ChartButtonsInBurgerMenuHint = "hint.chartButtonsInBurgerMenu", e.ChartToolsLockMode = "ChartToolsLockMode", e.CustomIntervalsDefaults2and10MinutesMigration = "IntervalWidget.intervalsDefaults2and10MinutesMigration", e.IndicatorsMenuSavedTab = "IndicatorsWidget.menu.savedTab", e.IntervalPickerEditHint = "hint.intervalPickerEdit", e.IntervalsMenuViewState = "IntervalWidget.menu.viewState", e.LineToolEmojiRecents = "linetoolemoji.recents", e.LineToolIconRecents = "linetoolicon.recenticons", e.LineToolStickersRecents = "linetoolsticker.recents", e.MagnetHint = "hint.magnet", e.MultiChartReplayModeHint = "hint.multiChartReplayMode", e.RecentStudyTemplates = "StudyTemplates.recent", e.TemplatesMenuViewState = "TemplatesWidget.menu.viewState", e.ToolButtonIconsLastCategory = "ToolButtonIcons.LastCategory", e
            }({})
        },
        338126(e, t, i) {
            "use strict";
            i.d(t, {
                getDialogToolsManager: () => o
            });
            var s = i(958409),
                a = i(762304),
                r = i(461165);
            class n {
                registerDialogTools(e) {
                    this._activeDialogTools.setValue(e)
                }
                clearDialogTools(e) {
                    const t = this._activeDialogTools.value();
                    t && t.dialogId === e && this._activeDialogTools.setValue(null)
                }
                getActiveDialogTools() {
                    return this._activeDialogTools
                }
                hasActiveDialogTools() {
                    return null !== this._activeDialogTools.value()
                }
                constructor() {
                    this._activeDialogTools = new r.WatchedValue(null)
                }
            }
            const o = (0, s.default)(() => (0, a.isFeaturesetEnabled)("widget") ? null : new n)
        },
        682168(e, t, i) {
            "use strict";
            i.r(t), i.d(t, {
                HeaderToolbar: () => ht
            });
            var s = i(413274),
                a = i(779474),
                r = i(914487),
                n = i.n(r),
                o = i(527323),
                l = i.n(o),
                c = i(587168),
                d = i(304221);
            const u = function(e) {
                return null == e
            };
            var h = i(826408),
                v = i(461165),
                p = i(762304),
                m = i(508956),
                S = i(927113),
                g = i(221896),
                b = i(756067),
                y = i(685980),
                f = i(825055),
                _ = i(835045);
            const C = "group-etpueKoA",
                T = "separator-etpueKoA",
                E = "noLeftDecoration-etpueKoA",
                D = "noRightDecoration-etpueKoA",
                M = "noMinimalWidth-etpueKoA",
                x = "separatorWrap-etpueKoA";

            function w(e) {
                const {
                    noMinimalWidth: t,
                    noLeftDecoration: i,
                    noRightDecoration: a,
                    children: r,
                    className: o,
                    onClick: l,
                    removeSeparator: c
                } = e;
                return (0,
                    s.jsxs)(s.Fragment, {
                    children: [!c && (0, s.jsx)("div", {
                        className: x,
                        children: (0, s.jsx)(_.ToolbarDivider, {
                            className: T,
                            orientation: f.DividerOrientation.Vertical
                        })
                    }), (0, s.jsx)("div", {
                        className: n()(o, C, {
                            [M]: t,
                            [E]: i,
                            [D]: a
                        }),
                        onClick: l,
                        children: r
                    })]
                })
            }
            var I = i(14115),
                R = i(93738),
                O = i(867481);
            const A = "wrap-lO2zBl8b",
                F = "icon-lO2zBl8b";
            var k = i(716918),
                N = i.n(k);
            const L = {
                text: R.t(null, void 0, i(540910))
            };

            function j(e) {
                return (0, s.jsxs)("div", {
                    className: A,
                    children: [(0, s.jsx)(O.Icon, {
                        className: F,
                        icon: N()
                    }), L.text]
                })
            }
            var V = i(157481),
                B = i(289237),
                P = i(965735),
                W = i(710509),
                H = i(391890),
                z = i.n(H);
            const U = "wrap-qYm4x2uu",
                K = "wrapWithArrowsOuting-qYm4x2uu",
                q = "wrapOverflow-qYm4x2uu",
                G = "scrollWrap-qYm4x2uu",
                Y = "noScrollBar-qYm4x2uu",
                J = "icon-qYm4x2uu",
                X = "scrollLeft-qYm4x2uu",
                Q = "scrollRight-qYm4x2uu",
                $ = "isVisible-qYm4x2uu",
                Z = "iconWrap-qYm4x2uu",
                ee = "fadeLeft-qYm4x2uu",
                te = "fadeRight-qYm4x2uu",
                ie = {
                    isVisibleScrollbar: !0,
                    shouldMeasure: !0,
                    hideButtonsFrom: 1
                };

            function se(e) {
                return (0, s.jsx)("div", {
                    className: n()(ee, e.className, {
                        [$]: e.isVisible
                    })
                })
            }

            function ae(e) {
                return (0, s.jsx)("div", {
                    className: n()(te, e.className, {
                        [$]: e.isVisible
                    })
                })
            }

            function re(e) {
                return (0, s.jsx)(oe, { ...e,
                    className: X
                })
            }

            function ne(e) {
                return (0, s.jsx)(oe, { ...e,
                    className: Q
                })
            }

            function oe(e) {
                return (0, s.jsx)("div", {
                    className: n()(e.className, {
                        [$]: e.isVisible
                    }),
                    onClick: e.onClick,
                    children: (0, s.jsx)("div", {
                        className: Z,
                        children: (0, s.jsx)(O.Icon, {
                            icon: z(),
                            className: J
                        })
                    })
                })
            }
            const le = function(e = re, t = ne, i = se, r = ae) {
                var o;
                return (o = class extends a.PureComponent {
                    componentDidMount() {
                        this._checkButtonsVisibility()
                    }
                    componentDidUpdate(e, t) {
                        t.widthWrap === this.state.widthWrap && t.widthContent === this.state.widthContent || this._handleScroll()
                    }
                    currentPosition() {
                        return this._scroll.current ? (0, P.isRtl)() ? (0, P.getLTRScrollLeft)(this._scroll.current) : this._scroll.current.scrollLeft : 0
                    }
                    isAtLeft() {
                        return !this._isOverflowed() || this.currentPosition() <= (0, h.ensureDefined)(this.props.hideButtonsFrom)
                    }
                    isAtRight() {
                        return !this._isOverflowed() || this.currentPosition() + this.state.widthWrap >= this.state.widthContent - (0, h.ensureDefined)(this.props.hideButtonsFrom)
                    }
                    animateTo(e, t = B.dur) {
                        const i = this._scroll.current;
                        i && ((0, P.isRtl)() && (e = (0, P.getLTRScrollLeftOffset)(i, e)), t <= 0 ? i.scrollLeft = Math.round(e) : (0, W.doAnimate)({
                            onStep(e, t) {
                                i.scrollLeft = Math.round(t)
                            },
                            from: i.scrollLeft,
                            to: Math.round(e),
                            easing: B.easingFunc.easeInOutCubic,
                            duration: t
                        }))
                    }
                    render() {
                        const {
                            children: a,
                            isVisibleScrollbar: o,
                            isVisibleFade: l,
                            isVisibleButtons: c,
                            shouldMeasure: d,
                            shouldDecreaseWidthContent: u,
                            buttonsWidthIfDecreasedWidthContent: h,
                            onMouseOver: v,
                            onMouseOut: p,
                            scrollWrapClassName: m,
                            fadeClassName: S
                        } = this.props, {
                            isVisibleRightButton: g,
                            isVisibleLeftButton: b
                        } = this.state, y = u && h;
                        return (0, s.jsx)(I.Measure, {
                            onResize: d ? this._handleResizeWrap : null,
                            children: u => (0, s.jsx)("div", {
                                className: q,
                                onMouseOver: v,
                                onMouseOut: p,
                                ref: u,
                                children: (0, s.jsxs)("div", {
                                    className: n()(U, y ? K : ""),
                                    children: [(0, s.jsx)("div", {
                                        className: n()(G, m, {
                                            [Y]: !o
                                        }),
                                        onScroll: this._handleScroll,
                                        ref: this._scroll,
                                        children: (0, s.jsx)(I.Measure, {
                                            onResize: d ? this._handleResizeContent : null,
                                            children: a
                                        })
                                    }), l && (0, s.jsx)(i, {
                                        isVisible: b,
                                        className: S
                                    }), l && (0, s.jsx)(r, {
                                        isVisible: g,
                                        className: S
                                    }), c && (0, s.jsx)(e, {
                                        onClick: this._handleScrollLeft,
                                        isVisible: b
                                    }), c && (0, s.jsx)(t, {
                                        onClick: this._handleScrollRight,
                                        isVisible: g
                                    })]
                                })
                            })
                        })
                    }
                    _isOverflowed() {
                        const {
                            widthContent: e,
                            widthWrap: t
                        } = this.state;
                        return e > t
                    }
                    constructor(e) {
                        super(e), this._scroll = a.createRef(), this._handleScrollLeft = () => {
                            if (this.props.onScrollButtonClick) return void this.props.onScrollButtonClick("left");
                            const e = this.props.scrollStepSize || this.state.widthWrap - 50;
                            this.animateTo(Math.max(0, this.currentPosition() - e))
                        }, this._handleScrollRight = () => {
                            if (this.props.onScrollButtonClick) return void this.props.onScrollButtonClick("right");
                            const e = this.props.scrollStepSize || this.state.widthWrap - 50;
                            this.animateTo(Math.min((this.state.widthContent || 0) - (this.state.widthWrap || 0), this.currentPosition() + e))
                        }, this._handleResizeWrap = ([e]) => {
                            const t = e.target.getBoundingClientRect();
                            this.props.onMeasureWrap && this.props.onMeasureWrap(t), this.setState({
                                widthWrap: t.width
                            }), this._checkButtonsVisibility()
                        }, this._handleResizeContent = ([e]) => {
                            const t = e.target.getBoundingClientRect();
                            this.props.onMeasureContent && this.props.onMeasureContent(t);
                            const {
                                shouldDecreaseWidthContent: i,
                                buttonsWidthIfDecreasedWidthContent: s
                            } = this.props;
                            i && s ? this.setState({
                                widthContent: t.width + 2 * s
                            }) : this.setState({
                                widthContent: t.width
                            })
                        }, this._handleScroll = () => {
                            const {
                                onScroll: e
                            } = this.props;
                            e && e(this.currentPosition(), this.isAtLeft(), this.isAtRight()), this._checkButtonsVisibility()
                        }, this._checkButtonsVisibility = () => {
                            const {
                                isVisibleLeftButton: e,
                                isVisibleRightButton: t
                            } = this.state, i = this.isAtLeft(), s = this.isAtRight();
                            i || e ? i && e && this.setState({
                                isVisibleLeftButton: !1
                            }) : this.setState({
                                isVisibleLeftButton: !0
                            }), s || t ? s && t && this.setState({
                                isVisibleRightButton: !1
                            }) : this.setState({
                                isVisibleRightButton: !0
                            })
                        }, this.state = {
                            widthContent: 0,
                            widthWrap: 0,
                            isVisibleRightButton: !1,
                            isVisibleLeftButton: !1
                        }
                    }
                }).defaultProps = ie, o
            }(re, ne, se, ae);
            var ce = i(181281),
                de = function(e) {
                    return e.SymbolSearch = "header-toolbar-symbol-search", e.Intervals = "header-toolbar-intervals", e.ChartStyles = "header-toolbar-chart-styles", e.Compare = "header-toolbar-compare", e.Indicators = "header-toolbar-indicators", e.StudyTemplates = "header-toolbar-study-templates", e.Dropdown = "header-toolbar-dropdown", e.Alerts = "header-toolbar-alerts", e.Layouts = "header-toolbar-layouts", e.SaveLoad = "header-toolbar-save-load", e.UndoRedo = "header-toolbar-undo-redo", e.Properties = "header-toolbar-properties", e.QuickSearch = "header-toolbar-quick-search", e.TradeDesktop = "header-toolbar-trade-desktop", e.TradeMobile = "header-toolbar-trade-mobile", e.PublishDesktop = "header-toolbar-publish-desktop", e.PublishMobile = "header-toolbar-publish-mobile", e.Fullscreen = "header-toolbar-fullscreen", e.Screenshot = "header-toolbar-screenshot", e.TelegramShare = "header-toolbar-telegram-share", e.Replay = "header-toolbar-replay", e.Financials = "header-toolbar-financials", e
                }({}),
                ue = i(802603),
                he = i(102793),
                ve = i(357097),
                pe = i(694805),
                me = i(153855),
                Se = i(76295),
                ge = i(117746),
                be = i(338126),
                ye = i(153662);
            ye.PillSize.XSmall, ye.PillType.Tertiary, ye.PillShape.Round;

            function fe(e) {
                return void 0 !== e && Object.keys(e).length > 0
            }
            const _e = "innerWrap-HTbT0yN5",
                Ce = "inner-HTbT0yN5",
                Te = "fake-HTbT0yN5",
                Ee = "fill-HTbT0yN5",
                De = "collapse-HTbT0yN5",
                Me = "button-HTbT0yN5",
                xe = "iconButton-HTbT0yN5",
                we = "content-HTbT0yN5",
                Ie = "desktopTrade-HTbT0yN5",
                Re = "desktopPublish-HTbT0yN5",
                Oe = "desktopUpgrade-HTbT0yN5",
                Ae = "mobileTrade-HTbT0yN5",
                Fe = "mobilePublish-HTbT0yN5",
                ke = "mobileUpgrade-HTbT0yN5",
                Ne = (0, he.registryContextType)(),
                Le = (0, p.isFeaturesetEnabled)("widget");
            class je extends a.PureComponent {
                componentDidMount() {
                    (0, be.getDialogToolsManager)() ? .getActiveDialogTools().subscribe(this._handleDialogToolsChange), this.context.tools.UpgradeOffer ? .subscribe(this._handleUpgradeOfferChange)
                }
                componentWillUnmount() {
                    (0, be.getDialogToolsManager)() ? .getActiveDialogTools().unsubscribe(this._handleDialogToolsChange), this.context.tools.UpgradeOffer ? .unsubscribe(this._handleUpgradeOfferChange)
                }
                render() {
                    const {
                        tools: e
                    } = this.context, {
                        readOnly: t,
                        showScrollbarWhen: i,
                        displayMode: a,
                        isFake: r = !1
                    } = this.props, {
                        isHovered: o,
                        hasUpgradeOffer: l
                    } = this.state, c = i.includes(a);
                    return (0, s.jsxs)(ve.Toolbar, {
                        className: n()(Ce, {
                            [Te]: r
                        }),
                        onContextMenu: ce.preventDefaultForContextMenu,
                        "data-is-fake-main-panel": r,
                        "aria-hidden": r,
                        children: [(0, s.jsx)(le, {
                            isVisibleFade: b.mobiletouch && c,
                            isVisibleButtons: !b.mobiletouch && c && o,
                            isVisibleScrollbar: !1,
                            shouldMeasure: !r,
                            onMouseOver: this._handleMouseOver,
                            onMouseOut: this._handleMouseOut,
                            onMeasureWrap: this._handleMeasureAvailableSpace,
                            children: e => (0, s.jsx)("div", {
                                className: we,
                                ref: e,
                                role: "none",
                                children: (0, s.jsx)(I.Measure, {
                                    onResize: r ? this._handleInnerResize : null,
                                    children: e => (0, s.jsx)("div", {
                                        className: _e,
                                        ref: e,
                                        children: this.state.activeDialogToolsConfig ? this._renderDialogTools() : (0, s.jsxs)(y.FragmentMap, {
                                            map: this._fixLastGroup,
                                            children: [this._renderLeftTools(), this._renderRightTools()]
                                        })
                                    })
                                })
                            })
                        }), !t && !r && !this.state.activeDialogToolsConfig && (0, s.jsxs)(s.Fragment, {
                            children: [e.Publish && !(0, p.isFeaturesetEnabled)("hide_publish_button") && (0, s.jsx)(e.Publish, {
                                id: de.PublishDesktop,
                                className: Re
                            }), !(0, Se.isSymphonyEmbed)() && e.Trade && (0, s.jsx)(e.Trade, {
                                id: de.TradeDesktop,
                                className: Ie,
                                hasUpgradeOffer: l
                            }), !(0, Se.isSymphonyEmbed)() && e.Upgrade && (0, s.jsx)(e.Upgrade, {
                                className: Oe
                            })]
                        })]
                    })
                }
                _trackFullscreenButtonClick() {
                    (0, ge.trackEvent)("GUI", "Chart Header Toolbar", "fullscreen")
                }
                _renderLeftTools() {
                    const {
                        tools: e
                    } = this.context, {
                        features: t,
                        displayMode: i,
                        studyMarket: r,
                        leftCustomElements: n,
                        readOnly: o,
                        isFake: l = !1
                    } = this.props;
                    if (o) return null;
                    const c = this._processCustoms(n);
                    return a.Children.toArray([(e.SymbolSearch || !Le && e.Compare) && (0, s.jsxs)(w, {
                        children: [e.SymbolSearch && (0, s.jsx)(e.SymbolSearch, {
                            id: l ? void 0 : de.SymbolSearch,
                            isFake: l,
                            isActionsVisible: t.allowSymbolSearchSpread
                        }), e.Compare && (0, s.jsx)(e.Compare, {
                            id: l ? void 0 : de.Compare,
                            className: Me,
                            displayMode: i
                        })]
                    }, "symbol"), e.DateRange && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.DateRange, {})
                    }, "range"), e.Intervals && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.Intervals, {
                            id: l ? void 0 : de.Intervals,
                            isShownQuicks: t.allowFavoriting,
                            isFavoritingAllowed: t.allowFavoriting,
                            displayMode: i,
                            isFake: l
                        })
                    }, "intervals"), e.Bars && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.Bars, {
                            id: l ? void 0 : de.ChartStyles,
                            isShownQuicks: t.allowFavoriting,
                            isFavoritingAllowed: t.allowFavoriting,
                            displayMode: i,
                            isFake: l
                        })
                    }, "styles"), Le && e.Compare && !e.SymbolSearch && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.Compare, {
                            id: l ? void 0 : de.Compare,
                            className: Me,
                            displayMode: i
                        })
                    }, "compare"), e.Indicators && (0, s.jsxs)(w, {
                        children: [(0, s.jsx)(e.Indicators, {
                            id: l ? void 0 : de.Indicators,
                            className: Me,
                            studyMarket: r,
                            isShownQuicks: t.allowFavoriting,
                            isFavoritingAllowed: t.allowFavoriting,
                            displayMode: i
                        }), e.Templates && !V.isTemplatesTabEnabled && (0, s.jsx)(e.Templates, {
                            id: l ? void 0 : de.StudyTemplates,
                            isShownQuicks: t.allowFavoriting,
                            isFavoritingAllowed: t.allowFavoriting,
                            displayMode: i
                        })]
                    }, "indicators"), e.Alert && (0, s.jsxs)(w, {
                        children: [(0, s.jsx)(e.Alert, {
                            id: l ? void 0 : de.Alerts,
                            className: Me,
                            displayMode: i
                        }), e.Replay && (0, s.jsx)(e.Replay, {
                            id: l ? void 0 : de.Replay,
                            className: Me,
                            displayMode: i
                        })]
                    }, "alert"), e.AlertReferral && !(0, p.isFeaturesetEnabled)("hide_alert_referral_tool") && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.AlertReferral, {
                            className: Me,
                            displayMode: i
                        })
                    }, "alert-referral"), e.ScalePercentage && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.ScalePercentage, {})
                    }, "percentage"), e.ScaleLogarithm && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.ScaleLogarithm, {})
                    }, "logarithm"), ...c])
                }
                _renderRightTools() {
                    const {
                        tools: e
                    } = this.context, {
                        features: t,
                        displayMode: i,
                        chartSaver: r,
                        readOnly: o,
                        saveLoadSyncEmitter: l,
                        rightCustomElements: c,
                        isFake: d = !1
                    } = this.props, {
                        hasUpgradeOffer: u
                    } = this.state, h = this._processCustoms(c);
                    return Ve(a.Children.toArray([o && (0, s.jsx)(w, {
                        removeSeparator: !0,
                        children: (0, s.jsx)(j, {})
                    }, "view-only-badge"), !o && e.UndoRedo && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.UndoRedo, {
                            id: d ? void 0 : de.UndoRedo
                        })
                    }, "undo-redo"), (0, s.jsx)(w, {
                        removeSeparator: !0,
                        className: n()(Ee, d && De)
                    }, "gap-1"), (e.Layout || e.SaveLoad) && (!o || t.showCopyLayoutButton) && (0, s.jsxs)(w, {
                        removeSeparator: !0,
                        children: [!o && e.Layout && (0, s.jsx)(e.Layout, {
                            id: d ? void 0 : de.Layouts
                        }), e.SaveLoad && (0, s.jsx)(e.SaveLoad, {
                            id: d ? void 0 : de.SaveLoad,
                            chartSaver: r,
                            isReadOnly: o,
                            displayMode: i,
                            isFake: d,
                            stateSyncEmitter: l
                        })]
                    }, "layout"), e.SaveLoadReferral && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.SaveLoadReferral, {
                            isReadOnly: o,
                            displayMode: i
                        })
                    }, "save-load-referral"), t.showLaunchInPopupButton && e.OpenPopup && !(0, p.isFeaturesetEnabled)("hide_open_popup_button") && (0, s.jsx)(w, {
                        children: (0, s.jsx)(e.OpenPopup, {})
                    }, "popup"), !o && !Le && (e.Properties || e.Fullscreen || e.Screenshot) && (0, s.jsxs)(w, {
                        children: [!o && e.QuickSearch && (0, s.jsx)(e.QuickSearch, {
                            id: d ? void 0 : de.QuickSearch,
                            className: xe
                        }), !o && e.Properties && (0, s.jsx)(e.Properties, {
                            id: d ? void 0 : de.Properties,
                            className: xe
                        }), (0, s.jsxs)(s.Fragment, {
                            children: [!o && e.Fullscreen && (0, s.jsx)(w, {
                                onClick: this._trackFullscreenButtonClick,
                                removeSeparator: !0,
                                children: (0, s.jsx)(e.Fullscreen, {
                                    id: d ? void 0 : de.Fullscreen,
                                    clickArea: pe.ToolbarClickArea.TopToolbar
                                })
                            }, "fullscreen"), !Le && e.Screenshot && (0, s.jsx)(e.Screenshot, {
                                id: d ? void 0 : de.Screenshot,
                                className: xe
                            })]
                        })]
                    }, "properties"), Le && !o && e.Fullscreen && (0, s.jsx)(w, {
                        onClick: this._trackFullscreenButtonClick,
                        removeSeparator: !0,
                        children: (0, s.jsx)(e.Fullscreen, {
                            id: d ? void 0 : de.Fullscreen,
                            clickArea: pe.ToolbarClickArea.TopToolbar
                        })
                    }, "fullscreen"), Le && e.Screenshot && (0, s.jsx)(w, {
                        removeSeparator: !0,
                        children: (0, s.jsx)(e.Screenshot, {
                            id: d ? void 0 : de.Screenshot,
                            className: xe
                        })
                    }, "screenshot"), Le && e.TelegramShare && (!(0, me.isFeatureEnabled)("telegram_mini_app_disable_share_last_price") || !(0, me.isFeatureEnabled)("telegram_mini_app_disable_share_snapshot")) && (0, s.jsx)(w, {
                        removeSeparator: !0,
                        children: (0, s.jsx)(e.TelegramShare, {
                            id: d ? void 0 : de.TelegramShare,
                            className: xe
                        })
                    }, "telegramshare"), !o && e.Publish && !(0, p.isFeaturesetEnabled)("hide_publish_button") && (0, s.jsx)(w, {
                        className: Fe,
                        removeSeparator: !0,
                        children: (0, s.jsx)(e.Publish, {
                            id: d ? void 0 : de.PublishMobile
                        })
                    }, "publish"), !o && !(0, Se.isSymphonyEmbed)() && e.Trade && (0, s.jsx)(w, {
                        className: Ae,
                        removeSeparator: !0,
                        children: (0, s.jsx)(e.Trade, {
                            id: d ? void 0 : de.TradeMobile,
                            mobile: !0,
                            hasUpgradeOffer: u
                        })
                    }, "trade"), !o && !(0, Se.isSymphonyEmbed)() && e.Upgrade && u && (0, s.jsx)(w, {
                        className: ke,
                        removeSeparator: !0,
                        children: (0, s.jsx)(e.Upgrade, {})
                    }, "upgrade"), ...h]))
                }
                _renderDialogTools() {
                    const {
                        tools: e
                    } = this.context, {
                        isFake: t,
                        features: i
                    } = this.props, {
                        activeDialogToolsConfig: r
                    } = this.state;
                    if (!r) return null;
                    const o = this._processCustoms(r.customElements, !0);
                    return (0, s.jsx)(s.Fragment, {
                        children: (0, s.jsxs)(y.FragmentMap, {
                            map: this._fixLastGroup,
                            children: [a.Children.toArray([e.SymbolSearch && (0, s.jsx)(w, {
                                children: (0, s.jsx)(e.SymbolSearch, {
                                    isFake: t,
                                    id: t ? void 0 : de.SymbolSearch,
                                    isActionsVisible: i.allowSymbolSearchSpread
                                })
                            }, "symbol"), ...o]), Ve(a.Children.toArray([(0, s.jsx)(w, {
                                removeSeparator: !0,
                                className: n()(Ee, t && De)
                            }, "gap-1")]))]
                        })
                    })
                }
                constructor(e, t) {
                    super(e, t), this._handleMouseOver = e => {
                        (0, ue.hoverMouseEventFilter)(e) && this.setState({
                            isHovered: !0
                        })
                    }, this._handleMouseOut = e => {
                        (0, ue.hoverMouseEventFilter)(e) && this.setState({
                            isHovered: !1
                        })
                    }, this._handleInnerResize = ([e]) => {
                        const t = e.contentRect.width,
                            {
                                onWidthChange: i
                            } = this.props;
                        i && i(t)
                    }, this._handleMeasureAvailableSpace = e => {
                        const {
                            onAvailableSpaceChange: t
                        } = this.props;
                        t && t(e.width)
                    }, this._processCustoms = (e, t = !1) => {
                        const {
                            isFake: i,
                            displayMode: a
                        } = this.props, {
                            tools: r
                        } = this.context, n = e => {
                            switch (e.type) {
                                case "Button":
                                    return (0, s.jsx)(r.Custom, { ...e.params,
                                        isFake: i
                                    });
                                case "TradingViewStyledButton":
                                    return (0, s.jsx)(r.CustomTradingViewStyledButton, { ...e.params,
                                        className: Me,
                                        displayMode: a
                                    });
                                case "Dropdown":
                                    return (0, s.jsx)(r.Dropdown, {
                                        displayMode: a,
                                        params: e.params
                                    });
                                default:
                                    return null
                            }
                        };
                        return e.map(e => (0, s.jsx)(w, {
                            removeSeparator: t,
                            children: n(e)
                        }, e.id))
                    }, this._fixLastGroup = (e, t, i) => {
                        if (t === i.length - 1 && a.isValidElement(e) && e.type === w) {
                            const t = void 0 !== this.context.tools.Publish && !this.props.readOnly;
                            return a.cloneElement(e, {
                                noRightDecoration: t
                            })
                        }
                        return e
                    }, this._handleDialogToolsChange = e => {
                        this.setState({
                            activeDialogToolsConfig: e
                        })
                    }, this._handleUpgradeOfferChange = e => {
                        this.setState({
                            hasUpgradeOffer: fe(e)
                        })
                    }, (0, he.validateRegistry)(t, {
                        tools: g.any.isRequired
                    }), this.state = {
                        isHovered: !1,
                        activeDialogToolsConfig: null,
                        hasUpgradeOffer: fe(t.tools.UpgradeOffer ? .value())
                    }
                }
            }

            function Ve(e) {
                return [e.findIndex(e => a.isValidElement(e) && !!e.key && -1 !== e.key.toString().indexOf("view-only-badge"))].filter(e => e >= 0).forEach(t => {
                    e = a.Children.map(e, (e, i) => {
                        if (a.isValidElement(e)) {
                            switch ([t - 1, t, t + 1].indexOf(i)) {
                                case 0:
                                    const t = {
                                        noRightDecoration: !0
                                    };
                                    e = a.cloneElement(e, t);
                                    break;
                                case 1:
                                    const i = {
                                        noLeftDecoration: !0,
                                        noRightDecoration: !0
                                    };
                                    e = a.cloneElement(e, i);
                                    break;
                                case 2:
                                    const s = {
                                        noLeftDecoration: !0
                                    };
                                    e = a.cloneElement(e, s)
                            }
                        }
                        return e
                    })
                }), e
            }
            je.contextType = Ne;
            var Be = i(722938),
                Pe = i(205060),
                We = i(81326),
                He = i(395953),
                ze = i(54842),
                Ue = i(274007);
            class Ke {
                destroy() {
                    this._linking.supportedResolutions.unsubscribe(this._fireSupportedIntervalsMayChange), this._linking.range.unsubscribe(this._fireSupportedIntervalsMayChange), this._linking.seconds.unsubscribe(this._fireSupportedIntervalsMayChange), this._linking.ticks.unsubscribe(this._fireSupportedIntervalsMayChange), this._linking.intraday.unsubscribe(this._fireSupportedIntervalsMayChange), this._linking.dataFrequencyResolution.unsubscribe(this._fireSupportedIntervalsMayChange)
                }
                getDefaultIntervals() {
                    return this._resolutionGetter ? this._resolutionGetter().map(Ue.normalizeIntervalString) : []
                }
                getCustomIntervals() {
                    return this._customIntervalsService.get()
                }
                add(e, t, i) {
                    if (!window.user.is_pro && i) return i(), null;
                    if (!this.isValidInterval(e, t)) return null;
                    const s = (0, Ue.normalizeIntervalString)(`${e}${t}`),
                        a = this.getCustomIntervals();
                    return this._isIntervalDefault(s) || a.includes(s) ? null : (this._customIntervalsService.set((0, ze.sortResolutions)([...a, s])), s)
                }
                remove(e) {
                    this._customIntervalsService.set(this.getCustomIntervals().filter(t => t !== e))
                }
                isValidInterval(e, t) {
                    return (0, He.isResolutionMultiplierValid)(`${e}${t}`)
                }
                isSupportedInterval(e) {
                    return (0, He.isAvailable)(e, this._linking)
                }
                supportedIntervalsMayChange() {
                    return this._supportedIntervalsMayChange
                }
                getOnChange() {
                    return this._customIntervalsService.getOnChange()
                }
                getPossibleIntervals() {
                    return (0, We.getIntervals)(this._linking.range.value())
                }
                getResolutionUtils() {
                    return {
                        getMaxResolutionValue: He.getMaxResolutionValue,
                        getTranslatedResolutionModel: ze.getTranslatedResolutionModel,
                        mergeResolutions: He.mergeResolutions,
                        sortResolutions: ze.sortResolutions
                    }
                }
                _isIntervalDefault(e) {
                    return this.getDefaultIntervals().includes(e)
                }
                constructor(e, t) {
                    this._customIntervalsService = Pe.customIntervalsServiceInstance, this._supportedIntervalsMayChange = new Be.Delegate, this._fireSupportedIntervalsMayChange = () => {
                        this._supportedIntervalsMayChange.fire()
                    }, this._resolutionGetter = () => [], this._linking = e, this._resolutionGetter = t, this._linking.supportedResolutions.subscribe(this._fireSupportedIntervalsMayChange), this._linking.range.subscribe(this._fireSupportedIntervalsMayChange), this._linking.seconds.subscribe(this._fireSupportedIntervalsMayChange), this._linking.ticks.subscribe(this._fireSupportedIntervalsMayChange), this._linking.intraday.subscribe(this._fireSupportedIntervalsMayChange), this._linking.dataFrequencyResolution.subscribe(this._fireSupportedIntervalsMayChange)
                }
            }
            var qe = i(960048),
                Ge = i(441035),
                Ye = i(742986),
                Je = i(829512),
                Xe = i(786516),
                Qe = i(613923),
                $e = i(837474),
                Ze = i(448232);
            const et = {
                [Qe.ResolutionKind.Ticks]: !1,
                [Qe.ResolutionKind.Seconds]: !1,
                [Qe.ResolutionKind.Minutes]: !1,
                [Qe.SpecialResolutionKind.Hours]: !1,
                [Qe.ResolutionKind.Days]: !1,
                [Qe.ResolutionKind.Range]: !1
            };
            class tt extends $e.CommonJsonStoreService {
                isAllowed(e) {
                    return Object.keys(et).includes(e)
                }
                constructor(e, t, i = et) {
                    super(e, t, "INTERVALS_MENU_VIEW_STATE_CHANGED", Ze.WorkspaceContainersSettingsKey.IntervalsMenuViewState, i)
                }
            }
            const it = {
                defaultsCollapsed: !1
            };
            class st extends $e.CommonJsonStoreService {
                constructor(e, t, i = it) {
                    super(e, t, "TEMPLATES_MENU_VIEW_STATE_CHANGED", Ze.WorkspaceContainersSettingsKey.TemplatesMenuViewState, i)
                }
            }
            const at = {
                tools: g.any.isRequired,
                isFundamental: g.any,
                chartApiInstance: g.any,
                availableTimeFrames: g.any,
                chartWidgetCollection: g.any,
                chartLayoutHost: g.any.isRequired,
                ungatedToolActivation: g.any.isRequired,
                windowMessageService: g.any,
                favoriteChartStylesService: g.any,
                favoriteIntervalsService: g.any,
                intervalService: g.any,
                linking: g.any.isRequired,
                recentStudyTemplatesService: g.any,
                studyTemplates: g.any,
                studyTemplatesBackend: g.any,
                layoutPersistence: g.any,
                layoutSharing: g.any,
                symbolSearchUI: g.any.isRequired,
                chartWidget: g.any,
                favoriteScriptsModel: g.any,
                javaStudiesProvider: g.any,
                intervalsMenuViewStateService: g.any,
                templatesMenuViewStateService: g.any,
                openGlobalSearch: g.any,
                snapshotUrl: g.any,
                tradingFeatureFlagsService: g.any,
                tradingUIControllerReplayFactory: g.any,
                tradingBrokerService: g.any,
                openReplayProperties: g.any,
                alertEditorService: g.any,
                supportDialogOpener: g.any,
                onSpeakYourMind: g.any,
                showInfoNotification: g.any,
                chartHintsServices: g.any.isRequired,
                chartDataExportDialogOpener: g.any.isRequired,
                activeChartCommands: g.any.isRequired,
                chartSettingsDialogOpener: g.any.isRequired,
                telegramShareDataProvider: g.any,
                detailsScannerClient: g.any
            };
            var rt = i(680958);
            const nt = "toolbar-xBDh6osz",
                ot = "isHidden-xBDh6osz",
                lt = "overflowWrap-xBDh6osz",
                ct = "customButton-xBDh6osz",
                dt = [],
                ut = [S.DisplayMode.Full, S.DisplayMode.Medium];
            class ht extends a.PureComponent {
                componentDidUpdate(e, t) {
                    const {
                        isVisible: i,
                        measureValid: s
                    } = this.state;
                    i !== t.isVisible && (m.emit("toggle_header", i), this._negotiateResizer()), s || this._setDisplayMode()
                }
                render() {
                    const {
                        resizerBridge: e,
                        allowedModes: t,
                        ...i
                    } = this.props, {
                        displayMode: r,
                        isVisible: o,
                        leftCustomElements: l,
                        rightCustomElements: c
                    } = this.state, d = {
                        features: this._features,
                        readOnly: this._readOnly,
                        isFake: !1,
                        saveLoadSyncEmitter: this._saveLoadSyncEmitter,
                        leftCustomElements: l,
                        rightCustomElements: c,
                        ...i
                    }, u = { ...d,
                        isFake: !0,
                        showScrollbarWhen: dt
                    }, v = (0, h.ensureDefined)(t), p = this.props.tools.PublishButtonManager || a.Fragment;
                    return (0, s.jsx)(he.RegistryProvider, {
                        value: this._registry,
                        validation: at,
                        children: (0, s.jsx)(p, {
                            children: (0, s.jsx)("div", {
                                className: n()(nt, {
                                    [ot]: !o
                                }),
                                onClick: this.props.onClick,
                                children: (0, s.jsxs)("div", {
                                    className: lt,
                                    children: [v.map(e => (0, s.jsx)(je, {
                                        displayMode: e,
                                        onWidthChange: this._panelWidthChangeHandlers[e],
                                        ...u
                                    }, e)), (0, s.jsx)(je, {
                                        showScrollbarWhen: this._showScrollbarWhen,
                                        displayMode: r,
                                        onAvailableSpaceChange: this._handleMeasure,
                                        ...d
                                    }, "live")]
                                })
                            })
                        })
                    })
                }
                addButton(e, t) {
                    if (!t.useTradingViewStyle) return this._addCustomHTMLButton(e, t.align);
                    this._addCustomTradingViewStyledButton(e, t)
                }
                removeButton(e) {
                    const {
                        leftCustomElements: t,
                        rightCustomElements: i
                    } = this.state;
                    if ((0, d.default)(e)) this._removeCustomElementToState(e);
                    else {
                        const s = t => "element" in t.params && t.params.element === e,
                            a = t.find(s) ? .id ? ? i.find(s) ? .id;
                        u(a) || this._removeCustomElementToState(a)
                    }
                }
                addDropdown(e, t) {
                    const {
                        leftCustomElements: i,
                        rightCustomElements: s
                    } = this.state, a = {
                        type: "Dropdown",
                        id: e,
                        params: t
                    };
                    "left" === t.align ? this.setState({
                        leftCustomElements: [...i, a]
                    }) : this.setState({
                        rightCustomElements: [...s, a]
                    })
                }
                updateDropdown(e, t) {
                    const i = t => "Dropdown" === t.type && t.id === e,
                        s = this.state.leftCustomElements.find(i) || this.state.rightCustomElements.find(i);
                    void 0 !== s && (s.params = { ...s.params,
                        ...t
                    }, this.setState({
                        leftCustomElements: this.state.leftCustomElements.slice(),
                        rightCustomElements: this.state.rightCustomElements.slice()
                    }))
                }
                removeDropdown(e) {
                    const t = t => "Dropdown" === t.type && t.id !== e,
                        i = this.state.leftCustomElements.filter(t),
                        s = this.state.rightCustomElements.filter(t);
                    this.setState({
                        leftCustomElements: i,
                        rightCustomElements: s
                    })
                }
                _negotiateResizer() {
                    this.props.resizerBridge.negotiateHeight(this.state.isVisible ? Je.HEADER_TOOLBAR_HEIGHT_EXPANDED : Je.HEADER_TOOLBAR_HEIGHT_COLLAPSED)
                }
                _setDisplayMode() {
                    const {
                        availableWidth: e
                    } = this.state, {
                        allowedModes: t
                    } = this.props, i = {
                        [S.DisplayMode.Full]: this._fullWidth,
                        [S.DisplayMode.Medium]: this._favoritesWidth,
                        [S.DisplayMode.Small]: this._collapseWidth
                    }, s = (0, h.ensureDefined)(t);
                    let a = s.map(e => i[e]).findIndex(t => e >= t); - 1 === a && (a = s.length - 1);
                    const r = s[a];
                    this.setState({
                        measureValid: !0,
                        displayMode: r
                    })
                }
                _addCustomHTMLButton(e, t = "left") {
                    const i = new v.WatchedValue(0),
                        s = (0, rt.parseHtmlElement)(`<div class="apply-common-tooltip ${ct}">`),
                        a = {
                            type: "Button",
                            id: e,
                            params: {
                                key: Number(new Date),
                                element: s,
                                width: i
                            }
                        };
                    return this._addCustomElementToState(t, a), s
                }
                _addCustomTradingViewStyledButton(e, t) {
                    const i = {
                        type: "TradingViewStyledButton",
                        id: e,
                        params: {
                            key: Number(new Date),
                            text: t.text,
                            title: t.title,
                            onClick: t.onClick
                        }
                    };
                    this._addCustomElementToState(t.align, i)
                }
                _addCustomElementToState(e, t) {
                    const {
                        leftCustomElements: i,
                        rightCustomElements: s
                    } = this.state;
                    "left" === e ? this.setState({
                        leftCustomElements: [...i, t]
                    }) : this.setState({
                        rightCustomElements: [...s, t]
                    })
                }
                _removeCustomElementToState(e) {
                    this.setState({
                        leftCustomElements: this.state.leftCustomElements.filter(t => t.id !== e),
                        rightCustomElements: this.state.rightCustomElements.filter(t => t.id !== e)
                    })
                }
                constructor(e) {
                    super(e), this._saveLoadSyncEmitter = new(l()), this._handleFullWidthChange = e => {
                        this._fullWidth = e, this.setState({
                            measureValid: !1
                        })
                    }, this._handleFavoritesWidthChange = e => {
                        this._favoritesWidth = e, this.setState({
                            measureValid: !1
                        })
                    }, this._handleCollapseWidthChange = e => {
                        this._collapseWidth = e, this.setState({
                            measureValid: !1
                        })
                    }, this._handleMeasure = e => {
                        this.setState({
                            availableWidth: e,
                            measureValid: !1
                        })
                    };
                    const {
                        tools: t,
                        windowMessageService: i,
                        chartWidgetCollection: s,
                        chartLayoutHost: a,
                        ungatedToolActivation: r,
                        chartApiInstance: n,
                        availableTimeFrames: o,
                        isFundamental: d,
                        favoriteIntervalsService: u,
                        favoriteChartStylesService: v,
                        recentStudyTemplatesService: m,
                        studyTemplates: g,
                        studyTemplatesBackend: b,
                        javaStudiesProvider: y,
                        layoutPersistence: f,
                        layoutSharing: _,
                        symbolSearchUI: C,
                        snapshotUrl: T,
                        openGlobalSearch: E,
                        alertEditorService: D
                    } = e;
                    this._showScrollbarWhen = (0, h.ensureDefined)(e.allowedModes).slice(-1), this.resizerBridge = e.resizerBridge, this._panelWidthChangeHandlers = {
                        [S.DisplayMode.Full]: this._handleFullWidthChange,
                        [S.DisplayMode.Medium]: this._handleFavoritesWidthChange,
                        [S.DisplayMode.Small]: this._handleCollapseWidthChange
                    }, this._favoriteChartStylesService = v, this._favoriteIntervalsService = u, this._intervalsMenuViewStateService = new tt(qe.TVXWindowEvents, Ge), this._intervalService = new Ke(Ye.linking, n.defaultResolutions), this._templatesMenuVuewStateService = new st(qe.TVXWindowEvents, Ge), this._registry = {
                        tools: t,
                        isFundamental: d,
                        chartWidgetCollection: s,
                        chartLayoutHost: a,
                        ungatedToolActivation: r,
                        windowMessageService: i,
                        chartApiInstance: n,
                        availableTimeFrames: o,
                        recentStudyTemplatesService: m,
                        studyTemplates: g,
                        studyTemplatesBackend: b,
                        javaStudiesProvider: y,
                        layoutPersistence: f,
                        layoutSharing: _,
                        symbolSearchUI: C,
                        intervalsMenuViewStateService: this._intervalsMenuViewStateService,
                        favoriteChartStylesService: this._favoriteChartStylesService,
                        favoriteIntervalsService: this._favoriteIntervalsService,
                        intervalService: this._intervalService,
                        linking: Ye.linking,
                        chartWidget: s.activeChartWidget.value(),
                        favoriteScriptsModel: Xe.FavoriteScriptsModel.getInstance(),
                        templatesMenuViewStateService: this._templatesMenuVuewStateService,
                        snapshotUrl: T,
                        openGlobalSearch: E,
                        tradingFeatureFlagsService: e.tradingFeatureFlagsService,
                        tradingUIControllerReplayFactory: e.tradingUIControllerReplayFactory,
                        tradingBrokerService: e.tradingBrokerService,
                        supportDialogOpener: e.supportDialogOpener,
                        onSpeakYourMind: e.onSpeakYourMind,
                        showInfoNotification: e.showInfoNotification,
                        chartHintsServices: e.chartHintsServices,
                        openReplayProperties: e.openReplayProperties,
                        alertEditorService: D,
                        chartDataExportDialogOpener: e.chartDataExportDialogOpener,
                        activeChartCommands: e.activeChartCommands,
                        chartSettingsDialogOpener: e.chartSettingsDialogOpener,
                        telegramShareDataProvider: e.telegramShareDataProvider,
                        detailsScannerClient: e.detailsScannerClient
                    }, this.state = {
                        isVisible: !0,
                        availableWidth: 0,
                        displayMode: S.DisplayMode.Full,
                        measureValid: !1,
                        leftCustomElements: [],
                        rightCustomElements: []
                    }, this._readOnly = s.readOnly(), this._features = {
                        allowFavoriting: (0, p.isFeaturesetEnabled)("items_favoriting"),
                        showIdeasButton: Boolean(this.props.ideas),
                        showLaunchInPopupButton: Boolean(this.props.popupButton),
                        allowSymbolSearchSpread: (0, p.isFeaturesetEnabled)("header_symbol_search") && !0,
                        allowToolbarHiding: (0, p.isFeaturesetEnabled)("collapsible_header"),
                        showCopyLayoutButton: this.props.showCopyLayoutButton ? ? !0
                    }, this._setDisplayMode = (0, c.default)(this._setDisplayMode, 100), this._negotiateResizer()
                }
            }
            ht.defaultProps = {
                allowedModes: ut
            }
        },
        829512(e, t, i) {
            "use strict";
            i.d(t, {
                HEADER_TOOLBAR_HEIGHT_COLLAPSED: () => a,
                HEADER_TOOLBAR_HEIGHT_EXPANDED: () => s
            });
            const s = parseInt("38px"),
                a = 3
        },
        102793(e, t, i) {
            "use strict";
            i.d(t, {
                RegistryProvider: () => c,
                registryContextType: () => u,
                useRegistry: () => d,
                validateRegistry: () => l
            });
            var s = i(413274),
                a = i(779474),
                r = i(221896),
                n = i.n(r);
            const o = a.createContext({});

            function l(e, t) {
                n().checkPropTypes(t, e, "context", "RegistryContext")
            }

            function c(e) {
                const {
                    validation: t,
                    value: i
                } = e;
                return l(i, t), (0, s.jsx)(o.Provider, {
                    value: i,
                    children: e.children
                })
            }

            function d(e) {
                const t = (0, a.useContext)(o);
                return l(t, e), t
            }

            function u() {
                return o
            }
        },
        835045(e, t, i) {
            "use strict";
            i.d(t, {
                ToolbarDivider: () => c
            });
            var s = i(413274),
                a = (i(779474), i(914487)),
                r = i.n(a),
                n = i(426669),
                o = i(825055);
            const l = "divider-PvBRnub9";

            function c(e) {
                const {
                    className: t,
                    orientation: i,
                    fitContent: a
                } = e;
                return (0, s.jsx)(n.Divider, {
                    className: r()(l, t),
                    type: o.DividerType.Primary,
                    size: o.DividerSize.XSmall,
                    orientation: i,
                    fitContent: a
                })
            }
        },
        357097(e, t, i) {
            "use strict";
            i.d(t, {
                Toolbar: () => h
            });
            var s = i(413274),
                a = i(779474),
                r = i(826408),
                n = i(696896),
                o = i(375349),
                l = i(653868),
                c = i(706360),
                d = i(668806),
                u = i(823034);
            const h = (0, a.forwardRef)(function(e, t) {
                const {
                    onKeyDown: i,
                    orientation: h,
                    blurOnEscKeydown: v = !0,
                    blurOnClick: p = !0,
                    ...m
                } = e, S = (0, d.useFunctionalRefObject)(t);
                return (0, a.useLayoutEffect)(() => {
                    const e = (0, r.ensureNotNull)(S.current),
                        t = () => {
                            const t = (0, l.queryTabbableElements)(e).sort(l.navigationOrderComparator);
                            if (0 === t.length) {
                                const [t] = (0, l.queryFocusableElements)(e).sort(l.navigationOrderComparator);
                                if (void 0 === t) return;
                                (0, c.becomeMainElement)(t)
                            }
                            if (t.length > 1) {
                                const [, ...e] = t;
                                for (const t of e)(0, c.becomeSecondaryElement)(t)
                            }
                        };
                    return window.addEventListener("keyboard-navigation-activation", t), () => window.removeEventListener("keyboard-navigation-activation", t)
                }, []), (0, s.jsx)("div", { ...u.MouseClickAutoBlurHandler.attributes(p),
                    ...m,
                    role: "toolbar",
                    "aria-orientation": h,
                    ref: S,
                    onKeyDown: (0, n.createSafeMulticastEventHandler)(function(e) {
                        if (e.defaultPrevented) return;
                        if (!(document.activeElement instanceof HTMLElement)) return;
                        const t = (0, o.hashFromEvent)(e);
                        if (v && 27 === t) return e.preventDefault(), void document.activeElement.blur();
                        if ("vertical" !== h && 37 !== t && 39 !== t) return;
                        if ("vertical" === h && 38 !== t && 40 !== t) return;
                        const i = e.currentTarget,
                            s = (0, l.queryFocusableElements)(i).sort(l.navigationOrderComparator);
                        if (0 === s.length) return;
                        const a = s.indexOf(document.activeElement);
                        if (-1 === a) return;
                        e.preventDefault();
                        const r = () => {
                                const e = (a + s.length - 1) % s.length;
                                (0, c.becomeSecondaryElement)(s[a]), (0, c.becomeMainElement)(s[e]), s[e].focus()
                            },
                            n = () => {
                                const e = (a + s.length + 1) % s.length;
                                (0, c.becomeSecondaryElement)(s[a]), (0, c.becomeMainElement)(s[e]), s[e].focus()
                            };
                        switch ((0, l.mapKeyCodeToDirection)(t)) {
                            case l.NavigationDirection.InlinePrev:
                                "vertical" !== h && r();
                                break;
                            case l.NavigationDirection.InlineNext:
                                "vertical" !== h && n();
                                break;
                            case l.NavigationDirection.BlockPrev:
                                "vertical" === h && r();
                                break;
                            case l.NavigationDirection.BlockNext:
                                "vertical" === h && n()
                        }
                    }, i),
                    "data-tooltip-show-on-focus": "true"
                })
            })
        },
        685980(e, t, i) {
            "use strict";
            i.d(t, {
                FragmentMap: () => a
            });
            var s = i(779474);

            function a(e) {
                if (e.map) {
                    return s.Children.toArray(e.children).map(e.map)
                }
                return e.children
            }
        },
        921261(e, t, i) {
            "use strict";
            i.d(t, {
                useIsomorphicLayoutEffect: () => a
            });
            var s = i(779474);

            function a(e, t) {
                ("undefined" == typeof window ? s.useEffect : s.useLayoutEffect)(e, t)
            }
        },
        706360(e, t, i) {
            "use strict";
            i.d(t, {
                RovingTabindexEvent: () => s,
                becomeMainElement: () => a,
                becomeSecondaryElement: () => r
            });
            var s = function(e) {
                return e.MainElement = "roving-tabindex:main-element", e.SecondaryElement = "roving-tabindex:secondary-element", e
            }({});

            function a(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:main-element"))
            }

            function r(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:secondary-element"))
            }
        },
        653868(e, t, i) {
            "use strict";
            i.d(t, {
                NavigationDirection: () => c,
                mapKeyCodeToDirection: () => d,
                navigationOrderComparator: () => r,
                queryFocusableElements: () => o,
                queryTabbableElements: () => n,
                updateTabIndexes: () => l
            });
            var s = i(965735),
                a = i(342126);

            function r(e, t) {
                return e === t ? 0 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            }

            function n(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([tabindex="-1"])')).filter((0, a.createScopedVisibleElementFilter)(e))
            }

            function o(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([aria-disabled=""]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([aria-disabled=""])')).filter((0, a.createScopedVisibleElementFilter)(e))
            }

            function l() {
                window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                    bubbles: !0
                }))
            }
            var c = function(e) {
                return e.BlockPrev = "blockPrev", e.BlockNext = "blockNext", e.InlinePrev = "inlinePrev", e.InlineNext = "inlineNext", e
            }({});

            function d(e) {
                const t = (0, s.isRtl)();
                switch (e) {
                    case 38:
                        return "blockPrev";
                    case 40:
                        return "blockNext";
                    case 37:
                        return t ? "inlineNext" : "inlinePrev";
                    case 39:
                        return t ? "inlinePrev" : "inlineNext";
                    default:
                        return null
                }
            }
        },
        14115(e, t, i) {
            "use strict";
            i.d(t, {
                Measure: () => a
            });
            i(779474);
            var s = i(814224);

            function a(e) {
                const {
                    children: t,
                    onResize: i
                } = e;
                return t((0, s.useResizeObserver)(i || (() => {}), [null === i]))
            }
        },
        426669(e, t, i) {
            "use strict";
            i.d(t, {
                Divider: () => l
            });
            var s = i(413274),
                a = (i(779474), i(914487)),
                r = i.n(a),
                n = i(825055);
            const o = {
                divider: "divider-CoA2d5C7",
                "orientation-horizontal": "orientation-horizontal-CoA2d5C7",
                "orientation-vertical": "orientation-vertical-CoA2d5C7",
                "fit-content": "fit-content-CoA2d5C7",
                "size-xsmall": "size-xsmall-CoA2d5C7",
                "size-small": "size-small-CoA2d5C7",
                "size-medium": "size-medium-CoA2d5C7",
                "size-large": "size-large-CoA2d5C7",
                "size-xlarge": "size-xlarge-CoA2d5C7",
                "size-xxlarge": "size-xxlarge-CoA2d5C7",
                "type-primary": "type-primary-CoA2d5C7",
                "type-secondary": "type-secondary-CoA2d5C7"
            };

            function l(e) {
                const {
                    className: t,
                    type: i = n.DividerType.Secondary,
                    size: a = n.DividerSize.Small,
                    orientation: l = n.DividerOrientation.Horizontal,
                    fitContent: c = !1
                } = e, d = r()(t, o.divider, o[`size-${a}`], o[`type-${i}`], o[`orientation-${l}`], c && o["fit-content"]);
                return (0, s.jsx)("hr", {
                    className: d,
                    "aria-orientation": l
                })
            }
        },
        825055(e, t, i) {
            "use strict";
            i.d(t, {
                DividerOrientation: () => r,
                DividerSize: () => s,
                DividerType: () => a
            });
            var s = function(e) {
                    return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e
                }({}),
                a = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e
                }({}),
                r = function(e) {
                    return e.Horizontal = "horizontal", e.Vertical = "vertical", e
                }({})
        },
        668806(e, t, i) {
            "use strict";
            i.d(t, {
                useFunctionalRefObject: () => r
            });
            var s = i(779474),
                a = i(921261);

            function r(e) {
                const t = (0, s.useMemo)(() => function(e) {
                        const t = i => {
                            e(i), t.current = i
                        };
                        return t.current = null, t
                    }(e => {
                        o.current(e)
                    }), []),
                    i = (0, s.useRef)(null),
                    r = t => {
                        if (null === t) return n(i.current, t), void(i.current = null);
                        i.current !== e && (i.current = e, n(i.current, t))
                    },
                    o = (0, s.useRef)(r);
                return o.current = r, (0, a.useIsomorphicLayoutEffect)(() => {
                    if (null !== t.current) return o.current(t.current), () => o.current(null)
                }, [e]), t
            }

            function n(e, t) {
                null !== e && ("function" == typeof e ? e(t) : e.current = t)
            }
        },
        802603(e, t, i) {
            "use strict";
            i.d(t, {
                hoverMouseEventFilter: () => n,
                useAccurateHover: () => o,
                useHover: () => a,
                useHoverDeprecated: () => r
            });
            var s = i(779474);

            function a() {
                const [e, t] = (0, s.useState)(!1);
                return [e, {
                    onMouseEnter: function(e) {
                        t(!0)
                    },
                    onMouseLeave: function(e) {
                        t(!1)
                    }
                }]
            }

            function r() {
                const [e, t] = (0, s.useState)(!1);
                return [e, {
                    onMouseOver: function(e) {
                        n(e) && t(!0)
                    },
                    onMouseOut: function(e) {
                        n(e) && t(!1)
                    }
                }]
            }

            function n(e) {
                return !e.currentTarget.contains(e.relatedTarget)
            }

            function o(e) {
                const [t, i] = (0, s.useState)(!1);
                return (0, s.useEffect)(() => {
                    const t = t => {
                        if (null === e.current) return;
                        const s = e.current.contains(t.target);
                        i(s)
                    };
                    return document.addEventListener("mouseover", t), () => document.removeEventListener("mouseover", t)
                }, []), t
            }
        },
        814224(e, t, i) {
            "use strict";
            i.d(t, {
                useResizeObserver: () => n
            });
            var s = i(779474),
                a = i(921261),
                r = i(668806);

            function n(e, t = []) {
                const {
                    callback: i,
                    ref: n = null
                } = function(e) {
                    return "function" == typeof e ? {
                        callback: e
                    } : e
                }(e), o = (0, s.useRef)(null), l = (0, s.useRef)(i);
                l.current = i;
                const c = (0, r.useFunctionalRefObject)(n),
                    d = (0, s.useCallback)(e => {
                        c(e), null !== o.current && (o.current.disconnect(), null !== e && o.current.observe(e))
                    }, [c, o]);
                return (0, a.useIsomorphicLayoutEffect)(() => (o.current = new ResizeObserver((e, t) => {
                    l.current(e, t)
                }), c.current && d(c.current), () => {
                    o.current ? .disconnect()
                }), [c, ...t]), d
            }
        },
        867481(e, t, i) {
            "use strict";
            i.d(t, {
                Icon: () => a
            });
            var s = i(413274);
            const a = i(779474).forwardRef((e, t) => {
                const {
                    icon: i = "",
                    title: a,
                    ariaLabel: r,
                    ariaLabelledby: n,
                    ariaHidden: o,
                    ...l
                } = e, c = !!(a || r || n);
                return (0, s.jsx)("span", {
                    role: "img",
                    ...l,
                    ref: t,
                    "aria-label": r,
                    "aria-labelledby": n,
                    "aria-hidden": o || !c,
                    title: a,
                    dangerouslySetInnerHTML: {
                        __html: i
                    }
                })
            })
        },
        153662(e, t, i) {
            "use strict";
            i.d(t, {
                DEFAULT_PILL_BLINKING_STATE: () => d,
                DEFAULT_PILL_SHAPE: () => o,
                DEFAULT_PILL_SIZE: () => c,
                DEFAULT_PILL_TYPE: () => l,
                PillBlinkingState: () => r,
                PillShape: () => n,
                PillSize: () => a,
                PillType: () => s
            });
            var s = function(e) {
                    return e.Primary = "primary", e.Secondary = "secondary", e.Tertiary = "tertiary", e.Quarterly = "quarterly", e.Ghost = "ghost", e
                }({}),
                a = function(e) {
                    return e.Medium = "medium", e.Small = "small", e.XSmall = "xsmall", e
                }({}),
                r = function(e) {
                    return e.Blinking = "blinking", e.Highlighting = "highlighting", e.NotBlinking = "notBlinking",
                        e
                }({}),
                n = function(e) {
                    return e.Square = "square", e.Round = "round", e
                }({});
            const o = "square",
                l = "secondary",
                c = "small",
                d = "notBlinking"
        },
        696896(e, t, i) {
            "use strict";

            function s(...e) {
                return t => {
                    for (const i of e) void 0 !== i && i(t)
                }
            }
            i.d(t, {
                createSafeMulticastEventHandler: () => s
            })
        },
        824158(e, t, i) {
            "use strict";
            i.d(t, {
                SettingsKey: () => s
            });
            var s = function(e) {
                return e.CustomIntervals = "IntervalWidget.intervals", e.FavoriteIntervals = "IntervalWidget.quicks", e.FavoriteChartStyles = "StyleWidget.quicks", e.LoadChartDialogViewState = "loadChartDialog.viewState", e.ManageAccessDialogViewState = "ManageAccessDialog.viewState", e.StudyMarketFavourites = "studyMarket.favorites", e.RecentlyUsedEmojis = "RecentlyUsedEmojis", e.AllowExtendTimeScale = "showAddSymbolDialog.extendCheckboxState", e.MovedObjectTreeWidget = "hint.movedObjectTreeWidget", e.FestiveRecapBannerClosed = "festive_recap_banner_closed", e.EarningsCalendarMarket = "ecalendar.market", e.ChartEventsStandaloneCountriesProperties = "chartevents-countries-standalone", e.EditChartModelInterval = "editchart.model.interval", e.EditChartModelStyle = "editchart.model.style", e.EditChartModelSymbol = "editchart.model.symbol", e.EconomicCalendarTab = "economicCalendar.tab", e.ScreenerWidgetStandaloneTypeLastUsed = "screener.widget.standalone_type_last_used", e.SelectedChatTab = "chat.tab", e.SelectedIdeaFeedTab = "ideaFeed.tab", e.CouponDiscountField = "payment.couponDiscountField", e.ChristmasGreetingCount = "landing.christmasGreetingCount", e.ScreenerDialogWidth = "screener.dialog.width", e.CommunityFeedCurtainDialogWidth = "communityFeedCurtain.dialog.width", e.CommunityRestrictedMindPublishedHint = "hint.communityRestrictedMindPublished", e.OptionsBuilderDialogWidth = "optionsBuilder.dialog.width", e.NewsFlowDialogWidth = "newsFlow.dialog.width", e.NotificationDialogWidth = "notification.dialog.width", e.SwitchToCryptoScreenerFromCryptoPairs = "screener.switchToCryptoScreenerFromCryptoPairs", e.NewsHasEnabledAlerts = "News.hasEnabledAlerts", e.NewsFlowSyncWithChart = "newsFlow.syncWithChart", e.NewsSymbolOverviewPreferredTab = "News.symbolOverview.preferredTab", e.FundamentalGraphsDialogWidth = "fundamentalGraphs.dialog.width", e.TradeButtonMovedToHeaderToolbarHint = "hint.tradeButtonMovedToHeaderToolbar", e
            }({})
        },
        994178(e, t, i) {
            "use strict";
            var s = i(967121);

            function a() {}

            function r() {}
            r.resetWarningCache = a, e.exports = function() {
                function e(e, t, i, a, r, n) {
                    if (n !== s) {
                        var o = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
                        throw o.name = "Invariant Violation", o
                    }
                }

                function t() {
                    return e
                }
                e.isRequired = e;
                var i = {
                    array: e,
                    bool: e,
                    func: e,
                    number: e,
                    object: e,
                    string: e,
                    symbol: e,
                    any: e,
                    arrayOf: t,
                    element: e,
                    elementType: e,
                    instanceOf: t,
                    node: e,
                    objectOf: t,
                    oneOf: t,
                    oneOfType: t,
                    shape: t,
                    exact: t,
                    checkPropTypes: r,
                    resetWarningCache: a
                };
                return i.PropTypes = i, i
            }
        },
        221896(e, t, i) {
            e.exports = i(994178)()
        },
        967121(e) {
            "use strict";
            e.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
        },
        214041(e, t, i) {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = i(591951)
        },
        391890(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 10" width="20" height="10"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M2 1l8 8 8-8"/></svg>'
        },
        716918(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M4.56 14a10.05 10.05 0 00.52.91c.41.69 1.04 1.6 1.85 2.5C8.58 19.25 10.95 21 14 21c3.05 0 5.42-1.76 7.07-3.58A17.18 17.18 0 0023.44 14a9.47 9.47 0 00-.52-.91c-.41-.69-1.04-1.6-1.85-2.5C19.42 8.75 17.05 7 14 7c-3.05 0-5.42 1.76-7.07 3.58A17.18 17.18 0 004.56 14zM24 14l.45-.21-.01-.03a7.03 7.03 0 00-.16-.32c-.11-.2-.28-.51-.5-.87-.44-.72-1.1-1.69-1.97-2.65C20.08 7.99 17.45 6 14 6c-3.45 0-6.08 2-7.8 3.92a18.18 18.18 0 00-2.64 3.84v.02h-.01L4 14l-.45-.21-.1.21.1.21L4 14l-.45.21.01.03a5.85 5.85 0 00.16.32c.11.2.28.51.5.87.44.72 1.1 1.69 1.97 2.65C7.92 20.01 10.55 22 14 22c3.45 0 6.08-2 7.8-3.92a18.18 18.18 0 002.64-3.84v-.02h.01L24 14zm0 0l.45.21.1-.21-.1-.21L24 14zm-10-3a3 3 0 100 6 3 3 0 000-6zm-4 3a4 4 0 118 0 4 4 0 01-8 0z"/></svg>'
        }
    }
]);