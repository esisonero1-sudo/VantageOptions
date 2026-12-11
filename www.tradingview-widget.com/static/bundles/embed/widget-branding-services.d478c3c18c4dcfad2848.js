"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [59210], {
        583934(t, n, e) {
            e.d(n, {
                sendWidgetTrackData: () => c
            });
            var r = e(25085),
                o = e(255151),
                i = e(552173);
            async function c(t, n) {
                const e = function() {
                    const t = (0, i.getInitDataField)("hashSettings");
                    if (Object.keys(t).length > 0) return (0, o.filterUtmInfo)(t);
                    const n = new URLSearchParams(location.href);
                    return {
                        utm_campaign: n.get("utm_campaign") || void 0,
                        utm_source: n.get("utm_source") || void 0
                    }
                }();
                (await (0, r.getUnboundTracker)()) ? .trackSelfDesc("iglu:com.tradingview/widget_tv_link_click/jsonschema/1-0-0", {
                    widget_type: s(e),
                    domain: a(e),
                    link: t,
                    target_type: n
                })
            }

            function a(t) {
                const n = location.ancestorOrigins ? .[0] || document.referrer;
                return t.utm_source || function(t) {
                    try {
                        return new URL(t).host
                    } catch (t) {
                        return ""
                    }
                }(n)
            }

            function s(t) {
                if (t.utm_campaign) return t.utm_campaign;
                const n = location.pathname;
                return n.includes("embed-widget") ? n.split("/")[2] : n
            }
        },
        741088(t, n, e) {
            e.d(n, {
                KnownAction: () => r
            });
            var r = function(t) {
                return t.Expand = "expand-logo", t.LargeTradeLogo = "large-trade-logo", t
            }({})
        },
        976176(t, n, e) {
            e.d(n, {
                getWidgetSheriffActions: () => d,
                getWidgetSheriffReport: () => g
            });
            var r = e(48580),
                o = e(76475),
                i = e(741088);
            const c = new Set([i.KnownAction.Expand, i.KnownAction.LargeTradeLogo]),
                a = window.WIDGET_SHERIFF_HOST || "https://widget-sheriff.xstaging-widget.tv",
                s = (0, r.getLogger)("WidgetSheriff.Widget");
            let u = null;

            function g() {
                return null === u && (u = async function() {
                    const t = function() {
                        if (document.location.ancestorOrigins && document.location.ancestorOrigins.length) return document.location.ancestorOrigins[document.location.ancestorOrigins.length - 1];
                        try {
                            return new URL(document.referrer).origin
                        } catch (t) {
                            return document.location.origin || null
                        }
                    }();
                    if (null === t) return s.logWarn("ancestorOrigin is undefined"), Promise.resolve([]);
                    const n = new URL("/sheriff/api/v1/rules/search", a);
                    n.searchParams.append("origin", t);
                    const e = await (0, o.fetch)(n.toJSON()).then(t => {
                        if (!t.ok) throw new Error("Guard request error occured");
                        return 204 === t.status ? Promise.resolve({
                            actions: []
                        }) : t.json()
                    }).catch(t => (s.logWarn(t.message), Promise.resolve({
                        actions: []
                    })));
                    return e ? .actions ? ? []
                }()), u
            }
            async function d() {
                return (await g()).filter(t => c.has(t))
            }
        },
        255151(t, n, e) {
            e.d(n, {
                filterUtmInfo: () => i
            });
            var r = e(452938);
            const o = ["utm_source", "utm_medium", "utm_campaign"];

            function i(t) {
                const n = {};
                return o.forEach(e => {
                    const o = t[e];
                    "string" == typeof o && "" !== o && (n[e] = (0, r.htmlEscape)(o))
                }), n
            }
        }
    }
]);