(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [10942], {
        914487(t, e) {
            var n;
            ! function() {
                "use strict";
                var o = {}.hasOwnProperty;

                function r() {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var n = arguments[e];
                        if (n) {
                            var l = typeof n;
                            if ("string" === l || "number" === l) t.push(n);
                            else if (Array.isArray(n) && n.length) {
                                var i = r.apply(null, n);
                                i && t.push(i)
                            } else if ("object" === l)
                                for (var u in n) o.call(n, u) && n[u] && t.push(u)
                        }
                    }
                    return t.join(" ")
                }
                t.exports ? (r.default = r, t.exports = r) : void 0 === (n = function() {
                    return r
                }.apply(e, [])) || (t.exports = n)
            }()
        },
        91447(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => o
            });
            const o = {
                subtitle: "subtitle-M408afMR",
                subtitle_mobile: "subtitle_mobile-M408afMR",
                text: "text-M408afMR",
                group: "group-M408afMR",
                groupIcon: "groupIcon-M408afMR",
                beforeMarketOpen: "beforeMarketOpen-M408afMR",
                afterMarketClose: "afterMarketClose-M408afMR",
                groupTitle: "groupTitle-M408afMR",
                groupTitle_mobile: "groupTitle_mobile-M408afMR",
                groupRow: "groupRow-M408afMR",
                groupCell: "groupCell-M408afMR",
                group_mobile: "group_mobile-M408afMR"
            }
        },
        12031(t, e, n) {
            "use strict";
            n.d(e, {
                default: () => o
            });
            const o = {
                default: "default-GZLykNQP",
                danger: "danger-GZLykNQP",
                warning: "warning-GZLykNQP",
                success: "success-GZLykNQP",
                neutral: "neutral-GZLykNQP",
                "neutral-light": "neutral-light-GZLykNQP",
                small: "small-GZLykNQP",
                medium: "medium-GZLykNQP",
                large: "large-GZLykNQP",
                iconWrapper: "iconWrapper-GZLykNQP",
                icon: "icon-GZLykNQP"
            }
        },
        446557(t, e, n) {
            "use strict";
            n.d(e, {
                PAYWALL_ALERTS_ON_EARNINGS: () => o
            });
            const o = (0, n(39883).createPaywallDescriptor)("alertsOnEarnings")
        },
        17704(t, e, n) {
            "use strict";
            n.d(e, {
                createDividendsLollipopTooltipContentProps: () => me,
                createEarningsLollipopTooltipContentProps: () => pe,
                createEconomicEventsLollipopTooltipContentProps: () => Ce,
                createSplitsLollipopTooltipContentProps: () => he,
                getMoreFinancialsDividendsLinkText: () => fe,
                getMoreFinancialsLinkText: () => ne
            });
            var o = n(826408),
                r = n(478243),
                l = n(946073),
                i = n(48580),
                u = n(880912),
                a = n(74001),
                s = n(440773),
                c = n(969431),
                d = n(93738),
                v = n(420279),
                p = n(109646),
                f = n(17862),
                m = n(446557),
                h = n(532234),
                g = n(535575);
            const y = new Set(["NYSE", "NASDAQ", "AMEX"]);
            var w = n(703569),
                C = n(747777),
                S = n(153855),
                M = n(999837),
                b = n(206673),
                _ = n(184267);
            const E = (t, e) => null == t ? "—" : ((0, b.default)(t) && (t = (new _.NumericFormatter).format(t).replace("-", "−")), e && (t += ` ${e}`), t);
            var x = n(170953),
                A = n(852514),
                T = n(763736),
                N = n(952027),
                I = n(539018),
                F = n(170037),
                k = n(838908);
            const D = "quarterly_report",
                P = ["earnings_release", D];

            function R(t) {
                return "superseded" !== t.status && t.views.length > 0
            }

            function L(t, e) {
                const n = $(t.category.id) - $(e.category.id);
                return 0 !== n ? n : t.reported !== e.reported ? t.reported - e.reported : Number((0, k.extractNumericId)(t.id) ? ? 0) - Number((0, k.extractNumericId)(e.id) ? ? 0)
            }

            function O(t) {
                return {
                    documentId: t.id,
                    id: t.category.id,
                    title: t.category.title,
                    views: t.views,
                    form: t.form ? ? null
                }
            }

            function B(t, e) {
                return function(t, e) {
                    let n, o = Number.POSITIVE_INFINITY;
                    for (const r of t) {
                        if ("earning" !== r.event || !R(r) || !P.includes(r.category.id)) continue;
                        const t = Math.abs(r.reported - e);
                        if (t > F.DOCUMENT_MATCH_THRESHOLD_SECONDS) continue;
                        const l = t < o,
                            i = t === o && void 0 !== n && L(r, n) < 0;
                        (l || i) && (n = r, o = t)
                    }
                    return void 0 === n ? void 0 : q(t, n)
                }(t, e)
            }

            function H(t, e) {
                const n = Date.parse(e.event.date);
                if (Number.isNaN(n)) return;
                let o, r = Number.POSITIVE_INFINITY;
                for (const l of t) {
                    if ("earning" !== l.event || !R(l) || !V(l, e)) continue;
                    const t = Math.abs(1e3 * l.reported - n);
                    t < r && (o = l, r = t)
                }
                return o ? ? = function(t, e) {
                    return t.find(t => "earning" === t.event && R(t) && Math.abs(t.reported - e) <= F.DOCUMENT_MATCH_THRESHOLD_SECONDS)
                }(t, n / 1e3), void 0 === o ? void 0 : q(t, o)
            }

            function V(t, e) {
                const n = t.fiscal_period;
                return "number" == typeof t.fiscal_year && null != n && (t.fiscal_year === e.event.fiscalYear && n.toLowerCase() === e.event.fiscalPeriod.toLowerCase())
            }

            function q(t, e) {
                const n = e.correlation_id;
                return {
                    representative: e,
                    documents: t.filter(t => t.correlation_id === n && R(t))
                }
            }

            function G(t) {
                return (0, I.sortCategories)(t.documents.map(O))
            }
            const U = [
                ["urn:summary_document_report:quartr.com", "urn:report:quartr.com"],
                ["urn:summary_document_slides:quartr.com", "urn:slides:quartr.com"],
                ["urn:summary_document_transcript:quartr.com", "urn:transcripts:quartr.com"]
            ];

            function W(t, e) {
                return e.get(t.documentId) ? ? ""
            }

            function Z(t, e) {
                return $(t.id) - $(e.id)
            }

            function $(t) {
                const e = P.indexOf(t);
                return -1 === e ? P.length : e
            }

            function j(t, e) {
                const n = t.fiscal_period ? ? "",
                    o = t.fiscal_year;
                if ("" !== n && (0, r.isExistent)(o)) return {
                    fiscalPeriod: n,
                    fiscalYear: o
                };
                const l = new Date(1e3 * e),
                    i = l.getUTCMonth() + 1;
                return {
                    fiscalPeriod: `Q${Math.ceil(i/3)}`,
                    fiscalYear: l.getUTCFullYear()
                }
            }
            var Q = n(38152);
            var Y = n(131721),
                z = n(136369),
                K = n(800363),
                J = n(736615),
                X = n(965735),
                tt = n(669569),
                et = n(91447),
                nt = function(t) {
                    return t[t.BeforeMarketOpen = et.default.beforeMarketOpen] = "BeforeMarketOpen", t[t.AfterMarketClose = et.default.afterMarketClose] = "AfterMarketClose", t
                }({}),
                ot = n(904584),
                rt = n(760641),
                lt = n(468950),
                it = n.n(lt),
                ut = n(525807),
                at = n.n(ut),
                st = n(360372),
                ct = n.n(st),
                dt = n(517788),
                vt = n.n(dt),
                pt = n(551430),
                ft = n.n(pt),
                mt = n(435273),
                ht = n.n(mt);
            const gt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(641875)),
                yt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(385112)),
                wt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(136952)),
                Ct = d.t(null, {
                    context: "Financial events lolipops"
                }, n(756784)),
                St = d.t(null, {
                    context: "Financial events lolipops"
                }, n(336871)),
                Mt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(930586)),
                bt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(847858)),
                _t = d.t(null, {
                    context: "Financial events lolipops"
                }, n(46299)),
                Et = d.t(null, {
                    context: "Financial events lolipops"
                }, n(772149)),
                xt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(651224)),
                At = d.t(null, {
                    context: "Financial events lolipops"
                }, n(642817)),
                Tt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(299593)),
                Nt = (0, J.getPercentageFormatter)(),
                It = (0, J.getVolumeFormatter)();

            function Ft(t) {
                const e = t.reported,
                    n = null != e,
                    o = t.estimate,
                    r = null != o,
                    l = n && r ? e - o : null;
                let i = t.revenueEstimate,
                    u = !1;
                null != i && (u = !0, i *= 1e6);
                let a = t.revenueValue,
                    s = !1;
                null != a && (s = !0, a *= 1e6);
                const c = s && u ? a - i : null;
                return {
                    surprise: l,
                    revenueSurprise: c,
                    revenueEstimate: i,
                    isRevenueEstimate: u,
                    isReported: n,
                    revenueValue: a,
                    isRevenueValue: s,
                    estimate: o,
                    reported: e,
                    isEstimate: r,
                    surprisePercent: null == l ? null : 100 * Math.abs(l / o),
                    revenueSurprisePercent: null == c ? null : 100 * Math.abs(c / i)
                }
            }

            function kt(t, e) {
                const {
                    darkTheme: r,
                    formatDate: l,
                    openSolution: i
                } = e, {
                    surprise: u,
                    revenueSurprise: s,
                    revenueEstimate: c,
                    isRevenueEstimate: v,
                    revenueValue: p,
                    isRevenueValue: f,
                    estimate: m,
                    isReported: h,
                    reported: g,
                    isEstimate: y,
                    surprisePercent: w,
                    revenueSurprisePercent: C
                } = Ft(t), S = t.standardized, M = null != S, b = t.timeType === ot.EarningTimeType.FutureApproximate || t.timeType === ot.EarningTimeType.FutureApproximateWithIncorrectActual, _ = (0, rt.earningsStyles)(r);
                let E, x, A, T, N;
                switch (t.type) {
                    case "Future":
                        x = _.future, E = vt();
                        break;
                    case "EstimatedDate":
                        x = _.estimatedDate, E = it();
                        break;
                    case "Negative":
                        x = _.negative, E = ct();
                        break;
                    case "Positive":
                        x = _.positive, E = at();
                        break;
                    default:
                        x = _.unknown, E = vt()
                }
                switch (t.timeType) {
                    case ot.EarningTimeType.FutureAMC:
                    case ot.EarningTimeType.HistoryAMC:
                        A = ht(), T = nt.AfterMarketClose, N = Tt;
                        break;
                    case ot.EarningTimeType.FutureBMO:
                    case ot.EarningTimeType.HistoryBMO:
                        A = ft(), T = nt.BeforeMarketOpen, N = At
                }
                const I = {
                    name: "EstimatedDate" === t.type ? _t : bt,
                    value: l(t.date, b)
                };
                A && (I.valueRightIcon = {
                    iconContent: A,
                    iconClass: T,
                    tooltipText: N
                });
                const F = [I];
                t.period && F.push({
                    name: Et,
                    value: K.dateFormatFunctions["MMM 'yy"](new Date(1e3 * t.period), !1)
                });
                const k = {
                        title: f || v ? gt : yt,
                        informationButtonProps: i ? {
                            ariaLabel: d.t(null, void 0, n(869867)),
                            icon: z.IconQuestionInformationIcon.Question,
                            onClick: () => i({
                                kind: "solution",
                                solution: tt.solutionIds.EARNING_LOLLIPOP_FIELDS
                            })
                        } : void 0,
                        icon: E,
                        style: {
                            color: x
                        },
                        main: {
                            type: "common",
                            title: F,
                            content: []
                        }
                    },
                    D = {
                        title: yt,
                        content: []
                    };
                if (M && D.content.push({
                        name: wt,
                        value: (0, a.roundToThirdDigit)(S)
                    }), h && D.content.push({
                        name: Ct,
                        value: (0, a.roundToThirdDigit)(g)
                    }), y && D.content.push({
                        name: St,
                        value: (0, a.roundToThirdDigit)(m)
                    }), null !== u) {
                    let t = (0, a.roundToThirdDigit)(u);
                    isFinite(w) && (t += " (" + Nt.format(w) + ")"), D.content.push({
                        name: Mt,
                        value: (0, X.forceLTRStr)(t),
                        style: {
                            fontWeight: "bold",
                            color: x
                        }
                    })
                }
                if ((0, o.ensureDefined)(k.main.content).push(D), f || v) {
                    const t = {
                        title: xt,
                        content: []
                    };
                    if (f && t.content.push({
                            name: Ct,
                            value: It.format(p)
                        }), v && t.content.push({
                            name: St,
                            value: It.format(c)
                        }), null !== s) {
                        let e = It.format(s);
                        isFinite(C) && (e += " (" + Nt.format(C) + ")"), t.content.push({
                            name: Mt,
                            value: (0, X.forceLTRStr)(e),
                            style: {
                                fontWeight: "bold",
                                color: s >= 0 ? _.positive : _.negative
                            }
                        })
                    }(0, o.ensureDefined)(k.main.content).push(t)
                }
                return k
            }
            var Dt = n(462741),
                Pt = n.n(Dt),
                Rt = n(268090),
                Lt = n.n(Rt),
                Ot = n(241532),
                Bt = n.n(Ot);
            const Ht = (0, i.getLogger)("Chart.LolipopContentFactory"),
                Vt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(471124)),
                qt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(32451)),
                Gt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(464667)),
                Ut = d.t(null, {
                    context: "Financial events lolipops"
                }, n(518143)),
                Wt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(410345)),
                Zt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(465936)),
                $t = d.t(null, {
                    context: "Financial events lolipops"
                }, n(10322)),
                jt = d.t(null, {
                    context: "Financial events lolipops"
                }, n(361669)),
                Qt = d.t(null, {
                    context: "economic event lollipop card"
                }, n(783380)),
                Yt = d.t(null, {
                    context: "economic event lollipop card"
                }, n(482697)),
                zt = d.t(null, {
                    context: "economic event lollipop card"
                }, n(444014)),
                Kt = d.t(null, {
                    context: "economic event lollipop card"
                }, n(175526));
            const Jt = new p.CircularCacheBuffer(32),
                Xt = new WeakMap;

            function te({
                loadServices: t
            }) {
                const e = Xt.get(t);
                if (void 0 !== e) return e;
                const n = t();
                return Xt.set(t, n), n.catch(() => {
                    Xt.get(t) === n && Xt.delete(t)
                }), n
            }

            function ee(t, e, n, o = M.PageId.Overview) {
                if (!/\betf\b/i.test(e ? .description || "")) return {
                    children: n,
                    onClick: async () => {
                        u.globalCloseDelegate.fire(), (0, N.openFinancials)(t, o)
                    }
                }
            }

            function ne(t) {
                return d.t(null, {
                    replace: {
                        symbol: t ? .name ? ? ""
                    },
                    context: "Financial events lolipops"
                }, n(24177))
            }

            function oe(t) {
                return null !== t && function(t) {
                    return "stock" === t.type && y.has(t.listed_exchange)
                }(t)
            }

            function re(t, e, r) {
                return {
                    icon: Bt(),
                    className: "apply-common-tooltip",
                    "data-tooltip": d.t(null, void 0, n(344482)),
                    onClick: async () => {
                        (0, o.assert)(null !== e, "AlertEditorService must be available for the button to work"), e.trackAlertCreationAttempt(t.mainSeries().actualSymbol(), h.Alerts.Method.EarningsLollipop, h.Alerts.Source.Chart), window.is_authenticated ? e.invokeAlertEditor({
                            mode: g.AlertEditorInvocationMode.CreateAlert,
                            dataSourceHub: t,
                            earnings: r,
                            source: h.Alerts.Source.Chart,
                            method: h.Alerts.Method.EarningsLollipop,
                            actionSource: "earnings_lollipop"
                        }) : (0, f.openPaywall)(m.PAYWALL_ALERTS_ON_EARNINGS)
                    }
                }
            }

            function le(t, e, n, r, {
                newsReadService: i,
                documentsServices: a
            }) {
                return async () => {
                    try {
                        const [l, {
                            openCardPopup: c
                        }] = await Promise.all([de(t.pro_name, r, i, a).newsRequest, te(a)]);
                        if (r.aborted) return;
                        const d = function(t, e) {
                            return t.map(t => ({
                                id: t.documentId,
                                title: W(t, e)
                            }))
                        }(n.categories, l);
                        await c(function(t) {
                            return {
                                pro_symbol: t.pro_name,
                                short_name: t.name,
                                exchange: t.exchange,
                                type: t.type,
                                typespecs: t.typespecs,
                                tv_symbol_page_url_force_exchange: [],
                                instrument_name: (0, o.ensureDefined)((0, Q.getDescriptionForTitleGeneration)("description", t))
                            }
                        }(t), function(t) {
                            const {
                                symbolInfo: e,
                                data: n,
                                categories: o,
                                fiscalLabels: r,
                                eventDateSeconds: l,
                                correlationId: i,
                                summary: u
                            } = t, {
                                surprise: a,
                                revenueSurprise: c,
                                surprisePercent: d,
                                revenueSurprisePercent: v
                            } = Ft(n);
                            return {
                                title: `Earnings, ${r.fiscalPeriod} FY${r.fiscalYear}`,
                                correlationId: i,
                                isAnnual: !1,
                                event: s.DocumentEvent.Earning,
                                date: l,
                                year: r.fiscalYear,
                                summary: u,
                                categories: o,
                                currency: e.currency_code,
                                earning: { ...n,
                                    standardized: n.standardized ? ? void 0,
                                    reported: n.reported ? ? void 0,
                                    estimate: n.estimate ? ? void 0,
                                    revenueEstimate: n.revenueEstimate ? ? void 0,
                                    revenueValue: n.revenueValue ? ? void 0,
                                    surprise: a ? ? void 0,
                                    revenueSurprise: c ? ? void 0,
                                    surprisePercent: d ? ? void 0,
                                    revenueSurprisePercent: v ? ? void 0
                                }
                            }
                        }({
                            symbolInfo: t,
                            data: e,
                            categories: n.categories,
                            fiscalLabels: n,
                            eventDateSeconds: n.eventDate,
                            correlationId: n.correlationId,
                            summary: n.summary
                        }), n.summaryCategory, d, "chart"), u.globalCloseDelegate.fire()
                    } catch (t) {
                        (0, l.isAbortError)(t) || Ht.logError(`Error opening the earnings summary popup: ${t}`)
                    }
                }
            }
            async function ie(t, e, o, r, l) {
                const i = e.value(),
                    a = await de(t.pro_name, o, r, l).documentsRequest.catch(() => null),
                    s = null === i || null === a ? void 0 : H(a.items, i);
                if (null !== i && "completed" === i.event.state && null !== a && void 0 === s) return;
                const d = void 0 === s ? void 0 : G(s)[0],
                    v = void 0 === d ? await async function(t) {
                        const {
                            getSymbolPagePath: e,
                            SymbolSubpath: o
                        } = await n.e(73127).then(n.bind(n, 53141));
                        return e({
                            proName: t.pro_name,
                            shortName: t.name,
                            exchange: t.exchange,
                            type: t.type,
                            typespecs: t.typespecs
                        }, o.DocumentsPath)
                    }(t) : (0, w.withEarningsAudioPlayerSource)((0, c.getDocumentPath)(t.pro_name, d.documentId), ue);
                return {
                    item: e,
                    onCallClick: () => {
                        window.open(v, "_blank"), u.globalCloseDelegate.fire()
                    }
                }
            }
            const ue = "chart";

            function ae(t, e, n) {
                return null === n ? Promise.resolve(null) : te(n).then(n => n.requestDocuments({
                    client: "chart",
                    filters: [{
                        id: "lang",
                        values: [(0, v.getIsoLanguageCodeFromLanguage)(window.language ? ? "en")]
                    }, {
                        id: "symbol",
                        values: [t]
                    }]
                }, {
                    signal: e
                }))
            }

            function se(t) {
                const e = new Map;
                return t.forEach(t => {
                    e.set(function(t) {
                        const e = t.endsWith(":0") ? t.slice(0, -2) : t;
                        return U.reduce((t, e) => t.replace(e[0], e[1]), e)
                    }(t.id), t.title)
                }), e
            }

            function ce(t, e, n) {
                return null === n ? Promise.resolve(new Map) : n.getNewsBySymbols({
                    symbols: [t],
                    provider: ["quartr"],
                    client: "landing",
                    lang: null,
                    signal: e
                }).then(se)
            }

            function de(t, e, n, o) {
                const r = Jt.get(t);
                if (r) return r;
                const l = {
                        documentsRequest: ae(t, e, o),
                        newsRequest: ce(t, e, n)
                    },
                    i = () => {
                        (function(t, e) {
                            for (const [n, o] of Jt.entries())
                                if (n === t) return o === e;
                            return !1
                        })(t, l) && Jt.delete(t)
                    };
                return l.documentsRequest.catch(i), l.newsRequest.catch(i), null !== o && null !== n && Jt.set(t, l), l
            }
            async function ve(t, e, n, o, r) {
                if (null === r) return null;
                const {
                    period: i,
                    date: u
                } = e, a = u / 1e3, s = de(t.pro_name, n, o, r);
                try {
                    const [t, e] = await Promise.all([s.documentsRequest, s.newsRequest]);
                    if (n.aborted || null === t) return null;
                    const o = B(t.items, a);
                    if (!o) return null;
                    const r = G(o),
                        l = function(t, e) {
                            const n = t.filter(t => P.includes(t.id)).sort(Z);
                            for (const t of n) {
                                const n = (0, k.parseDocumentTitle)(W(t, e));
                                if ("" !== n) return {
                                    text: n,
                                    category: t
                                }
                            }
                        }(r, e);
                    return void 0 === l ? null : {
                        summary: l.text,
                        summaryCategory: l.category,
                        ...j(o.representative, i),
                        eventDate: a,
                        correlationId: o.representative.correlation_id,
                        categories: r
                    }
                } catch (t) {
                    return (0, l.isAbortError)(t) || Ht.logError(`Error requesting documents and news: ${t}`), null
                }
            }
            async function pe(t, e) {
                const {
                    dataSourceHub: o,
                    symbolInfo: l,
                    darkTheme: i,
                    formatDate: u,
                    abortSignal: a,
                    alertEditorService: s,
                    newsReadService: c,
                    documents: v,
                    hostAnalysisServices: p,
                    alert: f,
                    earningsCallItem: m,
                    openSolution: h
                } = e, {
                    revenueEstimate: g,
                    estimate: y
                } = Ft(t), w = "Future" === t.type || "EstimatedDate" === t.type, b = w && t.date > (0, C.chartApiServerTime)(), _ = l && !b ? await ve(l, t, a, c, v) : null, E = l && _ && null !== v ? function(t, e, n, o, r) {
                    return {
                        title: (l = n.summaryCategory.id, l === D ? jt : $t),
                        text: n.summary,
                        onClick: le(t, e, n, o, r)
                    };
                    var l
                }(l, t, _, a, {
                    newsReadService: c,
                    documentsServices: v
                }) : void 0, x = ee(p, l, function(t) {
                    return d.t(null, {
                        replace: {
                            symbol: t ? .name ? ? ""
                        },
                        context: "Financial events lolipops"
                    }, n(470504))
                }(l), M.PageId.Earnings), A = l && m ? await ie(l, m, a, c, v) : void 0;
                return [{ ...kt(t, {
                        darkTheme: i,
                        formatDate: u,
                        openSolution: h
                    }),
                    alert: f,
                    earningsCall: A,
                    actions: [x, (0, S.isFeatureEnabled)("alerts-on-lollipop") && w && oe(l) ? re(o, s, {
                        estimatedDate: new Date(t.date),
                        estimatedRevenue: g ? ? void 0,
                        estimatedEarnings: y ? ? void 0
                    }) : void 0].filter(r.isExistent),
                    summaryCard: E
                }]
            }

            function fe(t) {
                return d.t(null, {
                    replace: {
                        symbol: t ? .name ? ? ""
                    },
                    context: "Financial events lolipops"
                }, n(381479))
            }

            function me(t, e, n, o, l) {
                const {
                    date: i,
                    amountDividends: u,
                    paymentDate: s,
                    adjustedAmountDividends: c
                } = t, d = [{
                    name: Ut,
                    value: o(i)
                }];
                return (0, r.isNumber)(u) && d.push({
                    name: qt,
                    value: (0, a.roundToThirdDigit)(u)
                }), (0, r.isNumber)(c) && d.push({
                    name: Gt,
                    value: (0, a.roundToThirdDigit)(c)
                }), (0, r.isNumber)(s) && d.push({
                    name: Zt,
                    value: o(s)
                }), [{
                    title: Vt,
                    icon: Lt(),
                    style: {
                        color: (0, Y.dividendsStyles)(n)
                    },
                    actions: [ee(l, e, fe(e), M.PageId.Dividends)].filter(r.isExistent),
                    main: {
                        type: "common",
                        title: d
                    }
                }]
            }

            function he(t, e, n, o, l) {
                let i = Wt;
                return (0, r.isNumber)(t.numerator) && (0, r.isNumber)(t.denominator) && (i += ": " + t.numerator + "/" + t.denominator), [{
                    title: i,
                    icon: Pt(),
                    style: {
                        color: (0, Y.splitsStyle)(n)
                    },
                    actions: [ee(l, e, ne(e))].filter(r.isExistent),
                    main: {
                        type: "common",
                        title: o(t.date)
                    }
                }]
            }

            function ge(t, e) {
                return t.timestamp - e.timestamp || e.importance - t.importance
            }

            function ye(t) {
                const e = t.slice(0, 2);
                return (0, x.isCountryCode)(e) ? {
                    url: (0, T.getLogoUrlResolver)().getCountryFlagUrl(e, T.LogoSize.Medium),
                    countryName: (0, A.getCountryNameByCountryCode)(e)
                } : void 0
            }

            function we(t, e, {
                scale: n,
                unit: o
            }) {
                return {
                    name: t,
                    value: E(e, n),
                    unit: null === e ? void 0 : o
                }
            }

            function Ce(t, e, o, r) {
                const l = [...t.items].sort(ge);
                return [{
                    title: Qt,
                    style: {
                        color: (0, Y.economicEventsStyle)(t.maxImportance, e)
                    },
                    actions: null === r ? void 0 : [(i = l[0], a = r, {
                        children: d.t(null, {
                            context: "economic event lollipop card action"
                        }, n(84851)),
                        onClick: async () => {
                            u.globalCloseDelegate.fire(), await a({
                                utcTimestamp: i.timestamp
                            })
                        }
                    })],
                    main: {
                        type: "economic-events",
                        events: l.map(t => function(t, e) {
                            return {
                                id: t.id,
                                title: t.title,
                                dateTime: e(t.timestamp),
                                importance: t.importance,
                                flag: ye(t.currency),
                                values: [we(Yt, t.actual, t), we(zt, t.forecast, t), we(Kt, t.previous, t)]
                            }
                        }(t, o))
                    }
                }];
                var i, a
            }
        },
        131721(t, e, n) {
            "use strict";
            n.d(e, {
                dividendsStyles: () => s,
                economicEventsStyle: () => d,
                splitsStyle: () => c
            });
            var o = n(997968),
                r = n(41237),
                l = n(632127),
                i = n(334650);
            const u = JSON.parse('{"light":"#FB8C00","dark":"#FFA726"}'),
                a = {
                    [-1]: r,
                    0: l,
                    1: o
                };

            function s(t) {
                return t ? i.dark : i.light
            }

            function c(t) {
                return t ? u.dark : u.light
            }

            function d(t, e) {
                const n = a[t];
                return e ? n.dark : n.light
            }
        },
        952027(t, e, n) {
            "use strict";
            n.d(e, {
                openFinancials: () => l
            });
            var o = n(762304),
                r = n(929046);

            function l(t, e) {
                null !== t && ((0, o.isFeaturesetEnabled)("mobile_app_action_open_financials_webview") && null !== t.openFinancialsWebview ? t.openFinancialsWebview(new URLSearchParams) : t.pageLayout ? .showAnalysisView(r.FINANCIALS_VIEW_ID, void 0 !== e ? {
                    initialTabId: e
                } : void 0))
            }
        },
        760641(t, e, n) {
            "use strict";
            n.d(e, {
                darkThemeEarningsStyle: () => u,
                earningsStyles: () => s,
                lightThemeEarningsStyle: () => a
            });
            var o = n(28633),
                r = n(738557);
            const l = JSON.parse('{"light":"#089981","dark":"#089981"}'),
                i = JSON.parse('{"light":"#E040FB","dark":"#D500F9"}'),
                u = {
                    positive: l.dark,
                    negative: o.dark,
                    future: i.dark,
                    estimatedDate: i.dark,
                    unknown: r.dark
                },
                a = {
                    positive: l.light,
                    negative: o.light,
                    future: i.light,
                    estimatedDate: i.light,
                    unknown: r.light
                };

            function s(t) {
                return t ? u : a
            }
        },
        440773(t, e, n) {
            "use strict";
            n.d(e, {
                DocumentEvent: () => o
            });
            var o = function(t) {
                return t.Earning = "earning", t.CorporateEvent = "corporate_event", t
            }({})
        },
        904584(t, e, n) {
            "use strict";
            n.d(e, {
                EarningTimeType: () => o,
                EarningType: () => r
            });
            var o = function(t) {
                    return t[t.FutureApproximate = 10] = "FutureApproximate", t[t.FutureBMO = 11] = "FutureBMO", t[t.FutureAMC = 12] = "FutureAMC", t[t.FutureNoTimeOnlyDate = 13] = "FutureNoTimeOnlyDate", t[t.FutureApproximateWithIncorrectActual = 14] = "FutureApproximateWithIncorrectActual", t[t.History = 20] = "History", t[t.HistoryBMO = 21] = "HistoryBMO", t[t.HistoryAMC = 22] = "HistoryAMC", t[t.HistoryNoTimeOnlyDate = 23] = "HistoryNoTimeOnlyDate", t
                }({}),
                r = function(t) {
                    return t.Positive = "Positive", t.Negative = "Negative", t.Future = "Future", t.EstimatedDate = "EstimatedDate", t
                }({})
        },
        539018(t, e, n) {
            "use strict";
            n.d(e, {
                pickPreferredCategory: () => i,
                sortCategories: () => u
            });
            const o = new Set(["form_10k", "form_10q"]),
                r = ["transcript", "call_transcript", "event_transcript", "earnings_release", "quarterly_report", "annual_report", "slides"];

            function l({
                views: t
            }) {
                return t.some(({
                    type: t
                }) => "summary" === t)
            }

            function i(t) {
                const e = t.filter(l);
                return e.find(t => void 0 !== t.form ? .id && o.has(t.form.id)) ? ? e[0] ? ? t[0]
            }

            function u(t) {
                return t.sort((t, e) => {
                    const n = r.indexOf(t.id),
                        o = r.indexOf(e.id);
                    return (-1 === n ? r.length : n) - (-1 === o ? r.length : o)
                })
            }
        },
        969431(t, e, n) {
            "use strict";
            n.d(e, {
                getDocumentPath: () => o
            });

            function o(t, e) {
                return new URL(`/document/${t.replace(":","-")}/${e}/`, window.location.origin).pathname
            }
        },
        170037(t, e, n) {
            "use strict";
            n.d(e, {
                DOCUMENT_MATCH_THRESHOLD_SECONDS: () => o,
                findClosestWithinMatchThreshold: () => r
            });
            const o = 604800;

            function r(t, e, n, r) {
                let l, i = Number.POSITIVE_INFINITY;
                for (const u of t) {
                    const t = Math.abs(n(u) - e);
                    if (!(t <= o)) continue;
                    const a = t < i,
                        s = t === i && void 0 !== l && !0 === r ? .(u, l);
                    (a || s) && (l = u, i = t)
                }
                return l
            }
        },
        838908(t, e, n) {
            "use strict";

            function o(t) {
                const e = t.indexOf(":");
                return -1 === e ? t : t.substring(e + 1).trim()
            }

            function r(t) {
                const e = t.match(/:(\d+)/) ? .[1];
                return e || null
            }

            function l(t) {
                const e = new Map;
                for (const n of t) {
                    const t = r(n.id);
                    null !== t && e.set(t, o(n.title))
                }
                return e
            }

            function i(t, e) {
                const n = r(t);
                return null === n ? void 0 : e.get(n)
            }

            function u(t) {
                return t ? "." === t[t.length - 1] ? t : `${t}.` : void 0
            }
            n.d(e, {
                buildSummariesMap: () => l,
                extractNumericId: () => r,
                lookupByDocumentId: () => i,
                parseDocumentTitle: () => o,
                prepareSummary: () => u
            })
        },
        929046(t, e, n) {
            "use strict";
            n.d(e, {
                FINANCIALS_VIEW_ID: () => o
            });
            const o = "financials"
        },
        999837(t, e, n) {
            "use strict";
            n.d(e, {
                PageId: () => o
            });
            var o = function(t) {
                return t.Overview = "overview", t.Statements = "statements", t.Statistics = "statistics", t.Estimates = "estimates", t.Dividends = "dividends", t.Earnings = "earnings", t.Revenue = "revenue", t
            }({})
        },
        703569(t, e, n) {
            "use strict";
            n.d(e, {
                withEarningsAudioPlayerSource: () => r
            });
            const o = "source";

            function r(t, e) {
                const n = new URL(t, window.location.origin);
                return n.searchParams.set(o, e), n.toString()
            }
        },
        170953(t, e, n) {
            "use strict";
            n.d(e, {
                isCountryCode: () => r,
                toCountryCode: () => l
            });
            const o = /^[A-Z]{2}$/;

            function r(t) {
                return o.test(t)
            }

            function l(t) {
                if (r(t)) return t;
                throw new Error("Invalid country code")
            }
        },
        852514(t, e, n) {
            "use strict";
            n.d(e, {
                getCountryNameByCountryCode: () => l
            });
            var o = n(93738);
            const r = {
                    EG: () => o.t(null, void 0, n(337437)),
                    BW: () => o.t(null, void 0, n(425378)),
                    IL: () => o.t(null, void 0, n(803354)),
                    NC: () => o.t(null, void 0, n(249588)),
                    TO: () => o.t(null, void 0, n(250555)),
                    IM: () => o.t(null, void 0, n(207825)),
                    DJ: () => o.t(null, void 0, n(507798)),
                    BY: () => o.t(null, void 0, n(523552)),
                    BM: () => o.t(null, void 0, n(314737)),
                    FJ: () => o.t(null, void 0, n(152409)),
                    SM: () => o.t(null, void 0, n(999762)),
                    GY: () => o.t(null, void 0, n(242116)),
                    AD: () => o.t(null, void 0, n(965213)),
                    GD: () => o.t(null, void 0, n(932086)),
                    BB: () => o.t(null, void 0, n(829387)),
                    NE: () => o.t(null, void 0, n(592189)),
                    AR: () => o.t(null, void 0, n(857587)),
                    JM: () => o.t(null, void 0, n(1635)),
                    SI: () => o.t(null, void 0, n(721821)),
                    LT: () => o.t(null, void 0, n(892100)),
                    IQ: () => o.t(null, void 0, n(371746)),
                    YE: () => o.t(null, void 0, n(409384)),
                    RU: () => o.t(null, void 0, n(934883)),
                    HR: () => o.t(null, void 0, n(4074)),
                    LU: () => o.t(null, void 0, n(975447)),
                    IR: () => o.t(null, void 0, n(337359)),
                    ZW: () => o.t(null, void 0, n(959155)),
                    VE: () => o.t(null, void 0, n(643503)),
                    GW: () => o.t(null, void 0, n(831734)),
                    DK: () => o.t(null, void 0, n(852501)),
                    BN: () => o.t(null, void 0, n(391906)),
                    GL: () => o.t(null, void 0, n(318399)),
                    MK: () => o.t(null, void 0, n(459108)),
                    BZ: () => o.t(null, void 0, n(787701)),
                    SY: () => o.t(null, void 0, n(274485)),
                    BA: () => o.t(null, void 0, n(970691)),
                    HT: () => o.t(null, void 0, n(894709)),
                    TJ: () => o.t(null, void 0, n(968458)),
                    MD: () => o.t(null, void 0, n(321336)),
                    UA: () => o.t(null, void 0, n(317475)),
                    PS: () => o.t(null, void 0, n(914603)),
                    PH: () => o.t(null, void 0, n(613647)),
                    VN: () => o.t(null, void 0, n(85221)),
                    MR: () => o.t(null, void 0, n(667996)),
                    NG: () => o.t(null, void 0, n(849868)),
                    TG: () => o.t(null, void 0, n(832448)),
                    CL: () => o.t(null, void 0, n(904338)),
                    SB: () => o.t(null, void 0, n(18178)),
                    CZ: () => o.t(null, void 0, n(129808)),
                    AM: () => o.t(null, void 0, n(779952)),
                    PK: () => o.t(null, void 0, n(844436)),
                    AO: () => o.t(null, void 0, n(77720)),
                    DM: () => o.t(null, void 0, n(194326)),
                    SS: () => o.t(null, void 0, n(457186)),
                    LC: () => o.t(null, void 0, n(411558)),
                    MC: () => o.t(null, void 0, n(208904)),
                    JP: () => o.t(null, void 0, n(200068)),
                    ZM: () => o.t(null, void 0, n(867393)),
                    AU: () => o.t(null, void 0, n(279233)),
                    NZ: () => o.t(null, void 0, n(4216)),
                    BF: () => o.t(null, void 0, n(198297)),
                    FR: () => o.t(null, void 0, n(136238)),
                    TW: () => o.t(null, void 0, n(273157)),
                    ID: () => o.t(null, void 0, n(802975)),
                    UY: () => o.t(null, void 0, n(928553)),
                    BS: () => o.t(null, void 0, n(335259)),
                    EU: () => o.t(null, void 0, n(535146)),
                    MY: () => o.t(null, void 0, n(627967)),
                    DO: () => o.t(null, void 0, n(818604)),
                    VU: () => o.t(null, void 0, n(416257)),
                    ME: () => o.t(null, void 0, n(739365)),
                    NL: () => o.t(null, void 0, n(616862)),
                    CR: () => o.t(null, void 0, n(268844)),
                    LR: () => o.t(null, void 0, n(6621)),
                    OM: () => o.t(null, void 0, n(285293)),
                    BG: () => o.t(null, void 0, n(714031)),
                    GT: () => o.t(null, void 0, n(877487)),
                    TN: () => o.t(null, void 0, n(67759)),
                    SG: () => o.t(null, void 0, n(643795)),
                    BI: () => o.t(null, void 0, n(75822)),
                    CG: () => o.t(null, void 0, n(351316)),
                    CM: () => o.t(null, void 0, n(977028)),
                    TM: () => o.t(null, void 0, n(735683)),
                    LV: () => o.t(null, void 0, n(282773)),
                    SO: () => o.t(null, void 0, n(60057)),
                    KM: () => o.t(null, void 0, n(484136)),
                    CU: () => o.t(null, void 0, n(769140)),
                    CF: () => o.t(null, void 0, n(77478)),
                    CI: () => o.t(null, void 0, n(285182)),
                    AF: () => o.t(null, void 0, n(993101)),
                    AW: () => o.t(null, void 0, n(114756)),
                    IS: () => o.t(null, void 0, n(440188)),
                    ZA: () => o.t(null, void 0, n(310082)),
                    EC: () => o.t(null, void 0, n(413397)),
                    KP: () => o.t(null, void 0, n(856232)),
                    TR: () => o.t(null, void 0, n(631810)),
                    CH: () => o.t(null, void 0, n(733971)),
                    AT: () => o.t(null, void 0, n(238278)),
                    GM: () => o.t(null, void 0, n(708785)),
                    BJ: () => o.t(null, void 0, n(588848)),
                    KZ: () => o.t(null, void 0, n(277560)),
                    BO: () => o.t(null, void 0, n(931304)),
                    VC: () => o.t(null, void 0, n(63696)),
                    MO: () => o.t(null, void 0, n(532269)),
                    HU: () => o.t(null, void 0, n(661366)),
                    MW: () => o.t(null, void 0, n(245948)),
                    TT: () => o.t(null, void 0, n(31487)),
                    FO: () => o.t(null, void 0, n(452487)),
                    BH: () => o.t(null, void 0, n(578665)),
                    PT: () => o.t(null, void 0, n(39894)),
                    PG: () => o.t(null, void 0, n(725697)),
                    IN: () => o.t(null, void 0, n(372520)),
                    LK: () => o.t(null, void 0, n(804766)),
                    QA: () => o.t(null, void 0, n(933753)),
                    GA: () => o.t(null, void 0, n(367690)),
                    MT: () => o.t(null, void 0, n(563237)),
                    NI: () => o.t(null, void 0, n(623440)),
                    BD: () => o.t(null, void 0, n(452015)),
                    KR: () => o.t(null, void 0, n(587752)),
                    KG: () => o.t(null, void 0, n(458660)),
                    GR: () => o.t(null, void 0, n(793289)),
                    SC: () => o.t(null, void 0, n(420821)),
                    NO: () => o.t(null, void 0, n(845523)),
                    EE: () => o.t(null, void 0, n(94120)),
                    DZ: () => o.t(null, void 0, n(296181)),
                    KY: () => o.t(null, void 0, n(641026)),
                    SE: () => o.t(null, void 0, n(369963)),
                    RS: () => o.t(null, void 0, n(718529)),
                    PY: () => o.t(null, void 0, n(420135)),
                    SL: () => o.t(null, void 0, n(164992)),
                    GQ: () => o.t(null, void 0, n(746524)),
                    SD: () => o.t(null, void 0, n(974404)),
                    BE: () => o.t(null, void 0, n(83324)),
                    ML: () => o.t(null, void 0, n(623465)),
                    KE: () => o.t(null, void 0, n(814966)),
                    DE: () => o.t(null, void 0, n(466698)),
                    CA: () => o.t(null, void 0, n(15189)),
                    LS: () => o.t(null, void 0, n(653395)),
                    UZ: () => o.t(null, void 0, n(783970)),
                    RW: () => o.t(null, void 0, n(758297)),
                    MA: () => o.t(null, void 0, n(721433)),
                    ET: () => o.t(null, void 0, n(33191)),
                    TD: () => o.t(null, void 0, n(48355)),
                    US: () => o.t(null, void 0, n(301117)),
                    LA: () => o.t(null, void 0, n(591180)),
                    ES: () => o.t(null, void 0, n(788321)),
                    PR: () => o.t(null, void 0, n(843327)),
                    AL: () => o.t(null, void 0, n(280025)),
                    SV: () => o.t(null, void 0, n(880872)),
                    BR: () => o.t(null, void 0, n(612967)),
                    LY: () => o.t(null, void 0, n(555352)),
                    LB: () => o.t(null, void 0, n(945613)),
                    PL: () => o.t(null, void 0, n(968609)),
                    CN: () => o.t(null, void 0, n(602519)),
                    WW: () => o.t(null, void 0, n(643075)),
                    MM: () => o.t(null, void 0, n(23943)),
                    MG: () => o.t(null, void 0, n(660188)),
                    AZ: () => o.t(null, void 0, n(46817)),
                    FI: () => o.t(null, void 0, n(976454)),
                    XK: () => o.t(null, void 0, n(67686)),
                    MV: () => o.t(null, void 0, n(331615)),
                    NP: () => o.t(null, void 0, n(471288)),
                    CO: () => o.t(null, void 0, n(135867)),
                    GN: () => o.t(null, void 0, n(436455)),
                    TH: () => o.t(null, void 0, n(553044)),
                    KH: () => o.t(null, void 0, n(555489)),
                    HN: () => o.t(null, void 0, n(202816)),
                    MN: () => o.t(null, void 0, n(913709)),
                    UG: () => o.t(null, void 0, n(588693)),
                    IE: () => o.t(null, void 0, n(711527)),
                    AG: () => o.t(null, void 0, n(74589)),
                    SK: () => o.t(null, void 0, n(263432)),
                    HK: () => o.t(null, void 0, n(463779)),
                    MZ: () => o.t(null, void 0, n(100026)),
                    PA: () => o.t(null, void 0, n(100729)),
                    MX: () => o.t(null, void 0, n(865700)),
                    TZ: () => o.t(null, void 0, n(498183)),
                    JO: () => o.t(null, void 0, n(583009)),
                    GE: () => o.t(null, void 0, n(795951)),
                    CV: () => o.t(null, void 0, n(25973)),
                    WS: () => o.t(null, void 0, n(598963)),
                    NA: () => o.t(null, void 0, n(570618)),
                    PE: () => o.t(null, void 0, n(851111)),
                    RO: () => o.t(null, void 0, n(905945)),
                    KW: () => o.t(null, void 0, n(395130)),
                    IT: () => o.t(null, void 0, n(898163)),
                    GH: () => o.t(null, void 0, n(498679)),
                    BT: () => o.t(null, void 0, n(284442)),
                    LI: () => o.t(null, void 0, n(386667)),
                    MU: () => o.t(null, void 0, n(150054)),
                    SN: () => o.t(null, void 0, n(224289)),
                    GB: () => o.t(null, void 0, n(28273)),
                    KI: () => o.t(null, void 0, n(446293)),
                    ER: () => o.t(null, void 0, n(730873)),
                    CY: () => o.t(null, void 0, n(634737)),
                    AE: () => o.t(null, void 0, n(249091)),
                    CD: () => o.t(null, void 0, n(322588)),
                    TL: () => o.t(null, void 0, n(422843)),
                    SZ: () => o.t(null, void 0, n(670580)),
                    ST: () => o.t(null, void 0, n(279382)),
                    SA: () => o.t(null, void 0, n(761523)),
                    AI: () => o.t(null, void 0, n(854902)),
                    AN: () => o.t(null, void 0, n(431760)),
                    AP: () => o.t(null, void 0, n(78947)),
                    AQ: () => o.t(null, void 0, n(297570)),
                    AS: () => o.t(null, void 0, n(104553)),
                    AX: () => o.t(null, void 0, n(368836)),
                    BL: () => o.t(null, void 0, n(210337)),
                    BQ: () => o.t(null, void 0, n(557235)),
                    BV: () => o.t(null, void 0, n(730763)),
                    CC: () => o.t(null, void 0, n(325732)),
                    CK: () => o.t(null, void 0, n(708859)),
                    CS: () => o.t(null, void 0, n(837059)),
                    CW: () => o.t(null, void 0, n(589417)),
                    CX: () => o.t(null, void 0, n(956464)),
                    DD: () => o.t(null, void 0, n(323923)),
                    EH: () => o.t(null, void 0, n(881277)),
                    FK: () => o.t(null, void 0, n(993475)),
                    FM: () => o.t(null, void 0, n(84292)),
                    GF: () => o.t(null, void 0, n(976079)),
                    GG: () => o.t(null, void 0, n(408916)),
                    GI: () => o.t(null, void 0, n(771017)),
                    GS: () => o.t(null, void 0, n(447854)),
                    GU: () => o.t(null, void 0, n(544325)),
                    HM: () => o.t(null, void 0, n(858123)),
                    IO: () => o.t(null, void 0, n(744246)),
                    JE: () => o.t(null, void 0, n(118598)),
                    KN: () => o.t(null, void 0, n(576975)),
                    MF: () => o.t(null, void 0, n(945332)),
                    MH: () => o.t(null, void 0, n(477843)),
                    MP: () => o.t(null, void 0, n(612557)),
                    MQ: () => o.t(null, void 0, n(135152)),
                    MS: () => o.t(null, void 0, n(333262)),
                    NF: () => o.t(null, void 0, n(967412)),
                    NR: () => o.t(null, void 0, n(473437)),
                    NU: () => o.t(null, void 0, n(907470)),
                    PF: () => o.t(null, void 0, n(863825)),
                    PM: () => o.t(null, void 0, n(797035)),
                    PN: () => o.t(null, void 0, n(601643)),
                    PW: () => o.t(null, void 0, n(798476)),
                    RE: () => o.t(null, void 0, n(713564)),
                    SH: () => o.t(null, void 0, n(554131)),
                    SJ: () => o.t(null, void 0, n(973915)),
                    SR: () => o.t(null, void 0, n(818837)),
                    SU: () => o.t(null, void 0, n(157599)),
                    SX: () => o.t(null, void 0, n(301729)),
                    TC: () => o.t(null, void 0, n(970624)),
                    TF: () => o.t(null, void 0, n(328607)),
                    TK: () => o.t(null, void 0, n(104177)),
                    TV: () => o.t(null, void 0, n(430134)),
                    UM: () => o.t(null, void 0, n(736799)),
                    VA: () => o.t(null, void 0, n(120447)),
                    VD: () => o.t(null, void 0, n(262227)),
                    VG: () => o.t(null, void 0, n(653340)),
                    VI: () => o.t(null, void 0, n(132396)),
                    WF: () => o.t(null, void 0, n(590505)),
                    XP: () => o.t(null, void 0, n(402395)),
                    XR: () => o.t(null, void 0, n(477242)),
                    XS: () => o.t(null, void 0, n(50247)),
                    XT: () => o.t(null, void 0, n(484684)),
                    XU: () => o.t(null, void 0, n(306171)),
                    XV: () => o.t(null, void 0, n(453764)),
                    XW: () => o.t(null, void 0, n(430614)),
                    XY: () => o.t(null, void 0, n(649073)),
                    XZ: () => o.t(null, void 0, n(720701)),
                    YD: () => o.t(null, void 0, n(461266)),
                    YT: () => o.t(null, void 0, n(483149)),
                    YU: () => o.t(null, void 0, n(111463))
                },
                l = t => {
                    const e = r[t.toUpperCase()];
                    return e ? e() : t
                }
        },
        74001(t, e, n) {
            "use strict";
            n.d(e, {
                roundToThirdDigit: () => r
            });
            var o = n(184267);

            function r(t, e) {
                const n = Math.abs(Math.round(1e3 * t) / 1e3),
                    [, r] = n.toFixed(3).split(".");
                return `${t<0?"−":""}${(!e&&r.endsWith("0")?new o.NumericFormatter({precision:2}):new o.NumericFormatter({precision:3})).format(n)}`
            }
        },
        136369(t, e, n) {
            "use strict";
            n.d(e, {
                IconQuestionInformation: () => b,
                IconQuestionInformationButton: () => _,
                IconQuestionInformationIcon: () => C,
                IconQuestionInformationIntent: () => w
            });
            var o = n(413274),
                r = n(779474),
                l = n(914487),
                i = n.n(l),
                u = n(867481),
                a = n(715639),
                s = n(785995),
                c = n.n(s),
                d = n(527219),
                v = n.n(d),
                p = n(673065),
                f = n.n(p),
                m = n(400046),
                h = n.n(m),
                g = n(12031);
            const y = "small";
            var w = function(t) {
                    return t.Default = "default", t.Danger = "danger", t.Warning = "warning", t.Success = "success", t.Neutral = "neutral", t.NeutralLight = "neutral-light", t
                }({}),
                C = function(t) {
                    return t.Info = "info", t.Question = "question", t.Check = "check", t.Exclamation = "exclamation", t
                }({});
            const S = {
                    info: v(),
                    question: c(),
                    check: f(),
                    exclamation: h()
                },
                M = r.forwardRef((t, e) => (0, o.jsx)("span", { ...t,
                    ref: e,
                    className: i()(t.className, g.default["no-active-state"])
                })),
                b = r.forwardRef((t, e) => {
                    const {
                        icon: n = "exclamation",
                        intent: r = "default",
                        ariaLabel: l,
                        tooltip: s,
                        className: c,
                        renderComponent: d = M,
                        tabIndex: v = 0,
                        size: p = y,
                        onFocus: f,
                        onBlur: m,
                        onClick: h,
                        ...w
                    } = t, C = S[n] ? ? n, b = d;
                    return (0, o.jsx)(b, {
                        className: i()(c, g.default.iconWrapper, g.default[r], g.default[p]),
                        title: s,
                        ref: e,
                        tabIndex: v,
                        onFocus: f,
                        onBlur: m,
                        onClick: h,
                        ...(0, a.filterDataProps)(w),
                        children: (0, o.jsx)(u.Icon, {
                            "aria-hidden": !l,
                            "aria-label": l,
                            icon: C,
                            className: g.default.icon
                        })
                    })
                });

            function _(t) {
                const {
                    icon: e = "exclamation",
                    intent: n = "default",
                    size: r = y,
                    onClick: l,
                    onMouseEnter: a,
                    onMouseLeave: s,
                    onFocus: c,
                    onBlur: d,
                    reference: v,
                    ariaLabel: p
                } = t, f = S[e] ? ? e;
                return (0, o.jsx)("button", {
                    className: i()(g.default.iconWrapper, g.default[n], g.default[r]),
                    ref: v,
                    onClick: l,
                    onMouseEnter: a,
                    onMouseLeave: s,
                    onFocus: c,
                    onBlur: d,
                    "aria-label": p,
                    children: (0, o.jsx)(u.Icon, {
                        icon: f,
                        className: g.default.icon
                    })
                })
            }
        },
        867481(t, e, n) {
            "use strict";
            n.d(e, {
                Icon: () => r
            });
            var o = n(413274);
            const r = n(779474).forwardRef((t, e) => {
                const {
                    icon: n = "",
                    title: r,
                    ariaLabel: l,
                    ariaLabelledby: i,
                    ariaHidden: u,
                    ...a
                } = t, s = !!(r || l || i);
                return (0, o.jsx)("span", {
                    role: "img",
                    ...a,
                    ref: e,
                    "aria-label": l,
                    "aria-labelledby": i,
                    "aria-hidden": u || !s,
                    title: r,
                    dangerouslySetInnerHTML: {
                        __html: n
                    }
                })
            })
        },
        715639(t, e, n) {
            "use strict";

            function o(t) {
                return l(t, i)
            }

            function r(t) {
                return l(t, u)
            }

            function l(t, e) {
                const n = Object.entries(t).filter(e),
                    o = {};
                for (const [t, e] of n) o[t] = e;
                return o
            }

            function i(t) {
                const [e, n] = t;
                return 0 === e.indexOf("data-") && "string" == typeof n
            }

            function u(t) {
                return 0 === t[0].indexOf("aria-")
            }

            function a(t, e) {
                const n = o(t);
                return e && (n["data-qa-id"] = e), n
            }
            n.d(e, {
                filterAriaProps: () => r,
                filterCheckedDataProps: () => a,
                filterDataProps: () => o,
                filterProps: () => l,
                isAriaAttribute: () => u,
                isDataAttribute: () => i
            })
        },
        278034(t, e, n) {
            "use strict";
            var o = n(779474),
                r = Symbol.for("react.element"),
                l = Symbol.for("react.fragment"),
                i = Object.prototype.hasOwnProperty,
                u = o.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
                a = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function s(t, e, n) {
                var o, l = {},
                    s = null,
                    c = null;
                for (o in void 0 !== n && (s = "" + n), void 0 !== e.key && (s = "" + e.key),
                    void 0 !== e.ref && (c = e.ref), e) i.call(e, o) && !a.hasOwnProperty(o) && (l[o] = e[o]);
                if (t && t.defaultProps)
                    for (o in e = t.defaultProps) void 0 === l[o] && (l[o] = e[o]);
                return {
                    $$typeof: r,
                    type: t,
                    key: s,
                    ref: c,
                    props: l,
                    _owner: u.current
                }
            }
            e.Fragment = l, e.jsx = s, e.jsxs = s
        },
        122749(t, e) {
            "use strict";
            var n = Symbol.for("react.element"),
                o = Symbol.for("react.portal"),
                r = Symbol.for("react.fragment"),
                l = Symbol.for("react.strict_mode"),
                i = Symbol.for("react.profiler"),
                u = Symbol.for("react.provider"),
                a = Symbol.for("react.context"),
                s = Symbol.for("react.forward_ref"),
                c = Symbol.for("react.suspense"),
                d = Symbol.for("react.memo"),
                v = Symbol.for("react.lazy"),
                p = Symbol.iterator;
            var f = {
                    isMounted: function() {
                        return !1
                    },
                    enqueueForceUpdate: function() {},
                    enqueueReplaceState: function() {},
                    enqueueSetState: function() {}
                },
                m = Object.assign,
                h = {};

            function g(t, e, n) {
                this.props = t, this.context = e, this.refs = h, this.updater = n || f
            }

            function y() {}

            function w(t, e, n) {
                this.props = t, this.context = e, this.refs = h, this.updater = n || f
            }
            g.prototype.isReactComponent = {}, g.prototype.setState = function(t, e) {
                if ("object" != typeof t && "function" != typeof t && null != t) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
                this.updater.enqueueSetState(this, t, e, "setState")
            }, g.prototype.forceUpdate = function(t) {
                this.updater.enqueueForceUpdate(this, t, "forceUpdate")
            }, y.prototype = g.prototype;
            var C = w.prototype = new y;
            C.constructor = w, m(C, g.prototype), C.isPureReactComponent = !0;
            var S = Array.isArray,
                M = Object.prototype.hasOwnProperty,
                b = {
                    current: null
                },
                _ = {
                    key: !0,
                    ref: !0,
                    __self: !0,
                    __source: !0
                };

            function E(t, e, o) {
                var r, l = {},
                    i = null,
                    u = null;
                if (null != e)
                    for (r in void 0 !== e.ref && (u = e.ref), void 0 !== e.key && (i = "" + e.key), e) M.call(e, r) && !_.hasOwnProperty(r) && (l[r] = e[r]);
                var a = arguments.length - 2;
                if (1 === a) l.children = o;
                else if (1 < a) {
                    for (var s = Array(a), c = 0; c < a; c++) s[c] = arguments[c + 2];
                    l.children = s
                }
                if (t && t.defaultProps)
                    for (r in a = t.defaultProps) void 0 === l[r] && (l[r] = a[r]);
                return {
                    $$typeof: n,
                    type: t,
                    key: i,
                    ref: u,
                    props: l,
                    _owner: b.current
                }
            }

            function x(t) {
                return "object" == typeof t && null !== t && t.$$typeof === n
            }
            var A = /\/+/g;

            function T(t, e) {
                return "object" == typeof t && null !== t && null != t.key ? function(t) {
                    var e = {
                        "=": "=0",
                        ":": "=2"
                    };
                    return "$" + t.replace(/[=:]/g, function(t) {
                        return e[t]
                    })
                }("" + t.key) : e.toString(36)
            }

            function N(t, e, r, l, i) {
                var u = typeof t;
                "undefined" !== u && "boolean" !== u || (t = null);
                var a = !1;
                if (null === t) a = !0;
                else switch (u) {
                    case "string":
                    case "number":
                        a = !0;
                        break;
                    case "object":
                        switch (t.$$typeof) {
                            case n:
                            case o:
                                a = !0
                        }
                }
                if (a) return i = i(a = t), t = "" === l ? "." + T(a, 0) : l, S(i) ? (r = "", null != t && (r = t.replace(A, "$&/") + "/"), N(i, e, r, "", function(t) {
                    return t
                })) : null != i && (x(i) && (i = function(t, e) {
                    return {
                        $$typeof: n,
                        type: t.type,
                        key: e,
                        ref: t.ref,
                        props: t.props,
                        _owner: t._owner
                    }
                }(i, r + (!i.key || a && a.key === i.key ? "" : ("" + i.key).replace(A, "$&/") + "/") + t)), e.push(i)), 1;
                if (a = 0, l = "" === l ? "." : l + ":", S(t))
                    for (var s = 0; s < t.length; s++) {
                        var c = l + T(u = t[s], s);
                        a += N(u, e, r, c, i)
                    } else if (c = function(t) {
                            return null === t || "object" != typeof t ? null : "function" == typeof(t = p && t[p] || t["@@iterator"]) ? t : null
                        }(t), "function" == typeof c)
                        for (t = c.call(t),
                            s = 0; !(u = t.next()).done;) a += N(u = u.value, e, r, c = l + T(u, s++), i);
                    else if ("object" === u) throw e = String(t), Error("Objects are not valid as a React child (found: " + ("[object Object]" === e ? "object with keys {" + Object.keys(t).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead.");
                return a
            }

            function I(t, e, n) {
                if (null == t) return t;
                var o = [],
                    r = 0;
                return N(t, o, "", "", function(t) {
                    return e.call(n, t, r++)
                }), o
            }

            function F(t) {
                if (-1 === t._status) {
                    var e = t._result;
                    (e = e()).then(function(e) {
                        0 !== t._status && -1 !== t._status || (t._status = 1, t._result = e)
                    }, function(e) {
                        0 !== t._status && -1 !== t._status || (t._status = 2, t._result = e)
                    }), -1 === t._status && (t._status = 0, t._result = e)
                }
                if (1 === t._status) return t._result.default;
                throw t._result
            }
            var k = {
                    current: null
                },
                D = {
                    transition: null
                },
                P = {
                    ReactCurrentDispatcher: k,
                    ReactCurrentBatchConfig: D,
                    ReactCurrentOwner: b
                };
            e.Children = {
                map: I,
                forEach: function(t, e, n) {
                    I(t, function() {
                        e.apply(this, arguments)
                    }, n)
                },
                count: function(t) {
                    var e = 0;
                    return I(t, function() {
                        e++
                    }), e
                },
                toArray: function(t) {
                    return I(t, function(t) {
                        return t
                    }) || []
                },
                only: function(t) {
                    if (!x(t)) throw Error("React.Children.only expected to receive a single React element child.");
                    return t
                }
            }, e.Component = g, e.Fragment = r, e.Profiler = i, e.PureComponent = w, e.StrictMode = l, e.Suspense = c, e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = P, e.cloneElement = function(t, e, o) {
                if (null == t) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + t + ".");
                var r = m({}, t.props),
                    l = t.key,
                    i = t.ref,
                    u = t._owner;
                if (null != e) {
                    if (void 0 !== e.ref && (i = e.ref, u = b.current), void 0 !== e.key && (l = "" + e.key), t.type && t.type.defaultProps) var a = t.type.defaultProps;
                    for (s in e) M.call(e, s) && !_.hasOwnProperty(s) && (r[s] = void 0 === e[s] && void 0 !== a ? a[s] : e[s])
                }
                var s = arguments.length - 2;
                if (1 === s) r.children = o;
                else if (1 < s) {
                    a = Array(s);
                    for (var c = 0; c < s; c++) a[c] = arguments[c + 2];
                    r.children = a
                }
                return {
                    $$typeof: n,
                    type: t.type,
                    key: l,
                    ref: i,
                    props: r,
                    _owner: u
                }
            }, e.createContext = function(t) {
                return (t = {
                    $$typeof: a,
                    _currentValue: t,
                    _currentValue2: t,
                    _threadCount: 0,
                    Provider: null,
                    Consumer: null,
                    _defaultValue: null,
                    _globalName: null
                }).Provider = {
                    $$typeof: u,
                    _context: t
                }, t.Consumer = t
            }, e.createElement = E, e.createFactory = function(t) {
                var e = E.bind(null, t);
                return e.type = t, e
            }, e.createRef = function() {
                return {
                    current: null
                }
            }, e.forwardRef = function(t) {
                return {
                    $$typeof: s,
                    render: t
                }
            }, e.isValidElement = x, e.lazy = function(t) {
                return {
                    $$typeof: v,
                    _payload: {
                        _status: -1,
                        _result: t
                    },
                    _init: F
                }
            }, e.memo = function(t, e) {
                return {
                    $$typeof: d,
                    type: t,
                    compare: void 0 === e ? null : e
                }
            }, e.startTransition = function(t) {
                var e = D.transition;
                D.transition = {};
                try {
                    t()
                } finally {
                    D.transition = e
                }
            }, e.unstable_act = function() {
                throw Error("act(...) is not supported in production builds of React.")
            }, e.useCallback = function(t, e) {
                return k.current.useCallback(t, e)
            }, e.useContext = function(t) {
                return k.current.useContext(t)
            }, e.useDebugValue = function() {}, e.useDeferredValue = function(t) {
                return k.current.useDeferredValue(t)
            }, e.useEffect = function(t, e) {
                return k.current.useEffect(t, e)
            }, e.useId = function() {
                return k.current.useId()
            }, e.useImperativeHandle = function(t, e, n) {
                return k.current.useImperativeHandle(t, e, n)
            }, e.useInsertionEffect = function(t, e) {
                return k.current.useInsertionEffect(t, e)
            }, e.useLayoutEffect = function(t, e) {
                return k.current.useLayoutEffect(t, e)
            }, e.useMemo = function(t, e) {
                return k.current.useMemo(t, e)
            }, e.useReducer = function(t, e, n) {
                return k.current.useReducer(t, e, n)
            }, e.useRef = function(t) {
                return k.current.useRef(t)
            }, e.useState = function(t) {
                return k.current.useState(t)
            }, e.useSyncExternalStore = function(t, e, n) {
                return k.current.useSyncExternalStore(t, e, n)
            }, e.useTransition = function() {
                return k.current.useTransition()
            }, e.version = "18.2.0"
        },
        779474(t, e, n) {
            "use strict";
            t.exports = n(122749)
        },
        413274(t, e, n) {
            "use strict";
            t.exports = n(278034)
        },
        268090(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M14 2a12 12 0 1 1 0 24 12 12 0 1 1 0-24m0 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 1 1 0-21"/><path fill="currentColor" fill-rule="evenodd" d="M10 9h4a5 5 0 0 1 0 10h-4zm1.5 1.5H14a3.5 3.5 0 0 1 0 7h-2.5z"/></svg>'
        },
        462741(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M14 2a12 12 0 1 1 0 24 12 12 0 1 1 0-24m0 1.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 1 1 0-21"/><path fill="currentColor" d="M11.92 19.62Q12.8 20 14 20q1.23 0 2.12-.41t1.39-1.14q.5-.75.49-1.76v-.01q0-.8-.32-1.36a2.4 2.4 0 0 0-.99-.96 6 6 0 0 0-1.75-.62l-1.11-.24q-.63-.15-1.03-.34t-.59-.49q-.18-.27-.18-.65v-.01q0-.45.25-.77.25-.31.69-.49.45-.18 1.01-.18.58 0 1.03.18.44.18.7.49.2.22.29.51h1.78a3 3 0 0 0-.51-1.31 3.4 3.4 0 0 0-1.31-1.05A5 5 0 0 0 13.99 9q-1.11 0-1.97.4t-1.34 1.1a2.8 2.8 0 0 0-.49 1.64q0 .78.32 1.38t.98 1.01 1.71.63l1.1.23q1 .21 1.43.58.44.36.44.92v.01q0 .45-.27.8-.27.34-.75.54-.47.2-1.1.19-.64 0-1.15-.18-.5-.2-.81-.52-.2-.21-.28-.48H10q.1.73.54 1.32.51.67 1.38 1.05"/></svg>'
        },
        468950(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M8.21 3h11.58A5.2 5.2 0 0 1 25 8.21v11.58A5.2 5.2 0 0 1 19.79 25H8.21A5.2 5.2 0 0 1 3 19.79v-2.75c.49.05.98.32 1.5.56v2.19a3.7 3.7 0 0 0 3.71 3.71h11.58a3.7 3.7 0 0 0 3.71-3.71V8.21a3.7 3.7 0 0 0-3.71-3.71H8.21A3.7 3.7 0 0 0 4.5 8.21v2.19A4 4 0 0 0 3 9.92V8.21A5.2 5.2 0 0 1 8.21 3"/><path fill="currentColor" fill-rule="evenodd" d="M6.1 13.77c-1.19 0-2.24-1.06-3.25-1.06-.82 0-1.44.31-1.85.83v-1.63a2.5 2.5 0 0 1 1.9-.83c1.19 0 2.24 1.06 3.25 1.06q1.22-.02 1.85-.83v1.64c-.41.47-1.04.82-1.9.82m0 3.15c-1.19 0-2.24-1.06-3.25-1.06q-1.23.02-1.85.83v-1.58a2.4 2.4 0 0 1 1.9-.82c1.19 0 2.24 1.06 3.25 1.06.81 0 1.44-.31 1.85-.83v1.57c-.41.46-1.04.83-1.9.83"/><path fill="currentColor" d="M11 9h6v1.5h-4.5V13H16v1.5h-3.5v3H17V19h-6z"/></svg>'
        },
        517788(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M8.21 3h11.58A5.2 5.2 0 0 1 25 8.21v11.58A5.2 5.2 0 0 1 19.79 25H8.21A5.2 5.2 0 0 1 3 19.79V8.21A5.2 5.2 0 0 1 8.21 3m0 1.5h11.58a3.7 3.7 0 0 1 3.71 3.71v11.58a3.7 3.7 0 0 1-3.71 3.71H8.21a3.7 3.7 0 0 1-3.71-3.71V8.21A3.7 3.7 0 0 1 8.21 4.5"/><path fill="currentColor" d="M11 9h6v1.5h-4.5V13H16v1.5h-3.5v3H17V19h-6z"/></svg>'
        },
        360372(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M23.5 8.21c0-1.5-.38-2.36-.86-2.85-.49-.48-1.35-.86-2.85-.86H8.21c-1.5 0-2.36.38-2.85.86-.48.49-.86 1.35-.86 2.85V18.4q.02.66.23.99.2.36.76.69l7.37 4.04c.79.43 1.49.43 2.28 0l7.37-4.04q.57-.33.76-.69.21-.33.23-.99zM25 18.4q0 2.02-1.77 2.99l-7.36 4.04a3.6 3.6 0 0 1-3.5.12l-.24-.12-7.36-4.04A3.2 3.2 0 0 1 3 18.4V8.21Q3 3.17 7.89 3h11.9q5.2 0 5.21 5.21z"/><path fill="currentColor" d="M11 9h6v1.5h-4.5V13H16v1.5h-3.5v3H17V19h-6z"/></svg>'
        },
        525807(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M19.79 23.5V25H8.21v-1.5zm3.71-3.71V9.6q-.02-.66-.23-.99a2 2 0 0 0-.76-.69l-7.37-4.04a2.2 2.2 0 0 0-2.28 0L5.49 7.92q-.57.33-.76.69-.21.33-.23.99v10.19c0 1.5.38 2.36.86 2.85.49.48 1.35.86 2.85.86V25l-.32-.01Q3 24.83 3 19.79V9.6q0-2.02 1.77-2.99l7.36-4.04a3.7 3.7 0 0 1 3.74 0l7.36 4.04A3.2 3.2 0 0 1 25 9.6v10.19q0 5.05-4.89 5.2l-.32.01v-1.5c1.5 0 2.36-.38 2.85-.86.48-.49.86-1.35.86-2.85"/><path fill="currentColor" d="M11 10h6v1.5h-4.5V14H16v1.5h-3.5v3H17V20h-6z"/></svg>'
        },
        673065(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm4-9.97L11.9 6 8.3 9.82 6.1 7.46 4.99 8.5 8.32 12 13 7.03Z"/></svg>'
        },
        400046(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM9 4c-.79 0-1.38.7-1.25 1.48l.67 4.03a.59.59 0 0 0 1.16 0l.67-4.03A1.27 1.27 0 0 0 9 4Zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>'
        },
        527219(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm1-12a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM8.5 9.5H7V8h3v6H8.5V9.5Z"/></svg>'
        },
        785995(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm-1-4a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm2.83-3.52c-.49.43-.97.85-1.06 1.52H8.26c.08-1.18.74-1.69 1.32-2.13.49-.38.92-.71.92-1.37C10.5 6.67 9.82 6 9 6s-1.5.67-1.5 1.5V8H6v-.5a3 3 0 1 1 6 0c0 .96-.6 1.48-1.17 1.98Z"/></svg>'
        },
        241532(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M7.635 3.135A7 7 0 0 1 16 10.001h-1a6.003 6.003 0 0 0-7.17-5.885A6 6 0 0 0 9 16v1A7.001 7.001 0 0 1 4.05 5.05a7 7 0 0 1 3.585-1.916M14 14.001h2v1h-2v2h-1v-2h-2v-1h2v-2h1zm-4-3H7v-1h2V7h1zM4.836 1.697l-3.62 3.716L.5 4.716 4.12 1zm12.661 3.018-.717.698-3.619-3.716.717-.698z"/></svg>'
        },
        435273(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M12.57 5.5h-.07a3.5 3.5 0 1 0 .07 7A4.98 4.98 0 0 1 4 9a5 5 0 0 1 8.57-3.5z"/></svg>'
        },
        551430(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M12.22 11.78A3.47 3.47 0 0 0 9 6.98a3.48 3.48 0 0 0-3.22 4.8 6.97 6.97 0 0 1 6.44 0zM4.18 9.83L2.1 9.28l.33-1.24 2.07.55-.33 1.24zM6.38 6.36l-.9-1.94 1.16-.54.9 1.94-1.16.54zM10.46 5.82l.9-1.94 1.16.54-.9 1.94-1.16-.54zM13.49 8.6l2.07-.56.33 1.24-2.07.55-.33-1.24z"/></svg>'
        },
        981561(t) {
            "use strict";
            t.exports = JSON.parse('{"light":"#cc2f3c26","dark":"#f2364533"}')
        },
        997968(t) {
            "use strict";
            t.exports = JSON.parse('{"light":"#F23645","dark":"#F23645"}')
        },
        41237(t) {
            "use strict";
            t.exports = JSON.parse('{"light":"#707070","dark":"#8C8C8C"}')
        },
        632127(t) {
            "use strict";
            t.exports = JSON.parse('{"light":"#FF9800","dark":"#FF9800"}')
        },
        334650(t) {
            "use strict";
            t.exports = JSON.parse('{"light":"#2962FF","dark":"#2962FF"}')
        },
        738557(t) {
            "use strict";
            t.exports = JSON.parse('{"light":"#707070","dark":"#8C8C8C"}')
        }
    }
]);