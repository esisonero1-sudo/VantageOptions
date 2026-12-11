(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [24798], {
        324798(e, a, t) {
            "use strict";
            t.r(a), t.d(a, {
                getToolSet: () => ee
            });
            var o = t(762304),
                r = t(413274),
                n = t(779474),
                i = t(799902),
                s = t(93738),
                l = t(321436),
                c = t(805712),
                d = t(375349),
                u = t(312306),
                h = t.n(u),
                m = t(785108),
                g = t.n(m);
            const p = (0, c.hotKeySerialize)({
                keys: [(0, d.humanReadableModifiers)(d.Modifiers.Alt, !1), "A"],
                text: "{0} + {1}"
            });

            function b(e) {
                const {
                    isAiCreationEnabled: a,
                    ...o
                } = e;
                return (0, r.jsx)(l.ToolbarCollapsibleButton, { ...o,
                    icon: a ? g() : h(),
                    text: s.t(null, void 0, t(161735)),
                    tooltip: s.t(null, {
                        context: "toolbar_alert_tooltip"
                    }, t(486361)),
                    isOpened: e.isOpened,
                    "data-tooltip-hotkey": p
                })
            }

            function w() {
                (0, i.showGoToTradingViewReferralDialog)({
                    feature: "alerts"
                })
            }

            function v(e) {
                return (0, r.jsx)(b, { ...e,
                    onClick: w
                })
            }
            var _ = t(755382);

            function f() {
                (0, i.showGoToTradingViewReferralDialog)({
                    feature: "saveload"
                })
            }

            function y(e) {
                return (0, r.jsx)(_.ToolWidgetSaveLoadView, { ...e,
                    isAuthenticated: !1,
                    isProcessing: !1,
                    wasChanges: !0,
                    hideMenu: !0,
                    onSaveChart: f,
                    isNewView: (0, o.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus")
                })
            }
            var k = t(221896),
                x = t(624642),
                T = t(102793),
                C = t(914487),
                S = t.n(C),
                M = t(820619),
                B = t(880912),
                E = t(631548),
                P = t(261877),
                j = t(828912),
                A = t(713186),
                N = t(180255),
                D = t(153855);
            const F = {
                    "tablet-small-breakpoint": "(max-width: 440px)",
                    item: "item-obdykBNo",
                    shortcut: "shortcut-obdykBNo",
                    loading: "loading-obdykBNo",
                    icon: "icon-obdykBNo"
                },
                R = (0, E.mergeThemes)(M.DEFAULT_POPUP_MENU_ITEM_THEME, F);

            function z(e, a) {
                window.parent !== window && window.parent.postMessage({
                    name: e,
                    detail: a
                }, "*")
            }
            const L = (0, D.isFeatureEnabled)("telegram_mini_app_share_snapshot_use_fallback");

            function U(e) {
                const {
                    serverSnapshot: a,
                    clientSnapshot: o,
                    telegramShareDataProvider: i
                } = e, [l, c] = (0, n.useState)(!1), d = (0, j.useIsMounted)(), u = (0, n.useCallback)(async () => {
                    const {
                        symbolName: e,
                        interval: a,
                        quotes: t
                    } = i.getActiveChartData();
                    if (!t) throw new Error("Quotes data missing for telegram message");
                    z("telegram-share-last-price", {
                        currency: t.currencyCode || "",
                        symbolName: e,
                        lastPrice: t.lastPrice,
                        lastPriceTime: t.lastPriceTime,
                        symbol: t.primaryName ? ? e,
                        interval: a || "1"
                    })
                }, [i]), h = (0, n.useCallback)(async () => {
                    try {
                        const e = await new Promise(e => {
                            try {
                                const a = document.createElement("canvas");
                                if (a.width = 1, a.height = 1, !a.toBlob) return void e(!1);
                                a.toBlob(a => {
                                    e(Boolean(a && "image/jpeg" === a.type))
                                }, "image/jpeg")
                            } catch {
                                e(!1)
                            }
                        });
                        if (L || !e) {
                            return z("telegram-share-snapshot", await a()), !0
                        }
                        const t = i.getActiveChartData().symbolName,
                            r = await o(),
                            n = (0, D.isFeatureEnabled)("telegram_mini_app_reduce_snapshot_quality") ? .3 : .8,
                            s = await async function(e, a = .8) {
                                return new Promise((t, o) => {
                                    e.toBlob(e => {
                                        if (null === e) return void o(new Error("Failed to create Blob"));
                                        const a = new FileReader;
                                        a.onloadend = async () => {
                                            try {
                                                const e = a.result;
                                                if ("string" != typeof e) throw new Error("Unexpected reader result");
                                                const o = e.split(",")[1];
                                                t(o)
                                            } catch (e) {
                                                o(e)
                                            }
                                        }, a.onerror = () => {
                                            o(new Error("Failed to read blob as data URL"))
                                        }, a.readAsDataURL(e)
                                    }, "image/jpeg", a)
                                })
                            }(r.canvas, n);
                        return z("telegram-share-snapshot-base64", {
                            content: s,
                            symbol: t
                        }), !0
                    } finally {
                        d.current && (c(!1), (0, B.globalCloseMenu)())
                    }
                }, [a, o, i]);
                return (0,
                    r.jsxs)(r.Fragment, {
                    children: [(0, r.jsx)(N.ToolWidgetMenuSummary, {
                        children: s.t(null, void 0, t(296457))
                    }), !(0, D.isFeatureEnabled)("telegram_mini_app_disable_share_snapshot") && (0, r.jsx)(A.AccessibleMenuItem, {
                        role: "row",
                        "data-name": "share-chart-image",
                        label: (0, r.jsx)(P.LabelWithLoader, {
                            isLoading: l,
                            children: s.t(null, void 0, t(870678))
                        }),
                        onClick: () => {
                            c(!0), h()
                        },
                        dontClosePopup: !0,
                        isDisabled: l,
                        shortcut: void 0,
                        className: S()(l && F.loading),
                        theme: R
                    }), !(0, D.isFeatureEnabled)("telegram_mini_app_disable_share_last_price") && (0, r.jsx)(A.AccessibleMenuItem, {
                        role: "row",
                        "data-name": "share-last-price",
                        label: s.t(null, void 0, t(540042)),
                        onClick: u,
                        shortcut: void 0,
                        theme: R
                    })]
                })
            }
            var I = t(790885),
                W = t(854975),
                O = t(712480),
                V = t(850423),
                q = t(897222);
            const G = (0, D.isFeatureEnabled)("telegram_mini_app_share_snapshot_use_fallback");

            function H(e) {
                const [a, t] = (0, n.useState)(!1), o = (0, j.useIsMounted)(), i = (0, n.useCallback)(async () => {
                    t(!0), G ? await e.serverSnapshot() : await e.clientSnapshot(), o.current && t(!1)
                }, [e.serverSnapshot, e.clientSnapshot]);
                return (0, r.jsx)(W.ToolWidgetButton, {
                    id: e.id,
                    className: e.className,
                    isDisabled: a,
                    onClick: i,
                    title: e.tooltip,
                    icon: e.icon
                })
            }
            var K = t(834188),
                Q = t(694805),
                J = t(858236),
                X = t.n(J);
            const Y = {
                telegramShareDataProvider: k.any.isRequired
            };
            const Z = (0, x.bindScreenshot)(function(e) {
                const {
                    telegramShareDataProvider: a
                } = (0, T.useRegistry)(Y);
                return (0, q.isOnMobileAppPage)("any") ? (0, r.jsx)(H, { ...e,
                    icon: X()
                }) : (0, r.jsx)(I.ToolbarMenuButton, {
                    content: (0, r.jsx)(W.ToolWidgetButton, {
                        tag: "div",
                        id: e.id,
                        className: e.className,
                        icon: X()
                    }),
                    drawerPosition: O.DrawerPosition.Bottom,
                    drawerBreakpoint: V.DialogBreakpoints.TabletSmall,
                    arrow: !1,
                    onClick: function() {
                        (0, K.trackButtonClick)(Q.ToolbarClickArea.TopToolbar, Q.ToolbarClickButton.TelegramShare)
                    },
                    tooltip: e.tooltip,
                    menuRole: "grid",
                    children: (0, r.jsx)(U, { ...e,
                        telegramShareDataProvider: a
                    })
                })
            });
            var $ = t(960664);

            function ee() {
                return { ...(0, $.getBaseToolSet)(),
                    AlertReferral: (0, o.isFeaturesetEnabled)("header_fake_features_buttons") ? v : void 0,
                    SaveLoadReferral: (0, o.isFeaturesetEnabled)("header_fake_features_buttons") ? y : void 0,
                    TelegramShare: (0, o.isFeaturesetEnabled)("header_telegram_share") ? Z : void 0
                }
            }
        },
        858236(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M21 8.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm1 0a3.5 3.5 0 0 1-6.21 2.21l-4.06 2.44a3.49 3.49 0 0 1 0 2.7l4.06 2.44a3.5 3.5 0 1 1-.52.86l-4.06-2.44a3.5 3.5 0 1 1 0-4.42l4.06-2.44A3.49 3.49 0 0 1 18.5 5 3.5 3.5 0 0 1 22 8.5zm-1 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM8.5 17a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/></svg>'
        },
        785108(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" d="M19.215 15.2a.304.304 0 0 1 .57 0l.6 1.617c.308.833.965 1.49 1.798 1.798l1.618.6a.304.304 0 0 1 0 .57l-1.618.6-.155.061c-.76.33-1.354.956-1.643 1.737l-.51 1.373-.09.245a.304.304 0 0 1-.549.047l-.021-.047-.091-.245-.509-1.373a3.04 3.04 0 0 0-1.643-1.737l-.155-.061-1.618-.6a.304.304 0 0 1 0-.57l1.618-.6a3.04 3.04 0 0 0 1.798-1.798zM14.463 5.011A9 9 0 0 1 23 14h-1a8 8 0 1 0-8 8v1l-.463-.012A9 9 0 0 1 14 5zM19.5 17.298a4.04 4.04 0 0 1-2.202 2.202 4.04 4.04 0 0 1 2.202 2.201 4.04 4.04 0 0 1 2.201-2.201 4.04 4.04 0 0 1-2.201-2.202M15 15.002h-4v-1h3v-5h1zM8.643 3.68 3.734 8.997l-.367-.339L3 8.32l4.91-5.317zm16.355 4.64-.368.338-.367.34L19.36 3.68l.735-.678z"/></svg>'
        }
    }
]);