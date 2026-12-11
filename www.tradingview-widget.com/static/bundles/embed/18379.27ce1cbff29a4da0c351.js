"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [18379], {
        252451(E, _, S) {
            S.d(_, {
                getChartApi: () => O,
                getChartApiOrNull: () => C,
                setChartApi: () => N
            });
            var T = S(48580),
                R = S(675041);
            const A = (0, T.getLogger)("ChartApi");
            let I = null;

            function N(E, _) {
                null !== I && I.kind !== E && A.logWarn(`Chart API is already installed as "${I.kind}", replacing with "${E}"`), I = {
                    kind: E,
                    instance: _
                }
            }

            function O() {
                if (null === I) throw new Error("Chart API is not installed on this page. Use getChartApiOrNull() if the backend is optional here.");
                return I.instance
            }

            function C() {
                return null === I ? null : I.instance
            }

            function L(E) {
                return null !== I && I.kind === E ? I.instance : null
            }

            function P(E) {
                const _ = L(E);
                if (null === _) throw new Error(`Chart API "${E}" is not installed on this page` + (null === I ? "." : `; installed backend is "${I.kind}".`));
                return _
            }
            const e = {
                get: C,
                getSite: function() {
                    return P("site")
                },
                getLocal: function() {
                    return L("local")
                }
            };
            R.qaGlobals.provide("chartApi", e)
        },
        195539(E, _, S) {
            S.d(_, {
                isTicksEnabled: () => R
            });
            var T = S(525634);
            S(762304);

            function R() {
                return !(0, T.onWidget)()
            }
        },
        216113(E, _, S) {
            S.d(_, {
                STANDARD_SECONDS_MULTIPLIERS: () => T,
                STANDARD_TICKS_MULTIPLIERS: () => R
            });
            const T = [1, 5, 10, 15, 30, 45],
                R = [1, 10, 100, 1e3]
        },
        762304(E, _, S) {
            S.d(_, {
                isFeaturesetEnabled: () => T.enabled
            });
            var T = S(212254);
            "object" == typeof __initialDisabledFeaturesets && Array.isArray(__initialDisabledFeaturesets) && __initialDisabledFeaturesets.forEach(T.disable), "object" == typeof __initialEnabledFeaturesets && Array.isArray(__initialEnabledFeaturesets) && __initialEnabledFeaturesets.forEach(T.enable)
        },
        763736(E, _, S) {
            S.d(_, {
                LogoSize: () => A.LogoSize,
                getLogoUrlResolver: () => N
            });
            var T = S(552173),
                R = S(545049),
                A = S(511062);
            let I;

            function N() {
                if (!I) {
                    const E = (0, T.getInitDataField)("settings");
                    I = new R.LogoUrlResolver(E ? .S3_LOGO_SERVICE_BASE_URL ? ? "")
                }
                return I
            }
        },
        897222(E, _, S) {
            S.d(_, {
                isOnMobileAppPage: () => R
            });
            var T = S(166090);

            function R(E, _ = !1) {
                const {
                    searchParams: S
                } = new URL(String(location));
                let R = "true" === S.get("mobileapp_new"),
                    A = "true" === S.get("mobileapp");
                if (!_) {
                    const E = T.get("tv_app") || "";
                    R || = ["android", "android_nps"].includes(E), A || = "ios" === E
                }
                return !("new" !== E && "any" !== E || !R) || !("new" === E || !A)
            }
        },
        226212(E, _, S) {
            S.d(_, {
                ProductType: () => T
            });
            var T = function(E) {
                return E[E.ProPlan = 1] = "ProPlan", E[E.NewsFeed = 3] = "NewsFeed", E[E.Exchange = 4] = "Exchange", E[E.Connection = 6] = "Connection", E[E.Coins = 8] = "Coins", E[E.ScriptPackage = 9] = "ScriptPackage", E[E.AIAddon = 10] = "AIAddon", E[E.Addon = 11] = "Addon", E
            }({})
        },
        25085(E, _, S) {
            async function T() {
                const {
                    getUnboundTrackerInstance: E
                } = await Promise.all([S.e(21165), S.e(66399)]).then(S.bind(S, 913608));
                return E()
            }
            S.d(_, {
                getUnboundTracker: () => T
            })
        },
        173067(E, _, S) {
            S.d(_, {
                ProductFeatures: () => T
            });
            var T = function(E) {
                return E.DISABLE_ON_TRIAL = "disable_on_trial", E.CUSTOM_INTERVALS = "CUSTOM_INTERVALS", E.CHART_STORAGE = "CHART_STORAGE", E.MULTIPLE_CHARTS = "MULTIPLE_CHARTS", E.MULTIPLE_WATCHLISTS = "MULTIPLE_WATCHLISTS", E.IMPORT_WATCHLISTS = "IMPORT_WATCHLISTS", E.EXPORT_WATCHLISTS = "EXPORT_WATCHLISTS", E.WATCHLIST_SYMBOLS = "WATCHLIST_SYMBOLS", E.INDICATORS_ON_CHART = "INDICATORS_ON_CHART", E.STUDY_ON_STUDY = "STUDY_ON_STUDY",
                    E.TICK_BY_TICK_PUSH_DATA = "TICK_BY_TICK_PUSH_DATA", E.SERVER_SIDE_ALERTS = "SERVER_SIDE_ALERTS", E.SERVER_SIDE_ALERTS_TECHNICAL = "SERVER_SIDE_ALERTS_TECHNICAL", E.SERVER_SIDE_ALERTS_WATCHLIST = "SERVER_SIDE_ALERTS_WATCHLIST", E.ALERTS_MULTICONDITIONS = "ALERTS_MULTICONDITIONS", E.ALERTS_ON_EARNINGS = "ALERTS_ON_EARNINGS", E.ALERTS_ON_FUNDAMENTAL_METRICS = "ALERTS_ON_FUNDAMENTAL_METRICS", E.PUBLISH_INVITE_ONLY_SCRIPTS = "PUBLISH_INVITE_ONLY_SCRIPTS", E.PUBLISH_PROTECTED_SCRIPTS = "PUBLISH_PROTECTED_SCRIPTS", E.IO_SCRIPTS = "IO_SCRIPTS", E.PRIVATE_IO_SCRIPTS = "PRIVATE_IO_SCRIPTS", E.SCREENER_AUTO_REFRESH = "SCREENER_AUTO_REFRESH", E.SCREENER_NEW_AUTO_REFRESH = "SCREENER_NEW_AUTO_REFRESH", E.SCREENER_INTERVALS = "SCREENER_INTERVALS", E.SCREENER_NEW_EXPORT_CSV_DATA = "SCREENER_NEW_EXPORT_CSV_DATA", E.SCREENER_NEW_SHOW_RESTRICTED_DATA = "SCREENER_NEW_SHOW_RESTRICTED_DATA", E.SCREENER_CHART_INDICATORS = "SCREENER_CHART_INDICATORS", E.SCREENER_AI_FILTER = "SCREENER_AI_FILTER", E.SCREENER_ADD_NEW_COLUMN = "SCREENER_ADD_NEW_COLUMN", E.SCREENER_SCREEN_OWNER_EMPTY_STATE = "SCREENER_SCREEN_OWNER_EMPTY_STATE", E.SCREENER_SHARED_SCREEN = "SCREENER_SHARED_SCREEN", E.SCREENER_CUSTOM_CHART_VIEW_GRID = "SCREENER_CUSTOM_CHART_VIEW_GRID", E.SCREENER_SIMULTANEOUS_FILTERS = "SCREENER_SIMULTANEOUS_FILTERS", E.SCREENER_CHART_VIEW_PERIOD_CHANGE = "SCREENER_CHART_VIEW_PERIOD_CHANGE", E.SCREENER_WATCHLIST_FILTER = "SCREENER_WATCHLIST_FILTER", E.SCREENER_CONDITION_MANUAL_SETUP = "SCREENER_CONDITION_MANUAL_SETUP", E.SCREENER_SAVED_SCREEN_LIMIT = "SCREENER_SAVED_SCREEN_LIMIT", E.SCREENER_FULL_DATA_SET = "SCREENER_FULL_DATA_SET", E.SCREENER_HEATMAP_VIEW_COLOR_DEPTH = "SCREENER_HEATMAP_VIEW_COLOR_DEPTH", E.SCREENER_FAVORITE_SCREENS = "SCREENER_FAVORITE_SCREENS", E.PINE_SCREENER = "PINE_SCREENER", E.PINE_SCREENER_SCANS = "PINE_SCREENER_SCANS", E.SAVED_PINE_SCRIPTS = "SAVED_PINE_SCRIPTS", E.SIMULTANEOUS_CONNECTIONS = "SIMULTANEOUS_CONNECTIONS", E.BACKEND_CONNECTIONS = "BACKEND_CONNECTIONS", E.STUDY_TEMPLATES = "STUDY_TEMPLATES", E.CAN_EDIT_PUBLIC_CHATS = "CAN_EDIT_PUBLIC_CHATS", E.NO_SPONSORED_ADS = "NO_SPONSORED_ADS", E.IDC_AVAILABLE_DELAY = "IDC_AVAILABLE_DELAY", E.STATUS = "STATUS", E.ALERTS_NO_EXPIRATION = "ALERTS_NO_EXPIRATION", E.MULTIFLAGGED_SYMBOLS_LISTS = "MULTIFLAGGED_SYMBOLS_LISTS", E.BAR_REPLAY_INTRADAY = "BAR_REPLAY_INTRADAY", E.BAR_REPLAY_1S = "BAR_REPLAY_1S", E.BAR_REPLAY_1T = "BAR_REPLAY_1T", E.TV_VOLUMEBYPRICE = "TV_VOLUMEBYPRICE", E.TV_OPTIONSTUDIES = "TV_OPTIONSTUDIES", E.ALERTS_WEBHOOK = "ALERTS_WEBHOOK", E.MARKET_DATA_LIMITS = "MARKET_DATA_LIMITS", E.DEEP_FUNDAMENTALS_HISTORY = "DEEP_FUNDAMENTALS_HISTORY", E.FINANCIALS_DOCUMENTS_SUMMARY = "FINANCIALS_DOCUMENTS_SUMMARY", E.EXPORT_CHART_DATA = "EXPORT_CHART_DATA", E.EXPORT_FINANCIALS_DATA = "EXPORT_FINANCIALS_DATA", E.ALERTS_ON_SECONDS = "ALERTS_ON_SECONDS", E.ALERTS_AI_CREATION = "ALERTS_AI_CREATION", E.PERMANENT_STREAM_RECORDS = "PERMANENT_STREAM_RECORDS", E.IDEA_SOCIAL_LINKS = "IDEA_SOCIAL_LINKS", E.EXTENDED_SOCIAL_LINKS = "EXTENDED_SOCIAL_LINKS", E.DEEP_HISTORY_BACKTEST = "DEEP_HISTORY_BACKTEST", E.BACKTESTING_EXPORT_XLSX = "BACKTESTING_EXPORT_XLSX", E.BACKTESTING_EXPORT_CSV = "BACKTESTING_EXPORT_CSV", E.FUNDAMENTALS_FORECAST = "FUNDAMENTALS_FORECAST",
                    E.BACKTESTING_EXTENDED_METRICS = "BACKTESTING_EXTENDED_METRICS", E.BAR_DETALIZATION = "BAR_DETALIZATION", E.SCRIPT_EXECUTION_ON_HISTORY_BARS = "SCRIPT_EXECUTION_ON_HISTORY_BARS", E.SCRIPT_CALCULATION_TIME = "SCRIPT_CALCULATION_TIME", E.BACKTESTING_CHART_EXPAND = "BACKTESTING_CHART_EXPAND", E.HISTORICAL_BARS = "HISTORICAL_BARS", E.KAGI_RENKO = "KAGI_RENKO", E.INTRADAY_SPREAD = "INTRADAY_SPREAD", E.SECONDS_INTERVALS = "SECONDS_INTERVALS", E.CUSTOM_SECONDS_INTERVALS = "CUSTOM_SECONDS_INTERVALS", E.CURRENCY_UNIT_CONVERSION = "CURRENCY_UNIT_CONVERSION", E.MULTICOLOR_FLAGGED_SYMBOLS = "MULTICOLOR_FLAGGED_SYMBOLS", E.INTRADAY_EXCHANGE = "INTRADAY_EXCHANGE", E.CUSTOM_CHATS = "CUSTOM_CHATS", E.VOLUME_PROFILE = "VOLUME_PROFILE", E.VOLUME_CANDLES = "VOLUME_CANDLES", E.TPO_PERIODIC = "TPO_PERIODIC", E.TPO_CHART_STYLE = "TPO_CHART_STYLE", E.PRIMITIVE_ALERTS = "PRIMITIVE_ALERTS", E.COMPLEX_ALERTS = "COMPLEX_ALERTS", E.TV_PROSTUDIES = "TV_PROSTUDIES", E.CHART_PATTERNS = "CHART_PATTERNS", E.SMS_2FA_VERIFICATION = "SMS_2FA_VERIFICATION", E.SOCIAL_ACTIVITY = "SOCIAL_ACTIVITY", E.TICK_INTERVALS = "TICK_INTERVALS", E.CUSTOM_FORMULAS = "CUSTOM_FORMULAS", E.CUSTOM_RANGE_BARS = "CUSTOM_RANGE_BARS", E.BUY_PRO_DATA = "BUY_PRO_DATA", E.NSE_REALTIME = "NSE_REALTIME", E.FASTEST_DATA_FLOW = "FASTEST_DATA_FLOW", E.FIRST_PRIORITY_SUPPORT = "FIRST_PRIORITY_SUPPORT", E.FUNDAMENTALS_ON_CHART = "FUNDAMENTALS_ON_CHART", E.FUNDAMENTAL_GRAPHS_LARGE_TIME_RANGE = "FUNDAMENTAL_GRAPHS_LARGE_TIME_RANGE", E.VIDEO_IDEAS_LENGTH = "VIDEO_IDEAS_LENGTH", E.VOLUME_FOOTPRINT = "VOLUME_FOOTPRINT", E.VOLUME_FOOTPRINT_TICK_DATA = "VOLUME_FOOTPRINT_TICK_DATA", E.SESSION_VOLUME_PROFILE = "SESSION_VOLUME_PROFILE", E.CHAT_ASSISTANT = "CHAT_ASSISTANT", E.PERSONAL_SUPPORT = "PERSONAL_SUPPORT", E.SHOW_BONDS_RESTRICTED_DATA = "SHOW_BONDS_RESTRICTED_DATA", E.BOND_SCREENER = "BOND_SCREENER", E.OPTIONS_VOLUME_PROFILE = "OPTIONS_VOLUME_PROFILE", E.OPTIONS_EXPECTED_MOVE = "OPTIONS_EXPECTED_MOVE", E.SHOW_ETF_HOLDINGS_DATA = "SHOW_ETF_HOLDINGS_DATA", E.CREATE_MORE_PORTFOLIOS = "CREATE_MORE_PORTFOLIOS", E.PORTFOLIO_TRANSACTIONS = "PORTFOLIO_TRANSACTIONS", E.PORTFOLIO_HOLDINGS = "PORTFOLIO_HOLDINGS", E.PORTFOLIO_DATA_LIMIT = "PORTFOLIO_DATA_LIMIT", E.PORTFOLIO_PLAID_CONNECTIONS = "PORTFOLIO_PLAID_CONNECTIONS", E.SOCIAL_TRUSTED_USER = "SOCIAL_TRUSTED_USER", E.ACCESS_ACROSS_DEVICES = "ACCESS_ACROSS_DEVICES", E.SCREENERS = "SCREENERS", E.AI_COPILOT = "AI_COPILOT", E.MCP_SERVER = "MCP_SERVER", E.FOLLOWERS_ONLY_MINDS = "FOLLOWERS_ONLY_MINDS", E.MINDS_IMAGES = "MINDS_IMAGES", E.FORECAST_ESTIMATE_DATA = "FORECAST_ESTIMATE_DATA", E.EARNING_CALLS = "EARNING_CALLS", E.DRAWINGS = "DRAWINGS", E.DRAWINGS_ON_CHART = "DRAWINGS_ON_CHART", E.NESTED_DRAWING_GROUPS = "NESTED_DRAWING_GROUPS", E.MACRO_MAPS = "MACRO_MAPS", E.YIELD_CURVES = "YIELD_CURVES", E.DESKTOP_TAB_LINKING = "DESKTOP_TAB_LINKING", E.DESKTOP_CROSSHAIR_SYNC = "DESKTOP_CROSSHAIR_SYNC", E.PAID_NEWS = "PAID_NEWS", E.NEWS_ALERTS = "NEWS_ALERTS", E.OPTIONS_STRATEGIES_LIMIT = "OPTIONS_STRATEGIES_LIMIT", E.BROKER_TRADING_NINJATRADER = "BROKER_TRADING_NINJATRADER", E.BROKER_TRADING_TRADOVATE = "BROKER_TRADING_TRADOVATE", E
            }({})
        },
        872261(E, _, S) {
            S.d(_, {
                TRIAL_SUFFIX: () => T
            });
            const T = "_trial"
        },
        283947(E, _, S) {
            S.d(_, {
                enabled: () => C,
                getConfig: () => P
            });
            var T = S(350538),
                R = S(173067),
                A = S(862087),
                I = (S(226212), S(266136), S(127711)),
                N = S(502587),
                O = S(223038);

            function C(E, _, S) {
                const T = S ? ? window.user,
                    A = P(E, _, S);
                return !!A && !(A[R.ProductFeatures.DISABLE_ON_TRIAL] && (!T || T.is_trial))
            }
            T.ProPlans.Free, T.ProPlans.Free, T.ProPlans.Pro, T.ProPlans.Pro, T.ProPlans.ProTrial, T.ProPlans.ProTrial, T.ProPlans.ProRealtime, T.ProPlans.ProRealtime, T.ProPlans.ProRealtimeTrial, T.ProPlans.ProRealtimeTrial, T.ProPlans.ProPremium, T.ProPlans.ProPremium, T.ProPlans.ProPremiumTrial, T.ProPlans.ProPremiumTrial;
            T.ExpertPlans.ProExpert, T.ExpertPlans.ProExpert, T.ExpertPlans.PremiumExpert, T.ExpertPlans.PremiumExpert, T.ExpertPlans.ProExpertTrial, T.ExpertPlans.ProExpertTrial, T.ExpertPlans.PremiumExpertTrial, T.ExpertPlans.PremiumExpertTrial;

            function L(E) {
                const _ = N[E];
                return _ ? _.extends ? Object.assign({}, L(_.extends), _) : _ : null
            }

            function P(E, _, S) {
                let R = L(_ || (function(E) {
                    const _ = E ? ? window.user;
                    let S = _ ? .pro_plan || T.ProPlans.Free;
                    return S !== T.ProPlans.Free && !(0, O.isTrialProduct)(S) || (S = (0, O.getProductForTrial)(S)), S
                }(S) ? ? ""));
                if (!R) return null;
                const N = (0, A.embedWidgetCustomer)();
                return N && I[N] && (R = Object.assign({}, R, I[N])), R && R[E] || null
            }
        },
        212254(E, _, S) {
            S.d(_, {
                disable: () => L,
                enable: () => C,
                enabled: () => N
            });
            var T = S(558948);
            const R = new Map,
                A = new Map,
                I = new Set;

            function N(E) {
                const _ = R.get(E);
                if (void 0 !== _) return _;
                const S = A.get(E);
                return !!S && S.some(N)
            }

            function O(E, _) {
                R.set(String(E), Boolean(_))
            }

            function C(E) {
                O(E, !0)
            }

            function L(E) {
                O(E, !1)
            }! function() {
                for (const [E, _] of Object.entries(T))
                    if (I.add(E), "subsets" in _)
                        for (const S of _.subsets) {
                            I.add(S);
                            let _ = A.get(S);
                            void 0 === _ && (_ = [], A.set(S, _)), _.push(E)
                        }
            }()
        }
    }
]);