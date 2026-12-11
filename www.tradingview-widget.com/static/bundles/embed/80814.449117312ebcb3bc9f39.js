"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [80814], {
        414123(t, e, r) {
            r.d(e, {
                default: () => u
            });
            var n = r(162316),
                a = r(981523);
            const u = (0, n.default)(a.default, "Set")
        },
        886514(t, e, r) {
            r.d(e, {
                default: () => i
            });
            var n = r(735983);
            const a = function() {
                this.__data__ = new n.default, this.size = 0
            };
            const u = function(t) {
                var e = this.__data__,
                    r = e.delete(t);
                return this.size = e.size, r
            };
            const o = function(t) {
                return this.__data__.get(t)
            };
            const f = function(t) {
                return this.__data__.has(t)
            };
            var c = r(69421),
                d = r(713148);
            const l = function(t, e) {
                var r = this.__data__;
                if (r instanceof n.default) {
                    var a = r.__data__;
                    if (!c.default || a.length < 199) return a.push([t, e]), this.size = ++r.size, this;
                    r = this.__data__ = new d.default(a)
                }
                return r.set(t, e), this.size = r.size, this
            };

            function s(t) {
                var e = this.__data__ = new n.default(t);
                this.size = e.size
            }
            s.prototype.clear = a, s.prototype.delete = u, s.prototype.get = o, s.prototype.has = f, s.prototype.set = l;
            const i = s
        },
        865330(t, e, r) {
            r.d(e, {
                default: () => n
            });
            const n = r(981523).default.Uint8Array
        },
        928453(t, e, r) {
            r.d(e, {
                default: () => u
            });
            var n = r(162316),
                a = r(981523);
            const u = (0, n.default)(a.default, "WeakMap")
        },
        820975(t, e, r) {
            r.d(e, {
                default: () => l
            });
            const n = function(t, e) {
                for (var r = -1, n = Array(t); ++r < t;) n[r] = e(r);
                return n
            };
            var a = r(531557),
                u = r(295635),
                o = r(659018),
                f = r(921143),
                c = r(165267),
                d = Object.prototype.hasOwnProperty;
            const l = function(t, e) {
                var r = (0, u.default)(t),
                    l = !r && (0, a.default)(t),
                    s = !r && !l && (0, o.default)(t),
                    i = !r && !l && !s && (0, c.default)(t),
                    p = r || l || s || i,
                    b = p ? n(t.length, String) : [],
                    y = b.length;
                for (var j in t) !e && !d.call(t, j) || p && ("length" == j || s && ("offset" == j || "parent" == j) || i && ("buffer" == j || "byteLength" == j || "byteOffset" == j) || (0, f.default)(j, y)) || b.push(j);
                return b
            }
        },
        448626(t, e, r) {
            r.d(e, {
                default: () => n
            });
            const n = function(t, e) {
                for (var r = -1, n = e.length, a = t.length; ++r < n;) t[a + r] = e[r];
                return t
            }
        },
        916085(t, e, r) {
            r.d(e, {
                default: () => u
            });
            var n = r(448626),
                a = r(295635);
            const u = function(t, e, r) {
                var u = e(t);
                return (0, a.default)(t) ? u : (0, n.default)(u, r(t))
            }
        },
        830875(t, e, r) {
            r.d(e, {
                default: () => o
            });
            var n = r(693941);
            const a = (0, r(139849).default)(Object.keys, Object);
            var u = Object.prototype.hasOwnProperty;
            const o = function(t) {
                if (!(0, n.default)(t)) return a(t);
                var e = [];
                for (var r in Object(t)) u.call(t, r) && "constructor" != r && e.push(r);
                return e
            }
        },
        899339(t, e, r) {
            r.d(e, {
                default: () => n
            });
            const n = function(t) {
                return function(e) {
                    return t(e)
                }
            }
        },
        806240(t, e, r) {
            r.d(e, {
                default: () => o
            });
            var n = r(916085),
                a = r(230951),
                u = r(309080);
            const o = function(t) {
                return (0, n.default)(t, u.default, a.default)
            }
        },
        230951(t, e, r) {
            r.d(e, {
                default: () => f
            });
            const n = function(t, e) {
                for (var r = -1, n = null == t ? 0 : t.length, a = 0, u = []; ++r < n;) {
                    var o = t[r];
                    e(o, r, t) && (u[a++] = o)
                }
                return u
            };
            var a = r(177655),
                u = Object.prototype.propertyIsEnumerable,
                o = Object.getOwnPropertySymbols;
            const f = o ? function(t) {
                return null == t ? [] : (t = Object(t), n(o(t), function(e) {
                    return u.call(t, e)
                }))
            } : a.default
        },
        969785(t, e, r) {
            r.d(e, {
                default: () => A
            });
            var n = r(162316),
                a = r(981523);
            const u = (0, n.default)(a.default, "DataView");
            var o = r(69421);
            const f = (0, n.default)(a.default, "Promise");
            var c = r(414123),
                d = r(928453),
                l = r(178497),
                s = r(730503),
                i = "[object Map]",
                p = "[object Promise]",
                b = "[object Set]",
                y = "[object WeakMap]",
                j = "[object DataView]",
                v = (0, s.default)(u),
                h = (0, s.default)(o.default),
                _ = (0, s.default)(f),
                g = (0, s.default)(c.default),
                m = (0, s.default)(d.default),
                w = l.default;
            (u && w(new u(new ArrayBuffer(1))) != j || o.default && w(new o.default) != i || f && w(f.resolve()) != p || c.default && w(new c.default) != b || d.default && w(new d.default) != y) && (w = function(t) {
                var e = (0, l.default)(t),
                    r = "[object Object]" == e ? t.constructor : void 0,
                    n = r ? (0, s.default)(r) : "";
                if (n) switch (n) {
                    case v:
                        return j;
                    case h:
                        return i;
                    case _:
                        return p;
                    case g:
                        return b;
                    case m:
                        return y
                }
                return e
            });
            const A = w
        },
        921143(t, e, r) {
            r.d(e, {
                default: () => a
            });
            var n = /^(?:0|[1-9]\d*)$/;
            const a = function(t, e) {
                var r = typeof t;
                return !!(e = e ? ? 9007199254740991) && ("number" == r || "symbol" != r && n.test(t)) && t > -1 && t % 1 == 0 && t < e
            }
        },
        693941(t, e, r) {
            r.d(e, {
                default: () => a
            });
            var n = Object.prototype;
            const a = function(t) {
                var e = t && t.constructor;
                return t === ("function" == typeof e && e.prototype || n)
            }
        },
        369899(t, e, r) {
            r.d(e, {
                default: () => f
            });
            var n = r(602942),
                a = "object" == typeof exports && exports && !exports.nodeType && exports,
                u = a && "object" == typeof module && module && !module.nodeType && module,
                o = u && u.exports === a && n.default.process;
            const f = function() {
                try {
                    var t = u && u.require && u.require("util").types;
                    return t || o && o.binding && o.binding("util")
                } catch (t) {}
            }()
        },
        139849(t, e, r) {
            r.d(e, {
                default: () => n
            });
            const n = function(t, e) {
                return function(r) {
                    return t(e(r))
                }
            }
        },
        531557(t, e, r) {
            r.d(e, {
                default: () => l
            });
            var n = r(178497),
                a = r(360620);
            const u = function(t) {
                return (0, a.default)(t) && "[object Arguments]" == (0, n.default)(t)
            };
            var o = Object.prototype,
                f = o.hasOwnProperty,
                c = o.propertyIsEnumerable,
                d = u(function() {
                    return arguments
                }()) ? u : function(t) {
                    return (0, a.default)(t) && f.call(t, "callee") && !c.call(t, "callee")
                };
            const l = d
        },
        295635(t, e, r) {
            r.d(e, {
                default: () => n
            });
            const n = Array.isArray
        },
        392908(t, e, r) {
            r.d(e, {
                default: () => u
            });
            var n = r(928132),
                a = r(990604);
            const u = function(t) {
                return null != t && (0, a.default)(t.length) && !(0, n.default)(t)
            }
        },
        659018(t, e, r) {
            r.d(e, {
                default: () => c
            });
            var n = r(981523);
            const a = function() {
                return !1
            };
            var u = "object" == typeof exports && exports && !exports.nodeType && exports,
                o = u && "object" == typeof module && module && !module.nodeType && module,
                f = o && o.exports === u ? n.default.Buffer : void 0;
            const c = (f ? f.isBuffer : void 0) || a
        },
        990604(t, e, r) {
            r.d(e, {
                default: () => n
            });
            const n = function(t) {
                return "number" == typeof t && t > -1 && t % 1 == 0 && t <= 9007199254740991
            }
        },
        206673(t, e, r) {
            r.d(e, {
                default: () => u
            });
            var n = r(178497),
                a = r(360620);
            const u = function(t) {
                return "number" == typeof t || (0, a.default)(t) && "[object Number]" == (0, n.default)(t)
            }
        },
        165267(t, e, r) {
            r.d(e, {
                default: () => s
            });
            var n = r(178497),
                a = r(990604),
                u = r(360620),
                o = {};
            o["[object Float32Array]"] = o["[object Float64Array]"] = o["[object Int8Array]"] = o["[object Int16Array]"] = o["[object Int32Array]"] = o["[object Uint8Array]"] = o["[object Uint8ClampedArray]"] = o["[object Uint16Array]"] = o["[object Uint32Array]"] = !0,
                o["[object Arguments]"] = o["[object Array]"] = o["[object ArrayBuffer]"] = o["[object Boolean]"] = o["[object DataView]"] = o["[object Date]"] = o["[object Error]"] = o["[object Function]"] = o["[object Map]"] = o["[object Number]"] = o["[object Object]"] = o["[object RegExp]"] = o["[object Set]"] = o["[object String]"] = o["[object WeakMap]"] = !1;
            const f = function(t) {
                return (0, u.default)(t) && (0, a.default)(t.length) && !!o[(0, n.default)(t)]
            };
            var c = r(899339),
                d = r(369899),
                l = d.default && d.default.isTypedArray;
            const s = l ? (0, c.default)(l) : f
        },
        309080(t, e, r) {
            r.d(e, {
                default: () => o
            });
            var n = r(820975),
                a = r(830875),
                u = r(392908);
            const o = function(t) {
                return (0, u.default)(t) ? (0, n.default)(t) : (0, a.default)(t)
            }
        },
        177655(t, e, r) {
            r.d(e, {
                default: () => n
            });
            const n = function() {
                return []
            }
        }
    }
]);