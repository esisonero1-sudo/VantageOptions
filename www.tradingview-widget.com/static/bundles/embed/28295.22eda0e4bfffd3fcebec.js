"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [28295], {
        929035(e, t, n) {
            n.d(t, {
                getQuoteSessionInstance: () => l
            });
            var r = n(840107),
                i = n(489823),
                o = n(102352),
                s = n(48580),
                a = n(252451);
            (0, s.getLogger)("QuoteSessionManager");
            const c = {};

            function l(e = "full") {
                return c[e] || function(e = "full", t) {
                    c[e] = t
                }(e, new r.QuoteSessionMultiplexer({
                    name: e,
                    api: (0, a.getChartApi)(),
                    fields: u[e],
                    fastNewSymbolsDelayMs: 50,
                    extensions: {
                        formatter: e => new _(e).formatter,
                        snapshot: e => new d(e).snapshot
                    }
                })), c[e]
            }
            const u = {
                simple: ["base-currency-logoid", "logo", "ch", "chp", "currency-logoid", "currency_code", "currency_id", "base_currency_id", "current_session", "description", "exchange", "format", "fractional", "is_tradable", "language", "local_description", "listed_exchange", "logoid", "lp", "lp_time", "minmov", "minmove2", "original_name", "pricescale", "pro_name", "short_name", "type", "typespecs", "update_mode", "volume", "variable_tick_size", "value_unit_id", "unit_id", "measure"]
            };
            u.simpleDetailed = [...u.simple, "ask", "bid", "fundamentals", "high_price", "is_tradable", "low_price", "open_price", "prev_close_price", "rch", "rchp", "rtc", "rtc_time", "status", "basic_eps_net_income", "beta_1_year", "earnings_per_share_basic_ttm", "industry", "market_cap_basic", "price_earnings_ttm", "sector", "volume", "dividends_yield", "timezone"], u.full = [], u.watchlist = [...u.simple, "rchp", "nchp", "rtc", "country_code", "provider_id", "dividends_availability", "financials_availability", "earnings_availability", "sector"], u.portfolio = ["pro_name", "short_name", "exchange", "listed_exchange", "description", "local_description", "language", "sector", "type", "typespecs", "industry", "currency_code", "currency_id", "ch", "chp", "logo", "logoid", "currency-logoid", "base-currency-logoid", "earnings_per_share_forecast_next_fq", "earnings_release_next_date", "earnings_release_date", "earnings_per_share_fq", "lp", "fractional", "minmov", "minmove2", "pricescale", "volume", "average_volume", "market_cap_calc", "market_cap_basic", "total_revenue", "earnings_per_share_basic_ttm", "price_earnings_ttm", "beta_1_year", "dps_common_stock_prim_issue_fy", "dividends_yield", "fundamental_currency_code", "rates_mc", "rates_fy", "rates_ttm", "format", "value_unit_id", "unit_id", "measure"], u.portfolioHoldings = ["pro_name", "short_name", "description", "exchange", "listed_exchange", "type", "typespecs", "sector", "currency_code", "value_unit_id", "unit_id", "measure", "fundamental_currency_code", "lp", "ch", "chp", "fractional", "minmov", "minmove2", "pricescale", "format", "volume", "average_volume", "market_cap_calc", "market_cap_basic", "total_revenue", "earnings_per_share_basic_ttm", "price_earnings_ttm", "beta_1_year", "dps_common_stock_prim_issue_fy", "dividends_yield"], u.notes = ["short_name", "pro_name", "logoid", "currency-logoid", "base-currency-logoid", "logo", "symbol-primaryname", "type", "typespecs"], u.estimates = ["fundamental_data", "type", "typespecs", "earnings_per_share_forecast_next_symbol_currency_fq", "earnings_release_next_aligned_date", "earnings_release_next_calendar_date", "earnings_release_next_date"],
                u.economic = ["reference-last-period", "lp", "currency_code", "value_unit_id", "unit_id", "measure"], u.options = ["ask", "bid", "lp", "volume", "oi", "pricescale"];
            class _ {
                constructor(e) {
                    this._formatterValuesCache = {}, this._waitingForFormatters = {}, this.formatter = (e, t) => {
                        if (this._waitingForFormatters[e]) return this._waitingForFormatters[e];

                        function n(e) {
                            const n = t && !e.fractional ? 1 : e.minmov;
                            return new i.PriceFormatter({
                                priceScale: e.pricescale,
                                minMove: n,
                                fractional: e.fractional,
                                minMove2: e.minmove2
                            })
                        }
                        const r = new Promise((t, r) => {
                            if (this._formatterValuesCache[e]) t(n(this._formatterValuesCache[e]));
                            else {
                                const i = (0, o.guid)();
                                this._multiplexer.subscribe(i, [e], o => {
                                    "error" === o.status && (this._waitingForFormatters[e] = null, r("Quotes snapshot is not received")),
                                        function(e) {
                                            return e && null != e.pricescale && null != e.minmov
                                        }(o.values) && (this._waitingForFormatters[e] = null, this._formatterValuesCache[e] = o.values, t(n(o.values)), this._multiplexer.unsubscribe(i, e))
                                })
                            }
                        });
                        return this._waitingForFormatters[e] = r, r
                    }, this._multiplexer = e
                }
            }
            class d {
                constructor(e) {
                    this._snapshotValuesCache = {}, this._waitingForSnapshot = {}, this.snapshot = e => {
                        if (this._waitingForSnapshot[e]) return this._waitingForSnapshot[e];
                        const t = new Promise((t, n) => {
                            if (this._snapshotValuesCache[e]) t(this._snapshotValuesCache[e]);
                            else {
                                const r = (0, o.guid)();
                                this._multiplexer.subscribe(r, [e], i => {
                                    "error" === i.status && (this._waitingForSnapshot[e] = null, n("Quotes snapshot is not received"));
                                    const o = i.values;
                                    o && o.minmov && o.pricescale && o.description && (this._waitingForSnapshot[e] = null, this._snapshotValuesCache[e] = o, t(o), this._multiplexer.unsubscribe(r, e))
                                })
                            }
                        });
                        return this._waitingForSnapshot[e] = t, t
                    }, this._multiplexer = e
                }
            }
            "undefined" != typeof window && (window.getQuoteSessionInstance = l)
        },
        976176(e, t, n) {
            n.d(t, {
                getWidgetSheriffActions: () => _
            });
            var r = n(48580),
                i = n(76475),
                o = n(741088);
            const s = new Set([o.KnownAction.Expand, o.KnownAction.LargeTradeLogo]),
                a = window.WIDGET_SHERIFF_HOST || "https://widget-sheriff.xstaging-widget.tv",
                c = (0, r.getLogger)("WidgetSheriff.Widget");
            let l = null;

            function u() {
                return null === l && (l = async function() {
                    const e = function() {
                        if (document.location.ancestorOrigins && document.location.ancestorOrigins.length) return document.location.ancestorOrigins[document.location.ancestorOrigins.length - 1];
                        try {
                            return new URL(document.referrer).origin
                        } catch (e) {
                            return document.location.origin || null
                        }
                    }();
                    if (null === e) return c.logWarn("ancestorOrigin is undefined"), Promise.resolve([]);
                    const t = new URL("/sheriff/api/v1/rules/search", a);
                    t.searchParams.append("origin", e);
                    const n = await (0, i.fetch)(t.toJSON()).then(e => {
                        if (!e.ok) throw new Error("Guard request error occured");
                        return 204 === e.status ? Promise.resolve({
                            actions: []
                        }) : e.json()
                    }).catch(e => (c.logWarn(e.message), Promise.resolve({
                        actions: []
                    })));
                    return n ? .actions ? ? []
                }()), l
            }
            async function _() {
                return (await u()).filter(e => s.has(e))
            }
        },
        639081(e, t, n) {
            n.d(t, {
                numberToStringWithLeadingZero: () => i
            });
            var r = n(478243);

            function i(e, t) {
                if (!(0, r.isNumber)(e)) return "n/a";
                if (!(0, r.isInteger)(t)) throw new TypeError("invalid length");
                if (t < 0 || t > 24) throw new TypeError("invalid length");
                if (0 === t) return e.toString();
                return ("00000000000000000000" + e.toString()).slice(-t)
            }
        },
        48580(e, t, n) {
            n.d(t, {
                getLogHistory: () => p,
                getLogger: () => h,
                getRawLogHistory: () => d,
                isHighRateEnabled: () => _
            });
            let r = 0;
            const i = [];
            let o = null,
                s = null,
                a = null,
                c = null,
                l = 2,
                u = !1;

            function _() {
                return u
            }

            function d(e, t) {
                let n = i.reduce((e, t) => e.concat(t), []);
                return n.sort((e, t) => e.id - t.id), void 0 !== t && (n = n.filter(e => e.subSystemId === t)), "number" == typeof e && (n = n.slice(-e)), n
            }

            function m(e) {
                return new Date(e.timestamp).toISOString() + ":" + e.subSystemId + ":" + e.message.replace(/"/g, "'")
            }
            const p = (e, t) => function(e, t) {
                let n, r = 0,
                    i = 0;
                for (n = e.length - 1; n >= 1 && (r += 8 * (1 + encodeURIComponent(e[n]).length), !(n - 1 > 0 && (i = 8 * (1 + encodeURIComponent(e[n - 1]).length), r + i > t))); n--);
                return e.slice(n)
            }(d(e, t).map(m), 75497472);

            function g(e, t, n, i, u) {
                if (t === s && i.id === a) return;
                const d = new Date;
                if (e <= 4 && function(e, t, n, i, o, s) {
                        "function" == typeof structuredClone && (t = structuredClone(t)), t = t.slice(0, s ? ? 1e3);
                        const a = {
                            id: r,
                            message: t,
                            subSystemId: i,
                            timestamp: Number(e)
                        };
                        r += 1, n.push(a), void 0 !== o && n.length > o && n.splice(0, 1)
                    }(d, t, n, i.id, i.maxCount, u), e <= l && (!i.highRate || _()) && (!o || i.id.match(o))) {
                    const n = d.toISOString() + ":" + i.id + ":" + t;
                    switch (e) {
                        case 5:
                            console.debug(n);
                            break;
                        case 3:
                        case 4:
                            i.color ? console.log("%c" + n, "color: " + i.color) : console.log(n);
                            break;
                        case 2:
                            console.warn(n);
                            break;
                        case 1:
                            console.error(n)
                    }
                    s = t, a = i.id, null !== c && clearTimeout(c), c = setTimeout(() => {
                        s = null, a = null, c = null
                    }, 1e3)
                }
            }

            function h(e, t = {}) {
                const n = [];
                i.push(n);
                const r = Object.assign(t, {
                    id: e
                });

                function o(e) {
                    return (t, i) => g(e, String(t), n, r, i)
                }
                return {
                    logDebug: o(5),
                    logError: o(1),
                    logInfo: o(3),
                    logNormal: o(4),
                    logWarn: o(2)
                }
            }
        },
        77564(e, t, n) {
            function r(e) {
                const t = function(e) {
                    if (void 0 === e) return null;
                    const t = e.match(/(delayed_streaming)_(\d+)/);
                    return null === t ? null : {
                        mode: t[1],
                        interval: parseInt(t[2])
                    }
                }(e.update_mode);
                return null === t || (e.update_mode = t.mode, e.update_mode_seconds = t.interval), e
            }
            n.d(t, {
                normalizeUpdateMode: () => r
            })
        }
    }
]);