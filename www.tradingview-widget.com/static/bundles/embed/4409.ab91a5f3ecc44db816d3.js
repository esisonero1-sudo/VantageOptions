"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [4409], {
        128481(e, t, s) {
            s.d(t, {
                FullSessionScheduleWidget: () => o
            });
            var n = s(779474),
                i = s(21840),
                a = s(97409),
                l = s(466275);
            class o {
                destroy() {
                    this._fullSessionScheduleViewModel.destroy()
                }
                renderer(e, t) {
                    const s = this._source.marketStatusModel() ? .status().value();
                    return s === i.ComputedMarketStatus.Expired || s === i.ComputedMarketStatus.Delisted ? null : (0, n.createElement)(l.FullSessionScheduleRenderer, {
                        key: e,
                        className: t,
                        showAllDays: void 0,
                        sessionDays: this._fullSessionScheduleViewModel.sessionsDays,
                        now: this._fullSessionScheduleViewModel.currentTimeValue(),
                        timezone: this._fullSessionScheduleViewModel.timezone()
                    })
                }
                updateSource(e) {
                    this._source = e, this._fullSessionScheduleViewModel.destroy(), this._fullSessionScheduleViewModel = new a.FullSessionScheduleViewModel(e)
                }
                constructor(e) {
                    this._source = e, this._fullSessionScheduleViewModel = new a.FullSessionScheduleViewModel(e)
                }
            }
        },
        466275(e, t, s) {
            s.d(t, {
                FullSessionScheduleRenderer: () => $
            });
            var n = s(413274),
                i = (s(779474), s(914487)),
                a = s.n(i),
                l = s(826408),
                o = s(93738),
                r = s(482514),
                u = s(102352),
                d = s(276991);
            const c = "wrapper-zhVHCsLf",
                h = "timezone-zhVHCsLf",
                p = "largePadding-zhVHCsLf",
                _ = "sessionDayWrapper-zhVHCsLf",
                m = "nowWrapper-zhVHCsLf",
                y = "now-zhVHCsLf",
                f = "sessionDay-zhVHCsLf",
                g = "weekDay-zhVHCsLf",
                v = "sessionDaySegments-zhVHCsLf",
                S = "timeMarkWrapper-zhVHCsLf",
                T = "timeMarkSegment-zhVHCsLf",
                w = "timeMark-zhVHCsLf",
                E = "timeMarkSegmentAlignByEnds-zhVHCsLf",
                x = "segment-zhVHCsLf",
                V = "small-zhVHCsLf",
                M = "start-zhVHCsLf",
                D = "end-zhVHCsLf",
                C = "active-zhVHCsLf",
                k = "green-zhVHCsLf",
                b = "orange-zhVHCsLf",
                L = "blue-zhVHCsLf",
                N = "purple-zhVHCsLf",
                I = "gray-zhVHCsLf",
                W = "tooltip-zhVHCsLf",
                O = "time-zhVHCsLf",
                z = new WeakMap;

            function P(e) {
                return z.has(e) || z.set(e, (0, u.randomHash)()), (0, l.ensureDefined)(z.get(e))
            }
            const A = new Map([
                    [d.EntryType.Regular, k],
                    [d.EntryType.Pre, b],
                    [d.EntryType.Post, L],
                    [d.EntryType.Overnight, N],
                    [d.EntryType.Close, I]
                ]),
                H = new Map([
                    [d.EntryType.Regular, o.t(null, void 0, s(969449))],
                    [d.EntryType.Pre, o.t(null, void 0, s(428809))],
                    [d.EntryType.Post, o.t(null, void 0, s(14890))],
                    [d.EntryType.Overnight, o.t(null, void 0, s(615783))],
                    [d.EntryType.Close, o.t(null, void 0, s(82983))]
                ]),
                B = o.t(null, void 0, s(84083));

            function R(e) {
                const {
                    segment: t,
                    forceStart: s,
                    forceEnd: i
                } = e, l = t.end.value - t.start.value, o = l < .03, r = {
                    left: 100 * t.start.value + "%",
                    width: `calc(${100*l}% + ${o?2:0}px)`
                }, u = a()(x, A.get(t.type), (s || t.start.isFirstOrLastPoint) && M, (i || t.end.isFirstOrLastPoint) && D, o && V, "common-tooltip-html", "apply-common-tooltip"), d = function(e, t) {
                    return `<div class="${W}">\n\t\t<span class="${A.get(t)}">${H.get(t)}</span>\n\t\t<span class="${O}">${e}</span>\n\t</div>`
                }(t.tooltip, t.type);
                return (0, n.jsx)("div", {
                    className: u,
                    style: r,
                    "data-tooltip": d
                })
            }

            function j(e) {
                const {
                    sessionDay: t
                } = e, s = t.entries.map((e, s) => (0, n.jsx)(R, {
                    segment: e,
                    forceStart: 0 === s && e.type === d.EntryType.Close,
                    forceEnd: s === t.entries.length - 1 && e.type === d.EntryType.Close
                }, `${P(e)}Segment`)), i = a()(f, t.isActive && C);
                return (0, n.jsxs)("div", {
                    className: i,
                    children: [(0, n.jsx)("div", {
                        className: g,
                        children: t.title
                    }), (0, n.jsx)("div", {
                        className: v,
                        children: s
                    })]
                })
            }

            function F(e) {
                const {
                    sessionDays: t,
                    currentTimeMark: s
                } = e, i = parseInt(Object.keys(t).filter(e => t[parseInt(e)].isActive)[0]), l = function(e, t) {
                    const s = e.filter(e => e.start.value <= t && e.end.value >= t)[0];
                    if (void 0 === s) return [];
                    const n = [];
                    return (s.start.isFirstOrLastPoint || s.type === d.EntryType.Close) && n.push(s.start), (s.end.isFirstOrLastPoint || s.type === d.EntryType.Close) && n.push(s.end), n.sort((e, t) => e.value - t.value), n
                }(t[i].entries, s);
                if (0 === l.length) return null;
                const o = l.map(e => (0, n.jsx)("div", {
                        className: w,
                        children: e.title
                    }, P(e))),
                    r = 100 * (2 === l.length ? l[1].value - l[0].value : 0),
                    u = a()(r > 12 && E, T);
                return (0, n.jsxs)("div", {
                    className: f,
                    children: [(0, n.jsx)("div", {
                        className: g
                    }), (0, n.jsx)("div", {
                        className: S,
                        children: (0, n.jsx)("div", {
                            className: u,
                            style: {
                                left: 100 * l[0].value + "%",
                                width: `${r}%`
                            },
                            children: o
                        })
                    })]
                })
            }

            function $(e) {
                const {
                    className: t,
                    timezone: s,
                    showAllDays: i,
                    timeZoneClassName: l
                } = e, o = (0, r.useWatchedValueReadonly)({
                    watchedValue: e.sessionDays
                }), u = (0, r.useWatchedValueReadonly)({
                    watchedValue: e.now
                }), d = Object.values(o).filter(e => e.isActive)[0], f = a()(t, c);
                return (0, n.jsxs)("div", {
                    className: f,
                    children: [(0, n.jsxs)("div", {
                        className: _,
                        children: [i ? (0, n.jsx)(n.Fragment, {
                            children: Object.values(o).map((e, t) => (0, n.jsx)(j, {
                                sessionDay: e
                            }, t))
                        }) : (0, n.jsx)(j, {
                            sessionDay: d
                        }), (0, n.jsx)("div", {
                            className: m,
                            children: (0, n.jsx)("div", {
                                className: y,
                                style: {
                                    left: 100 * u + "%"
                                }
                            })
                        })]
                    }), (0, n.jsx)(F, {
                        sessionDays: o,
                        currentTimeMark: u
                    }), (0, n.jsx)("div", {
                        className: a()(h, l, i && p),
                        children: `${B}: ${s}`
                    })]
                })
            }
        },
        276991(e, t, s) {
            s.d(t, {
                EntryType: () => n
            });
            var n = function(e) {
                return e[e.Regular = 0] = "Regular", e[e.Pre = 1] = "Pre", e[e.Post = 2] = "Post", e[e.Close = 3] = "Close", e[e.Overnight = 4] = "Overnight", e
            }({})
        },
        97409(e, t, s) {
            s.d(t, {
                FullSessionScheduleViewModel: () => Z
            });
            var n = s(491743),
                i = s(478243),
                a = s(970862),
                l = s(461165),
                o = s(761225),
                r = s(747777);

            function u(e) {
                return e / a.minutesPerDay
            }

            function d(e) {
                return Math.round(e * a.minutesPerDay)
            }
            var c = s(826408),
                h = s(253266),
                p = s(918693);
            const _ = [h.WeekDays.SUNDAY, h.WeekDays.MONDAY, h.WeekDays.TUESDAY, h.WeekDays.WEDNESDAY, h.WeekDays.THURSDAY, h.WeekDays.FRIDAY, h.WeekDays.SATURDAY];
            var m = s(877859),
                y = s(109042),
                f = s(926088),
                g = s(905071),
                v = s(639081);

            function S(e) {
                for ((0, c.assert)(Number.isInteger(e), "timeMinutes expected to be integer number"); e > a.minutesPerDay;) e -= a.minutesPerDay;
                const t = e % 60,
                    s = (e - t) / 60;
                return (0, v.numberToStringWithLeadingZero)(s, 2) + ":" + (0, v.numberToStringWithLeadingZero)(t, 2)
            }

            function T(e, t) {
                return `${e} — ${t}`
            }

            function w(e, t) {
                return `${g.weekDaysShortNames[function(e){return((e-1)%7+7)%7+1}(e)]} ${S(t)}`
            }

            function E(e, t, s, n) {
                (0, c.assert)(t !== a.minutesPerDay, "Start time expected to be normalized (24:00 as range start is not allowed)"), (0, c.assert)(0 !== n, "End time expected to be normalized (00:00 as range end is not allowed)");
                const i = function(e, t, s, n) {
                    const i = e * a.minutesPerDay + t;
                    let l = s * a.minutesPerDay + n;
                    return l < i && (l += 7 * a.minutesPerDay), l - i
                }(e, t, s, n);
                return i < a.minutesPerDay || i === a.minutesPerDay && 0 === t ? function(e, t) {
                    return T(S(e), S(t))
                }(t, n) : function(e, t, s, n) {
                    return T(w(e, t), w(s, n))
                }(e, t, s, n)
            }
            var x = s(276991);

            function V(e, t) {
                return {
                    value: e,
                    title: S(d(e)),
                    isFirstOrLastPoint: t
                }
            }

            function M(e) {
                return e.type !== x.EntryType.Close
            }

            function D(e, t) {
                return {
                    dayIndex: e,
                    entries: t.filter(M)
                }
            }

            function C(e, t, s, n) {
                return (i, a, l) => void 0 === i ? [n, l] : i === e ? [t, s(a)] : [i, a]
            }
            const k = C(1, 0, e => e + 1, 0),
                b = C(0, 1, e => e - 1, 1);

            function L(e, t, s, n, i) {
                const [a, l] = k(e, t, i), [o, r] = b(s, n, i);
                (0, c.assert)(l !== r || a < o, `Days are same (${l}) but prev entry time (${a}) >= next entry time (${o})`);
                const u = d(a),
                    h = d(o);
                return p = V(l !== i ? 0 : a, l === i), _ = V(r !== i ? 1 : o, r === i), m = x.EntryType.Close, y = E(l, u, r, h), {
                    start: p,
                    end: _,
                    type: m,
                    tooltip: y
                };
                var p, _, m, y
            }

            function N(e, t, s, n, i) {
                return L(e ? .end ? .value, t, s ? .start ? .value, n, i)
            }

            function I(e) {
                return (0, m.default)(e, M) ? .end.value
            }

            function W(e) {
                return e.find(M) ? .start.value
            }

            function O(e, t, s, n, i) {
                for (let i = t + s; i >= h.WeekDays.SUNDAY && i <= h.WeekDays.SATURDAY; i += s) {
                    const t = n(e[i].entries);
                    if (void 0 !== t) return {
                        dayIndex: i,
                        value: t
                    }
                }
                return i
            }

            function z(e, t, s) {
                return L(e ? .value, e ? .dayIndex ? ? s, t ? .value, t ? .dayIndex ? ? s, s)
            }

            function P(e) {
                const t = [...e.entries];
                for (let s = 1; s < e.entries.length; s++) {
                    const n = e.entries[s - 1],
                        i = e.entries[s];
                    if (i.start.value > n.end.value) {
                        const s = N(n, e.dayIndex, i, e.dayIndex, e.dayIndex);
                        t.push(s)
                    }
                }
                return t.sort((e, t) => e.start.value - t.start.value), t
            }

            function A(e, t) {
                const s = (0, c.ensureDefined)((0, y.default)(e.entries));
                return 0 === s.start.value ? [] : [z(t, {
                    dayIndex: e.dayIndex,
                    value: s.start.value
                }, e.dayIndex)]
            }

            function H(e, t) {
                const s = (0, c.ensureDefined)((0, f.default)(e.entries));
                return 1 === s.end.value ? [] : [z({
                    dayIndex: e.dayIndex,
                    value: s.end.value
                }, t, e.dayIndex)]
            }

            function B(e, t, s = function(e) {
                const t = O(e, h.WeekDays.SATURDAY + 1, -1, I, void 0),
                    s = O(e, h.WeekDays.SUNDAY - 1, 1, W, void 0);
                if (void 0 !== t && void 0 !== s) return {
                    sessionEndBeforeWeek: {
                        dayIndex: t.dayIndex - _.length,
                        value: t.value
                    },
                    sessionStartAfterWeek: {
                        dayIndex: s.dayIndex + _.length,
                        value: s.value
                    }
                }
            }(t)) {
                const n = {
                    thisDay: D(e, t[e].entries),
                    prevSessionEnd: O(t, e, -1, I, s ? .sessionEndBeforeWeek),
                    nextSessionStart: O(t, e, 1, W, s ? .sessionStartAfterWeek)
                };
                return function({
                    thisDay: e,
                    prevSessionEnd: t,
                    nextSessionStart: s
                }) {
                    if (0 === e.entries.length) return [z(t, s, e.dayIndex)]
                }(n) ? ? function(e) {
                    return [...A(e.thisDay, e.prevSessionEnd), ...P(e.thisDay), ...H(e.thisDay, e.nextSessionStart)]
                }(n)
            }
            var R = s(515338);
            const j = (0, s(245032).default)(_.map(e => [e, {
                title: g.weekDaysShortNames[e],
                isActive: !1,
                entries: []
            }]));

            function F(e, t, s) {
                const n = e[s].entries;
                n.push(t), n.sort((e, t) => e.start.value - t.start.value)
            }
            const $ = [
                [x.EntryType.Regular, ["regular"]],
                [x.EntryType.Pre, ["premarket"]],
                [x.EntryType.Post, ["postmarket"]],
                [x.EntryType.Overnight, ["overnight", "night"]]
            ];

            function U(e) {
                return (0, a.get_minutes_from_midnight)(e) + 1
            }

            function Y(e, t) {
                const s = (0, a.clone)(e);
                return (0, a.set_hms)(s, 0, 0, 0, 0), h.WeekDays.SUNDAY + Math.round((s.getTime() - t.getTime()) / a.millisecondsPerDay)
            }

            function Q(e, t) {
                const s = function(e) {
                        if (null === e) return new Map;
                        if (void 0 === e.subsessions) return new Map([
                            [x.EntryType.Regular, new R.SessionsSpec(e.timezone, e.session_display ? ? e.session, e.session_holidays, e.corrections)]
                        ]);
                        const t = e.subsessions,
                            s = new Map;
                        for (const [n, i] of $) {
                            const a = i.map(e => t.find(t => t.id === e)).find(e => void 0 !== e);
                            void 0 !== a && s.set(n, new R.SessionsSpec(e.timezone, a["session-display"] || a.session, e.session_holidays, a["session-correction"]))
                        }
                        return s
                    }(e),
                    n = t ? ? (0, a.utc_to_cal)((0, a.get_timezone)(e ? .timezone ? ? "Etc/UTC"), Date.now()),
                    i = (t ? .getUTCDay() ? ? (new Date).getDay()) % 7 + 1;
                const l = (0, p.deepCopy)(j);
                l[i].isActive = !0;
                const o = (0, a.get_day_of_week)(n),
                    r = (0, a.clone)(n);
                (0, a.add_date)(r, -(o - 1)), (0, a.set_hms)(r, 0, 0, 0, 0);
                const d = (0, a.clone)(r);
                (0, a.add_date)(d, 7);
                let h = null,
                    m = null;
                for (const e of Array.from(s.keys())) {
                    const t = (0, c.ensureDefined)(s.get(e));
                    let n = t.alignToNearestSessionStart(r, t.inSession(r) ? -1 : 1);
                    const i = (0, a.clone)(n);
                    (0, a.add_minutes)(i, -1);
                    const o = t.alignToNearestSessionEnd(i, -1);
                    for ((null === h || o.getTime() > h.getTime()) && (h = o); n.getTime() < d.getTime();) {
                        const s = t.alignToNearestSessionEnd(n, 1),
                            i = (0, a.get_day_of_week)(n),
                            o = (0, a.get_day_of_week)(s),
                            c = (0, a.get_minutes_from_midnight)(n),
                            h = U(s),
                            p = u(c),
                            _ = u(h),
                            m = E(i, c, o, h);
                        if (i === o) F(l, {
                            start: V(p, !0),
                            end: V(_, !0),
                            type: e,
                            tooltip: m
                        }, i);
                        else {
                            n.getTime() > r.getTime() && F(l, {
                                start: V(p, !0),
                                end: V(1, !1),
                                type: e,
                                tooltip: m
                            }, i);
                            const t = (0, a.clone)(n);
                            (0, a.set_hms)(t, 0, 0, 0, 0), (0, a.add_date)(t, 1);
                            const u = (0, a.clone)(s);
                            for ((0, a.set_hms)(u, 0, 0, 0, 0); t.getTime() < u.getTime();) t.getTime() >= r.getTime() && t.getTime() < d.getTime() && F(l, {
                                start: V(0, !1),
                                end: V(1, !1),
                                type: e,
                                tooltip: m
                            }, (0, a.get_day_of_week)(t)), (0, a.add_date)(t, 1);
                            s.getTime() < d.getTime() && F(l, {
                                start: V(0, !1),
                                end: V(_, !0),
                                type: e,
                                tooltip: m
                            }, o)
                        }(0, a.add_minutes)(s, 1), n = t.alignToNearestSessionStart(s, 1)
                    }(null === m || n.getTime() < m.getTime()) && (m = n)
                }
                return function(e, t) {
                    const s = new Map;
                    for (const n of _) s.set(n, B(n, e, t));
                    for (const t of _) e[t].entries = (0, c.ensureDefined)(s.get(t))
                }(l, function(e, t, s) {
                    if (null !== t && null !== s) return {
                        sessionEndBeforeWeek: {
                            dayIndex: Y(t, e),
                            value: u(U(t))
                        },
                        sessionStartAfterWeek: {
                            dayIndex: Y(s, e),
                            value: u((0, a.get_minutes_from_midnight)(s))
                        }
                    }
                }(r, h, m)), {
                    newSessionsDays: l,
                    newTodaySession: l[i]
                }
            }

            function G(e) {
                return (0, a.get_cal_from_unix_timestamp_ms)((0, a.get_timezone)(e.timezone), (0, r.chartApiServerTime)() - 1e3 * (0, o.getSymbolDelaySeconds)(e))
            }
            class Z {
                destroy() {
                    this._symbolInfo.destroy(), clearInterval(this._timeIntervalId)
                }
                currentTimeValue() {
                    return this._currentTime.readonly()
                }
                timezone() {
                    const e = this._symbolInfo.value();
                    return null === e ? "" : (0, n.timezoneTitle)(e.timezone)
                }
                _updateEntriesBySubSessions(e) {
                    this._updateTodayWithOffsets();
                    const {
                        newSessionsDays: t,
                        newTodaySession: s
                    } = Q(e, null === e ? null : G(e));
                    this.sessionsDays.setValue(t), this.todaySession.setValue(s)
                }
                _updateTodayWithOffsets() {
                    const e = this._symbolInfo.value();
                    if (null === e) return void this._currentTime.setValue(-1);
                    const t = this._currentTime.value(),
                        s = u((0, a.get_minutes_from_midnight)(G(e)));
                    this._currentTime.setValue(s), s < t && this._updateEntriesBySubSessions(e)
                }
                constructor(e) {
                    this.sessionsDays = new l.WatchedValue((0, i.clone)(j)), this.todaySession = new l.WatchedValue((0, i.clone)({
                            entries: []
                        })), this._currentTime = new l.WatchedValue(-1), this._symbolInfo = e.symbolInfo().spawn(), this._symbolInfo.subscribe(this._updateEntriesBySubSessions.bind(this), {
                            callWithLast: !0
                        }),
                        this._timeIntervalId = setInterval(this._updateTodayWithOffsets.bind(this), 6e4)
                }
            }
        },
        190267(e, t, s) {
            s.d(t, {
                StatusIcon: () => d
            });
            var n = s(413274),
                i = (s(779474), s(914487)),
                a = s.n(i),
                l = s(867481),
                o = s(482514),
                r = s(602992),
                u = s(268971);

            function d(e) {
                const {
                    visible: t,
                    icon: s,
                    className: i,
                    size: d = r.StatusIconSize.Small,
                    isBlinking: c,
                    turnOffBlinking: h,
                    customColor: p,
                    dataQaId: _,
                    datasetEntityId: m
                } = e, y = (0, o.useWatchedValueReadonly)({
                    watchedValue: t
                }), f = (0, o.useWatchedValueReadonly)({
                    watchedValue: s
                }), g = (0, o.useWatchedValueReadonly)({
                    watchedValue: i
                }), v = ((0, o.useWatchedValueReadonly)({
                    watchedValue: p
                }), !!c && (0, o.useWatchedValueReadonly)({
                    watchedValue: c
                })), S = m ? (0, o.useWatchedValueReadonly)({
                    watchedValue: m
                }) : void 0;
                if (!y || !f) return null;
                const T = { ..._ ? {
                        "data-qa-id": _
                    } : {},
                    ...S ? {
                        "data-entity-id": S
                    } : {}
                };
                return (0, n.jsx)(l.Icon, {
                    className: a()(u.default.statusItem, u.default[d], g, {
                        [u.default.blinking]: v
                    }),
                    onClick: h,
                    style: void 0,
                    ...T,
                    icon: f
                })
            }
        },
        563946(e, t, s) {
            s.d(t, {
                STATUSES_PILL_POPUP_OFFSET: () => r,
                useStatusesPillPopup: () => u
            });
            var n = s(779474),
                i = s(750644),
                a = s(508956),
                l = s(547704),
                o = s(117746);
            const r = {
                x: -15,
                y: 4
            };

            function u(e) {
                const {
                    statuses: t,
                    tooltip: s,
                    showTooltipOverrideCallback: r
                } = e, [u, d] = (0, n.useState)(!1);
                (0, n.useEffect)(() => {
                    const e = {};
                    return a.subscribe(l.CLOSE_POPUPS_AND_DIALOGS_COMMAND, c, e), () => {
                        a.unsubscribe(l.CLOSE_POPUPS_AND_DIALOGS_COMMAND, c, e)
                    }
                }, []);
                return {
                    containerRef: (0, i.useOutsideEvent)({
                        click: !0,
                        handler: () => {
                            r && (r(!0), d(!1))
                        }
                    }),
                    isOpen: u && !r,
                    handleClick: function(e) {
                        if (e.preventDefault(), t.forEach(e => {
                                e.model.turnOffBlinkingMode ? .()
                            }), d(e => !e), !u) {
                            const e = t.find(e => e.model.onPillClick);
                            e ? .model ? .onPillClick ? .()
                        }
                        r && (e.stopPropagation(), r(u));
                        u && (0, o.trackEvent)("GUI", "Statuses widget's action", s)
                    },
                    handleClose: c
                };

                function c() {
                    d(!1)
                }
            }
        },
        459038(e, t, s) {
            s.d(t, {
                MarketStatusViewModel: () => u
            });
            var n = s(452938),
                i = s(461165),
                a = s(21840),
                l = s(847567),
                o = s(628803),
                r = s(548765);
            class u extends o.StatusViewModel {
                destroy() {
                    this._marketStatus.destroy(), this._sessionEdge.destroy(), this._listedExchangeName.destroy(), this._model = null, l.showMarketOpenStatusProperty.unsubscribeAll(this), super.destroy()
                }
                setModel(e) {
                    if (this._marketStatus.destroy(), this._sessionEdge.destroy(), this._listedExchangeName.destroy(), this._expiredStatus ? .destroy(), null === e) return this._marketStatus = new i.WatchedValue(null).spawn(), this._sessionEdge = new i.WatchedValue(null).spawn(), this._listedExchangeName = new i.WatchedValue(null).spawn(), void(this._expiredStatus = null);
                    this._model = e, this._listedExchangeName = e.listedExchangeName().spawn(), this._listedExchangeName.subscribe(this._onListedExchangeNameChanged.bind(this));
                    const t = e.futuresContractExpirationTime();
                    t && (this._expiredStatus = t.expired().spawn(), this._expiredStatus.subscribe(e => {
                        e && this._updateByStatus(this._marketStatus.value())
                    })), this._marketStatus = e.status().spawn(), this._marketStatus.subscribe(this._updateStatus.bind(this), {
                        callWithLast: !0
                    }), this._sessionEdge = e.nextSessionEdge().spawn(), this._sessionEdge.subscribe(this._updateTooltip.bind(this)), this._updateTooltip()
                }
                async _updateFullTooltip() {
                    const e = this.status().value();
                    if (null === e) return void this._fullTooltip.setValue(null);
                    const t = [],
                        s = this._statusDescription(e);
                    s && t.push((0, n.htmlEscape)(s));
                    const i = this._marketStatus.value();
                    if (null !== this._model && null !== i && i !== a.ComputedMarketStatus.Expired && i !== a.ComputedMarketStatus.Delisted) {
                        const s = this._model.nextSessionEdge().value();
                        null !== s && t.push({
                            text: r.countdownFnMap[e](s),
                            bold: !0
                        })
                    }
                    this._fullTooltip.setValue([{
                        icon: this._getIcon(e),
                        iconClassName: this._getFullTooltipIconClassNames(e),
                        title: this._getTitle(e),
                        titleColor: this._getTitleColor(e),
                        html: t,
                        size: this._size,
                        action: this._getAction(e)
                    }])
                }
                _getTooltip(e) {
                    return this._exchangeOvernightTitle(e) ? ? super._getTooltip(e)
                }
                _getTitle(e) {
                    return this._exchangeOvernightTitle(e) ? ? super._getTitle(e)
                }
                _getLabel(e) {
                    const t = this._hostLabels ? .get(e) ? ? this._exchangeOvernightTitle(e) ? ? r.labelMap.get(e);
                    return t ? {
                        text: t,
                        hasIcon: !0
                    } : null
                }
                _shouldBeHiddenByStatus(e) {
                    return !this._ignoreHideStatusSettings && !l.showMarketOpenStatusProperty.value() && e === a.ComputedMarketStatus.Open
                }
                _statusDescription(e) {
                    const t = this._exchangeOvernightExchange(e);
                    return null !== t && null !== r.exchangeOvernightTexts ? r.exchangeOvernightTexts.description(t) : r.marketStatusDescription.get(e)
                }
                _exchangeOvernightTitle(e) {
                    const t = this._exchangeOvernightExchange(e);
                    return null !== t && null !== r.exchangeOvernightTexts ? r.exchangeOvernightTexts.title(t) : null
                }
                _exchangeOvernightExchange(e) {
                    return e !== a.ComputedMarketStatus.ExchangeOvernight ? null : this._listedExchangeName.value() || null
                }
                _updateStatus(e) {
                    this._status.setValue(e)
                }
                _onListedExchangeNameChanged() {
                    this._status.value() === a.ComputedMarketStatus.ExchangeOvernight && this._updateByStatus(this._status.value())
                }
                _updateTooltip() {
                    this._updateFullTooltip()
                }
                _showMarketOpenStatusPropertyChanged() {
                    this._updateByStatus(this._status.value())
                }
                constructor(e, t, s = !1, n) {
                    super({
                        tooltipMap: r.tooltipMap,
                        iconMap: r.iconMap,
                        classNameMap: r.classNameMap,
                        titleMap: r.titleMap,
                        titleColorMap: r.titleColorMap,
                        actionMap: r.actionMap,
                        size: t
                    }), this._model = null, this._expiredStatus = null, this._marketStatus = new i.WatchedValue(null).spawn(), this._sessionEdge = new i.WatchedValue(null).spawn(), this._listedExchangeName = new i.WatchedValue(null).spawn(), this._ignoreHideStatusSettings = s, this._hostLabels = n, this.setModel(e), l.showMarketOpenStatusProperty.subscribe(this, this._showMarketOpenStatusPropertyChanged)
                }
            }
        },
        628803(e, t, s) {
            s.d(t, {
                StatusViewModel: () => o
            });
            var n = s(461165),
                i = s(452938),
                a = s(602992),
                l = s(268971);
            class o {
                destroy() {
                    this._destroyed = !0
                }
                turnOffBlinkingMode() {}
                status() {
                    return this._status
                }
                tooltip() {
                    return this._tooltip
                }
                icon() {
                    return this._icon
                }
                className() {
                    return this._className
                }
                visible() {
                    return this._visible
                }
                size() {
                    return this._size
                }
                fullInfo() {
                    return this._fullTooltip
                }
                customColor() {
                    return this._customColor
                }
                label() {
                    return this._label
                }
                _getTooltip(e) {
                    return this._infoMaps.tooltipMap ? .get(e) ? ? null
                }
                _getIcon(e) {
                    let t;
                    const s = this._infoMaps.iconMap.get(e);
                    return void 0 !== s && (t = s.get(this._size)), t || null
                }
                _getClassName(e) {
                    return this._infoMaps.classNameMap.get(e) || null
                }
                _getFullTooltipIconClassNames(e) {
                    const t = this._getClassName(e);
                    return t ? [l.default.statusItem, t] : []
                }
                _getTitle(e) {
                    return this._infoMaps.titleMap ? .get(e) ? ? null
                }
                _getTitleColor(e) {
                    return this._infoMaps.titleColorMap ? .get(e) ? ? null
                }
                _getAction(e) {
                    return this._infoMaps.actionMap ? .get(e) ? ? null
                }
                _getSecondaryAction(e) {
                    return this._infoMaps.secondaryActionMap ? .get(e) ? ? null
                }
                _getLabel(e) {
                    return this._infoMaps.labelMap ? .get(e) ? ? null
                }
                _getBadgeLabel(e) {
                    return this._infoMaps.badgeMap ? .get(e) ? ? null
                }
                _getHTML(e) {
                    return this._infoMaps.htmlMap ? .get(e) ? .map(e => "string" == typeof e ? (0, i.htmlEscape)(e) : e) ? ? []
                }
                async _updateFullTooltip() {
                    const e = this._status.value();
                    null !== e ? this._fullTooltip.setValue([{
                        icon: this._getIcon(e),
                        iconClassName: this._getFullTooltipIconClassNames(e),
                        title: this._getTitle(e),
                        titleColor: this._getTitleColor(e),
                        html: this._getHTML(e),
                        size: this._size,
                        action: this._getAction(e),
                        secondaryAction: this._getSecondaryAction(e),
                        badgeLabel: this._getBadgeLabel(e),
                        dataQaId: this._dataQaId() ? ? void 0
                    }]) : this._fullTooltip.setValue(null)
                }
                _dataQaId() {
                    return null
                }
                _updateByStatus(e) {
                    if (null === e || this._shouldBeHiddenByStatus(e)) return this._icon.setValue(null), this._tooltip.setValue(null), this._label.setValue(null), void this._visible.setValue(!1);
                    this._icon.setValue(this._getIcon(e)), this._className.setValue(this._getClassName(e)), this._tooltip.setValue(this._getTooltip(e)), this._label.setValue(this._getLabel(e)), this._visible.setValue(!0), this._updateFullTooltip()
                }
                _shouldBeHiddenByStatus(e) {
                    return !1
                }
                constructor(e) {
                    this.isBlinkingMode = new n.WatchedValue(!1), this._status = new n.WatchedValue(null), this._fullTooltip = new n.WatchedValue(null), this._iconClassNames = new n.WatchedValue(null), this._visible = new n.WatchedValue(!1), this._destroyed = !1, this._tooltip = new n.WatchedValue(null), this._icon = new n.WatchedValue(null), this._className = new n.WatchedValue(null), this._customColor = new n.WatchedValue(null), this._label = new n.WatchedValue(null), this._infoMaps = e, this._size = e.size || a.StatusIconSize.Small, this._status.subscribe(this._updateByStatus.bind(this), {
                        callWithLast: !0
                    })
                }
            }
        },
        614312(e, t, s) {
            function n(e, t, s, n, i) {
                function a(i) {
                    if (e > i.timeStamp) return;
                    const a = i.target;
                    void 0 !== s && null !== t && null !== a && a.ownerDocument === n && (t.contains(a) || s(i))
                }
                return i.click && n.addEventListener("click", a, !1), i.mouseDown && n.addEventListener("mousedown", a, !1), i.touchEnd && n.addEventListener("touchend", a, !1), i.touchStart && n.addEventListener("touchstart", a, !1), () => {
                    n.removeEventListener("click", a, !1), n.removeEventListener("mousedown", a, !1), n.removeEventListener("touchend", a, !1), n.removeEventListener("touchstart", a, !1)
                }
            }
            s.d(t, {
                addOutsideEventListener: () => n
            })
        },
        750644(e, t, s) {
            s.d(t, {
                useOutsideEvent: () => l
            });
            var n = s(779474),
                i = s(921261),
                a = s(614312);

            function l(e) {
                const {
                    click: t,
                    mouseDown: s,
                    touchEnd: l,
                    touchStart: o,
                    handler: r,
                    reference: u
                } = e, d = (0, n.useRef)(null), c = (0, n.useRef)("undefined" == typeof window ? 0 : new window.CustomEvent("timestamp").timeStamp);
                return (0, i.useIsomorphicLayoutEffect)(() => {
                    const e = {
                            click: t,
                            mouseDown: s,
                            touchEnd: l,
                            touchStart: o
                        },
                        n = u ? u.current : d.current;
                    return (0, a.addOutsideEventListener)(c.current, n, r, document, e)
                }, [t, s, l, o, r]), u || d
            }
        }
    }
]);