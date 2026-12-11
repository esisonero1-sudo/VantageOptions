(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [92696], {
        527323(e, t, n) {
            var i;
            ! function(t) {
                "use strict";

                function r() {}
                var s = r.prototype,
                    u = t.EventEmitter;

                function a(e, t) {
                    for (var n = e.length; n--;)
                        if (e[n].listener === t) return n;
                    return -1
                }

                function o(e) {
                    return function() {
                        return this[e].apply(this, arguments)
                    }
                }

                function l(e) {
                    return "function" == typeof e || e instanceof RegExp || !(!e || "object" != typeof e) && l(e.listener)
                }
                s.getListeners = function(e) {
                    var t, n, i = this._getEvents();
                    if (e instanceof RegExp)
                        for (n in t = {}, i) i.hasOwnProperty(n) && e.test(n) && (t[n] = i[n]);
                    else t = i[e] || (i[e] = []);
                    return t
                }, s.flattenListeners = function(e) {
                    var t, n = [];
                    for (t = 0; t < e.length; t += 1) n.push(e[t].listener);
                    return n
                }, s.getListenersAsObject = function(e) {
                    var t, n = this.getListeners(e);
                    return n instanceof Array && ((t = {})[e] = n), t || n
                }, s.addListener = function(e, t) {
                    if (!l(t)) throw new TypeError("listener must be a function");
                    var n, i = this.getListenersAsObject(e),
                        r = "object" == typeof t;
                    for (n in i) i.hasOwnProperty(n) && -1 === a(i[n], t) && i[n].push(r ? t : {
                        listener: t,
                        once: !1
                    });
                    return this
                }, s.on = o("addListener"), s.addOnceListener = function(e, t) {
                    return this.addListener(e, {
                        listener: t,
                        once: !0
                    })
                }, s.once = o("addOnceListener"), s.defineEvent = function(e) {
                    return this.getListeners(e), this
                }, s.defineEvents = function(e) {
                    for (var t = 0; t < e.length; t += 1) this.defineEvent(e[t]);
                    return this
                }, s.removeListener = function(e, t) {
                    var n, i, r = this.getListenersAsObject(e);
                    for (i in r) r.hasOwnProperty(i) && -1 !== (n = a(r[i], t)) && r[i].splice(n, 1);
                    return this
                }, s.off = o("removeListener"), s.addListeners = function(e, t) {
                    return this.manipulateListeners(!1, e, t)
                }, s.removeListeners = function(e, t) {
                    return this.manipulateListeners(!0, e, t)
                }, s.manipulateListeners = function(e, t, n) {
                    var i, r, s = e ? this.removeListener : this.addListener,
                        u = e ? this.removeListeners : this.addListeners;
                    if ("object" != typeof t || t instanceof RegExp)
                        for (i = n.length; i--;) s.call(this, t, n[i]);
                    else
                        for (i in t) t.hasOwnProperty(i) && (r = t[i]) && ("function" == typeof r ? s.call(this, i, r) : u.call(this, i, r));
                    return this
                }, s.removeEvent = function(e) {
                    var t, n = typeof e,
                        i = this._getEvents();
                    if ("string" === n) delete i[e];
                    else if (e instanceof RegExp)
                        for (t in i) i.hasOwnProperty(t) && e.test(t) && delete i[t];
                    else delete this._events;
                    return this
                }, s.removeAllListeners = o("removeEvent"), s.emitEvent = function(e, t) {
                    var n, i, r, s, u = this.getListenersAsObject(e);
                    for (s in u)
                        if (u.hasOwnProperty(s))
                            for (n = u[s].slice(0), r = 0; r < n.length; r++) !0 === (i = n[r]).once && this.removeListener(e, i.listener), i.listener.apply(this, t || []) === this._getOnceReturnValue() && this.removeListener(e, i.listener);
                    return this
                }, s.trigger = o("emitEvent"), s.emit = function(e) {
                    var t = Array.prototype.slice.call(arguments, 1);
                    return this.emitEvent(e, t)
                }, s.setOnceReturnValue = function(e) {
                    return this._onceReturnValue = e, this
                }, s._getOnceReturnValue = function() {
                    return !this.hasOwnProperty("_onceReturnValue") || this._onceReturnValue
                }, s._getEvents = function() {
                    return this._events || (this._events = {})
                }, r.noConflict = function() {
                    return t.EventEmitter = u, r
                }, void 0 === (i = function() {
                    return r
                }.call(t, n, t, e)) || (e.exports = i)
            }(this || {})
        },
        413185(e, t, n) {
            "use strict";
            n.d(t, {
                bindTo: () => u
            });
            var i = n(74279),
                r = n(743451),
                s = function() {
                    function e(e, t, n) {
                        var r;
                        this._canvasElement = null, this._bitmapSizeChangedListeners = [], this._suggestedBitmapSize = null, this._suggestedBitmapSizeChangedListeners = [], this._devicePixelRatioObservable = null, this._canvasElementResizeObserver = null, this._canvasElement = e, this._canvasElementClientSize = (0, i.size)({
                            width: this._canvasElement.clientWidth,
                            height: this._canvasElement.clientHeight
                        }), this._transformBitmapSize = null != t ? t : function(e) {
                            return e
                        }, this._allowResizeObserver = null === (r = null == n ? void 0 : n.allowResizeObserver) || void 0 === r || r, this._chooseAndInitObserver()
                    }
                    return e.prototype.dispose = function() {
                        var e, t;
                        if (null === this._canvasElement) throw new Error("Object is disposed");
                        null === (e = this._canvasElementResizeObserver) || void 0 === e || e.disconnect(), this._canvasElementResizeObserver = null, null === (t = this._devicePixelRatioObservable) || void 0 === t || t.dispose(), this._devicePixelRatioObservable = null, this._suggestedBitmapSizeChangedListeners.length = 0, this._bitmapSizeChangedListeners.length = 0, this._canvasElement = null
                    }, Object.defineProperty(e.prototype, "canvasElement", {
                        get: function() {
                            if (null === this._canvasElement) throw new Error("Object is disposed");
                            return this._canvasElement
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "canvasElementClientSize", {
                        get: function() {
                            return this._canvasElementClientSize
                        },
                        enumerable: !1,
                        configurable: !0
                    }), Object.defineProperty(e.prototype, "bitmapSize", {
                        get: function() {
                            return (0, i.size)({
                                width: this.canvasElement.width,
                                height: this.canvasElement.height
                            })
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e.prototype.resizeCanvasElement = function(e) {
                        this._canvasElementClientSize = (0, i.size)(e), this.canvasElement.style.width = "".concat(this._canvasElementClientSize.width, "px"), this.canvasElement.style.height = "".concat(this._canvasElementClientSize.height, "px"), this._invalidateBitmapSize()
                    }, e.prototype.subscribeBitmapSizeChanged = function(e) {
                        this._bitmapSizeChangedListeners.push(e)
                    }, e.prototype.unsubscribeBitmapSizeChanged = function(e) {
                        this._bitmapSizeChangedListeners = this._bitmapSizeChangedListeners.filter(function(t) {
                            return t !== e
                        })
                    }, Object.defineProperty(e.prototype, "suggestedBitmapSize", {
                        get: function() {
                            return this._suggestedBitmapSize
                        },
                        enumerable: !1,
                        configurable: !0
                    }), e.prototype.subscribeSuggestedBitmapSizeChanged = function(e) {
                        this._suggestedBitmapSizeChangedListeners.push(e)
                    }, e.prototype.unsubscribeSuggestedBitmapSizeChanged = function(e) {
                        this._suggestedBitmapSizeChangedListeners = this._suggestedBitmapSizeChangedListeners.filter(function(t) {
                            return t !== e
                        })
                    }, e.prototype.applySuggestedBitmapSize = function() {
                        if (null !== this._suggestedBitmapSize) {
                            var e = this._suggestedBitmapSize;
                            this._suggestedBitmapSize = null, this._resizeBitmap(e), this._emitSuggestedBitmapSizeChanged(e, this._suggestedBitmapSize)
                        }
                    }, e.prototype._resizeBitmap = function(e) {
                        var t = this.bitmapSize;
                        (0, i.equalSizes)(t, e) || (this.canvasElement.width = e.width, this.canvasElement.height = e.height, this._emitBitmapSizeChanged(t, e))
                    }, e.prototype._emitBitmapSizeChanged = function(e, t) {
                        var n = this;
                        this._bitmapSizeChangedListeners.forEach(function(i) {
                            return i.call(n, e, t)
                        })
                    }, e.prototype._suggestNewBitmapSize = function(e) {
                        var t = this._suggestedBitmapSize,
                            n = (0, i.size)(this._transformBitmapSize(e, this._canvasElementClientSize)),
                            r = (0, i.equalSizes)(this.bitmapSize, n) ? null : n;
                        null === t && null === r || null !== t && null !== r && (0, i.equalSizes)(t, r) || (this._suggestedBitmapSize = r, this._emitSuggestedBitmapSizeChanged(t, r))
                    }, e.prototype._emitSuggestedBitmapSizeChanged = function(e, t) {
                        var n = this;
                        this._suggestedBitmapSizeChangedListeners.forEach(function(i) {
                            return i.call(n, e, t)
                        })
                    }, e.prototype._chooseAndInitObserver = function() {
                        var e = this;
                        this._allowResizeObserver ? new Promise(function(e) {
                            var t = new ResizeObserver(function(n) {
                                e(n.every(function(e) {
                                    return "devicePixelContentBoxSize" in e
                                })), t.disconnect()
                            });
                            t.observe(document.body, {
                                box: "device-pixel-content-box"
                            })
                        }).catch(function() {
                            return !1
                        }).then(function(t) {
                            return t ? e._initResizeObserver() : e._initDevicePixelRatioObservable()
                        }) : this._initDevicePixelRatioObservable()
                    }, e.prototype._initDevicePixelRatioObservable = function() {
                        var e = this;
                        if (null !== this._canvasElement) {
                            var t = a(this._canvasElement);
                            if (null === t) throw new Error("No window is associated with the canvas");
                            this._devicePixelRatioObservable = (0, r.createObservable)(t), this._devicePixelRatioObservable.subscribe(function() {
                                return e._invalidateBitmapSize()
                            }), this._invalidateBitmapSize()
                        }
                    }, e.prototype._invalidateBitmapSize = function() {
                        var e, t;
                        if (null !== this._canvasElement) {
                            var n = a(this._canvasElement);
                            if (null !== n) {
                                var r = null !== (t = null === (e = this._devicePixelRatioObservable) || void 0 === e ? void 0 : e.value) && void 0 !== t ? t : n.devicePixelRatio,
                                    s = this._canvasElement.getClientRects(),
                                    u = void 0 !== s[0] ? function(e, t) {
                                        return (0, i.size)({
                                            width: Math.round(e.left * t + e.width * t) - Math.round(e.left * t),
                                            height: Math.round(e.top * t + e.height * t) - Math.round(e.top * t)
                                        })
                                    }(s[0], r) : (0, i.size)({
                                        width: this._canvasElementClientSize.width * r,
                                        height: this._canvasElementClientSize.height * r
                                    });
                                this._suggestNewBitmapSize(u)
                            }
                        }
                    }, e.prototype._initResizeObserver = function() {
                        var e = this;
                        null !== this._canvasElement && (this._canvasElementResizeObserver = new ResizeObserver(function(t) {
                            var n = t.find(function(t) {
                                return t.target === e._canvasElement
                            });
                            if (n && n.devicePixelContentBoxSize && n.devicePixelContentBoxSize[0]) {
                                var r = n.devicePixelContentBoxSize[0],
                                    s = (0, i.size)({
                                        width: r.inlineSize,
                                        height: r.blockSize
                                    });
                                e._suggestNewBitmapSize(s)
                            }
                        }), this._canvasElementResizeObserver.observe(this._canvasElement, {
                            box: "device-pixel-content-box"
                        }))
                    }, e
                }();

            function u(e, t) {
                if ("device-pixel-content-box" === t.type) return new s(e, t.transform, t.options);
                throw new Error("Unsupported binding target")
            }

            function a(e) {
                return e.ownerDocument.defaultView
            }
        },
        870213(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => a
            });
            var i = n(25826),
                r = n(309080);
            const s = function(e, t) {
                return e && (0, i.default)(e, t, r.default)
            };
            var u = n(392908);
            const a = function(e, t) {
                return function(n, i) {
                    if (null == n) return n;
                    if (!(0, u.default)(n)) return e(n, i);
                    for (var r = n.length, s = t ? r : -1, a = Object(n);
                        (t ? s-- : ++s < r) && !1 !== i(a[s], s, a););
                    return n
                }
            }(s)
        },
        981365(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => l
            });
            var i = n(448626),
                r = n(872999),
                s = n(531557),
                u = n(295635),
                a = r.default ? r.default.isConcatSpreadable : void 0;
            const o = function(e) {
                return (0, u.default)(e) || (0, s.default)(e) || !!(a && e && e[a])
            };
            const l = function e(t, n, r, s, u) {
                var a = -1,
                    l = t.length;
                for (r || (r = o), u || (u = []); ++a < l;) {
                    var c = t[a];
                    n > 0 && r(c) ? n > 1 ? e(c, n - 1, r, s, u) : (0, i.default)(u, c) : s || (u[u.length] = c)
                }
                return u
            }
        },
        334413(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => y
            });
            var i = n(886514),
                r = n(872881);
            const s = function(e, t, n, s) {
                var u = n.length,
                    a = u,
                    o = !s;
                if (null == e) return !a;
                for (e = Object(e); u--;) {
                    var l = n[u];
                    if (o && l[2] ? l[1] !== e[l[0]] : !(l[0] in e)) return !1
                }
                for (; ++u < a;) {
                    var c = (l = n[u])[0],
                        f = e[c],
                        d = l[1];
                    if (o && l[2]) {
                        if (void 0 === f && !(c in e)) return !1
                    } else {
                        var h = new i.default;
                        if (s) var v = s(f, d, c, e, t, h);
                        if (!(void 0 === v ? (0, r.default)(d, f, 3, s, h) : v)) return !1
                    }
                }
                return !0
            };
            var u = n(880115);
            const a = function(e) {
                return e == e && !(0, u.default)(e)
            };
            var o = n(309080);
            const l = function(e) {
                for (var t = (0, o.default)(e), n = t.length; n--;) {
                    var i = t[n],
                        r = e[i];
                    t[n] = [i, r, a(r)]
                }
                return t
            };
            const c = function(e, t) {
                return function(n) {
                    return null != n && (n[e] === t && (void 0 !== t || e in Object(n)))
                }
            };
            const f = function(e) {
                var t = l(e);
                return 1 == t.length && t[0][2] ? c(t[0][0], t[0][1]) : function(n) {
                    return n === e || s(n, e, t)
                }
            };
            var d = n(554718),
                h = n(218669),
                v = n(988992),
                p = n(73019);
            const g = function(e, t) {
                return (0, v.default)(e) && a(t) ? c((0, p.default)(e), t) : function(n) {
                    var i = (0, d.default)(n, e);
                    return void 0 === i && i === t ? (0, h.default)(n, e) : (0, r.default)(t, i, 3)
                }
            };
            var m = n(232854),
                _ = n(295635);
            const b = function(e) {
                return function(t) {
                    return null == t ? void 0 : t[e]
                }
            };
            var z = n(980416);
            const S = function(e) {
                return function(t) {
                    return (0, z.default)(t, e)
                }
            };
            const E = function(e) {
                return (0, v.default)(e) ? b((0, p.default)(e)) : S(e)
            };
            const y = function(e) {
                return "function" == typeof e ? e : null == e ? m.default : "object" == typeof e ? (0, _.default)(e) ? g(e[0], e[1]) : f(e) : E(e)
            }
        },
        685154(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => u
            });
            var i = n(980416),
                r = n(297124),
                s = n(175735);
            const u = function(e, t, n) {
                for (var u = -1, a = t.length, o = {}; ++u < a;) {
                    var l = t[u],
                        c = (0, i.default)(e, l);
                    n(c, l) && (0, r.default)(o, (0, s.default)(l, e), c)
                }
                return o
            }
        },
        297124(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            var i = n(168533),
                r = n(175735),
                s = n(921143),
                u = n(880115),
                a = n(73019);
            const o = function(e, t, n, o) {
                if (!(0, u.default)(e)) return e;
                for (var l = -1, c = (t = (0, r.default)(t, e)).length, f = c - 1, d = e; null != d && ++l < c;) {
                    var h = (0, a.default)(t[l]),
                        v = n;
                    if ("__proto__" === h || "constructor" === h || "prototype" === h) return e;
                    if (l != f) {
                        var p = d[h];
                        void 0 === (v = o ? o(p, h, d) : void 0) && (v = (0, u.default)(p) ? p : (0, s.default)(t[l + 1]) ? [] : {})
                    }(0, i.default)(d, h, v), d = d[h]
                }
                return e
            }
        },
        493718(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => i
            });
            const i = function(e, t, n) {
                var i = -1,
                    r = e.length;
                t < 0 && (t = -t > r ? 0 : r + t), (n = n > r ? r : n) < 0 && (n += r), r = t > n ? 0 : n - t >>> 0, t >>>= 0;
                for (var s = Array(r); ++i < r;) s[i] = e[i + t];
                return s
            }
        },
        242708(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => c
            });
            var i = n(175735),
                r = n(926088),
                s = n(980416),
                u = n(493718);
            const a = function(e, t) {
                return t.length < 2 ? e : (0, s.default)(e, (0, u.default)(t, 0, -1))
            };
            var o = n(73019),
                l = Object.prototype.hasOwnProperty;
            const c = function(e, t) {
                var n = -1,
                    s = (t = (0, i.default)(t, e)).length;
                if (!s) return !0;
                for (; ++n < s;) {
                    var u = (0, o.default)(t[n]);
                    if ("__proto__" === u && !l.call(e, "__proto__")) return !1;
                    if (("constructor" === u || "prototype" === u) && n < s - 1) return !1
                }
                var c = a(e, t);
                return null == c || delete c[(0, o.default)((0, r.default)(t))]
            }
        },
        260806(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => u
            });
            var i = n(47664),
                r = n(372035),
                s = n(333444);
            const u = function(e) {
                return (0, s.default)((0, r.default)(e, void 0, i.default), e + "")
            }
        },
        441807(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(493018);
            const r = function(e) {
                return (0, i.default)(e, 4)
            }
        },
        877859(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => f
            });
            var i = n(334413),
                r = n(392908),
                s = n(309080);
            const u = function(e) {
                return function(t, n, u) {
                    var a = Object(t);
                    if (!(0, r.default)(t)) {
                        var o = (0, i.default)(n, 3);
                        t = (0, s.default)(t), n = function(e) {
                            return o(a[e], e, a)
                        }
                    }
                    var l = e(t, n, u);
                    return l > -1 ? a[o ? t[l] : l] : void 0
                }
            };
            var a = n(688965),
                o = n(654551),
                l = Math.max,
                c = Math.min;
            const f = u(function(e, t, n) {
                var r = null == e ? 0 : e.length;
                if (!r) return -1;
                var s = r - 1;
                return void 0 !== n && (s = (0, o.default)(n), s = n < 0 ? l(r + s, 0) : c(s, r - 1)), (0, a.default)(e, (0, i.default)(t, 3), s, !0)
            })
        },
        47664(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(981365);
            const r = function(e) {
                return (null == e ? 0 : e.length) ? (0, i.default)(e, 1) : []
            }
        },
        554718(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(980416);
            const r = function(e, t, n) {
                var r = null == e ? void 0 : (0, i.default)(e, t);
                return void 0 === r ? n : r
            }
        },
        144555(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => d
            });
            var i = n(830875),
                r = n(969785),
                s = n(531557),
                u = n(295635),
                a = n(392908),
                o = n(659018),
                l = n(693941),
                c = n(165267),
                f = Object.prototype.hasOwnProperty;
            const d = function(e) {
                if (null == e) return !0;
                if ((0, a.default)(e) && ((0, u.default)(e) || "string" == typeof e || "function" == typeof e.splice || (0, o.default)(e) || (0, c.default)(e) || (0, s.default)(e))) return !e.length;
                var t = (0, r.default)(e);
                if ("[object Map]" == t || "[object Set]" == t) return !e.size;
                if ((0, l.default)(e)) return !(0, i.default)(e).length;
                for (var n in e)
                    if (f.call(e, n)) return !1;
                return !0
            }
        },
        167502(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(872881);
            const r = function(e, t) {
                return (0, i.default)(e, t)
            }
        },
        926088(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => i
            });
            const i = function(e) {
                var t = null == e ? 0 : e.length;
                return t ? e[t - 1] : void 0
            }
        },
        964720(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => d
            });
            var i = n(798094),
                r = n(493018),
                s = n(242708),
                u = n(175735),
                a = n(61857),
                o = n(931433);
            const l = function(e) {
                return (0, o.default)(e) ? void 0 : e
            };
            var c = n(260806),
                f = n(991599);
            const d = (0, c.default)(function(e, t) {
                var n = {};
                if (null == e) return n;
                var o = !1;
                t = (0, i.default)(t, function(t) {
                    return t = (0, u.default)(t, e), o || (o = t.length > 1), t
                }), (0, a.default)(e, (0, f.default)(e), n), o && (n = (0, r.default)(n, 7, l));
                for (var c = t.length; c--;)(0, s.default)(n, t[c]);
                return n
            })
        },
        639788(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => a
            });
            var i = n(798094),
                r = n(334413),
                s = n(685154),
                u = n(991599);
            const a = function(e, t) {
                if (null == e) return {};
                var n = (0, i.default)((0, u.default)(e), function(e) {
                    return [e]
                });
                return t = (0, r.default)(t), (0, s.default)(e, n, function(e, n) {
                    return t(e, n[0])
                })
            }
        },
        755496(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            const i = function(e, t, n, i) {
                var r = -1,
                    s = null == e ? 0 : e.length;
                for (i && s && (n = e[++r]); ++r < s;) n = t(n, e[r], r, e);
                return n
            };
            var r = n(870213),
                s = n(334413);
            const u = function(e, t, n, i, r) {
                return r(e, function(e, r, s) {
                    n = i ? (i = !1, e) : t(n, e, r, s)
                }), n
            };
            var a = n(295635);
            const o = function(e, t, n) {
                var o = (0, a.default)(e) ? i : u,
                    l = arguments.length < 3;
                return o(e, (0, s.default)(t, 4), n, l, r.default)
            }
        },
        105970(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(297124);
            const r = function(e, t, n) {
                return null == e ? e : (0, i.default)(e, t, n)
            }
        },
        917371(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => r
            });
            var i = n(242708);
            const r = function(e, t) {
                return null == e || (0, i.default)(e, t)
            }
        }
    }
]);