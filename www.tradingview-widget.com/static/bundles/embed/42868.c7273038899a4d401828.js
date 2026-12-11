(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [42868], {
        949382(e, t, s) {
            "use strict";
            s.d(t, {
                trackMetricsMenuAction: () => o
            });
            var r = s(25085),
                i = s(188043);

            function o(e) {
                (0, r.getTracker)().then(t => {
                    t ? .trackSelfDesc("iglu:com.tradingview/chart_metrics_menus/jsonschema/1-0-0", { ...e,
                        user_id: (0, i.getUserId)(),
                        user_plan: (0, i.getUserPlan)()
                    })
                })
            }
        },
        731666(e, t, s) {
            "use strict";
            s.d(t, {
                CRYPTO_FUNDAMENTALS_DERIVATIVES_VIEW_ID: () => o,
                CRYPTO_FUNDAMENTALS_FINANCIALS_VIEW_ID: () => r,
                CRYPTO_FUNDAMENTALS_NETWORK_VIEW_ID: () => i,
                CRYPTO_FUNDAMENTALS_OWNERSHIP_VIEW_ID: () => n,
                CRYPTO_FUNDAMENTALS_SOCIAL_VIEW_ID: () => a
            });
            const r = "crypto-fundamentals-financials",
                i = "crypto-fundamentals-network",
                o = "crypto-fundamentals-derivatives",
                n = "crypto-fundamentals-ownership",
                a = "crypto-fundamentals-social"
        },
        869015(e, t, s) {
            "use strict";
            s.d(t, {
                getAvailableCryptoFundamentalsSubtabs: () => o,
                hasCryptoFinancials: () => n,
                hasCryptoNetwork: () => a,
                hasCryptoOwnership: () => l,
                hasCryptoSocial: () => c
            });
            var r = s(608996);
            const i = ["supply_bal_10m", "supply_bal_1m_10m", "supply_bal_100k_1m", "supply_bal_1k_100k", "supply_bal_1_1k"];

            function o(e, t) {
                const s = [];
                return n(e) && s.push("financials"), a(e) && s.push("network"), t && s.push("derivatives"), l(e) && s.push("ownership"), c(e) && s.push("social"), s
            }

            function n(e) {
                const t = u(e);
                return (0, r.hasCryptoTypespec)(e.typespecs) && (t("price") && (t("mcap_dominance") || t("ath_drawdown_pct") || t("mvrv_z") || t("realized_price") || t("supply_in_profit_share") || t("sopr") || t("stock_to_flow_ratio") && t("power_law_model")) || t("tvl") || t("nvtadj90") || t("rvtadj90"))
            }

            function a(e) {
                const t = u(e);
                return (0, r.hasCryptoTypespec)(e.typespecs) && (t("price") && (t("addresses_active") || t("puell_multiple")) || t("fees_usd") || t("txs_volume_usd") || t("large_tx_count") && t("large_tx_volume_usd") || t("miner_revenue_usd") || t("hashprice_usd_ph") || t("hash_rate") && t("difficulty"))
            }

            function l(e) {
                const t = u(e);
                return (0, r.hasCryptoTypespec)(e.typespecs) && (t("price") && (t("total_addresses_with_balance") || t("active_supply_1y") || t("top100_share") || t("ser")) || i.every(t))
            }

            function c(e) {
                const t = u(e);
                return (0, r.hasCryptoTypespec)(e.typespecs) && (t("social_dominance") && t("mcap_dominance") || t("interactions") && t("sentiment"))
            }

            function u(e) {
                const t = e.metrics ? .items ? ? {};
                return e => {
                    const s = t[e];
                    return "object" == typeof s && null !== s && "symbol" in s && Boolean(s.symbol)
                }
            }
        },
        651580(e, t, s) {
            "use strict";
            s.d(t, {
                CRYPTO_FUNDAMENTALS_SUBTAB_DESCRIPTORS: () => x,
                filterRegisteredCryptoFundamentalsSubtabs: () => I,
                getCryptoFundamentalsSubtabDescriptor: () => F
            });
            var r = s(93738),
                i = s(826408),
                o = s(664935),
                n = s(625998),
                a = s(731666),
                l = s(898377),
                c = s.n(l),
                u = s(115568),
                h = s.n(u),
                _ = s(55878),
                d = s.n(_),
                m = s(161259),
                p = s.n(m),
                y = s(506767),
                g = s.n(y),
                v = s(638890),
                b = s.n(v),
                f = s(17930),
                C = s.n(f),
                S = s(860173),
                w = s.n(S),
                k = s(920718),
                D = s.n(k),
                A = s(796595),
                E = s.n(A);
            const x = [{
                subtab: "financials",
                viewId: a.CRYPTO_FUNDAMENTALS_FINANCIALS_VIEW_ID,
                icon: c(),
                iconMini: h(),
                title: () => r.t(null, {
                    context: "content_menu"
                }, s(380158)),
                analyticsName: "Crypto financials",
                chartActionId: o.ChartActionId.ChartDialogsShowCryptoFundamentalsFinancials,
                chartIconId: n.ChartIconId.ChartCryptoFundamentalsFinancials,
                statName: "ChartContextSeriesMenuCryptoFundamentalsFinancials",
                globalSearchActionId: "CryptoFundamentalsFinancialsDialog",
                globalSearchLabel: e => r.t(null, {
                    replace: {
                        symbol: e
                    },
                    context: "global_search_action"
                }, s(416952))
            }, {
                subtab: "network",
                viewId: a.CRYPTO_FUNDAMENTALS_NETWORK_VIEW_ID,
                icon: d(),
                iconMini: p(),
                title: () => r.t(null, {
                    context: "content_menu"
                }, s(264725)),
                analyticsName: "Network",
                chartActionId: o.ChartActionId.ChartDialogsShowCryptoFundamentalsNetwork,
                chartIconId: n.ChartIconId.ChartCryptoFundamentalsNetwork,
                statName: "ChartContextSeriesMenuCryptoFundamentalsNetwork",
                globalSearchActionId: "CryptoFundamentalsNetworkDialog",
                globalSearchLabel: e => r.t(null, {
                    replace: {
                        symbol: e
                    },
                    context: "global_search_action"
                }, s(222860))
            }, {
                subtab: "derivatives",
                viewId: a.CRYPTO_FUNDAMENTALS_DERIVATIVES_VIEW_ID,
                icon: g(),
                iconMini: b(),
                title: () => r.t(null, {
                    context: "content_menu"
                }, s(558067)),
                analyticsName: "Derivatives",
                chartActionId: o.ChartActionId.ChartDialogsShowDerivatives,
                chartIconId: n.ChartIconId.ChartDerivatives,
                statName: "ChartContextSeriesMenuDerivatives",
                globalSearchActionId: "DerivativesDialog",
                globalSearchLabel: e => r.t(null, {
                    replace: {
                        symbol: e
                    },
                    context: "global_search_action"
                }, s(357789))
            }, {
                subtab: "ownership",
                viewId: a.CRYPTO_FUNDAMENTALS_OWNERSHIP_VIEW_ID,
                icon: C(),
                iconMini: w(),
                title: () => r.t(null, {
                    context: "content_menu"
                }, s(70393)),
                analyticsName: "Ownership",
                chartActionId: o.ChartActionId.ChartDialogsShowCryptoFundamentalsOwnership,
                chartIconId: n.ChartIconId.ChartCryptoFundamentalsOwnership,
                statName: "ChartContextSeriesMenuCryptoFundamentalsOwnership",
                globalSearchActionId: "CryptoFundamentalsOwnershipDialog",
                globalSearchLabel: e => r.t(null, {
                    replace: {
                        symbol: e
                    },
                    context: "global_search_action"
                }, s(56813))
            }, {
                subtab: "social",
                viewId: a.CRYPTO_FUNDAMENTALS_SOCIAL_VIEW_ID,
                icon: D(),
                iconMini: E(),
                title: () => r.t(null, {
                    context: "content_menu"
                }, s(3167)),
                analyticsName: "Social",
                chartActionId: o.ChartActionId.ChartDialogsShowCryptoFundamentalsSocial,
                chartIconId: n.ChartIconId.ChartCryptoFundamentalsSocial,
                statName: "ChartContextSeriesMenuCryptoFundamentalsSocial",
                globalSearchActionId: "CryptoFundamentalsSocialDialog",
                globalSearchLabel: e => r.t(null, {
                    replace: {
                        symbol: e
                    },
                    context: "global_search_action"
                }, s(78506))
            }];

            function F(e) {
                return (0, i.ensureDefined)(x.find(t => t.subtab === e))
            }

            function I(e, t) {
                return x.filter(({
                    subtab: s,
                    viewId: r
                }) => e.includes(s) && t(r))
            }
        },
        859582(e, t, s) {
            "use strict";
            s.d(t, {
                showForwardCurveDialog: () => o
            });
            var r = s(178674),
                i = s(339502);

            function o(e) {
                (0, r.serviceOrNull)(i.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("forward-curve", e)
            }
        },
        245098(e, t, s) {
            "use strict";
            s.r(t), s.d(t, {
                DetailsDataProvider: () => I,
                getBondsRequestParams: () => B,
                getCryptoDerivativeSymbolName: () => N,
                getCryptoRequestSymbolName: () => q,
                getFuturesRequestParams: () => O,
                getScreenerRequestParams: () => L,
                mapScanDataToRelatedBonds: () => M,
                prepareBondsData: () => P,
                prepareFuturesData: () => R
            });
            var r = s(762304),
                i = s(48580),
                o = s(102352),
                n = s(826408),
                a = s(836110);
            const l = ["expiration", "close", "pricescale", "minmov"],
                c = ["maturity_date", "close", "coupon", "typespecs", "pricescale", "fractional", "minmov", "minmove2", "term-to-maturity", "days_to_maturity", "country_code_fund"];
            var u = s(882030),
                h = s(608996),
                _ = s(579630),
                d = s(962404),
                m = s(946073),
                p = function(e) {
                    return e.AllStocks = "all_stocks", e.SmallCap = "small_cap", e.LargeCap = "large_cap", e.LargestEmployers = "largest_employers", e.HighDividend = "high_dividend", e.HighestNetIncome = "highest_net_income", e.HighestCash = "highest_cash", e.HighestProfitPerEmployee = "highest_profit_per_employee", e.Gainers = "gainers", e.Losers = "losers", e.VolumeLeaders = "volume_leaders", e.UnusualVolume = "unusual_volume", e.MostVolatile = "most_volatile", e.HighBeta = "high_beta", e.BestPerforming = "best_performing", e.HighestRevenue = "highest_revenue", e.MostExpensive = "most_expensive", e.PennyStocks = "penny_stocks", e.Overbought = "overbought", e.Oversold = "oversold", e.AllTimeHigh = "all_time_high", e.AllTimeLow = "all_time_low", e.Above52wkHigh = "above_52wk_high", e.Below52wkLow = "below_52wk_low", e.PreMarketGainers = "pre-market-gainers", e.PreMarketLosers = "pre-market-losers", e.PreMarketMostActive = "pre_market_most_active", e.PreMarketGappers = "pre_market_gappers", e.AfterHoursGainers = "after_hours_gainers", e.AfterHoursLosers = "after_hours_losers", e.ActiveAfterHours = "active_after_hours", e.PinkSheetStocks = "pink-sheet-stocks", e.Earning = "earning", e.CryptopairsMarkets = "cryptopairs_markets", e.TopDefi = "top-defi", e.MarketCapRank = "market-cap-rank", e.WorldsLargestCompanies = "worlds_largest_companies", e.WorldsNonUsCompanies = "worlds_non_us_companies", e.WorldsLargestEmployers = "worlds_largest_employers", e.WorldsHighestRevenue = "worlds_highest_revenue", e.WorldsHighestRevenuePerEmployeeCompanies = "worlds_highest_revenue_per_employee_companies", e.WorldsHighestProfitPerEmployeeCompanies = "worlds_highest_profit_per_employee_companies", e.WorldsHighestEarnings = "worlds_highest_earnings", e.WorldsHighestDividends = "worlds_highest_dividends", e.WorldsLargestOilAndGasCompanies = "worlds_largest_oil_and_gas_companies", e.WorldsLargestSemiconductorsProducers = "worlds_largest_semiconductors_producers", e.WorldsLargestTelecommunicationCompanies = "worlds_largest_telecommunication_companies", e.WorldsLargestTechCompanies = "worlds_largest_tech_companies", e.WorldsLargestBiotechCompanies = "worlds_largest_biotech_companies", e.WorldsLargestFinanceCompanies = "worlds_largest_finance_companies", e.WorldsLargestBanks = "worlds_largest_banks", e.WorldsLargestECommerceCompanies = "worlds_largest_e_commerce_companies", e.WorldsLargestSoftwareCompanies = "worlds_largest_software_companies", e.WorldsLargestAutomakers = "worlds_largest_automakers", e.WorldsLargestHotelsAndResorts = "worlds_largest_hotels_and_resorts", e.WorldsLargestRestaurantChains = "worlds_largest_restaurant_chains", e.WorldsLargestStores = "worlds_largest_stores", e.WorldsLargestBeverageCompanies = "worlds_largest_beverage_companies", e.WorldsLargestFoodCompanies = "worlds_largest_food_companies", e.FuturesAll = "futures_all", e.FuturesAgricultural = "futures_agricultural", e.FuturesEnergy = "futures_energy",
                        e.FuturesCurrencies = "futures_currencies", e.FuturesMetals = "futures_metals", e.FuturesWorldIndices = "futures_world_indices", e.FuturesInterestRates = "futures_interest_rates", e.FuturesContracts = "futures_contracts", e.BondsAllYield = "bonds_all_yield", e.BondsAll10yYield = "bonds_all_10y_yield", e.BondsMajor10yYield = "bonds_major_10y_yield", e.BondsAmericasYield = "bonds_americas_yield", e.BondsEuropeYield = "bonds_europe_yield", e.BondsAsiaYield = "bonds_asia_yield", e.BondsPacificYield = "bonds_pacific_yield", e.BondsMiddleEastYield = "bonds_middle_east_yield", e.BondsAfricaYield = "bonds_africa_yield", e.BondsUSAYield = "bonds_usa_yield", e.BondsUKYield = "bonds_uk_yield", e.BondsEUYield = "bonds_eu_yield", e.BondsGermanyYield = "bonds_germany_yield", e.BondsFranceYield = "bonds_france_yield", e.BondsChinaYield = "bonds_china_yield", e.BondsIndiaYield = "bonds_india_yield", e.BondsJapanYield = "bonds_japan_yield", e.StocksRelatedBonds = "stocks_related_bonds", e.CoinMarketCapRank = "coin_market_cap_rank", e.CoinTotalValueLocked = "coin_total_value_locked", e.CoinDefi = "coin_defi", e.CoinGainers = "coin_gainers", e.CoinLosers = "coin_losers", e.CoinLargeCap = "coin_large_cap", e.CoinSmallCap = "coin_small_cap", e.CoinMostTraded = "coin_most_traded", e.CoinMostTransactions = "coin_most_transactions", e.CoinHighestTransactionVol = "coin_highest_transaction_volume", e.CoinLowestSupply = "coin_lowest_supply", e.CoinHighestSupply = "coin_highest_supply", e.CoinMostExpensive = "coin_most_expensive", e.CoinMostVolatile = "coin_most_volatile", e.CoinAllTimeGigh = "coin_all_time_high", e.CoinAllTimeLow = "coin_all_time_low", e.Coin52WeekHigh = "coin_52_week_high", e.Coin52WeekLow = "coin_52_week_low", e.CoinMostAddressesWithBalance = "coin_most_addresses_with_balance", e.CoinMostAddressesActive = "coin_most_addresses_active", e.CoinHighestOpenInterest = "coin_highest_open_interest", e.CoinRisingOpenInterest = "coin_rising_open_interest", e.CoinFundingExtremes = "coin_funding_extremes", e.CoinLiquidationSpikes = "coin_top_liquidations", e.IndicesCurrency = "indices_currency", e.ForexRatesAll = "forex_rates_all", e.ForesRatesMajor = "forex_rates_major", e.ForexRatesMinor = "forex_rates_minor", e.ForexRatesExotic = "forex_rates_exotic", e.ForexRatesAmericas = "forex_rates_americas", e.ForexRatesEurope = "forex_rates_europe", e.ForexRatesAsia = "forex_rates_asia", e.ForexRatesPacific = "forex_rates_pacific", e.ForexRatesMiddleEast = "forex_rates_middle_east", e.ForexRatesAfrica = "forex_rates_africa", e.IndicesAll = "indices_all", e.IndicesMajor = "indices_major", e.IndicesUS = "indices_us", e.IndicesSNP = "indices_snp_sectors", e.IndicesAmericas = "indices_americas", e.IndicesEurope = "indices_europe", e.IndicesAsia = "indices_asia", e.IndicesPacific = "indices_pacific", e.IndicesMiddleEast = "indices_middle_east", e.IndicesAfrica = "indices_africa", e.IndexComponentsMarketPages = "index_components_market_pages", e.Sectors = "market_sectors", e.Industries = "market_industries", e.MarketCompany = "market_company", e.EtfLargest = "etfs_market_page_largest", e.EtfHighestAumGrowth = "etfs_market_highest_aum_growth", e.EtfHighestReturns = "etfs_market_page_highest_return", e.EtfLosers = "etfs_market_page_biggest_losses",
                        e.EtfEquity = "etfs_market_page_equity_5y", e.EtfGold = "etfs_market_page_gold", e.EtfFixedIncome = "etfs_market_page_fixed_income_5y", e.EtfRealEstate = "etfs_market_page_real_estate", e.EtfCommodities5y = "etfs_market_page_commodities_5y", e.EtfMostTradedAllMarkets = "etfs_market_page_most_traded_all_markets", e.EtfHighestYield = "etfs_market_page_highest_yield", e.EtfDividend = "etfs_market_page_dividend", e.EtfActivelyManaged = "etfs_market_page_actively_managed", e.EtfAssetAllocation5y = "etfs_market_page_asset_allocation_5y", e.EtfSector = "etfs_market_page_sector_aum", e.EtfsMarketPageDividends = "etfs_market_page_dividends", e.EtfsMarketPageSector = "etfs_market_page_sector", e.CountryTopEtfsMostTraded = "country_top_etfs_most_traded", e.EtfUSA = "etfs_market_page_country_top_us", e.EtfCanada = "etfs_market_page_country_top_ca", e.EtfUK = "etfs_market_page_country_top_uk", e.EtfGermany = "etfs_market_page_country_top_de", e.EtfJapan = "etfs_market_page_country_top_jp", e.EtfAustralia = "etfs_market_page_country_top_au", e.EtfsEthereum = "etfs_market_page_ethereum", e.EtfNew = "etfs_market_page_new", e.CorporateBondsHighestYield = "highest_yield_bonds", e.CorporateBondsShortTerm = "short_term_bonds", e.CorporateBondsLongTerm = "long_term_bonds", e.CorporateBondsZeroCoupon = "zero_coupon_bonds", e.CorporateBondsFixedRate = "fixed_rate_bonds", e.CorporateBondsFloatingRate = "floating_rate_bonds", e.IpoCalendar = "ipo_calendar", e
                }({});
            const y = e => "futures" === e ? d.NonStockMarket.Futures : d.GlobalMarket.Global;
            var g = s(663046),
                v = s(958409),
                b = s(900434),
                f = s(618826);
            class C {
                getSymbolData(e, t, ...s) {
                    return this._clearIfStale(e, this._requestSymbolData.cache), this._requestSymbolData(e, t, ...s).data
                }
                getScanData(e, t, ...s) {
                    return this._clearIfStale(e, this._requestScanData.cache), this._requestScanData(e, t, ...s).data
                }
                getBonds(e, ...t) {
                    return this._clearIfStale(e, this._requestBonds.cache), this._requestBonds(e, ...t).data
                }
                getFuturesContracts(e, ...t) {
                    return this._clearIfStale(e, this._requestFuturesContracts.cache), this._requestFuturesContracts(e, ...t).data
                }
                getIndexBreadthMetrics(e, t, s) {
                    return this._clearIfStale(e, this._requestIndexBreadthMetrics.cache), this._requestIndexBreadthMetrics(e, t, s).data
                }
                _clearIfStale(e, t) {
                    const s = t.get(e);
                    s && Math.abs(s.time - performance.now()) > 5e3 && t.delete(e)
                }
                constructor() {
                    this._requestSymbolData = (0, g.default)((e, t, ...s) => ({
                        time: performance.now(),
                        data: t.getSymbolData(...s)
                    })), this._requestScanData = (0, g.default)((e, t, ...s) => ({
                        time: performance.now(),
                        data: t.getScanData(...s)
                    })), this._requestBonds = (0, g.default)((e, ...t) => ({
                        time: performance.now(),
                        data: (0, f.getBonds)(...t)
                    })), this._requestFuturesContracts = (0, g.default)((e, ...t) => ({
                        time: performance.now(),
                        data: (0, f.getFuturesContracts)(...t)
                    })), this._requestIndexBreadthMetrics = (0, g.default)((e, t, s) => ({
                        time: performance.now(),
                        data: t({
                            universeType: "index",
                            universeIds: [s],
                            labelProduct: b.LabelProduct.RightDetails
                        }).then(e => e[s] ? ? null)
                    }))
                }
            }
            const S = (0, v.default)(() => new C),
                w = (0,
                    i.getLogger)("DetailsDataProvider"),
                k = ["price_52_week_high", "price_52_week_low", "sector", "country", "market", "Low.1M", "High.1M", "Perf.W", "Perf.1M", "Perf.3M", "Perf.6M", "Perf.Y", "Perf.YTD", "Recommend.All", "average_volume_10d_calc", "average_volume_30d_calc", "nav_discount_premium", "open_interest", "country_code_fund", "iv", "underlying_symbol", "delta", "gamma", "rho", "theta", "vega", "theoPrice"],
                D = ["market_cap_calc", "market_cap_diluted_calc", "total_shares_outstanding", "total_value_traded", "24h_vol|5", "24h_vol_to_market_cap", "fully_diluted_value", "dex_total_liquidity", "dex_trading_volume_24h"],
                A = ["24h_vol_to_market_cap", "24h_vol|5"],
                E = ["funding_rate", "open_interest", "liquidations_volume_24h"],
                x = ["Perf.3Y", "Perf.5Y", "nav_total_return.1M", "nav_total_return.3M", "nav_total_return.1Y", "nav_total_return.YTD", "nav_total_return.3Y", "nav_total_return.5Y"],
                F = ["yield_to_maturity", "maturity_date"];
            class I {
                setHandler(e) {
                    this._destroyed || this._subscribed || (this._subscribed = !0, this._quoteSessionMultiplexerInstance.subscribe(this._clientId, this._symbol, t => {
                        this._checkDataHandler(t, e)
                    }))
                }
                destroy() {
                    this._destroyed = !0, this._subscribed = !1, this._quoteSessionMultiplexerInstance.unsubscribe(this._clientId, this._symbol), this._underlyingSymbol && this._quoteSessionMultiplexerInstance.unsubscribe(this._clientId, this._underlyingSymbol), this._dexConvertedSymbol && this._quoteSessionMultiplexerInstance.unsubscribe(this._clientId, this._dexConvertedSymbol)
                }
                _mergeDataHandler(e) {
                    const t = (0, n.ensureNotNull)(this._response),
                        s = {
                            symbol: this._symbol,
                            quotes: { ...t.values
                            },
                            screener: {},
                            aggregated: {
                                futures: this._futures,
                                bonds: this._bonds,
                                crypto_data: this._cryptoData,
                                etf_data: this._etfData,
                                crypto_asset_data: this._cryptoAssetData,
                                crypto_derivative_data: this._cryptoDerivativeData,
                                underlying_symbol_data: this._underlyingSymbolData,
                                dex_converted_symbol_data: this._dexConvertedSymbolData,
                                stocks_related_bonds_data: this._stocksRelatedBondsData,
                                breadth_metrics: this._breadthMetrics
                            }
                        };
                    k.forEach(e => {
                        void 0 !== this._screenerData[e] && null !== this._screenerData[e] && (s.screener[e] = this._screenerData[e])
                    });
                    const r = { ...t,
                        values: s
                    };
                    null === this._screenerComplete && t.complete && null === this._screenerRequest && (this._screenerComplete = performance.now()), this._screenerComplete && (r.completeScreener = this._screenerComplete, null === this._contractBondsRequest && (this._contractBondsRequest = this._requestBondContracts(r, e))), this._bondsComplete && (r.bondsComplete = this._bondsComplete), null === this._futuresComplete && t.complete && null === this._contractFuturesRequest && (this._futuresComplete = performance.now()), this._futuresComplete && (r.futuresComplete = this._futuresComplete), null === this._screenerCryptoDerivativeComplete && t.complete && null === this._screenerCryptoDerivativeRequest && (this._screenerCryptoDerivativeComplete = performance.now()), this._screenerCryptoDerivativeComplete && (r.cryptoDerivativeComplete = this._screenerCryptoDerivativeComplete), e(r)
                }
                _checkDataHandler(e, t) {
                    this._destroyed || (this._response = e, null === this._screenerRequest && (this._screenerRequest = this._requestScreener(e, t)),
                        null === this._screenerCryptoRequest && (this._screenerCryptoRequest = this._requestCryptoData(e, t)), null === this._screenerCryptoAssetRequest && (this._screenerCryptoAssetRequest = this._requestCryptoAssetData(e, t)), null === this._screenerCryptoDerivativeRequest && (this._screenerCryptoDerivativeRequest = this._requestCryptoDerivativeData(e, t)), null === this._screenerEtfRequest && (this._screenerEtfRequest = this._requestEtfData(e, t)), null === this._contractFuturesRequest && (this._contractFuturesRequest = this._requestFuturesContracts(e, t)), this._underlyingSymbol || (this._underlyingSymbol = this._subscribeUnderlyingSymbolData(e, t)), this._dexConvertedSymbol || (this._dexConvertedSymbol = this._subscribeDexConvertedSymbolData(e, t)), null === this._stocksRelatedBondsRequest && (this._stocksRelatedBondsRequest = this._requestStocksRelatedBonds(e, t)), null === this._breadthMetricsRequest && (this._breadthMetricsRequest = this._requestBreadthMetrics(e, t)), this._mergeDataHandler(t))
                }
                _requestStocksRelatedBonds(e, t) {
                    const {
                        "symbol-primaryname": s,
                        has_bonds: r
                    } = e.values;
                    if (!s || void 0 === r) return null;
                    if (!r) return Promise.resolve();
                    const i = (new a.ScanParamsManager).setColumns([...F]).setPreset(p.StocksRelatedBonds).setRange([0, 3]).setIndexFilters([{
                        name: "bond_issuer_cr_parent_stock_symbol",
                        values: [s]
                    }]);
                    return S().getScanData(`screener-stock-related-bonds-${s}`, this._scannerClient, null, i.getParams(), d.NonStockMarket.Bond, this._productLabel ? ? void 0).then(e => {
                        !e.error && e.data && (this._stocksRelatedBondsData = M(e.data), this._mergeDataHandler(t))
                    }).catch(e => {
                        if (!(0, m.isAbortError)(e)) throw e
                    })
                }
                _requestBreadthMetrics(e, t) {
                    const {
                        type: s,
                        pro_name: i
                    } = e.values, {
                        fetchBreadthMetrics: o
                    } = this._scannerClient;
                    return (0, r.isFeaturesetEnabled)("widget") || !o || s && "index" !== s ? Promise.resolve() : s && i ? S().getIndexBreadthMetrics(`breadth-metrics-index-${i}`, o, i).then(e => {
                        this._destroyed || null === e || (this._breadthMetrics = e, this._mergeDataHandler(t))
                    }).catch(e => {
                        const t = e instanceof Error ? e.message : String(e);
                        w.logWarn(`Breadth metrics for ${i} were not loaded: ${t}`)
                    }) : null
                }
                _requestFuturesContracts(e, t) {
                    const s = O(e.values);
                    if (void 0 === s) return this._futuresComplete = performance.now(), Promise.resolve();
                    if (null === s) return null;
                    const {
                        symbol: r,
                        options: i,
                        market: o
                    } = s;
                    return S().getFuturesContracts(`screener-futures-contracts-${r}`, r, i, o).then(e => {
                        this._futuresComplete = performance.now(), e && !this._destroyed && (e.data.length && (this._futures = R(e)), this._mergeDataHandler(t))
                    })
                }
                _subscribeUnderlyingSymbolData(e, t) {
                    const s = e.values["underlying-symbol"];
                    return s ? (this._quoteSessionMultiplexerInstance.subscribe(this._clientId, s, e => {
                        e && !this._destroyed && (Object.keys(e.values).length && (this._underlyingSymbolData = e.values), this._mergeDataHandler(t))
                    }), s) : null
                }
                _subscribeDexConvertedSymbolData(e, t) {
                    const s = e.values.dex_converted_symbol;
                    return s && "USD" !== e.values.currency_id ? (this._quoteSessionMultiplexerInstance.subscribe(this._clientId, s, e => {
                        e && !this._destroyed && (Object.keys(e.values).length && (this._dexConvertedSymbolData = e.values), this._mergeDataHandler(t))
                    }), s) : null
                }
                _requestBondContracts(e, t) {
                    const s = B({ ...e.values.quotes,
                        country_code_fund: e.values.screener ? .country_code_fund
                    });
                    if (void 0 === s) return this._bondsComplete = performance.now(), Promise.resolve();
                    if (null === s) return this._bondsComplete = performance.now(), null;
                    const {
                        countryCode: r,
                        options: i,
                        market: o
                    } = s;
                    return S().getBonds(`screener-bonds-${e.values.quotes.pro_name}`, r, i, o).then(e => {
                        this._bondsComplete = performance.now(), e && !this._destroyed && (e.data.length && (this._bonds = P(e)), this._mergeDataHandler(t))
                    })
                }
                _requestCryptoAssetData(e, t) {
                    const {
                        crypto_asset: s
                    } = e.values;
                    return s ? S().getSymbolData(`screener-crypto-asset-${s}`, this._scannerClient, null, s, A, this._productLabel).then(e => {
                        !this._destroyed && e && (0 !== Object.keys(e).length && (this._cryptoAssetData = A.reduce((t, s) => ({ ...t,
                            [s]: e[s]
                        }), {})), this._mergeDataHandler(t))
                    }).catch(e => {
                        if (!(0, m.isAbortError)(e) && !this._scannerClient.isSymbolDoesNotExistError(e)) throw e
                    }) : null
                }
                _requestCryptoDerivativeData(e, t) {
                    const s = () => (this._screenerCryptoDerivativeComplete = performance.now(), Promise.resolve());
                    if (!e.complete) return null;
                    const r = N(e.values);
                    return r ? S().getSymbolData(`screener-crypto-derivative-${r}`, this._scannerClient, null, r, E, this._productLabel).then(e => {
                        this._screenerCryptoDerivativeComplete = performance.now(), !this._destroyed && e && (0 !== Object.keys(e).length && (this._cryptoDerivativeData = E.reduce((t, s) => ({ ...t,
                            [s]: e[s]
                        }), {})), this._mergeDataHandler(t))
                    }).catch(e => {
                        if (this._scannerClient.isSymbolDoesNotExistError(e)) return this._screenerCryptoDerivativeComplete = performance.now(), void(this._destroyed || this._mergeDataHandler(t));
                        if (!(0, m.isAbortError)(e)) throw e
                    }) : s()
                }
                _requestCryptoData(e, t) {
                    const s = q(e.values);
                    return null === s ? e.complete ? Promise.resolve() : null : S().getSymbolData(`screener-crypto-${s}`, this._scannerClient, null, s, D, this._productLabel).then(e => {
                        !this._destroyed && e && (0 !== Object.keys(e).length && (this._cryptoData = D.reduce((t, s) => ({ ...t,
                            [s]: e[s]
                        }), {})), this._mergeDataHandler(t))
                    }).catch(e => {
                        if (!(0, m.isAbortError)(e) && !this._scannerClient.isSymbolDoesNotExistError(e)) throw e
                    })
                }
                _requestEtfData(e, t) {
                    const {
                        typespecs: s,
                        pro_name: r,
                        type: i
                    } = e.values;
                    return i && s && !(0, h.isEtf)(i, s) ? Promise.resolve() : r ? S().getSymbolData(`screener-etf-${r}`, this._scannerClient, null, r, x, this._productLabel).then(e => {
                        !this._destroyed && e && (0 !== Object.keys(e).length && (this._etfData = x.reduce((t, s) => ({ ...t,
                            [s]: e[s]
                        }), {})), this._mergeDataHandler(t))
                    }).catch(e => {
                        if (!(0, m.isAbortError)(e) && !this._scannerClient.isSymbolDoesNotExistError(e)) throw e
                    }) : null
                }
                _requestScreener(e, t) {
                    const s = L(e.values);
                    if (void 0 === s) return this._screenerComplete = performance.now(), Promise.resolve();
                    if (null === s) return null;
                    const {
                        name: r
                    } = s;
                    return S().getSymbolData(`screener-generic-${r}`, this._scannerClient, null, r, k, this._productLabel).then(e => {
                        e ? this._destroyed || (0 !== Object.keys(e).length && k.forEach(t => {
                            const s = e[t];
                            this._screenerData[t] = s
                        }), this._screenerComplete = performance.now(), this._mergeDataHandler(t)) : this._screenerComplete = performance.now()
                    }).catch(e => {
                        if (!(0, m.isAbortError)(e) && !this._scannerClient.isSymbolDoesNotExistError(e)) throw e
                    })
                }
                constructor(e) {
                    this._destroyed = !1, this._subscribed = !1,
                        this._futures = [], this._bonds = [], this._stocksRelatedBondsData = [], this._breadthMetrics = null, this._cryptoData = null, this._cryptoAssetData = null, this._cryptoDerivativeData = null, this._underlyingSymbolData = null, this._etfData = null, this._contractFuturesRequest = null, this._underlyingSymbol = null, this._dexConvertedSymbol = null, this._screenerCryptoRequest = null, this._screenerCryptoAssetRequest = null, this._screenerCryptoDerivativeRequest = null, this._screenerEtfRequest = null, this._contractBondsRequest = null, this._stocksRelatedBondsRequest = null, this._breadthMetricsRequest = null, this._screenerData = {}, this._dexConvertedSymbolData = null, this._screenerRequest = null, this._response = null, this._screenerComplete = null, this._screenerCryptoDerivativeComplete = null, this._bondsComplete = null, this._futuresComplete = null, this._productLabel = null, this._symbol = e.symbol, this._clientId = (0, o.guid)(), this._productLabel = e.label ? ? null, this._quoteSessionMultiplexerInstance = e.quoteSessionMultiplexerInstance, this._scannerClient = e.scannerClient
                }
            }

            function M(e) {
                return e.reduce((e, t) => {
                    for (let s = 0; s < F.length; s++)
                        if (null === t.d[s]) return e;
                    const s = F.reduce((e, s, r) => ({ ...e,
                        [s]: t.d[r]
                    }), {
                        symbol: t.s
                    });
                    return e.push(s), e
                }, [])
            }

            function R(e) {
                return e.data.map(e => l.reduce((t, s, r) => ({ ...t,
                    [s]: "expiration" === s ? (0, u.mutateSimpleDate)(e.d[r]) : e.d[r]
                }), {
                    symbol: e.s
                }))
            }

            function P(e) {
                return e.data.map(e => c.reduce((t, s, r) => {
                    let i;
                    switch (s) {
                        case "maturity_date":
                            i = (0, u.mutateSimpleDate)(e.d[r]);
                            break;
                        case "fractional":
                            i = "true" === e.d[r];
                            break;
                        default:
                            i = e.d[r]
                    }
                    return { ...t,
                        [s]: i
                    }
                }, {
                    symbol: e.s
                }))
            }

            function O(e) {
                const {
                    listed_exchange: t,
                    root: s,
                    type: r
                } = e;
                if (r && "futures" !== r) return;
                if (!t || !r || !s) return null;
                const i = {
                    columns: l,
                    sort: {
                        sortBy: "expiration",
                        sortOrder: "asc"
                    }
                };
                return {
                    symbol: `${t}:${s}`,
                    market: y(),
                    options: i
                }
            }

            function B(e, t = {
                columns: c,
                sort: {
                    sortBy: "maturity_date",
                    sortOrder: "asc"
                }
            }) {
                const {
                    listed_exchange: s,
                    type: r,
                    typespecs: i,
                    country_code_fund: o
                } = e;
                if (r && "bond" !== r) return;
                if (!(s && r && o && i ? .includes("government"))) return null;
                return {
                    countryCode: o,
                    market: y(),
                    options: t
                }
            }

            function L(e) {
                if (!e.type || !e.listed_exchange) return null;
                if (_.SYMBOL_TYPE_BLACK_LIST.has(e.type)) return;
                const t = e.pro_name;
                return t ? {
                    name: t,
                    type: e.type
                } : null
            }

            function q(e) {
                const {
                    type: t,
                    typespecs: s,
                    pro_name: r,
                    currency_code: i,
                    dex_converted_symbol: o
                } = e;
                return t && s && r && (0, h.hasCryptoTypespec)(s) ? (0, h.isCryptoSpotUsd)(t, s, i) || (0, h.isCryptoassetSpot)(t, s) ? r : o ? ? null : null
            }

            function N(e) {
                const {
                    crypto_asset: t,
                    fund_view_modes: s,
                    base_currency_id: r
                } = e, i = e.metrics ? .items;
                return Boolean(i ? .oi && i.fr) && s ? .crypto ? .includes("crypto_derivative_metrics_agg") ? t || (r ? `CRYPTO:${r.replace(/^XTVC/,"")}USD` : null) : null
            }
        },
        618826(e, t, s) {
            "use strict";
            s.r(t), s.d(t, {
                getBackendUrl: () => l,
                getBonds: () => h,
                getFuturesContracts: () => u
            });
            var r = s(76475),
                i = s(48580),
                o = s(962404),
                n = s(946073),
                a = s(577411);

            function l(e, t = e) {
                return Array.isArray(e) ? e.length > 1 ? `${(0,a.getScreenerHost)()}/global/` : `${(0,a.getScreenerHost)()}/${t[0]}/` : `${(0,a.getScreenerHost)()}/${t}/`
            }
            const c = (0, i.getLogger)("Screener.Widget");

            function u(e, t, s) {
                const i = {
                    filter: [{
                        left: "expiration",
                        operation: "nempty"
                    }, {
                        left: "subtype",
                        operation: "nequal",
                        right: "continuous"
                    }],
                    index_filters: [{
                        name: "root",
                        values: [e]
                    }],
                    markets: [o.NonStockMarket.Futures],
                    ...t
                };
                return (0, r.fetch)(l(s, "futures") + "scan", {
                    method: "POST",
                    body: JSON.stringify(i),
                    credentials: "include"
                }).then(e => e.json()).catch(e => {
                    c.logError(`Failed to get futures contracts. ${e.message}`)
                })
            }

            function h(e, t, s, i) {
                const a = {
                    filter: [{
                        left: "maturity_date",
                        operation: "nempty"
                    }, {
                        left: "country_code",
                        operation: "equal",
                        right: e
                    }, {
                        left: "typespecs",
                        operation: "has",
                        right: "government"
                    }],
                    symbols: {
                        query: {
                            types: ["bond"]
                        }
                    },
                    markets: [o.NonStockMarket.Bonds],
                    ...t
                };
                return (0, r.fetch)(l(s) + "scan", {
                    method: "POST",
                    body: JSON.stringify(a),
                    credentials: "include",
                    signal: i
                }).then(e => e.json()).catch(e => {
                    (0, n.rethrowAbortError)(e), c.logError(`Failed to get bonds. ${e.message}`)
                })
            }
        },
        292970(e, t, s) {
            "use strict";
            s.r(t), s.d(t, {
                hasFinancialsByAvailabilityFlags: () => u,
                hasFinancialsByTypespecs: () => c
            });
            var r = s(608996);
            const i = new Set(["stock", "dr", "right", "warrant", "structured", "bond"]),
                o = new Set(["mutual", "unit", "trust", "reit", "closedend", "etn"]),
                n = new Set(["etn"]),
                a = new Set(["convertible", "corporate"]),
                l = new Set(["cfd"]);

            function c(e, t) {
                return !(e && t && (0, r.isEtf)(e, t)) && ("structured" === e && t ? .length ? t.filter(e => n.has(e)).length > 0 : "fund" === e && t ? .length ? t.filter(e => o.has(e)).length > 0 : "bond" === e && t ? .length ? t.filter(e => a.has(e)).length > 0 : "stock" === e && t ? .length ? 0 === t.filter(e => l.has(e)).length : Boolean(e && i.has(e)))
            }

            function u(e, t, s) {
                if (t && s && (0, r.isEtf)(t, s)) return !1;
                const {
                    dividends_availability: i,
                    earnings_availability: o,
                    financials_availability: n
                } = e;
                return 1 === n || 1 === i || 1 === o
            }
        },
        579630(e, t, s) {
            "use strict";
            s.d(t, {
                SYMBOL_TYPE_BLACK_LIST: () => r
            });
            const r = new Set(["spread", "economic"])
        },
        667476(e, t, s) {
            "use strict";
            s.d(t, {
                canShowNewsDialog: () => n,
                showNewsDialog: () => a
            });
            var r = s(178674),
                i = s(339502),
                o = s(229719);

            function n() {
                return (0, r.serviceOrNull)(i.PAGE_LAYOUT_SERVICE) ? .hasAnalysisView(o.NEWS_ANALYSIS_VIEW_ID) ? ? !1
            }

            function a(e) {
                (0, r.serviceOrNull)(i.PAGE_LAYOUT_SERVICE) ? .showAnalysisView(o.NEWS_ANALYSIS_VIEW_ID, e)
            }
        },
        229719(e, t, s) {
            "use strict";
            s.d(t, {
                NEWS_ANALYSIS_VIEW_ID: () => r
            });
            const r = "news"
        },
        52839(e, t, s) {
            "use strict";
            s.d(t, {
                isOptionsSupported: () => i
            });
            var r = s(762304);

            function i() {
                return !(0, r.isFeaturesetEnabled)("widget")
            }
        },
        852540(e, t, s) {
            "use strict";
            s.d(t, {
                OptionsAction: () => d
            });
            var r = s(93738),
                i = s(242936),
                o = s(69810),
                n = s(970049),
                a = s(22597),
                l = s(935028),
                c = s(815222),
                u = s(52839),
                h = s(887663),
                _ = s.n(h);
            class d extends a.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            (0, c.showOptionsDialog)()
                        }
                    })
                }
                static createAction() {
                    return (0, u.isOptionsSupported)() ? new d : null
                }
                static checkAvailability(e) {
                    return Boolean(e)
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !d.checkAvailability(t["options-info"])
                    }
                    return !0
                }
                constructor() {
                    const e = (0, o.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, i.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, n.appendEllipsis)(r.t(null, {
                            replace: {
                                symbol: t
                            }
                        }, s(412776))),
                        id: "OptionsDialog",
                        icon: _(),
                        category: l.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const a = (0, o.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(a)
                    }), this.updateExecute()
                }
            }
        },
        815222(e, t, s) {
            "use strict";
            s.d(t, {
                showOptionsDialog: () => o
            });
            var r = s(178674),
                i = s(339502);

            function o(e) {
                (0, r.serviceOrNull)(i.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("options", e)
            }
        },
        900434(e, t, s) {
            "use strict";
            s.d(t, {
                LabelProduct: () => r
            });
            var r = function(e) {
                return e.Hotlists = "hotlists", e.MarketEarnings = "markets-earnings", e.KeyStats = "symbols-keystats", e.Technicals = "symbols-technicals", e.Performance = "symbols-performance", e.BondsYieldCurve = "bonds-yield-curve", e.FuturesForwardCurve = "futures-forward-curve", e.MarketsForexHeatmap = "markets-forex-heatmap", e.MarketsFuturesHeatmap = "markets-futures-heatmap", e.MarketsBondsYieldHeatmap = "markets-bonds-yield-heatmap", e.MarketsSectorPerformanceHeatmap = "markets-sector-performance-heatmap", e.CalendarEarnings = "calendar-earnings", e.CalendarDividends = "calendar-dividends", e.CalendarIpo = "calendar-ipo", e.QuickSearchDialog = "quick-search-dialog", e.PopupETFAnalysis = "popup-etf-analysis", e.ChartSymbolinfo = "chart-symbolinfo", e.ExternalWidgets = "external-widgets", e.RelatedSymbols = "related-symbols", e.RightDetails = "right-details", e.ForexPerformance = "forex-performance", e.MarketSectorPerformance = "market-sector-performance", e.ChartMetricsAction = "chart-metrics-action", e.GlobalSearch = "global-search", e.SymbolSearchButton = "symbol-search-button", e.MarketsBreadth = "markets-breadth", e
            }({})
        },
        962404(e, t, s) {
            "use strict";
            s.d(t, {
                GlobalMarket: () => o,
                NonStockMarket: () => i,
                StockMarket: () => r
            });
            var r = function(e) {
                    return e.America = "america", e.Argentina = "argentina", e.Australia = "australia", e.Austria = "austria", e.Bahrain = "bahrain", e.Bangladesh = "bangladesh", e.Belgium = "belgium", e.Bulgaria = "bulgaria", e.Brazil = "brazil", e.Canada = "canada", e.Chile = "chile", e.China = "china", e.Colombia = "colombia", e.Croatia = "croatia", e.Cyprus = "cyprus", e.Czech = "czech", e.Denmark = "denmark", e.Egypt = "egypt", e.Estonia = "estonia", e.Finland = "finland", e.France = "france", e.Germany = "germany", e.Greece = "greece", e.HongKong = "hongkong", e.Hungary = "hungary", e.Iceland = "iceland", e.India = "india", e.Indonesia = "indonesia", e.Ireland = "ireland", e.Israel = "israel", e.Italy = "italy", e.Japan = "japan", e.Kenya = "kenya", e.Kuwait = "kuwait", e.Latvia = "latvia", e.Lithuania = "lithuania", e.Luxembourg = "luxembourg", e.Malaysia = "malaysia", e.Mexico = "mexico", e.Morocco = "morocco", e.Netherlands = "netherlands", e.NewZealand = "newzealand", e.Nigeria = "nigeria", e.Norway = "norway", e.Oman = "oman", e.Pakistan = "pakistan", e.Peru = "peru", e.Philippines = "philippines", e.Poland = "poland", e.Portugal = "portugal", e.Qatar = "qatar", e.Romania = "romania", e.Russia = "russia", e.SaudiArabia = "ksa", e.Serbia = "serbia", e.Singapore = "singapore", e.Slovakia = "slovakia", e.Slovenia = "slovenia", e.SouthAfrica = "rsa", e.SouthKorea = "korea", e.Spain = "spain", e.SriLanka = "srilanka", e.Sweden = "sweden", e.Switzerland = "switzerland", e.Taiwan = "taiwan", e.Thailand = "thailand", e.Tunisia = "tunisia", e.Turkey = "turkey", e.UAE = "uae", e.UK = "uk", e.Venezuela = "venezuela", e.Vietnam = "vietnam", e
                }({}),
                i = function(e) {
                    return e.Forex = "forex", e.Crypto = "crypto", e.Coin = "coin", e.CFD = "cfd", e.Bonds = "bonds", e.Bond = "bond", e.Futures = "futures",
                        e.Options = "options", e
                }({}),
                o = function(e) {
                    return e.Global = "global", e
                }({})
        },
        456954(e, t, s) {
            "use strict";
            s.d(t, {
                ColumnsCollection: () => r
            });
            class r {
                setState(e) {
                    return this._columns.clear(), e.forEach(this._columns.add, this._columns), this
                }
                addColumn(e) {
                    return this._columns.add(e), this
                }
                deleteColumn(e) {
                    return this._columns.delete(e), this
                }
                getState() {
                    return [...this._columns]
                }
                resetState() {
                    return this._columns.clear(), this
                }
                isEmpty() {
                    return 0 === this._columns.size
                }
                constructor() {
                    this._columns = new Set
                }
            }
        },
        387703(e, t, s) {
            "use strict";
            s.d(t, {
                FilterCollection: () => r
            });
            class r {
                isEmpty() {
                    return 0 === this._filters.size
                }
                clone() {
                    return (new r).setState(this.getState())
                }
                getState() {
                    return [...this._filters]
                }
                setState(e) {
                    return this._rewriteFilterSet(this._filters, e), this
                }
                resetState() {
                    return this._filters.clear(), this
                }
                addCondition(e) {
                    const t = Array.isArray(e) ? e : [e];
                    for (const e of t) this._filters.add(e);
                    return this
                }
                deleteCondition(e) {
                    return this._filters.delete(e), this
                }
                _rewriteFilterSet(e, t) {
                    e.clear(), t.forEach(e.add, e)
                }
                constructor() {
                    this._filters = new Set
                }
            }
        },
        592206(e, t, s) {
            "use strict";
            s.d(t, {
                Filter2: () => r
            });
            class r {
                resetFilter() {
                    return this._filter = void 0, this
                }
                getState() {
                    return this._filter ? JSON.parse(JSON.stringify(this._filter)) : void 0
                }
                setState(e) {
                    return this._filter = e, this
                }
                addFilter2(e) {
                    const t = this.getState();
                    if (!t) return this.setState({
                        operator: e.operator,
                        operands: e.operands
                    }), this;
                    const {
                        operator: s,
                        operands: r
                    } = t;
                    return this.setState({
                        operator: s,
                        operands: [...r, ...e.operands]
                    }), this
                }
                constructor() {
                    this._filter = void 0
                }
            }
        },
        392772(e, t, s) {
            "use strict";
            s.d(t, {
                Options: () => r
            });
            class r {
                setState(e) {
                    return this._options = e, this
                }
                restrictEod() {
                    return this._options.data_restrictions = "PREV_BAR", this
                }
                noEodRestriction() {
                    return delete this._options.data_restrictions, this
                }
                setLang(e) {
                    return this._options.lang = e, this
                }
                resetLang() {
                    return delete this._options.lang, this
                }
                getState() {
                    return { ...this._options
                    }
                }
                resetOptions() {
                    return this._options = {}, this
                }
                isEmpty() {
                    return 0 === Object.values(this._options).length
                }
                constructor() {
                    this._options = {}
                }
            }
        },
        594500(e, t, s) {
            "use strict";
            s.d(t, {
                ScanPriceConversion: () => r
            });
            class r {
                setPriceConversion(e) {
                    return this._priceConversion = e, this
                }
                getState() {
                    return { ...void 0 !== this._priceConversion.to_symbol ? {
                            to_symbol: this._priceConversion.to_symbol
                        } : {},
                        ...void 0 !== this._priceConversion.to_currency ? {
                            to_currency: this._priceConversion.to_currency
                        } : {},
                        ...void 0 !== this._priceConversion.disabled ? {
                            disabled: this._priceConversion.disabled
                        } : {}
                    }
                }
                reset() {
                    return this._priceConversion = {}, this
                }
                isEmpty() {
                    return 0 === Object.values(this._priceConversion).length
                }
                constructor() {
                    this._priceConversion = {}
                }
            }
        },
        997811(e, t, s) {
            "use strict";
            s.d(t, {
                Range: () => r
            });
            class r {
                getState() {
                    return [...this._range]
                }
                setState(e) {
                    return this._range = e, this
                }
                resetState() {
                    return this._range = [], this
                }
                isEmpty() {
                    return 0 === this._range.length
                }
                constructor() {
                    this._range = []
                }
            }
        },
        836110(e, t, s) {
            "use strict";
            s.d(t, {
                ScanParamsManager: () => h
            });
            var r = s(387703),
                i = s(392772),
                o = s(594500),
                n = s(486567),
                a = s(456954),
                l = s(997811),
                c = s(619264),
                u = s(592206);
            class h {
                getParams() {
                    const e = this.getFilter2(),
                        t = e ? {
                            filter2: e
                        } : void 0,
                        s = this.getPreset(),
                        r = s ? {
                            preset: s
                        } : void 0;
                    return {
                        columns: this.isColumnsEmpty() ? void 0 : this.getColumns(),
                        filter: this.isFiltersEmpty() ? void 0 : this.getFilters(),
                        filterOR: this.isFilterOrEmpty() ? void 0 : this.getFilterOR(),
                        ignore_unknown_fields: this.getIgnoreUnknownFields(),
                        options: this.isOptionsEmpty() ? void 0 : this.getOptions(),
                        price_conversion: this.isPriceConversionsEmpty() ? void 0 : this.getPriceConversion(),
                        range: this.isRangeEmpty() ? void 0 : this.getRange(),
                        sort: this.isSortEmpty() ? void 0 : this.getSort(),
                        symbols: this.isSymbolsEmpty() ? void 0 : this.getSymbols(),
                        markets: this.isMarketsEmpty() ? void 0 : this.getMarkets(),
                        index_filters: this.getIndexFilters(),
                        ...r,
                        ...t
                    }
                }
                clone() {
                    const e = new h,
                        t = this.getParams();
                    return e.setParams(t), e
                }
                getFiltersCollectionClone() {
                    return this._filterCollection.clone()
                }
                setParams(e) {
                    const t = {
                        columns: () => this.setColumns(e.columns),
                        filter2: () => this.setFilter2(e.filter2),
                        filter: () => this.setFilters(e.filter),
                        filterOR: () => this.setFilterOR(e.filterOR),
                        ignore_unknown_fields: () => e.ignore_unknown_fields ? this.ignoreUnknownFields() : this.doNotIgnoreUnknownFields(),
                        markets: () => this.setMarkets(e.markets),
                        options: () => this.setOptions(e.options),
                        price_conversion: () => this.setPriceConversion(e.price_conversion),
                        range: () => this.setRange(e.range),
                        sort: () => this.setSort(e.sort),
                        symbols: () => this.setSymbols(e.symbols),
                        preset: () => this.setPreset(e.preset),
                        index_filters: () => this.setIndexFilters(e.index_filters)
                    };
                    for (const [s, r] of Object.entries(t)) e.hasOwnProperty(s) && void 0 !== e[s] && r();
                    return this
                }
                setFilters(e) {
                    return this._filterCollection.setState(e), this
                }
                addFilter(e) {
                    return this._filterCollection.addCondition(e), this
                }
                getFilters() {
                    return this._filterCollection.getState()
                }
                deleteFilter(e) {
                    return this._filterCollection.deleteCondition(e), this
                }
                resetFilters() {
                    return this._filterCollection.resetState(), this
                }
                isFiltersEmpty() {
                    return this._filterCollection.isEmpty()
                }
                setFilterOR(e) {
                    return this._filterCollectionOR.setState(e), this
                }
                addFilterOR(e) {
                    return this._filterCollectionOR.addCondition(e), this
                }
                getFilterOR() {
                    return this._filterCollectionOR.getState()
                }
                deleteFilterOR(e) {
                    return this._filterCollectionOR.deleteCondition(e), this
                }
                resetFilterOR() {
                    return this._filterCollectionOR.resetState(), this
                }
                isFilterOrEmpty() {
                    return this._filterCollectionOR.isEmpty()
                }
                setFilter2(e) {
                    return this._filter2 || (this._filter2 = new u.Filter2), this._filter2.setState(e), this
                }
                addFilter2(e) {
                    return this._filter2 || (this._filter2 = new u.Filter2), this._filter2.addFilter2(e), this
                }
                getFilter2() {
                    if (this._filter2) return this._filter2.getState()
                }
                resetFilter2() {
                    return this._filter2 && this._filter2.resetFilter(), this
                }
                getOptions() {
                    return this._options.getState()
                }
                setOptions(e) {
                    return this._options.setState(e), this
                }
                resetOptions() {
                    return this._options.resetOptions(), this
                }
                restrictEod() {
                    return this._options.restrictEod(), this
                }
                noEodRestriction() {
                    return this._options.noEodRestriction(), this
                }
                setOptionsLang(e) {
                    return this._options.setLang(e), this
                }
                resetOptionsLang() {
                    return this._options.resetLang(), this
                }
                isOptionsEmpty() {
                    return this._options.isEmpty()
                }
                getSymbols() {
                    return this._symbols.getState()
                }
                setSymbols(e) {
                    return this._symbols.setState(e), this
                }
                resetSymbols() {
                    return this._symbols.resetState(), this
                }
                setTickers(e) {
                    return this._symbols.setTickers(e), this
                }
                resetTickers() {
                    return this._symbols.resetTickers(), this
                }
                setSymbolset(e) {
                    return this._symbols.setSymbolset(e), this
                }
                resetSymbolset() {
                    return this._symbols.resetSymbolset(), this
                }
                setTypes(e) {
                    return this._symbols.setTypes(e), this
                }
                resetTypes() {
                    return this._symbols.resetTypes(), this
                }
                setGroups(e) {
                    return this._symbols.setGroups(e), this
                }
                isSymbolsEmpty() {
                    return this._symbols.isEmpty()
                }
                getColumns() {
                    return this._columns.getState()
                }
                addColumns(e) {
                    const t = Array.isArray(e) ? e : [e];
                    for (const e of t) this._columns.addColumn(e);
                    return this
                }
                setColumns(e) {
                    return this._columns.setState(e), this
                }
                resetColumns() {
                    return this._columns.resetState(), this
                }
                deleteColumn(e) {
                    return this._columns.deleteColumn(e), this
                }
                isColumnsEmpty() {
                    return this._columns.isEmpty()
                }
                setRange(e) {
                    return this._range.setState(e), this
                }
                getRange() {
                    return this._range.getState()
                }
                resetRange() {
                    return this._range.resetState(), this
                }
                isRangeEmpty() {
                    return this._range.isEmpty()
                }
                setSort(e) {
                    return this._sort.setState(e), this
                }
                getSort() {
                    return this._sort.getState()
                }
                resetSort() {
                    return this._sort.resetState(), this
                }
                sortAsc() {
                    return this._sort.sortAsc(), this
                }
                sortDesc() {
                    return this._sort.sortDesc(), this
                }
                sortBy(e) {
                    return this._sort.sortBy(e), this
                }
                isSortEmpty() {
                    return this._sort.isEmpty()
                }
                setPriceConversion(e) {
                    return this._priceConversion.setPriceConversion(e), this
                }
                getPriceConversion() {
                    return this._priceConversion.getState()
                }
                resetPriceConversion() {
                    return this._priceConversion.reset(), this
                }
                isPriceConversionsEmpty() {
                    return this._priceConversion.isEmpty()
                }
                setPreset(e) {
                    return this._preset = e, this
                }
                getPreset() {
                    return this._preset
                }
                resetPreset() {
                    return delete this._preset, this
                }
                setIndexFilters(e) {
                    return this._indexFilters = e, this
                }
                getIndexFilters() {
                    return this._indexFilters
                }
                resetIndexFilters() {
                    return delete this._indexFilters, this
                }
                doNotIgnoreUnknownFields() {
                    return this._ignoreUnknownFields = !1, this
                }
                ignoreUnknownFields() {
                    return this._ignoreUnknownFields = !0, this
                }
                getIgnoreUnknownFields() {
                    return this._ignoreUnknownFields
                }
                setMarkets(e) {
                    return this._markets = [...e], this
                }
                getMarkets() {
                    return this._markets
                }
                isMarketsEmpty() {
                    return 0 === this._markets.length
                }
                getWatchlist() {
                    return this.getSymbols().watchlist
                }
                setWatchlist(e) {
                    return this.setSymbols({ ...this.getSymbols(),
                        watchlist: e
                    }), this
                }
                resetWatchlist() {
                    return this._symbols.resetWatchlist(), this
                }
                resetParams() {
                    return this._filter2 = void 0, this.doNotIgnoreUnknownFields(), this.resetColumns(), this.resetFilters(), this.resetFilterOR(), this.resetOptions(), this.resetPriceConversion(), this.resetRange(), this.resetSymbols(), this.resetIndexFilters(), this.resetWatchlist(), this
                }
                constructor() {
                    this._filterCollection = new r.FilterCollection, this._filterCollectionOR = new r.FilterCollection, this._columns = new a.ColumnsCollection, this._ignoreUnknownFields = !1, this._options = new i.Options, this._priceConversion = new o.ScanPriceConversion, this._range = new l.Range, this._sort = new c.Sort, this._symbols = new n.Symbols, this._markets = []
                }
            }
        },
        619264(e, t, s) {
            "use strict";
            s.d(t, {
                Sort: () => r
            });
            class r {
                setState(e) {
                    return this._sort = e, this
                }
                getState() {
                    return { ...this._sort
                    }
                }
                sortBy(e) {
                    return this._sort.sortBy = e, this._sort.sortOrder || this.sortDesc(), this
                }
                sortAsc() {
                    return this._sort.sortBy && (this._sort.sortOrder = "asc"), this
                }
                sortDesc() {
                    return this._sort.sortBy && (this._sort.sortOrder = "desc"), this
                }
                resetState() {
                    return this._sort = {}, this
                }
                isEmpty() {
                    return 0 === Object.values(this._sort).length
                }
                constructor() {
                    this._sort = {}
                }
            }
        },
        486567(e, t, s) {
            "use strict";
            s.d(t, {
                Symbols: () => r
            });
            class r {
                setState(e) {
                    return this._symbols = e, this
                }
                getState() {
                    const e = this._symbols.query ? {
                            query: { ...this._symbols.query
                            }
                        } : {},
                        t = this._symbols.tickers ? {
                            tickers: [...this._symbols.tickers]
                        } : [],
                        s = this._symbols.groups ? {
                            groups: this._symbols.groups.map(e => ({
                                type: e.type,
                                values: [...e.values]
                            }))
                        } : {},
                        r = this._symbols.symbolset ? {
                            symbolset: [...this._symbols.symbolset]
                        } : [],
                        i = this._symbols.watchlist ? {
                            watchlist: {
                                id: this._symbols.watchlist.id
                            }
                        } : {};
                    return { ...e,
                        ...t,
                        ...s,
                        ...r,
                        ...void 0 === this._symbols.black_list_symbols ? {} : {
                            black_list_symbols: this._symbols.black_list_symbols
                        },
                        ...i
                    }
                }
                setTickers(e) {
                    return this._symbols.tickers = e, this
                }
                resetTickers() {
                    return this._symbols.tickers = [], this
                }
                setTypes(e) {
                    return this._symbols = { ...this._symbols,
                        query: { ...this._symbols.query,
                            types: e
                        }
                    }, this
                }
                resetTypes() {
                    return this._symbols = { ...this._symbols,
                        query: { ...this._symbols.query,
                            types: []
                        }
                    }, this
                }
                resetState() {
                    return this._symbols = {}, this
                }
                setGroups(e) {
                    return this._symbols.groups = e, this
                }
                resetGroups() {
                    return delete this._symbols.groups, this
                }
                setSymbolset(e) {
                    return this._symbols.symbolset = e, this
                }
                resetSymbolset() {
                    return this._symbols.symbolset = [], this
                }
                resetWatchlist() {
                    const {
                        watchlist: e,
                        ...t
                    } = this._symbols;
                    return this._symbols = t, this
                }
                isEmpty() {
                    return 0 === Object.values(this._symbols).length
                }
                constructor() {
                    this._symbols = {}
                }
            }
        },
        882030(e, t, s) {
            "use strict";
            s.d(t, {
                mutateSimpleDate: () => n
            });
            var r = s(724336),
                i = s(478243),
                o = s(800363);

            function n(e) {
                return e && (0, i.isNumber)(e) ? o.dateFormatFunctions["yyyy-MM-dd"]((0, r.getDateFromYYYYMMDD)(e), !0) : "—"
            }
        },
        103914(e, t, s) {
            "use strict";
            s.d(t, {
                hasSeasonals: () => i
            });
            var r = s(608996);

            function i(e, t, s) {
                return !((0, r.isBond)(e) || (0, r.isEconomicSymbol)(e) || (0, r.isOption)(e) || (0, r.isSpread)(e) || (0, r.isSymbolDelisted)(t) || (0, r.isStocksSymbol)(e, t ? ? []) && void 0 === s || void 0 !== s && function(e) {
                    const t = new Date(1e3 * e).getFullYear(),
                        s = (new Date).getFullYear();
                    return t === s
                }(s))
            }
        },
        878942(e, t, s) {
            "use strict";
            s.d(t, {
                SeasonalsAction: () => _
            });
            var r = s(93738),
                i = s(242936),
                o = s(935028),
                n = s(970049),
                a = s(608996),
                l = s(103914),
                c = s(320802),
                u = s(22597),
                h = s(69810);
            class _ extends u.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            (0, c.showSeasonalsDialog)()
                        }
                    })
                }
                static createAction() {
                    return new _
                }
                static checkAvailability(e, t, s, r) {
                    return Boolean(e && t && !(0, a.isDex)(r) && (0, l.hasSeasonals)(e, t, s))
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !_.checkAvailability(t.type, t.typespecs, t.first_bar_time_1d, t["exchange-info"])
                    }
                    return !0
                }
                constructor() {
                    const e = (0, h.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, i.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0,
                            n.appendEllipsis)(r.t(null, {
                            replace: {
                                symbol: t
                            }
                        }, s(685963))),
                        id: "SeasonalsDialog",
                        icon: s(627602),
                        category: o.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const a = (0, h.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(a)
                    }), this.updateExecute()
                }
            }
        },
        320802(e, t, s) {
            "use strict";
            s.d(t, {
                showSeasonalsDialog: () => o
            });
            var r = s(178674),
                i = s(339502);

            function o(e) {
                (0, r.serviceOrNull)(i.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("seasonals", e)
            }
        },
        415455(e, t, s) {
            "use strict";
            s.d(t, {
                showStockBondsDialog: () => o
            });
            var r = s(178674),
                i = s(339502);

            function o(e) {
                (0, r.serviceOrNull)(i.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("bonds", e)
            }
        },
        85406(e, t, s) {
            "use strict";
            s.d(t, {
                StockBondsAction: () => u
            });
            var r = s(93738),
                i = s(242936),
                o = s(935028),
                n = s(970049),
                a = s(22597),
                l = s(69810),
                c = s(415455);
            class u extends a.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            (0, c.showStockBondsDialog)()
                        }
                    })
                }
                static createAction() {
                    return new u
                }
                static checkAvailability(e, t, s) {
                    return Boolean(e && t && s)
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !u.checkAvailability(t.type, t.typespecs, t.has_bonds)
                    }
                    return !0
                }
                constructor() {
                    const e = (0, l.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, i.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, n.appendEllipsis)(r.t(null, {
                            replace: {
                                symbol: t
                            }
                        }, s(893576))),
                        id: "StockBonds",
                        icon: s(409455),
                        category: o.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const a = (0, l.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(a)
                    }), this.updateExecute()
                }
            }
        },
        633404(e, t, s) {
            "use strict";
            s.d(t, {
                AnalysisAction: () => _
            });
            var r = s(93738),
                i = s(242936),
                o = s(935028),
                n = s(970049),
                a = s(608996),
                l = s(520718),
                c = s(69810),
                u = s(22597),
                h = s(192360);
            class _ extends u.DialogAction {
                updateExecute() {
                    this.update({
                        onExecute: () => {
                            (0, l.showAnalysisDialog)()
                        }
                    })
                }
                static createAction() {
                    return (0, h.isSymbolAnalysisSupported)() ? new _ : null
                }
                static checkAvailability(e, t) {
                    return Boolean(e && t && ((0, a.isFundEtf)(e, t) || (0, a.isCorporateBond)(e, t) || (0, a.isGovernmentOnlyBond)(e, t)))
                }
                _isDisabled(e) {
                    if (e && "ok" === e.status) {
                        const {
                            values: t
                        } = e;
                        return !_.checkAvailability(t.type, t.typespecs)
                    }
                    return !0
                }
                constructor() {
                    const e = (0, c.activeProSymbolQuotesProvider)().requestedSymbol(),
                        t = e ? (0, i.splitSymbolName)(e)[1] : "";
                    super({
                        label: (0, n.appendEllipsis)(r.t(null, {
                            context: "profile_action",
                            replace: {
                                symbol: t
                            }
                        }, s(685575))),
                        id: "Analysis",
                        icon: s(859791),
                        category: o.GlobalSearchCategories.Function,
                        disabled: !0
                    });
                    const a = (0, c.activeProSymbolQuotesProvider)().quotes();
                    this.update({
                        disabled: this._isDisabled(a)
                    }), this.updateExecute()
                }
            }
        },
        192360(e, t, s) {
            "use strict";
            s.d(t, {
                isSymbolAnalysisSupported: () => i
            });
            var r = s(762304);

            function i() {
                return !(0, r.isFeaturesetEnabled)("widget")
            }
        },
        520718(e, t, s) {
            "use strict";
            s.d(t, {
                showAnalysisDialog: () => o
            });
            var r = s(178674),
                i = s(339502);

            function o(e) {
                (0, r.serviceOrNull)(i.PAGE_LAYOUT_SERVICE) ? .showAnalysisView("analysis", e)
            }
        },
        22597(e, t, s) {
            "use strict";
            s.d(t, {
                DialogAction: () => o
            });
            var r = s(935028),
                i = s(69810);
            class o extends r.GlobalAction {
                destroy() {
                    super.destroy()
                }
                _onQuotesUpdate(e) {
                    this.update({
                        disabled: this._isDisabled(e)
                    })
                }
                constructor(e) {
                    super({ ...e,
                        onStartListening: () => ((0, i.activeProSymbolQuotesProvider)().quotesUpdate().subscribe(this, this._onQuotesUpdate), () => (0, i.activeProSymbolQuotesProvider)().quotesUpdate().unsubscribe(this, this._onQuotesUpdate))
                    })
                }
            }
            o._getActiveProSymbolQuotesProvider = i.activeProSymbolQuotesProvider
        },
        935028(e, t, s) {
            "use strict";
            s.d(t, {
                GlobalAction: () => n,
                GlobalSearchCategories: () => o
            });
            var r = s(79619),
                i = s(544733),
                o = function(e) {
                    return e.Drawings = "drawingsActions", e.Function = "functionActions", e.Settings = "settingsActions", e
                }({});
            class n extends r.Action {
                constructor({
                    id: e,
                    category: t,
                    favourite: s,
                    onFavouriteClick: r,
                    hotkeyGroup: o,
                    hotkeyHash: n,
                    aliases: a,
                    optionsLoader: l,
                    onStartListening: c,
                    ...u
                }) {
                    super({
                        actionId: i.CommonActionId.UnknownAction,
                        options: { ...u,
                            doNotCloseOnClick: !0
                        },
                        id: e,
                        optionsLoader: l,
                        onStartListening: c
                    }), this.execute = () => {
                        super.execute()
                    }, this.getState = () => ({ ...super.getState(),
                        id: this._searchOptions.id,
                        category: this._searchOptions.category,
                        favourite: this._searchOptions.favourite,
                        onFavouriteClick: this._onFavouriteClick,
                        aliases: this._searchOptions.aliases
                    }), this.update = e => {
                        this._searchOptions = Object.assign(this._searchOptions, e), super.update(e)
                    }, this._onFavouriteClick = e => {
                        this._searchOptions.onFavouriteClick && (this.update({
                            favourite: !this._searchOptions.favourite
                        }), this._searchOptions.onFavouriteClick(e))
                    }, this._searchOptions = {
                        id: e,
                        category: t,
                        favourite: s,
                        onFavouriteClick: r,
                        aliases: a
                    }
                }
            }
        },
        724336(e, t, s) {
            "use strict";

            function r(e) {
                const [t, s, r] = function(e) {
                    const t = e.toString();
                    return [Number(t.slice(0, 4)), Number(t.slice(4, 6)), Number(t.slice(6))]
                }(e);
                return new Date(t, s - 1, r)
            }
            s.d(t, {
                getDateFromYYYYMMDD: () => r
            })
        },
        409455(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M17 4H6v19h15V10h1v14H5V3h12zm-3 2v2h1a3 3 0 0 1 3 3h-1a2 2 0 0 0-2-2h-3a2 2 0 1 0 0 4h3a3 3 0 1 1 0 6h-1v2h-1v-2h-1a3 3 0 0 1-3-3h1a2 2 0 0 0 2 2h3a2 2 0 1 0 0-4h-3a3 3 0 1 1 0-6h1V6zm11-.5-2.339 2.354-.707-.708L23.101 6H19V5h4.1l-1.146-1.146.707-.708z"/></svg>'
        },
        638890(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M15.5 4a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 1-1.413-1H13.5a.5.5 0 0 0-.5.5v5a.5.5 0 0 0 .5.5h.588a1.5 1.5 0 1 1-.001 1H13.5a1.5 1.5 0 0 1-1.5-1.499V9.5h-1.025A5 5 0 0 1 6 14l-.257-.007a5 5 0 0 1-4.736-4.736L1 9a5 5 0 0 1 5-5l.257.007A5 5 0 0 1 10.975 8.5H12V6.501A1.5 1.5 0 0 1 13.5 5h.588A1.5 1.5 0 0 1 15.5 4M6 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8m9.5 7a.5.5 0 1 0 .001 1.001A.5.5 0 0 0 15.5 12m-9-5.5A1.5 1.5 0 0 1 8 8H7a.5.5 0 0 0-.5-.5H5.438a.439.439 0 0 0 0 .876h1a1.561 1.561 0 0 1 .063 3.12V12H5.499v-.5A1.5 1.5 0 0 1 4 10h1a.5.5 0 0 0 .5.5h.938c.31 0 .562-.252.562-.562a.563.563 0 0 0-.562-.562h-1a1.439 1.439 0 0 1 0-2.876H5.5V6h1zm9-1.5a.5.5 0 1 0 .001 1.001A.5.5 0 0 0 15.5 5"/></svg>'
        },
        506767(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M22.5 7a2.5 2.5 0 1 1-2.45 3H18.5a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h1.55a2.501 2.501 0 1 1 0 1H18.5a1.5 1.5 0 0 1-1.5-1.5v-3h-2.023A5.999 5.999 0 0 1 3 14a6 6 0 0 1 11.978-.5H17v-3A1.5 1.5 0 0 1 18.5 9h1.55a2.5 2.5 0 0 1 2.45-2m0 10a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9 9a5 5 0 1 0 0 10A5 5 0 0 0 9 9m.5 2.013a1.7 1.7 0 0 1 1.5 1.688h-1a.7.7 0 0 0-.7-.7h-.55a.75.75 0 0 0 0 1.501h.5a1.749 1.749 0 0 1 .25 3.478V18h-1v-1.012A1.69 1.69 0 0 1 7 15.311h1c0 .38.309.69.69.69h.56a.75.75 0 0 0 0-1.499h-.5a1.75 1.75 0 0 1-.25-3.482V10h1zM22.5 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"/></svg>'
        },
        115568(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M15 16H2v-5h3V7h4v2h2V4h4zM3 15h2v-3H3zm3 0h2V8H6zm3 0h2v-5H9zm3 0h2V5h-2z"/></svg>'
        },
        898377(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M22 7v15H5v-6h4v-6h5v3h3V7zM6 21h3v-4H6zm4-10v10h3V11zm4 10h3v-7h-3zm4 0h3V8h-3z"/></svg>'
        },
        859791(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M9 12c1.296 0 2.493.232 3.385.629.445.197.837.447 1.124.748.289.304.49.684.491 1.123v2.46q.284-.184.615-.331c.892-.397 2.09-.63 3.385-.63 1.296 0 2.493.233 3.385.63.445.197.837.447 1.124.748.289.304.49.684.491 1.123v3c0 .438-.202.819-.491 1.123-.287.301-.679.55-1.124.748-.892.396-2.09.629-3.385.629-1.296 0-2.493-.233-3.385-.63-.445-.197-.837-.446-1.124-.747a1.8 1.8 0 0 1-.407-.642q-.316.22-.7.39c-.89.396-2.087.629-3.384.629s-2.493-.233-3.385-.63c-.445-.197-.837-.446-1.124-.747C4.202 21.319 4 20.938 4 20.5v-6c0-.439.202-.82.491-1.123.287-.302.679-.55 1.124-.748.892-.397 2.09-.63 3.385-.63m13 8.039a4.4 4.4 0 0 1-.615.332c-.892.396-2.09.629-3.385.629-1.296 0-2.493-.233-3.385-.63A4.3 4.3 0 0 1 14 20.04v1.46c0 .114.05.26.216.434.168.177.437.36.806.524.736.327 1.789.543 2.978.543s2.242-.216 2.979-.543c.368-.164.637-.347.805-.524.166-.174.216-.32.216-.433zm-17 .46c0 .114.05.26.216.434.168.177.437.36.805.524.737.327 1.79.543 2.979.543s2.242-.216 2.979-.543c.368-.164.637-.347.805-.524.166-.174.216-.32.216-.433v-1.46a4.4 4.4 0 0 1-.615.33c-.892.397-2.09.63-3.385.63-1.296 0-2.493-.233-3.385-.63A4.4 4.4 0 0 1 5 19.04zM18 17c-1.19 0-2.242.216-2.979.544-.368.164-.637.346-.805.523-.166.175-.216.32-.216.434s.05.259.216.433c.168.177.437.36.806.524.736.327 1.789.543 2.978.543s2.242-.216 2.979-.543c.368-.164.637-.347.805-.524.166-.174.216-.32.216-.433 0-.114-.05-.26-.216-.434-.168-.177-.437-.36-.805-.523C20.242 17.215 19.189 17 18 17m-5-.96a4.4 4.4 0 0 1-.615.332c-.892.396-2.09.629-3.385.629-1.296 0-2.493-.233-3.385-.63A4.3 4.3 0 0 1 5 16.04v1.46c0 .114.05.26.216.434.168.177.437.36.805.524.737.327 1.79.543 2.979.543s2.242-.216 2.979-.543c.368-.164.637-.347.805-.524.166-.174.216-.32.216-.433zM9 13c-1.19 0-2.242.216-2.979.544-.368.164-.637.346-.805.523-.166.175-.216.32-.216.434s.05.259.216.433c.168.178.437.36.805.524.737.327 1.79.543 2.979.543s2.242-.216 2.979-.543c.368-.164.637-.347.805-.524.166-.174.216-.32.216-.433 0-.114-.05-.26-.216-.434-.168-.177-.437-.36-.806-.523C11.243 13.215 10.19 13 9 13m12.5-4a2.5 2.5 0 1 1 0 5.002A2.5 2.5 0 0 1 21.5 9m.499-3.34L15.766 13l-.764-.63L21.235 5zM21.5 10a1.5 1.5 0 1 0 0 3.001 1.5 1.5 0 0 0 0-3m-6-6a2.5 2.5 0 1 1 0 5.002A2.5 2.5 0 0 1 15.5 4m0 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"/></svg>'
        },
        887663(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M8 12h8.17l2.958-5.981.896.443L17.286 12h.052l-.493 1h-.053l-3.322 6.72-.138.28H8v5H7V3h1zm0 7h4.71l2.967-6H8zm15-6h-5.04l.493-1H23z"/></svg>'
        },
        627602(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="m20.505 9.429.394.788a8.1 8.1 0 0 1 .502 6.013c1.407-.329 2.692-.172 4.103.283l.496.157-.178.484c-.781 2.22-2.725 3.86-4.678 4.576.55.572.926 1.253 1.27 1.875l.073.131.245.444-.445.239c-2.242 1.207-5 .408-6.614-1.355l-.531 1.402-.935-.354.515-1.36c-2.36.341-5.012-.774-5.998-3.108l-.198-.467.47-.19c.695-.284 1.412-.57 2.2-.71-1.542-2.241-1.42-4.175-.636-6.404l.16-.451.457.138c1.398.424 2.609 1.041 3.443 2.264a9.02 9.02 0 0 1 4.312-4.202l.917-.423.44-.203zM19.35 10.53a8.02 8.02 0 0 0-4.112 4.367l-.098.252-.446 1.14-.48-1.125c-.573-1.342-1.531-2.024-2.86-2.494-.604 2.083-.544 3.867 1.174 5.684l.753.832-1.123.003c-.796.003-1.508.221-2.283.522 1.056 1.768 3.497 2.53 5.486 1.866l.37-.123.21.327c1.131 1.762 3.483 2.685 5.407 1.968-.429-.754-.845-1.387-1.516-1.815l-1.026-.656 1.191-.255c1.8-.384 3.781-1.767 4.683-3.712-1.354-.364-2.54-.367-3.926.162l-1.087.415.447-1.075.097-.23a7.1 7.1 0 0 0-.206-5.918l-.178-.355zm-13.979 6.7-1.87 1.098-.506-.863 1.87-1.097zM12.5 6a6.49 6.49 0 0 1 5.2 2.599l-.716.715a5.5 5.5 0 1 0-7.67 7.67L8.6 17.7A6.5 6.5 0 0 1 12.5 6M4 12v1H2v-1zm1.43-4.274-.507.862-1.927-1.134.508-.861zM18.315 3.5 17.21 5.403l-.864-.502L17.45 3zM8.647 4.849l-.865.502-1.07-1.84.865-.502zM13 4h-1V2h1z"/></svg>'
        },
        796595(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M11.975 7.024a4.5 4.5 0 1 1-4.95 4.95q.509-.048.988-.186a3.5 3.5 0 1 0 3.775-3.775q.138-.48.187-.989M11.5 12c.926 0 1.73.506 2.161 1.25l-.866.5a1.494 1.494 0 0 0-2.59 0l-.865-.5A2.5 2.5 0 0 1 11.5 12m-1.194-2a.644.644 0 1 1 0 1.287.644.644 0 0 1 0-1.287m2.71 0a.644.644 0 1 1 0 1.287.644.644 0 0 1 0-1.287M6.5 2a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9m0 1a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m2.163 4.748a2.496 2.496 0 0 1-4.327 0L5.2 7.25a1.5 1.5 0 0 0 2.597 0zM5.143 5a.644.644 0 1 1 0 1.287.644.644 0 0 1 0-1.287m2.71 0a.644.644 0 1 1 0 1.287.644.644 0 0 1 0-1.287"/></svg>'
        },
        920718(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M18 11a7 7 0 1 1-7 7l.001-.064a8 8 0 0 0 1.005-.19Q12 17.871 12 18a6 6 0 1 0 5.745-5.994q.127-.492.19-1.005zm0 8c1.48 0 2.77.805 3.462 2l-.865.502a2.996 2.996 0 0 0-5.193 0l-.866-.501A4 4 0 0 1 18 19m-2-3a1 1 0 1 1 0 2 1 1 0 0 1 0-2m4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2M10 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14m0 1a6 6 0 1 0 0 12 6 6 0 0 0 0-12m3.46 7.998a3.993 3.993 0 0 1-6.923.001l.866-.501a2.996 2.996 0 0 0 5.193 0zM8 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2m4 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/></svg>'
        },
        161259(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M15 12.5 11.5 16l-.707-.707L13.086 13H4v-1h9.086l-2.293-2.293L11.5 9zM7.207 2.707 4.914 5H14v1H4.914l2.293 2.293L6.5 9 3 5.5 6.5 2z"/></svg>'
        },
        55878(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="m23.002 17.502-3.642 3.503-.693-.72 2.373-2.283H6v-1h15.04l-2.373-2.281.693-.721zM9.335 6.721 6.963 9.002h15.039v1H6.962l2.373 2.282-.693.72L5 9.503 8.642 6z"/></svg>'
        },
        860173(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M12 5h4v10H2V5.005l.356-.108 9-2.702.644-.193zm-9 9h12v-1h-2a3 3 0 1 1 0-6h2V6H3zm10-6a2 2 0 1 0 0 4h2V8zm0 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2M5.492 5H11V3.345z"/></svg>'
        },
        17930(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M18 9h4.999v14.002H4V9.009L18 4zM5 22.002h16.999v-2h-2.998a4.001 4.001 0 0 1 0-8.002h2.998v-2H5zM19.001 13a3.002 3.002 0 0 0 0 6.003h2.998V13zM19 15a1 1 0 1 1 0 2 1 1 0 0 1 0-2M6.993 9H17V5.42z"/></svg>'
        }
    }
]);