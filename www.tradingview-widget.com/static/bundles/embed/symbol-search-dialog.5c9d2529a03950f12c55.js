(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [68481], {
        914505(e, t, o) {
            "use strict";
            o.d(t, {
                dialogLocks: () => i
            });
            const i = (0, o(537502).createSoftLocks)()
        },
        537502(e, t, o) {
            "use strict";

            function i() {
                const e = new Map;
                return {
                    acquire(t, o) {
                        if (e.has(t)) return null;
                        const i = {
                            key: t,
                            value: o,
                            release() {
                                e.get(t) === i && e.delete(t)
                            }
                        };
                        return e.set(t, i), i
                    },
                    isLocked: t => e.has(t),
                    peek: t => e.get(t) ? .value
                }
            }
            o.d(t, {
                createSoftLocks: () => i
            })
        },
        559038(e, t, o) {
            "use strict";
            o.d(t, {
                CHANGE_INTERVAL_DIALOG_ID: () => i
            });
            const i = "chart.changeInterval"
        },
        252079(e, t, o) {
            "use strict";
            o.d(t, {
                WATCHLIST_WIDGET_ID: () => i
            });
            const i = "watchlist-widget"
        },
        61335(e, t, o) {
            "use strict";
            o.d(t, {
                trackChangeSymbol: () => s
            });
            var i = o(153855),
                a = o(25085);
            async function s(e, t) {
                (0, i.isFeatureEnabled)("disable_snowplow_platform_events") || (await (0, a.getTracker)()) ? .trackSelfDesc("iglu:com.tradingview/change_symbol/jsonschema/1-0-0", {
                    symbol: e,
                    source: t
                })
            }
        },
        629037(e, t, o) {
            "use strict";
            o.d(t, {
                REGWALL_WATCH_LIST: () => i
            });
            const i = (0, o(39883).createRegwallDescriptor)("watchList")
        },
        385601(e, t, o) {
            "use strict";
            o.d(t, {
                SymbolSearchWatchlistContext: () => i
            });
            const i = o(779474).createContext(null)
        },
        104870(e, t, o) {
            "use strict";
            o.d(t, {
                Components: () => R
            });
            var i = o(413274),
                a = o(779474),
                s = o(826408),
                l = o(782184),
                n = o(385601),
                r = function(e) {
                    return e[e.Add = 0] = "Add", e[e.Remove = 1] = "Remove", e
                }({}),
                c = o(769065),
                d = o(93738),
                u = o(591061),
                h = o(263570),
                m = o.n(h),
                S = o(24454),
                g = o.n(S);

            function b(e) {
                const {
                    isSelected: t,
                    selectedAction: a,
                    existInWatchlist: s,
                    addToWatchlist: l,
                    removeFromWatchlist: n
                } = e;
                return s ? (0, i.jsx)(u.ActionButton, {
                    icon: m(),
                    isFocused: t && a === r.Remove,
                    onClick: n,
                    title: d.t(null, {
                        context: "symbol_search_watchlist_action"
                    }, o(806555))
                }) : (0, i.jsx)(u.ActionButton, {
                    icon: g(),
                    isFocused: t && a === r.Add,
                    onClick: l,
                    title: d.t(null, {
                        context: "symbol_search_watchlist_action"
                    }, o(468402))
                })
            }
            var f = o(756067),
                y = o(375349),
                p = o(117746),
                v = o(252079),
                I = o(644996),
                D = o(629037);
            var C = o(914487),
                _ = o.n(C),
                k = o(467457),
                A = o(906810),
                w = o(653868);
            const W = "dialog-vA8AYCb3",
                T = "tabletDialog-vA8AYCb3",
                L = "desktopDialog-vA8AYCb3";
            const R = {
                SymbolSearchWatchlistDialogContentItem: function(e) {
                    const {
                        addToWatchlist: t,
                        removeFromWatchlist: o,
                        existInWatchlist: d,
                        isSelected: u,
                        fullSymbolName: h,
                        ...m
                    } = e, {
                        onClose: S,
                        searchRef: g,
                        searchSpreads: C
                    } = (0, c.useSymbolSearchDialogSlotContext)(), {
                        selectedAction: _,
                        setSelectedAction: k,
                        isSpreadOrMultipleMode: A,
                        addAfter: w,
                        clearTargetSymbol: W,
                        highlighted: T,
                        highlight: L
                    } = (0, s.ensureNotNull)((0, a.useContext)(n.SymbolSearchWatchlistContext)), R = A(C, g);
                    return (0, a.useLayoutEffect)(() => {
                        u && k(void 0 !== d ? d ? r.Remove : r.Add : null)
                    }, [u, d]), (0, i.jsx)(l.SymbolSearchDialogContentItem, { ...m,
                        fullSymbolName: h,
                        onClick: R ? e.onClick : function(o) {
                            if (void 0 === h) return;
                            if (void 0 === d) return void(0, s.ensureDefined)(e.onClick)(o);
                            d ? (O(), x("watchlist remove click", o), w === h && W()) : ((0, I.runOrSignInWithWall)(D.REGWALL_WATCH_LIST, () => {
                                t(v.WATCHLIST_WIDGET_ID, [h], w), e.id && L(e.id)
                            }, {
                                source: "add symbol to watchlist"
                            }, {
                                skipOnWidget: !0
                            }), x("watchlist add click", o));
                            E(o)
                        },
                        isHighlighted: T === e.id,
                        isSelected: u,
                        actions: void 0 === d || R ? void 0 : (0, i.jsx)(b, {
                            isSelected: u,
                            selectedAction: _,
                            existInWatchlist: d,
                            addToWatchlist: function(o) {
                                if (o.stopPropagation(), void 0 === h) return;
                                (0, I.runOrSignInWithWall)(D.REGWALL_WATCH_LIST, () => {
                                    t(v.WATCHLIST_WIDGET_ID, [h], w), e.id && L(e.id)
                                }, {
                                    source: "add symbol to watchlist"
                                }, {
                                    skipOnWidget: !0
                                }), E(o), x("watchlist add button", o)
                            },
                            removeFromWatchlist: function(e) {
                                if (e.stopPropagation(), void 0 === h) return;
                                O(), E(e), x("watchlist remove button", e), w === h && W()
                            }
                        })
                    });

                    function E(e) {
                        e && (0, y.modifiersFromEvent)(e) === y.Modifiers.Shift ? S() : f.mobiletouch || g.current ? .select()
                    }

                    function x(e, t) {
                        let o = e;
                        t && (0, y.modifiersFromEvent)(t) === y.Modifiers.Shift && (o += " shift"), (0, p.trackEvent)("GUI", "SS", o)
                    }

                    function O() {
                        void 0 !== h && o(v.WATCHLIST_WIDGET_ID, [h], void 0, !0)
                    }
                },
                SymbolSearchWatchlistDialog: function(e) {
                    const {
                        addToWatchlist: t,
                        removeFromWatchlist: o,
                        ...l
                    } = e, {
                        feedItems: d,
                        searchRef: u,
                        searchSpreads: h,
                        selectedIndex: m,
                        onSubmit: S,
                        openedItems: g,
                        setSelectedIndex: b,
                        onClose: f,
                        isMobile: p,
                        isTablet: C,
                        mode: R,
                        setMode: E,
                        symbolSearchState: x,
                        toggleExpand: O
                    } = (0, c.useSymbolSearchDialogSlotContext)(), {
                        selectedAction: F,
                        isSpreadOrMultipleMode: M,
                        addAfter: N,
                        clearTargetSymbol: G,
                        highlight: P
                    } = (0, s.ensureNotNull)((0, a.useContext)(n.SymbolSearchWatchlistContext)), H = d[m], V = R === A.SymbolSearchDialogMode.Exchange;
                    return (0, i.jsx)(k.SymbolSearchAdaptiveDialog, { ...l,
                        className: _()(W, !p && (C ? T : L)),
                        dataName: "watchlist-symbol-search-dialog",
                        onKeyDown: function(e) {
                            if (e.target && e.target !== u.current) return;
                            const t = (0, y.hashFromEvent)(e);
                            switch (t) {
                                case 13:
                                    return M(h, u) ? void S(!0) : (H ? B(!1) : S(!1), void u.current ? .select());
                                case 13 + y.Modifiers.Shift:
                                    return M(h, u) ? void S(!0) : void(H ? B(!0) : S(!0));
                                case 27:
                                    return e.preventDefault(), V ? void E(A.SymbolSearchDialogMode.SymbolSearch) : void f()
                            }
                            switch ((0, w.mapKeyCodeToDirection)(t)) {
                                case w.NavigationDirection.BlockPrev:
                                    if (e.preventDefault(), 0 === m || x !== A.SymbolSearchState.Good) return;
                                    if (-1 === m) return void b(0);
                                    b(m - 1);
                                    break;
                                case w.NavigationDirection.BlockNext:
                                    if (e.preventDefault(), m === d.length - 1 || x !== A.SymbolSearchState.Good) return;
                                    b(m + 1);
                                    break;
                                case w.NavigationDirection.InlinePrev:
                                    if (!H) return;
                                    if (H.id && H.onExpandClick && g.has(H.id) && (F === r.Remove || F === r.Add)) return e.preventDefault(), void O(H.id);
                                    break;
                                case w.NavigationDirection.InlineNext:
                                    if (!H) return;
                                    if (H.id && H.onExpandClick && !g.has(H.id) && (F === r.Remove || F === r.Add)) return e.preventDefault(), void O(H.id)
                            }
                        },
                        backdrop: !0,
                        draggable: !1
                    });

                    function B(e) {
                        if (!H || void 0 === H.fullSymbolName) return;
                        const {
                            fullSymbolName: i
                        } = H;
                        switch (F) {
                            case r.Add:
                                (0, I.runOrSignInWithWall)(D.REGWALL_WATCH_LIST, () => {
                                    t(v.WATCHLIST_WIDGET_ID, [i], N), H.id && P(H.id)
                                }, {
                                    source: "add symbol to watchlist"
                                }, {
                                    skipOnWidget: !0
                                });
                                break;
                            case r.Remove:
                                o(v.WATCHLIST_WIDGET_ID, [i]), N === i && G()
                        }
                        e && f()
                    }
                }
            }
        },
        15151(e, t, o) {
            "use strict";
            o.d(t, {
                SYMBOL_SEARCH_DIALOG_ID: () => i
            });
            const i = "symbolSearch"
        },
        60139(e, t, o) {
            "use strict";
            o.r(t), o.d(t, {
                showDefaultSearchDialog: () => v,
                showWatchlistSearchDialog: () => I
            });
            var i = o(742986),
                a = o(756067),
                s = o(931485),
                l = o(189625),
                n = o(428453),
                r = o(906810),
                c = o(461165),
                d = o(762304),
                u = o(61335),
                h = o(25085),
                m = o(585470);
            var S = function(e) {
                return e.Click = "click", e.Enter = "enter", e.Empty = "empty_result", e
            }({});
            async function g(e) {
                const {
                    searchType: t,
                    searchResult: o = "",
                    inputValue: i = ""
                } = e;
                (await (0, h.getTracker)()) ? .trackSelfDesc("iglu:com.tradingview/search_toolbar/jsonschema/1-0-1", {
                    search_type: t,
                    search_input: i,
                    search_result: o,
                    params: b(e)
                })
            }

            function b(e) {
                const {
                    filterParams: t,
                    action: o,
                    numberInList: i,
                    target: a,
                    featuredSymbolName: s,
                    searchResult: l
                } = e, n = {
                    action: o
                };
                return void 0 !== a && (n.target = a), void 0 !== s && (n.show_featured_symbol = s, n.select_featured_symbol = s === l ? s : null), void 0 !== i && (n.selected_idx_object = i), t[m.FilterParam.ResultList] ? .length && (n.number_of_result_list = t[m.FilterParam.ResultList].length), Object.keys(t).forEach(e => {
                    e === m.FilterParam.ResultList ? t[e] ? .length && (n[e] = t[e]) : n[e] = t[e] ? t[e] : "All"
                }), JSON.stringify(n)
            }
            var f = o(117746),
                y = o(826408);
            const p = (0, o(897222).isPlatformMobile)();

            function v(e, t) {
                (0, n.showSymbolSearchItemsDialog)({ ...D(e),
                    defaultValue: e.defaultValue
                }, t)
            }

            function I(e, t) {
                const {
                    itemsDialog: o,
                    isOpenBlocked: i,
                    watchlistSearchComponents: s
                } = t;
                p && !(0, d.isFeaturesetEnabled)("widget") ? (0, n.showSymbolSearchItemsDialog)({ ...D(e),
                    initialMode: r.SymbolSearchDialogMode.Watchlist,
                    initialScreen: s.initialScreen,
                    searchInput: s.searchInput,
                    emptyState: s.emptyState,
                    fullscreen: !0,
                    dialogWidth: r.SymbolSearchDialogWidth.Fixed,
                    autofocus: !a.mobiletouch
                }, {
                    itemsDialog: o,
                    isOpenBlocked: i
                }) : v(e, {
                    itemsDialog: o,
                    isOpenBlocked: i
                })
            }

            function D(e) {
                const t = new c.WatchedValue({}),
                    o = (0, l.getSymbolSearchCompleteOverrideFunction)(),
                    {
                        defaultValue: a,
                        showSpreadActions: n,
                        source: r,
                        onSearchComplete: d,
                        trackResultsOptions: h,
                        setSymbol: m = (e, t) => i.linking.setSymbolAndLogInitiator(e.symbol, t),
                        searchType: b,
                        ...p
                    } = e;
                return { ...p,
                    showSpreadActions: n ? ? (0, s.canShowSpreadOperators)(),
                    onSymbolFiltersParamsChange: h ? .trackResults ? e => t.setValue(e) : void 0,
                    onSearchComplete: (e, i) => {
                        const s = i ? .symbolType;
                        o(e[0].symbol, e[0].result).then(e => {
                            m(e, "symbol search"), d ? .(e), (0, f.trackEvent)("New SS", "" === s ? "All" : (0, y.ensureDefined)(s), "Chart"), r && a !== e.symbol && (0, u.trackChangeSymbol)(e.symbol, r), !h ? .trackResults || i ? .isSpread || "options" === s && p.enableOptionsChain || g({ ...i,
                                filterParams: t.value(),
                                searchResult: e.symbol,
                                searchType: b,
                                action: i ? .isKeyboardEvent ? S.Enter : S.Click
                            })
                        })
                    },
                    onEmptyResults: h ? .trackResults ? function(e) {
                        g({
                            inputValue: e,
                            filterParams: t.value(),
                            searchType: (0, y.ensureDefined)(h).emptySearchType,
                            action: S.Empty
                        })
                    } : void 0
                }
            }
        },
        428453(e, t, o) {
            "use strict";
            o.d(t, {
                showSymbolSearchItemsDialog: () => u
            });
            var i = o(413274),
                a = (o(779474), o(128163)),
                s = o(559038),
                l = o(15151),
                n = o(906810),
                r = o(914505),
                c = o(63396),
                d = o(457239);

            function u(e, t) {
                const {
                    initialMode: o = n.SymbolSearchDialogMode.SymbolSearch,
                    autofocus: u = !0,
                    defaultValue: h,
                    showSpreadActions: m,
                    selectSearchOnInit: S,
                    onSearchComplete: g,
                    dialogTitle: b,
                    placeholder: f,
                    fullscreen: y,
                    initialScreen: p,
                    wrapper: v,
                    dialog: I,
                    contentItem: D,
                    onClose: C,
                    onOpen: _,
                    footer: k,
                    symbolTypes: A,
                    searchInput: w,
                    emptyState: W,
                    hideMarkedListFlag: T,
                    dialogWidth: L = n.SymbolSearchDialogWidth.Auto,
                    manager: R,
                    shouldReturnFocus: E,
                    onSymbolFiltersParamsChange: x,
                    onEmptyResults: O,
                    customSearchSymbols: F,
                    enableOptionsChain: M,
                    disableRecents: N,
                    disableTradingFilters: G,
                    accountFilter: P,
                    initialSymbolType: H,
                    overrideQueryParams: V,
                    hiddenFilterIds: B,
                    showRecents: j,
                    searchInitiationPoint: K,
                    selectedSymbolSettingsKey: Y,
                    filterValuesSettingsKey: q
                } = e;
                if (r.dialogLocks.isLocked(l.SYMBOL_SEARCH_DIALOG_ID) || r.dialogLocks.isLocked(s.CHANGE_INTERVAL_DIALOG_ID) || !0 === t.isOpenBlocked ? .()) return;
                const Q = document.createElement("div"),
                    z = (0, i.jsx)(a.SlotContext.Provider, {
                        value: R ? ? null,
                        children: (0, i.jsx)(c.SymbolSearchItemsDialog, {
                            deps: t.itemsDialog,
                            onClose: X,
                            initialMode: o,
                            defaultValue: h,
                            showSpreadActions: m,
                            hideMarkedListFlag: T,
                            selectSearchOnInit: S,
                            onSearchComplete: g,
                            dialogTitle: b,
                            placeholder: f,
                            fullscreen: y,
                            initialScreen: p,
                            wrapper: v,
                            dialog: I,
                            contentItem: D,
                            footer: k,
                            symbolTypes: A,
                            searchInput: w,
                            emptyState: W,
                            autofocus: u,
                            dialogWidth: L,
                            shouldReturnFocus: E,
                            onSymbolFiltersParamsChange: x,
                            onEmptyResults: O,
                            customSearchSymbols: F,
                            enableOptionsChain: M,
                            disableRecents: N,
                            disableTradingFilters: G,
                            accountFilter: P,
                            initialSymbolType: H,
                            overrideQueryParams: V,
                            hiddenFilterIds: B,
                            showRecents: j,
                            searchInitiationPoint: K,
                            selectedSymbolSettingsKey: Y,
                            filterValuesSettingsKey: q
                        })
                    }),
                    J = (0, d.createReactRoot)(z, Q),
                    U = r.dialogLocks.acquire(l.SYMBOL_SEARCH_DIALOG_ID);

                function X() {
                    J.unmount(), U ? .release(), C && C()
                }
                return _ && _(), {
                    close: X
                }
            }
        },
        931485(e, t, o) {
            "use strict";
            o.d(t, {
                canShowSpreadOperators: () => a
            });
            var i = o(862087);
            o(762304);

            function a() {
                let e = !1; {
                    const t = (0, i.embedWidgetCustomer)();
                    e = "cme" !== t && "bovespa" !== t
                }
                return e
            }
        },
        24454(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M14.5 13.5H23v1h-8.5V23h-1v-8.5H5v-1h8.5V5h1z"/></svg>'
        }
    }
]);