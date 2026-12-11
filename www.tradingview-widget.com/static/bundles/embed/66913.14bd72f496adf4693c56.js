(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [66913], {
        914487(e, t) {
            var r;
            ! function() {
                "use strict";
                var o = {}.hasOwnProperty;

                function n() {
                    for (var e = [], t = 0; t < arguments.length; t++) {
                        var r = arguments[t];
                        if (r) {
                            var l = typeof r;
                            if ("string" === l || "number" === l) e.push(r);
                            else if (Array.isArray(r) && r.length) {
                                var a = n.apply(null, r);
                                a && e.push(a)
                            } else if ("object" === l)
                                for (var s in r) o.call(r, s) && r[s] && e.push(s)
                        }
                    }
                    return e.join(" ")
                }
                e.exports ? (n.default = n, e.exports = n) : void 0 === (r = function() {
                    return n
                }.apply(t, [])) || (e.exports = r)
            }()
        },
        671011(e) {
            "use strict";
            var t = Object.prototype.hasOwnProperty;

            function r(e, t) {
                return e === t ? 0 !== e || 0 !== t || 1 / e == 1 / t : e != e && t != t
            }
            e.exports = function(e, o) {
                if (r(e, o)) return !0;
                if ("object" != typeof e || null === e || "object" != typeof o || null === o) return !1;
                var n = Object.keys(e),
                    l = Object.keys(o);
                if (n.length !== l.length) return !1;
                for (var a = 0; a < n.length; a++)
                    if (!t.call(o, n[a]) || !r(e[n[a]], o[n[a]])) return !1;
                return !0
            }
        },
        232710(e, t, r) {
            "use strict";
            r.d(t, {
                ExchangeGroup: () => o,
                getExchangesGroupName: () => l
            });
            var o = function(e) {
                    return e.NorthAmerica = "North America", e.Europe = "Europe", e.MiddleEastAfrica = "Middle East / Africa", e.MexicoSouthAmerica = "Mexico and South America", e.AsiaPacific = "Asia / Pacific", e.Worldwide = "Worldwide", e.Cryptocurrency = "Cryptocurrency", e.Forex = "Forex", e.AllExchanges = "AllExchanges", e.Others = "Others", e.Economy = "Economy", e
                }({}),
                n = r(93738);

            function l() {
                return {
                    [o.NorthAmerica]: n.t(null, void 0, r(689716)),
                    [o.Europe]: n.t(null, void 0, r(952367)),
                    [o.MiddleEastAfrica]: n.t(null, void 0, r(603065)),
                    [o.MexicoSouthAmerica]: n.t(null, void 0, r(598247)),
                    [o.AsiaPacific]: n.t(null, void 0, r(764171)),
                    [o.Worldwide]: n.t(null, void 0, r(513953)),
                    [o.Cryptocurrency]: n.t(null, void 0, r(299966)),
                    [o.Forex]: n.t(null, void 0, r(497569)),
                    [o.Others]: n.t(null, void 0, r(970909)),
                    [o.Economy]: n.t(null, void 0, r(176378))
                }
            }
        },
        731417(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchSettingsKey: () => o
            });
            var o = function(e) {
                return e.CompareDialogRecentSymbols = "CompareDialog.recent", e.SymbolSearchRecentSymbols = "SymbolSearch.recent", e.SelectedSymbolType = "symboledit.filter", e.SelectedSearchSource = "symboledit.exchangefilter", e.SelectedSearchSources = "symboledit.selectedSearchSources", e.SelectedSymbolSearchFilterValues = "selectedSymbolSearchFilterValues", e.TradableEnabled = "symboledit.tradable", e.AccountTradableEnabled = "symboledit.accountTradable", e.MultiSearchLastActiveTab = "MultiSearchDialog.LastActiveTab", e.MultiSearchLastActiveOptionValue = "MultiSearchDialog.LastActiveOptionValue", e
            }({})
        },
        585470(e, t, r) {
            "use strict";
            r.d(t, {
                FilterParam: () => o
            });
            var o = function(e) {
                return e.ResultList = "result_list", e.Country = "country", e.Exchange = "exchange", e
            }({})
        },
        608024(e, t, r) {
            "use strict";
            r.d(t, {
                QualifiedSources: () => o,
                qualifyProName: () => l
            });
            r(762304);
            var o, n = r(895327);

            function l(e) {
                return e
            }! function(e) {
                function t(e) {
                    return e.pro_name
                }

                function r(e) {
                    return e.pro_name
                }
                e.fromQuotesSnapshot = function(e) {
                        return "error" === e.status ? e.symbolname : e.values.pro_name
                    }, e.fromQuotesResponse = function(e) {
                        const {
                            values: r,
                            symbolname: o,
                            status: n
                        } = e;
                        return "error" === n && o ? o : t(r)
                    }, e.fromQuotes = t,
                    e.fromSymbolSearchResult = function(e, t) {
                        {
                            const {
                                exchange: r
                            } = e, {
                                symbol: o,
                                prefix: l
                            } = t ? ? e;
                            return (0, n.getSymbolFullName)({
                                name: o,
                                exchange: r,
                                prefix: l
                            })
                        }
                    }, e.fromSymbolInfo = r, e.fromSymbolMessage = function(e, t) {
                        return "symbol_resolved" === t.method ? r(t.params[1]) : e
                    }
            }(o || (o = {}))
        },
        895327(e, t, r) {
            "use strict";

            function o(e) {
                if (e.fullName) return e.fullName;
                let t;
                return t = e.prefix || e.exchange ? (e.prefix || e.exchange) + ":" + e.name : e.name, t.replace(/<\/?[^>]+(>|$)/g, "")
            }
            r.d(t, {
                getSymbolFullName: () => o
            })
        },
        700090(e, t, r) {
            "use strict";

            function o(e) {
                return e.hasOwnProperty("exchange")
            }

            function n(e) {
                return void 0 !== e.grouped_symbols || void 0 !== e.contracts
            }
            async function l() {
                return {
                    symbols: [],
                    symbols_remaining: 0
                }
            }
            r.d(t, {
                getEmptySearch: () => l,
                isExpandableResult: () => n,
                isSymbolSearchResult: () => o
            })
        },
        205803(e, t, r) {
            "use strict";
            r.d(t, {
                FILTER_DEFAULT_VALUE: () => s,
                TAB_SELECT_FILTER_MAP: () => p,
                TAB_SOURCE_FILTER_MAP: () => h
            });
            var o = r(93738);
            const n = () => [{
                name: o.t(null, {
                    context: "symbols_type"
                }, r(350146)),
                value: "",
                search_type: "undefined"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(555510)),
                value: "stocks",
                search_type: "stocks"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(564917)),
                value: "funds",
                search_type: "funds"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(505079)),
                value: "futures",
                search_type: "futures"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(97997)),
                value: "forex",
                search_type: "forex"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(384597)),
                value: "cfd",
                search_type: "cfd"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(655235)),
                value: "bitcoin,crypto",
                search_type: "crypto"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(927411)),
                value: "index",
                search_type: "index"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(765440)),
                value: "bond",
                search_type: "bond"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(548322)),
                value: "economic",
                search_type: "economic"
            }, {
                name: o.t(null, {
                    context: "symbols_type"
                }, r(79600)),
                value: "options",
                search_type: "options"
            }];
            (Object.getOwnPropertyDescriptor(n, "name") || {}).writable || Object.defineProperty(n, "name", {
                value: "default",
                configurable: !0
            });
            const l = () => [{
                type: "tabs",
                urlParam: "search_type",
                tabs: [{
                    value: "undefined",
                    title: o.t(null, void 0, r(233690)),
                    filters: []
                }, {
                    value: "economic",
                    title: o.t(null, void 0, r(176378)),
                    filters: [{
                        type: "source-select",
                        urlParam: {
                            byCountry: "country",
                            byExchange: "exchange"
                        },
                        id: "economic-country-select",
                        allSearchSourcesTitle: o.t(null, void 0, r(513308)),
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(328502)),
                        groups: ["North America", "Europe", "Middle East / Africa", "Mexico and South America", "Asia / Pacific"]
                    }, {
                        type: "select",
                        id: "economic-source-select",
                        urlParam: "source_id",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(321089)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(289280)),
                            analyticsLabel: "All sources"
                        }, {
                            value: "__WB",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(336112)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(258760))
                        }, {
                            value: "__EUROSTAT",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(628472))
                        }, {
                            value: "__AKAMAI",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(993168))
                        }, {
                            value: "__TI",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(77012))
                        }, {
                            value: "__OECD",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(117810)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(520040))
                        }, {
                            value: "__WEF",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(859955)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(790466))
                        }, {
                            value: "__WIF",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(345609)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(714145))
                        }, {
                            value: "USBLS",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(125464)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(969613))
                        }, {
                            value: "USFR",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(11062))
                        }, {
                            value: "__SIPRI",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(871727)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(770982))
                        }, {
                            value: "__IEP",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(832866)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(377742))
                        }, {
                            value: "USBEA",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(543550)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(897029))
                        }, {
                            value: "__WGC",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(261585)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(832947))
                        }, {
                            value: "USCB",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(789319)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(399451))
                        }, {
                            value: "__BCEAO",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(854661)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(54649))
                        }, {
                            value: "__IMF",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(840187)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(665689))
                        }, {
                            value: "__UEIA",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(599807)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(627504))
                        }, {
                            value: "CASC",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(654440)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(917805))
                        }, {
                            value: "GBONS",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(978294)),
                            shortTitle: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(450550))
                        }, {
                            value: "NOSN",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(863236))
                        }]
                    }, {
                        type: "select",
                        id: "economic-category-select",
                        urlParam: "economic_category",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(580568)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(977767)),
                            analyticsLabel: "All categories"
                        }, {
                            value: "gdp",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(41540))
                        }, {
                            value: "lbr",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(815741))
                        }, {
                            value: "prce",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(536333))
                        }, {
                            value: "hlth",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(222002))
                        }, {
                            value: "mny",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(754490))
                        }, {
                            value: "trd",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(239929))
                        }, {
                            value: "gov",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(834634))
                        }, {
                            value: "bsnss",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(385162))
                        }, {
                            value: "cnsm",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(68513))
                        }, {
                            value: "hse",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(201574))
                        }, {
                            value: "txs",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(276833))
                        }]
                    }]
                }, {
                    value: "stocks",
                    title: o.t(null, void 0, r(522014)),
                    filters: [{
                        type: "source-select",
                        urlParam: {
                            byCountry: "country",
                            byExchange: "exchange"
                        },
                        id: "stocks-country-select",
                        allSearchSourcesTitle: o.t(null, void 0, r(513308)),
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(328502)),
                        groups: ["North America", "Europe", "Middle East / Africa", "Mexico and South America", "Asia / Pacific"]
                    }, {
                        type: "select",
                        id: "stock-type-select",
                        urlParam: "search_type",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(662834)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(761364)),
                            analyticsLabel: "All types"
                        }, {
                            value: "common_stock",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(450273))
                        }, {
                            value: "preferred_stock",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(487404))
                        }, {
                            value: "depository_receipt",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(292020))
                        }, {
                            value: "warrant",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(455404))
                        }, {
                            value: "ipo_stock",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(67835))
                        }]
                    }, {
                        type: "select",
                        id: "stock-sector-select",
                        urlParam: "sector",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(895176)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(502553)),
                            analyticsLabel: "All sectors"
                        }, {
                            value: "Commercial Services",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(301593))
                        }, {
                            value: "Communications",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(934246))
                        }, {
                            value: "Consumer Durables",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(273943))
                        }, {
                            value: "Consumer Non-Durables",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(24655))
                        }, {
                            value: "Consumer Services",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(24492))
                        }, {
                            value: "Distribution Services",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(294810))
                        }, {
                            value: "Electronic Technology",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(612075))
                        }, {
                            value: "Energy Minerals",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(662481))
                        }, {
                            value: "Finance",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(691189))
                        }, {
                            value: "Government",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(53559))
                        }, {
                            value: "Health Services",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(601349))
                        }, {
                            value: "Health Technology",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(152805))
                        }, {
                            value: "Industrial Services",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(159759))
                        }, {
                            value: "Miscellaneous",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(367763))
                        }, {
                            value: "Non-Energy Minerals",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(19142))
                        }, {
                            value: "Process Industries",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(712198))
                        }, {
                            value: "Producer Manufacturing",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(996420))
                        }, {
                            value: "Retail Trade",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(367582))
                        }, {
                            value: "Technology Services",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(284677))
                        }, {
                            value: "Transportation",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(432738))
                        }, {
                            value: "Utilities",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(343284))
                        }]
                    }]
                }, {
                    value: "futures",
                    title: o.t(null, void 0, r(943903)),
                    filters: [{
                        type: "source-select",
                        urlParam: {
                            byCountry: "country",
                            byExchange: "exchange"
                        },
                        id: "futures-country-select",
                        allSearchSourcesTitle: o.t(null, void 0, r(513308)),
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(328502)),
                        groups: ["North America", "Europe", "Middle East / Africa", "Mexico and South America", "Asia / Pacific"]
                    }, {
                        type: "select",
                        id: "futures-category-select",
                        urlParam: "product",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(580568)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(977767)),
                            analyticsLabel: "All categories"
                        }, {
                            value: "Financial/Equity",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(746792))
                        }, {
                            value: "Financial/Index",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(721762))
                        }, {
                            value: "Financial/Currency",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(59858))
                        }, {
                            value: "Financial/InterestRate",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(601551))
                        }, {
                            value: "Commodity/Energy",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(233890))
                        }, {
                            value: "Commodity/Agriculture",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(446767))
                        }, {
                            value: "Commodity/Metals",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(761122))
                        }, {
                            value: "Commodity/Weather",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(911862))
                        }, {
                            value: "Commodity/BuildingMaterials",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(137353))
                        }, {
                            value: "Commodity/Chemicals",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(338197))
                        }]
                    }]
                }, {
                    value: "funds",
                    title: o.t(null, void 0, r(480461)),
                    filters: [{
                        type: "source-select",
                        urlParam: {
                            byCountry: "country",
                            byExchange: "exchange"
                        },
                        id: "funds-country-select",
                        allSearchSourcesTitle: o.t(null, void 0, r(513308)),
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(328502)),
                        groups: ["North America", "Europe", "Middle East / Africa", "Mexico and South America", "Asia / Pacific"]
                    }, {
                        type: "select",
                        id: "funds-type-select",
                        urlParam: "search_type",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(662834)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(761364)),
                            analyticsLabel: "All types"
                        }, {
                            value: "etf",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(227860))
                        }, {
                            value: "mutual_fund",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(957798))
                        }, {
                            value: "trust_fund",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(937935))
                        }, {
                            value: "reit",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(950174))
                        }]
                    }]
                }, {
                    value: "crypto",
                    title: o.t(null, void 0, r(882411)),
                    filters: [{
                        type: "source-select",
                        urlParam: {
                            byCountry: "country",
                            byExchange: "exchange"
                        },
                        id: "crypto-exchange-select",
                        groups: ["Cryptocurrency", "Forex"]
                    }, {
                        type: "select",
                        id: "crypto-type-select",
                        urlParam: "search_type",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(662834)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(761364)),
                            analyticsLabel: "All types"
                        }, {
                            value: "crypto_spot",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(437356))
                        }, {
                            value: "crypto_swap",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(169145))
                        }, {
                            value: "crypto_futures",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(20611))
                        }, {
                            value: "crypto_index",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(597200))
                        }, {
                            value: "crypto_fundamental",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(987434))
                        }]
                    }, {
                        type: "select",
                        id: "crypto-exchange-type-select",
                        urlParam: "centralization",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(344781)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(365340)),
                            analyticsLabel: "All exchange types"
                        }, {
                            value: "cex",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(181305))
                        }, {
                            value: "dex",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(328545))
                        }]
                    }]
                }, {
                    value: "forex",
                    title: o.t(null, void 0, r(255093)),
                    filters: [{
                        type: "source-select",
                        urlParam: "exchange",
                        id: "forex-exchange-select",
                        groups: ["Forex"]
                    }]
                }, {
                    value: "index",
                    title: o.t(null, void 0, r(562667)),
                    filters: [{
                        type: "source-select",
                        urlParam: {
                            byCountry: "country",
                            byExchange: "exchange"
                        },
                        id: "index-exchange-select",
                        groups: ["North America", "Europe", "Middle East / Africa", "Mexico and South America", "Asia / Pacific", "Forex"]
                    }]
                }, {
                    value: "bond",
                    title: o.t(null, void 0, r(243464)),
                    filters: [{
                        type: "source-select",
                        urlParam: {
                            byCountry: "country",
                            byExchange: "exchange"
                        },
                        id: "bond-country-select",
                        allSearchSourcesTitle: o.t(null, void 0, r(513308)),
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(328502)),
                        groups: ["North America", "Europe", "Middle East / Africa", "Mexico and South America", "Asia / Pacific"]
                    }, {
                        type: "select",
                        urlParam: "search_type",
                        id: "bond-type-select",
                        label: o.t(null, {
                            context: "symbol_search_filter_label"
                        }, r(662834)),
                        options: [{
                            value: null,
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(761364)),
                            analyticsLabel: "All types"
                        }, {
                            value: "bond_gov",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(834634))
                        }, {
                            value: "bond_corp",
                            title: o.t(null, {
                                context: "symbol_search_filter"
                            }, r(675443))
                        }]
                    }]
                }, {
                    value: "options",
                    title: o.t(null, void 0, r(587464)),
                    filters: []
                }]
            }];
            (Object.getOwnPropertyDescriptor(l, "name") || {}).writable || Object.defineProperty(l, "name", {
                value: "default",
                configurable: !0
            });
            const a = l,
                s = null;

            function i(e) {
                return "source-select" === e.type
            }

            function c(e) {
                return "select" === e.type
            }
            const u = new Map(a()[0].tabs.map(e => [e.value, e.filters.filter(c)])),
                d = new Map(a()[0].tabs.map(e => [e.value, e.filters.filter(i)[0]])),
                h = {},
                p = {};
            n().forEach(({
                value: e,
                search_type: t
            }) => {
                const r = d.get(t);
                r && (h[e] = {
                    allSearchSourcesTitle: r.allSearchSourcesTitle,
                    label: r.label,
                    value: r.groups
                });
                const o = u.get(t);
                o && o.length > 0 && (p[e] = o)
            })
        },
        960315(e, t, r) {
            "use strict";

            function o(e, t) {
                return {
                    dangerousTitleHTML: e,
                    dangerousDescriptionHTML: t
                }
            }

            function n(e) {
                return {
                    dangerousDescriptionHTML: e
                }
            }
            r.d(t, {
                getSearchResultItemDescription: () => n,
                getSearchResultItemText: () => o
            })
        },
        435652(e, t, r) {
            "use strict";
            r.d(t, {
                createSearchSources: () => i,
                filterSearchSources: () => a,
                isAllSearchSourcesSelected: () => l,
                splitSearchSourcesByGroup: () => s
            });
            var o = r(232710);
            const n = [o.ExchangeGroup.NorthAmerica, o.ExchangeGroup.Europe, o.ExchangeGroup.MiddleEastAfrica, o.ExchangeGroup.MexicoSouthAmerica, o.ExchangeGroup.AsiaPacific, o.ExchangeGroup.Cryptocurrency, o.ExchangeGroup.Forex, o.ExchangeGroup.Economy];

            function l(e) {
                return e.group() === o.ExchangeGroup.AllExchanges
            }

            function a(e, t) {
                return e.filter(e => e.includes(t))
            }

            function s(e) {
                const t = new Map;
                e.forEach(e => {
                    t.has(e.group()) ? t.get(e.group()).push(e) : t.set(e.group(), [e])
                });
                for (const e of t.values()) {
                    e[0].group() !== o.ExchangeGroup.NorthAmerica && e.sort((e, t) => e.name().toLowerCase() > t.name().toLowerCase() ? 1 : -1)
                }
                return new Map([...t.entries()].sort(([e], [t]) => n.indexOf(e) - n.indexOf(t)))
            }

            function i(e, t) {
                return t.map(t => new e(t))
            }
        },
        950670(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchItemsDialogContext: () => o
            });
            const o = r(779474).createContext(null)
        },
        63396(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchItemsDialog: () => Jl
            });
            var o = r(413274),
                n = r(779474),
                l = r(742986),
                a = r(914487),
                s = r.n(a),
                i = r(762304),
                c = r(93738),
                u = r(31591),
                d = r(895327),
                h = function(e) {
                    return e.Init = "init", e.Var = "var", e.Operator = "operator", e
                }({});

            function p(e) {
                const t = function(e) {
                    let t, r = 0,
                        o = 0;
                    for (let n = 0; n < e.length; n++) {
                        const l = e[n];
                        if (l.type !== u.TokenType.Whitespace) switch (r) {
                            case 0:
                                if (l.type !== u.TokenType.Number || 1 !== +l.value) return [];
                                r = 1;
                                break;
                            case 1:
                                if (1 !== r || l.type !== u.TokenType.Divide) return [];
                                r = 2, t = n + 1;
                                break;
                            case 2:
                                if (l.type === u.TokenType.OpenBrace) r = 3, o = 1;
                                else if ((0, u.isBinaryOperator)(l.type)) return [];
                                break;
                            case 3:
                                l.type === u.TokenType.OpenBrace ? o++ : l.type === u.TokenType.CloseBrace && (o--, o <= 0 && (r = 2))
                        }
                    }
                    return e.slice(t)
                }(e);
                return t.length ? (0, u.factorOutBraces)(t) : (0, u.factorOutBraces)((0, u.tokenize)("1/(" + m(e) + ")"))
            }

            function m(e) {
                return e.reduce((e, t) => t.type === u.TokenType.Symbol && u.symbolTokenEscapeRe.test(t.value) ? e + `'${t.value}'` : e + t.value, "")
            }

            function f(e) {
                const t = function(e) {
                    const t = (0, u.tokenize)(e),
                        r = [];
                    return t.forEach(e => {
                        if (e.type !== u.TokenType.Symbol) return;
                        const [t] = (0, u.parseToken)(e);
                        t && r.push(t)
                    }), r
                }(e);
                if (1 === t.length) return t[0]
            }

            function y(e, t, r) {
                const o = e.value,
                    [n, l] = g(e, r),
                    a = (0, d.getSymbolFullName)(t),
                    s = u.symbolTokenEscapeRe.test(a) ? `'${a}'` : a;
                return [o.substring(0, l) + s + o.substring(l + n.length), l + s.length]
            }

            function g(e, t) {
                const {
                    value: r,
                    selectionStart: o
                } = e, n = (0, u.tokenize)(t ? r.toUpperCase() : r), l = (0, u.getTokenAtPos)(n, o || 0);
                return [l ? .value || "", l ? l.offset : r.length, n]
            }
            var S = r(960315),
                v = r(153855),
                b = r(441035),
                x = r(731417),
                _ = r(831431),
                C = r(958409);

            function T(e) {
                const t = function(e) {
                    const t = null === e ? null : e();
                    return t && t.connectStatus() === _.ConnectionStatus.Connected ? t.activeBroker() : null
                }(e);
                return t ? {
                    broker: t,
                    accountMetainfo: (0, C.default)(() => t.accountMetainfo())
                } : null
            }

            function k(e) {
                const t = function(e) {
                        const [t, r] = (0, n.useState)(() => T(e));
                        return (0, n.useEffect)(() => {
                            const t = null === e ? null : e(),
                                o = () => {
                                    r(T(e))
                                };
                            return t && (t.onBrokerChange.subscribe(null, o), t.onConnectionStatusChange.subscribe(null, o)), () => {
                                t && (t.onBrokerChange.unsubscribe(null, o), t.onConnectionStatusChange.unsubscribe(null, o))
                            }
                        }, [e]), t
                    }(e),
                    r = t ? .broker ? ? null,
                    o = (0, n.useMemo)(() => function(e) {
                        if (e && e.metainfo().configFlags.supportSymbolSearch) return e.metainfo().backendBrokerName || e.metainfo().id.toLowerCase();
                        return
                    }(r), [r]),
                    l = (0, n.useMemo)(() => function(e, t) {
                        if (t) return e ? .metainfo().title;
                        return
                    }(r, o), [r, o]),
                    a = (0, n.useMemo)(() => function(e) {
                        if (e) return {
                            logoMiniUrl: e.metainfo().logoMiniUrl,
                            logoMiniBlackUrl: e.metainfo().logoMiniBlackUrl,
                            logoMiniInlineSvg: e.metainfo().logoMiniInlineSvg
                        };
                        return
                    }(r), [r]),
                    s = (0, n.useMemo)(() => function(e) {
                        if (e) {
                            const t = e.metainfo().configFlags.supportUnhideSymbolSearchGroups;
                            if (e.connectionStatus() === _.ConnectionStatus.Connected && t && e.unhideSymbolSearchGroups) return e.unhideSymbolSearchGroups().join(",")
                        }
                        return
                    }(r), [r]),
                    i = (0, n.useMemo)(() => function(e) {
                        return Boolean(e ? .metainfo().configFlags.supportDisplayBrokerNameInSymbolSearch)
                    }(r), [r]),
                    [c, u] = (0, n.useState)(() => b.getBool(x.SymbolSearchSettingsKey.TradableEnabled, !0));
                return (0, n.useEffect)(() => {
                    b.setValue(x.SymbolSearchSettingsKey.TradableEnabled, c)
                }, [c]), {
                    brokerWrapper: t,
                    brokerId: o,
                    brokerTitle: l,
                    brokerLogoInfo: a,
                    isBrokerChecked: c,
                    setIsBrokerChecked: u,
                    displayBrokerSymbol: i,
                    unhideSymbolSearchGroups: s
                }
            }
            var M = r(662033),
                I = r(232710);

            function w(e) {
                const [t, r] = (0, n.useState)(() => {
                    const {
                        searchSources: t
                    } = e, r = b.getJSON(x.SymbolSearchSettingsKey.SelectedSearchSources, {}), o = {};
                    return Object.keys(r).forEach(e => {
                        const n = t.find(t => t.value() === r[e]);
                        n && (o[e] = n)
                    }), o
                });
                return [t, (0, n.useCallback)((e, t) => {
                    r(r => {
                        const o = { ...r,
                            [e]: t
                        };
                        return function(e) {
                            const t = {};
                            Object.keys(e).forEach(r => {
                                t[r] = e[r].value()
                            }), b.setJSON(x.SymbolSearchSettingsKey.SelectedSearchSources, t)
                        }(o), o
                    })
                }, [])]
            }
            var E = r(826408);
            var A = r(205803),
                P = r(428329),
                N = r(727516);
            const j = new Set(["pro_name", "short_name", "description", "exchange", "type", "country_code", "provider_id", "logo", "source-logoid", "update_mode", "typespecs", "source", "source2"]);
            async function R() {
                return async function(e) {
                    const t = [],
                        r = await (0, N.snapshoter)().getSnapshotsForAll(e, j);
                    return r.filter(O).forEach(e => {
                        const {
                            values: {
                                short_name: r,
                                pro_name: o,
                                description: n,
                                type: l,
                                logo: a,
                                "source-logoid": s,
                                country_code: i,
                                provider_id: c,
                                update_mode: u,
                                typespecs: d,
                                source: h,
                                source2: p
                            }
                        } = e;
                        n && l && t.push({
                            full_name: o,
                            symbol: "spread" === l ? o : r,
                            exchange: "spread" === l ? null : (0, P.getExchange)(o),
                            description: n,
                            type: l,
                            typespecs: d,
                            logo: a,
                            source_logoid: s,
                            country: i ? .toLowerCase(),
                            provider_id: c ? .toLowerCase(),
                            params: "endofday" === u ? ["eod"] : void 0,
                            source: h,
                            source2: p
                        })
                    }), t
                }(b.getJSON(x.SymbolSearchSettingsKey.SymbolSearchRecentSymbols, []).filter(e => "string" == typeof e))
            }
            async function L(e) {
                const t = await async function(e) {
                    const t = await (0, N.snapshoter)().getSnapshot(e, j);
                    return O(t) ? t.values.pro_name : null
                }(e);
                null !== t && B(t)
            }

            function B(e) {
                if ("string" != typeof e) return;
                const t = new Set(b.getJSON(x.SymbolSearchSettingsKey.SymbolSearchRecentSymbols, []));
                t.has(e) && t.delete(e), t.has(null) && t.delete(null), b.setJSON(x.SymbolSearchSettingsKey.SymbolSearchRecentSymbols, [e, ...t].slice(0, 30))
            }

            function O(e) {
                return "error" !== e.status
            }
            var F = r(117746),
                D = r(242936);
            const G = "title-TmSQS8Cd";

            function V(e) {
                const t = (0, D.splitSymbolName)(e.symbol)[1];
                return (0, o.jsx)("span", {
                    className: G,
                    children: c.t(null, {
                        replace: {
                            symbolName: t
                        }
                    }, r(901527))
                })
            }
            var z = r(867481),
                W = r(809436),
                K = r(661737),
                U = r(950670),
                q = r(313329),
                Q = r(2254),
                H = r(435652);
            const Z = "childrenWrapper-vXCQTQVR",
                $ = "container-vXCQTQVR";

            function X(e) {
                const {
                    children: t,
                    className: r
                } = e;
                return (0, o.jsx)("div", {
                    className: s()($, r),
                    children: (0, o.jsx)("div", {
                        className: Z,
                        children: t
                    })
                })
            }
            const J = "title-dGR41KPE";

            function Y(e) {
                const {
                    className: t,
                    children: r,
                    ...n
                } = e;
                return (0, o.jsx)("div", { ...n,
                    className: s()(J, t),
                    children: r
                })
            }
            var ee = r(562229),
                te = r(344875),
                re = r(495001),
                oe = r(580223),
                ne = r(399839),
                le = r(124853),
                ae = r.n(le);
            const se = "wrap-Omyev3BC",
                ie = "container-Omyev3BC",
                ce = "iconWrap-Omyev3BC",
                ue = "icon-Omyev3BC",
                de = "title-Omyev3BC",
                he = "highlighted-Omyev3BC",
                pe = "description-Omyev3BC",
                me = "mobile-Omyev3BC",
                fe = "allSelected-Omyev3BC",
                ye = "desktop-Omyev3BC",
                ge = "allSelectedIcon-Omyev3BC",
                Se = "selected-Omyev3BC",
                ve = "focused-Omyev3BC",
                be = "titleWithoutDesc-Omyev3BC",
                xe = "textBlock-Omyev3BC",
                _e = "bordered-Omyev3BC";

            function Ce(e) {
                const {
                    searchSource: t,
                    onClick: r,
                    queryString: l,
                    isFocused: a,
                    id: i
                } = e, {
                    selectedSearchSource: c,
                    isAllSearchSourcesSelected: u,
                    allSearchSourcesTitle: d,
                    isMobile: h
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), p = (0, E.ensureNotNull)(c).value(), m = u(t), f = p ? t.value() === p : m, y = (0, n.useMemo)(() => (0, re.createRegExpList)(l), [l]), g = t.description(), S = g && !m, v = oe.isSeparateSymbolSearchTabs && m && d ? d : t.name(), b = s()(ie, h ? me : ye, f && Se, a && ve, m && fe, m && !1, !m && h && _e);
                return (0, o.jsx)("div", {
                    className: s()(!h && se, m && !1),
                    onClick: r,
                    id: i,
                    children: (0, o.jsxs)("div", {
                        className: b,
                        children: [(0, o.jsx)("div", {
                            className: ce,
                            children: m ? (0, o.jsx)(z.Icon, {
                                className: s()(ue, ge),
                                icon: ae()
                            }) : (0, o.jsx)(ne.SymbolSearchFlag, {
                                className: ue,
                                country: t.country(),
                                providerId: t.providerId(),
                                sourceId: t.sourceId()
                            })
                        }), (0, o.jsxs)("div", {
                            className: xe,
                            children: [(0, o.jsx)("div", {
                                className: s()(de, !S && !h && be),
                                children: (0, o.jsx)(te.HighlightedText, {
                                    className: s()(f && he),
                                    queryString: l,
                                    text: v,
                                    rules: y
                                })
                            }), S && (0, o.jsx)("div", {
                                className: s()(pe, "apply-overflow-tooltip"),
                                children: (0, o.jsx)(te.HighlightedText, {
                                    className: he,
                                    queryString: l,
                                    rules: y,
                                    text: g
                                })
                            })]
                        })]
                    })
                })
            }
            var Te = r(906810),
                ke = r(482514),
                Me = r(414417),
                Ie = r(535122),
                we = r(386971),
                Ee = r(567929),
                Ae = r.n(Ee),
                Pe = r(565764),
                Ne = r.n(Pe);
            const je = "contentList-aBWtRQom",
                Re = "contentListDesktop-aBWtRQom",
                Le = "searchSourceItemsContainer-aBWtRQom",
                Be = "oneColumn-aBWtRQom",
                Oe = "searchSourceItemsContainerDesktop-aBWtRQom",
                Fe = "groupTitleDesktop-aBWtRQom",
                De = "column-aBWtRQom",
                Ge = "emptyText-aBWtRQom",
                Ve = "emptyIcon-aBWtRQom",
                ze = "noResultsDesktop-aBWtRQom",
                We = {
                    emptyTextClassName: Ge
                };

            function Ke(e) {
                const {
                    searchSources: t
                } = e, {
                    setSelectedIndex: l,
                    setSelectedSearchSource: a,
                    setMode: i,
                    isMobile: u,
                    emptyState: d,
                    autofocus: h
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), p = (0, ke.useWatchedValueReadonly)({
                    watchedValue: Me.watchedTheme
                }) === Ie.StdTheme.Dark ? Ae() : Ne(), m = (0, K.useMatchMedia)(W["media-phone-vertical"]), [f, y] = (0, n.useState)(""), g = (0, n.useMemo)(() => {
                    return [...(0, H.splitSearchSourcesByGroup)(t).entries()].map(([e, t]) => ({
                        group: e,
                        sources: (0, oe.createGroupColumns)((0, H.filterSearchSources)(t, f), m ? 1 : 2)
                    }))
                }, [t, f, m]), S = (0, n.useMemo)(() => (0, I.getExchangesGroupName)(), []), v = (0, n.useRef)(null), b = (0, n.useRef)(null), {
                    focusedItem: x,
                    activeDescendant: _,
                    handleKeyDown: C,
                    resetFocusedItem: T
                } = (0, Q.useSourcesKeyboardNavigation)(g, m, b);
                (0, n.useLayoutEffect)(() => {
                    h && v ? .current ? .focus()
                }, []);
                const k = d ? (0, o.jsx)(d, {}) : (0, o.jsxs)(X, {
                        className: ze,
                        children: [(0, o.jsx)(z.Icon, {
                            icon: p,
                            className: Ve
                        }), (0, o.jsx)("div", {
                            className: Ge,
                            children: c.t(null, void 0, r(472299))
                        })]
                    }),
                    M = !(g.length && g.every(e => 0 === e.sources.length));
                return (0, o.jsxs)(we.SymbolSearchDialogBodySlotProvider, {
                    value: We,
                    children: [(0, o.jsx)(q.DialogSearch, {
                        placeholder: c.t(null, void 0, r(352127)),
                        onChange: function(e) {
                            T(), y(e.target.value), b && b.current && (b.current.scrollTop = 0)
                        },
                        reference: v,
                        onKeyDown: C,
                        onBlur: T,
                        "aria-activedescendant": _
                    }), M ? (0, o.jsx)("div", {
                        ref: b,
                        className: s()(je, !u && Re),
                        onTouchStart: function() {
                            v.current ? .blur()
                        },
                        children: g.map((e, t) => {
                            const {
                                group: r,
                                sources: l
                            } = e;
                            return 0 === l.length ? (0, o.jsx)(n.Fragment, {}, r) : (0, o.jsxs)(n.Fragment, {
                                children: [r && r !== I.ExchangeGroup.AllExchanges && (0, o.jsx)(Y, {
                                    className: s()(!u && Fe),
                                    children: S[r]
                                }), (0, o.jsx)("div", {
                                    className: s()(Le, !u && Oe, m && Be),
                                    children: l.map((e, r) => (0, o.jsx)("div", {
                                        className: De,
                                        children: e.map((e, n) => (0, o.jsx)(Ce, {
                                            id: (0, Q.createItemId)(t, r, n),
                                            isFocused: !!x && (x.groupIndex === t && x.col === r && x.row === n),
                                            searchSource: e,
                                            queryString: f,
                                            onClick: w.bind(null, e)
                                        }, e.value()))
                                    }, `${t}-${r}`))
                                })]
                            }, r)
                        })
                    }) : k]
                });

                function w(e) {
                    a(e), i(Te.SymbolSearchDialogMode.SymbolSearch), l(-1)
                }
            }
            var Ue = function(e) {
                return e.All = "", e.Stocks = "stocks", e.Futures = "futures", e.Funds = "funds", e.Forex = "forex", e.Crypto = "bitcoin,crypto", e.Index = "index", e.Bond = "bond", e.Economic = "economic", e.Options = "options", e
            }({});
            var qe = r(227474),
                Qe = r(850423),
                He = r(467457),
                Ze = r(769065),
                $e = r(214041),
                Xe = r(59001),
                Je = r(892818);

            function Ye(e) {
                const {
                    tooltip: t,
                    pressed: r,
                    size: n,
                    variant: l,
                    onClick: a,
                    dataQaId: s,
                    children: i,
                    disabled: c
                } = e;
                return (0, o.jsx)(Xe.ToggleButtonBase, {
                    pressed: r,
                    size: n,
                    variant: l,
                    onClick: a,
                    tooltip: t,
                    dataQaId: s,
                    disabled: c,
                    children: (0, o.jsx)(Je.LayoutEquilateral, {
                        children: i
                    })
                })
            }
            var et = r(983065);

            function tt(e) {
                const {
                    tooltip: t,
                    pressed: r,
                    icon: n,
                    size: l,
                    variant: a,
                    onClick: s,
                    dataQaId: i,
                    ariaLabel: c,
                    disabled: u
                } = e;
                return (0, o.jsx)(Ye, {
                    pressed: r,
                    size: l,
                    variant: a,
                    onClick: s,
                    dataQaId: i,
                    tooltip: t,
                    disabled: u,
                    children: (0, o.jsx)(et.BlockIcon, {
                        icon: n,
                        ariaLabel: c ? ? t
                    })
                })
            }
            var rt = r(946073),
                ot = r(700090),
                nt = r(227868),
                lt = r(295123);
            var at = r(111163),
                st = r(329203),
                it = r(76475),
                ct = r(523062),
                ut = function(e) {
                    return e.Get = "GET", e.Post = "POST", e.Put = "PUT", e.Delete = "DELETE", e
                }({}),
                dt = function(e) {
                    return e.Info = "info", e.Error = "error", e.Warning = "warn", e
                }({}),
                ht = function(e) {
                    return e.SymbolSearchHttpErrorResponse = "symbol-search.error-response", e.SymbolSearchNetworkError = "symbol-search.network-error", e.SymbolSearchEmptyResponse = "symbol-search.empty-response", e.SymbolSearchSuccessResponse = "symbol-search.success-response", e.FetchSuccess = "fetch.success", e.FetchError = "fetch.error", e.InternalMessageLargeLog = "internal-message.large-log", e.OAuthProviderRenewTokenSuccess = "oauth-provider.renew-token-success",
                        e.OAuthProviderRenewTokenError = "oauth-provider.renew-token-error", e.ConnectionUnexpectedDisconnect = "connection.unexpected-disconnect", e
                }({});
            async function pt(e) {
                const t = (0, ct.getSymbolSearchUrl)(!0),
                    r = mt(e),
                    o = `${t}?${function(e){const t=new URLSearchParams;for(const[r,o]of Object.entries(e))void 0!==o&&t.set(r,String(o));return t}(e.overrideQueryParams?e.overrideQueryParams(r,e.type):r).toString()}`,
                    n = (new Date).getTime();
                try {
                    const t = await (0, it.fetch)(o, {
                        signal: e.signal
                    });
                    if (!t.ok) throw e.serverLogger ? .log({
                        action: ht.SymbolSearchHttpErrorResponse,
                        level: dt.Error,
                        payload: {
                            request: {
                                url: o,
                                method: ut.Get
                            },
                            statusCode: t.status,
                            message: (await t.text()).slice(0, 250)
                        }
                    }), new Error(`${t.status}: ${t.statusText}`);
                    const r = await t.json();
                    return lt.telemetry.sendChartReport("symbol_search_http_status", {
                        value: t.status
                    }), 0 === r.symbols.length ? e.serverLogger ? .log({
                        action: ht.SymbolSearchEmptyResponse,
                        level: dt.Error,
                        payload: {
                            request: {
                                url: o,
                                method: ut.Get
                            }
                        }
                    }) : e.serverLogger ? .log({
                        action: ht.SymbolSearchSuccessResponse,
                        level: dt.Info,
                        payload: {
                            request: {
                                url: o,
                                method: ut.Get
                            },
                            symbolsCount: r.symbols.length
                        }
                    }), r
                } catch (t) {
                    throw lt.telemetry.sendChartReport("symbol_search_http_error"), e.serverLogger ? .log({
                        action: ht.SymbolSearchNetworkError,
                        level: dt.Error,
                        payload: {
                            request: {
                                url: o,
                                method: ut.Get
                            },
                            message: (0, at.getLoggerMessage)(t)
                        }
                    }), t
                } finally {
                    ft(n)
                }
            }

            function mt(e) {
                const t = {};
                void 0 !== e.text && (t.text = e.text), void 0 !== e.brokerSymbols && (t.broker_symbols = e.brokerSymbols.sort().join(",")), void 0 !== e.serverHighlight && (t.hl = e.serverHighlight ? "1" : "0"), void 0 !== e.exchange && (t.exchange = e.exchange), void 0 !== e.country && (t.country = e.country), e.strictMatch && (t.strict = "1"), e.noLimits && (t.no_limits = "1"), void 0 !== e.lang && (t.lang = e.lang);
                const {
                    type: r
                } = e;
                var o;
                void 0 !== r && (t.search_type = (o = r, (0, E.ensureDefined)(yt.get(o)))), void 0 !== e.start && (t.start = e.start);
                const {
                    filterQueryParams: n
                } = e;
                void 0 !== n && Object.keys(n).forEach(e => {
                    const r = n[e];
                    r && (t[e] = r)
                });
                const l = (0, nt.getEnvValue)("SS_DOMAIN_PARAMETER");
                return l && (t.domain = l), e.accountFilterId && e.isExternal ? t.additional_filter = `trading/${e.accountFilterId}` : (e.brokerId || e.accountFilterId) && (t.broker = e.brokerId ? .toLowerCase() || e.accountFilterId ? .toLowerCase(), (e.brokerId && e.onlyTradable || e.accountFilterId && e.onlyAccountTradable) && (t.tradable = "1"), e.unhideSymbolSearchGroups && (t.unhide = e.unhideSymbolSearchGroups)), e.enableGrouping && (t.enable_grouping = e.enableGrouping), e.sortByCountry && (t.sort_by_country = e.sortByCountry), t.promo = !0, t
            }

            function ft(e) {
                const t = (new Date).getTime() - e;
                lt.telemetry.sendChartReport("symbol_search_time_frame", {
                    value: t
                })
            }
            const yt = new Map(st.default.map(({
                value: e,
                search_type: t
            }) => [e, t]));
            let gt;
            var St = r(375349),
                vt = r(421347),
                bt = r(158343),
                xt = r(806024),
                _t = r.n(xt),
                Ct = r(14333),
                Tt = r.n(Ct),
                kt = r(221839),
                Mt = r.n(kt),
                It = r(241277),
                wt = r.n(It),
                Et = r(78498),
                At = r.n(Et),
                Pt = r(633922),
                Nt = r.n(Pt);
            const jt = "actions-hrn8VEok",
                Rt = "action-hrn8VEok";

            function Lt(e) {
                const {
                    state: t,
                    update: l,
                    className: a
                } = e, {
                    searchRef: d,
                    forceUpdate: h,
                    upperCaseEnabled: f
                } = (0, E.ensureNotNull)((0, n.useContext)(U.SymbolSearchItemsDialogContext)), y = (0,
                    u.tokenize)(d.current ? .value), S = function(e) {
                    const t = {
                        braceBalance: 0,
                        currentState: "var",
                        warnings: [],
                        errors: []
                    };
                    let r = "init";
                    const o = [];
                    for (let n = 0; n < e.length; n++) {
                        const l = e[n];
                        if (l.type !== u.TokenType.Whitespace) {
                            if (l.type === u.TokenType.IncompleteSymbol || l.type === u.TokenType.IncompleteNumber) {
                                const r = n !== e.length - 1,
                                    o = {
                                        status: r ? "error" : "incomplete",
                                        reason: "incomplete_token",
                                        offset: l.offset,
                                        token: l
                                    };
                                if (r ? t.errors.push(o) : t.warnings.push(o), r) continue
                            }
                            switch (l.type) {
                                case u.TokenType.Symbol:
                                case u.TokenType.Number:
                                    if ("var" === r) {
                                        t.errors.push({
                                            status: "error",
                                            reason: "unexpected_token",
                                            offset: l.offset,
                                            token: l
                                        });
                                        continue
                                    }
                                    r = "var";
                                    break;
                                case u.TokenType.Plus:
                                case u.TokenType.Minus:
                                case u.TokenType.Multiply:
                                case u.TokenType.Divide:
                                case u.TokenType.Power:
                                    if ("var" !== r) {
                                        t.errors.push({
                                            status: "error",
                                            reason: "unexpected_token",
                                            offset: l.offset,
                                            token: l
                                        });
                                        continue
                                    }
                                    r = "operator";
                                    break;
                                case u.TokenType.OpenBrace:
                                    if ("var" === r) {
                                        t.errors.push({
                                            status: "error",
                                            reason: "unexpected_token",
                                            offset: l.offset,
                                            token: l
                                        });
                                        continue
                                    }
                                    o.push(l), r = "init";
                                    break;
                                case u.TokenType.CloseBrace:
                                    if ("var" !== r) {
                                        t.errors.push({
                                            status: "error",
                                            reason: "unexpected_token",
                                            offset: l.offset,
                                            token: l
                                        });
                                        continue
                                    }
                                    o.pop() || t.errors.push({
                                        status: "error",
                                        reason: "unbalanced_brace",
                                        offset: l.offset,
                                        token: l
                                    }), r = "var";
                                    break;
                                case u.TokenType.Unparsed:
                                    t.errors.push({
                                        status: "error",
                                        reason: "unparsed_entity",
                                        offset: l.offset,
                                        token: l
                                    })
                            }
                        }
                    }
                    for (t.braceBalance = o.length, "var" !== r && t.warnings.push({
                            status: "incomplete",
                            token: e[e.length - 1]
                        }); o.length;) {
                        const e = o.pop();
                        e && t.warnings.push({
                            status: "incomplete",
                            reason: "unbalanced_brace",
                            offset: e.offset,
                            token: e
                        })
                    }
                    return t.currentState = r, t
                }(y);
                let v = [{
                    icon: _t(),
                    insert: "/",
                    type: "binaryOp",
                    name: "division",
                    title: c.t(null, {
                        context: "spreads_actions"
                    }, r(33800))
                }, {
                    icon: Tt(),
                    insert: "-",
                    type: "binaryOp",
                    name: "subtraction",
                    title: c.t(null, {
                        context: "spreads_actions"
                    }, r(905299))
                }, {
                    icon: Mt(),
                    insert: "+",
                    type: "binaryOp",
                    name: "addition",
                    title: c.t(null, {
                        context: "spreads_actions"
                    }, r(962318))
                }, {
                    icon: wt(),
                    insert: "*",
                    type: "binaryOp",
                    name: "multiplication",
                    title: c.t(null, {
                        context: "spreads_actions"
                    }, r(484875))
                }];
                return (0, i.isFeaturesetEnabled)("hide_exponentiation_spread_operator") || (v = v.concat([{
                    icon: At(),
                    insert: "^",
                    type: "binaryOp",
                    name: "exponentiation",
                    title: c.t(null, {
                        context: "spreads_actions"
                    }, r(923021))
                }])), (0, i.isFeaturesetEnabled)("hide_reciprocal_spread_operator") || (v = v.concat([{
                    icon: Nt(),
                    type: "complete",
                    name: "reciprocal",
                    title: c.t(null, {
                        context: "spreads_actions"
                    }, r(853349)),
                    callback: () => {
                        !d.current || S.errors.length || S.warnings.length || (d.current.value = m(p(y)), h())
                    }
                }])), (0, o.jsx)("div", {
                    className: s()(jt, a),
                    children: v.map(e => (0, o.jsx)(vt.LightButton, {
                        dataQaId: "spread_operator_button",
                        className: s()(Rt, "apply-common-tooltip"),
                        disabled: Bt(e, S),
                        onClick: () => function(e) {
                            if (!Bt(e, S)) {
                                if (e.insert && d.current) {
                                    const r = d.current.value + e.insert;
                                    d.current.value = r, d.current.setSelectionRange(r.length, r.length);
                                    const [o, , n] = g(d.current, f);
                                    t.current && (t.current.selectedIndexValue = -1, t.current.searchSpreadsValue = (0, u.isSpread)(n), t.current.searchTokenValue = o), h(), l()
                                }
                                e.callback && e.callback(),
                                    d.current ? .focus(), (0, F.trackEvent)("GUI", "SS", e.name)
                            }
                        }(e),
                        size: bt.ButtonSize.XSmall,
                        startSlot: (0, o.jsx)(z.Icon, {
                            icon: e.icon
                        }),
                        title: e.title,
                        variant: bt.ButtonVariant.Ghost,
                        iconOnly: !0
                    }, e.name))
                })
            }

            function Bt(e, t) {
                let r = !1;
                if (!t.errors.length) switch (e.type) {
                    case "binaryOp":
                        r = t.currentState === h.Var;
                        break;
                    case "openBrace":
                        r = t.currentState !== h.Var;
                        break;
                    case "closeBrace":
                        r = t.currentState === h.Var && t.braceBalance > 0;
                        break;
                    case "complete":
                        r = !t.errors.length && !t.warnings.length
                }
                return !r
            }
            var Ot = r(252451);

            function Ft(e) {
                return `${e.prefix??""}${e.symbol}${e.exchange??""}`
            }

            function Dt(e) {
                const {
                    brokerId: t,
                    isBrokerChecked: r,
                    accountFilterId: o,
                    isExternal: n,
                    isAccountFilterChecked: l
                } = e;
                return {
                    brokerId: t,
                    accountFilterId: o,
                    isExternal: n,
                    onlyTradable: Boolean(t) && r,
                    onlyAccountTradable: Boolean(o) && l
                }
            }

            function Gt(e) {
                const t = e ? .broker ? ? null,
                    r = e ? .accountMetainfo,
                    [o, l] = (0, n.useState)(null),
                    [a, s] = (0, n.useState)(() => b.getBool(x.SymbolSearchSettingsKey.AccountTradableEnabled, !0)),
                    i = function(e) {
                        return Boolean(e ? .metainfo().configFlags.supportCustomSymbolSearchFilter)
                    }(t),
                    c = o ? .symbolSearchFilterParams ? .title,
                    u = o ? .symbolSearchFilterParams ? .tooltipText,
                    d = (0, n.useMemo)(() => function(e) {
                        if (e) return {
                            logoMiniUrl: e.metainfo().logoMiniUrl,
                            logoMiniBlackUrl: e.metainfo().logoMiniBlackUrl,
                            logoMiniInlineSvg: e.metainfo().logoMiniInlineSvg
                        };
                        return
                    }(t), [t]);
                return (0, n.useEffect)(() => {
                    b.setValue(x.SymbolSearchSettingsKey.AccountTradableEnabled, a)
                }, [a]), (0, n.useEffect)(() => {
                    if (!r || !i) return void l(null);
                    const e = new AbortController;
                    return (0, rt.respectAbort)(e.signal, r()).then(t => e.signal.aborted ? null : (l(t), t)).catch(t => ((0, rt.isAbortError)(t) || e.signal.aborted || l(null), null)), () => e.abort()
                }, [r, i]), {
                    accountFilterTitle: c,
                    accountFilterTooltipText: u,
                    accountFilterLogoInfo: d,
                    isAccountFilterChecked: a,
                    setIsAccountFilterChecked: s,
                    isSupportAccountFilter: i
                }
            }
            var Vt = r(253404),
                zt = r(153662),
                Wt = r(763259),
                Kt = r(280151),
                Ut = r(643770),
                qt = r(498510),
                Qt = r(478144),
                Ht = r(763756),
                Zt = r(858383),
                $t = r(917295);
            const Xt = {
                size: zt.PillSize.XSmall
            };

            function Jt(e) {
                const t = (0, St.hashFromEvent)(e);
                t !== 9 + St.Modifiers.Shift && 9 !== t && e.stopPropagation()
            }

            function Yt(e) {
                const t = (0, Vt.useTheme)(),
                    {
                        text: r,
                        tooltipText: n,
                        isActive: l,
                        onToggle: a,
                        logoInfo: s
                    } = e,
                    i = function(e, t) {
                        if (void 0 === e) return;
                        return void 0 !== e.logoMiniInlineSvg ? e.logoMiniInlineSvg : `<img width="18" height="18" src="${t===Ie.StdTheme.Dark&&e.logoMiniBlackUrl?e.logoMiniBlackUrl:e.logoMiniUrl}" alt=""/>`
                    }(s, t);
                return (0, o.jsx)(Wt.PillContext.Provider, {
                    value: Xt,
                    children: (0, o.jsx)(Kt.Pill, {
                        type: l ? zt.PillType.Tertiary : zt.PillType.Secondary,
                        children: (0, o.jsx)(Ut.PillActiveArea, {
                            onClick: () => a(!l),
                            onKeyDown: Jt,
                            tooltip: n,
                            ariaPressed: l,
                            children: (0, o.jsx)(qt.PillLayoutUniversal, {
                                startIconSlot: void 0 !== i ? (0, o.jsx)(Qt.PillLayoutEquilateral, {
                                    children: (0, o.jsx)($t.SvgIconPillPart, {
                                        iconSvg: i,
                                        active: l
                                    })
                                }) : void 0,
                                startTextSlot: l ? (0, o.jsx)(Zt.PillActiveText, {
                                    children: r
                                }) : (0, o.jsx)(Ht.PillPrimaryText, {
                                    children: r
                                })
                            })
                        })
                    })
                })
            }
            var er = r(552173);

            function tr() {
                const e = (0, er.getInitDataField)("currentLocaleInfo");
                return e ? .flag.toUpperCase()
            }
            var rr = r(32919),
                or = r(758487),
                nr = r(271126),
                lr = r(814224),
                ar = r(965735),
                sr = r(95305);
            const ir = "wrap-ljvAR1N5",
                cr = "watchlist-ljvAR1N5",
                ur = "noFeed-ljvAR1N5",
                dr = "scrollContainer-ljvAR1N5",
                hr = "watchlistContainer-ljvAR1N5",
                pr = "listContainer-ljvAR1N5",
                mr = "spinnerContainer-ljvAR1N5";

            function fr(e) {
                const {
                    onTouchMove: t,
                    listRef: r,
                    className: l,
                    listWrapRef: a,
                    virtualListKey: i,
                    items: c,
                    getItemSize: u,
                    hideFeed: d,
                    canLoadMore: h,
                    onLoadMoreSymbols: p
                } = e, {
                    mode: m,
                    isSmallWidth: f,
                    handleListWidth: y
                } = (0, Ze.useSymbolSearchDialogSlotContext)(), [g, S] = (0, n.useState)(null), v = (0, lr.useResizeObserver)(function([e]) {
                    S(e.contentRect.height), y(e.contentRect.width)
                }), b = (0, n.useCallback)(e => {
                    const {
                        index: t,
                        style: r
                    } = e;
                    return (0, o.jsx)("div", {
                        style: r,
                        children: c[t]
                    })
                }, [c]), x = (0, n.useCallback)(e => (0, E.ensure)(c[e].key), [c]), _ = m === Te.SymbolSearchDialogMode.Watchlist && null !== g, C = (0, sr.useIntersectionObserver)(e => {
                    const t = e.pop();
                    void 0 !== t && t.isIntersecting && p && p()
                }, {
                    threshold: 0,
                    rootMargin: "0px 0px 20px 0px",
                    root: a
                });
                return (0, o.jsx)("div", {
                    className: s()(ir, _ && cr, d && ur, l),
                    onTouchMove: t,
                    ref: v,
                    children: (0, o.jsx)("div", {
                        ref: a,
                        className: s()(dr, d && ur),
                        children: _ ? (0, o.jsx)(nr.VariableSizeList, {
                            ref: r,
                            className: hr,
                            width: "100%",
                            height: (0, E.ensureNotNull)(g),
                            itemCount: c.length,
                            itemSize: u,
                            children: b,
                            itemKey: x,
                            overscanCount: 20,
                            direction: (0, ar.isRtl)() ? "rtl" : "ltr"
                        }, i) : (0, o.jsx)(o.Fragment, {
                            children: (0, o.jsxs)("div", {
                                className: pr,
                                children: [...c, h && (0, o.jsx)("div", {
                                    className: mr,
                                    ref: C,
                                    children: (0, o.jsx)(or.SpaceLoader, {
                                        size: f ? or.SpaceLoaderSize.Small : or.SpaceLoaderSize.Xsmall,
                                        position: or.SpaceLoaderPosition.overlay
                                    })
                                }, `observer-${c.length}`)]
                            })
                        })
                    })
                })
            }
            var yr = r(782184),
                gr = r(662947),
                Sr = r(608265),
                vr = r.n(Sr);
            const br = "iconContainer-L7L_3xKS",
                xr = "icon-L7L_3xKS";

            function _r() {
                return (0, o.jsx)("div", {
                    className: br,
                    children: (0, o.jsx)(et.BlockIcon, {
                        className: xr,
                        icon: vr()
                    })
                })
            }
            const Cr = (0, oe.getDefaultSearchSource)();

            function Tr(e) {
                const {
                    mode: t,
                    setMode: r,
                    searchRef: l,
                    cachedInputValue: a,
                    setSelectedIndex: s,
                    setSelectedSearchSource: i,
                    isAllSearchSourcesSelected: c,
                    allSearchSourcesTitle: u,
                    upperCaseEnabled: d,
                    selectedSearchSource: h
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), p = (0, E.ensureNotNull)(h), m = t === Te.SymbolSearchDialogMode.SymbolSearch, f = c(p), y = oe.isSeparateSymbolSearchTabs && f && u ? u : p.name(), g = (0, n.useCallback)(() => {
                    Cr && (i(Cr), s(-1), l.current ? .focus())
                }, [l, i]), S = (0, n.useCallback)(() => {
                    l.current && (a.current = d ? l.current.value.toUpperCase() : l.current.value), r(Te.SymbolSearchDialogMode.Exchange)
                }, [l, d, r]), v = f ? null : (0, o.jsx)(ne.SymbolSearchFlag, {
                    country: p.country(),
                    providerId: p.providerId(),
                    sourceId: p.sourceId()
                }, p.value());
                return m ? (0, o.jsx)(Wt.PillContext.Provider, {
                    value: {
                        size: zt.PillSize.XSmall,
                        shape: zt.PillShape.Round
                    },
                    children: (0, o.jsx)("div", {
                        "data-qa-id": "sources-button",
                        children: (0, o.jsxs)(Kt.Pill, {
                            type: f ? zt.PillType.Primary : zt.PillType.Tertiary,
                            children: [(0, o.jsx)(Ut.PillActiveArea, {
                                onClick: S,
                                "data-qa-id": "ss-filter-select-button",
                                children: (0, o.jsx)(qt.PillLayoutUniversal, {
                                    startIconSlot: v ? (0, o.jsx)(Qt.PillLayoutEquilateral, {
                                        children: v
                                    }) : void 0,
                                    startTextSlot: f ? (0,
                                        o.jsx)(Ht.PillPrimaryText, {
                                        children: y
                                    }) : (0, o.jsx)(Zt.PillActiveText, {
                                        children: y
                                    }),
                                    endIconSlot: f ? (0, o.jsx)(gr.ArrowIconPillPart, {
                                        open: !1
                                    }) : void 0
                                })
                            }), !f && (0, o.jsx)(Ut.PillActiveArea, {
                                "data-qa-id": "ss-filter-reset-button",
                                onClick: g,
                                children: (0, o.jsx)(_r, {})
                            })]
                        })
                    })
                }) : null
            }
            var kr = r(974434),
                Mr = r(586954),
                Ir = r(813588),
                wr = r(565208),
                Er = r(814624),
                Ar = function(e) {
                    return e.Default = "default", e.Preset = "preset", e.Option = "option", e
                }({}),
                Pr = r(651093),
                Nr = r(953641),
                jr = r(743016),
                Rr = r(742956),
                Lr = r(284586),
                Br = r(987387);
            const Or = 1e3,
                Fr = 500,
                Dr = 500,
                Gr = 10,
                Vr = 5,
                zr = 20,
                Wr = -25,
                Kr = 40,
                Ur = 30,
                qr = 3,
                Qr = 20,
                Hr = 32;
            var Zr = function(e) {
                    return e[e.Scattered = 0] = "Scattered", e[e.Substring = 1] = "Substring", e[e.WordAnchored = 2] = "WordAnchored", e
                }({}),
                $r = function(e) {
                    return e.WordAnchored = "word-anchored", e.Substring = "substring", e.Subsequence = "subsequence", e
                }({});
            const Xr = /[^\p{L}\p{N}]/gu,
                Jr = /[\p{L}\p{N}]/u,
                Yr = /\s+/;

            function eo(e) {
                return ro(e.charCodeAt(0)) ? ? Jr.test(e)
            }

            function to(e) {
                return 1 === e.length && eo(e)
            }

            function ro(e) {
                if (!(e >= 128)) return e >= 97 && e <= 122 || e >= 65 && e <= 90 || e >= 48 && e <= 57
            }

            function oo(e, t) {
                return eo(e[t]) && (0 === t || !eo(e[t - 1]))
            }
            const no = /[\u002D\u05BE\u1806\u2010\u2011\u2012\u2013\u2014\u2015\u2E3A\u2E3B\uFE58\uFE63\uFF0D]/g;

            function lo(e) {
                const t = e.toLowerCase().replace(no, "−");
                if (t.length === e.length) return t;
                let r = "";
                for (const t of e) {
                    const e = t.toLowerCase();
                    r += e.length === t.length ? e : t
                }
                return r
            }

            function ao(e, t, r, o, n) {
                if (t === e.length) return [];
                if (void 0 !== n && n.has(t * (r.length + 1) + o)) return null;
                for (let l = o; l < r.length; l++) {
                    const o = r[l].text;
                    let a = 0;
                    for (; a < o.length && t + a < e.length && o[a] === e[t + a];) a++;
                    for (let o = a; o >= 1; o--) {
                        const a = ao(e, t + o, r, l + 1, n);
                        if (a) return [{
                            wordIndex: l,
                            length: o
                        }, ...a]
                    }
                }
                return void 0 !== n && n.add(t * (r.length + 1) + o), null
            }

            function so(e, t) {
                let r = 0;
                const o = [];
                for (const {
                        wordIndex: n,
                        length: l
                    } of e) {
                    r += Gr * l + Vr * (l - 1) + zr;
                    for (let e = 0; e < l; e++) o.push(t[n].start + e)
                }
                return 0 === t[e[0].wordIndex].start && (r += Kr), r -= Ur * (e.length - 1), r -= qr * e[0].wordIndex, {
                    score: r,
                    indices: o,
                    strength: 2,
                    kind: "anchored"
                }
            }

            function io(e, t) {
                if (e.length > Hr) return null;
                const r = function(e, t) {
                    if (e.length < 2 || t.length < 2) return null;
                    if (e.length > t.length || t.length - e.length > 1) return null;
                    if (t[0].text[0] !== e[0]) return null;
                    const r = [0];
                    let o = 1,
                        n = 0;
                    for (let l = 1; l < t.length && o < e.length; l++)
                        if (t[l].text[0] === e[o]) r.push(l), o++;
                        else if (++n > 1) return null;
                    return o !== e.length || r[r.length - 1] !== t.length - 1 ? null : r.map(e => ({
                        wordIndex: e,
                        length: 1
                    }))
                }(e, t);
                if (r) {
                    const e = so(r, t);
                    return { ...e,
                        score: e.score + Fr,
                        kind: "acronym"
                    }
                }
                const o = ao(e, 0, t, 0, t.length > 8 ? new Set : void 0);
                return o ? so(o, t) : null
            }

            function co(e, t, r, o) {
                const n = e;
                if (!n) return null;
                const l = io(n, r);
                return l || "word-anchored" === o ? l : "substring" === o ? function(e, t) {
                    const r = t.indexOf(e);
                    if (-1 === r) return null;
                    const o = [];
                    for (let t = 0; t < e.length; t++) o.push(r + t);
                    return {
                        score: Gr * e.length + Vr * (e.length - 1) + Wr - Math.min(r, Qr),
                        indices: o,
                        strength: 1,
                        kind: "substring"
                    }
                }(n, t) : function(e, t) {
                    const r = e.length,
                        o = t.length;
                    if (r > o) return null;
                    let n = 0;
                    for (let o = 0; o < r; o++) {
                        if (n = t.indexOf(e[o], n), -1 === n) return null;
                        n++
                    }
                    const l = -1 / 0,
                        a = [],
                        s = [];
                    for (let n = 0; n < r; n++) {
                        const r = new Array(o).fill(l),
                            i = new Array(o).fill(-1),
                            c = n > 0 ? a[n - 1] : null;
                        let u = l,
                            d = -1;
                        for (let a = 0; a < o; a++) {
                            if (c && a >= 2 && c[a - 2] > u && (u = c[a - 2], d = a - 2), t[a] !== e[n]) continue;
                            const o = oo(t, a) ? zr : Wr;
                            if (!c) {
                                r[a] = Gr + o + (0 === a ? Kr : 0) - Math.min(a, Qr);
                                continue
                            }
                            const s = a >= 1 && c[a - 1] !== l ? c[a - 1] + Gr + Vr : l,
                                h = u !== l ? u + Gr + o - Ur : l;
                            s === l && h === l || (s >= h ? (r[a] = s, i[a] = a - 1) : (r[a] = h, i[a] = d))
                        }
                        a.push(r), s.push(i)
                    }
                    let i = l,
                        c = -1;
                    for (let e = 0; e < o; e++) a[r - 1][e] > i && (i = a[r - 1][e], c = e);
                    if (-1 === c) return null;
                    const u = [];
                    for (let e = r - 1, t = c; e >= 0; e--) u.push(t), t = s[e][t];
                    return u.reverse(), {
                        score: i,
                        indices: u,
                        strength: u[u.length - 1] - u[0] === u.length - 1 ? 1 : 0,
                        kind: "scattered"
                    }
                }(n, t)
            }

            function uo(e, t, r = "subsequence") {
                const o = lo(e.trim()),
                    n = lo(t);
                if (!o) return {
                    score: 0,
                    chars: [],
                    strength: 2,
                    kind: "empty",
                    tokens: []
                };
                if (n === o) return {
                    score: Or,
                    chars: new Array(t.length).fill(!0),
                    strength: 2,
                    kind: "exact",
                    tokens: []
                };
                const l = function(e) {
                        const t = [];
                        let r = -1;
                        for (let o = 0; o <= e.length; o++) {
                            const n = o < e.length && eo(e[o]);
                            n && -1 === r ? r = o : n || -1 === r || (t.push({
                                start: r,
                                text: e.slice(r, o)
                            }), r = -1)
                        }
                        return t
                    }(n),
                    a = o.split(Yr),
                    s = to(o) ? "word-anchored" : r,
                    i = new Array(n.length).fill(!1),
                    c = [];
                let u = 0,
                    d = 2;
                for (const e of a) {
                    const t = co(e, n, l, s);
                    if (!t) return null;
                    u += t.score, t.strength < d && (d = t.strength);
                    for (const e of t.indices) i[e] = !0;
                    c.push({
                        token: e,
                        score: t.score,
                        strength: t.strength,
                        kind: t.kind
                    })
                }
                const h = c.some(e => "acronym" === e.kind) && u >= Dr ? "acronym" : function(e) {
                    switch (e) {
                        case 2:
                            return "anchored";
                        case 1:
                            return "substring";
                        default:
                            return "scattered"
                    }
                }(d);
                return {
                    score: u,
                    chars: i,
                    strength: d,
                    kind: h,
                    tokens: c
                }
            }

            function ho(e) {
                let t = 0;
                for (let r = 0; r < e.length; r++) t |= 1 << (31 & e.charCodeAt(r));
                return t
            }

            function po(e) {
                return ho(lo(e))
            }

            function mo(e) {
                const t = lo(e);
                let r = 0,
                    o = !1;
                for (let e = 0; e < t.length; e++) {
                    const n = t.charCodeAt(e),
                        l = ro(n) ? ? Jr.test(t[e]);
                    l && !o && (r |= 1 << (31 & n)), o = l
                }
                return r
            }

            function fo(e) {
                const t = ho(function(e) {
                        return e.trim().toLowerCase().replace(Xr, "")
                    }(e)),
                    r = to(e) ? mo : po;
                return e => (r(e) & t) === t
            }

            function yo(e, t) {
                return function(e, t, r, o = $r.Subsequence) {
                    if (!t.trim()) return {
                        list: e.slice(),
                        hidden: 0,
                        isRanked: !1,
                        matches: new Map
                    };
                    const {
                        getShortName: n,
                        getLabel: l,
                        getSecondary: a,
                        getAliases: s
                    } = r, i = [], c = fo(t);
                    e.forEach((e, r) => {
                        let u = null;
                        const d = (n, l) => {
                            if (void 0 === l || !c(l)) return;
                            const a = uo(t, l, o);
                            if (!a) return;
                            const s = {
                                option: e,
                                strength: a.strength,
                                field: n,
                                score: a.score,
                                index: r
                            };
                            (null === u || function(e, t) {
                                return e.strength !== t.strength ? e.strength > t.strength : e.field !== t.field ? e.field > t.field : e.score > t.score
                            }(s, u)) && (u = s)
                        };
                        d(2, n ? .(e)), d(1, l(e)), d(0, a ? .(e)), s ? .(e) ? .forEach(e => d(1, e)), null !== u && i.push(u)
                    }), i.sort((e, t) => t.strength - e.strength || t.field - e.field || t.score - e.score || e.index - t.index);
                    const u = i.findIndex(e => e.strength < Zr.WordAnchored),
                        d = -1 === u ? i : i.slice(0, u + 10);
                    return {
                        list: d.map(e => e.option),
                        hidden: i.length - d.length,
                        isRanked: !0,
                        matches: new Map(d.map(e => [e.option, e]))
                    }
                }(e, t, {
                    getShortName: e => e.kind === Ar.Option ? e.option.code : void 0,
                    getLabel: So,
                    getSecondary: e => e.kind === Ar.Option ? e.option.description : void 0,
                    getAliases: e => e.kind === Ar.Option ? e.option.searchAliases : void 0
                }, $r.Substring).list
            }

            function go(e, t) {
                return (0,
                    Br.highlightedCharsToTextParts)(function(e, t, r = "subsequence") {
                    const o = new Array(t.length).fill(!1);
                    if (!e) return o;
                    const n = uo(e, t, r);
                    if (n && n.chars.length > 0) return n.chars;
                    const l = e.trim().split(Yr).filter(Boolean);
                    if (n || l.length < 2) return o;
                    const a = o.slice();
                    for (const e of l) {
                        const o = uo(e, t, r);
                        o && o.chars.forEach((e, t) => {
                            e && (a[t] = !0)
                        })
                    }
                    return a
                }(t, e, $r.Substring), e)
            }

            function So(e) {
                switch (e.kind) {
                    case Ar.Default:
                        return e.defaultOption.name;
                    case Ar.Preset:
                        return e.preset.name;
                    case Ar.Option:
                        return e.option.name
                }
            }
            var vo = function(e) {
                    return e.Single = "single", e.Multiple = "multiple", e
                }({}),
                bo = function(e) {
                    return e.Removable = "removable", e.Dropdown = "dropdown", e.Filter = "filter", e
                }({}),
                xo = function(e) {
                    return e.Globe = "globe", e.G20 = "g20", e
                }({}),
                _o = r(122191),
                Co = r.n(_o),
                To = r(972869),
                ko = r.n(To);
            const Mo = Co(),
                Io = {
                    [xo.Globe]: Co(),
                    [xo.G20]: ko()
                },
                wo = "code-QpCD2F3X";

            function Eo(e) {
                const {
                    entry: t,
                    isMultiple: r,
                    hasCodes: n,
                    hasLogos: l,
                    query: a,
                    onActivate: s
                } = e, i = !r && t.isSelected;
                if (t.kind === Ar.Default) return (0, o.jsx)(Lr.ListItem, {
                    title: (0, o.jsx)(Pr.PopoverHighlightedText, {
                        selected: t.isSelected,
                        textParts: go(t.defaultOption.name, a)
                    }),
                    leftSlot: (0, o.jsx)(Nr.SvgIconListItemPart, {
                        iconSvg: Mo
                    }),
                    selected: t.isSelected,
                    onClick: m,
                    dataQaId: t.defaultOption.dataQaId
                });
                if (t.kind === Ar.Preset) {
                    const e = (0, o.jsx)(Pr.PopoverHighlightedText, {
                            selected: i,
                            textParts: go(t.preset.name, a)
                        }),
                        n = (0, o.jsx)(Nr.SvgIconListItemPart, {
                            iconSvg: Io[t.preset.icon]
                        });
                    return r ? (0, o.jsx)(Rr.CheckboxListItem, {
                        checked: t.isSelected,
                        title: e,
                        leftSlot: n,
                        onClick: m,
                        dataQaId: t.preset.dataQaId
                    }) : (0, o.jsx)(Lr.ListItem, {
                        title: e,
                        leftSlot: n,
                        selected: t.isSelected,
                        onClick: m,
                        dataQaId: t.preset.dataQaId
                    })
                }
                const {
                    option: c
                } = t, u = (0, o.jsx)(Pr.PopoverHighlightedText, {
                    selected: i,
                    textParts: go(c.name, a)
                }), d = n && c.code ? (0, o.jsxs)("span", {
                    children: [(0, o.jsx)("span", {
                        className: wo,
                        children: (0, o.jsx)(Pr.PopoverHighlightedText, {
                            selected: i,
                            textParts: go(c.code, a)
                        })
                    }), u]
                }) : u, h = c.description ? (0, o.jsx)(Pr.PopoverHighlightedText, {
                    selected: i,
                    textParts: go(c.description, a)
                }) : void 0, p = l ? (0, o.jsx)(jr.UrlIconListItemPart, {
                    iconUrl: c.logoUrl,
                    placeholderLetter: c.name[0]
                }) : void 0;
                return r ? (0, o.jsx)(Rr.CheckboxListItem, {
                    checked: t.isSelected,
                    title: d,
                    description: h,
                    leftSlot: p,
                    ellipsis: !1,
                    onClick: m,
                    dataQaId: c.dataQaId
                }) : (0, o.jsx)(Lr.ListItem, {
                    title: d,
                    description: h,
                    leftSlot: p,
                    selected: t.isSelected,
                    ellipsis: !1,
                    onClick: m,
                    dataQaId: c.dataQaId
                });

                function m(e) {
                    r || e.stopPropagation(), s(t)
                }
            }
            var Ao = r(999077),
                Po = r(835446),
                No = r(665347);
            const jo = "rightSlot-FvnGVv4T",
                Ro = "resetButton-FvnGVv4T",
                Lo = "isHidden-FvnGVv4T";

            function Bo(e) {
                const {
                    title: t,
                    onReset: n,
                    isResetHidden: l,
                    titleInfo: a
                } = e;
                return (0, o.jsx)(Ao.ScreenerHeaderPopoverItem, {
                    title: t,
                    infoTitle: a ? .tooltip,
                    infoOnClick: a ? .onClick,
                    rightSlot: n ? (0, o.jsx)("div", {
                        className: jo,
                        children: (0, o.jsx)(Po.ContextAction, {
                            children: (0, o.jsx)(No.TextButton, {
                                className: s()(Ro, l && Lo),
                                color: bt.ButtonColor.Gray,
                                size: bt.ButtonSize.Small,
                                typography: bt.ButtonTypography.Regular12px,
                                onClick: n,
                                dataQaId: "country-select-popover-reset-button",
                                children: c.t(null, {
                                    context: "country_select"
                                }, r(616832))
                            })
                        })
                    }) : void 0
                })
            }
            var Oo = r(514362),
                Fo = r(161815),
                Do = r(412333),
                Go = r.n(Do);

            function Vo(e) {
                const {
                    hasSelectAll: t,
                    areAllOptionsSelected: n,
                    onSelectAll: l,
                    onUnselectAll: a,
                    footerSlot: s
                } = e;
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)(Oo.DividerListItem, {}), t && (0, o.jsx)(Fo.PopoverItem, {
                        title: n ? c.t(null, {
                            context: "country_select"
                        }, r(556577)) : c.t(null, {
                            context: "country_select"
                        }, r(414706)),
                        leftSlot: (0, o.jsx)(Nr.SvgIconListItemPart, {
                            iconSvg: Go()
                        }),
                        onClick: n ? a : l,
                        dataQaId: "country-select-popover-select-all-item"
                    }), s]
                })
            }
            var zo = r(811757);
            const Wo = {
                presetIds: [],
                optionIds: []
            };

            function Ko(e) {
                return 0 === e.presetIds.length && 0 === e.optionIds.length
            }

            function Uo(e) {
                const {
                    isOpen: t,
                    mode: r,
                    value: o,
                    options: l,
                    presets: a,
                    groups: s,
                    defaultOption: i,
                    query: c
                } = e, u = r !== vo.Single, [d, h] = function(e, t) {
                    const [r, o] = (0, n.useState)(t), [l, a] = (0, n.useState)(e);
                    e !== l && (a(e), e && o(t));
                    return [r, () => o([])]
                }(t && u, o.optionIds), p = (0, n.useMemo)(() => u ? void 0 : {
                    kind: Ar.Default,
                    id: "default",
                    defaultOption: i,
                    isSelected: Ko(o)
                }, [u, i, o]), m = (0, n.useMemo)(() => {
                    if (c) return [];
                    const e = a.map(e => ({
                        kind: Ar.Preset,
                        id: `preset_${e.id}`,
                        preset: e,
                        isSelected: o.presetIds.includes(e.id)
                    }));
                    return p ? [p, ...e] : e
                }, [c, p, a, o]), f = (0, n.useMemo)(() => {
                    const e = s ? function(e, t) {
                            const r = new Map(t.map((e, t) => [e.id, t])),
                                o = e => r.get(e.groupId ? ? "") ? ? t.length;
                            return [...e].sort((e, t) => o(e) - o(t))
                        }(l, s) : u ? function(e, t) {
                            const r = new Set(t),
                                o = e.filter(e => r.has(e.id)).sort((e, t) => e.name.localeCompare(t.name));
                            return [...o, ...e.filter(e => !r.has(e.id))]
                        }(l, d) : l,
                        t = e.map(e => ({
                            kind: Ar.Option,
                            id: `option_${e.id}`,
                            option: e,
                            isSelected: o.optionIds.includes(e.id)
                        }));
                    return c ? yo(p ? [p, ...t] : t, c) : t
                }, [o, u, p, c, s, l, d]);
                return {
                    entries: f,
                    pinnedEntries: m,
                    resetPinnedOptions: h
                }
            }
            var qo = r(935218),
                Qo = r.n(qo);
            const Ho = [Er.PLACEMENT_BOTTOM_ALIGN_LEFT, Er.PLACEMENT_TOP_ALIGN_LEFT];

            function Zo(e) {
                const {
                    isOpen: t,
                    anchorRef: l,
                    onClose: a,
                    mode: s,
                    title: i,
                    options: u,
                    value: d,
                    onChange: h,
                    presets: p = [],
                    groups: m,
                    hasCodes: f = !1,
                    hasLogos: y = !0,
                    defaultOption: g,
                    hasSelectAll: S = !1,
                    footerSlot: v,
                    titleInfo: b,
                    closeOnScrollOutside: x = !1,
                    placementRules: _ = Ho,
                    dataQaId: C
                } = e, T = s !== vo.Single, [k, M] = (0, n.useState)(""), I = (0, n.useRef)(null), w = k.trim(), {
                    entries: E,
                    pinnedEntries: A,
                    resetPinnedOptions: P
                } = Uo({
                    isOpen: t,
                    mode: s,
                    value: d,
                    options: u,
                    presets: p,
                    groups: m,
                    defaultOption: g,
                    query: w
                }), N = (0, n.useCallback)(e => {
                    if (!T) return a(), void h(function(e) {
                        switch (e.kind) {
                            case Ar.Preset:
                                return {
                                    presetIds: [e.preset.id],
                                    optionIds: []
                                };
                            case Ar.Option:
                                return {
                                    presetIds: [],
                                    optionIds: [e.option.id]
                                };
                            default:
                                return Wo
                        }
                    }(e));
                    e.kind === Ar.Preset ? h({ ...d,
                        presetIds: $o(d.presetIds, e.preset.id)
                    }) : e.kind === Ar.Option && h({ ...d,
                        optionIds: $o(d.optionIds, e.option.id)
                    })
                }, [T, h, a, d]), j = (0, n.useCallback)(e => (0, o.jsx)(Eo, {
                    entry: e,
                    isMultiple: T,
                    hasCodes: f,
                    hasLogos: y,
                    query: w,
                    onActivate: N
                }), [N, f, y, T, w]), R = (0, n.useCallback)(e => function(e, t, r) {
                    if (e.length !== t.length) return e;
                    const n = new Map(r ? .map(e => [e.id, e.title])),
                        l = [];
                    return e.forEach((e, r) => {
                        const a = t[r],
                            s = t[r - 1];
                        if (a.kind === Ar.Option) {
                            const e = a.option.groupId,
                                t = s ? .kind === Ar.Option ? s.option.groupId : void 0,
                                r = void 0 !== e && e !== t ? n.get(e) : void 0;
                            s && (s.kind !== Ar.Option || r) && l.push((0, o.jsx)(Oo.DividerListItem, {
                                role: "separator"
                            }, `divider-${a.id}`)), r && l.push((0, o.jsx)(zo.TitlePopoverItem, {
                                title: r,
                                variant: zo.TitlePopoverItemVariant.Secondary
                            }, `group-${e}`))
                        }
                        l.push(e)
                    }), l
                }(e, E, w ? void 0 : m), [E, m, w]), L = T && S && !w, B = u.length > 0 && u.every(e => d.optionIds.includes(e.id));
                return (0, o.jsx)(wr.DoubleFocusSearch, {
                    isOpen: t,
                    onClose: a,
                    anchored: {
                        type: "element",
                        at: l
                    },
                    placementRules: _,
                    isRtl: (0, ar.isRtl)(),
                    closeOnScrollOutside: x,
                    closeOnResizeWindow: !1,
                    mobilePositionerStretch: !0,
                    dataQaId: C,
                    items: E,
                    pinnedItems: A,
                    createItem: j,
                    multiselectable: T,
                    onItemChange: N,
                    onSearchChange: M,
                    refToSearchElement: I,
                    searchPlaceholder: c.t(null, {
                        context: "country_select"
                    }, r(792169)),
                    noOptionsText: c.t(null, {
                        context: "country_select"
                    }, r(502299)),
                    noOptionsIcon: Qo(),
                    selectItemOnSpace: !0,
                    contentDecorator: R,
                    fixedHeader: (0, o.jsx)(Bo, {
                        title: i,
                        onReset: T ? O : void 0,
                        isResetHidden: Ko(d),
                        titleInfo: b
                    }),
                    fixedFooter: L || v ? (0, o.jsx)(Vo, {
                        hasSelectAll: L,
                        areAllOptionsSelected: B,
                        onSelectAll: function() {
                            h({
                                presetIds: [],
                                optionIds: u.map(e => e.id)
                            })
                        },
                        onUnselectAll: O,
                        footerSlot: v
                    }) : void 0
                });

                function O() {
                    P(), h(Wo), I.current ? .focus()
                }
            }

            function $o(e, t) {
                return e.includes(t) ? e.filter(e => e !== t) : [...e, t]
            }
            var Xo = r(736537),
                Jo = r(824367),
                Yo = r(985184),
                en = r(725985),
                tn = r(621832),
                rn = r(635994),
                on = r.n(rn),
                nn = r(790344),
                ln = r.n(nn);
            const an = on(),
                sn = {
                    [xo.Globe]: on(),
                    [xo.G20]: ln()
                };
            var cn = r(993230),
                un = r.n(cn);
            const dn = "iconGroup-HNfElP8U",
                hn = [];

            function pn(e) {
                const {
                    appearance: t,
                    isOpened: l,
                    value: a,
                    options: s,
                    defaultOption: i,
                    onClick: u,
                    onKeyDown: d,
                    reference: h,
                    onReset: p,
                    presets: m = hn,
                    hasLogos: f = !0,
                    label: y,
                    statusSlot: g,
                    tooltip: S,
                    disabled: v,
                    dataQaId: b
                } = e, x = (0, n.useMemo)(() => function(e, t, r, o, n) {
                    const l = r.filter(t => e.presetIds.includes(t.id)),
                        a = t.filter(t => e.optionIds.includes(t.id)),
                        s = l.length + a.length;
                    if (0 === s) return {
                        kind: "default"
                    };
                    if (1 === l.length && (!o || 0 === a.length)) return {
                        kind: "preset",
                        preset: l[0],
                        extraCount: a.length
                    };
                    if (0 === l.length && 1 === a.length) return {
                        kind: "country",
                        option: a[0]
                    };
                    if (o || !n || l.length > 0) return {
                        kind: "counter",
                        count: s
                    };
                    const i = a.flatMap(e => null === e.logoUrl ? [] : [e.logoUrl]).slice(0, 3);
                    return {
                        kind: "flags",
                        logoUrls: i,
                        firstOption: a[0],
                        extraCount: a.length - Math.max(i.length, 1)
                    }
                }(a, s, m, void 0 !== y, f), [a, s, m, y, f]), _ = "default" !== x.kind, C = (t === bo.Removable || t === bo.Filter) && _, T = function(e, t) {
                    if (e === bo.Dropdown) return zt.PillType.Secondary;
                    if (e === bo.Filter) return t ? zt.PillType.Tertiary : zt.PillType.Primary;
                    return t ? zt.PillType.Tertiary : zt.PillType.Ghost
                }(t, _), k = (0, n.useContext)(Wt.PillContext), M = (0, n.useMemo)(() => ({ ...k,
                    type: T
                }), [k, T]), I = void 0 === y ? function(e, t, r, n) {
                    switch (e.kind) {
                        case "default":
                            return {
                                startIconSlot: r === bo.Filter ? void 0 : (0, o.jsx)($t.SvgIconPillPart, {
                                    iconSvg: an
                                }),
                                startTextSlot: (0, o.jsx)(Ht.PillPrimaryText, {
                                    children: t.name
                                })
                            };
                        case "preset":
                            return {
                                startIconSlot: (0, o.jsx)($t.SvgIconPillPart, {
                                    iconSvg: sn[e.preset.icon],
                                    active: !0
                                }),
                                startTextSlot: (0, o.jsx)(Zt.PillActiveText, {
                                    children: e.preset.pillName ? ? e.preset.name
                                }),
                                middleIconSlot: e.extraCount > 0 ? (0, o.jsx)(mn, {
                                    count: e.extraCount,
                                    hasSign: !0
                                }) : void 0
                            };
                        case "country":
                            return {
                                startIconSlot: n ? (0, o.jsx)(Jo.UrlIconPillPart, {
                                    iconUrl: e.option.logoUrl,
                                    placeholderLetter: e.option.name[0]
                                }) : void 0,
                                startTextSlot: (0, o.jsx)(Zt.PillActiveText, {
                                    children: e.option.code ? ? e.option.name
                                })
                            };
                        case "flags":
                            return {
                                startIconSlot: e.logoUrls.length > 0 ? (0, o.jsx)(Yo.HorizontalStackIconPillPart, {
                                    urls: e.logoUrls,
                                    limit: 3
                                }) : (0, o.jsx)(Jo.UrlIconPillPart, {
                                    placeholderLetter: e.firstOption.name[0]
                                }),
                                middleIconSlot: e.extraCount > 0 ? (0, o.jsx)(mn, {
                                    count: e.extraCount,
                                    hasSign: !0
                                }) : void 0
                            };
                        case "counter":
                            return {
                                startIconSlot: (0, o.jsx)($t.SvgIconPillPart, {
                                    iconSvg: an,
                                    active: !0
                                }),
                                middleIconSlot: (0, o.jsx)(mn, {
                                    count: e.count
                                })
                            }
                    }
                }(x, i, t, f) : function(e, t, r) {
                    const n = (0, o.jsx)(Ht.PillPrimaryText, {
                        children: t
                    });
                    switch (e.kind) {
                        case "country":
                            return {
                                startTextSlot: n,
                                middleIconSlot: r ? (0, o.jsx)(Jo.UrlIconPillPart, {
                                    iconUrl: e.option.logoUrl,
                                    placeholderLetter: e.option.name[0]
                                }) : void 0,
                                endTextSlot: (0, o.jsx)(Zt.PillActiveText, {
                                    children: e.option.code ? ? e.option.name
                                })
                            };
                        case "preset":
                            return {
                                startTextSlot: n,
                                middleIconSlot: (0, o.jsx)($t.SvgIconPillPart, {
                                    iconSvg: sn[e.preset.icon],
                                    active: !0
                                }),
                                endTextSlot: (0, o.jsx)(Zt.PillActiveText, {
                                    children: e.preset.pillName ? ? e.preset.name
                                })
                            };
                        case "counter":
                            return {
                                startTextSlot: n,
                                middleIconSlot: (0, o.jsx)(mn, {
                                    count: e.count
                                })
                            };
                        case "default":
                        case "flags":
                            return {
                                startTextSlot: n
                            }
                    }
                }(x, y, f), w = c.t(null, {
                    context: "country_select"
                }, r(616832));
                return (0, o.jsx)(Wt.PillContext.Provider, {
                    value: M,
                    children: (0, o.jsxs)(Kt.Pill, {
                        disabled: v,
                        dataQaId: b,
                        children: [(0, o.jsx)(Ut.PillActiveArea, {
                            ariaHaspopup: "dialog",
                            ariaExpanded: l,
                            isSelected: l,
                            onClick: u,
                            onKeyDown: d,
                            reference: h,
                            tooltip: S,
                            tooltipPlacement: [Xo.TooltipPlacements.Top],
                            dataQaId: "country-select-popover-open-button",
                            children: (0, o.jsx)(qt.PillLayoutUniversal, {
                                startIconSlot: I.startIconSlot,
                                startTextSlot: I.startTextSlot,
                                middleIconSlot: C ? I.middleIconSlot : fn(I.middleIconSlot, g),
                                endTextSlot: I.endTextSlot,
                                endIconSlot: C ? g : (0, o.jsx)(gr.ArrowIconPillPart, {
                                    open: l,
                                    active: !1
                                })
                            })
                        }), C && (0, o.jsx)(Ut.PillActiveArea, {
                            onClick: p,
                            ariaLabel: w,
                            tooltip: w,
                            tooltipPlacement: [Xo.TooltipPlacements.Top],
                            dataQaId: "country-select-pill-reset-button",
                            children: (0, o.jsx)(Qt.PillLayoutEquilateral, {
                                children: (0, o.jsx)($t.SvgIconPillPart, {
                                    iconSvg: un(),
                                    active: !0
                                })
                            })
                        })]
                    })
                })
            }

            function mn(e) {
                const {
                    count: t,
                    hasSign: r = !1
                } = e, {
                    type: l,
                    size: a = zt.DEFAULT_PILL_SIZE
                } = (0, n.useContext)(Wt.PillContext);
                return (0, o.jsx)(tn.IconSlotWrapper, {
                    size: tn.IconSlotWrapperSize.Medium,
                    children: (0, o.jsx)(en.Counter, {
                        count: t,
                        sign: r,
                        color: l === zt.PillType.Tertiary ? en.CounterColor.Neutral : en.CounterColor.NeutralBold,
                        size: {
                            [zt.PillSize.Medium]: en.CounterSize.Small,
                            [zt.PillSize.Small]: en.CounterSize.Small,
                            [zt.PillSize.XSmall]: en.CounterSize.XSmall
                        }[a]
                    })
                })
            }

            function fn(e, t) {
                return e && t ? (0, o.jsxs)("span", {
                    className: dn,
                    children: [e, t]
                }) : e ? ? t
            }
            var yn = r(15017);
            const gn = "EUR";
            const Sn = "eu";

            function vn() {
                return [{
                    name: c.t(null, void 0, r(77720)),
                    code: "ao",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "AON"
                }, {
                    name: c.t(null, void 0, r(857587)),
                    code: "ar",
                    group: yn.MarketGroup.MexicoSouthAmerica,
                    currency: "ARS"
                }, {
                    name: c.t(null, void 0, r(279233)),
                    code: "au",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "AUD"
                }, {
                    name: c.t(null, void 0, r(238278)),
                    code: "at",
                    group: yn.MarketGroup.Europe,
                    currency: "ATS"
                }, {
                    name: c.t(null, void 0, r(578665)),
                    code: "bh",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "BHD"
                }, {
                    name: c.t(null, void 0, r(452015)),
                    code: "bd",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "BDT"
                }, {
                    name: c.t(null, void 0, r(83324)),
                    code: "be",
                    group: yn.MarketGroup.Europe,
                    currency: "BEF"
                }, {
                    name: c.t(null, void 0, r(425378)),
                    code: "bw",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "BWP"
                }, {
                    name: c.t(null, void 0, r(714031)),
                    code: "bg",
                    group: yn.MarketGroup.Europe,
                    currency: "BGN"
                }, {
                    name: c.t(null, void 0, r(612967)),
                    code: "br",
                    group: yn.MarketGroup.MexicoSouthAmerica,
                    currency: "BRL"
                }, {
                    name: c.t(null, void 0, r(301117)),
                    code: "us",
                    group: yn.MarketGroup.NorthAmerica,
                    currency: "USD"
                }, {
                    name: c.t(null, void 0, r(15189)),
                    code: "ca",
                    group: yn.MarketGroup.NorthAmerica,
                    currency: "CAD"
                }, {
                    name: c.t(null, void 0, r(904338)),
                    code: "cl",
                    group: yn.MarketGroup.MexicoSouthAmerica,
                    currency: "CLP"
                }, {
                    name: c.t(null, void 0, r(602519)),
                    code: "cn",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "CNY"
                }, {
                    name: c.t(null, void 0, r(135867)),
                    code: "co",
                    group: yn.MarketGroup.MexicoSouthAmerica,
                    currency: "COP"
                }, {
                    name: c.t(null, void 0, r(4074)),
                    code: "hr",
                    group: yn.MarketGroup.Europe,
                    currency: "HRK"
                }, {
                    name: c.t(null, void 0, r(634737)),
                    code: "cy",
                    group: yn.MarketGroup.Europe,
                    currency: "EUR"
                }, {
                    name: c.t(null, void 0, r(129808)),
                    code: "cz",
                    group: yn.MarketGroup.Europe,
                    currency: "CZK"
                }, {
                    name: c.t(null, void 0, r(852501)),
                    code: "dk",
                    group: yn.MarketGroup.Europe,
                    currency: "DKK"
                }, {
                    name: c.t(null, void 0, r(337437)),
                    code: "eg",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "EGP"
                }, {
                    name: c.t(null, void 0, r(94120)),
                    code: "ee",
                    group: yn.MarketGroup.Europe,
                    currency: "EEK"
                }, {
                    name: c.t(null, void 0, r(33191)),
                    code: "et",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "ETB"
                }, {
                    name: c.t(null, void 0, r(535146)),
                    code: Sn,
                    group: yn.MarketGroup.Europe,
                    currency: gn
                }, {
                    name: c.t(null, void 0, r(976454)),
                    code: "fi",
                    group: yn.MarketGroup.Europe,
                    currency: "FIM"
                }, {
                    name: c.t(null, void 0, r(136238)),
                    code: "fr",
                    group: yn.MarketGroup.Europe,
                    currency: "FRF"
                }, {
                    name: c.t(null, void 0, r(466698)),
                    code: "de",
                    group: yn.MarketGroup.Europe,
                    currency: "DEM"
                }, {
                    name: c.t(null, void 0, r(498679)),
                    code: "gh",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "GHC"
                }, {
                    name: c.t(null, void 0, r(793289)),
                    code: "gr",
                    group: yn.MarketGroup.Europe,
                    currency: "GRD"
                }, {
                    name: c.t(null, void 0, r(463779)),
                    code: "hk",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "HKD"
                }, {
                    name: c.t(null, void 0, r(661366)),
                    code: "hu",
                    group: yn.MarketGroup.Europe,
                    currency: "HUF"
                }, {
                    name: c.t(null, void 0, r(440188)),
                    code: "is",
                    group: yn.MarketGroup.Europe,
                    currency: "ISK"
                }, {
                    name: c.t(null, void 0, r(372520)),
                    code: "in",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "INR"
                }, {
                    name: c.t(null, void 0, r(802975)),
                    code: "id",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "IDR"
                }, {
                    name: c.t(null, void 0, r(711527)),
                    code: "ie",
                    group: yn.MarketGroup.Europe,
                    currency: "IRP"
                }, {
                    name: c.t(null, void 0, r(803354)),
                    code: "il",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "ILS"
                }, {
                    name: c.t(null, void 0, r(898163)),
                    code: "it",
                    group: yn.MarketGroup.Europe,
                    currency: "ITL"
                }, {
                    name: c.t(null, void 0, r(200068)),
                    code: "jp",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "JPY"
                }, {
                    name: c.t(null, void 0, r(814966)),
                    code: "ke",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "KES"
                }, {
                    name: c.t(null, void 0, r(587752)),
                    code: "kr",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "KRW"
                }, {
                    name: c.t(null, void 0, r(395130)),
                    code: "kw",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "KWD"
                }, {
                    name: c.t(null, void 0, r(282773)),
                    code: "lv",
                    group: yn.MarketGroup.Europe,
                    currency: "LVR"
                }, {
                    name: c.t(null, void 0, r(892100)),
                    code: "lt",
                    group: yn.MarketGroup.Europe,
                    currency: "LTL"
                }, {
                    name: c.t(null, void 0, r(975447)),
                    code: "lu",
                    group: yn.MarketGroup.Europe,
                    currency: gn
                }, {
                    name: c.t(null, void 0, r(804766)),
                    code: "lk",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "LKR"
                }, {
                    name: c.t(null, void 0, r(245948)),
                    code: "mw",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "MWK"
                }, {
                    name: c.t(null, void 0, r(627967)),
                    code: "my",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "MYR"
                }, {
                    name: c.t(null, void 0, r(150054)),
                    code: "mu",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "MUR"
                }, {
                    name: c.t(null, void 0, r(865700)),
                    code: "mx",
                    group: yn.MarketGroup.MexicoSouthAmerica,
                    currency: "MXN"
                }, {
                    name: c.t(null, void 0, r(721433)),
                    code: "ma",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "MAD"
                }, {
                    name: c.t(null, void 0, r(100026)),
                    code: "mz",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "MZM"
                }, {
                    name: c.t(null, void 0, r(570618)),
                    code: "na",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "NAD"
                }, {
                    name: c.t(null, void 0, r(616862)),
                    code: "nl",
                    group: yn.MarketGroup.Europe,
                    currency: "NLG"
                }, {
                    name: c.t(null, void 0, r(4216)),
                    code: "nz",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "NZD"
                }, {
                    name: c.t(null, void 0, r(849868)),
                    code: "ng",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "NGN"
                }, {
                    name: c.t(null, void 0, r(845523)),
                    code: "no",
                    group: yn.MarketGroup.Europe,
                    currency: "NOK"
                }, {
                    name: c.t(null, void 0, r(285293)),
                    code: "om",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "OMR"
                }, {
                    name: c.t(null, void 0, r(844436)),
                    code: "pk",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "PKR"
                }, {
                    name: c.t(null, void 0, r(851111)),
                    code: "pe",
                    group: yn.MarketGroup.MexicoSouthAmerica,
                    currency: "PEN"
                }, {
                    name: c.t(null, void 0, r(613647)),
                    code: "ph",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "PHP"
                }, {
                    name: c.t(null, void 0, r(968609)),
                    code: "pl",
                    group: yn.MarketGroup.Europe,
                    currency: "PLZ"
                }, {
                    name: c.t(null, void 0, r(39894)),
                    code: "pt",
                    group: yn.MarketGroup.Europe,
                    currency: "PTE"
                }, {
                    name: c.t(null, void 0, r(933753)),
                    code: "qa",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "QAR"
                }, {
                    name: c.t(null, void 0, r(905945)),
                    code: "ro",
                    group: yn.MarketGroup.Europe,
                    currency: "RON"
                }, {
                    name: c.t(null, void 0, r(934883)),
                    code: "ru",
                    group: yn.MarketGroup.Europe,
                    currency: "RUR"
                }, {
                    name: c.t(null, void 0, r(758297)),
                    code: "rw",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "RWF"
                }, {
                    name: c.t(null, void 0, r(761523)),
                    code: "sa",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "SAR"
                }, {
                    name: c.t(null, void 0, r(718529)),
                    code: "rs",
                    group: yn.MarketGroup.Europe,
                    currency: "RSD"
                }, {
                    name: c.t(null, void 0, r(420821)),
                    code: "sc",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "SCR"
                }, {
                    name: c.t(null, void 0, r(643795)),
                    code: "sg",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "SGD"
                }, {
                    name: c.t(null, void 0, r(721821)),
                    code: "si",
                    group: yn.MarketGroup.Europe,
                    currency: "EUR"
                }, {
                    name: c.t(null, void 0, r(263432)),
                    code: "sk",
                    group: yn.MarketGroup.Europe,
                    currency: "SKK"
                }, {
                    name: c.t(null, void 0, r(310082)),
                    code: "za",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "ZAR"
                }, {
                    name: c.t(null, void 0, r(788321)),
                    code: "es",
                    group: yn.MarketGroup.Europe,
                    currency: "ESP"
                }, {
                    name: c.t(null, void 0, r(369963)),
                    code: "se",
                    group: yn.MarketGroup.Europe,
                    currency: "SEK"
                }, {
                    name: c.t(null, void 0, r(733971)),
                    code: "ch",
                    group: yn.MarketGroup.Europe,
                    currency: "CHF"
                }, {
                    name: c.t(null, void 0, r(273157)),
                    code: "tw",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "TWD"
                }, {
                    name: c.t(null, void 0, r(498183)),
                    code: "tz",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "TZS"
                }, {
                    name: c.t(null, void 0, r(553044)),
                    code: "th",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "THB"
                }, {
                    name: c.t(null, void 0, r(67759)),
                    code: "tn",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "TND"
                }, {
                    name: c.t(null, void 0, r(631810)),
                    code: "tr",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "TRL"
                }, {
                    name: c.t(null, void 0, r(588693)),
                    code: "ug",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "UGX"
                }, {
                    name: c.t(null, void 0, r(317475)),
                    code: "ua",
                    group: yn.MarketGroup.Europe,
                    currency: "UAK"
                }, {
                    name: c.t(null, void 0, r(249091)),
                    code: "ae",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "AED"
                }, {
                    name: c.t(null, void 0, r(28273)),
                    code: "gb",
                    group: yn.MarketGroup.Europe,
                    currency: "GBP"
                }, {
                    name: c.t(null, void 0, r(643503)),
                    code: "ve",
                    group: yn.MarketGroup.MexicoSouthAmerica,
                    currency: "VEF"
                }, {
                    name: c.t(null, void 0, r(85221)),
                    code: "vn",
                    group: yn.MarketGroup.AsiaPacific,
                    currency: "VND"
                }, {
                    name: c.t(null, void 0, r(867393)),
                    code: "zm",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "ZMK"
                }, {
                    name: c.t(null, void 0, r(959155)),
                    code: "zw",
                    group: yn.MarketGroup.MiddleEastAfrica,
                    currency: "ZWD"
                }]
            }
            var bn = r(763736);
            const xn = ["us", "in", "de", "jp", "ca", "gb"],
                _n = {
                    us: ["States", "United States", "America", "United States of America"],
                    gb: ["UK", "Great Britain", "Britain"]
                };

            function Cn(e, t) {
                const r = Tn(e.id),
                    o = Tn(t.id);
                return r !== o ? r - o : e.name.localeCompare(t.name)
            }

            function Tn(e) {
                const t = xn.indexOf(e);
                return t >= 0 ? t : xn.length
            }

            function kn(e) {
                const {
                    pillAppearance: t = bo.Removable,
                    pillLabel: l,
                    pillTooltip: a,
                    pillStatusSlot: s,
                    disabled: i,
                    onOpenChange: u,
                    ...d
                } = e, h = (0, n.useMemo)(() => e.options ? ? vn().map(e => ({
                    id: e.code,
                    name: e.name,
                    code: e.code.toUpperCase(),
                    logoUrl: (0, bn.getLogoUrlResolver)().getCountryFlagUrl(e.code.toUpperCase(), bn.LogoSize.Medium),
                    groupId: e.group,
                    searchAliases: _n[e.code]
                })).sort(Cn), [e.options]), p = (0, n.useMemo)(() => e.defaultOption ? ? {
                    name: c.t(null, {
                        context: "country_select"
                    }, r(850338))
                }, [e.defaultOption]), m = (0, n.useMemo)(() => ({
                    presetIds: d.value.presetIds.filter(e => d.presets ? .some(t => t.id === e)),
                    optionIds: d.value.optionIds.filter(e => h.some(t => t.id === e))
                }), [d.value, d.presets, h]), {
                    isOpen: f,
                    onClose: y,
                    anchorButtonRef: g,
                    onOpen: S
                } = (0, Mr.useDefaultButtonAnchorProps)(), v = (0, kr.useOpenPopoverOnAnchorKeyDown)({
                    isOpen: f,
                    onOpen: b
                });
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)(pn, {
                        appearance: t,
                        isOpened: f,
                        value: m,
                        options: h,
                        presets: d.presets,
                        defaultOption: p,
                        hasLogos: d.hasLogos,
                        label: l,
                        tooltip: a,
                        statusSlot: s,
                        disabled: i,
                        onClick: function() {
                            if (f) return void x();
                            b()
                        },
                        onKeyDown: v,
                        onReset: function() {
                            g.current ? .focus(), d.onChange(Wo)
                        },
                        reference: g,
                        dataQaId: (0, Ir.dataQaIds)("country-select-pill", d.dataQaId)
                    }), (0, o.jsx)(Zo, { ...d,
                        value: m,
                        options: h,
                        defaultOption: p,
                        isOpen: f,
                        anchorRef: g,
                        onClose: x
                    })]
                });

                function b() {
                    S(), u ? .(!0)
                }

                function x() {
                    y(!0), u ? .(!1)
                }
            }
            var Mn = r(670715);

            function In(e) {
                const t = e.searchTerms();
                return t.length > 0 ? t : void 0
            }

            function wn(e) {
                const t = e.filter(e => !(0, H.isAllSearchSourcesSelected)(e));
                const r = (0, H.splitSearchSourcesByGroup)(t),
                    o = (0, I.getExchangesGroupName)(),
                    n = [],
                    l = [];
                return r.forEach((e, t) => {
                    l.push({
                        id: t,
                        title: o[t] ? ? t
                    }), e.forEach(e => {
                        n.push(function(e) {
                            return {
                                id: e.value(),
                                name: e.name(),
                                code: e.getRequestCountryValue(),
                                description: e.description(),
                                groupId: e.group(),
                                logoUrl: (0, Mn.getFlagSrc)({
                                    country: e.country(),
                                    providerId: e.providerId(),
                                    sourceId: e.sourceId()
                                }),
                                searchAliases: In(e)
                            }
                        }(e))
                    })
                }), {
                    options: n,
                    groups: l
                }
            }

            function En(e, t) {
                return 0 === e.optionIds.length ? t.find(e => (0, H.isAllSearchSourcesSelected)(e)) ? ? null : t.find(t => t.value() === e.optionIds[0]) ? ? null
            }

            function An() {
                const {
                    searchSources: e,
                    selectedSearchSource: t,
                    setSelectedSearchSource: l,
                    setSelectedIndex: a,
                    searchRef: s,
                    isMobile: i,
                    allSearchSourcesTitle: u
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), d = (0, n.useMemo)(() => wn(e), [e]), h = (0, n.useMemo)(() => {
                    const t = u ? ? En(Wo, e) ? .name();
                    return void 0 === t ? void 0 : {
                        name: t
                    }
                }, [u, e]), p = (0, n.useMemo)(() => {
                    return null === (e = t) || (0, H.isAllSearchSourcesSelected)(e) ? Wo : {
                        presetIds: [],
                        optionIds: [e.value()]
                    };
                    var e
                }, [t]), m = (0, n.useMemo)(() => {
                    const e = d.options.find(e => p.optionIds.includes(e.id));
                    return void 0 === e ? .code ? void 0 : e.name
                }, [d.options, p]);
                return (0, o.jsx)(Wt.PillContext.Provider, {
                    value: {
                        size: zt.PillSize.XSmall,
                        shape: zt.PillShape.Round
                    },
                    children: (0, o.jsx)("div", {
                        "data-qa-id": "sources-button",
                        children: (0, o.jsx)(kn, {
                            mode: vo.Single,
                            title: c.t(null, {
                                context: "symbol_search_sources_dropdown_title"
                            }, r(592338)),
                            pillAppearance: bo.Filter,
                            pillTooltip: m,
                            options: d.options,
                            groups: d.groups,
                            hasLogos: !0,
                            defaultOption: h,
                            value: p,
                            onChange: function(t) {
                                const r = En(t, e) ? ? (0, oe.getDefaultSearchSource)();
                                if (null === r) return;
                                l(r), a(-1), i || s.current ? .focus()
                            },
                            dataQaId: "ss-filter-select-button"
                        })
                    })
                })
            }
            var Pn = r(604522),
                Nn = r(35869),
                jn = r(205241);

            function Rn(e) {
                const {
                    selectedOption: t,
                    defaultOption: r,
                    options: l,
                    onSelect: a,
                    label: s,
                    isReadOnly: i = !1,
                    ...c
                } = e, {
                    anchorProps: u,
                    popoverProps: d
                } = (0, Pn.useMenuAnchorProps)(), h = (0, n.useMemo)(() => [{
                    type: "title",
                    title: s,
                    visible: Nn.MenuItemVisible.MobileOnly
                }, {
                    type: "divider",
                    visible: Nn.MenuItemVisible.MobileOnly
                }, ...l.map(e => ({
                    title: e.title,
                    onClick: () => {
                        d.onClose(!1), a(e)
                    },
                    closeOnClick: Nn.CloseOnClick.DoNotClose,
                    selected: t.value === e.value
                }))], [l, a, d, s, t]), p = (0, n.useCallback)(() => a(r), [a, r]), m = t.shortTitle ? ? t.title, f = t.shortTitle && t.shortTitle !== t.title ? t.title : void 0, y = t.value !== r.value, g = y ? (0, o.jsx)(Zt.PillActiveText, {
                    children: m
                }) : (0, o.jsx)(Ht.PillPrimaryText, {
                    children: m
                });
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)(Wt.PillContext.Provider, {
                        value: {
                            size: zt.PillSize.XSmall,
                            shape: zt.PillShape.Round
                        },
                        children: (0, o.jsx)("div", { ...c,
                            children: (0, o.jsxs)(Kt.Pill, {
                                type: y ? zt.PillType.Tertiary : zt.PillType.Primary,
                                children: [i ? (0, o.jsx)(qt.PillLayoutUniversal, {
                                    startTextSlot: g
                                }) : (0, o.jsx)(Ut.PillActiveArea, { ...u,
                                    tooltip: f,
                                    "data-qa-id": "ss-filter-select-button",
                                    children: (0, o.jsx)(qt.PillLayoutUniversal, {
                                        startTextSlot: g,
                                        endIconSlot: y ? void 0 : (0, o.jsx)(gr.ArrowIconPillPart, {
                                            open: d.isOpen
                                        })
                                    })
                                }), y && !i && (0, o.jsx)(Ut.PillActiveArea, {
                                    onClick: p,
                                    "data-qa-id": "ss-filter-reset-button",
                                    children: (0, o.jsx)(_r, {})
                                })]
                            })
                        })
                    }), !i && (0, o.jsx)(jn.MenuPopover, { ...d,
                        items: h
                    })]
                })
            }
            var Ln = r(426669),
                Bn = r(825055);
            const On = "wrap-sWb37Y2q",
                Fn = "filterItem-sWb37Y2q",
                Dn = "symbolTypeDivider-sWb37Y2q";

            function Gn(e) {
                const {
                    selectedSymbolTypeItem: t,
                    onChangeSymbolType: l
                } = e, {
                    selectedFilterValues: a,
                    setSelectedFilterValues: s,
                    setSelectedIndex: i,
                    searchRef: u,
                    selectedSymbolType: d,
                    symbolTypes: h,
                    selectedSearchSource: p,
                    searchSources: m,
                    isMobile: f,
                    getFiltersBySymbolType: y
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), g = (0, n.useMemo)(() => h.map(e => ({
                    value: e.value,
                    title: e.name
                })), [h]), S = (0, n.useCallback)(e => {
                    null !== e.value && (l(e.value), f || u.current ? .focus())
                }, [l, f]), v = g.find(e => e.value === t ? .value), b = (0, oe.getAllSymbolTypesValue)(), x = g.find(e => e.value === b) ? ? {
                    value: b,
                    title: c.t(null, void 0, r(233690))
                }, _ = Boolean(p && m.length > 1 && !(0, oe.exchangeSelectDisabled)(d)), C = y(d), T = _ || Boolean(C ? .length);
                return v || T ? (0, o.jsxs)("div", {
                    className: On,
                    children: [v && (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)("div", {
                            className: Fn,
                            children: (0, o.jsx)(Rn, {
                                selectedOption: v,
                                defaultOption: x,
                                options: g,
                                onSelect: S,
                                label: c.t(null, void 0, r(623526)),
                                isReadOnly: 1 === h.length,
                                "data-qa-id": "ss-symbol-type-filter"
                            })
                        }), T && (0, o.jsx)("div", {
                            className: Dn,
                            children: (0, o.jsx)(Ln.Divider, {
                                orientation: Bn.DividerOrientation.Vertical,
                                size: Bn.DividerSize.XSmall
                            })
                        })]
                    }), _ && (0, o.jsx)("div", {
                        className: Fn,
                        children: oe.isSymbolSearchCountrySelectEnabled ? (0, o.jsx)(An, {}) : (0, o.jsx)(Tr, {})
                    }), C && C.map(e => {
                        const {
                            id: t,
                            options: r,
                            label: n
                        } = e, l = r.find(e => e.value === A.FILTER_DEFAULT_VALUE);
                        if (!l) throw new Error("There must be default filter value in filter definition");
                        const c = r.find(e => e.value === a[d] ? .[t]) || l;
                        return (0, o.jsx)("div", {
                            className: Fn,
                            children: (0, o.jsx)(Rn, {
                                selectedOption: c,
                                defaultOption: l,
                                options: r,
                                onSelect: e => {
                                    s(d, {
                                        [t]: e.value
                                    }), (0, F.trackEvent)("New SS", d, null === e.value ? e.analyticsLabel : e.value), i(-1), f || u.current ? .focus()
                                },
                                label: n,
                                "data-qa-id": t
                            })
                        }, t)
                    })]
                }) : null
            }
            var Vn = r(756067),
                zn = r(520519),
                Wn = r(732630),
                Kn = r(850967),
                Un = r(340226);
            const qn = "otherSymbols-vrsMMDsV",
                Qn = "newStyles-vrsMMDsV",
                Hn = "smallFont-vrsMMDsV",
                Zn = "resetFilters-vrsMMDsV",
                $n = "bold-vrsMMDsV",
                Xn = "noResultsDesktop-vrsMMDsV",
                Jn = "token-vrsMMDsV",
                Yn = "showMe-vrsMMDsV",
                el = (0, oe.getDefaultSearchSource)(),
                tl = c.t(null, {
                    context: "punctuationFullStop"
                }, r(161708));

            function rl(e) {
                const {
                    otherSymbolsCount: t,
                    onClick: n,
                    token: l
                } = e, {
                    isAllSearchSourcesSelected: a,
                    symbolSearchContent: i,
                    symbolTypes: u,
                    emptyState: d,
                    setSelectedSearchSource: h,
                    setSelectedFilterValues: p,
                    selectedFilterValues: m
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), f = i.currentSelectedSearchSource, {
                    symbolSearchState: y
                } = (0, we.useSymbolSearchDialogBodySlotContext)(), g = u.find(e => e.value === i.currentSymbolType) ? .name, S = d ? ? X, v = f && !a(f), b = function() {
                    if (!oe.isSeparateSymbolSearchTabs) return c.t(null, {
                        plural: "{matchingCount} matching symbols found with other filters",
                        count: t,
                        replace: {
                            matchingCount: `<span class="${$n}">${t.toString()}</span>`
                        }
                    }, r(101228));
                    if (y === Te.SymbolSearchState.ResetFilter) return c.t(null, {
                        plural: "There are also {count} symbols in other markets",
                        count: t,
                        replace: {
                            count: t.toString()
                        }
                    }, r(438775));
                    return c.t(null, {
                        replace: {
                            symbolType: `<span class="${$n}">${g||""}</span>`
                        }
                    }, r(972173))
                }();
                return (0, o.jsxs)(S, {
                    className: Xn,
                    children: [(0, o.jsx)("div", {
                        className: s()(qn, oe.isSeparateSymbolSearchTabs && Qn),
                        children: function() {
                            if (i.currentSymbolType !== (0, oe.getAllSymbolTypesValue)()) {
                                const e = `<span class="${$n}">${g||""}</span>`;
                                if (oe.isSeparateSymbolSearchTabs) {
                                    const t = m[i.currentSymbolType],
                                        n = t && Object.values(t).some(e => e !== A.FILTER_DEFAULT_VALUE);
                                    if (y === Te.SymbolSearchState.ResetTabFilter || v || n) {
                                        const t = "" === l ? c.t(null, {
                                            replace: {
                                                symbolType: e
                                            }
                                        }, r(465606)) : c.t(null, {
                                            replace: {
                                                symbolType: e,
                                                symbol: `<span class="${Jn}">${l}</span>`
                                            }
                                        }, r(203085));
                                        return (0, o.jsx)("span", {
                                            dangerouslySetInnerHTML: {
                                                __html: t
                                            }
                                        })
                                    }
                                }
                                if (v) {
                                    const t = `${c.t(null,{replace:{symbolType:e,exchangeName:`<span class="${$n}">${f.name()}</span>`}},r(488599))}${tl}`;
                                    return (0, o.jsx)("span", {
                                        dangerouslySetInnerHTML: {
                                            __html: t
                                        }
                                    })
                                }
                                const t = c.t(null, {
                                        replace: {
                                            symbolType: e
                                        }
                                    }, r(271840)),
                                    n = l ? c.t(null, {
                                        replace: {
                                            symbolType: e,
                                            symbol: `<span class="${Jn}">${l}</span>`
                                        }
                                    }, r(534132)) : t,
                                    a = `${t}${tl}`;
                                return (0, o.jsx)("span", {
                                    dangerouslySetInnerHTML: {
                                        __html: oe.isSeparateSymbolSearchTabs ? n : a
                                    }
                                })
                            }
                            if (v) {
                                const e = `${c.t(null,{replace:{exchangeName:`<span class="${$n}">${f.name()}</span>`}},r(406013))}${tl}`;
                                return (0, o.jsx)("span", {
                                    dangerouslySetInnerHTML: {
                                        __html: e
                                    }
                                })
                            }
                            return ""
                        }()
                    }), (0, o.jsx)("div", {
                        className: s()(qn, oe.isSeparateSymbolSearchTabs && Hn),
                        children: (0, o.jsx)("span", {
                            dangerouslySetInnerHTML: {
                                __html: b
                            }
                        })
                    }), oe.isSeparateSymbolSearchTabs ? (0, o.jsx)("div", {
                        className: Zn,
                        children: function() {
                            if (y === Te.SymbolSearchState.ResetFilter) return (0, o.jsx)(vt.LightButton, {
                                className: Yn,
                                size: bt.ButtonSize.Small,
                                onClick: n,
                                children: c.t(null, void 0, r(621430))
                            });
                            return (0, o.jsx)(vt.LightButton, {
                                className: Yn,
                                size: bt.ButtonSize.Small,
                                onClick: x,
                                children: c.t(null, void 0, r(924328))
                            })
                        }()
                    }) : (0, o.jsx)(Kn.Button, {
                        className: Zn,
                        size: Un.ButtonSize.Medium,
                        appearance: Un.ButtonAppearance.Stroke,
                        onClick: n,
                        children: c.t(null, void 0, r(621430))
                    })]
                });

                function x() {
                    v && function() {
                        if (null === el) return;
                        h(el)
                    }();
                    const e = i.tabSelectFilters;
                    if (!e) return;
                    const t = e.reduce((e, t) => (e[t.id] = A.FILTER_DEFAULT_VALUE, e), {});
                    p(i.currentSymbolType, t)
                }
            }
            var ol = r(195913),
                nl = r.n(ol),
                ll = r(323796),
                al = r.n(ll);
            const sl = "search-MslQqvS6",
                il = "upperCase-MslQqvS6",
                cl = "input-MslQqvS6",
                ul = "inputContainer-MslQqvS6",
                dl = "inputContainerMobile-MslQqvS6",
                hl = "spreadsToggle-MslQqvS6",
                pl = "spreadsToggleCollapsed-MslQqvS6",
                ml = "bubblesContainer-MslQqvS6",
                fl = "bubbles-MslQqvS6",
                yl = "spinnerWrap-MslQqvS6",
                gl = "emptyText-MslQqvS6",
                Sl = "emptyIcon-MslQqvS6",
                vl = "noResultsDesktop-MslQqvS6",
                bl = "tradingFilterButtonRow-MslQqvS6",
                xl = "emptySpace-MslQqvS6",
                _l = (0, i.isFeaturesetEnabled)("hide_image_invalid_symbol");

            function Cl(e) {
                const {
                    otherSymbolsCount: t,
                    onChangeSymbolTypeFilter: r,
                    onResetFilters: l,
                    onListTouchMove: a,
                    listRef: s,
                    listWrapRef: i,
                    onLoadMoreSymbols: c,
                    canLoadMore: u,
                    tradingFilterButton: d
                } = e, {
                    mode: h,
                    selectedSymbolType: p,
                    symbolTypes: m,
                    feedItems: f,
                    contentItem: y,
                    emptyState: g = Tl,
                    symbolSearchContent: S,
                    symbolSearchState: v
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), b = m.map(e => ({
                    id: e.value,
                    children: e.name
                })), x = p !== (0, oe.getAllSymbolTypesValue)() ? m.find(e => e.value === p) : void 0, _ = (0, n.useCallback)(e => r(e.id), [r]), C = h === Te.SymbolSearchDialogMode.SymbolSearch && [Te.SymbolSearchState.Good, Te.SymbolSearchState.LoadingWithPaginated].includes(v), T = y ? ? yr.SymbolSearchDialogContentItem, k = (0, n.useMemo)(() => f.map(e => (0, o.jsx)(T, { ...e,
                    searchToken: S.token
                })), [f]);
                return (0, o.jsxs)(o.Fragment, {
                    children: [h === Te.SymbolSearchDialogMode.SymbolSearch && (0, o.jsxs)(o.Fragment, {
                        children: [(0, o.jsx)("div", {
                            className: ml,
                            children: m.length > 0 && !x && (0, o.jsx)(zn.RoundButtonTabs, {
                                id: "symbol-search-tabs",
                                isActive: e => e.id === p,
                                onActivate: _,
                                overflowBehaviour: Vn.mobiletouch ? Wn.TabsOverflowBehaviour.Scroll : Wn.TabsOverflowBehaviour.Collapse,
                                className: fl,
                                items: b
                            })
                        }), (0, o.jsx)(Gn, {
                            selectedSymbolTypeItem: x,
                            onChangeSymbolType: r
                        }), d && (0, o.jsx)("div", {
                            className: bl,
                            children: d
                        }), (0, o.jsx)("div", {
                            className: xl
                        })]
                    }), (0, o.jsx)(fr, {
                        listRef: s,
                        listWrapRef: i,
                        onTouchMove: a,
                        items: k,
                        getItemSize: () => 56,
                        onLoadMoreSymbols: c,
                        canLoadMore: u,
                        hideFeed: !C
                    }), v === Te.SymbolSearchState.Loading && (0, o.jsx)("div", {
                        className: yl,
                        children: (0, o.jsx)(or.SpaceLoader, {
                            position: or.SpaceLoaderPosition.overlay
                        })
                    }), h === Te.SymbolSearchDialogMode.SymbolSearch && (0, o.jsxs)(n.Fragment, {
                        children: [(v === Te.SymbolSearchState.ResetFilter || v === Te.SymbolSearchState.ResetTabFilter) && (0, o.jsx)(rl, {
                            token: S.token,
                            otherSymbolsCount: t,
                            onClick: l
                        }), v === Te.SymbolSearchState.Empty && (0, o.jsx)(g, {})]
                    })]
                })
            }

            function Tl(e) {
                const t = (0, Vt.useTheme)() === Ie.StdTheme.Dark ? nl() : al();
                return (0, o.jsxs)(X, {
                    className: vl,
                    children: [!_l && (0, o.jsx)(z.Icon, {
                        icon: t,
                        className: Sl
                    }), (0, o.jsx)("div", {
                        className: gl,
                        children: c.t(null, void 0, r(41777))
                    })]
                })
            }
            var kl = r(810568),
                Ml = r.n(kl);
            const Il = (0, oe.getDefaultSearchSource)();

            function wl(e) {
                const {
                    trading: t
                } = e, {
                    mode: l,
                    setMode: a,
                    setSelectedIndex: d,
                    isMobile: h,
                    selectedSearchSource: p,
                    setSelectedSearchSource: m,
                    isAllSearchSourcesSelected: S,
                    selectedSymbolType: b,
                    setSelectedSymbolType: x,
                    symbolSearchContent: _,
                    setSymbolSearchContent: C,
                    searchRef: T,
                    listWrapRef: M,
                    setSearchSpreads: I,
                    showSpreadActions: w,
                    selectedItem: E,
                    forceUpdate: A,
                    placeholder: P,
                    initialScreen: N,
                    footer: j,
                    searchInput: L,
                    upperCaseEnabled: B,
                    externalInput: O,
                    handleKeyDown: D,
                    customSearchSymbols: G,
                    filterQueryParams: V,
                    symbolSearchState: z,
                    setSymbolSearchState: W,
                    onEmptyResults: K,
                    overrideQueryParams: q,
                    getFiltersBySymbolType: Q,
                    showRecents: H,
                    disableTradingFilters: Z,
                    accountFilter: $,
                    searchInitiationPoint: X
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext), [J, Y] = (0, n.useState)(!1), te = void 0 !== G, re = G ? ? pt, ne = (0, n.useRef)(l);
                ne.current = l;
                const le = (0, n.useRef)(new AbortController),
                    [ae, se] = (0, n.useState)(0),
                    ie = (0, n.useRef)(0),
                    [ce, ue] = (0, n.useState)(_.token),
                    de = (0,
                        n.useRef)(null),
                    he = (0, n.useRef)({
                        selectedIndexValue: -1,
                        searchTokenValue: "",
                        searchSpreadsValue: !0
                    }),
                    pe = (0, n.useRef)(null),
                    me = (0, n.useRef)(null),
                    fe = (0, n.useRef)(null),
                    ye = k(t),
                    {
                        brokerWrapper: ge = null,
                        brokerId: Se,
                        brokerTitle: ve,
                        brokerLogoInfo: be,
                        isBrokerChecked: xe = !1,
                        setIsBrokerChecked: _e = () => {},
                        unhideSymbolSearchGroups: Ce = ""
                    } = (Z ? void 0 : ye) ? ? {},
                    ke = Gt(ge),
                    Me = function(e) {
                        const [t, r] = (0, n.useState)(!0);
                        if (void 0 !== e) return {
                            accountFilterTitle: e.title,
                            accountFilterTooltipText: e.tooltipText,
                            accountFilterLogoInfo: e.logoInfo,
                            isAccountFilterChecked: t,
                            setIsAccountFilterChecked: r,
                            isSupportAccountFilter: !0
                        }
                    }($),
                    {
                        isSupportAccountFilter: Ie = !1,
                        accountFilterTitle: Ee,
                        accountFilterTooltipText: Ae,
                        accountFilterLogoInfo: Pe,
                        isAccountFilterChecked: Ne = !1,
                        setIsAccountFilterChecked: je = () => {}
                    } = Me ? ? (Z ? void 0 : ke) ? ? {};
                (0, n.useEffect)(() => () => {
                    le.current.abort(), Ye(), et()
                }, []), (0, n.useEffect)(() => {
                    const e = T.current;
                    if (e) return e.addEventListener("input", We), e.addEventListener("search-input-clear", We), e.addEventListener("focus", Ze), e.addEventListener("select", ze), e.addEventListener("click", ze), e.addEventListener("keyup", Je), () => {
                        e && (e.removeEventListener("input", We), e.removeEventListener("search-input-clear", We), e.removeEventListener("focus", Ze), e.removeEventListener("select", ze), e.removeEventListener("click", ze), e.removeEventListener("keyup", Je))
                    }
                }, [D]), (0, n.useEffect)(() => {
                    Boolean(N) && "" === ce.trim() ? C(e => ({ ...e,
                        tabSelectFilters: Q(b),
                        currentSymbolType: b,
                        token: ce,
                        currentSelectedSearchSource: p
                    })) : (C(e => ({ ...e,
                        symbolStartIndex: 0
                    })), Ue(ce, b, p).then(() => {
                        M.current && (M.current.scrollTop = 0)
                    }))
                }, [ce, b, p, xe, Ne, N, V]), (0, n.useEffect)(() => {
                    if (!E || !T.current) return;
                    const e = (0, ot.isSymbolSearchResult)(E) ? E.exchange : E.parent.exchange;
                    let t;
                    t = "contracts" in E && E.contracts ? .length ? E.contracts[0] : E;
                    const r = {
                            name: t.symbol,
                            exchange: e,
                            prefix: t.prefix,
                            fullName: t.full_name
                        },
                        [o, n] = y(T.current, r, B);
                    T.current.value = o, T.current.setSelectionRange(n, n), A()
                }, [E]);
                const Re = N ? ? "div",
                    Le = Boolean(N) && l !== Te.SymbolSearchDialogMode.SymbolSearch,
                    Be = L ? ? rr.SearchInput,
                    Oe = P || c.t(null, void 0, r(213299)),
                    Fe = (0, n.useMemo)(() => ({
                        listRef: de,
                        resetRecommends: He,
                        updateRecommends: Ue,
                        searchToken: ce,
                        emptyTextClassName: gl,
                        isBrokerChecked: xe,
                        isAccountFilterChecked: Ne,
                        symbolSearchState: z,
                        currentMode: ne
                    }), [de, ce, xe, Ne, z, ne, V]),
                    De = function() {
                        0;
                        if (ve) return (0, o.jsx)(Yt, {
                            text: ve,
                            tooltipText: c.t(null, {
                                replace: {
                                    brokerName: ve
                                }
                            }, r(589072)),
                            isActive: xe,
                            onToggle: _e,
                            logoInfo: be
                        });
                        if (Ee) return (0, o.jsx)(Yt, {
                            text: Ee,
                            tooltipText: Ae,
                            isActive: Ne,
                            onToggle: je,
                            logoInfo: Pe
                        });
                        return null
                    }();
                return (0, o.jsxs)(we.SymbolSearchDialogBodySlotProvider, {
                    value: Fe,
                    children: [!(O && l === Te.SymbolSearchDialogMode.SymbolSearch) && (0, o.jsx)("div", {
                        className: s()(ul, h && dl),
                        children: (0, o.jsx)(Be, {
                            "data-qa-id": "symbol-search-input",
                            "data-role": "search",
                            className: cl,
                            inputClassName: s()(sl, B && il),
                            onReset: function() {
                                if (!T.current) return;
                                T.current.value = "", T.current.dispatchEvent(new CustomEvent("search-input-clear")), Ge({
                                    selectedIndexValue: -1,
                                    searchSpreadsValue: !1,
                                    searchTokenValue: ""
                                }), h || T.current.focus()
                            },
                            clearButtonView: "text",
                            reference: T,
                            isMobile: h,
                            placeholder: Oe,
                            endSlot: w && (0, o.jsxs)(o.Fragment, {
                                children: [J && (0, o.jsx)(Lt, {
                                    state: he,
                                    update: Ke
                                }), (0, o.jsx)("div", {
                                    className: s()(hl, !J && pl),
                                    children: (0, o.jsx)(tt, {
                                        size: Xe.ToggleButtonBaseSize.XSmall,
                                        dataQaId: "spread_operators_toggle",
                                        icon: Ml(),
                                        tooltip: J ? c.t(null, {
                                            context: "search_input_spreads"
                                        }, r(8925)) : c.t(null, {
                                            context: "search_input_spreads"
                                        }, r(323363)),
                                        onClick: () => Y(e => !e),
                                        pressed: J
                                    })
                                })]
                            })
                        })
                    }), Le ? (0, o.jsx)(Re, {}) : (0, o.jsx)(Cl, {
                        otherSymbolsCount: ae,
                        onListTouchMove: function() {
                            T.current ? .blur()
                        },
                        onChangeSymbolTypeFilter: function(e) {
                            x(e), d(-1), h || T.current ? .focus()
                        },
                        onResetFilters: function() {
                            oe.isSeparateSymbolSearchTabs ? z === Te.SymbolSearchState.ResetFilter ? x((0, oe.getAllSymbolTypesValue)()) : Il && m(Il) : (x((0, oe.getAllSymbolTypesValue)()), Il && m(Il));
                            _e(!1), je(!1), h || T.current ? .focus()
                        },
                        tradingFilterButton: De,
                        listRef: de,
                        listWrapRef: M,
                        onLoadMoreSymbols: function() {
                            z !== Te.SymbolSearchState.LoadingWithPaginated && Ue(ce, _.currentSymbolType, p, _.symbolStartIndex)
                        },
                        canLoadMore: 0 !== _.symbolsRemaining
                    }), j]
                });

                function Ge(e) {
                    he.current = { ...e
                    }, pe.current || (pe.current = setTimeout(Ke, 0))
                }

                function Ve() {
                    if (!T.current) return;
                    const [e, t, r] = g(T.current, B);
                    ie.current = t, Ge({
                        selectedIndexValue: -1,
                        searchSpreadsValue: (0, u.isSpread)(r),
                        searchTokenValue: e
                    })
                }

                function ze() {
                    if (!T.current) return;
                    const [, e] = g(T.current, B);
                    e !== ie.current && Ve()
                }

                function We() {
                    A(), Ve()
                }

                function Ke() {
                    const {
                        selectedIndexValue: e,
                        searchTokenValue: t,
                        searchSpreadsValue: r
                    } = he.current;
                    pe.current = null, (0, $e.unstable_batchedUpdates)(() => {
                        I(r), d(e), ue(B ? t.toUpperCase() : t)
                    })
                }
                async function Ue(e, t, r, o) {
                    nt();
                    const n = le.current.signal;
                    try {
                        z === Te.SymbolSearchState.Noop ? W(Te.SymbolSearchState.Loading) : o ? W(Te.SymbolSearchState.LoadingWithPaginated) : (Ye(), et(), me.current = setTimeout(() => {
                            if (n.aborted) return;
                            const r = Q(t);
                            C({
                                token: e,
                                tabSelectFilters: r,
                                currentSymbolType: t,
                                currentSelectedSearchSource: p,
                                renderSymbolSearchList: [],
                                symbolsRemaining: 0,
                                symbolStartIndex: 0
                            }), W(Te.SymbolSearchState.Loading)
                        }, 500));
                        const {
                            accountFilterId: a,
                            isExternal: s
                        } = await async function(e) {
                            if (!Ne) return {};
                            if ($) return {
                                accountFilterId: $.id,
                                isExternal: $.isExternal
                            };
                            if (ge && Ie) {
                                const {
                                    symbolSearchFilterParams: t
                                } = await (0, rt.respectAbort)(e, ge.accountMetainfo());
                                return {
                                    accountFilterId: t ? .id,
                                    isExternal: t ? .isExternal
                                }
                            }
                            return {}
                        }(n), c = xe && ge, d = t === (0, oe.getAllSymbolTypesValue)(), h = "" === e.trim() && !te && !c && !a && d && H;
                        let m;
                        if (xe && ge) {
                            m = (await (0, rt.respectAbort)(n, ge.accountMetainfo())).prefix
                        }
                        const y = f(e) ? ? m ? ? r ? .getRequestExchangeValue(),
                            g = f(e) ? void 0 : (r || p) ? .getRequestCountryValue(),
                            [b, x] = await Promise.all([Qe(n, e, t, r, y, g, o, a, s), h && !o ? R() : Promise.resolve([])]);
                        if (n.aborted) return;
                        const T = x.filter(e => y ? e.exchange ? .toLowerCase() === y.toLowerCase() : !g || e.country ? .toLowerCase() === g.toLowerCase()),
                            k = new Set(T.map(e => `${e.exchange}_${e.symbol}`)),
                            M = b.symbols.filter(e => !k.has(`${e.exchange}_${e.symbol}`));
                        let I = function(e, t = (0, Ot.getChartApi)().symbolsGrouping()) {
                            const r = {},
                                o = [];
                            for (let n = 0; n < e.length; ++n) {
                                const l = e[n];
                                if (l.prefix || Array.isArray(l.contracts)) return e;
                                const a = t[l.type];
                                if (void 0 === a) {
                                    o.push(l);
                                    continue
                                }
                                const s = a.exec(l.symbol);
                                if (s) {
                                    const e = s[1];
                                    let t;
                                    r.hasOwnProperty(e) ? t = r[e] : (t = o.length, r[e] = t, o.push({
                                        type: l.type,
                                        symbol: e,
                                        exchange: l.exchange,
                                        description: l.description,
                                        full_name: l.exchange + ":" + e,
                                        contracts: []
                                    })), o[t].contracts ? .push(l)
                                } else o.push(l)
                            }
                            return o
                        }([...T, ...M]);
                        if (I = function(e, t, r) {
                                if (void 0 === t || 0 === t.length) return e;
                                const o = new Set(r.map(Ft)),
                                    n = [];
                                for (const e of t) {
                                    const t = Ft(e);
                                    o.has(t) || (o.add(t), n.push({ ...e,
                                        is_promo: !0
                                    }))
                                }
                                return 0 === n.length ? e : [...n, ...e]
                            }(I, b.promo_symbols, b.symbols), l = I, I = (0, i.isFeaturesetEnabled)("widget") ? l.filter(e => !e.params || -1 === e.params.indexOf("pro")) : l, o && (I = [..._.renderSymbolSearchList, ...I]), I.length) Ye(), C(r => {
                            const o = Q(t);
                            return { ...r,
                                tabSelectFilters: o,
                                renderSymbolSearchList: I,
                                token: e,
                                symbolsRemaining: b.symbols_remaining,
                                currentSymbolType: t,
                                currentSelectedSearchSource: p,
                                symbolStartIndex: r.symbolStartIndex + b.symbols.length
                            }
                        }), W(Te.SymbolSearchState.Good);
                        else {
                            if (C(r => ({ ...r,
                                    tabSelectFilters: Q(t),
                                    token: e,
                                    symbolsRemaining: 0,
                                    currentSymbolType: t,
                                    currentSelectedSearchSource: p
                                })), d && p && S(p)) return Ye(), W(Te.SymbolSearchState.Empty), void qe();
                            const r = t => async function(e, t, r, o, n) {
                                    const l = {
                                        serverHighlight: !0,
                                        text: (0, u.shortName)(t),
                                        exchange: f(t) || "",
                                        type: oe.isSeparateSymbolSearchTabs ? r : (0, oe.getAllSymbolTypesValue)(),
                                        lang: window.language || "",
                                        sortByCountry: tr(),
                                        enableGrouping: (0, v.isFeatureEnabled)("symbol_search_grouping") && !Se && !o,
                                        ...Dt({
                                            brokerId: Se,
                                            isBrokerChecked: xe,
                                            accountFilterId: o,
                                            isExternal: n,
                                            isAccountFilterChecked: Ne
                                        }),
                                        unhideSymbolSearchGroups: Ce,
                                        signal: e
                                    };
                                    return re(l)
                                }(n, e, t, a, s),
                                o = await Promise.all([r((0, oe.getAllSymbolTypesValue)()), oe.isSeparateSymbolSearchTabs ? r(t) : Promise.resolve(null)]);
                            if (n.aborted) return;
                            Ye();
                            const [l, i] = o.map(e => null === e ? 0 : e.symbols.length);
                            i ? (W(Te.SymbolSearchState.ResetTabFilter), se(i)) : l ? (W(Te.SymbolSearchState.ResetFilter), se(l)) : W(Te.SymbolSearchState.Empty), qe()
                        }
                    } catch (e) {
                        (0, rt.skipAbortError)(e)
                    }
                    var l
                }

                function qe() {
                    K && (fe.current = setTimeout(() => K(), 1e3))
                }
                async function Qe(e, t, r, o, n, l, a, s, i) {
                    const c = {
                            serverHighlight: !0,
                            text: (0, u.shortName)(t),
                            exchange: n,
                            country: l,
                            type: r,
                            lang: window.language || "",
                            enableGrouping: (0, v.isFeatureEnabled)("symbol_search_grouping") && !Se && !s,
                            sortByCountry: tr(),
                            ...Dt({
                                brokerId: Se,
                                isBrokerChecked: xe,
                                accountFilterId: s,
                                isExternal: i,
                                isAccountFilterChecked: Ne
                            }),
                            unhideSymbolSearchGroups: Ce,
                            signal: e,
                            start: a,
                            filterQueryParams: V,
                            overrideQueryParams: q,
                            searchInitiationPoint: void 0
                        },
                        d = gt;
                    return void 0 !== d && await (0, rt.delay)(e, d), re(c)
                }

                function He() {
                    nt(), W(Te.SymbolSearchState.Empty), ue(""), I(!1), C(e => ({ ...e,
                        symbolStartIndex: 0
                    })), Ye()
                }

                function Ze() {
                    ne.current === Te.SymbolSearchDialogMode.Watchlist && (a(Te.SymbolSearchDialogMode.SymbolSearch), (0, F.trackEvent)("Watchlist", "Mobile SS", "Go to SS page"))
                }

                function Je(e) {
                    switch ((0, St.hashFromEvent)(e)) {
                        case 37:
                        case 39:
                            ze()
                    }
                }

                function Ye() {
                    me.current && clearTimeout(me.current)
                }

                function et() {
                    fe.current && clearTimeout(fe.current)
                }

                function nt() {
                    le.current.abort(), le.current = new AbortController
                }
            }
            var El = r(44495),
                Al = function(e) {
                    return e.SourceId = "source_id", e.EconomicCategory = "economic_category",
                        e.SearchType = "search_type", e.Sector = "sector", e.Product = "product", e.Centralization = "centralization", e.OnlyHasOptions = "only_has_options", e
                }({}),
                Pl = r(423759),
                Nl = r(561963),
                jl = r(608024);

            function Rl(e) {
                const t = (0, n.useMemo)(M.getWidgetSymbolSearchConfig, []),
                    r = void 0 === t,
                    [o, l] = (0, n.useState)(() => function(e) {
                        const {
                            configuredDefaultExchange: t,
                            defaultSearchSource: r,
                            savedSearchSourceName: o,
                            searchSources: n
                        } = e;
                        if (void 0 !== t) {
                            const e = n.find(e => e.value() === t.toUpperCase());
                            if (void 0 !== e) return e
                        }
                        if (void 0 !== o) {
                            const e = n.find(e => e.value() === o);
                            if (void 0 !== e) return e
                        }
                        return r
                    }({ ...e,
                        configuredDefaultExchange: t ? .defaultExchange,
                        savedSearchSourceName: r ? b.getValue(x.SymbolSearchSettingsKey.SelectedSearchSource, "") : void 0
                    }));
                return [o, (0, n.useCallback)(e => {
                    var t;
                    l(e), r && (t = e, b.setValue(x.SymbolSearchSettingsKey.SelectedSearchSource, t.value()))
                }, [r])]
            }

            function Ll(e) {
                const {
                    selectedSymbolSettingsKey: t = x.SymbolSearchSettingsKey.SelectedSymbolType
                } = e, [r, o] = (0, n.useState)(() => {
                    if (1 === e.types.length) return e.types[0].value;
                    const r = e.initialSymbolType ? ? b.getValue(t, (0, oe.getAllSymbolTypesValue)());
                    return e.types.find(e => e.value === r) ? r : (0, oe.getAllSymbolTypesValue)()
                });
                return [r, (0, n.useCallback)(e => {
                    o(e),
                        function(e, t = x.SymbolSearchSettingsKey.SelectedSymbolType) {
                            b.setValue(t, e)
                        }(e, t)
                }, [t])]
            }
            var Bl = r(956426),
                Ol = r(608996),
                Fl = r(585470),
                Dl = r(752033),
                Gl = r(653868);
            const Vl = "dialog-miP9eTAe",
                zl = "tabletDialog-miP9eTAe",
                Wl = "desktopDialog-miP9eTAe",
                Kl = "backButton-miP9eTAe",
                Ul = (0, v.isFeatureEnabled)("broker_id_session"),
                ql = (0, oe.getAvailableSearchSources)(),
                Ql = (0, oe.getDefaultSearchSource)(),
                Hl = (0, i.isFeaturesetEnabled)("uppercase_instrument_names"),
                Zl = [Ue.Futures, Ue.Forex, Ue.Bond, Ue.Economic, Ue.Options],
                $l = (0, i.isFeaturesetEnabled)("symbol_search_highlight_active_symbol") && (!!(0, i.isFeaturesetEnabled)("widget") || window.TradingView.onChartPage),
                Xl = { ...Qe.DialogBreakpoints,
                    TabletNormal: "(max-width: 800px)"
                };

            function Jl(e) {
                const {
                    deps: t,
                    onClose: a,
                    initialMode: s,
                    defaultValue: i = "",
                    showSpreadActions: u,
                    hideMarkedListFlag: h,
                    selectSearchOnInit: p = !0,
                    onSearchComplete: m,
                    dialogTitle: f = c.t(null, {
                        context: "symbol_search_dialog_title"
                    }, r(845228)),
                    placeholder: g,
                    fullscreen: _,
                    initialScreen: C,
                    wrapper: T,
                    dialog: N,
                    contentItem: j,
                    footer: R,
                    searchInput: O,
                    emptyState: D,
                    autofocus: G,
                    dialogWidth: z,
                    onKeyDown: W,
                    searchSourcesScreen: K,
                    customSearchSymbols: q,
                    isDisableFiltering: Q,
                    disableRecents: Z,
                    disableTradingFilters: $ = !1,
                    accountFilter: X,
                    initialSymbolType: J,
                    shouldReturnFocus: Y,
                    onSymbolFiltersParamsChange: ee,
                    onEmptyResults: te,
                    enableOptionsChain: re,
                    overrideQueryParams: ne,
                    hiddenFilterIds: le,
                    showRecents: ae = !0,
                    searchInitiationPoint: se = Pl.SearchInitiationPoint.SymbolSearch,
                    selectedSymbolSettingsKey: ie,
                    filterValuesSettingsKey: ce
                } = e, ue = t.optionsSymbolSearch, de = !0 === re && null !== ue, he = t.markedListFlag, pe = (0, n.useCallback)((e, t) => null === he ? null : (0, o.jsx)(he, {
                    className: t,
                    symbol: e
                }), [he]), me = (0, n.useMemo)(() => Q ? [] : e.symbolTypes ? ? (0, oe.getAvailableSymbolTypes)(), []), fe = void 0 !== e.input, ye = Q ? [] : ql, [ge, Se] = (0, n.useState)(() => na(i, de) ? Te.SymbolSearchDialogMode.Options : s), [ve, be] = (0,
                    n.useState)(() => na(i, de)), [xe, _e] = (0, n.useState)(() => de && (0, oe.isOptionDefaultValue)(i) ? i.value : null), Ce = (0, n.useRef)(function(e, t) {
                    const r = na(e, t);
                    return (0, oe.isOptionDefaultValue)(e) ? r ? ? e.value : e
                }(i, de)), [ke, Me] = Rl({
                    searchSources: ye,
                    defaultSearchSource: Ql
                }), [Ie, we] = w({
                    searchSources: ye
                }), [Ee, Ae] = Ll({
                    types: me,
                    selectedSymbolSettingsKey: ie,
                    initialSymbolType: J
                }), [Pe, Ne] = function(e, t = x.SymbolSearchSettingsKey.SelectedSymbolSearchFilterValues) {
                    const [r, o] = (0, n.useState)(() => {
                        const r = b.getJSON(t, {}),
                            o = {};
                        for (const [t, n] of Object.entries(r)) {
                            if (!e.hasOwnProperty(t)) continue;
                            const r = new Set((0, E.ensureDefined)(e[t]).map(e => e.id));
                            for (const [e, l] of Object.entries(n)) r.has(e) && (o[t] || (o[t] = {}), o[t][e] = l)
                        }
                        return o
                    });
                    return [r, (0, n.useCallback)((e, r) => {
                        o(o => {
                            const n = o[e] ? { ...o[e]
                                } : {},
                                l = Object.keys(r);
                            for (const e of l) {
                                const t = r[e];
                                void 0 === t ? n.hasOwnProperty(e) && delete n[e] : n[e] = t
                            }
                            const a = { ...o,
                                [e]: n
                            };
                            return b.setJSON(t, a), a
                        })
                    }, [t])]
                }(A.TAB_SELECT_FILTER_MAP, ce), [je, Re] = (0, n.useState)(!1), [Le, Be] = (0, n.useState)(-1), [Oe, Fe] = (0, n.useState)(Te.SymbolSearchState.Noop), [De, Ge] = (0, n.useState)($l ? l.linking.proSymbol.value() : null), Ve = oe.isSeparateSymbolSearchTabs ? Ie ? .[Ee] || Ql : ke, ze = (oe.isSeparateSymbolSearchTabs ? A.TAB_SOURCE_FILTER_MAP[Ee] ? .label : void 0) ? ? c.t(null, void 0, r(486714)), We = (0, n.useMemo)(() => {
                    if (!oe.isSeparateSymbolSearchTabs) return ye;
                    return (Ee === Ue.Economic ? ye.map(oe.mapEconomySource) : ye).filter(e => {
                        const t = A.TAB_SOURCE_FILTER_MAP[Ee];
                        if (!t) return !1;
                        if (!Ee) return !0;
                        const r = e.group();
                        return r === I.ExchangeGroup.AllExchanges || r && t.value.includes(r)
                    })
                }, [ye, Ee]), Qe = (0, n.useCallback)(e => {
                    const t = oe.isSeparateSymbolSearchTabs ? A.TAB_SELECT_FILTER_MAP : void 0;
                    if (t) return le ? .length ? t[e] ? .filter(e => !le.includes(e.id)) : t[e]
                }, [le]), [He, $e] = (0, n.useState)(() => ({
                    tabSelectFilters: Qe(Ee),
                    renderSymbolSearchList: [],
                    token: Ce.current,
                    symbolsRemaining: 0,
                    currentSymbolType: Ee,
                    currentSelectedSearchSource: Ve,
                    symbolStartIndex: 0
                })), Xe = (0, n.useCallback)(e => {
                    (0, F.trackEvent)("New SS", Ee, "Change sources"), we ? .(Ee, e), $e(t => ({ ...t,
                        currentSelectedSearchSource: e
                    }))
                }, [Ee, $e]), Je = (0, n.useRef)(e.input ? ? null), Ye = (0, n.useRef)(null), [et, tt] = (0, n.useState)(!1), rt = (0, Bl.useForceUpdate)(), [nt, lt] = (0, n.useState)(new Set), at = $ || void 0 !== X, st = k(t.trading), {
                    brokerWrapper: it = null,
                    brokerId: ct,
                    unhideSymbolSearchGroups: ut = "",
                    displayBrokerSymbol: dt = !1
                } = (at ? void 0 : st) ? ? {};
                (0, n.useLayoutEffect)(() => {
                    !Je ? .current || !fe && Boolean(Je.current ? .value) || (fe || ge === Te.SymbolSearchDialogMode.Compare || (Je.current.value = Ce.current), !G || fe && ge !== Te.SymbolSearchDialogMode.SymbolSearch || Je.current.focus())
                }, [ge]), (0, n.useEffect)(() => {
                    Je ? .current && p && G && Je.current.select()
                }, []), (0, n.useEffect)(() => {
                    if (!$l) return;
                    const e = e => {
                        Ge(e)
                    };
                    return l.linking.proSymbol.subscribe(e), () => {
                        l.linking.proSymbol.unsubscribe(e)
                    }
                }, []), (0, n.useEffect)(() => {
                    if (!De) return;
                    let e;
                    for (const t of He.renderSymbolSearchList) {
                        if (t.grouped_symbols) {
                            if (jl.QualifiedSources.fromSymbolSearchResult(t) === De) break;
                            t.grouped_symbols.find(e => jl.QualifiedSources.fromSymbolSearchResult(e) === De) && (e = t)
                        } else {
                            (t.contracts ? jl.QualifiedSources.fromSymbolSearchResult(t, t.contracts[0]) : jl.QualifiedSources.fromSymbolSearchResult(t)) === De && (e = t)
                        }
                        if (e) break
                    }
                    if (e && (0, ot.isExpandableResult)(e)) {
                        const t = ta(e);
                        lt(e => {
                            const r = new Set(e);
                            return r.add(t), r
                        })
                    }
                }, [De, He.renderSymbolSearchList]);
                const ht = (0, n.useMemo)(() => He.renderSymbolSearchList.reduce((e, t) => {
                        const r = ta(t),
                            o = nt.has(r);
                        return e.push(t), o && t.grouped_symbols && e.push(...t.grouped_symbols.map(e => ({ ...e,
                            parent: t
                        }))), o && t.contracts && e.push(...t.contracts.map(e => ({ ...e,
                            parent: t
                        }))), e
                    }, []), [He.renderSymbolSearchList, nt]),
                    mt = (0, n.useRef)(null);
                (0, n.useEffect)(() => {
                    -1 !== Le && mt.current ? .scrollIntoView({
                        block: "nearest"
                    })
                }, [Le, mt]);
                const ft = Zl.includes(Ee),
                    yt = (0, n.useMemo)(() => {
                        const e = e => {
                            const t = M.getExchanges ? (0, M.getExchanges)().filter(t => t.value === (e.prefix || e.exchange))[0] : null;
                            return t ? .desc || ""
                        };
                        return ht.map((t, r) => {
                            if ((0, ot.isSymbolSearchResult)(t)) {
                                const o = ta(t),
                                    n = (0, ot.isExpandableResult)(t),
                                    l = (0, yr.isGroupedSymbolExtended)(t),
                                    a = n ? nt.has(o) : void 0,
                                    s = r === Le,
                                    i = He.renderSymbolSearchList.findIndex(e => e.symbol === t.symbol && e.exchange === t.exchange) + 1,
                                    c = t.contracts ? jl.QualifiedSources.fromSymbolSearchResult(t, t.contracts[0]) : jl.QualifiedSources.fromSymbolSearchResult(t);
                                return {
                                    key: r,
                                    numberInList: i,
                                    id: o,
                                    ...(0, S.getSearchResultItemText)(ea(t, dt), t.description),
                                    isOffset: l,
                                    onClick: At.bind(null, t, i),
                                    source: t.source,
                                    source2: t.source2,
                                    type: t.type,
                                    typespecs: t.typespecs,
                                    exchangeName: null === t.exchange ? void 0 : t.exchange,
                                    exchangeTooltip: e(t),
                                    prefix: t.prefix || void 0,
                                    marketType: (0, Nl.marketType)(t.type, t.typespecs),
                                    hideMarketType: ft,
                                    isYield: (0, Ol.isYield)(t),
                                    isExpanded: a,
                                    isActive: De && !t.contracts ? De === c : void 0,
                                    onExpandClick: n ? Pt.bind(null, o) : void 0,
                                    fullSymbolName: c,
                                    itemRef: s ? mt : void 0,
                                    isSelected: r === Le,
                                    hideMarkedListFlag: h,
                                    item: t,
                                    logoData: t.logo ? ? void 0,
                                    sourceLogos: [t, ...!a && t.grouped_symbols ? t.grouped_symbols : []].map(e => wt(e)),
                                    shortName: (0, P.safeShortName)(jl.QualifiedSources.fromSymbolSearchResult(t)),
                                    currencyCode: t.currency_code,
                                    isPromo: t.is_promo,
                                    found_by_cusip: t.found_by_cusip,
                                    cusip: t.cusip,
                                    found_by_isin: Boolean(a && t.grouped_symbols || l) || t.found_by_isin,
                                    isin: t.isin,
                                    ipoDate: (0, Ol.isPreIpo)(t.type, t.typespecs) ? t.ipo_offer_time ? ? t.ipo_offer_date : void 0
                                }
                            } {
                                const {
                                    parent: o
                                } = t, n = jl.QualifiedSources.fromSymbolSearchResult(t.parent, t), l = ta(o), a = r === Le, s = He.renderSymbolSearchList.findIndex(e => e.symbol === o.symbol && e.exchange === o.exchange) + 1;
                                return {
                                    key: r,
                                    numberInList: s,
                                    id: l + t.symbol,
                                    ...(0, S.getSearchResultItemText)(ea(t, dt), `${o.description}` + (t.description ? ` (${t.description})` : "")),
                                    isOffset: !0,
                                    isYield: (0, Ol.isYield)(t),
                                    onClick: Nt.bind(null, t.parent, t, s),
                                    sourceLogos: [wt(o)],
                                    type: o.type,
                                    exchangeName: null === o.exchange ? void 0 : o.exchange,
                                    exchangeTooltip: e(o),
                                    marketType: (0, Nl.marketType)(o.type, t.typespecs),
                                    hideMarketType: ft,
                                    fullSymbolName: n,
                                    itemRef: a ? mt : void 0,
                                    isActive: De ? De === n : void 0,
                                    isSelected: a,
                                    hideMarkedListFlag: h,
                                    item: t
                                }
                            }
                        })
                    }, [He.renderSymbolSearchList, m, nt, ge, Le, W, De]),
                    gt = (0, n.useMemo)(() => function(e, t, r) {
                        const o = new Map(t ? .map(e => [e.id, e.urlParam])),
                            n = r[e];
                        let l;
                        if (n) {
                            l = {};
                            for (const [e, t] of Object.entries(n)) {
                                const r = o.get(e);
                                r && (l[r] = t)
                            }
                        }
                        return l
                    }(Ee, Qe(Ee), Pe), [Ee, Qe, Pe]),
                    vt = (0, n.useMemo)(() => He.renderSymbolSearchList.slice(0, 20).map(e => e.contracts ? jl.QualifiedSources.fromSymbolSearchResult(e, e.contracts[0]) : jl.QualifiedSources.fromSymbolSearchResult(e)), [He.renderSymbolSearchList]);
                (0, n.useEffect)(() => {
                    if (!ee) return;
                    const e = [Te.SymbolSearchState.ResetFilter, Te.SymbolSearchState.ResetTabFilter, Te.SymbolSearchState.Empty].includes(Oe) ? [] : vt,
                        t = { ...gt,
                            [Fl.FilterParam.ResultList]: e
                        };
                    if (t[Al.SearchType] || (t[Al.SearchType] = Ee === Ue.Crypto ? "crypto" : Ee), !oe.isSeparateSymbolSearchTabs) return t[Fl.FilterParam.Exchange] = Ve ? .getRequestCountryValue() ? ? null, void ee(t);
                    if (Ee) {
                        const e = Ve ? .getRequestCountryValue() ? ? null;
                        e && (t[Fl.FilterParam.Country] = e);
                        const r = Ve ? .getRequestExchangeValue() ? ? null;
                        r && (t[Fl.FilterParam.Exchange] = r)
                    }
                    ee(t)
                }, [Ee, gt, vt, Ve, Oe]);
                const xt = (0, n.useMemo)(() => q || (de && Ee === Ue.Options ? e => {
                        let t = e.exchange;
                        if ((0, v.isFeatureEnabled)("use_symbol_search_options_exchanges_list")) {
                            const e = ["AMEX", "BSE", "CBOE", "NASDAQ", "NSE", "NYSE", "TVC", "XETR", "EUREX"];
                            if ((0, v.isFeatureEnabled)("use_in_symbol_search_options_mcx_exchange") && e.push("MCX"), t && !e.includes(t)) return (0, ot.getEmptySearch)();
                            t || (t = e.join(","))
                        }
                        return pt({ ...e,
                            filterQueryParams: { ...e.filterQueryParams,
                                [Al.OnlyHasOptions]: "true",
                                [Al.SearchType]: void 0
                            },
                            exchange: t,
                            type: void 0
                        })
                    } : void 0), [Ee, q, gt, de]),
                    _t = N ? ? oa,
                    Ct = _t !== oa,
                    Tt = e => {
                        const n = Boolean(_) || e;
                        if (ge === Te.SymbolSearchDialogMode.Exchange) {
                            const e = K ? ? Ke;
                            return {
                                title: ze,
                                showCloseIcon: n,
                                dataName: "exchanges-search",
                                render: () => (0, o.jsx)(e, {
                                    searchSources: We
                                }),
                                additionalHeaderElement: (0, o.jsx)(El.BackButton, {
                                    onClick: () => Se(Te.SymbolSearchDialogMode.SymbolSearch),
                                    className: Kl,
                                    size: bt.ButtonSize.Medium,
                                    ariaLabel: c.t(null, {
                                        context: "input"
                                    }, r(306626)),
                                    preservePaddings: !0,
                                    flipIconOnRtl: (0, ar.isRtl)()
                                }),
                                additionalElementPos: "before"
                            }
                        }
                        return null !== ue && ve && ge === Te.SymbolSearchDialogMode.Options ? {
                            title: (0, o.jsx)(V, {
                                symbol: ve
                            }),
                            showCloseIcon: n,
                            dataName: "options-search",
                            render: () => (0, o.jsx)(ue, {
                                symbol: ve,
                                onSelect: It,
                                initialOption: xe ? ? void 0,
                                renderFlag: pe
                            }),
                            additionalHeaderElement: (0, o.jsx)(El.BackButton, {
                                onClick: Mt,
                                className: Kl,
                                size: bt.ButtonSize.Medium,
                                ariaLabel: c.t(null, {
                                    context: "input"
                                }, r(306626)),
                                preservePaddings: !0,
                                flipIconOnRtl: (0, ar.isRtl)()
                            }),
                            additionalElementPos: "before"
                        } : {
                            title: f,
                            showHeader: n,
                            dataName: "symbol-search-items-dialog",
                            render: () => (0, o.jsx)(wl, {
                                trading: t.trading
                            }),
                            additionalElementPos: "after"
                        }
                    },
                    kt = T ? ? "div";
                return (0, o.jsx)(kt, {
                    children: (0, o.jsx)(qe.MatchMediaMap, {
                        rules: Xl,
                        children: ({
                            TabletSmall: e,
                            TabletNormal: r
                        }) => {
                            const n = ((e, r) => ({
                                mode: ge,
                                setMode: Se,
                                selectedSearchSource: Ve,
                                setSelectedSearchSource: oe.isSeparateSymbolSearchTabs ? Xe : Me,
                                isAllSearchSourcesSelected: H.isAllSearchSourcesSelected,
                                allSearchSourcesTitle: oe.isSeparateSymbolSearchTabs ? A.TAB_SOURCE_FILTER_MAP[Ee] ? .allSearchSourcesTitle : void 0,
                                searchSourcesTitle: ze,
                                selectedSymbolType: Ee,
                                setSelectedSymbolType: Ae,
                                selectedIndex: Le,
                                setSelectedIndex: Be,
                                onClose: a,
                                setSymbolSearchContent: $e,
                                symbolSearchContent: He,
                                symbolSearchContentToken: He.token,
                                searchRef: Je,
                                listWrapRef: Ye,
                                cachedInputValue: Ce,
                                searchSpreads: je,
                                setSearchSpreads: Re,
                                handleListWidth: jt,
                                isSmallWidth: et,
                                isSeparateSymbolSearchTabs: oe.isSeparateSymbolSearchTabs,
                                feedItems: yt,
                                isMobile: e,
                                showSpreadActions: u,
                                selectSearchOnInit: p,
                                isTablet: r,
                                selectedItem: ht[Le],
                                forceUpdate: rt,
                                placeholder: g,
                                initialScreen: C,
                                toggleExpand: Pt,
                                openedItems: nt,
                                onSubmit: Bt,
                                onSearchComplete: m,
                                footer: R,
                                symbolTypes: me,
                                contentItem: j,
                                searchInput: O,
                                emptyState: D,
                                autofocus: G,
                                upperCaseEnabled: Hl,
                                externalInput: fe,
                                handleKeyDown: Ct ? void 0 : Lt,
                                customSearchSymbols: xt,
                                searchSources: We,
                                selectedFilterValues: Pe,
                                setSelectedFilterValues: Ne,
                                filterQueryParams: gt,
                                symbolSearchState: Oe,
                                setSymbolSearchState: Fe,
                                onEmptyResults: te ? Et : void 0,
                                overrideQueryParams: ne,
                                getFiltersBySymbolType: Qe,
                                showRecents: ae,
                                disableTradingFilters: at,
                                accountFilter: X,
                                searchInitiationPoint: se,
                                activeSymbol: De,
                                handleOptionsBack: Mt,
                                markedListFlag: t.markedListFlag
                            }))(e, r);
                            return (0, o.jsx)(U.SymbolSearchItemsDialogContext.Provider, {
                                value: n,
                                children: (0, o.jsx)(Ze.SymbolSearchDialogSlotProvider, {
                                    value: n,
                                    children: (0, o.jsx)(_t, { ...Tt(e),
                                        shouldReturnFocus: Y,
                                        fullScreen: _,
                                        onClose: a,
                                        onClickOutside: a,
                                        onKeyDown: Ct ? void 0 : Lt,
                                        isOpened: !0
                                    })
                                })
                            })
                        }
                    })
                });

                function Mt() {
                    Se(Te.SymbolSearchDialogMode.SymbolSearch), be(null), _e(null)
                }

                function It(e) {
                    m([{
                        symbol: e,
                        resolved: !1
                    }], {
                        symbolType: Ee
                    }), a()
                }

                function wt(e) {
                    return {
                        country: e.country ? .toLocaleLowerCase(),
                        providerId: e.provider_id,
                        sourceLogoId: e.source_logoid ? ? void 0
                    }
                }

                function Et() {
                    je || te ? .(Je.current ? .value || "")
                }

                function At(e, t, r) {
                    Nt(e, e.contracts ? .[0], t, r)
                }

                function Pt(e) {
                    const t = new Set(nt);
                    t.has(e) ? t.delete(e) : t.add(e), lt(t)
                }

                function Nt(e, t, r, o) {
                    const n = t || e,
                        {
                            exchange: l
                        } = e; {
                        const e = {
                            name: n.symbol,
                            exchange: l,
                            prefix: n.prefix,
                            fullName: n.full_name
                        };
                        if (je) return Rt(e), void rt();
                        if (Je.current && Je.current.value.includes(",")) return void Rt(e)
                    }
                    if (de && Ee === Ue.Options) {
                        Se(Te.SymbolSearchDialogMode.Options);
                        const e = (0, d.getSymbolFullName)({
                            name: n.symbol,
                            exchange: l,
                            prefix: n.prefix,
                            fullName: n.full_name
                        });
                        return _e(null), be(e), void(Je.current && (Ce.current = Hl ? Je.current.value.toUpperCase() : Je.current.value))
                    }
                    Ot([{
                        resolved: !0,
                        symbol: jl.QualifiedSources.fromSymbolSearchResult(e, t),
                        result: n
                    }], r, o), a()
                }

                function jt(e) {
                    tt(z === Te.SymbolSearchDialogWidth.Fixed || e <= 640)
                }

                function Rt(e) {
                    if (!Je.current) return;
                    const [t, r] = y(Je.current, e, Hl);
                    Je.current.value = t, Je.current.setSelectionRange(r, r), Je.current.focus()
                }

                function Lt(e) {
                    if (e.target && e.target !== Je.current) return;
                    const t = (0, St.hashFromEvent)(e);
                    switch (t) {
                        case 13:
                            e.preventDefault(), Bt(!0);
                            break;
                        case 27:
                            if (e.preventDefault(), ge === Te.SymbolSearchDialogMode.Exchange) return void Se(Te.SymbolSearchDialogMode.SymbolSearch);
                            if (ge === Te.SymbolSearchDialogMode.Options) return void Mt();
                            a()
                    }
                    switch ((0, Gl.mapKeyCodeToDirection)(t)) {
                        case Gl.NavigationDirection.BlockPrev:
                            if (e.preventDefault(), 0 === Le || Oe !== Te.SymbolSearchState.Good) return;
                            if (-1 === Le) return void Be(0);
                            Be(Le - 1);
                            break;
                        case Gl.NavigationDirection.BlockNext:
                            if (e.preventDefault(), Le === yt.length - 1 || Oe !== Te.SymbolSearchState.Good) return;
                            Be(Le + 1);
                            break;
                        case Gl.NavigationDirection.InlinePrev:
                            {
                                if (-1 === Le) return;
                                const t = yt[Le],
                                    {
                                        id: r,
                                        isOffset: o,
                                        onExpandClick: n
                                    } = t;
                                if (!o && r && nt.has(r) && Boolean(n) && !Boolean(W) && (e.preventDefault(), Pt(r)), n) return void W ? .(e, !0);
                                break
                            }
                        case Gl.NavigationDirection.InlineNext:
                            {
                                if (-1 === Le) return;
                                const t = yt[Le],
                                    {
                                        id: r,
                                        isOffset: o,
                                        onExpandClick: n
                                    } = t;
                                if (o || !r || nt.has(r) || !Boolean(n) || Boolean(W) || (e.preventDefault(), Pt(r)), n) return void W ? .(e, !0);
                                break
                            }
                    }
                    W ? .(e)
                }

                function Bt(e) {
                    if (!Je.current) return;
                    let t = Je.current.value;
                    if (je && t) {
                        const r = yt[Le];
                        if (r && void 0 !== r.isExpanded && (r.onClick(), t = Je.current.value), t.includes(",")) {
                            return Ot(ra(t).map(Yl), null), void(e && a())
                        }
                        return Ot([{
                            symbol: Hl ? t.toUpperCase() : t,
                            resolved: !1
                        }], null), void(e && a())
                    }
                    if (t.includes(",")) return Ot(ra(t).map(Yl), null), void(e && a());
                    if (-1 !== Le) {
                        yt[Le].onClick()
                    } else {
                        {
                            const r = Hl ? t.toUpperCase() : t;
                            if (r && "" !== r.trim()) {
                                const e = ra(r);
                                if (Ul || void 0 === ct || -1 !== r.indexOf(":")) {
                                    Ot(e.map(Yl), null)
                                } else(function(e) {
                                    let t = !1;
                                    return Promise.all(e.map(e => -1 !== e.indexOf(":") || t ? Promise.resolve({
                                        symbol: e,
                                        resolved: !1
                                    }) : (t = !0, async function(e) {
                                        const t = (await (it ? .accountMetainfo())) ? .prefix,
                                            r = t || void 0,
                                            o = await pt({
                                                strictMatch: !0,
                                                serverHighlight: !1,
                                                text: e,
                                                lang: window.language || "",
                                                brokerId: ct,
                                                onlyTradable: !0,
                                                unhideSymbolSearchGroups: ut,
                                                exchange: r
                                            });
                                        if (0 !== o.symbols.length) {
                                            const e = o.symbols[0],
                                                {
                                                    contracts: t
                                                } = e,
                                                r = t && t.length > 0 ? t[0] : void 0,
                                                n = e.prefix || e.exchange,
                                                l = r ? r.symbol : e.symbol;
                                            if (n && l) return {
                                                symbol: jl.QualifiedSources.fromSymbolSearchResult(e, r),
                                                resolved: !0,
                                                result: e
                                            }
                                        }
                                        return {
                                            symbol: e,
                                            resolved: !1
                                        }
                                    }(e))))
                                })(e).then(e => Ot(e, null))
                            }
                            e && a()
                        }
                    }
                }
                async function Ot(e, t, r) {
                    const [{
                        result: o,
                        symbol: n,
                        resolved: l
                    }] = e, a = Je.current ? .value, s = Ye.current ? (0, oe.getFeaturedSymbolName)(Ye.current) : null, i = !r || (0, Dl.isKeyboardClick)(r);
                    let c = je;
                    void 0 !== o && (0, ot.isSymbolSearchResult)(o) && (c = "spread" === o.type), Z || (l ? B(n) : await L(n)), m(e, {
                        symbolType: Ee,
                        featuredSymbolName: s,
                        isKeyboardEvent: i,
                        numberInList: t,
                        inputValue: a,
                        isSpread: c
                    })
                }
            }

            function Yl(e) {
                return {
                    symbol: Hl ? e.toUpperCase() : e,
                    resolved: !1
                }
            }

            function ea(e, t) {
                const {
                    broker_symbol: r,
                    symbol: o,
                    description: n
                } = e;
                return `${"spread"===e.type?n:o}${t&&r?` (${r})`:""}`
            }

            function ta(e) {
                return e.symbol + e.exchange + e.description
            }

            function ra(e) {
                return e.split(",").map(e => e.trim()).filter(e => "" !== e)
            }

            function oa(e) {
                const {
                    isMobile: t,
                    isTablet: r
                } = (0, ee.useEnsuredContext)(U.SymbolSearchItemsDialogContext);
                return (0, o.jsx)(He.SymbolSearchAdaptiveDialog, { ...e,
                    className: s()(Vl, !t && (r ? zl : Wl)),
                    backdrop: !0,
                    draggable: !1
                })
            }

            function na(e, t) {
                return (0, oe.isOptionDefaultValue)(e) && t ? e.underlying : null
            }
        },
        580223(e, t, r) {
            "use strict";
            r.d(t, {
                createGroupColumns: () => A,
                exchangeSelectDisabled: () => I,
                getAllSymbolTypesValue: () => M,
                getAvailableSearchSources: () => T,
                getAvailableSymbolTypes: () => k,
                getDefaultSearchSource: () => C,
                getFeaturedSymbolName: () => E,
                isOptionDefaultValue: () => N,
                isSeparateSymbolSearchTabs: () => P,
                isSymbolSearchCountrySelectEnabled: () => _,
                mapEconomySource: () => w
            });
            var o = r(862087),
                n = r(93738),
                l = r(435652);
            class a {
                value() {
                    return this._exchange.value
                }
                name() {
                    return (0,
                        l.isAllSearchSourcesSelected)(this) ? n.t(null, void 0, r(384020)) : this._exchange.name
                }
                description() {
                    return this._exchange.desc
                }
                country() {
                    return this._exchange.country
                }
                providerId() {
                    return this._exchange.providerId
                }
                sourceId() {
                    return this._exchange.sourceId
                }
                group() {
                    return this._exchange.group
                }
                includes(e) {
                    return s(this._exchange, e)
                }
                searchTerms() {
                    return this._exchange.searchTerms ? ? []
                }
                getRequestExchangeValue() {
                    return this._exchange.value
                }
                getRequestCountryValue() {}
                constructor(e) {
                    this._exchange = e
                }
            }

            function s(e, t) {
                const r = t.toLowerCase(),
                    {
                        name: o,
                        desc: n,
                        searchTerms: l
                    } = e;
                return o.toLowerCase().includes(r) || n.toLowerCase().includes(r) || void 0 !== l && l.some(e => e.toLowerCase().includes(r))
            }
            var i = r(252451),
                c = r(662033),
                u = r(762304),
                d = r(232710);
            var h = r(329203);
            const p = h.default[0] ? .value;
            var m = r(153855),
                f = r(826408),
                y = r(255516),
                g = r(136840);
            class S {
                raw() {
                    return this._data
                }
                value() {
                    return this._data.country
                }
                name() {
                    const e = "uk" === this._data.country ? "gb" : this._data.country;
                    return y[e] ? (0, g.triesTranslateCountrieName)(y[e].title) : e
                }
                description() {
                    return this._data.exchanges.map(e => e.name).join(", ")
                }
                country() {
                    return this._data.country
                }
                providerId() {
                    return ""
                }
                sourceId() {}
                group() {
                    return this._data.group
                }
                includes(e) {
                    const t = "uk" === this._data.country ? "gb" : this._data.country,
                        r = e.toLowerCase();
                    return this.name().toLowerCase().includes(r) || this.country().toLowerCase().includes(r) || y[t].title ? .toLowerCase().includes(r) || this.description().toLowerCase().includes(r) || this._data.exchanges.some(t => s(t, e))
                }
                searchTerms() {
                    return this._data.exchanges.flatMap(e => e.searchTerms ? ? [])
                }
                getRequestExchangeValue() {}
                getRequestCountryValue() {
                    const {
                        country: e
                    } = this._data;
                    return ("uk" === e ? "gb" : e).toUpperCase()
                }
                constructor(e) {
                    this._data = e
                }
            }
            class v extends S {
                constructor(e) {
                    super({ ...e.raw(),
                        exchanges: []
                    })
                }
            }
            var b = r(205803);
            const x = !(0, u.isFeaturesetEnabled)("widget") && (0, m.isFeatureEnabled)("symbol_search_country_sources"),
                _ = (0, m.isFeatureEnabled)("symbol_search_new_country_select");

            function C() {
                return T()[0]
            }

            function T() {
                const e = function(e) {
                    return e.filter(e => !e.hideInSymbolSearch)
                }(function(e) {
                    0;
                    return (0, c.getWidgetConfiguredExchanges)(e, (0, c.getWidgetSymbolSearchConfig)())
                }((0, c.getExchanges)()));
                if (!x) return (0, l.createSearchSources)(a, e);
                const t = function(e) {
                        const t = new Map;
                        return e.forEach(e => {
                            const {
                                country: r,
                                flag: o,
                                group: n
                            } = e;
                            t.has(r) ? (0, f.ensureDefined)(t.get(r)).exchanges.push(e) : t.set(r, {
                                country: r,
                                group: (0, f.ensureDefined)(n),
                                flag: o,
                                exchanges: [e]
                            })
                        }), t
                    }(e.filter(e => e.group !== d.ExchangeGroup.Economy)),
                    r = [],
                    o = t.get("");
                return o && (t.delete(""), r.push(...(0, l.createSearchSources)(a, o.exchanges))), r.push(...(0, l.createSearchSources)(S, [...t.values()])), r
            }

            function k() {
                return "cme" === (0, o.embedWidgetCustomer)() ? [] : (0, u.isFeaturesetEnabled)("widget") ? (0, i.getChartApi)().supportedSymbolsTypes() : h.default.filter(e => "cfd" !== e.value)
            }

            function M() {
                return p
            }

            function I(e) {
                if (P) return !b.TAB_SOURCE_FILTER_MAP[e];
                const t = (0, o.embedWidgetCustomer)();
                return "bovespa" === t || "cme" === t
            }

            function w(e) {
                return e instanceof S ? new v(e) : e
            }

            function E(e) {
                return e.querySelector('[data-ss-item="featured"]') ? .getAttribute("data-symbol-name") ? ? null
            }

            function A(e, t = 2) {
                if (0 === e.length) return [];
                if (1 === t) return [e];
                const r = Math.floor(e.length / 2) + e.length % 2;
                return [e.slice(0, r), e.slice(r)].filter(e => e.length > 0)
            }
            const P = !(0, u.isFeaturesetEnabled)("widget");

            function N(e) {
                return "string" != typeof e
            }
        },
        467457(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchAdaptiveDialog: () => l
            });
            var o = r(413274),
                n = (r(779474), r(804602));

            function l(e) {
                return (0, o.jsx)(n.AdaptivePopupDialog, {
                    hasFullGuard: !0,
                    ...e
                })
            }
        },
        386971(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchDialogBodySlotProvider: () => i,
                useSymbolSearchDialogBodySlotContext: () => s
            });
            var o = r(413274),
                n = r(779474),
                l = r(562229);
            const a = n.createContext(null);

            function s() {
                return (0, l.useEnsuredContext)(a)
            }

            function i(e) {
                const {
                    value: t,
                    children: r
                } = e;
                return (0, o.jsx)(a.Provider, {
                    value: t,
                    children: r
                })
            }
        },
        782184(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchDialogContentItem: () => ye,
                isGroupedSymbolExtended: () => fe
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                l = r.n(n),
                a = r(93738),
                s = r(452938),
                i = r(482514),
                c = r(756067),
                u = r(92866),
                d = r(235832),
                h = r(944739),
                p = r(691266),
                m = r(867481),
                f = r(762304),
                y = r(762473),
                g = r(535122),
                S = r(414417),
                v = r(399839),
                b = r(749855),
                x = r(897222),
                _ = r(769065),
                C = r(402262),
                T = r(283438),
                k = r.n(T);
            const M = "nestedToggle-TkrVKSVO",
                I = "expanded-TkrVKSVO",
                w = "count-TkrVKSVO",
                E = "arrow-TkrVKSVO",
                A = "up-TkrVKSVO";

            function P(e) {
                const {
                    count: t,
                    isExpanded: n,
                    className: s,
                    onClick: i
                } = e;
                return (0, o.jsxs)(C.ItemButtonBase, {
                    className: l()(M, n && I, "apply-common-tooltip", s),
                    title: n ? a.t(null, {
                        context: "symbol_search_expand_toggle"
                    }, r(239198)) : a.t(null, {
                        context: "symbol_search_expand_toggle"
                    }, r(386246)),
                    onClick: i,
                    children: [(0, o.jsx)("span", {
                        className: w,
                        children: `+${t}`
                    }), (0, o.jsx)(m.Icon, {
                        className: l()(E, n && A),
                        icon: k()
                    })]
                })
            }
            var N = r(684556),
                j = r(77678);
            var R = r(271193),
                L = r.n(R);
            const B = "item-GKh_GVTM",
                O = "mobile-GKh_GVTM",
                F = "expanded-GKh_GVTM",
                D = "nested-GKh_GVTM",
                G = "selected-GKh_GVTM",
                V = "offset-GKh_GVTM",
                z = "highlighted-GKh_GVTM",
                W = "light-GKh_GVTM",
                K = "dark-GKh_GVTM",
                U = "markedFlag-GKh_GVTM",
                q = "leftSlot-GKh_GVTM",
                Q = "logo-GKh_GVTM",
                H = "info-GKh_GVTM",
                Z = "ticker-GKh_GVTM",
                $ = "title-GKh_GVTM",
                X = "invalid-GKh_GVTM",
                J = "markedFlagWrap-GKh_GVTM",
                Y = "markedFlagMobile-GKh_GVTM",
                ee = "markedFlagActive-GKh_GVTM",
                te = "description-GKh_GVTM",
                re = "fixedHeight-GKh_GVTM",
                oe = "descriptionMain-GKh_GVTM",
                ne = "descriptionDetails-GKh_GVTM",
                le = "typeBadge-GKh_GVTM",
                ae = "rightSlot-GKh_GVTM",
                se = "hoverSlot-GKh_GVTM",
                ie = "hoverActions-GKh_GVTM",
                ce = "promoBadge-GKh_GVTM",
                ue = "exchangeName-GKh_GVTM",
                de = "exchangeLogo-GKh_GVTM",
                he = "exchangeFlag-GKh_GVTM",
                pe = "exchangeStack-GKh_GVTM";

            function me(e) {
                const {
                    dangerousTitleHTML: t,
                    title: n,
                    dangerousDescriptionHTML: C,
                    description: T,
                    searchToken: k,
                    exchangeName: M,
                    exchangeTooltip: I,
                    marketType: w,
                    hideMarketType: E,
                    onClick: A,
                    isSelected: R,
                    isActive: me = !1,
                    isOffset: fe = !1,
                    invalid: ye = !1,
                    isHighlighted: ge = !1,
                    hideExchange: Se = !1,
                    showExchangeLogos: ve = !0,
                    hideMarkedListFlag: be = !1,
                    hideLogo: xe = !1,
                    onExpandClick: _e,
                    isExpanded: Ce,
                    source: Te,
                    source2: ke,
                    sourceLogos: Me = [],
                    type: Ie,
                    itemRef: we,
                    onMouseOut: Ee,
                    onMouseOver: Ae,
                    className: Pe,
                    actions: Ne,
                    reference: je,
                    item: Re,
                    fullSymbolName: Le,
                    logoData: Be,
                    shortName: Oe,
                    isPromo: Fe,
                    hoverComponent: De,
                    isFixedHeight: Ge = !1
                } = e, Ve = (0, i.useWatchedValueReadonly)({
                    watchedValue: S.watchedTheme
                }), {
                    isMobile: ze,
                    markedListFlag: We
                } = (0, _.useSymbolSearchDialogSlotContext)(), Ke = Boolean(Re && "parent" in Re), Ue = function(e) {
                    if (!e || "parent" in e) return 0;
                    return e.grouped_symbols ? .length ? ? e.contracts ? .length ? ? 0
                }(Re), qe = Boolean(_e) && Ue > 0, Qe = qe && !Ce && function(e) {
                    if (!e || "parent" in e) return !1;
                    return e.grouped_symbols ? .some(t => t.exchange !== e.exchange) ? ? !1
                }(Re), He = Boolean(Re && "grouped_symbols" in Re && Re.grouped_symbols), Ze = !(0, x.isOnMobileAppPage)("any") && !(0, f.isFeaturesetEnabled)("widget") && !ye && !be && (!_e || He) && Le, $e = !fe && !(0, f.isFeaturesetEnabled)("widget") && !xe, Xe = !ye && !Se, Je = function(e) {
                    const {
                        found_by_cusip: t,
                        cusip: r,
                        found_by_isin: o,
                        isin: n,
                        ipoDate: l
                    } = e;
                    return t && r ? `CUSIP: ${r}` : o && n ? `ISIN: ${n}` : l ? (0, j.formatTime)(1e3 * l, (0, N.getLocaleIso)(), "year", "day") : null
                }(e), Ye = "economic" === Ie ? ke ? .name ? ? Te : (0, b.redefineExchangeName)(M), et = "economic" === Ie ? ke ? .description ? ? Te : I || Ye;
                return (0, o.jsxs)("div", {
                    className: l()(B, fe && V, ge && z, ge && (Ve === g.StdTheme.Dark ? K : W), R && G, ye && X, Ce && F, Ke && D, Ge && re, ze && O, Pe),
                    onClick: function(e) {
                        if (!A || e.defaultPrevented) return;
                        e.preventDefault(), A(e)
                    },
                    "data-role": e["data-role"] || "list-item",
                    "data-qa-id": e["data-qa-id"],
                    "data-active": me,
                    "data-ss-item": Fe ? "featured" : void 0,
                    "data-symbol-name": Le,
                    "data-type": w,
                    "data-name": "symbol-search-dialog-content-item",
                    onMouseOut: Ee,
                    onMouseOver: Ae,
                    ref: je,
                    children: [(0, o.jsxs)("div", {
                        ref: we,
                        className: q,
                        children: [$e && (0, o.jsx)(u.SymbolLogo, {
                            className: Q,
                            size: p.CircleLogoSize.Medium,
                            logoUrls: (0, y.symbolLogoUrls)(Be),
                            placeholder: Oe ? Oe[0] : void 0
                        }, Le), (0, o.jsxs)("div", {
                            className: H,
                            children: [(0, o.jsxs)("div", {
                                className: Z,
                                children: [n && (0, o.jsx)("span", {
                                    className: l()($, !c.mobiletouch && "apply-overflow-tooltip"),
                                    "data-name": "list-item-title",
                                    "data-overflow-tooltip-text": "string" == typeof n ? n : void 0,
                                    children: n
                                }), !n && t && (0, o.jsx)("span", {
                                    className: l()($, !c.mobiletouch && "apply-overflow-tooltip"),
                                    "data-name": "list-item-title",
                                    "data-overflow-tooltip-text": (0, s.removeTags)(t),
                                    dangerouslySetInnerHTML: {
                                        __html: t
                                    }
                                }), Ze && null !== We && (0, o.jsx)("span", {
                                    className: J,
                                    "data-state-layer-interactive": !0,
                                    children: (0, o.jsx)(We, {
                                        className: c.mobiletouch ? Y : U,
                                        activeClassName: ee,
                                        symbol: Le
                                    })
                                })]
                            }), !ye && (0, o.jsxs)("div", {
                                className: te,
                                children: [!1, C && (0, o.jsx)("span", {
                                    className: l()(oe, !c.mobiletouch && "apply-overflow-tooltip apply-overflow-tooltip--allow-text"),
                                    "data-overflow-tooltip-text": (0, s.removeTags)(C),
                                    dangerouslySetInnerHTML: {
                                        __html: C
                                    }
                                }), Je && (0, o.jsx)("span", {
                                    className: ne,
                                    dangerouslySetInnerHTML: {
                                        __html: Je
                                    }
                                }), !E && w && (0, o.jsx)(d.Badge, {
                                    className: le,
                                    size: h.BadgeSize.XSmall,
                                    children: w
                                })]
                            })]
                        })]
                    }), (0, o.jsxs)("div", {
                        className: ae,
                        children: [Fe && (0, o.jsx)(d.Badge, {
                            className: ce,
                            size: h.BadgeSize.Small,
                            children: function() {
                                const e = a.t(null, {
                                    context: "badge"
                                }, r(681963));
                                return ze ? Array.from(e)[0] : e
                            }()
                        }), (0, o.jsxs)("div", {
                            className: se,
                            children: [function() {
                                if (!De) return null;
                                const t = (0, o.jsx)(De, { ...e,
                                    onMouseOver: void 0,
                                    onMouseOut: void 0
                                });
                                return ze ? t : (0, o.jsx)("div", {
                                    className: ie,
                                    children: t
                                })
                            }(), Xe && Ye && (0, o.jsx)("span", {
                                className: l()(ue, !c.mobiletouch && "apply-overflow-tooltip"),
                                "data-overflow-tooltip-text": et,
                                children: Ye
                            })]
                        }), qe && (0, o.jsx)(P, {
                            count: Ue,
                            isExpanded: Ce,
                            onClick: function(e) {
                                if (!_e || e.defaultPrevented) return;
                                e.preventDefault(), _e(e)
                            }
                        }), Xe && ve && function() {
                            if (0 === Me.length) return null;
                            return (0, o.jsxs)("div", {
                                className: l()(de, et && "apply-common-tooltip"),
                                title: et,
                                children: [(0, o.jsx)(v.SymbolSearchFlag, {
                                    className: he,
                                    ...Me[0]
                                }, `${Me[0].country}_${Me[0].providerId}_${ke?.id}_${Ie}`), Qe && (0, o.jsx)(m.Icon, {
                                    className: pe,
                                    icon: L()
                                })]
                            })
                        }(), Ne]
                    })]
                })
            }

            function fe(e) {
                return Boolean("parent" in e && e.parent.grouped_symbols)
            }

            function ye(e) {
                return (0, o.jsx)(me, { ...e
                })
            }
        },
        769065(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchDialogSlotProvider: () => i,
                useSymbolSearchDialogSlotContext: () => s
            });
            var o = r(413274),
                n = r(779474),
                l = r(562229);
            const a = n.createContext(null);

            function s() {
                return (0, l.useEnsuredContext)(a)
            }

            function i(e) {
                const {
                    value: t,
                    children: r
                } = e;
                return (0, o.jsx)(a.Provider, {
                    value: t,
                    children: r
                })
            }
        },
        670715(e, t, r) {
            "use strict";
            r.d(t, {
                getFlagSrc: () => a
            });
            var o = r(826408),
                n = r(763736);
            const l = n.LogoSize.Medium;

            function a({
                country: e,
                providerId: t,
                sourceId: r,
                sourceLogoId: a
            }) {
                const s = (0, n.getLogoUrlResolver)(),
                    i = [{
                        value: a,
                        resolve: e => s.getSymbolLogoUrl(e, l)
                    }, {
                        value: r,
                        resolve: e => s.getSourceLogoUrl(e, l)
                    }, {
                        value: e,
                        resolve: e => s.getCountryFlagUrl(e.toUpperCase(), l)
                    }, {
                        value: t,
                        resolve: e => s.getProviderLogoUrl(e, l)
                    }].find(({
                        value: e
                    }) => void 0 !== e && e.length > 0);
                return void 0 !== i ? i.resolve((0, o.ensureDefined)(i.value)) : null
            }
        },
        399839(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolSearchFlag: () => u
            });
            var o = r(413274),
                n = r(779474),
                l = r(914487),
                a = r.n(l),
                s = r(670715);
            const i = "icon-WRM8DFtu",
                c = "placeholder-WRM8DFtu";

            function u(e) {
                const {
                    country: t,
                    tooltip: r,
                    providerId: l,
                    sourceId: u,
                    sourceLogoId: d,
                    className: h
                } = e, [p, m] = (0, n.useState)((0, s.getFlagSrc)({
                    country: t,
                    providerId: l,
                    sourceId: u,
                    sourceLogoId: d
                }));
                return null === p ? (0, o.jsx)("span", {
                    className: a()(h, "apply-common-tooltip", i, c),
                    "data-tooltip": r
                }) : (0, o.jsx)("img", {
                    className: a()(h, "apply-common-tooltip", i),
                    crossOrigin: "",
                    "data-tooltip": r,
                    src: p,
                    onError: function() {
                        m(null)
                    }
                })
            }
        },
        591061(e, t, r) {
            "use strict";
            r.d(t, {
                ActionButton: () => u
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                l = r.n(n),
                a = r(867481),
                s = r(402262);
            const i = "actionButton-_w2s9sey",
                c = "icon-_w2s9sey";

            function u(e) {
                const {
                    icon: t,
                    className: r,
                    title: n,
                    ...u
                } = e;
                return (0, o.jsx)(s.ItemButtonBase, { ...u,
                    title: n,
                    className: l()(i, n && "apply-common-tooltip", r),
                    children: (0, o.jsx)(a.Icon, {
                        className: c,
                        icon: t
                    })
                })
            }
        },
        402262(e, t, r) {
            "use strict";
            r.d(t, {
                ItemButtonBase: () => i
            });
            var o = r(413274),
                n = (r(779474),
                    r(914487)),
                l = r.n(n);
            const a = "itemButtonBase-yXZZvih6",
                s = "focused-yXZZvih6";

            function i(e) {
                const {
                    isFocused: t,
                    className: r,
                    children: n,
                    ...i
                } = e;
                return (0, o.jsx)("button", {
                    type: "button",
                    tabIndex: -1,
                    onMouseDown: c,
                    ...i,
                    className: l()(a, t && s, r),
                    children: n
                })
            }

            function c(e) {
                e.preventDefault()
            }
        },
        804602(e, t, r) {
            "use strict";
            r.d(t, {
                AdaptivePopupDialog: () => F
            });
            var o = r(413274),
                n = r(779474),
                l = r(914487),
                a = r.n(l),
                s = r(826408),
                i = r(102352),
                c = r(375349),
                u = r(850423),
                d = r(256917),
                h = r(547704),
                p = r(420022),
                m = r(508956),
                f = r(93738),
                y = r(200923),
                g = r(158343),
                S = r(490135);
            const v = "container-QAvUMTL6",
                b = "unsetAlign-QAvUMTL6",
                x = "title-QAvUMTL6",
                _ = "subtitle-QAvUMTL6",
                C = "textWrap-QAvUMTL6",
                T = "ellipsis-QAvUMTL6",
                k = "close-QAvUMTL6";

            function M(e) {
                const {
                    titleId: t,
                    title: l,
                    isTitleHeading: s = "string" == typeof l,
                    titleTextWrap: i = !1,
                    titleClassName: c,
                    subtitle: u,
                    showCloseIcon: d = !0,
                    onClose: h,
                    onCloseButtonKeyDown: p,
                    renderBefore: m,
                    renderAfter: M,
                    draggable: I,
                    className: w,
                    unsetAlign: E,
                    closeAriaLabel: A = f.t(null, void 0, r(820866)),
                    closeButtonReference: P,
                    disableDragOnCloseButton: N,
                    renderCloseButton: j,
                    titleWrapClassName: R,
                    ...L
                } = e, [B, O] = (0, n.useState)(!1), F = s && Boolean(l);
                return (0, o.jsx)(S.DialogHeaderContext.Provider, {
                    value: {
                        setHideClose: O
                    },
                    children: (0, o.jsxs)("div", { ...L,
                        className: a()(v, w, (u || E) && b),
                        children: [m, (0, o.jsxs)("div", {
                            id: t,
                            className: a()(x, R),
                            "data-dragg-area": I,
                            children: [(0, o.jsx)("div", {
                                className: a()(i ? C : T, c),
                                role: F ? "heading" : void 0,
                                "aria-level": F ? 2 : void 0,
                                children: l
                            }), u && (0, o.jsx)("div", {
                                className: a()(T, _),
                                children: u
                            })]
                        }), M, d && !B && (j ? j({
                            closeAriaLabel: A,
                            onClose: h,
                            onCloseButtonKeyDown: p,
                            disableDragOnCloseButton: N
                        }) : (0, o.jsx)(y.CloseButton, {
                            "data-disable-drag": N,
                            className: k,
                            "data-qa-id": "close",
                            ariaLabel: A,
                            onClick: h,
                            onKeyDown: p,
                            ref: P,
                            size: g.ButtonSize.Medium,
                            preservePaddings: !0
                        }))]
                    })
                })
            }
            var I = r(840297),
                w = r(656438),
                E = r(448047),
                A = r(367019),
                P = r(715639),
                N = r(580149);
            const j = "dialog-x91mIJRW",
                R = "wrapper-x91mIJRW",
                L = {
                    vertical: 20,
                    horizontal: 0
                },
                B = {
                    vertical: 20,
                    horizontal: 20
                },
                O = {
                    vertical: 0,
                    horizontal: 0
                };
            class F extends n.PureComponent {
                componentDidMount() {
                    m.subscribe(h.CLOSE_POPUPS_AND_DIALOGS_COMMAND, this._handleClose, null), m.subscribe(p.CLOSE_FULLSCREEN_DIALOGS_COMMAND, this._handleCloseFullScreen, null), this._handleOpen(), void 0 !== this.props.onOpen && (this._orientationMediaQuery = window.matchMedia("(orientation: portrait)"), this._orientationMediaQuery.addEventListener("change", this._handleOpen))
                }
                componentWillUnmount() {
                    m.unsubscribe(h.CLOSE_POPUPS_AND_DIALOGS_COMMAND, this._handleClose, null), m.unsubscribe(p.CLOSE_FULLSCREEN_DIALOGS_COMMAND, this._handleCloseFullScreen, null), null !== this._orientationMediaQuery && this._orientationMediaQuery.removeEventListener("change", this._handleOpen)
                }
                focus() {
                    (0, s.ensureNotNull)(this._reference).focus()
                }
                getElement() {
                    return this._reference
                }
                contains(e) {
                    return this._reference ? .contains(e) ? ? !1
                }
                render() {
                    const {
                        className: e,
                        wrapperClassName: t,
                        headerClassName: r,
                        isOpened: n,
                        title: l,
                        showHeader: s = !0,
                        titleTextWrap: i,
                        titleClassName: c,
                        dataName: d,
                        dataQaId: h,
                        additionalElementPos: p,
                        additionalHeaderElement: m,
                        aboveHeaderElement: f,
                        backdrop: y,
                        shouldForceFocus: g = !0,
                        shouldReturnFocus: S,
                        onForceFocus: v,
                        subtitle: b,
                        draggable: x = !y,
                        centerOnResize: _ = !x,
                        fullScreen: C = !1,
                        showCloseIcon: T = !0,
                        rounded: k = !0,
                        unsetHeaderAlign: N,
                        dataDialogName: F,
                        closeAriaLabel: G,
                        isTitleHeading: V,
                        containerAriaLabel: z,
                        containerTabIndex: W,
                        closeButtonReference: K,
                        onCloseButtonKeyDown: U,
                        onClick: q,
                        renderCloseButton: Q,
                        titleWrapClassName: H,
                        hasFullGuard: Z = !1
                    } = this.props, $ = this.props.fixedBody ? ? (!!y || void 0), X = "after" !== p ? m : void 0, J = "after" === p ? m : void 0, Y = "string" == typeof l ? l : F || "", ee = void 0 !== l && s, te = (0, P.filterDataProps)(this.props);
                    return (0, o.jsx)(I.MatchMedia, {
                        rule: u.DialogBreakpoints.SmallHeight,
                        children: s => (0, o.jsx)(o.Fragment, {
                            children: (0, o.jsx)(w.PopupDialog, { ...te,
                                ref: this._handleReference,
                                isOpened: n,
                                className: a()(j, e),
                                name: d,
                                rule: u.DialogBreakpoints.TabletSmall,
                                fullscreen: C,
                                rounded: k,
                                backdrop: y,
                                fixedBody: $,
                                draggable: x,
                                boundByScreen: !1,
                                guard: s ? O : Z ? B : L,
                                centerOnResize: _,
                                initialFocus: g ? v ? ? D : A.PopupDialogInitialFocus.Auto,
                                shouldReturnFocus: S,
                                tabIndex: W,
                                "aria-label": z,
                                onClose: this._handleDialogClose,
                                onKeyDown: this._handleKeyDown,
                                onClick: q,
                                children: (0, o.jsxs)("div", {
                                    role: "dialog",
                                    "aria-labelledby": ee ? this._titleId : void 0,
                                    className: a()(R, t),
                                    "data-name": d,
                                    "data-qa-id": h,
                                    "data-dialog-name": Y,
                                    children: [f, (0, o.jsx)(E.PopupDialogContext.Consumer, {
                                        children: e => {
                                            this._controller = e;
                                            const t = Boolean(e ? .isFullscreen);
                                            return (0, o.jsxs)(o.Fragment, {
                                                children: [ee && (0, o.jsx)(M, {
                                                    draggable: x && !t,
                                                    onClose: this._handleCloseBtnClick,
                                                    renderAfter: J,
                                                    renderBefore: X,
                                                    subtitle: b,
                                                    title: l,
                                                    isTitleHeading: V,
                                                    titleId: this._titleId,
                                                    titleTextWrap: i,
                                                    showCloseIcon: T,
                                                    className: r,
                                                    titleClassName: c,
                                                    unsetAlign: N,
                                                    closeAriaLabel: G,
                                                    closeButtonReference: K,
                                                    onCloseButtonKeyDown: U,
                                                    renderCloseButton: Q,
                                                    titleWrapClassName: H
                                                }), this.props.render({
                                                    requestResize: this._requestResize,
                                                    centerAndFit: this._centerAndFit,
                                                    isSmallWidth: t
                                                })]
                                            })
                                        }
                                    })]
                                })
                            })
                        })
                    })
                }
                _isFullScreen() {
                    return this.props.fullScreen || window.matchMedia(u.DialogBreakpoints.TabletSmall).matches
                }
                constructor(...e) {
                    super(...e), this._controller = null, this._reference = null, this._orientationMediaQuery = null, this._titleId = `title_${(0,i.randomHash)()}`, this._handleReference = e => {
                        this._reference = e, (0, N.isomorphicRef)(this.props.reference)(e)
                    }, this._handleCloseBtnClick = () => {
                        this.props.onKeyboardClose && this.props.onKeyboardClose(), this._handleClose()
                    }, this._handleClose = () => {
                        this.props.onClose()
                    }, this._handleDialogClose = e => {
                        switch (e.reason) {
                            case A.PopupDialogCloseReason.Escape:
                                {
                                    const {
                                        activeElement: e
                                    } = document;!this.props.onKeyboardClose || null !== e && ("true" === (t = e).getAttribute("data-haspopup") && "true" !== t.getAttribute("data-expanded")) || this.props.onKeyboardClose(),
                                    this._handleClose();
                                    break
                                }
                            case A.PopupDialogCloseReason.Outside:
                                this.props.onClickOutside ? .(e.event);
                                break;
                            case A.PopupDialogCloseReason.Backdrop:
                                (this.props.onClickBackdrop ? ? this.props.onClickOutside) ? .(e.event.nativeEvent);
                                break;
                            case A.PopupDialogCloseReason.CloseButton:
                                this._handleClose()
                        }
                        var t
                    }, this._handleCloseFullScreen = () => {
                        this._isFullScreen() && this.props.onClose()
                    }, this._handleOpen = () => {
                        void 0 !== this.props.onOpen && this.props.isOpened && this.props.onOpen(this._isFullScreen())
                    }, this._handleKeyDown = e => {
                        this.props.onKeyDown && this.props.onKeyDown(e), 27 === (0, c.hashFromEvent)(e) ? !e.defaultPrevented && this.props.forceCloseOnEsc ? .() && (e.preventDefault(), this.props.onKeyboardClose && this.props.onKeyboardClose(), this._handleClose()) : (0, d.containTabNavigation)(e)
                    }, this._requestResize = () => {
                        null !== this._controller && this._controller.recalculateBounds()
                    }, this._centerAndFit = () => {
                        null !== this._controller && this._controller.centerAndFit()
                    }
                }
            }

            function D(e) {
                e.focus()
            }
        },
        562229(e, t, r) {
            "use strict";
            r.d(t, {
                useEnsuredContext: () => l
            });
            var o = r(779474),
                n = r(826408);

            function l(e) {
                return (0, n.ensureNotNull)((0, o.useContext)(e))
            }
        },
        749855(e, t, r) {
            "use strict";

            function o(e) {
                if (!e) return "";
                if (["NYSE ARCA & MKT", "AMEX"].includes(e)) return "NYSE Arca";
                if (["Cboe BZX"].includes(e)) return "Cboe One";
                if (["FTSEST"].includes(e)) return "FTSE ST";
                const t = /^(CME|COMEX|CBOT|NYMEX)_MINI$/.exec(e);
                return null !== t ? t[1] : e
            }
            r.d(t, {
                redefineExchangeName: () => o
            })
        },
        15017(e, t, r) {
            "use strict";
            r.d(t, {
                MarketGroup: () => o
            });
            var o = function(e) {
                return e.Custom = "Custom", e.EntireWorld = "Entire World", e.NorthAmerica = "North America", e.Europe = "Europe", e.MiddleEastAfrica = "Middle East / Africa", e.MexicoSouthAmerica = "Mexico and South America", e.AsiaPacific = "Asia / Pacific", e.Worldwide = "Worldwide", e.G20 = "G20", e
            }({})
        },
        77678(e, t, r) {
            "use strict";
            r.d(t, {
                formatTime: () => m,
                isValidTimeOptionsDateStyle: () => p,
                isValidTimeOptionsRange: () => h
            });
            const o = {
                    calendar: "gregory",
                    numberingSystem: "latn",
                    hour12: !1
                },
                n = {
                    year: "numeric",
                    month: "short",
                    day: "numeric"
                },
                l = {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit"
                },
                a = {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                },
                s = "shortOffset",
                i = "short",
                c = {
                    year: 0,
                    month: 1,
                    day: 2,
                    hour: 3,
                    minute: 4,
                    second: 5
                };

            function u(e) {
                if (void 0 === e) return;
                const t = Math.floor(Math.min(Math.max(0, e), 3));
                return 0 === t ? void 0 : t
            }
            const d = Object.keys(c);

            function h(e) {
                return d.includes(e)
            }

            function p(e) {
                return "numeric" === e || "short" === e
            }

            function m(e, t, r = "year", d = "day", h) {
                const p = function(e = "year", t = "day", r = {}) {
                        [e, t] = c[t] > c[e] ? [e, t] : [t, e];
                        const d = { ..."numeric" === r.dateStyle ? l : n,
                                ...a
                            },
                            h = { ...o,
                                hour12: "locale" === r.hourCycle ? void 0 : o.hour12,
                                fractionalSecondDigits: u(r.fractionalSecondDigits),
                                timeZone: r.timeZone,
                                weekday: r.weekday ? i : void 0,
                                timeZoneName: (p = r.timeZoneName, "string" == typeof p ? p : p ? s : void 0)
                            };
                        var p;
                        return Object.keys(d).forEach(r => {
                            c[r] >= c[e] && c[r] <= c[t] && (h[r] = d[r])
                        }), h
                    }(r, d, h),
                    m = new Intl.DateTimeFormat(t, p),
                    f = new Date(e);
                return m.format(f)
            }
        },
        92866(e, t, r) {
            "use strict";
            r.d(t, {
                SymbolLogo: () => c
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                l = r.n(n),
                a = r(691266),
                s = r(239230);
            const i = "logo-ytQpTjYX";

            function c(e) {
                const {
                    logoUrls: t = [],
                    placeholder: r,
                    className: n,
                    size: c = a.CircleLogoSize.XSmall
                } = e;
                return (0, o.jsx)(s.CachedLogo, {
                    className: l()(i, n),
                    url1: t[0],
                    url2: t[1],
                    placeholderLetter: r,
                    size: c
                }, c)
            }
        },
        653868(e, t, r) {
            "use strict";
            r.d(t, {
                NavigationDirection: () => c,
                mapKeyCodeToDirection: () => u,
                navigationOrderComparator: () => l,
                queryFocusableElements: () => s,
                queryTabbableElements: () => a,
                updateTabIndexes: () => i
            });
            var o = r(965735),
                n = r(342126);

            function l(e, t) {
                return e === t ? 0 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            }

            function a(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([tabindex="-1"])')).filter((0, n.createScopedVisibleElementFilter)(e))
            }

            function s(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([aria-disabled=""]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([aria-disabled=""])')).filter((0, n.createScopedVisibleElementFilter)(e))
            }

            function i() {
                window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                    bubbles: !0
                }))
            }
            var c = function(e) {
                return e.BlockPrev = "blockPrev", e.BlockNext = "blockNext", e.InlinePrev = "inlinePrev", e.InlineNext = "inlineNext", e
            }({});

            function u(e) {
                const t = (0, o.isRtl)();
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
        490135(e, t, r) {
            "use strict";
            r.d(t, {
                DialogHeaderContext: () => o
            });
            const o = r(779474).createContext({
                setHideClose: () => {}
            })
        },
        313329(e, t, r) {
            "use strict";
            r.d(t, {
                DialogSearch: () => v
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                l = r.n(n),
                a = r(93738),
                s = r(867481),
                i = r(166901),
                c = r.n(i),
                u = r(998285),
                d = r.n(u);
            const h = "container-bKhrmom2",
                p = "mobile-bKhrmom2",
                m = "inputContainer-bKhrmom2",
                f = "withCancel-bKhrmom2",
                y = "input-bKhrmom2",
                g = "icon-bKhrmom2",
                S = "cancel-bKhrmom2";

            function v(e) {
                const {
                    children: t,
                    isMobile: n,
                    renderInput: i,
                    onCancel: u,
                    containerClassName: y,
                    inputContainerClassName: v,
                    iconClassName: x,
                    cancelTitle: _ = a.t(null, void 0, r(743563)),
                    ...C
                } = e;
                return (0, o.jsxs)("div", {
                    className: l()(h, n && p, y),
                    children: [(0, o.jsx)("div", {
                        className: l()(m, n && p, v, u && f),
                        children: i || (0, o.jsx)(b, {
                            isMobile: n,
                            ...C
                        })
                    }), t, (0, o.jsx)(s.Icon, {
                        className: l()(g, n && p, x),
                        icon: n ? d() : c()
                    }), u && (!n || "" !== C.value) && (0, o.jsx)("div", {
                        className: l()(S, n && p),
                        onClick: u,
                        children: _
                    })]
                })
            }

            function b(e) {
                const {
                    className: t,
                    reference: r,
                    isMobile: n,
                    value: a,
                    onChange: s,
                    onFocus: i,
                    onBlur: c,
                    onKeyDown: u,
                    onSelect: d,
                    placeholder: h,
                    activeDescendant: m,
                    ...f
                } = e;
                return (0, o.jsx)("input", { ...f,
                    ref: r,
                    type: "text",
                    className: l()(t, y, n && p),
                    autoComplete: "off",
                    role: "searchbox",
                    "data-role": "search",
                    "data-qa-id": "dialog-search-input",
                    placeholder: h,
                    value: a,
                    onChange: s,
                    onFocus: i,
                    onBlur: c,
                    onSelect: d,
                    onKeyDown: u,
                    "aria-activedescendant": m
                })
            }
        },
        495001(e, t, r) {
            "use strict";
            r.d(t, {
                createRegExpList: () => a,
                getHighlightedChars: () => s,
                rankedSearch: () => l
            });
            var o = r(478243),
                n = r(198633);

            function l(e) {
                const {
                    data: t,
                    rules: r,
                    queryString: n,
                    isPreventedFromFiltering: l,
                    primaryKey: a,
                    secondaryKey: s = a,
                    optionalPrimaryKey: i,
                    tertiaryKey: c
                } = e;
                return t.map(e => {
                    const t = i && e[i] ? e[i] : e[a],
                        l = e[s],
                        u = c && e[c];
                    let d, h = 0;
                    return r.forEach(e => {
                        const {
                            re: r,
                            fullMatch: a
                        } = e;
                        if (r.lastIndex = 0, (0,
                                o.isString)(t) && t && t.toLowerCase() === n.toLowerCase()) return h = 4, void(d = t.match(a) ? .index);
                        if ((0, o.isString)(t) && a.test(t)) return h = 3, void(d = t.match(a) ? .index);
                        if ((0, o.isString)(l) && a.test(l)) return h = 2, void(d = l.match(a) ? .index);
                        if ((0, o.isString)(l) && r.test(l)) return h = 2, void(d = l.match(r) ? .index);
                        if (Array.isArray(u))
                            for (const e of u)
                                if (a.test(e)) return h = 1, void(d = e.match(a) ? .index)
                    }), {
                        matchPriority: h,
                        matchIndex: d,
                        item: e
                    }
                }).filter(e => l || e.matchPriority).sort((e, t) => {
                    if (e.matchPriority < t.matchPriority) return 1;
                    if (e.matchPriority > t.matchPriority) return -1;
                    if (e.matchPriority === t.matchPriority) {
                        if (void 0 === e.matchIndex || void 0 === t.matchIndex) return 0;
                        if (e.matchIndex > t.matchIndex) return 1;
                        if (e.matchIndex < t.matchIndex) return -1
                    }
                    return 0
                }).map(({
                    item: e
                }) => e)
            }

            function a(e, t) {
                const r = [],
                    o = e.toLowerCase(),
                    l = e.split("").map((e, t) => `(${0!==t?`[/\\s-]${(0,n.regexpEscape)(e)}`:(0,n.regexpEscape)(e)})`).join("(.*?)") + "(.*)";
                return r.push({
                    fullMatch: new RegExp(`(${(0,n.regexpEscape)(e)})`, "i"),
                    re: new RegExp(`^${l}`, "i"),
                    reserveRe: new RegExp(l, "i"),
                    fuzzyHighlight: !0
                }), t && t.hasOwnProperty(o) && r.push({
                    fullMatch: t[o],
                    re: t[o],
                    fuzzyHighlight: !1
                }), r
            }

            function s(e, t, r) {
                const o = [];
                return e && r ? (r.forEach(e => {
                    const {
                        fullMatch: r,
                        re: n,
                        reserveRe: l
                    } = e;
                    r.lastIndex = 0, n.lastIndex = 0;
                    const a = r.exec(t),
                        s = a || n.exec(t) || l && l.exec(t);
                    if (e.fuzzyHighlight = !a, s)
                        if (e.fuzzyHighlight) {
                            let e = s.index;
                            for (let t = 1; t < s.length; t++) {
                                const r = s[t],
                                    n = s[t].length;
                                if (t % 2) {
                                    const t = r.startsWith(" ") || r.startsWith("/") || r.startsWith("-");
                                    o[t ? e + 1 : e] = !0
                                }
                                e += n
                            }
                        } else
                            for (let e = 0; e < s[0].length; e++) o[s.index + e] = !0
                }), o) : o
            }
        },
        344875(e, t, r) {
            "use strict";
            r.d(t, {
                HighlightedText: () => c
            });
            var o = r(413274),
                n = r(779474),
                l = r(914487),
                a = r.n(l),
                s = r(495001);
            const i = "highlighted-UsTqnkL0";

            function c(e) {
                const {
                    queryString: t,
                    rules: r,
                    text: l,
                    className: c
                } = e, u = (0, n.useMemo)(() => (0, s.getHighlightedChars)(t, l, r), [t, r, l]);
                return (0, o.jsx)(n.Fragment, {
                    children: u.length ? l.split("").map((e, t) => (0, o.jsx)(n.Fragment, {
                        children: u[t] ? (0, o.jsx)("span", {
                            className: a()(i, c),
                            children: e
                        }) : (0, o.jsx)("span", {
                            children: e
                        })
                    }, t)) : l
                })
            }
        },
        2254(e, t, r) {
            "use strict";
            r.d(t, {
                createItemId: () => s,
                useSourcesKeyboardNavigation: () => a
            });
            var o = r(779474),
                n = r(375349),
                l = r(653868);

            function a(e, t, r) {
                const [a, i] = (0, o.useState)(null), [c, u] = (0, o.useState)("");

                function d(t) {
                    const r = e[t.groupIndex].sources[t.col].length - 1;
                    if (t.row === r) {
                        const e = m(t.groupIndex + 1);
                        if (null === e) return;
                        return t.col > 0 && !p({ ...t,
                            groupIndex: e,
                            row: 0
                        }) ? void i({
                            groupIndex: e,
                            col: 0,
                            row: 0
                        }) : void i({ ...t,
                            groupIndex: e,
                            row: 0
                        })
                    }
                    i({ ...t,
                        row: t.row + 1
                    })
                }

                function h(t) {
                    if (0 === t.row) {
                        const r = m(t.groupIndex - 1, -1);
                        if (null === r) return;
                        const o = e[r].sources[t.col] ? .length ? ? 0;
                        return 0 === o ? void i({
                            groupIndex: r,
                            col: 0,
                            row: 0
                        }) : void i({ ...t,
                            groupIndex: r,
                            row: o - 1
                        })
                    }
                    i({ ...t,
                        row: t.row - 1
                    })
                }

                function p(t) {
                    return Boolean(e[t.groupIndex] ? .sources[t.col] ? .[t.row])
                }

                function m(t = 0, r = 1) {
                    const o = e.length;
                    let n = (t + o) % o;
                    for (; !p({
                            groupIndex: n,
                            col: 0,
                            row: 0
                        });)
                        if (n = (n + r + o) % o, n === t) return null;
                    return n
                }
                return (0, o.useEffect)(() => {
                    if (!r.current) return;
                    if (!a) return void u("");
                    const e = s(a.groupIndex, a.col, a.row),
                        t = r.current.querySelector(`#${e}`);
                    t ? .scrollIntoView({
                        block: "nearest"
                    }), u(e)
                }, [a]), (0, o.useEffect)(() => {
                    i(null)
                }, [t]), {
                    focusedItem: a,
                    activeDescendant: c,
                    handleKeyDown: function(o) {
                        if (!r.current) return;
                        const c = (0, n.hashFromEvent)(o);
                        if (32 === c || 13 === c) {
                            if (!a) return;
                            o.preventDefault();
                            const e = r.current.querySelector(`#${s(a.groupIndex,a.col,a.row)}`);
                            return void(e instanceof HTMLElement && e.click())
                        }
                        switch ((0, l.mapKeyCodeToDirection)(c)) {
                            case l.NavigationDirection.BlockNext:
                                if (o.preventDefault(), !a) {
                                    const e = m();
                                    if (null === e) break;
                                    i({
                                        groupIndex: e,
                                        col: 0,
                                        row: 0
                                    });
                                    break
                                }
                                d(a);
                                break;
                            case l.NavigationDirection.BlockPrev:
                                if (o.preventDefault(), !a) break;
                                h(a);
                                break;
                            case l.NavigationDirection.InlineNext:
                                {
                                    if (!a || t) break;o.preventDefault();
                                    const r = e[a.groupIndex].sources.length;
                                    if (a.col === r - 1 || !p({ ...a,
                                            col: a.col + 1
                                        })) {
                                        d({ ...a,
                                            col: 0
                                        });
                                        break
                                    }
                                    i({ ...a,
                                        col: a.col + 1
                                    });
                                    break
                                }
                            case l.NavigationDirection.InlinePrev:
                                {
                                    if (!a || t) break;o.preventDefault();
                                    const r = e[a.groupIndex].sources.length;
                                    if (0 === a.col) {
                                        if (0 !== a.row) {
                                            h({ ...a,
                                                col: r - 1
                                            });
                                            break
                                        }
                                        const t = m(a.groupIndex - 1, -1);
                                        if (null === t) break;
                                        const o = e[t].sources.length,
                                            n = e[t].sources[0].length;
                                        if (!p({
                                                groupIndex: t,
                                                col: o - 1,
                                                row: n - 1
                                            })) {
                                            h(a);
                                            break
                                        }
                                        i({
                                            groupIndex: t,
                                            col: o - 1,
                                            row: n - 1
                                        });
                                        break
                                    }
                                    i({ ...a,
                                        col: a.col - 1
                                    });
                                    break
                                }
                        }
                    },
                    resetFocusedItem: () => i(null)
                }
            }

            function s(e, t, r) {
                return `source-item-${e}-${t}-${r}`
            }
        },
        227474(e, t, r) {
            "use strict";
            r.d(t, {
                MatchMediaMap: () => a
            });
            var o = r(779474),
                n = r(671011),
                l = r.n(n);
            class a extends o.Component {
                shouldComponentUpdate(e, t) {
                    return !l()(e, this.props) || (!l()(t.rules, this.state.rules) || !l()(t.matches, this.state.matches))
                }
                componentDidMount() {
                    this._migrate(null, this.state.queries)
                }
                componentDidUpdate(e, t) {
                    l()(e.rules, this.props.rules) || this._migrate(t.queries, this.state.queries)
                }
                componentWillUnmount() {
                    this._migrate(this.state.queries, null)
                }
                render() {
                    return this.props.children(this.state.matches)
                }
                static getDerivedStateFromProps(e, t) {
                    if (l()(e.rules, t.rules)) return null;
                    const {
                        rules: r
                    } = e;
                    return s(r)
                }
                _migrate(e, t) {
                    null !== e && i(e, (e, t) => {
                        t.removeEventListener("change", this._handleMediaChange)
                    }), null !== t && i(t, (e, t) => {
                        t.addEventListener("change", this._handleMediaChange)
                    })
                }
                constructor(e) {
                    super(e), this._handleMediaChange = () => {
                        const e = i(this.state.queries, (e, t) => t.matches);
                        let t = !1;
                        for (const r in e)
                            if (e.hasOwnProperty(r) && this.state.matches[r] !== e[r]) {
                                t = !0;
                                break
                            }
                        t && this.setState({
                            matches: e
                        })
                    };
                    const {
                        rules: t
                    } = this.props;
                    this.state = s(t)
                }
            }

            function s(e) {
                const t = i(e, (e, t) => window.matchMedia(t));
                return {
                    queries: t,
                    matches: i(t, (e, t) => t.matches),
                    rules: { ...e
                    }
                }
            }

            function i(e, t) {
                const r = {};
                for (const o in e) e.hasOwnProperty(o) && (r[o] = t(o, e[o]));
                return r
            }
        },
        489245(e, t, r) {
            "use strict";
            r.d(t, {
                CollapsedRoundTabsDisclosure: () => x
            });
            var o = r(413274),
                n = r(779474),
                l = r(652832),
                a = r(867481),
                s = r(813588),
                i = r(820619),
                c = r(256545),
                u = r(180255),
                d = r(407125),
                h = r(873934),
                p = r(693613),
                m = r(614313),
                f = r(8860),
                y = r.n(f),
                g = r(631541),
                S = r.n(g);
            const v = "linkItem-SRkFHAgg",
                b = `${s.UI_LIB_DATA_QA_ID_PREFIX}round-tabs`;

            function x(e) {
                const {
                    disabled: t,
                    isOpened: r,
                    enableActiveStateStyles: h,
                    disableFocusOutline: p,
                    fake: f,
                    items: g,
                    buttonText: x,
                    buttonPreset: C = m.MoreButtonPreset.Text,
                    buttonRef: T,
                    size: k,
                    variant: M,
                    isAnchorTabs: I,
                    dataQaId: w,
                    isHighlighted: E,
                    onButtonClick: A,
                    onItemClick: P,
                    onClose: N
                } = e, j = (0, n.useRef)(null), R = (0, l.useMergedRefs)([T, j]), L = C === m.MoreButtonPreset.Text ? void 0 : k === m.RoundTabsSize.XSmall ? y() : S();
                return (0, o.jsx)(c.PopupMenuDisclosureView, {
                    buttonRef: j,
                    listboxTabIndex: -1,
                    isOpened: r,
                    onClose: N,
                    listboxAria: {
                        "aria-hidden": !0
                    },
                    button: (0, o.jsx)(d.RoundTabsBaseButton, {
                        "aria-hidden": !0,
                        disabled: t,
                        active: r,
                        onClick: A,
                        ref: R,
                        tabIndex: -1,
                        size: k,
                        variant: M,
                        startIcon: L,
                        showCaret: C === m.MoreButtonPreset.Text,
                        iconOnly: C === m.MoreButtonPreset.Meatballs,
                        enableActiveStateStyles: h,
                        disableFocusOutline: p,
                        fake: f,
                        dataQaId: `${b}-disclosure-button`,
                        children: x
                    }),
                    popupChildren: (0, o.jsxs)(o.Fragment, {
                        children: [C === m.MoreButtonPreset.Meatballs && (0, o.jsx)(u.ToolWidgetMenuSummary, {
                            children: x
                        }), g.map(e => (0, o.jsx)(i.PopupMenuItem, {
                            className: I ? v : void 0,
                            onClick: P,
                            onClickArg: e,
                            isActive: E(e),
                            label: (0, o.jsx)(_, {
                                isHighlighted: E(e),
                                size: k,
                                variant: M,
                                disabled: e.disabled,
                                children: e.children
                            }),
                            isDisabled: e.disabled,
                            link: "href" in e ? e.href : void 0,
                            rel: "rel" in e ? e.rel : void 0,
                            target: "target" in e ? e.target : void 0,
                            icon: e.startIcon,
                            toolbox: e.endIcon && (0, o.jsx)(a.Icon, {
                                icon: e.endIcon
                            }),
                            renderComponent: "renderComponent" in e ? e.renderComponent : void 0,
                            dontClosePopup: !0,
                            dataQaId: e.dataQaId
                        }, e.id))]
                    }),
                    dataQaId: (0, s.concatIfNotNull)(`${b}-disclosure-popover`, w)
                })
            }

            function _(e) {
                const {
                    isHighlighted: t,
                    size: r,
                    variant: n,
                    children: l,
                    disabled: a
                } = e, s = {
                    size: r ? ? h.defaultSize,
                    variant: n ? ? h.defaultVariant,
                    isHighlighted: t,
                    isCollapsed: !0,
                    disabled: a ? ? !1
                };
                return (0, o.jsx)(p.RoundTabContext.Provider, {
                    value: s,
                    children: l
                })
            }
        },
        873934(e, t, r) {
            "use strict";
            r.d(t, {
                RoundTabContent: () => y,
                defaultSize: () => p,
                defaultVariant: () => m,
                useRoundTabClassNames: () => f
            });
            var o = r(413274),
                n = r(779474),
                l = r(914487),
                a = r.n(l),
                s = r(144797),
                i = r(867481),
                c = r(614313),
                u = r(9351),
                d = r.n(u);
            const h = {
                    roundTabButton: "roundTabButton-Wa6TmGN3",
                    disableFocusOutline: "disableFocusOutline-Wa6TmGN3",
                    enableCursorPointer: "enableCursorPointer-Wa6TmGN3",
                    large: "large-Wa6TmGN3",
                    withStartIcon: "withStartIcon-Wa6TmGN3",
                    iconOnly: "iconOnly-Wa6TmGN3",
                    withEndIcon: "withEndIcon-Wa6TmGN3",
                    startIconWrap: "startIconWrap-Wa6TmGN3",
                    endIconWrap: "endIconWrap-Wa6TmGN3",
                    small: "small-Wa6TmGN3",
                    xsmall: "xsmall-Wa6TmGN3",
                    primary: "primary-Wa6TmGN3",
                    disabled: "disabled-Wa6TmGN3",
                    selected: "selected-Wa6TmGN3",
                    disableActiveStateStyles: "disableActiveStateStyles-Wa6TmGN3",
                    ghost: "ghost-Wa6TmGN3",
                    fake: "fake-Wa6TmGN3",
                    caret: "caret-Wa6TmGN3",
                    visuallyHidden: "visuallyHidden-Wa6TmGN3",
                    content: "content-Wa6TmGN3"
                },
                p = c.RoundTabsSize.XSmall,
                m = c.RoundTabsVariant.Primary;

            function f(e) {
                const t = (0, n.useContext)(s.CustomBehaviourContext),
                    {
                        size: r = c.RoundTabsSize.XSmall,
                        variant: o = c.RoundTabsVariant.Primary,
                        active: l,
                        fake: i,
                        startIcon: u,
                        endIcon: d,
                        showCaret: p,
                        iconOnly: m,
                        anchor: f,
                        enableActiveStateStyles: y = t.enableActiveStateStyles,
                        disableFocusOutline: g = !1,
                        tooltip: S,
                        disabled: v
                    } = e;
                return a()(h.roundTabButton, h[r], h[o], u && h.withStartIcon, (d || p) && h.withEndIcon, m && h.iconOnly, l && h.selected, i && h.fake, f && h.enableCursorPointer, !y && h.disableActiveStateStyles, g && h.disableFocusOutline, S && "apply-common-tooltip", v && h.disabled, "apply-overflow-tooltip apply-overflow-tooltip--check-children-recursively apply-overflow-tooltip--allow-text")
            }

            function y(e) {
                const {
                    startIcon: t,
                    endIcon: r,
                    showCaret: n,
                    iconOnly: l,
                    children: s
                } = e;
                return (0, o.jsxs)(o.Fragment, {
                    children: [t && (0, o.jsx)(i.Icon, {
                        icon: t,
                        className: h.startIconWrap,
                        "aria-hidden": !0
                    }), s && (0, o.jsx)("span", {
                        className: a()(h.content, l && h.visuallyHidden),
                        children: s
                    }), (!l && r || n) && (0, o.jsx)(g, {
                        icon: r,
                        showCaret: n
                    })]
                })
            }

            function g(e) {
                const {
                    icon: t,
                    showCaret: r
                } = e;
                return (0, o.jsx)(i.Icon, {
                    className: a()(h.endIconWrap, r && h.caret),
                    icon: r ? d() : t,
                    "aria-hidden": !0
                })
            }
        },
        693613(e, t, r) {
            "use strict";
            r.d(t, {
                RoundTabContext: () => l
            });
            var o = r(779474),
                n = r(614313);
            const l = (0, o.createContext)({
                size: n.RoundTabsSize.Small,
                variant: n.RoundTabsVariant.Primary,
                isHighlighted: !1,
                isCollapsed: !1,
                disabled: !1
            })
        },
        407125(e, t, r) {
            "use strict";
            r.d(t, {
                RoundTabsBaseButton: () => c
            });
            var o = r(413274),
                n = r(779474),
                l = r(914487),
                a = r.n(l),
                s = r(190276),
                i = r(873934);
            const c = (0, n.forwardRef)((e, t) => {
                const {
                    id: r,
                    size: n,
                    variant: l,
                    active: c,
                    fake: u,
                    startIcon: d,
                    endIcon: h,
                    showCaret: p,
                    iconOnly: m,
                    children: f,
                    enableActiveStateStyles: y,
                    disableFocusOutline: g,
                    tooltip: S,
                    disabled: v,
                    className: b,
                    dataQaId: x,
                    renderContent: _,
                    ...C
                } = e, T = (0, o.jsx)(i.RoundTabContent, {
                    startIcon: d,
                    endIcon: h,
                    showCaret: p,
                    iconOnly: m,
                    children: f
                });
                return (0, o.jsx)("button", { ...C,
                    id: r,
                    ref: t,
                    "data-tooltip": S,
                    "data-overflow-tooltip-text": S ? ? (0, s.getTextForTooltip)(f),
                    "data-qa-id": x,
                    className: a()((0, i.useRoundTabClassNames)({
                        size: n,
                        variant: l,
                        active: c,
                        fake: u,
                        startIcon: d,
                        endIcon: h,
                        showCaret: p,
                        iconOnly: m,
                        enableActiveStateStyles: y,
                        disableFocusOutline: g,
                        tooltip: S,
                        disabled: v
                    }), b),
                    children: void 0 === _ ? T : _(T)
                })
            });
            c.displayName = "RoundTabsBaseButton"
        },
        652140(e, t, r) {
            "use strict";
            r.d(t, {
                RoundButtonTabsImpl: () => S
            });
            var o = r(413274),
                n = r(779474),
                l = r(914487),
                a = r.n(l),
                s = r(93738),
                i = r(965735),
                c = r(806197),
                u = r(732630),
                d = r(580149),
                h = r(873934),
                p = r(407125),
                m = r(693613);

            function f(e) {
                const {
                    item: t,
                    highlighted: r,
                    handleItemRef: l,
                    reference: a,
                    onClick: s,
                    ...i
                } = e, c = (0, n.useCallback)(e => {
                    i.disabled && e.preventDefault(), s && s(t)
                }, [s, t, i.disabled]), u = (0, n.useCallback)(e => {
                    l && l(t, e), (0, d.isomorphicRef)(a)(e)
                }, [t, l]), f = {
                    size: i.size ? ? h.defaultSize,
                    variant: i.variant ? ? h.defaultVariant,
                    isHighlighted: Boolean(i.active),
                    isCollapsed: !1,
                    disabled: i.disabled ? ? !1
                };
                return (0, o.jsx)(p.RoundTabsBaseButton, { ...i,
                    id: t.id,
                    onClick: c,
                    ref: u,
                    startIcon: t.startIcon,
                    endIcon: t.endIcon,
                    tooltip: t.tooltip,
                    "aria-label": "radio" === i.role ? t.children : void 0,
                    children: (0, o.jsx)(m.RoundTabContext.Provider, {
                        value: f,
                        children: t.children
                    })
                })
            }
            var y = r(489245),
                g = r(957911);

            function S(e) {
                const {
                    children: t,
                    disabled: l,
                    moreButtonText: d = s.t(null, void 0, r(394947)),
                    moreButtonPreset: h,
                    className: p,
                    size: m,
                    variant: S,
                    align: v,
                    style: b = {},
                    "data-name": x,
                    isRadioGroup: _,
                    dataQaId: C,
                    "aria-controls": T,
                    getTabProps: k
                } = e, M = (0,
                    g.getRoundTabsGap)(m), {
                    enableActiveStateStyles: I,
                    moreButtonRef: w,
                    setItemRef: E,
                    getBindings: A,
                    handleMoreButtonClick: P,
                    handleCollapsedItemClick: N,
                    scrollWrapBinding: j,
                    overflowBehaviour: R,
                    tablistBinding: L,
                    visibleTabs: B,
                    hiddenTabs: O,
                    handleActivate: F,
                    isMobileTouch: D,
                    getItemId: G,
                    isDisclosureOpened: V,
                    isHighlighted: z,
                    closeDisclosure: W
                } = (0, c.useTabsMainHandlers)(u.TabNames.RoundButtonTabs, e, {
                    isRtl: i.isRtl,
                    scrollIntoViewOptions: {
                        additionalScroll: M
                    },
                    isRadioGroup: _,
                    gap: M
                });
                return (0, o.jsx)("div", { ...j,
                    className: a()((0, g.getRoundTabsScrollWrapClassNames)({
                        overflowBehaviour: R
                    }), p),
                    style: { ...b,
                        "--ui-lib-roundTabs-gap": `${M}px`
                    },
                    "data-name": x,
                    "data-qa-id": C,
                    children: (0, o.jsxs)("div", { ...L,
                        className: (0, g.getRoundTabsInnerWrapClassNames)({
                            align: v,
                            overflowBehaviour: R
                        }),
                        children: [B.map(e => (0, n.createElement)(f, { ...A(e),
                            key: e.id,
                            item: e,
                            ...k ? .(e),
                            onClick : () => F(e),
                            variant: S,
                            size: m,
                            enableActiveStateStyles: I,
                            disableFocusOutline: D,
                            reference: E(G(e)),
                            ...e.dataId && {
                                "data-id": e.dataId
                            },
                            "aria-controls": T,
                            dataQaId: e.dataQaId
                        })), O.map(e => (0, n.createElement)(f, { ...A(e),
                            key: e.id,
                            item: e,
                            variant: S,
                            size: m,
                            reference: E(G(e)),
                            "aria-controls": T,
                            fake: !0,
                            dataQaId: e.dataQaId
                        })), (0, o.jsx)(y.CollapsedRoundTabsDisclosure, {
                            disabled: l,
                            isOpened: V,
                            items: O,
                            buttonText: d,
                            buttonPreset: h,
                            buttonRef: w,
                            isHighlighted: z,
                            onButtonClick: P,
                            onItemClick: N,
                            onClose: W,
                            variant: S,
                            size: m,
                            enableActiveStateStyles: I,
                            disableFocusOutline: D,
                            fake: 0 === O.length,
                            dataQaId: C
                        }), t]
                    })
                })
            }
        },
        520519(e, t, r) {
            "use strict";
            r.d(t, {
                RoundButtonTabs: () => l
            });
            var o = r(413274),
                n = (r(779474), r(652140));

            function l(e) {
                const {
                    "data-name": t = "round-tabs-buttons",
                    ...r
                } = e;
                return (0, o.jsx)(n.RoundButtonTabsImpl, { ...r,
                    "data-name": t
                })
            }
        },
        957911(e, t, r) {
            "use strict";
            r.d(t, {
                getRoundTabsGap: () => u,
                getRoundTabsInnerWrapClassNames: () => c,
                getRoundTabsScrollWrapClassNames: () => i
            });
            var o = r(914487),
                n = r.n(o),
                l = r(732630),
                a = r(614313);
            const s = {
                scrollWrap: "scrollWrap-hrQV_BZs",
                overflowScroll: "overflowScroll-hrQV_BZs",
                roundTabs: "roundTabs-hrQV_BZs",
                center: "center-hrQV_BZs",
                overflowWrap: "overflowWrap-hrQV_BZs",
                start: "start-hrQV_BZs"
            };

            function i(e) {
                const {
                    overflowBehaviour: t
                } = e;
                return n()(s.scrollWrap, t === l.TabsOverflowBehaviour.Scroll && s.overflowScroll, t === l.TabsOverflowBehaviour.Wrap && s.overflowWrap)
            }

            function c(e) {
                const {
                    align: t = a.RoundTabsAlign.Start
                } = e;
                return n()(s.roundTabs, s[t])
            }

            function u(e = a.RoundTabsSize.XSmall) {
                switch (e) {
                    case a.RoundTabsSize.Small:
                        return 8;
                    case a.RoundTabsSize.XSmall:
                        return 4;
                    default:
                        return 16
                }
            }
        },
        614313(e, t, r) {
            "use strict";
            r.d(t, {
                MoreButtonPreset: () => a,
                RoundTabsAlign: () => l,
                RoundTabsSize: () => n,
                RoundTabsVariant: () => o
            });
            var o = function(e) {
                    return e.Primary = "primary", e.Ghost = "ghost", e
                }({}),
                n = function(e) {
                    return e.XSmall = "xsmall", e.Small = "small", e.Large = "large", e
                }({}),
                l = function(e) {
                    return e.Start = "start", e.Center = "center", e
                }({}),
                a = function(e) {
                    return e.Text = "text", e.Meatballs = "meatballs", e
                }({})
        },
        32919(e, t, r) {
            "use strict";
            r.d(t, {
                SearchInput: () => M
            });
            var o = r(413274),
                n = r(93738),
                l = (r(779474), r(914487)),
                a = r.n(l),
                s = r(867481),
                i = r(421347),
                c = r(158343),
                u = r(426669),
                d = r(825055),
                h = r(52671),
                p = r.n(h),
                m = r(576493),
                f = r.n(m);
            const y = "search-iJ5j7xqt",
                g = "clear-iJ5j7xqt",
                S = "clearText-iJ5j7xqt",
                v = "clearTextCompact-iJ5j7xqt",
                b = "clearTextEdge-iJ5j7xqt",
                x = "clearTextEdgeMobile-iJ5j7xqt",
                _ = "inputContainer-iJ5j7xqt",
                C = "searchInputIcon-iJ5j7xqt",
                T = "actions-iJ5j7xqt",
                k = "divider-iJ5j7xqt";

            function M(e) {
                const {
                    className: t,
                    reference: l,
                    onReset: h,
                    inputClassName: m,
                    endSlot: M,
                    isMobile: I,
                    showClearAlways: w,
                    clearButtonView: E = "icon",
                    ...A
                } = e, P = w || Boolean(l.current ? .value), N = "text" === E, j = n.t(null, {
                    context: "clear_search"
                }, r(206948)), R = !I && Boolean(M), L = N && a()(S, !I && v, !R && (I ? x : b));
                return (0, o.jsxs)("div", {
                    className: a()(_, t),
                    children: [(0, o.jsx)(s.Icon, {
                        className: C,
                        icon: p()
                    }), (0, o.jsx)("input", { ...A,
                        className: a()(y, m),
                        ref: l,
                        role: "searchbox",
                        type: "text",
                        autoComplete: "off"
                    }), (0, o.jsxs)("div", {
                        className: T,
                        children: [P && h && (0, o.jsx)(i.LightButton, {
                            className: a()(g, N ? L : "apply-common-tooltip"),
                            onClick: h,
                            dataQaId: "search_input_clear_button",
                            size: c.ButtonSize.XSmall,
                            startSlot: N ? void 0 : (0, o.jsx)(s.Icon, {
                                icon: f()
                            }),
                            title: N ? void 0 : j,
                            variant: c.ButtonVariant.Ghost,
                            iconOnly: !N,
                            children: N ? j : void 0
                        }), !I && M && P && (0, o.jsx)(u.Divider, {
                            className: k,
                            size: d.DividerSize.XSmall,
                            orientation: d.DividerOrientation.Vertical
                        }), !I && M]
                    })]
                })
            }
        },
        180255(e, t, r) {
            "use strict";
            r.d(t, {
                ToolWidgetMenuSummary: () => s
            });
            var o = r(413274),
                n = (r(779474), r(914487)),
                l = r.n(n);
            const a = "title-nfkGm7NG";

            function s(e) {
                return (0, o.jsx)("div", {
                    className: l()(e.className, a),
                    children: e.children
                })
            }
        },
        256917(e, t, r) {
            "use strict";
            r.d(t, {
                containTabNavigation: () => n
            });
            var o = r(375349);

            function n(e) {
                [9, o.Modifiers.Shift + 9].includes((0, o.hashFromEvent)(e)) && e.stopPropagation()
            }
        },
        377521(e, t, r) {
            "use strict";
            r.d(t, {
                announceCloseDialogs: () => n,
                subscribeCloseDialogs: () => l
            });
            const o = "uikit-close-dialogs";

            function n(e) {
                e.dispatchEvent(new CustomEvent(o))
            }

            function l(e, t) {
                return e.addEventListener(o, t), () => {
                    e.removeEventListener(o, t)
                }
            }
        },
        448047(e, t, r) {
            "use strict";
            r.d(t, {
                PopupDialogContext: () => n,
                usePopupDialog: () => l
            });
            var o = r(779474);
            const n = o.createContext(null);

            function l() {
                return o.useContext(n)
            }
        },
        956426(e, t, r) {
            "use strict";
            r.d(t, {
                useForceUpdate: () => n
            });
            var o = r(779474);
            const n = () => {
                const [, e] = (0, o.useReducer)(e => e + 1, 0);
                return e
            }
        },
        21596(e, t, r) {
            "use strict";
            r.d(t, {
                useHasOverflow: () => a
            });
            var o = r(779474);

            function n(e, t = "x") {
                const r = "y" === t || "both" === t,
                    o = ("x" === t || "both" === t) && e.scrollWidth > e.clientWidth,
                    n = r && e.scrollHeight > e.clientHeight;
                return o || n
            }

            function l(e, t = "x") {
                if (n(e, t)) return !0;
                for (const r of Array.from(e.children))
                    if (r instanceof HTMLElement && (n(r, t) || l(r, t))) return !0;
                return !1
            }

            function a(e, t) {
                const r = t ? .direction ? ? "x",
                    a = t ? .scope ? ? "self";
                return (0, o.useCallback)(() => {
                    const t = e.current;
                    if (!t) return !1;
                    switch (a) {
                        case "self":
                            return n(t, r);
                        case "children":
                            return function(e, t = "x") {
                                for (const r of Array.from(e.children))
                                    if (r instanceof HTMLElement && n(r, t)) return !0;
                                return !1
                            }(t, r);
                        case "deep":
                            return l(t, r)
                    }
                }, [e, r, a])
            }
        },
        95305(e, t, r) {
            "use strict";
            r.d(t, {
                useIntersectionObserver: () => a
            });
            var o = r(779474),
                n = r(167502),
                l = r(668806);

            function a(e, t = {}, r = []) {
                const a = (0, o.useRef)(null),
                    s = (0, o.useRef)(e);
                s.current = e;
                const {
                    ref: i = null,
                    ...c
                } = t, u = (0, o.useRef)(c);
                (0,
                    n.default)(t, u.current) || (u.current = t);
                const d = (0, l.useFunctionalRefObject)(i),
                    h = (0, o.useCallback)(e => {
                        d(e), null !== a.current && (a.current.disconnect(), null !== e && a.current.observe(e))
                    }, [d, a]);
                return (0, o.useEffect)(() => (a.current = new IntersectionObserver((e, t) => s.current(e, t), { ...u.current,
                    root: u.current ? .root ? .current
                }), d.current && h(d.current), () => {
                    a.current ? .disconnect()
                }), [d, u.current, ...r]), h
            }
        },
        840297(e, t, r) {
            "use strict";
            r.d(t, {
                MatchMedia: () => n
            });
            var o = r(779474);
            class n extends o.PureComponent {
                componentDidMount() {
                    this._subscribe(this.state.query)
                }
                componentDidUpdate(e, t) {
                    this.state.query !== t.query && (this._unsubscribe(t.query), this._subscribe(this.state.query))
                }
                componentWillUnmount() {
                    this._unsubscribe(this.state.query)
                }
                render() {
                    return this.props.children(this.state.query.matches)
                }
                static getDerivedStateFromProps(e, t) {
                    return e.rule !== t.query.media ? {
                        query: window.matchMedia(e.rule)
                    } : null
                }
                _subscribe(e) {
                    e.addEventListener("change", this._handleChange)
                }
                _unsubscribe(e) {
                    e.removeEventListener("change", this._handleChange)
                }
                constructor(e) {
                    super(e), this._handleChange = () => {
                        this.forceUpdate()
                    }, this.state = {
                        query: window.matchMedia(this.props.rule)
                    }
                }
            }
        },
        850423(e, t, r) {
            "use strict";
            r.d(t, {
                DialogBreakpoints: () => o
            });
            const o = {
                SmallHeight: "(max-height: 360px)",
                TabletSmall: "(max-width: 440px)",
                TabletNormal: "(max-width: 768px)"
            }
        },
        604522(e, t, r) {
            "use strict";
            r.d(t, {
                useMenuAnchorProps: () => a
            });
            var o = r(586954),
                n = r(123072),
                l = r(946510);

            function a(e) {
                return function(e) {
                    const {
                        isOpen: t,
                        onClose: r,
                        contentId: a,
                        anchorButtonRef: s,
                        anchorId: i,
                        handleAnchorClick: c,
                        handleAnchorKeyDown: u
                    } = (0, o.useDefaultButtonAnchorProps)({
                        anchorId: e.anchorId,
                        openOnEnter: e.openOnEnter
                    });
                    return {
                        isOpen: t,
                        anchorProps: {
                            id: i,
                            role: "button",
                            onClick: c,
                            onKeyDown: u,
                            ...(0, l.createRefProp)(e.refStyle, s),
                            ...(0, n.createAriaAttributesProps)(e.ariaStyle, {
                                expanded: t,
                                controls: a,
                                haspopup: "menu"
                            })
                        },
                        popoverProps: {
                            isOpen: t,
                            anchorId: i,
                            anchorButtonRef: s,
                            contentId: a,
                            onClose: r
                        }
                    }
                }({
                    openOnEnter: e ? .openOnEnter,
                    refStyle: e ? .refStyle ? ? "reference",
                    ariaStyle: e ? .ariaStyle ? ? "kebab-case",
                    anchorId: e ? .anchorId
                })
            }
        },
        59001(e, t, r) {
            "use strict";
            r.d(t, {
                ToggleButtonBase: () => m,
                ToggleButtonBaseSize: () => d,
                ToggleButtonBaseVariant: () => h
            });
            var o = r(413274),
                n = r(779474),
                l = r(914487),
                a = r.n(l),
                s = r(21596),
                i = r(675316),
                c = r(190276);
            const u = {
                toggleButton: "toggleButton-CJz2xSWT",
                border: "border-CJz2xSWT",
                disabled: "disabled-CJz2xSWT",
                pressed: "pressed-CJz2xSWT",
                filled: "filled-CJz2xSWT",
                xsmall: "xsmall-CJz2xSWT",
                small: "small-CJz2xSWT",
                medium: "medium-CJz2xSWT",
                content: "content-CJz2xSWT",
                stretch: "stretch-CJz2xSWT",
                shrink: "shrink-CJz2xSWT"
            };
            var d = function(e) {
                    return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e
                }({}),
                h = function(e) {
                    return e.Outline = "outline", e.Filled = "filled", e
                }({});
            const p = [i.Trigger.Hover, i.Trigger.Focus];

            function m(e) {
                const {
                    pressed: t,
                    children: r,
                    size: l = "medium",
                    variant: d = "outline",
                    onClick: h,
                    tooltip: m,
                    enableOverflowTooltip: f,
                    stretch: y,
                    shrink: g,
                    dataQaId: S,
                    disabled: v
                } = e, b = (0, n.useRef)(null), x = (0, s.useHasOverflow)(b, {
                    scope: "deep"
                }), [_, C] = (0, n.useState)(!1), T = f ? () => C(x()) : void 0;
                return (0, o.jsx)(i.Tooltip, {
                    content: f && _ ? (0,
                        c.getTextForTooltip)(r) : void 0,
                    trigger: p,
                    children: (0, o.jsxs)("button", {
                        type: "button",
                        "aria-pressed": t ? "true" : "false",
                        "aria-disabled": v || void 0,
                        className: a()(m && "apply-common-tooltip", u.toggleButton, t && u.pressed, u[l], u[d], y && u.stretch, g && u.shrink, v && u.disabled),
                        title: m,
                        onClick: v ? void 0 : h,
                        onPointerEnter: T,
                        onFocus: T,
                        "data-tooltip-show-on-focus": "true",
                        "data-qa-id": S,
                        children: [(0, o.jsx)("div", {
                            ref: b,
                            className: u.content,
                            children: r
                        }), (0, o.jsx)("div", {
                            className: u.border
                        })]
                    })
                })
            }
        },
        561963(e, t, r) {
            "use strict";
            r.d(t, {
                VISIBLE_TYPESPECS: () => n,
                marketType: () => l
            });
            var o = r(608996);
            const n = new Set(["cfd", "spreadbet", "defi", "yield", "government", "corporate", "mutual", "money", "etf", "unit", "trust", "reit", "etn", "convertible", "closedend", "crypto", "oracle", "ndf", "algorithmic"]);

            function l(e, t = []) {
                if ((0, o.isPreIpo)(e, t)) return "pre-IPO";
                const r = t.filter(e => n.has(e));
                return r.sort(), [e, ...r].join(" ")
            }
        },
        979682(e, t, r) {
            "use strict";
            var o = r(214041);
            t.createRoot = o.createRoot, o.hydrateRoot
        },
        214041(e, t, r) {
            "use strict";
            ! function e() {
                if ("undefined" != typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ && "function" == typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE) try {
                    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
                } catch (e) {
                    console.error(e)
                }
            }(), e.exports = r(591951)
        },
        806024(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 13" width="13" height="13"><path fill="none" stroke="currentColor" stroke-linecap="square" d="M2.5 6.5h9"/><circle fill="currentColor" cx="7" cy="3" r="1"/><circle fill="currentColor" cx="7" cy="10" r="1"/></svg>'
        },
        633922(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 13" width="13" height="13"><g fill="none" fill-rule="evenodd" stroke="currentColor"><path stroke-linecap="square" stroke-linejoin="round" d="M3.5 10V2.5L1 5"/><path stroke-linecap="square" d="M1.5 10.5h4"/><path d="M8 12l3-11"/></g></svg>'
        },
        14333(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 13" width="13" height="13"><path fill="none" stroke="currentColor" stroke-linecap="square" d="M2.5 6.5h8"/></svg>'
        },
        241277(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 13" width="13" height="13"><path fill="none" stroke="currentColor" stroke-linecap="square" d="M3 10l7-7M3 3l7 7"/></svg>'
        },
        221839(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 13" width="13" height="13"><path fill="none" stroke="currentColor" stroke-linecap="square" d="M2.5 6.5h8m-4-4v8"/></svg>'
        },
        78498(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 13" width="13" height="13"><path fill="none" stroke="currentColor" stroke-linecap="square" d="M3 7l3.5-3.5L10 7"/></svg>'
        },
        283438(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" width="8" height="8" fill="none"><path stroke="currentColor" d="M.6 2.5 4 5.4l3.4-2.9"/></svg>'
        },
        271193(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 28" width="24" height="28"><path fill="currentColor" d="M22.79 19.25a12 12 0 0 1-21.58 0 13 13 0 0 0 21.58 0m0 2a12 12 0 0 1-21.58 0 13 13 0 0 0 21.58 0"/></svg>'
        },
        998285(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M18.5 12.5a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.25 5.8a7.5 7.5 0 1 1 1.06-1.06l4.22 4.23.53.53L22 23.06l-.53-.53-4.22-4.22Z"/></svg>'
        },
        166901(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M17.4 17.5a7 7 0 1 0-4.9 2c1.9 0 3.64-.76 4.9-2zm0 0l5.1 5"/></svg>'
        },
        124853(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M2.5 14.5c1.68-1.26 3.7-2 6.5-2s4.91.74 6.5 2m-13-11c1.68 1.26 3.7 2 6.5 2s4.91-.74 6.5-2"/><circle stroke="currentColor" cx="9" cy="9" r="8.5"/><path stroke="currentColor" d="M13.5 9c0 2.42-.55 4.58-1.4 6.12-.87 1.56-1.98 2.38-3.1 2.38s-2.23-.82-3.1-2.38c-.85-1.54-1.4-3.7-1.4-6.12s.55-4.58 1.4-6.12C6.77 1.32 7.88.5 9 .5s2.23.82 3.1 2.38c.85 1.54 1.4 3.7 1.4 6.12z"/></svg>'
        },
        567929(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="#B2B5BE" fill-rule="evenodd" d="M23 39a36 36 0 0 1 72 0v13.15l15.1 8.44 2.16 1.2-1.64 1.86-12.85 14.59 3.73 4.03L98.57 85 95 81.13V117H77v-12H67v9H50V95H40v22H23V81.28l-3.8 3.61-2.76-2.9 4.05-3.84-12.77-14.5-1.64-1.86 2.16-1.2L23 52.34V39Zm72 36.33 10.98-12.46L95 56.73v18.6ZM23 56.92v18.03L12.35 62.87 23 56.92ZM59 7a32 32 0 0 0-32 32v74h9V91h18v19h9v-9h18v12h10V39A32 32 0 0 0 59 7Zm-7 36a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm19 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>'
        },
        565764(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="#131722" fill-rule="evenodd" d="M23 39a36 36 0 0 1 72 0v13.15l15.1 8.44 2.16 1.2-1.64 1.86-12.85 14.59 3.73 4.03L98.57 85 95 81.13V117H77v-12H67v9H50V95H40v22H23V81.28l-3.8 3.61-2.76-2.9 4.05-3.84-12.77-14.5-1.64-1.86 2.16-1.2L23 52.34V39Zm72 36.33 10.98-12.46L95 56.73v18.6ZM23 56.92v18.03L12.35 62.87 23 56.92ZM59 7a32 32 0 0 0-32 32v74h9V91h18v19h9v-9h18v12h10V39A32 32 0 0 0 59 7Zm-7 36a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm19 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></svg>'
        },
        195913(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path d="M60.9 6.68c6.3.28 11.64 3.67 14.17 8.45 10.83 2.75 18.26 8.39 18.26 14.89v.43c-.26 4.88-4.71 9.23-11.63 12.2l33.3 70.68h-3.67l-32.78-69.5A60 60 0 0 1 60 46.67a58 58 0 0 1-19.93-3.3l-31.4 69.96H5l32-71.26c-6.17-2.94-10.07-7.05-10.3-11.62l-.03-.45c0-6.5 7.43-12.13 18.28-14.88 2.67-5 8.43-8.47 15.1-8.47Zm7.6 49.99c.46 0 1 2.06.92 4.16 1.8-.23 3.63.28 5.04 1.42l.9.7.87.07a5.9 5.9 0 0 1 5.44 5.88v.42a5.8 5.8 0 0 1-3.57 5.01l-3.4 1.44v.06a30 30 0 0 1-3.16 10.94l3.06 9-8.93 4.23-5.46-6.46-4.13 2.1q-.34 1.46-.88 2.84l1.47 5.3-9.6 4.55L34.95 86.3a3.34 3.34 0 0 0-1.05 4.02l3.7 8.33-3.05 1.35-3.7-8.33a6.67 6.67 0 0 1 2.98-8.6 3.1 3.1 0 0 1 1.74-2.44l23.66-11.3-2.56-5.04 6-.75a12.7 12.7 0 0 0 5.48-6.34q.15-.55.35-.53m3.88 8.18a3.3 3.3 0 0 0-3.81-.25l-2.95 1.78-.3.17-.34.05-3.2.4 1.17 2.33.78 1.54-1.53.73-24.97 11.94 11.23 20.48 4.25-2.04-1.04-3.66.37-.89c.85-2.15 1.3-4.45 1.3-6.76v-4h3.33v4l-.02.95 4.42-2.25 5.5 6.51 3.91-1.86-2.56-7.54.41-.8a27 27 0 0 0 3.05-10.16l.1-1.06.09-1 .91-.38 4.32-1.81a2.56 2.56 0 0 0-.82-4.92l-1.4-.12-.5-.03-.41-.33Zm-28.8-45.89a40 40 0 0 0-5.66 2.24C32.25 24.04 30 27.37 30 30.02s2.25 5.96 7.92 8.8C43.4 41.55 51.2 43.33 60 43.33s16.6-1.78 22.08-4.51C87.75 35.98 90 32.67 90 30s-2.25-5.96-7.92-8.82a37 37 0 0 0-5.66-2.22q.25 1.23.25 2.5c0 3.54-4.4 8.54-16.62 8.54-5-.07-16.72-1.37-16.72-8.5q0-1.3.25-2.54M60 35a1.67 1.67 0 1 1 0 3.33A1.67 1.67 0 0 1 60 35m-21.67-6.67a1.67 1.67 0 1 1 0 3.34 1.67 1.67 0 0 1 0-3.34m43.34 0a1.67 1.67 0 1 1 0 3.33 1.67 1.67 0 0 1 0-3.33M60.05 10c-7.78 0-13.38 5.5-13.38 11.5 0 .3.33 1.54 2.66 2.87 2.2 1.26 5.77 2.3 10.72 2.3 5.68 0 9.16-1.17 11.08-2.42 1.95-1.25 2.2-2.42 2.2-2.75 0-6-5.53-11.5-13.28-11.5" style="fill:#dbdbdb"/></svg>'
        },
        323796(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><path fill="currentColor" d="M60.05 8c7.12 0 13.17 3.59 15.7 8.68C86.02 19.32 93 24.48 93 30.4c0 4.73-4.44 8.96-11.46 11.81L116 112h-4.44L77.75 43.56A62 62 0 0 1 60 46a61 61 0 0 1-19.16-2.9L9.4 112H5l32.11-70.36C30.88 38.81 27 34.83 27 30.41c0-5.93 6.98-11.1 17.27-13.74C46.82 11.58 52.92 8 60.05 8m7.83 49c.44 0 .97 2.05.88 4.12q.51-.11 1.02-.12c.97 0 1.94.32 2.77.89l1.12.76 3.34.96a5.52 5.52 0 0 1 .76 10.32l-3.14 1.44-.18 2.01a19 19 0 0 1-2.17 7.24l-.7 1.29 2.48 7.53.56 1.68-7.32 3.44-.98-1.24-4.35-5.47-8 3.76a14 14 0 0 1-.72 1.5l-.18.33 1.93 6.98-7.8 3.58-11.72-21.88a5.1 5.1 0 0 0-.94 5.72l3.06 6.5-3.62 1.66-3.06-6.46A9.1 9.1 0 0 1 34.1 82.1a3.4 3.4 0 0 1 1.9-2.54l23.2-10.89-2.2-4.88c2.1-.3 4.21-.6 6.34-.76a13 13 0 0 0 4.2-5.5q.15-.53.34-.52m2.42 8.2a1 1 0 0 0-1.06-.05l-2.63 1.5-.46.27h-.54c-.77 0-1.78.06-2.74.15l1.65 3.51L38.3 82.9l10.65 19.86 1.2-.57L49 97.65l-.19-.77.38-.69.56-1.02A10 10 0 0 0 51 90.34V86h4v4.71L63.13 87l.99 1.12 4.35 5.47 1.24-.58-2.19-6.67-.27-.81.4-.76 1.1-2.04a15 15 0 0 0 1.71-5.71l.3-3.17.1-1.15 1.06-.49 4.19-1.91a1.52 1.52 0 0 0-.21-2.84l-3.65-1.06-.3-.09-.27-.18zM43.03 21.17q-2.55.8-4.65 1.8C32.74 25.64 31 28.54 31 30.4c0 1.86 1.74 4.75 7.37 7.41C43.7 40.34 51.34 42 60 42s16.3-1.66 21.63-4.18c5.63-2.66 7.37-5.55 7.37-7.41s-1.74-4.77-7.38-7.43a36 36 0 0 0-4.65-1.8q.03.4.03.8l-.01.3C76.7 25.57 72.12 30 60.05 30 49.25 30 43.2 25.9 43 22.15v-.18q0-.4.03-.79M60 34a2 2 0 1 1 0 4 2 2 0 0 1 0-4m-22-6a2 2 0 1 1 0 4 2 2 0 0 1 0-4m44 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4M60.05 12c-7.96 0-13 5.13-13.05 9.92 0-.05.16.83 2.29 1.95C51.46 25.04 55.04 26 60.05 26c5.78 0 9.24-1.1 11.1-2.21 1.67-1 1.83-1.8 1.85-1.85l-.01-.42c-.3-4.69-5.24-9.52-12.94-9.52"/></svg>'
        },
        935218(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" width="56" height="56"><path fill="currentColor" d="M28.43 4.01a8 8 0 0 1 6.77 3.91c4.65 1.28 7.8 3.75 7.8 6.59v.2c-.11 2.08-1.93 3.96-4.79 5.29l16.8 33h-3.37L35.37 21.03c-2.17.62-4.69.97-7.37.97h-.77a26 26 0 0 1-7.79-1.34L4.32 53H1l15.7-33.56c-2.22-1.27-3.6-2.92-3.7-4.74v-.2c0-2.83 3.16-5.3 7.81-6.58C22.11 5.6 24.86 4 28.02 4zm.71 24.36a4.5 4.5 0 0 1 4.64.63h.03c2.3 0 4.19 1.86 4.19 4.16 0 1.6-.95 3.06-2.4 3.75l-.44.22-.2.93q-.26 1.26-.69 2.47l.4 4.73-5.04 2.23-1.84-1.95.62 2.46-5.77 3-5.57-8.34a2.4 2.4 0 0 0-.04 2.11l.92 1.98L15.23 48l-.92-1.97a5.4 5.4 0 0 1 1.33-6.34 2.9 2.9 0 0 1 1.61-2.61l7.53-3.65L23 30.11l5.18-1.32zm2.78 2.99a1.5 1.5 0 0 0-1.58-.24l-1.3.55-1.58.4.7 1.32.75 1.37-1.41.69-8.8 4.26 4.95 7.41 1.28-.65-.8-3.27 3.86-1.81 2.36 2.5 1.15-.5-.27-3.27.12-.32q.44-1.14.68-2.34l.34-1.67.16-.73.67-.32 1.11-.53a1.16 1.16 0 0 0-.5-2.21h-1.14zm4.05-20.04C35.7 12.94 33.5 15 28.02 15h-.47c-4.57-.12-7.22-1.94-7.52-3.68q-.7.27-1.3.56c-2.39 1.2-2.73 2.3-2.73 2.63 0 .32.34 1.42 2.73 2.62C20.95 18.23 24.23 19 28 19c3.78 0 7.05-.77 9.27-1.87 2.39-1.2 2.73-2.3 2.73-2.62s-.34-1.43-2.74-2.63q-.6-.3-1.29-.56M28 16a1 1 0 1 1 0 2 1 1 0 0 1 0-2m-8-2a1 1 0 1 1 0 2 1 1 0 0 1 0-2m16 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2m-7.98-7c-3.02 0-4.83 1.95-5 3.71q.1.14.53.38c.8.46 2.27.91 4.47.91 2.57 0 3.95-.52 4.59-.92q.3-.2.38-.3C32.85 8.97 31.05 7 28.02 7"/></svg>'
        },
        972869(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17c.85 0 1.83-.63 2.66-2.12.15-.27.3-.57.42-.88h1.08c-.37 1-.85 1.85-1.4 2.51A8.02 8.02 0 0 0 15.24 14h1.23a9 9 0 0 1-14.96 0h1.23c.9 1.13 2.11 2 3.5 2.51A8.54 8.54 0 0 1 4.85 14h1.07c.13.31.27.6.42.88C7.17 16.37 8.14 17 9 17ZM6.34 3.12c-.15.27-.3.57-.42.88H4.84c.37-1 .85-1.85 1.4-2.51A8.02 8.02 0 0 0 2.76 4H1.52a9 9 0 0 1 14.96 0h-1.23c-.9-1.13-2.11-2-3.5-2.51A8.54 8.54 0 0 1 13.15 4h-1.07c-.13-.31-.27-.6-.42-.88C10.83 1.63 9.86 1 9 1c-.85 0-1.83.63-2.66 2.12Zm.41 8.4c-.65.67-1.76.98-2.86.98C1.63 12.5 0 10.97 0 9c0-1.96 1.6-3.5 3.76-3.5 1.18 0 2.12.37 2.79 1.02l-.81.8a2.76 2.76 0 0 0-1.98-.74C2.26 6.58 1.2 7.66 1.2 9c0 1.37 1.05 2.42 2.69 2.42.64 0 1.31-.12 1.72-.44v-1.5H3.8V8.43h2.95v3.1Zm5.25.98v-1.05H8.89c.13-.48.63-.83 1.13-1.18.14-.1.28-.19.41-.3 1-.72 1.5-1.3 1.5-2.4 0-1.37-1-2.07-2.13-2.07-1.3 0-2.3.9-2.3 2.22h1.06c.01-.73.55-1.17 1.23-1.17.67 0 1.08.43 1.08 1.04 0 .7-.44 1.09-1.14 1.6l-.4.3c-.9.64-1.83 1.3-1.83 2.62v.39H12Zm6-2.61c0 1.53-1.1 2.61-2.63 2.61a2.51 2.51 0 0 1-2.62-2.61V8.1c0-1.53 1.1-2.61 2.62-2.61A2.52 2.52 0 0 1 18 8.11V9.9Zm-4.13 0c0 1 .62 1.58 1.5 1.58.89 0 1.5-.59 1.5-1.58V8.1c0-.98-.61-1.58-1.5-1.58-.88 0-1.5.6-1.5 1.58V9.9Z"/></svg>'
        },
        122191(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M7.77 1.1a8.06 8.06 0 0 1 2.46 0c.42.9.85 2.13 1.17 3.53a8 8 0 0 1-4.8 0c.32-1.4.75-2.64 1.17-3.54Zm-1.21.28c-1.07.34-2.03.9-2.85 1.62a8 8 0 0 0 1.95 1.27c.25-1.08.57-2.07.9-2.89Zm-1.11 3.9A9 9 0 0 1 3 3.7a7.97 7.97 0 0 0 0 10.58 9 9 0 0 1 2.45-1.56c-.23-1.2-.37-2.47-.37-3.73 0-1.26.14-2.54.37-3.73Zm.21 8.45c-.71.33-1.37.76-1.95 1.27a7.99 7.99 0 0 0 2.85 1.62 20.9 20.9 0 0 1-.9-2.9Zm2.1 3.18c-.4-.9-.84-2.14-1.16-3.54a8 8 0 0 1 4.8 0c-.32 1.4-.75 2.64-1.17 3.54a8.06 8.06 0 0 1-2.46 0Zm3.68-.29A7.99 7.99 0 0 0 14.3 15a8.01 8.01 0 0 0-1.95-1.27 20.91 20.91 0 0 1-.9 2.89Zm1.11-3.9A9 9 0 0 1 15 14.3a7.97 7.97 0 0 0 0-10.58 9 9 0 0 1-2.45 1.56c.23 1.2.37 2.47.37 3.73 0 1.26-.14 2.54-.37 3.73Zm-.95-7.1a9 9 0 0 1-5.2 0C6.2 6.7 6.08 7.86 6.08 9c0 1.14.12 2.3.32 3.38a9 9 0 0 1 5.2 0c.2-1.08.32-2.24.32-3.38 0-1.14-.12-2.3-.32-3.38Zm.74-1.35A8 8 0 0 0 14.29 3a7.99 7.99 0 0 0-2.85-1.62c.33.82.65 1.81.9 2.9ZM9 0a9 9 0 1 0 0 18A9 9 0 0 0 9 0Z"/></svg>'
        },
        8860(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M5 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm6 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>'
        },
        790344(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M11.88 4.23a10.04 10.04 0 0 1 4.24 0h-.02c.4.75.76 1.69 1.05 2.77h1.04c-.23-.9-.5-1.7-.81-2.42A10 10 0 0 1 21.14 7h1.35A10.98 10.98 0 0 0 5.5 7h1.35a10 10 0 0 1 3.76-2.42c-.3.72-.58 1.53-.8 2.42h1.03c.29-1.08.65-2.02 1.05-2.76l-.02-.01ZM11.9 23.76c-.4-.74-.76-1.68-1.05-2.76H9.8c.23.9.5 1.7.81 2.42A10 10 0 0 1 6.86 21H5.5a10.98 10.98 0 0 0 16.98 0h-1.35a10 10 0 0 1-3.76 2.42c.3-.72.58-1.53.8-2.42h-1.03c-.29 1.08-.65 2.02-1.05 2.76l.02.01a10.04 10.04 0 0 1-4.24 0h.02ZM11 17.61c-.86.94-2.35 1.39-3.82 1.39-3 0-5.18-2.18-5.18-5 0-2.8 2.13-5 5.02-5 1.56 0 2.82.53 3.71 1.46l-1.08 1.13a3.55 3.55 0 0 0-2.63-1.05A3.37 3.37 0 0 0 3.59 14c0 1.96 1.4 3.46 3.58 3.46.86 0 1.75-.18 2.3-.63v-2.15H7.05v-1.5H11v4.43ZM18 19v-1.5h-4.15c.18-.69.84-1.18 1.5-1.68l.56-.42c1.32-1.04 2-1.88 2-3.45C17.91 10 16.58 9 15.06 9 13.34 9 12 10.27 12 12.17h1.42c.01-1.04.72-1.67 1.63-1.67.9 0 1.44.62 1.44 1.5 0 .99-.58 1.54-1.52 2.28l-.52.4c-1.2.93-2.45 1.89-2.45 3.77V19h6ZM22.5 19c2.05 0 3.5-1.54 3.5-3.73v-2.54C26 10.54 24.55 9 22.5 9S19 10.54 19 12.73v2.54c0 2.19 1.45 3.73 3.5 3.73Zm0-1.48c-1.18 0-2-.83-2-2.25v-2.54c0-1.4.82-2.25 2-2.25 1.18 0 2 .84 2 2.25v2.54c0 1.42-.82 2.25-2 2.25Z"/></svg>'
        },
        635994(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M11.88 4.23a10.04 10.04 0 0 1 4.24 0h-.02a16.57 16.57 0 0 1 1.57 5.24A12.6 12.6 0 0 1 14 10c-1.3 0-2.55-.19-3.67-.53.33-2.15.89-3.97 1.57-5.23l-.02-.01Zm-1.26.35a10.01 10.01 0 0 0-4.08 2.76 9.02 9.02 0 0 0 2.83 1.79c.28-1.75.71-3.3 1.25-4.55Zm-1.4 5.57c-1.27-.5-2.4-1.18-3.3-2.03a9.95 9.95 0 0 0 0 11.77c.92-.84 2.04-1.52 3.31-2.02a31.8 31.8 0 0 1 0-7.72Zm.16 8.74a9.58 9.58 0 0 0-2.83 1.78c1.1 1.22 2.5 2.18 4.07 2.75a19.14 19.14 0 0 1-1.24-4.53Zm2.5 4.88h.02a16.55 16.55 0 0 1-1.57-5.22 12.34 12.34 0 0 1 7.34 0 16.55 16.55 0 0 1-1.57 5.21l.02.01a10.04 10.04 0 0 1-4.24 0Zm5.5-.35a10.01 10.01 0 0 0 4.07-2.75 9.58 9.58 0 0 0-2.83-1.78c-.28 1.74-.7 3.29-1.24 4.53Zm1.39-5.55c1.27.5 2.4 1.18 3.31 2.02a9.96 9.96 0 0 0 0-11.77c-.9.85-2.03 1.54-3.3 2.03a31.81 31.81 0 0 1-.01 7.72Zm-.97-7.4a13.66 13.66 0 0 1-7.6 0 30.98 30.98 0 0 0 0 7.07 13.38 13.38 0 0 1 7.6 0 30.96 30.96 0 0 0 0-7.07Zm.83-1.34a9.02 9.02 0 0 0 2.83-1.8 10.01 10.01 0 0 0-4.08-2.75c.54 1.25.97 2.8 1.25 4.55ZM14 3a11 11 0 1 0 0 22 11 11 0 0 0 0-22Z"/></svg>'
        },
        631541(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M9 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm8 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm5 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg>'
        },
        810568(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M13.154 1.004A3 3 0 0 1 16 4v10a3 3 0 0 1-2.846 2.996L13 17H5a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3h8zM5 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm1.5 10a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3m5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3m-5 1a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m5 0a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m-5-5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3m5 0a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3m-5 1a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m5 0a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m.5-5a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H6a1 1 0 0 1-.995-.897L5 6V5a1 1 0 0 1 1-1zM6 6h6V5H6z"/></svg>'
        },
        608265(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M13.425 5.424 9.849 9l3.576 3.576-.849.848L9 9.848l-3.575 3.576-.849-.848L8.152 9 4.576 5.424l.849-.848L9 8.152l3.576-3.576z"/></svg>'
        },
        528761(e, t, r) {
            "use strict";
            r.d(t, {
                nanoid: () => o
            });
            let o = (e = 21) => crypto.getRandomValues(new Uint8Array(e)).reduce((e, t) => e += (t &= 63) < 36 ? t.toString(36) : t < 62 ? (t - 26).toString(36).toUpperCase() : t > 62 ? "-" : "_", "")
        }
    }
]);