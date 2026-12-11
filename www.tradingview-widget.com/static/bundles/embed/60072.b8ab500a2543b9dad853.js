"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [60072], {
        911053(t, s, e) {
            e.d(s, {
                BadRequestErrorResponse: () => i
            });
            var r = e(75987);
            class i extends r.ErrorResponse {
                constructor(t) {
                    super(t), this.name = "BadRequestError", t.error ? this.message = t.error : this.message = "unknown error"
                }
            }
        },
        75987(t, s, e) {
            e.d(s, {
                ErrorResponse: () => r
            });
            class r {
                getInfo() {
                    return {
                        name: this.name,
                        status: this._status,
                        statusText: this._statusText,
                        message: this.message
                    }
                }
                constructor(t) {
                    this._status = t.status, this._statusText = t.statusText || ""
                }
            }
        },
        368791(t, s, e) {
            e.d(s, {
                getRangedScanData: () => c,
                getScan2Data: () => m,
                getScanData: () => _
            });
            var r = e(76475),
                i = e(376652),
                n = e(203464),
                o = e(911053),
                h = e(75987);
            const l = "user does not have rights to watchlist";
            class a extends h.ErrorResponse {
                constructor(t) {
                    super(t), this.name = "WatchlistRightsError", t.error ? this.message = l : this.message = "unknown error"
                }
            }

            function u(t, s, e, h, u, c = {
                Accept: "application/json"
            }) {
                const _ = e.getMarkets(),
                    m = new URL((0, i.getBackendUrl)(_, h) + t);
                u && m.searchParams.append("label-product", u);
                const d = JSON.stringify(e.getParams());
                return (0, r.fetch)(m.toString(), {
                    signal: s,
                    method: "POST",
                    body: d,
                    credentials: "include",
                    headers: c
                }).then(t => {
                    if (400 === t.status) {
                        const {
                            status: s,
                            statusText: e
                        } = t;
                        return t.json().then(t => {
                            const r = t.error;
                            if (void 0 !== (i = r) && i.includes(l)) throw new a({
                                status: s,
                                statusText: e,
                                error: r
                            });
                            var i;
                            throw new o.BadRequestErrorResponse({
                                status: s,
                                statusText: e,
                                error: r
                            })
                        })
                    }
                    if (t.ok) return t.json().then(t => t);
                    throw new n.HttpErrorResponse(t)
                })
            }

            function c(t, s, e, r) {
                return u("scan", t, s, e, r, {
                    Accept: "application/vnd.tv.rangedSelection.v1+json"
                })
            }

            function _(t, s, e, r) {
                return u("scan", t, s, e, r)
            }

            function m(t, s, e, r) {
                return u("scan2", t, s, e, r)
            }
        },
        203464(t, s, e) {
            e.d(s, {
                HttpErrorResponse: () => i
            });
            var r = e(75987);
            class i extends r.ErrorResponse {
                constructor(t) {
                    super(t), this.name = "HttpErrorResponse", this._status >= 200 && this._status < 300 ? this.message = `Http failure during parsing for ${t.url||"(unknown url)"}` : this.message = `Http failure response for ${t.url||"(unknown url)"}: ${t.status} ${t.statusText}`
                }
            }
        },
        376652(t, s, e) {
            e.d(s, {
                getBackendUrl: () => n,
                getEnumOrderedRegistryUrl: () => l,
                getEnumRegistryUrl: () => h,
                getSymbolDataUrl: () => o
            });
            var r = e(227868),
                i = e(577411);

            function n(t, s) {
                const e = (0, i.getScreenerHost)();
                return s ? `${e}/${s}/` : 1 === t.length ? `${e}/${t[0]}/` : `${e}/global/`
            }

            function o(t, s, e, r, n) {
                const o = (0, i.getScreenerHost)(),
                    h = {
                        symbol: t,
                        fields: s
                    };
                r && (h.no_404 = "true"), n && (h.price_conversion = "disabled"), e && (h["label-product"] = e);
                const l = new URL(`${o}/symbol`);
                return Object.keys(h).forEach(t => {
                    l.searchParams.append(t, h[t])
                }), l.toString()
            }

            function h(t, s) {
                return `${(0,i.getScreenerHost)()}/enum?id=${t}&lang=${s||(0,r.getEnvValue)("language")||"en"}`
            }

            function l(t, s) {
                return `${(0,i.getScreenerHost)()}/enum/ordered?id=${t}&lang=${s||(0,r.getEnvValue)("language")||"en"}`
            }
        },
        577411(t, s, e) {
            e.d(s, {
                getScreenerHost: () => i
            });
            var r = e(227868);

            function i() {
                return (0, r.getEnvValue)("SCREENER_HOST") || "https://scanner.tradingview.com"
            }
        },
        456954(t, s, e) {
            e.d(s, {
                ColumnsCollection: () => r
            });
            class r {
                setState(t) {
                    return this._columns.clear(),
                        t.forEach(this._columns.add, this._columns), this
                }
                addColumn(t) {
                    return this._columns.add(t), this
                }
                deleteColumn(t) {
                    return this._columns.delete(t), this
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
        387703(t, s, e) {
            e.d(s, {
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
                setState(t) {
                    return this._rewriteFilterSet(this._filters, t), this
                }
                resetState() {
                    return this._filters.clear(), this
                }
                addCondition(t) {
                    const s = Array.isArray(t) ? t : [t];
                    for (const t of s) this._filters.add(t);
                    return this
                }
                deleteCondition(t) {
                    return this._filters.delete(t), this
                }
                _rewriteFilterSet(t, s) {
                    t.clear(), s.forEach(t.add, t)
                }
                constructor() {
                    this._filters = new Set
                }
            }
        },
        592206(t, s, e) {
            e.d(s, {
                Filter2: () => r
            });
            class r {
                resetFilter() {
                    return this._filter = void 0, this
                }
                getState() {
                    return this._filter ? JSON.parse(JSON.stringify(this._filter)) : void 0
                }
                setState(t) {
                    return this._filter = t, this
                }
                addFilter2(t) {
                    const s = this.getState();
                    if (!s) return this.setState({
                        operator: t.operator,
                        operands: t.operands
                    }), this;
                    const {
                        operator: e,
                        operands: r
                    } = s;
                    return this.setState({
                        operator: e,
                        operands: [...r, ...t.operands]
                    }), this
                }
                constructor() {
                    this._filter = void 0
                }
            }
        },
        392772(t, s, e) {
            e.d(s, {
                Options: () => r
            });
            class r {
                setState(t) {
                    return this._options = t, this
                }
                restrictEod() {
                    return this._options.data_restrictions = "PREV_BAR", this
                }
                noEodRestriction() {
                    return delete this._options.data_restrictions, this
                }
                setLang(t) {
                    return this._options.lang = t, this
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
        594500(t, s, e) {
            e.d(s, {
                ScanPriceConversion: () => r
            });
            class r {
                setPriceConversion(t) {
                    return this._priceConversion = t, this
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
        997811(t, s, e) {
            e.d(s, {
                Range: () => r
            });
            class r {
                getState() {
                    return [...this._range]
                }
                setState(t) {
                    return this._range = t, this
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
        836110(t, s, e) {
            e.d(s, {
                ScanParamsManager: () => c
            });
            var r = e(387703),
                i = e(392772),
                n = e(594500),
                o = e(486567),
                h = e(456954),
                l = e(997811),
                a = e(619264),
                u = e(592206);
            class c {
                getParams() {
                    const t = this.getFilter2(),
                        s = t ? {
                            filter2: t
                        } : void 0,
                        e = this.getPreset(),
                        r = e ? {
                            preset: e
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
                        ...s
                    }
                }
                clone() {
                    const t = new c,
                        s = this.getParams();
                    return t.setParams(s), t
                }
                getFiltersCollectionClone() {
                    return this._filterCollection.clone()
                }
                setParams(t) {
                    const s = {
                        columns: () => this.setColumns(t.columns),
                        filter2: () => this.setFilter2(t.filter2),
                        filter: () => this.setFilters(t.filter),
                        filterOR: () => this.setFilterOR(t.filterOR),
                        ignore_unknown_fields: () => t.ignore_unknown_fields ? this.ignoreUnknownFields() : this.doNotIgnoreUnknownFields(),
                        markets: () => this.setMarkets(t.markets),
                        options: () => this.setOptions(t.options),
                        price_conversion: () => this.setPriceConversion(t.price_conversion),
                        range: () => this.setRange(t.range),
                        sort: () => this.setSort(t.sort),
                        symbols: () => this.setSymbols(t.symbols),
                        preset: () => this.setPreset(t.preset),
                        index_filters: () => this.setIndexFilters(t.index_filters)
                    };
                    for (const [e, r] of Object.entries(s)) t.hasOwnProperty(e) && void 0 !== t[e] && r();
                    return this
                }
                setFilters(t) {
                    return this._filterCollection.setState(t), this
                }
                addFilter(t) {
                    return this._filterCollection.addCondition(t), this
                }
                getFilters() {
                    return this._filterCollection.getState()
                }
                deleteFilter(t) {
                    return this._filterCollection.deleteCondition(t), this
                }
                resetFilters() {
                    return this._filterCollection.resetState(), this
                }
                isFiltersEmpty() {
                    return this._filterCollection.isEmpty()
                }
                setFilterOR(t) {
                    return this._filterCollectionOR.setState(t), this
                }
                addFilterOR(t) {
                    return this._filterCollectionOR.addCondition(t), this
                }
                getFilterOR() {
                    return this._filterCollectionOR.getState()
                }
                deleteFilterOR(t) {
                    return this._filterCollectionOR.deleteCondition(t), this
                }
                resetFilterOR() {
                    return this._filterCollectionOR.resetState(), this
                }
                isFilterOrEmpty() {
                    return this._filterCollectionOR.isEmpty()
                }
                setFilter2(t) {
                    return this._filter2 || (this._filter2 = new u.Filter2), this._filter2.setState(t), this
                }
                addFilter2(t) {
                    return this._filter2 || (this._filter2 = new u.Filter2), this._filter2.addFilter2(t), this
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
                setOptions(t) {
                    return this._options.setState(t), this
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
                setOptionsLang(t) {
                    return this._options.setLang(t), this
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
                setSymbols(t) {
                    return this._symbols.setState(t), this
                }
                resetSymbols() {
                    return this._symbols.resetState(), this
                }
                setTickers(t) {
                    return this._symbols.setTickers(t), this
                }
                resetTickers() {
                    return this._symbols.resetTickers(), this
                }
                setSymbolset(t) {
                    return this._symbols.setSymbolset(t), this
                }
                resetSymbolset() {
                    return this._symbols.resetSymbolset(), this
                }
                setTypes(t) {
                    return this._symbols.setTypes(t), this
                }
                resetTypes() {
                    return this._symbols.resetTypes(), this
                }
                setGroups(t) {
                    return this._symbols.setGroups(t), this
                }
                isSymbolsEmpty() {
                    return this._symbols.isEmpty()
                }
                getColumns() {
                    return this._columns.getState()
                }
                addColumns(t) {
                    const s = Array.isArray(t) ? t : [t];
                    for (const t of s) this._columns.addColumn(t);
                    return this
                }
                setColumns(t) {
                    return this._columns.setState(t), this
                }
                resetColumns() {
                    return this._columns.resetState(), this
                }
                deleteColumn(t) {
                    return this._columns.deleteColumn(t), this
                }
                isColumnsEmpty() {
                    return this._columns.isEmpty()
                }
                setRange(t) {
                    return this._range.setState(t), this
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
                setSort(t) {
                    return this._sort.setState(t), this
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
                sortBy(t) {
                    return this._sort.sortBy(t), this
                }
                isSortEmpty() {
                    return this._sort.isEmpty()
                }
                setPriceConversion(t) {
                    return this._priceConversion.setPriceConversion(t), this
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
                setPreset(t) {
                    return this._preset = t, this
                }
                getPreset() {
                    return this._preset
                }
                resetPreset() {
                    return delete this._preset, this
                }
                setIndexFilters(t) {
                    return this._indexFilters = t, this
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
                setMarkets(t) {
                    return this._markets = [...t], this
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
                setWatchlist(t) {
                    return this.setSymbols({ ...this.getSymbols(),
                        watchlist: t
                    }), this
                }
                resetWatchlist() {
                    return this._symbols.resetWatchlist(), this
                }
                resetParams() {
                    return this._filter2 = void 0, this.doNotIgnoreUnknownFields(), this.resetColumns(), this.resetFilters(), this.resetFilterOR(), this.resetOptions(), this.resetPriceConversion(), this.resetRange(), this.resetSymbols(), this.resetIndexFilters(), this.resetWatchlist(), this
                }
                constructor() {
                    this._filterCollection = new r.FilterCollection, this._filterCollectionOR = new r.FilterCollection, this._columns = new h.ColumnsCollection, this._ignoreUnknownFields = !1, this._options = new i.Options, this._priceConversion = new n.ScanPriceConversion, this._range = new l.Range, this._sort = new a.Sort, this._symbols = new o.Symbols, this._markets = []
                }
            }
        },
        619264(t, s, e) {
            e.d(s, {
                Sort: () => r
            });
            class r {
                setState(t) {
                    return this._sort = t, this
                }
                getState() {
                    return { ...this._sort
                    }
                }
                sortBy(t) {
                    return this._sort.sortBy = t, this._sort.sortOrder || this.sortDesc(), this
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
        486567(t, s, e) {
            e.d(s, {
                Symbols: () => r
            });
            class r {
                setState(t) {
                    return this._symbols = t, this
                }
                getState() {
                    const t = this._symbols.query ? {
                            query: { ...this._symbols.query
                            }
                        } : {},
                        s = this._symbols.tickers ? {
                            tickers: [...this._symbols.tickers]
                        } : [],
                        e = this._symbols.groups ? {
                            groups: this._symbols.groups.map(t => ({
                                type: t.type,
                                values: [...t.values]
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
                    return { ...t,
                        ...s,
                        ...e,
                        ...r,
                        ...void 0 === this._symbols.black_list_symbols ? {} : {
                            black_list_symbols: this._symbols.black_list_symbols
                        },
                        ...i
                    }
                }
                setTickers(t) {
                    return this._symbols.tickers = t, this
                }
                resetTickers() {
                    return this._symbols.tickers = [], this
                }
                setTypes(t) {
                    return this._symbols = { ...this._symbols,
                        query: { ...this._symbols.query,
                            types: t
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
                setGroups(t) {
                    return this._symbols.groups = t, this
                }
                resetGroups() {
                    return delete this._symbols.groups, this
                }
                setSymbolset(t) {
                    return this._symbols.symbolset = t, this
                }
                resetSymbolset() {
                    return this._symbols.symbolset = [], this
                }
                resetWatchlist() {
                    const {
                        watchlist: t,
                        ...s
                    } = this._symbols;
                    return this._symbols = s, this
                }
                isEmpty() {
                    return 0 === Object.values(this._symbols).length
                }
                constructor() {
                    this._symbols = {}
                }
            }
        }
    }
]);