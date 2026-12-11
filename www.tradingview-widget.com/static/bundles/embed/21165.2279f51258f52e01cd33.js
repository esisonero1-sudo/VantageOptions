(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [21165], {
        252895(e, n, t) {
            "use strict";
            t.d(n, {
                disableActivityTracking: () => Ve,
                disableAnonymousTracking: () => _e,
                discardBrace: () => je,
                enableActivityTrackingCallback: () => Me,
                enableAnonymousTracking: () => qe,
                newTracker: () => Fe,
                setUserId: () => Ne,
                trackPageView: () => Be,
                trackSelfDescribingEvent: () => ze
            });
            var r = function() {
                return r = Object.assign || function(e) {
                    for (var n, t = 1, r = arguments.length; t < r; t++)
                        for (var o in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o]);
                    return e
                }, r.apply(this, arguments)
            };

            function o(e, n, t, r) {
                return new(t || (t = Promise))(function(o, i) {
                    function a(e) {
                        try {
                            c(r.next(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function u(e) {
                        try {
                            c(r.throw(e))
                        } catch (e) {
                            i(e)
                        }
                    }

                    function c(e) {
                        var n;
                        e.done ? o(e.value) : (n = e.value, n instanceof t ? n : new t(function(e) {
                            e(n)
                        })).then(a, u)
                    }
                    c((r = r.apply(e, n || [])).next())
                })
            }

            function i(e, n) {
                var t, r, o, i, a = {
                    label: 0,
                    sent: function() {
                        if (1 & o[0]) throw o[1];
                        return o[1]
                    },
                    trys: [],
                    ops: []
                };
                return i = {
                    next: u(0),
                    throw: u(1),
                    return: u(2)
                }, "function" == typeof Symbol && (i[Symbol.iterator] = function() {
                    return this
                }), i;

                function u(u) {
                    return function(c) {
                        return function(u) {
                            if (t) throw new TypeError("Generator is already executing.");
                            for (; i && (i = 0, u[0] && (a = 0)), a;) try {
                                if (t = 1, r && (o = 2 & u[0] ? r.return : u[0] ? r.throw || ((o = r.return) && o.call(r), 0) : r.next) && !(o = o.call(r, u[1])).done) return o;
                                switch (r = 0, o && (u = [2 & u[0], o.value]), u[0]) {
                                    case 0:
                                    case 1:
                                        o = u;
                                        break;
                                    case 4:
                                        return a.label++, {
                                            value: u[1],
                                            done: !1
                                        };
                                    case 5:
                                        a.label++, r = u[1], u = [0];
                                        continue;
                                    case 7:
                                        u = a.ops.pop(), a.trys.pop();
                                        continue;
                                    default:
                                        if (!(o = a.trys, (o = o.length > 0 && o[o.length - 1]) || 6 !== u[0] && 2 !== u[0])) {
                                            a = 0;
                                            continue
                                        }
                                        if (3 === u[0] && (!o || u[1] > o[0] && u[1] < o[3])) {
                                            a.label = u[1];
                                            break
                                        }
                                        if (6 === u[0] && a.label < o[1]) {
                                            a.label = o[1], o = u;
                                            break
                                        }
                                        if (o && a.label < o[2]) {
                                            a.label = o[2], a.ops.push(u);
                                            break
                                        }
                                        o[2] && a.ops.pop(), a.trys.pop();
                                        continue
                                }
                                u = n.call(e, a)
                            } catch (e) {
                                u = [6, e], r = 0
                            } finally {
                                t = o = 0
                            }
                            if (5 & u[0]) throw u[1];
                            return {
                                value: u[0] ? u[1] : void 0,
                                done: !0
                            }
                        }([u, c])
                    }
                }
            }
            Object.create;

            function a(e, n, t) {
                if (t || 2 === arguments.length)
                    for (var r, o = 0, i = n.length; o < i; o++) !r && o in n || (r || (r = Array.prototype.slice.call(n, 0, o)), r[o] = n[o]);
                return e.concat(r || Array.prototype.slice.call(n))
            }
            Object.create;
            const u = {
                randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
            };
            let c;
            const s = new Uint8Array(16);
            const l = [];
            for (let e = 0; e < 256; ++e) l.push((e + 256).toString(16).slice(1));

            function f(e, n = 0) {
                return (l[e[n + 0]] + l[e[n + 1]] + l[e[n + 2]] + l[e[n + 3]] + "-" + l[e[n + 4]] + l[e[n + 5]] + "-" + l[e[n + 6]] + l[e[n + 7]] + "-" + l[e[n + 8]] + l[e[n + 9]] + "-" + l[e[n + 10]] + l[e[n + 11]] + l[e[n + 12]] + l[e[n + 13]] + l[e[n + 14]] + l[e[n + 15]]).toLowerCase()
            }
            const d = function(e, n, t) {
                if (u.randomUUID && !n && !e) return u.randomUUID();
                const r = (e = e || {}).random ? ? e.rng ? .() ? ? function() {
                    if (!c) {
                        if ("undefined" == typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
                        c = crypto.getRandomValues.bind(crypto)
                    }
                    return c(s)
                }();
                if (r.length < 16) throw new Error("Random bytes length must be >= 16");
                if (r[6] = 15 & r[6] | 64, r[8] = 63 & r[8] | 128, n) {
                    if ((t = t || 0) < 0 || t + 16 > n.length) throw new RangeError(`UUID byte range ${t}:${t+15} is out of buffer bounds`);
                    for (let e = 0; e < 16; ++e) n[t + e] = r[e];
                    return n
                }
                return f(r)
            };

            function v(e) {
                if (!e) return e;
                switch (4 - e.length % 4) {
                    case 2:
                        e += "==";
                        break;
                    case 3:
                        e += "="
                }
                return function(e) {
                    var n, t, r, o, i, a, u = function(e) {
                            return decodeURIComponent(e.split("").map(function(e) {
                                return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2)
                            }).join(""))
                        },
                        c = 0,
                        s = 0,
                        l = "",
                        f = [];
                    if (!e) return e;
                    e += "";
                    do {
                        n = (a = p.indexOf(e.charAt(c++)) << 18 | p.indexOf(e.charAt(c++)) << 12 | (o = p.indexOf(e.charAt(c++))) << 6 | (i = p.indexOf(e.charAt(c++)))) >> 16 & 255, t = a >> 8 & 255, r = 255 & a, f[s++] = 64 === o ? String.fromCharCode(n) : 64 === i ? String.fromCharCode(n, t) : String.fromCharCode(n, t, r)
                    } while (c < e.length);
                    return l = f.join(""), u(l.replace(/\0+$/, ""))
                }(e.replace(/-/g, "+").replace(/_/g, "/"))
            }

            function g(e) {
                if (!e) return e;
                var n = function(e) {
                    var n, t, r, o, i, a = 0,
                        u = 0,
                        c = [];
                    if (!e) return e;
                    e = unescape(encodeURIComponent(e));
                    do {
                        n = (i = e.charCodeAt(a++) << 16 | e.charCodeAt(a++) << 8 | e.charCodeAt(a++)) >> 18 & 63, t = i >> 12 & 63, r = i >> 6 & 63, o = 63 & i, c[u++] = p.charAt(n) + p.charAt(t) + p.charAt(r) + p.charAt(o)
                    } while (a < e.length);
                    var s = c.join(""),
                        l = e.length % 3;
                    return (l ? s.slice(0, l - 3) : s) + "===".slice(l || 3)
                }(e);
                return n.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
            }
            var p = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";

            function h() {
                var e, n = {},
                    t = [],
                    r = [],
                    o = [],
                    i = function(e, t) {
                        null != t && "" !== t && (n[e] = t)
                    };
                return {
                    add: i,
                    addDict: function(e) {
                        for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && i(n, e[n])
                    },
                    addJson: function(e, n, o) {
                        if (o && y(o)) {
                            var i = {
                                keyIfEncoded: e,
                                keyIfNotEncoded: n,
                                json: o
                            };
                            r.push(i), t.push(i)
                        }
                    },
                    addContextEntity: function(e) {
                        o.push(e)
                    },
                    getPayload: function() {
                        return n
                    },
                    getJson: function() {
                        return t
                    },
                    withJsonProcessor: function(n) {
                        e = n
                    },
                    build: function() {
                        return null == e || e(this, r, o), n
                    }
                }
            }

            function m(e) {
                return function(n, t, r) {
                    for (var o = function(t, r, o) {
                            var i = JSON.stringify(t);
                            e ? n.add(r, g(i)) : n.add(o, i)
                        }, i = function(t, r) {
                            var o = t || function() {
                                var t = n.getPayload();
                                if (e ? t.cx : t.co) return JSON.parse(e ? v(t.cx) : t.co)
                            }();
                            return o ? o.data = o.data.concat(r.data) : o = r, o
                        }, u = void 0, c = 0, s = t; c < s.length; c++) {
                        var l = s[c];
                        "cx" === l.keyIfEncoded ? u = i(u, l.json) : o(l.json, l.keyIfEncoded, l.keyIfNotEncoded)
                    }(t.length = 0, r.length) && (u = i(u, {
                        schema: "iglu:com.snowplowanalytics.snowplow/contexts/jsonschema/1-0-0",
                        data: a([], r, !0)
                    }), r.length = 0);
                    u && o(u, "cx", "co")
                }
            }

            function y(e) {
                if (!w(e)) return !1;
                for (var n in e)
                    if (Object.prototype.hasOwnProperty.call(e, n)) return !0;
                return !1
            }

            function w(e) {
                return null != e && (e.constructor === {}.constructor || e.constructor === [].constructor)
            }
            var b, k = "Snowplow: ";
            ! function(e) {
                e[e.none = 0] = "none", e[e.error = 1] = "error", e[e.warn = 2] = "warn", e[e.debug = 3] = "debug", e[e.info = 4] = "info"
            }(b || (b = {}));
            var S = function(e) {
                void 0 === e && (e = b.warn);
                return {
                    setLogLevel: function(n) {
                        e = b[n] ? n : b.warn
                    },
                    warn: function(n, t) {
                        for (var r = [], o = 2; o < arguments.length; o++) r[o - 2] = arguments[o];
                        if (e >= b.warn && "undefined" != typeof console) {
                            var i = k + n;
                            t ? console.warn.apply(console, a([i + "\n", t], r, !1)) : console.warn.apply(console, a([i], r, !1))
                        }
                    },
                    error: function(n, t) {
                        for (var r = [], o = 2; o < arguments.length; o++) r[o - 2] = arguments[o];
                        if (e >= b.error && "undefined" != typeof console) {
                            var i = k + n + "\n";
                            t ? console.error.apply(console, a([i + "\n", t], r, !1)) : console.error.apply(console, a([i], r, !1))
                        }
                    },
                    debug: function(n) {
                        for (var t = [], r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
                        e >= b.debug && "undefined" != typeof console && console.debug.apply(console, a([k + n], t, !1))
                    },
                    info: function(n) {
                        for (var t = [], r = 1; r < arguments.length; r++) t[r - 1] = arguments[r];
                        e >= b.info && "undefined" != typeof console && console.info.apply(console, a([k + n], t, !1))
                    }
                }
            }();

            function x() {
                var e = [],
                    n = [],
                    t = {},
                    r = {},
                    o = function(o) {
                        var i = function(e) {
                                for (var n = e.getJson(), t = 0, r = n; t < r.length; t++) {
                                    var o = r[t];
                                    if ("ue_px" === o.keyIfEncoded && "object" == typeof o.json.data) {
                                        var i = o.json.data.schema;
                                        if ("string" == typeof i) return i
                                    }
                                }
                                return ""
                            }(o),
                            a = function(e) {
                                var n = e.getPayload().e;
                                return "string" == typeof n ? n : ""
                            }(o),
                            u = [],
                            c = V(e.concat(Object.values(t)), o, a, i);
                        u.push.apply(u, c);
                        var s = function(e, n, t, r) {
                            var o, i = M(e),
                                a = function(e) {
                                    var o = function(e, n, t, r) {
                                        if (D(e)) {
                                            var o = e[0],
                                                i = !1;
                                            try {
                                                i = o({
                                                    event: n.getPayload(),
                                                    eventType: t,
                                                    eventSchema: r
                                                })
                                            } catch (e) {
                                                i = !1
                                            }
                                            if (!0 === i) return V(e[1], n, t, r)
                                        } else if (U(e) && function(e, n) {
                                                var t = 0,
                                                    r = 0,
                                                    o = e.accept;
                                                Array.isArray(o) ? e.accept.some(function(e) {
                                                    return R(e, n)
                                                }) && r++ : "string" == typeof o && R(o, n) && r++;
                                                var i = e.reject;
                                                Array.isArray(i) ? e.reject.some(function(e) {
                                                    return R(e, n)
                                                }) && t++ : "string" == typeof i && R(i, n) && t++;
                                                if (r > 0 && 0 === t) return !0;
                                                if (0 === r && t > 0) return !1;
                                                return !1
                                            }(e[0], r)) return V(e[1], n, t, r);
                                        return []
                                    }(e, n, t, r);
                                    if (o && 0 !== o.length) return o
                                },
                                u = i.map(a);
                            return (o = []).concat.apply(o, u.filter(function(e) {
                                return null != e && e.filter(Boolean)
                            }))
                        }(n.concat(Object.values(r)), o, a, i);
                        return u.push.apply(u, s), u
                    };
                return {
                    getGlobalPrimitives: function() {
                        return e.concat(Object.values(t))
                    },
                    getConditionalProviders: function() {
                        return n.concat(Object.values(r))
                    },
                    addGlobalContexts: function(o) {
                        if (Array.isArray(o)) {
                            for (var i = [], a = [], u = 0, c = o; u < c.length; u++) {
                                L(f = c[u]) ? i.push(f) : O(f) && a.push(f)
                            }
                            e = e.concat(a), n = n.concat(i)
                        } else
                            for (var s = 0, l = Object.entries(o); s < l.length; s++) {
                                var f, d = l[s],
                                    v = d[0];
                                L(f = d[1]) ? r[v] = f : O(f) && (t[v] = f)
                            }
                    },
                    clearGlobalContexts: function() {
                        n = [], e = [], r = {}, t = {}
                    },
                    removeGlobalContexts: function(o) {
                        for (var i = function(o) {
                                "string" == typeof o ? (delete r[o], delete t[o]) : L(o) ? n = n.filter(function(e) {
                                    return !B(o, e)
                                }) : O(o) && (e = e.filter(function(e) {
                                    return !B(o, e)
                                }))
                            }, a = 0, u = o; a < u.length; a++) {
                            i(u[a])
                        }
                    },
                    getApplicableContexts: function(e) {
                        return o(e)
                    }
                }
            }

            function A(e) {
                var n = e.split(".");
                return !!(n && n.length > 1) && function(e) {
                    if ("*" === e[0] || "*" === e[1]) return !1;
                    if (e.slice(2).length > 0) {
                        for (var n = !1, t = 0, r = e.slice(2); t < r.length; t++)
                            if ("*" === r[t]) n = !0;
                            else if (n) return !1;
                        return !0
                    }
                    return 2 == e.length
                }(n)
            }

            function T(e) {
                var n = new RegExp("^iglu:((?:(?:[a-zA-Z0-9-_]+|\\*).)+(?:[a-zA-Z0-9-_]+|\\*))/([a-zA-Z0-9-_.]+|\\*)/jsonschema/([1-9][0-9]*|\\*)-(0|[1-9][0-9]*|\\*)-(0|[1-9][0-9]*|\\*)$").exec(e);
                if (null !== n && A(n[1])) return n.slice(1, 6)
            }

            function P(e) {
                var n = T(e);
                if (n) {
                    var t = n[0];
                    return 5 === n.length && A(t)
                }
                return !1
            }

            function C(e) {
                return function(e) {
                    return Array.isArray(e) && e.every(function(e) {
                        return "string" == typeof e
                    })
                }(e) ? e.every(function(e) {
                    return P(e)
                }) : "string" == typeof e && P(e)
            }

            function I(e) {
                var n = e;
                return !!(y(n) && "schema" in n && "data" in n) && ("string" == typeof n.schema && "object" == typeof n.data)
            }

            function E(e) {
                return "function" == typeof e && e.length <= 1
            }

            function O(e) {
                return E(e) || I(e)
            }

            function D(e) {
                return !(!Array.isArray(e) || 2 !== e.length) && (Array.isArray(e[1]) ? E(e[0]) && e[1].every(O) : E(e[0]) && O(e[1]))
            }

            function U(e) {
                return !(!Array.isArray(e) || 2 !== e.length) && (!! function(e) {
                    var n = e,
                        t = 0;
                    if (null != e && "object" == typeof e && !Array.isArray(e)) {
                        if (Object.prototype.hasOwnProperty.call(n, "accept")) {
                            if (!C(n.accept)) return !1;
                            t += 1
                        }
                        if (Object.prototype.hasOwnProperty.call(n, "reject")) {
                            if (!C(n.reject)) return !1;
                            t += 1
                        }
                        return t > 0 && t <= 2
                    }
                    return !1
                }(e[0]) && (Array.isArray(e[1]) ? e[1].every(O) : O(e[1])))
            }

            function L(e) {
                return D(e) || U(e)
            }

            function R(e, n) {
                if (!P(e)) return !1;
                var t = T(e),
                    r = function(e) {
                        var n = new RegExp("^iglu:([a-zA-Z0-9-_.]+)/([a-zA-Z0-9-_]+)/jsonschema/([1-9][0-9]*)-(0|[1-9][0-9]*)-(0|[1-9][0-9]*)$").exec(e);
                        if (null !== n) return n.slice(1, 6)
                    }(n);
                if (t && r) {
                    if (! function(e, n) {
                            var t = n.split("."),
                                r = e.split(".");
                            if (t && r) {
                                if (t.length !== r.length) return !1;
                                for (var o = 0; o < r.length; o++)
                                    if (!j(t[o], r[o])) return !1;
                                return !0
                            }
                            return !1
                        }(t[0], r[0])) return !1;
                    for (var o = 1; o < 5; o++)
                        if (!j(t[o], r[o])) return !1;
                    return !0
                }
                return !1
            }

            function j(e, n) {
                return e && n && "*" === e || e === n
            }

            function M(e) {
                return Array.isArray(e) ? e : Array.of(e)
            }

            function V(e, n, t, r) {
                var o, i = M(e).map(function(e) {
                    var o = function(e, n, t, r) {
                        if (I(e)) return [e];
                        if (E(e)) {
                            var o = function(e, n, t, r) {
                                var o = void 0;
                                try {
                                    return o = e({
                                        event: n.getPayload(),
                                        eventType: t,
                                        eventSchema: r
                                    }), Array.isArray(o) && o.every(I) || I(o) ? o : void 0
                                } catch (e) {
                                    o = void 0
                                }
                                return o
                            }(e, n, t, r);
                            if (I(o)) return [o];
                            if (Array.isArray(o)) return o
                        }
                        return
                    }(e, n, t, r);
                    if (o && 0 !== o.length) return o
                });
                return (o = []).concat.apply(o, i.filter(function(e) {
                    return null != e && e.filter(Boolean)
                }))
            }

            function N(e, n) {
                return "function" == typeof e ? e === n : JSON.stringify(e) === JSON.stringify(n)
            }

            function B(e, n) {
                if (L(e)) {
                    if (!L(n)) return !1;
                    var t = e[0],
                        r = e[1],
                        o = n[0],
                        i = n[1];
                    return !!N(t, o) && (Array.isArray(r) ? !!Array.isArray(i) && (r.length === i.length && r.reduce(function(e, n, t) {
                        return e && N(n, i[t])
                    }, !0)) : !Array.isArray(i) && N(r, i))
                }
                return !!O(e) && (!!O(n) && N(e, n))
            }

            function z(e) {
                void 0 === e && (e = {});
                var n = !0,
                    t = e.base64,
                    o = e.corePlugins,
                    i = e.callback,
                    u = null != o ? o : [],
                    c = function(e, t, r) {
                        var o = function(e) {
                                return {
                                    addPluginContexts: function(n) {
                                        var t = n ? a([], n, !0) : [];
                                        return e.forEach(function(e) {
                                            try {
                                                e.contexts && t.push.apply(t, e.contexts())
                                            } catch (e) {
                                                S.error("Error adding plugin contexts", e)
                                            }
                                        }), t
                                    }
                                }
                            }(t),
                            i = x(),
                            u = e,
                            c = {};

                        function s(e, n) {
                            c[e] = n
                        }
                        var l = {
                            track: function(e, a, s) {
                                if (n) {
                                    e.withJsonProcessor(m(u)), e.add("eid", d()), e.addDict(c);
                                    var l = function(e) {
                                        return null == e ? {
                                            type: "dtm",
                                            value: (new Date).getTime()
                                        } : "number" == typeof e ? {
                                            type: "dtm",
                                            value: e
                                        } : "ttm" === e.type ? {
                                            type: "ttm",
                                            value: e.value
                                        } : {
                                            type: "dtm",
                                            value: e.value || (new Date).getTime()
                                        }
                                    }(s);
                                    e.add(l.type, l.value.toString());
                                    var f = function(e, n) {
                                            var t = i.getApplicableContexts(e),
                                                r = [];
                                            return n && n.length && r.push.apply(r, n), t && t.length && r.push.apply(r, t), r
                                        }(e, o.addPluginContexts(a)),
                                        v = function(e) {
                                            if (e && e.length) return {
                                                schema: "iglu:com.snowplowanalytics.snowplow/contexts/jsonschema/1-0-0",
                                                data: e
                                            }
                                        }(f);
                                    if (void 0 !== v && e.addJson("cx", "co", v), t.forEach(function(n) {
                                            try {
                                                n.beforeTrack && n.beforeTrack(e)
                                            } catch (e) {
                                                S.error("Plugin beforeTrack", e)
                                            }
                                        }), !t.find(function(n) {
                                            try {
                                                return n.filter && !1 === n.filter(e.build())
                                            } catch (e) {
                                                return S.error("Plugin filter", e), !1
                                            }
                                        })) {
                                        "function" == typeof r && r(e);
                                        var g = e.build();
                                        return t.forEach(function(e) {
                                            try {
                                                e.afterTrack && e.afterTrack(g)
                                            } catch (e) {
                                                S.error("Plugin afterTrack", e)
                                            }
                                        }), g
                                    }
                                } else S.error("Track called on deactivated tracker")
                            },
                            addPayloadPair: s,
                            getBase64Encoding: function() {
                                return u
                            },
                            setBase64Encoding: function(e) {
                                u = e
                            },
                            addPayloadDict: function(e) {
                                for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (c[n] = e[n])
                            },
                            resetPayloadPairs: function(e) {
                                c = w(e) ? e : {}
                            },
                            setTrackerVersion: function(e) {
                                s("tv", e)
                            },
                            setTrackerNamespace: function(e) {
                                s("tna", e)
                            },
                            setAppId: function(e) {
                                s("aid", e)
                            },
                            setPlatform: function(e) {
                                s("p", e)
                            },
                            setUserId: function(e) {
                                s("uid", e)
                            },
                            setScreenResolution: function(e, n) {
                                s("res", e + "x" + n)
                            },
                            setViewport: function(e, n) {
                                s("vp", e + "x" + n)
                            },
                            setColorDepth: function(e) {
                                s("cd", e)
                            },
                            setTimezone: function(e) {
                                s("tz", e)
                            },
                            setLang: function(e) {
                                s("lang", e)
                            },
                            setIpAddress: function(e) {
                                s("ip", e)
                            },
                            setUseragent: function(e) {
                                s("ua", e)
                            },
                            addGlobalContexts: function(e) {
                                i.addGlobalContexts(e)
                            },
                            clearGlobalContexts: function() {
                                i.clearGlobalContexts()
                            },
                            removeGlobalContexts: function(e) {
                                i.removeGlobalContexts(e)
                            }
                        };
                        return l
                    }(null == t || t, u, i),
                    s = r(r({}, c), {
                        addPlugin: function(e) {
                            var n, t, r = e.plugin;
                            u.push(r), null === (n = r.logger) || void 0 === n || n.call(r, S), null === (t = r.activateCorePlugin) || void 0 === t || t.call(r, s)
                        },
                        deactivate: function() {
                            u.forEach(function(e) {
                                var n;
                                null === (n = e.deactivatePlugin) || void 0 === n || n.call(e, s)
                            }), u.length = 0, n = !1
                        }
                    });
                return null == u || u.forEach(function(e) {
                    var n, t;
                    null === (n = e.logger) || void 0 === n || n.call(e, S), null === (t = e.activateCorePlugin) || void 0 === t || t.call(e, s)
                }), s
            }

            function _(e) {
                var n = e.event,
                    t = n.schema,
                    r = n.data,
                    o = h(),
                    i = {
                        schema: "iglu:com.snowplowanalytics.snowplow/unstruct_event/jsonschema/1-0-0",
                        data: {
                            schema: t,
                            data: r
                        }
                    };
                return o.add("e", "ue"), o.addJson("ue_px", "ue_pr", i), o
            }

            function q(e) {
                var n = e.maxSize,
                    t = void 0 === n ? 1e3 : n,
                    r = e.events,
                    o = a([], void 0 === r ? [] : r, !0),
                    i = function() {
                        return Promise.resolve(o.length)
                    };
                return {
                    count: i,
                    add: function(e) {
                        for (o.push(e); o.length > t;) o.shift();
                        return i()
                    },
                    removeHead: function(e) {
                        for (var n = 0; n < e; n++) o.shift();
                        return Promise.resolve()
                    },
                    iterator: function() {
                        var e = 0,
                            n = a([], o, !0);
                        return {
                            next: function() {
                                return e < n.length ? Promise.resolve({
                                    value: n[e++],
                                    done: !1
                                }) : Promise.resolve({
                                    value: void 0,
                                    done: !0
                                })
                            }
                        }
                    },
                    getAll: function() {
                        return Promise.resolve(a([], o, !0))
                    },
                    getAllPayloads: function() {
                        return Promise.resolve(o.map(function(e) {
                            return e.payload
                        }))
                    }
                }
            }

            function H(e) {
                return JSON.stringify({
                    schema: "iglu:com.snowplowanalytics.snowplow/payload_data/jsonschema/1-0-4",
                    data: e
                })
            }

            function F(e) {
                var n, t, o = e.endpoint,
                    i = e.protocol,
                    a = void 0 === i ? "https" : i,
                    u = e.port,
                    c = e.eventMethod,
                    s = void 0 === c ? "post" : c,
                    l = e.customHeaders,
                    f = e.connectionTimeout,
                    d = e.keepalive,
                    v = void 0 !== d && d,
                    g = e.postPath,
                    p = void 0 === g ? "/com.snowplowanalytics.snowplow/tp2" : g,
                    h = e.useStm,
                    m = void 0 === h || h,
                    y = e.maxPostBytes,
                    w = void 0 === y ? 4e4 : y,
                    b = e.credentials,
                    k = void 0 === b ? "include" : b,
                    S = [],
                    x = "post" === s.toLowerCase();

                function A() {
                    var e = S.reduce(function(e, n) {
                        return e + (x ? n.getPOSTRequestBytesCount() : n.getGETRequestBytesCount())
                    }, 0);
                    return x && (e += 88), e
                }

                function T() {
                    return S.length > 0 ? S[0].getServerAnonymization() : void 0
                }

                function P() {
                    var e = o;
                    return o.includes("://") || (e = "".concat(a, "://").concat(o)), u && (e = "".concat(e, ":").concat(u)), e + (x ? p : "/i")
                }

                function C(e, o) {
                    E(!1), t = new AbortController, n = setTimeout(function() {
                        var e = "Request timed out";
                        console.error(e), n = void 0, E(!1, e)
                    }, null != f ? f : 5e3);
                    var i, a = r({
                        headers: (i = new Headers, x && i.append("Content-Type", "application/json; charset=UTF-8"), l && Object.keys(l).forEach(function(e) {
                            i.append(e, l[e])
                        }), T() && i.append("SP-Anonymous", "*"), i),
                        signal: t.signal,
                        keepalive: v,
                        credentials: k
                    }, o);
                    return new Request(e, a)
                }

                function I() {
                    var e = function(e) {
                        for (var n = (new Date).getTime().toString(), t = 0; t < e.length; t++) e[t].stm = n;
                        return e
                    }(S.map(function(e) {
                        return e.getPOSTRequestBody()
                    }));
                    return C(P(), {
                        method: "POST",
                        body: H(e)
                    })
                }

                function E(e, r) {
                    if (void 0 !== n && (clearTimeout(n), n = void 0), void 0 !== t) {
                        var o = t;
                        t = void 0, e || o.abort(r)
                    }
                }
                return {
                    addEvent: function(e) {
                        return !(S.length > 0 && T() !== e.getServerAnonymization()) && (S.push(e), !0)
                    },
                    getEvents: function() {
                        return S
                    },
                    toRequest: function() {
                        if (0 !== S.length) return x ? I() : function() {
                            if (1 !== S.length) throw new Error("Only one event can be sent in a GET request");
                            return C(S[0].getGETRequestURL(P(), m), {
                                method: "GET"
                            })
                        }()
                    },
                    countBytes: A,
                    countEvents: function() {
                        return S.length
                    },
                    isFull: function() {
                        return x ? A() >= w : S.length >= 1
                    },
                    closeRequest: E
                }
            }

            function G(e) {
                for (var n = 0, t = 0; t < e.length; t++) {
                    var r = e.charCodeAt(t);
                    r <= 127 ? n += 1 : r <= 2047 ? n += 2 : r >= 55296 && r <= 57343 ? (n += 4, t++) : n += r < 65535 ? 3 : 4
                }
                return n
            }

            function X(e) {
                var n = null,
                    t = null,
                    r = null,
                    o = null;

                function i() {
                    return e.payload
                }

                function a(e) {
                    return null === n && (n = function(e) {
                        var n = {
                                co: !0,
                                cx: !0
                            },
                            t = [];
                        for (var r in e) e.hasOwnProperty(r) && !n[r] && t.push(r + "=" + encodeURIComponent(e[r]));
                        for (var o in n) e.hasOwnProperty(o) && n[o] && t.push(o + "=" + encodeURIComponent(e[o]));
                        return "?" + t.join("&")
                    }(e)), n
                }

                function u() {
                    var e;
                    return null === t && (e = i(), t = Object.keys(e).map(function(n) {
                        return [n, e[n]]
                    }).reduce(function(e, n) {
                        var t = n[0],
                            r = n[1];
                        return e[t] = r.toString(), e
                    }, {})), t
                }
                return {
                    getPayload: i,
                    getServerAnonymization: function() {
                        var n;
                        return null !== (n = e.svrAnon) && void 0 !== n && n
                    },
                    getGETRequestURL: function(e, n) {
                        var t = a(i());
                        return n ? e + t.replace("?", "?stm=" + (new Date).getTime() + "&") : e + t
                    },
                    getGETRequestBytesCount: function() {
                        if (null === r) {
                            var e = a(i());
                            r = G(e)
                        }
                        return r
                    },
                    getPOSTRequestBody: u,
                    getPOSTRequestBytesCount: function() {
                        return null === o && (o = G(JSON.stringify(u()))), o
                    }
                }
            }

            function Y(e) {
                var n = e.endpoint,
                    t = e.eventMethod,
                    r = void 0 === t ? "post" : t,
                    a = e.postPath,
                    u = e.protocol,
                    c = e.port,
                    s = e.maxPostBytes,
                    l = void 0 === s ? 4e4 : s,
                    f = e.maxGetBytes,
                    d = e.bufferSize,
                    v = void 0 === d ? 1 : d,
                    g = e.customHeaders,
                    p = e.serverAnonymization,
                    h = e.connectionTimeout,
                    m = e.keepalive,
                    y = e.cookieExtensionService,
                    w = e.idService,
                    b = e.dontRetryStatusCodes,
                    k = void 0 === b ? [] : b,
                    x = e.retryStatusCodes,
                    A = void 0 === x ? [] : x,
                    T = e.retryFailedRequests,
                    P = void 0 === T || T,
                    C = e.onRequestFailure,
                    I = e.onRequestSuccess,
                    E = e.customFetch,
                    O = void 0 === E ? fetch : E,
                    D = e.useStm,
                    U = e.eventStore,
                    L = void 0 === U ? q({}) : U,
                    R = e.credentials;
                y = y || w;
                var j = !1,
                    M = !1,
                    V = "post" === r.toLowerCase();

                function N(e, n) {
                    void 0 !== C && setTimeout(function() {
                        try {
                            null == C || C(e, n)
                        } catch (e) {
                            S.error("Error in onRequestFailure", e)
                        }
                    }, 0)
                }

                function B(e) {
                    return o(this, void 0, void 0, function() {
                        var n, t, r, o, a, u;
                        return i(this, function(i) {
                            switch (i.label) {
                                case 0:
                                    if (void 0 === (n = e.toRequest())) throw new Error("Empty batch");
                                    t = e.getEvents().map(function(e) {
                                        return e.getPayload()
                                    }), i.label = 1;
                                case 1:
                                    return i.trys.push([1, 4, , 5]), [4, O(n)];
                                case 2:
                                    return [4, (r = i.sent()).text()];
                                case 3:
                                    return i.sent(), e.closeRequest(!0), r.ok ? (function(e, n) {
                                        void 0 !== I && setTimeout(function() {
                                            try {
                                                null == I || I(e, n)
                                            } catch (e) {
                                                S.error("Error in onRequestSuccess", e)
                                            }
                                        }, 0)
                                    }(t, r), [2, {
                                        success: !0,
                                        retry: !1,
                                        status: r.status
                                    }]) : (c = r.status, o = !(c >= 200 && c < 300 || !P || !A.includes(c) && k.includes(c)), N({
                                        events: t,
                                        status: r.status,
                                        message: r.statusText,
                                        willRetry: o
                                    }, r), [2, {
                                        success: !1,
                                        retry: o,
                                        status: r.status
                                    }]);
                                case 4:
                                    return a = i.sent(), e.closeRequest(!1), u = "string" == typeof a ? a : a ? a.message : "Unknown error", N({
                                        events: t,
                                        message: u,
                                        willRetry: !0
                                    }), [2, {
                                        success: !1,
                                        retry: !0
                                    }];
                                case 5:
                                    return [2]
                            }
                            var c
                        })
                    })
                }

                function z() {
                    return F({
                        endpoint: n,
                        protocol: u,
                        port: c,
                        eventMethod: r,
                        customHeaders: g,
                        connectionTimeout: h,
                        keepalive: m,
                        maxPostBytes: l,
                        useStm: D,
                        credentials: R,
                        postPath: a
                    })
                }

                function _() {
                    return o(this, void 0, void 0, function() {
                        var e;
                        return i(this, function(n) {
                            switch (n.label) {
                                case 0:
                                    return !y || j ? [3, 2] : (j = !0, e = new Request(y, {
                                        method: "GET"
                                    }), [4, O(e)]);
                                case 1:
                                    n.sent(), n.label = 2;
                                case 2:
                                    return [2]
                            }
                        })
                    })
                }

                function H() {
                    return o(this, void 0, void 0, function() {
                        var e;
                        return i(this, function(n) {
                            switch (n.label) {
                                case 0:
                                    if (M) return [3, 5];
                                    M = !0, n.label = 1;
                                case 1:
                                    return n.trys.push([1, 3, 4, 5]), [4, G()];
                                case 2:
                                    return n.sent(), [3, 5];
                                case 3:
                                    return e = n.sent(), S.error("Error sending events", e), [3, 5];
                                case 4:
                                    return M = !1, [7];
                                case 5:
                                    return [2]
                            }
                        })
                    })
                }

                function G() {
                    return o(this, void 0, void 0, function() {
                        var e, n, t, r, o, a, u, c, s;
                        return i(this, function(i) {
                            switch (i.label) {
                                case 0:
                                    return [4, _()];
                                case 1:
                                    i.sent(), e = z(), n = L.iterator(), i.label = 2;
                                case 2:
                                    return e.isFull() ? [3, 4] : [4, n.next()];
                                case 3:
                                    return t = i.sent(), r = t.value, t.done || void 0 === r ? [3, 4] : (o = X(r), e.addEvent(o) ? [3, 2] : [3, 4]);
                                case 4:
                                    return 0 === e.countEvents() ? [2] : [4, B(e)];
                                case 5:
                                    return a = i.sent(), u = a.success, c = a.retry, s = a.status, !u && c ? [3, 7] : (u || S.error("Status ".concat(s, ", will not retry.")), [4, L.removeHead(e.countEvents())]);
                                case 6:
                                    i.sent(), i.label = 7;
                                case 7:
                                    return u ? [4, G()] : [3, 9];
                                case 8:
                                    i.sent(), i.label = 9;
                                case 9:
                                    return [2]
                            }
                        })
                    })
                }
                return k = k.concat([400, 401, 403, 410, 422]), {
                    flush: H,
                    input: function(e) {
                        return o(this, void 0, void 0, function() {
                            var n, t, r;
                            return i(this, function(o) {
                                switch (o.label) {
                                    case 0:
                                        return n = function(e) {
                                            var n = e.payload,
                                                t = e.svrAnon;
                                            return {
                                                payload: n,
                                                svrAnon: void 0 !== t && t
                                            }
                                        }({
                                            payload: e,
                                            svrAnon: p
                                        }), t = X(n), i = t, c = function(e, n) {
                                            return S.warn("Event (" + e + "B) too big, max is " + n)
                                        }, (V ? ((u = (a = i.getPOSTRequestBytesCount() + 88) > l) && c(a, l), u) : void 0 !== f && ((u = (a = i.getGETRequestBytesCount()) > f) && c(a, f), u)) ? ((r = z()).addEvent(t), [4, B(r)]) : [3, 2];
                                    case 1:
                                        return o.sent(), [3, 5];
                                    case 2:
                                        return [4, L.add(n)];
                                    case 3:
                                        return o.sent() >= v ? [4, H()] : [3, 5];
                                    case 4:
                                        o.sent(), o.label = 5;
                                    case 5:
                                        return [2]
                                }
                                var i, a, u, c
                            })
                        })
                    },
                    setCollectorUrl: function(e) {
                        n = e
                    },
                    setAnonymousTracking: function(e) {
                        p = e
                    },
                    setBufferSize: function(e) {
                        v = e
                    }
                }
            }

            function J(e) {
                try {
                    var n = window.localStorage;
                    return n.removeItem(e), n.removeItem(e + ".expires"), !0
                } catch (e) {
                    return !1
                }
            }

            function W(e) {
                try {
                    return window.sessionStorage.getItem(e)
                } catch (e) {
                    return
                }
            }
            var Z = {
                sessionId: !0,
                sourceId: !0,
                sourcePlatform: !1,
                userId: !1,
                reason: !1
            };

            function $(e) {
                return btoa(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/\=+$/, "")
            }

            function Q(e) {
                return Number.isInteger && Number.isInteger(e) || "number" == typeof e && isFinite(e) && Math.floor(e) === e
            }

            function K(e) {
                if (!(t = e) || "string" != typeof t.valueOf()) {
                    e = e.text || "";
                    var n = document.getElementsByTagName("title");
                    n && null != n[0] && (e = n[0].text)
                }
                var t;
                return e
            }

            function ee(e) {
                var n = new RegExp("^(?:(?:https?|ftp):)/*(?:[^@]+@)?([^:/#]+)").exec(e);
                return n ? n[1] : e
            }

            function ne(e) {
                var n = e.length;
                return "." === e.charAt(--n) && (e = e.slice(0, n)), "*." === e.slice(0, 2) && (e = e.slice(1)), e
            }

            function te(e) {
                var n = window,
                    t = oe("referrer", n.location.href) || oe("referer", n.location.href);
                if (t) return t;
                if (e) return e;
                try {
                    if (n.top) return n.top.document.referrer;
                    if (n.parent) return n.parent.document.referrer
                } catch (e) {}
                return document.referrer
            }

            function re(e, n, t, r) {
                return e.addEventListener ? (e.addEventListener(n, t, r), !0) : e.attachEvent ? e.attachEvent("on" + n, t) : void(e["on" + n] = t)
            }

            function oe(e, n) {
                var t = new RegExp("^[^#]*[?&]" + e + "=([^&#]*)").exec(n);
                return t ? decodeURIComponent(t[1].replace(/\+/g, " ")) : null
            }

            function ie(e, n, t, r, o) {
                ue(e, "", -1, n, t, r, o)
            }

            function ae(e) {
                for (var n = document.cookie.split("; "), t = [], r = 0; r < n.length; r++) n[r].substring(0, e.length) === e && t.push(n[r]);
                return t
            }

            function ue(e, n, t, r, o, i, a) {
                return arguments.length > 1 ? document.cookie = e + "=" + encodeURIComponent(null != n ? n : "") + (t ? "; Expires=" + new Date(+new Date + 1e3 * t).toUTCString() : "") + (r ? "; Path=" + r : "") + (o ? "; Domain=" + o : "") + (i ? "; SameSite=" + i : "") + (a ? "; Secure" : "") : decodeURIComponent((("; " + document.cookie).split("; " + e + "=")[1] || "").split(";")[0])
            }

            function ce(e, n) {
                var t, r = null !== (t = e.eventStore) && void 0 !== t ? t : function(e) {
                    var n = e.trackerId,
                        t = e.maxLocalStorageQueueSize,
                        r = void 0 === t ? 1e3 : t,
                        o = e.useLocalStorage,
                        i = void 0 === o || o,
                        a = "snowplowOutQueue_".concat(n),
                        u = function() {
                            if (!i) return q({
                                maxSize: r
                            });
                            try {
                                var e = window.localStorage.getItem(a),
                                    n = e ? JSON.parse(e) : [];
                                return q({
                                    maxSize: r,
                                    events: n
                                })
                            } catch (e) {
                                return console.error("Failed to access localStorage when initializing event store:", e), q({
                                    maxSize: r
                                })
                            }
                        }(),
                        c = u.getAll,
                        s = u.getAllPayloads,
                        l = u.add,
                        f = u.count,
                        d = u.iterator,
                        v = u.removeHead;

                    function g() {
                        return i ? c().then(function(e) {
                            try {
                                window.localStorage.setItem(a, JSON.stringify(e))
                            } catch (e) {
                                console.error("Failed to persist events to localStorage:", e)
                            }
                        }) : Promise.resolve()
                    }
                    return {
                        count: f,
                        add: function(e) {
                            return l(e), g().then(f)
                        },
                        removeHead: function(e) {
                            return v(e), g()
                        },
                        iterator: d,
                        getAll: c,
                        getAllPayloads: s,
                        setUseLocalStorage: function(e) {
                            i = e
                        }
                    }
                }(e);
                e.eventStore = r;
                var o = Y(e);
                return n.bufferFlushers.push(o.flush), {
                    enqueueRequest: o.input,
                    executeQueue: o.flush,
                    setAnonymousTracking: o.setAnonymousTracking,
                    setCollectorUrl: o.setCollectorUrl,
                    setBufferSize: o.setBufferSize,
                    setUseLocalStorage: function(e) {
                        r.hasOwnProperty("setUseLocalStorage") && r.setUseLocalStorage(e)
                    }
                }
            }

            function se(e, n, t) {
                var r, o, i, a;
                return "translate.googleusercontent.com" === e ? ("" === t && (t = n), e = ee(n = null !== (o = n, i = "u", r = (a = new RegExp("^(?:https?|ftp)(?::/*(?:[^?]+))([?][^#]+)").exec(o)) && (null == a ? void 0 : a.length) > 1 ? oe(i, a[1]) : null) && void 0 !== r ? r : "")) : "cc.bingj.com" !== e && "webcache.googleusercontent.com" !== e || (e = ee(n = document.links[0].href)), [e, n, t]
            }

            function le(e, n) {
                void 0 === n && (n = {
                    memorizedVisitCount: 1
                });
                var t = n.memorizedVisitCount;
                pe(e) ? (e[7] = e[6], e[5] = e[4], e[3]++) : e[3] = t;
                var r = d();
                return e[6] = r, e[10] = 0, e[8] = "", e[9] = void 0, r
            }

            function fe(e) {
                e[4] = Math.round((new Date).getTime() / 1e3)
            }

            function de(e, n, t) {
                var r = e[9];
                return {
                    userId: t ? "00000000-0000-0000-0000-000000000000" : e[1],
                    sessionId: e[6],
                    eventIndex: e[10],
                    sessionIndex: e[3],
                    previousSessionId: t ? null : e[7] || null,
                    storageMechanism: "localStorage" == n ? "LOCAL_STORAGE" : "COOKIE_1",
                    firstEventId: e[8] || null,
                    firstEventTimestamp: r ? new Date(r).toISOString() : null
                }
            }

            function ve(e) {
                return e[6]
            }

            function ge(e) {
                return e[3]
            }

            function pe(e) {
                return "0" === e[0]
            }

            function he(e) {
                return e[10]
            }
            var me = "iglu:com.snowplowanalytics.snowplow/web_page/jsonschema/1-0-0",
                ye = "iglu:com.snowplowanalytics.snowplow/browser_context/jsonschema/2-0-0",
                we = "iglu:com.snowplowanalytics.snowplow/client_session/jsonschema/1-0-2";
            var be, ke = !1,
                Se = null;

            function xe() {
                return "ResizeObserver" in window ? (be || (be = Ae()), function() {
                    if (!ke && document && document.body && document.documentElement) {
                        ke = !0;
                        var e = new ResizeObserver(function() {
                            Se || (Se = requestAnimationFrame(function() {
                                Se = null, be = Ae()
                            }))
                        });
                        e.observe(document.body), e.observe(document.documentElement)
                    }
                }(), be) : Ae()
            }

            function Ae() {
                return {
                    viewport: Te(),
                    documentSize: (e = document.documentElement, n = document.body, t = n ? Math.max(n.offsetHeight, n.scrollHeight) : 0, Pe(Math.max(e.clientWidth, e.offsetWidth, e.scrollWidth), Math.max(e.clientHeight, e.offsetHeight, e.scrollHeight, t))),
                    resolution: Pe(screen.width, screen.height),
                    colorDepth: screen.colorDepth,
                    devicePixelRatio: window.devicePixelRatio,
                    cookiesEnabled: window.navigator.cookieEnabled,
                    online: window.navigator.onLine,
                    browserLanguage: window.navigator.language || window.navigator.userLanguage,
                    documentLanguage: document.documentElement.lang,
                    webdriver: window.navigator.webdriver,
                    deviceMemory: window.navigator.deviceMemory,
                    hardwareConcurrency: Math.floor(window.navigator.hardwareConcurrency) || void 0
                };
                var e, n, t
            }

            function Te() {
                var e, n;
                if ("innerWidth" in window) e = window.innerWidth, n = window.innerHeight;
                else {
                    var t = document.documentElement || document.body;
                    e = t.clientWidth, n = t.clientHeight
                }
                return Pe(Math.max(0, e), Math.max(0, n))
            }

            function Pe(e, n) {
                return isNaN(e) || isNaN(n) ? null : Math.floor(e) + "x" + Math.floor(n)
            }

            function Ce(e) {
                var n, t, r, o = !0;

                function i() {
                    if (void 0 !== n && (clearTimeout(n), n = void 0), !o && (o = !0, void 0 !== t)) {
                        var r = t[0],
                            i = t[1],
                            a = t[2],
                            u = t[3],
                            c = t[4],
                            s = t[5];
                        ue(e, r, i, a, u, c, s)
                    }
                }
                return {
                    getValue: function() {
                        var n;
                        return t && (!r || r > new Date) && null !== (n = t[0]) && void 0 !== n ? n : ue(e)
                    },
                    setValue: function(e, a, u, c, s, l) {
                        return t = [e, a, u, c, s, l], o = !1, void 0 === n && (n = setTimeout(function() {
                            n = void 0, i()
                        }, 10)), r = new Date(Date.now() + 1e3 * Math.min(.05, null != a ? a : .05)), !0
                    },
                    deleteValue: function(r, i, a, u) {
                        t = void 0, o = !0, void 0 !== n && (clearTimeout(n), n = void 0), ie(e, r, i, a, u)
                    },
                    flush: i
                }
            }
            var Ie = function() {
                    var e = {};

                    function n(n) {
                        return e[n] || (e[n] = Ce(n)), e[n]
                    }
                    return {
                        getCookie: function(e) {
                            return n(e).getValue()
                        },
                        setCookie: function(e, t, r, o, i, a, u) {
                            return n(e).setValue(t, r, o, i, a, u)
                        },
                        deleteCookie: function(e, t, r, o, i) {
                            n(e).deleteValue(t, r, o, i)
                        },
                        clearCache: function() {
                            e = {}
                        },
                        flush: function() {
                            for (var n = 0, t = Object.values(e); n < t.length; n++) {
                                t[n].flush()
                            }
                        }
                    }
                }(),
                Ee = {
                    getCookie: ue,
                    setCookie: function(e, n, t, r, o, i, a) {
                        return ue(e, n, t, r, o, i, a), -1 !== document.cookie.indexOf("".concat(e, "="))
                    },
                    deleteCookie: ie,
                    flush: function() {}
                };

            function Oe(e, n, t, o, i, u) {
                void 0 === u && (u = {});
                var c = [],
                    s = function(e, n, t, o, i, u) {
                        var s, l, f, v, g, p, m, y, w, b, k, x, A, T, P, C, I, E, O, D, U;
                        u.eventMethod = null !== (s = u.eventMethod) && void 0 !== s ? s : "post";
                        var L, R, j = function(e) {
                                var n;
                                return null !== (n = e.stateStorageStrategy) && void 0 !== n ? n : "cookieAndLocalStorage"
                            },
                            M = function(e) {
                                var n;
                                return "boolean" != typeof e.anonymousTracking && !0 === (null === (n = e.anonymousTracking) || void 0 === n ? void 0 : n.withSessionTracking)
                            },
                            V = function(e) {
                                var n;
                                return "boolean" != typeof e.anonymousTracking && !0 === (null === (n = e.anonymousTracking) || void 0 === n ? void 0 : n.withServerAnonymisation)
                            },
                            N = function(e) {
                                return !!e.anonymousTracking
                            },
                            B = null !== (f = null === (l = null == u ? void 0 : u.contexts) || void 0 === l ? void 0 : l.browser) && void 0 !== f && f,
                            _ = null === (g = null === (v = null == u ? void 0 : u.contexts) || void 0 === v ? void 0 : v.webPage) || void 0 === g || g,
                            q = u.synchronousCookieWrite ? Ee : Ie;
                        c.push((L = function(e) {
                            return un ? null : e
                        }, R = function(e) {
                            return on ? e : L(e)
                        }, {
                            beforeTrack: function(e) {
                                var n = jn("ses"),
                                    t = Zn(),
                                    r = 0 === he(t);
                                if (Re = !!be && !!q.getCookie(be), nn || Re) Yn();
                                else {
                                    pe(t) ? (Ue = n || "none" == cn ? ve(t) : le(t), fn = ge(t)) : (new Date).getTime() - sn > 1e3 * rn && (fn++, Ue = le(t, {
                                            memorizedVisitCount: fn
                                        })), fe(t),
                                        function(e, n) {
                                            if (0 === e[10]) {
                                                var t = n.build();
                                                e[8] = t.eid;
                                                var r = t.dtm || t.ttm;
                                                e[9] = r ? parseInt(r) : void 0
                                            }
                                        }(t, e),
                                        function(e) {
                                            e[10] += 1
                                        }(t);
                                    var o = xe(),
                                        i = o.viewport,
                                        a = o.documentSize;
                                    e.add("vp", i), e.add("ds", a), e.add("vid", R(fn)), e.add("sid", R(Ue)), e.add("duid", L(function(e) {
                                        return e[1]
                                    }(t))), e.add("uid", L(Le)), En(), e.add("refr", Un(H || _e)), e.add("url", Un(F || ze));
                                    var u = de(t, cn, un);
                                    if (!mn || un && !on || yn && (window.SnowplowWebInterfaceV2 || window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.snowplowV2 || window.ReactNativeWebView) || function(e, n) {
                                            var t = {
                                                schema: we,
                                                data: n
                                            };
                                            e.addContextEntity(t)
                                        }(e, u), "none" != cn) {
                                        Gn(t);
                                        var c = Fn();
                                        n && !r || !c || !wn || bn || (q.flush(), wn(u), bn = !1)
                                    }
                                    sn = (new Date).getTime()
                                }
                            }
                        })), _ && c.push({
                            contexts: function() {
                                return [{
                                    schema: me,
                                    data: {
                                        id: Kn()
                                    }
                                }]
                            }
                        }), B && c.push({
                            contexts: function() {
                                return [{
                                    schema: ye,
                                    data: r(r({}, xe()), {
                                        tabId: et()
                                    })
                                }]
                            }
                        }), c.push.apply(c, null !== (p = u.plugins) && void 0 !== p ? p : []);
                        var H, F, G, X, Y, be, ke, Se, Ae, Te, Ce, Oe, De, Ue, Le, Re, je, Me = z({
                                base64: null !== (m = u.encodeBase64) && void 0 !== m ? m : "post" !== u.eventMethod,
                                corePlugins: c,
                                callback: function(e) {
                                    nn || Re || dn.enqueueRequest(e.build())
                                }
                            }),
                            Ve = document.characterSet || document.charset,
                            Ne = se(window.location.hostname, window.location.href, te()),
                            Be = ne(Ne[0]),
                            ze = Ne[1],
                            _e = Ne[2],
                            qe = null !== (y = u.platform) && void 0 !== y ? y : "web",
                            He = null !== (w = u.appId) && void 0 !== w ? w : "",
                            Fe = u.appVersion,
                            Ge = document.title,
                            Xe = !1,
                            Ye = null === (b = u.resetActivityTrackingOnPageView) || void 0 === b || b,
                            Je = null !== (k = u.cookieName) && void 0 !== k ? k : "_sp_",
                            We = null !== (x = u.cookieDomain) && void 0 !== x ? x : void 0,
                            Ze = null !== (A = u.discoverRootDomain) && void 0 !== A ? A : void 0 === We,
                            $e = "/",
                            Qe = null !== (T = u.cookieSameSite) && void 0 !== T ? T : "Lax",
                            Ke = null === (P = u.cookieSecure) || void 0 === P || P,
                            en = window.navigator.doNotTrack || window.navigator.msDoNotTrack || window.doNotTrack,
                            nn = void 0 !== u.respectDoNotTrack && (u.respectDoNotTrack && ("yes" === en || "1" === en)),
                            tn = null !== (C = u.cookieLifetime) && void 0 !== C ? C : 63072e3,
                            rn = null !== (I = u.sessionCookieTimeout) && void 0 !== I ? I : 1800,
                            on = M(u),
                            an = V(u),
                            un = N(u),
                            cn = j(u),
                            sn = (new Date).getTime(),
                            ln = {
                                metrics: {
                                    mouseDistance: 0,
                                    scrollDistance: 0,
                                    keyPresses: 0,
                                    clicks: 0,
                                    touches: 0
                                },
                                lastMouseX: void 0,
                                lastMouseY: void 0,
                                lastScrollX: void 0,
                                lastScrollY: void 0
                            },
                            fn = 1,
                            dn = ce(r({
                                trackerId: e,
                                endpoint: $n(o),
                                serverAnonymization: an,
                                useLocalStorage: "localStorage" == cn || "cookieAndLocalStorage" == cn
                            }, u), i),
                            vn = !1,
                            gn = null !== (E = u.preservePageViewIdForUrl) && void 0 !== E && E,
                            pn = void 0,
                            hn = {
                                enabled: !1,
                                installed: !1,
                                configurations: {}
                            },
                            mn = null !== (D = null === (O = u.contexts) || void 0 === O ? void 0 : O.session) && void 0 !== D && D,
                            yn = null !== (U = u.disableSessionContextWithinWebView) && void 0 !== U && U,
                            wn = u.onSessionUpdateCallback,
                            bn = !1,
                            kn = "boolean" == typeof(je = u.useExtendedCrossDomainLinker || !1) ? {
                                useExtendedCrossDomainLinker: je
                            } : {
                                useExtendedCrossDomainLinker: !0,
                                collectCrossDomainAttributes: je
                            },
                            Sn = kn.useExtendedCrossDomainLinker,
                            xn = kn.collectCrossDomainAttributes;
                        Ze && !We && (We = function(e, n) {
                            for (var t = window.location.hostname, r = "_sp_root_domain_test_", o = r + (new Date).getTime(), i = "_test_value_" + (new Date).getTime(), a = t.split("."), u = a.length - 2; u >= 0; u--) {
                                var c = a.slice(u).join(".");
                                if (ue(o, i, 0, "/", c, e, n), ue(o) === i) {
                                    ie(o, "/", c, e, n);
                                    for (var s = ae(r), l = 0; l < s.length; l++) ie(s[l], "/", c, e, n);
                                    return c
                                }
                            }
                            return t
                        }(Qe, Ke));
                        var An = window.navigator.cookieEnabled,
                            Tn = screen.colorDepth,
                            Pn = window.navigator.language || window.navigator.userLanguage,
                            Cn = Pe(screen.width, screen.height),
                            In = function() {
                                if ("object" == typeof Intl && "function" == typeof Intl.DateTimeFormat) return (new Intl.DateTimeFormat).resolvedOptions().timeZone
                            }();

                        function En() {
                            (Ne = se(window.location.hostname, window.location.href, te()))[1] !== ze && (_e = te(ze)), Be = ne(Ne[0]), ze = Ne[1]
                        }

                        function On(e) {
                            return function(n) {
                                var t = n.currentTarget,
                                    o = function(e, n, t) {
                                        var o, i = (new Date).getTime(),
                                            a = r(r({}, Z), n),
                                            u = t.domainUserId,
                                            c = t.userId,
                                            s = t.sessionId,
                                            l = t.sourceId,
                                            f = t.sourcePlatform,
                                            d = t.event,
                                            v = d.currentTarget,
                                            g = "function" == typeof a.reason ? a.reason(d) : null === (o = null == v ? void 0 : v.textContent) || void 0 === o ? void 0 : o.trim();
                                        return e ? [u, i, a.sessionId && s, a.userId && $(c || ""), a.sourceId && $(l || ""), a.sourcePlatform && f, a.reason && $(g || "")].map(function(e) {
                                            return e || ""
                                        }).join(".").replace(/([.]*$)/, "") : t.domainUserId + "." + i
                                    }(e, xn, {
                                        domainUserId: De,
                                        userId: Le || void 0,
                                        sessionId: Ue,
                                        sourceId: He,
                                        sourcePlatform: qe,
                                        event: n
                                    });
                                (null == t ? void 0 : t.href) && (t.href = function(e, n, t) {
                                    var r = n + "=" + t,
                                        o = e.split("#"),
                                        i = o[0].split("?"),
                                        a = i.shift(),
                                        u = i.join("?");
                                    if (u) {
                                        for (var c = !0, s = u.split("&"), l = 0; l < s.length; l++)
                                            if (s[l].substr(0, n.length + 1) === n + "=") {
                                                c = !1, s[l] = r, u = s.join("&");
                                                break
                                            }
                                        c && (u = r + "&" + u)
                                    } else u = r;
                                    return o[0] = a + "?" + u, o.join("#")
                                }(t.href, "_sp", o))
                            }
                        }

                        function Dn(e) {
                            for (var n = On(Sn), t = 0; t < document.links.length; t++) {
                                var r = document.links[t];
                                !r.spDecorationEnabled && e(r) && (r.addEventListener("click", n, !0), r.addEventListener("mousedown", n, !0), r.spDecorationEnabled = !0)
                            }
                        }

                        function Un(e) {
                            var n;
                            return X && (n = new RegExp("#.*"), e = e.replace(n, "")), Y && (n = new RegExp("[{}]", "g"), e = e.replace(n, "")), e
                        }

                        function Ln(e) {
                            var n = new RegExp("^([a-z][a-z0-9+\\-.]*):", "i").exec(e);
                            return n && n[1].length <= 16 ? n[1] : null
                        }

                        function Rn(e) {
                            return Je + e + "." + Oe
                        }

                        function jn(e) {
                            var n = Rn(e);
                            return "localStorage" == cn ? function(e) {
                                try {
                                    var n = window.localStorage,
                                        t = n.getItem(e + ".expires");
                                    return null === t || +t > Date.now() ? n.getItem(e) : (n.removeItem(e), void n.removeItem(e + ".expires"))
                                } catch (e) {
                                    return
                                }
                            }(n) : "cookie" == cn || "cookieAndLocalStorage" == cn ? q.getCookie(n) : void 0
                        }

                        function Mn() {
                            En(), Oe = function(e) {
                                for (var n = [], t = 0; t < e.length; t++)(g = e.charCodeAt(t)) < 128 ? n.push(g) : g < 2048 ? n.push(192 | g >> 6, 128 | 63 & g) : g >= 55296 && g <= 56319 && t + 1 < e.length ? (g = 65536 + ((1023 & g) << 10) + (1023 & e.charCodeAt(++t)), n.push(240 | g >> 18, 128 | g >> 12 & 63, 128 | g >> 6 & 63, 128 | 63 & g)) : n.push(224 | g >> 12, 128 | g >> 6 & 63, 128 | 63 & g);
                                var r = 8 * n.length;
                                for (n.push(128); n.length % 64 != 56;) n.push(0);
                                n.push(0, 0, 0, 0), n.push(r >>> 24 & 255, r >>> 16 & 255, r >>> 8 & 255, 255 & r);
                                for (var o = 1732584193, i = 4023233417, a = 2562383102, u = 271733878, c = 3285377520, s = new Array(80), l = 0; l < n.length; l += 64) {
                                    for (t = 0; t < 16; t++) s[t] = n[l + 4 * t] << 24 | n[l + 4 * t + 1] << 16 | n[l + 4 * t + 2] << 8 | n[l + 4 * t + 3];
                                    for (t = 16; t < 80; t++) {
                                        var f = s[t - 3] ^ s[t - 8] ^ s[t - 14] ^ s[t - 16];
                                        s[t] = f << 1 | f >>> 31
                                    }
                                    var d = o,
                                        v = i,
                                        g = a,
                                        p = u,
                                        h = c;
                                    for (t = 0; t < 80; t++) {
                                        var m = void 0,
                                            y = void 0;
                                        t < 20 ? (m = v & g | ~v & p, y = 1518500249) : t < 40 ? (m = v ^ g ^ p, y = 1859775393) : t < 60 ? (m = v & g | v & p | g & p, y = 2400959708) : (m = v ^ g ^ p, y = 3395469782);
                                        var w = (d << 5 | d >>> 27) + m + h + y + s[t] | 0;
                                        h = p, p = g, g = v << 30 | v >>> 2, v = d, d = w
                                    }
                                    o = o + d | 0, i = i + v | 0, a = a + g | 0, u = u + p | 0, c = c + h | 0
                                }
                                for (var b = "", k = 0, S = [o, i, a, u, c]; k < S.length; k++) {
                                    var x = (S[k] >>> 0).toString(16);
                                    b += (x.length < 8 ? "00000000".slice(x.length) : "") + x
                                }
                                return b
                            }((We || Be) + ($e || "/")).slice(0, 4)
                        }

                        function Vn(e) {
                            var n = new Date;
                            if (ke = n.getTime(), _n() && e) switch (e.type) {
                                case "mousemove":
                                    var t = e;
                                    if (void 0 !== ln.lastMouseX && void 0 !== ln.lastMouseY) {
                                        var r = t.clientX - ln.lastMouseX,
                                            o = t.clientY - ln.lastMouseY;
                                        ln.metrics.mouseDistance += Math.sqrt(r * r + o * o)
                                    }
                                    ln.lastMouseX = t.clientX, ln.lastMouseY = t.clientY;
                                    break;
                                case "click":
                                    ln.metrics.clicks++;
                                    break;
                                case "keydown":
                                    ln.metrics.keyPresses++;
                                    break;
                                case "touchstart":
                                    ln.metrics.touches++
                            }
                        }

                        function Nn() {
                            Vn();
                            var e = Bn(),
                                n = e[0];
                            n < Se ? Se = n : n > Ae && (Ae = n);
                            var t = e[1];
                            t < Te ? Te = t : t > Ce && (Ce = t), _n() && (void 0 !== ln.lastScrollX && void 0 !== ln.lastScrollY && (ln.metrics.scrollDistance += Math.abs(n - ln.lastScrollX) + Math.abs(t - ln.lastScrollY)), ln.lastScrollX = n, ln.lastScrollY = t)
                        }

                        function Bn() {
                            var e = document.documentElement;
                            return e ? [e.scrollLeft || window.pageXOffset, e.scrollTop || window.pageYOffset] : [0, 0]
                        }

                        function zn() {
                            var e = Bn(),
                                n = e[0];
                            Se = n, Ae = n;
                            var t = e[1];
                            Te = t, Ce = t
                        }

                        function _n() {
                            var e, n;
                            return !(!(null === (e = hn.configurations.pagePing) || void 0 === e ? void 0 : e.activityMetrics) && !(null === (n = hn.configurations.callback) || void 0 === n ? void 0 : n.activityMetrics))
                        }

                        function qn() {
                            ln.metrics = {
                                mouseDistance: 0,
                                scrollDistance: 0,
                                keyPresses: 0,
                                clicks: 0,
                                touches: 0
                            }, ln.lastMouseX = void 0, ln.lastMouseY = void 0, ln.lastScrollX = void 0, ln.lastScrollY = void 0
                        }

                        function Hn(e) {
                            return Math.round(e)
                        }

                        function Fn() {
                            return Xn(Rn("ses"), "*", rn)
                        }

                        function Gn(e) {
                            var n = Rn("id"),
                                t = function(e, n) {
                                    var t = a([], e, !0);
                                    return n && (t[1] = "", t[7] = ""), t.shift(), t.join(".")
                                }(e, un);
                            return Xn(n, t, tn)
                        }

                        function Xn(e, n, t) {
                            return !(un && !on) && ("localStorage" == cn ? function(e, n, t) {
                                void 0 === t && (t = 63072e3);
                                try {
                                    var r = window.localStorage,
                                        o = Date.now() + 1e3 * t;
                                    return r.setItem("".concat(e, ".expires"), o.toString()), r.setItem(e, n), !0
                                } catch (e) {
                                    return !1
                                }
                            }(e, n, t) : ("cookie" == cn || "cookieAndLocalStorage" == cn) && q.setCookie(e, n, t, $e, We, Qe, Ke))
                        }

                        function Yn(e) {
                            var n = Rn("id"),
                                t = Rn("ses");
                            J(n), J(t), q.deleteCookie(n, $e, We, Qe, Ke), q.deleteCookie(t, $e, We, Qe, Ke), (null == e ? void 0 : e.preserveSession) || (Ue = d(), fn = 1), (null == e ? void 0 : e.preserveUser) || (De = un ? "" : d(), Le = null)
                        }

                        function Jn(e) {
                            e && e.stateStorageStrategy && (u.stateStorageStrategy = e.stateStorageStrategy, cn = j(u)), un = N(u), on = M(u), an = V(u), dn.setUseLocalStorage("localStorage" == cn || "cookieAndLocalStorage" == cn), dn.setAnonymousTracking(an)
                        }

                        function Wn() {
                            if (!un || on) {
                                var e = "none" != cn && !!jn("ses"),
                                    n = Zn();
                                De = function(e, n) {
                                    var t;
                                    return e[1] ? t = e[1] : n ? (t = "", e[1] = t) : (t = d(), e[1] = t), t
                                }(n, un), Ue = e ? ve(n) : le(n), fn = ge(n), "none" != cn && (Fn(), fe(n), Gn(n), he(n) || q.flush())
                            }
                        }

                        function Zn() {
                            return "none" == cn ? ["1", "", 0, 0, 0, void 0, "", "", "", void 0, 0] : function(e, n, t, r) {
                                var o, i = new Date,
                                    a = Math.round(i.getTime() / 1e3);
                                e ? (o = e.split(".")).unshift("0") : o = ["1", n, a, r, a, "", t], o[6] && "undefined" !== o[6] || (o[6] = d()), o[7] && "undefined" !== o[7] || (o[7] = ""), o[8] && "undefined" !== o[8] || (o[8] = ""), o[9] && "undefined" !== o[9] || (o[9] = ""), o[10] && "undefined" !== o[10] || (o[10] = 0);
                                var u = function(e, n) {
                                        var t = parseInt(e);
                                        return isNaN(t) ? n : t
                                    },
                                    c = function(e) {
                                        return e ? u(e, void 0) : void 0
                                    };
                                return [o[0], o[1], u(o[2], a), u(o[3], r), u(o[4], a), c(o[5]), o[6], o[7], o[8], c(o[9]), u(o[10], 0)]
                            }(jn("id") || void 0, De, Ue, fn)
                        }

                        function $n(e) {
                            return 0 === e.indexOf("http") ? e : ("https:" === document.location.protocol ? "https" : "http") + "://" + e
                        }

                        function Qn() {
                            vn && null != i.pageViewId || (i.pageViewId = d(), i.pageViewUrl = F || ze)
                        }

                        function Kn() {
                            return function() {
                                if (null == i.pageViewId) return !0;
                                if (vn || !gn) return !1;
                                if (void 0 === i.pageViewUrl) return !0;
                                var e = F || ze;
                                if (!0 === gn || "full" == gn || !("URL" in window)) return i.pageViewUrl != e;
                                var n = new URL(e),
                                    t = new URL(i.pageViewUrl);
                                if ("pathname" == gn) return n.pathname != t.pathname;
                                if ("pathnameAndSearch" == gn) return n.pathname != t.pathname || n.search != t.search;
                                return !1
                            }() && (i.pageViewId = d(), i.pageViewUrl = F || ze), i.pageViewId
                        }

                        function et() {
                            if ("none" === cn || un || !_) return null;
                            var e = "_sp_tab_id",
                                n = W(e);
                            return n || (! function(e, n) {
                                try {
                                    return window.sessionStorage.setItem(e, n), !0
                                } catch (e) {
                                    return !1
                                }
                            }(e, d()), n = W(e)), n || null
                        }

                        function nt(e, n) {
                            return (e || []).concat(n ? n() : [])
                        }

                        function tt(e) {
                            var n = e.title,
                                t = e.context,
                                r = e.timestamp,
                                o = e.contextCallback;
                            En(), pn && pn == Kn() && Qn(), pn = Kn(), Ge = document.title, n ? (G = n, Xe = !0) : Xe && (G = null);
                            var i = K(G || Ge);
                            Me.track(function(e) {
                                var n = e.pageUrl,
                                    t = e.pageTitle,
                                    r = e.referrer,
                                    o = h();
                                return o.add("e", "pv"), o.add("url", n), o.add("page", t), o.add("refr", r), o
                            }({
                                pageUrl: Un(F || ze),
                                pageTitle: i,
                                referrer: Un(H || _e)
                            }), nt(t, o), r);
                            var a = new Date,
                                u = !1;
                            if (hn.enabled && !hn.installed) {
                                hn.installed = !0, u = !0;
                                var c = {
                                    update: function() {
                                        if ("undefined" != typeof window && "function" == typeof window.addEventListener) {
                                            var e = !1,
                                                n = Object.defineProperty({}, "passive", {
                                                    get: function() {
                                                        e = !0
                                                    },
                                                    set: function() {}
                                                }),
                                                t = function() {};
                                            window.addEventListener("testPassiveEventSupport", t, n), window.removeEventListener("testPassiveEventSupport", t, n), c.hasSupport = e
                                        }
                                    }
                                };
                                c.update();
                                var s = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
                                Object.prototype.hasOwnProperty.call(c, "hasSupport") ? re(document, s, Vn, {
                                    passive: !0
                                }) : re(document, s, Vn), zn(), qn();
                                var l = function(e, n) {
                                    return void 0 === n && (n = Vn),
                                        function(e) {
                                            return re(document, e, n)
                                        }
                                };
                                ["click", "mouseup", "mousedown", "mousemove", "keypress", "keydown", "keyup", "touchend", "touchstart"].forEach(l(document)), ["resize", "focus", "blur"].forEach(l(window)), l(window, Nn)("scroll")
                            }
                            if (hn.enabled && (Ye || u)) {
                                ke = a.getTime(), qn();
                                var f = void 0;
                                for (f in hn.configurations) {
                                    var d = hn.configurations[f];
                                    d && (window.clearInterval(d.activityInterval), rt(d, t, o))
                                }
                            }
                        }

                        function rt(e, n, t) {
                            var o = function(e, n) {
                                    var t;
                                    En(), _n() && (t = r(r({}, ln.metrics), {
                                        mouseDistance: Math.round(ln.metrics.mouseDistance),
                                        scrollDistance: Math.round(ln.metrics.scrollDistance)
                                    }), n = n.concat([{
                                        schema: "iglu:com.snowplowanalytics.snowplow/activity_metrics/jsonschema/1-0-0",
                                        data: t
                                    }])), e({
                                        context: n,
                                        pageViewId: Kn(),
                                        minXOffset: Se,
                                        minYOffset: Te,
                                        maxXOffset: Ae,
                                        maxYOffset: Ce,
                                        activityMetrics: t
                                    }), zn(), _n() && qn()
                                },
                                i = function() {
                                    var r = new Date;
                                    ke + e.configHeartBeatTimer > r.getTime() && o(e.callback, nt(n, t))
                                };
                            0 === e.configMinimumVisitLength ? e.activityInterval = window.setInterval(i, e.configHeartBeatTimer) : e.activityInterval = window.setTimeout(function() {
                                var r = new Date;
                                ke + e.configMinimumVisitLength > r.getTime() && o(e.callback, nt(n, t)), e.activityInterval = window.setInterval(i, e.configHeartBeatTimer)
                            }, e.configMinimumVisitLength)
                        }

                        function ot(e) {
                            var n = e.minimumVisitLength,
                                t = e.heartbeatDelay,
                                r = e.callback;
                            if (Q(n) && Q(t)) return {
                                configMinimumVisitLength: 1e3 * n,
                                configHeartBeatTimer: 1e3 * t,
                                callback: r,
                                activityMetrics: e.activityMetrics
                            };
                            S.error("Activity tracking minimumVisitLength & heartbeatDelay must be integers")
                        }

                        function it(e) {
                            var n = e.context,
                                t = e.minXOffset,
                                r = e.minYOffset,
                                o = e.maxXOffset,
                                i = e.maxYOffset,
                                a = document.title;
                            a !== Ge && (Ge = a, G = void 0), Me.track(function(e) {
                                var n = e.pageUrl,
                                    t = e.pageTitle,
                                    r = e.referrer,
                                    o = e.minXOffset,
                                    i = e.maxXOffset,
                                    a = e.minYOffset,
                                    u = e.maxYOffset,
                                    c = h();
                                return c.add("e", "pp"), c.add("url", n), c.add("page", t), c.add("refr", r), o && !isNaN(Number(o)) && c.add("pp_mix", o.toString()), i && !isNaN(Number(i)) && c.add("pp_max", i.toString()), a && !isNaN(Number(a)) && c.add("pp_miy", a.toString()), u && !isNaN(Number(u)) && c.add("pp_may", u.toString()), c
                            }({
                                pageUrl: Un(F || ze),
                                pageTitle: K(G || Ge),
                                referrer: Un(H || _e),
                                minXOffset: Hn(t),
                                maxXOffset: Hn(o),
                                minYOffset: Hn(r),
                                maxYOffset: Hn(i)
                            }), n)
                        }

                        function at(e) {
                            var n = hn.configurations[e];
                            0 === (null == n ? void 0 : n.configMinimumVisitLength) ? window.clearTimeout(null == n ? void 0 : n.activityInterval) : window.clearInterval(null == n ? void 0 : n.activityInterval), hn.configurations[e] = void 0, hn.configurations.pagePing || hn.configurations.callback || qn()
                        }
                        Me.setTrackerVersion(t), Me.setTrackerNamespace(n), Me.setAppId(He), Me.setPlatform(qe), Me.addPayloadPair("cookie", An ? "1" : "0"), Me.addPayloadPair("cs", Ve), Me.addPayloadPair("lang", Pn), Me.addPayloadPair("res", Cn), Me.addPayloadPair("cd", Tn), In && Me.addPayloadPair("tz", In), Fe && Me.addPlugin({
                            plugin: {
                                contexts: function() {
                                    return [{
                                        schema: "iglu:com.snowplowanalytics.snowplow/application/jsonschema/1-0-0",
                                        data: {
                                            version: Fe
                                        }
                                    }]
                                }
                            }
                        }), Mn(), Wn(), u.preserveOriginalReferrer && _e && (H = _e), u.crossDomainLinker && Dn(u.crossDomainLinker);
                        var ut = {
                            getDomainSessionIndex: function() {
                                return fn
                            },
                            getPageViewId: Kn,
                            getTabId: et,
                            newSession: function() {
                                var e = Zn();
                                if (pe(e) ? (Ue = "none" != cn ? le(e) : ve(e), fn = ge(e)) : (fn++, Ue = le(e, {
                                        memorizedVisitCount: fn
                                    })), fe(e), "none" != cn) {
                                    var n = de(e, cn, un);
                                    Gn(e);
                                    var t = Fn();
                                    q.flush(), t && wn && (bn = !0, wn(n))
                                }
                                sn = (new Date).getTime()
                            },
                            getCookieName: function(e) {
                                return Rn(e)
                            },
                            getUserId: function() {
                                return Le
                            },
                            getDomainUserId: function() {
                                return Zn()[1]
                            },
                            getDomainUserInfo: function() {
                                return Zn()
                            },
                            getDomainSessionId: function() {
                                return Ue || ve(Zn())
                            },
                            setReferrerUrl: function(e) {
                                H = e
                            },
                            setCustomUrl: function(e) {
                                En(), F = function(e, n) {
                                    var t;
                                    return Ln(n) ? n : "/" === n.slice(0, 1) ? Ln(e) + "://" + ee(e) + n : ((t = (e = Un(e)).indexOf("?")) >= 0 && (e = e.slice(0, t)), (t = e.lastIndexOf("/")) !== e.length - 1 && (e = e.slice(0, t + 1)), e + n)
                                }(ze, e)
                            },
                            setDocumentTitle: function(e) {
                                Ge = document.title, G = e, Xe = !1
                            },
                            discardHashTag: function(e) {
                                X = e
                            },
                            discardBrace: function(e) {
                                Y = e
                            },
                            setCookiePath: function(e) {
                                $e = e, Mn()
                            },
                            setVisitorCookieTimeout: function(e) {
                                tn = e
                            },
                            crossDomainLinker: function(e) {
                                Dn(e)
                            },
                            enableActivityTracking: function(e) {
                                hn.configurations.pagePing || (hn.enabled = !0, hn.configurations.pagePing = ot(r(r({}, e), {
                                    callback: it
                                })))
                            },
                            enableActivityTrackingCallback: function(e) {
                                hn.configurations.callback || (hn.enabled = !0, hn.configurations.callback = ot(e))
                            },
                            disableActivityTracking: function() {
                                at("pagePing")
                            },
                            disableActivityTrackingCallback: function() {
                                at("callback")
                            },
                            updatePageActivity: function() {
                                Vn()
                            },
                            setOptOutCookie: function(e) {
                                be = e
                            },
                            setUserId: function(e) {
                                Le = e
                            },
                            setUserIdFromLocation: function(e) {
                                En(), Le = oe(e, ze)
                            },
                            setUserIdFromReferrer: function(e) {
                                En(), Le = oe(e, _e)
                            },
                            setUserIdFromCookie: function(e) {
                                Le = q.getCookie(e)
                            },
                            setCollectorUrl: function(e) {
                                dn.setCollectorUrl($n(e))
                            },
                            setBufferSize: function(e) {
                                dn.setBufferSize(e)
                            },
                            flushBuffer: function(e) {
                                void 0 === e && (e = {}), dn.executeQueue(), e.newBufferSize && dn.setBufferSize(e.newBufferSize)
                            },
                            trackPageView: function(e) {
                                void 0 === e && (e = {}), tt(e)
                            },
                            preservePageViewId: function() {
                                vn = !0
                            },
                            preservePageViewIdForUrl: function(e) {
                                gn = e
                            },
                            disableAnonymousTracking: function(e) {
                                var n = (null == e ? void 0 : e.stateStorageStrategy) && e.stateStorageStrategy !== cn && (!un || on) && jn("ses");
                                u.anonymousTracking = !1, Jn(e), n && Fn(), Wn(), dn.executeQueue()
                            },
                            enableAnonymousTracking: function(e) {
                                var n;
                                u.anonymousTracking = null === (n = e && (null == e ? void 0 : e.options)) || void 0 === n || n, Jn(e), on || Qn()
                            },
                            clearUserData: Yn
                        };
                        return r(r({}, ut), {
                            id: e,
                            namespace: n,
                            core: Me,
                            sharedState: i
                        })
                    }(e, n, t, o, i, u),
                    l = r(r({}, s), {
                        addPlugin: function(e) {
                            var n, t;
                            l.core.addPlugin(e), null === (t = (n = e.plugin).activateBrowserPlugin) || void 0 === t || t.call(n, l)
                        }
                    });
                return c.forEach(function(e) {
                    var n;
                    null === (n = e.activateBrowserPlugin) || void 0 === n || n.call(e, l)
                }), l
            }
            var De = {};

            function Ue(e, n) {
                try {
                    (t = null != e ? e : Object.keys(De), Le(t, De)).forEach(n)
                } catch (e) {
                    S.error("Function failed", e)
                }
                var t
            }

            function Le(e, n) {
                for (var t = [], r = 0, o = e; r < o.length; r++) {
                    var i = o[r];
                    n.hasOwnProperty(i) ? t.push(n[i]) : S.warn(i + " not configured")
                }
                return t
            }
            var Re = function() {
                this.bufferFlushers = [], this.hasLoaded = !1, this.registeredOnLoadHandlers = []
            };

            function je(e, n) {
                Ue(n, function(n) {
                    n.discardBrace(e)
                })
            }

            function Me(e, n) {
                Ue(n, function(n) {
                    n.enableActivityTrackingCallback(e)
                })
            }

            function Ve(e) {
                Ue(e, function(e) {
                    e.disableActivityTracking()
                })
            }

            function Ne(e, n) {
                Ue(n, function(n) {
                    n.setUserId(e)
                })
            }

            function Be(e, n) {
                Ue(n, function(n) {
                    n.trackPageView(e)
                })
            }

            function ze(e, n) {
                Ue(n, function(n) {
                    n.core.track(_({
                        event: e.event
                    }), e.context, e.timestamp)
                })
            }

            function _e(e, n) {
                Ue(n, function(n) {
                    n.disableAnonymousTracking(e)
                })
            }

            function qe(e, n) {
                Ue(n, function(n) {
                    n.enableAnonymousTracking(e)
                })
            }
            var He = "undefined" != typeof window ? function() {
                var e = new Re,
                    n = document,
                    t = window;

                function r() {
                    var n;
                    if (!e.hasLoaded)
                        for (e.hasLoaded = !0, n = 0; n < e.registeredOnLoadHandlers.length; n++) e.registeredOnLoadHandlers[n]();
                    return !0
                }
                return n.visibilityState && re(n, "visibilitychange", function() {
                    "hidden" == n.visibilityState && e.bufferFlushers.forEach(function(e) {
                        e(!1)
                    })
                }, !1), re(t, "beforeunload", function() {
                    e.bufferFlushers.forEach(function(e) {
                        e(!1)
                    })
                }, !1), "loading" === document.readyState ? (n.addEventListener ? n.addEventListener("DOMContentLoaded", function e() {
                    n.removeEventListener("DOMContentLoaded", e, !1), r()
                }) : n.attachEvent && n.attachEvent("onreadystatechange", function e() {
                    "complete" === n.readyState && (n.detachEvent("onreadystatechange", e), r())
                }), re(t, "load", r, !1)) : r(), e
            }() : void 0;

            function Fe(e, n, t) {
                return He ? function(e, n, t, r, o, i) {
                    return De.hasOwnProperty(e) ? null : (De[e] = Oe(e, n, t, r, o, i), De[e])
                }(e, e, "js-".concat("4.10.3"), n, He, t) : void 0
            }
        },
        756851(e) {
            "use strict";
            e.exports = function(e) {
                for (var n = [], t = e.length, r = 0; r < t; r++) {
                    var o = e.charCodeAt(r);
                    if (o >= 55296 && o <= 56319 && t > r + 1) {
                        var i = e.charCodeAt(r + 1);
                        i >= 56320 && i <= 57343 && (o = 1024 * (o - 55296) + i - 56320 + 65536, r += 1)
                    }
                    o < 128 ? n.push(o) : o < 2048 ? (n.push(o >> 6 | 192), n.push(63 & o | 128)) : o < 55296 || o >= 57344 && o < 65536 ? (n.push(o >> 12 | 224), n.push(o >> 6 & 63 | 128), n.push(63 & o | 128)) : o >= 65536 && o <= 1114111 ? (n.push(o >> 18 | 240), n.push(o >> 12 & 63 | 128), n.push(o >> 6 & 63 | 128), n.push(63 & o | 128)) : n.push(239, 191, 189)
                }
                return new Uint8Array(n).buffer
            }
        },
        504402(e, n, t) {
            var r = t(638221);
            e.exports = function(e) {
                return e = r(e ^= e >>> 16, 2246822507), e = r(e ^= e >>> 13, 3266489909), (e ^= e >>> 16) >>> 0
            }
        },
        638221(e) {
            "use strict";
            e.exports = Math.imul || function(e, n) {
                var t = 65535 & e,
                    r = 65535 & n;
                return t * r + ((e >>> 16 & 65535) * r + t * (n >>> 16 & 65535) << 16 >>> 0) | 0
            }
        },
        100595(e, n, t) {
            var r = t(638221),
                o = t(504402),
                i = t(756851),
                a = new Uint32Array([3432918353, 461845907]);

            function u(e, n) {
                return e << n | e >>> 32 - n
            }
            e.exports = function(e, n) {
                if (n = n ? 0 | n : 0, "string" == typeof e && (e = i(e)), !(e instanceof ArrayBuffer)) throw new TypeError("Expected key to be ArrayBuffer or string");
                var t = new Uint32Array([n]);
                return function(e, n) {
                        for (var t = e.byteLength / 4 | 0, o = new Uint32Array(e, 0, t), i = 0; i < t; i++) o[i] = r(o[i], a[0]), o[i] = u(o[i], 15), o[i] = r(o[i], a[1]), n[0] = n[0] ^ o[i], n[0] = u(n[0], 13), n[0] = r(n[0], 5) + 3864292196
                    }(e, t),
                    function(e, n) {
                        var t = e.byteLength / 4 | 0,
                            o = e.byteLength % 4,
                            i = 0,
                            c = new Uint8Array(e, 4 * t, o);
                        switch (o) {
                            case 3:
                                i ^= c[2] << 16;
                            case 2:
                                i ^= c[1] << 8;
                            case 1:
                                i ^= 0 | c[0], i = u(i = r(i, a[0]), 15), i = r(i, a[1]), n[0] = n[0] ^ i
                        }
                    }(e, t),
                    function(e, n) {
                        n[0] = n[0] ^ e.byteLength, n[0] = o(n[0])
                    }(e, t), t.buffer
            }
        }
    }
]);