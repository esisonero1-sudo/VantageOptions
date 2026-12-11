"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [17978], {
        181281(t, e, n) {
            function o(t) {
                t.preventDefault()
            }
            n.d(e, {
                preventDefault: () => o
            })
        },
        259283(t, e, n) {
            n.d(e, {
                getTooltipData: () => s,
                setTooltipData: () => i
            });
            const o = new WeakMap;

            function s(t, e) {
                const n = o.get(t);
                return n instanceof Function ? n(e) : n && n[e]
            }

            function i(t, e, n) {
                if (n instanceof Function) return void o.set(t, n);
                const s = o.get(t),
                    i = void 0 === s || s instanceof Function ? {} : s;
                i[e] = n, o.set(t, i)
            }
        },
        989878(t, e, n) {
            n.d(e, {
                getDataFromTarget: () => z,
                getTooltip: () => K,
                hideTooltip: () => I,
                setStyle: () => R,
                showTooltip: () => J,
                updateTooltipTextFromTarget: () => D
            });
            var o = n(826408),
                s = n(680958),
                i = n(965735),
                r = n(181281),
                l = n(708718),
                a = n(756067);
            const c = {
                    default: "",
                    white: "theme-white",
                    chart: "theme-chart",
                    news: "theme-news",
                    "round-shadow": "theme-round-shadow"
                },
                d = Object.keys(c);
            var u = n(259283),
                h = n(805712);
            const m = "common-tooltip--hidden-Hp4KzOJw",
                p = "common-tooltip--horizontal-Hp4KzOJw",
                f = "common-tooltip--farther-Hp4KzOJw",
                _ = "common-tooltip--vertical-Hp4KzOJw",
                v = "common-tooltip--direction_normal-Hp4KzOJw",
                w = "common-tooltip__body-Hp4KzOJw",
                y = "common-tooltip__button-container-Hp4KzOJw",
                b = "common-tooltip__body--no-buttons-Hp4KzOJw",
                g = "common-tooltip--direction_reversed-Hp4KzOJw",
                L = "common-tooltip__ear-holder-Hp4KzOJw",
                E = "common-tooltip__ear-holder--below-Hp4KzOJw",
                T = "common-tooltip__ear-holder--above-Hp4KzOJw",
                k = "common-tooltip__ear-holder--before-Hp4KzOJw",
                H = "common-tooltip__ear-holder--after-Hp4KzOJw",
                O = "common-tooltip__body--with-hotkey-Hp4KzOJw",
                N = "common-tooltip__body--width_wide-Hp4KzOJw",
                C = "common-tooltip__body--width_narrow-Hp4KzOJw",
                A = "common-tooltip__body--no-padding-Hp4KzOJw",
                M = "common-tooltip__hotkey-block--divider-Hp4KzOJw",
                S = "common-tooltip__hotkey-button-Hp4KzOJw",
                x = "common-tooltip__plus-sign-Hp4KzOJw";

            function D(t) {
                const e = t.hasAttribute("data-tooltip") ? t.getAttribute("data-tooltip") : t.getAttribute("title");
                return e && ((0, u.setTooltipData)(t, "text", e), t.removeAttribute("title")), (0, u.getTooltipData)(t, "text") || ""
            }

            function z(t) {
                const e = D(t),
                    n = t.getBoundingClientRect(),
                    o = {
                        h: n.height,
                        w: n.width,
                        x: n.left,
                        y: n.top
                    },
                    s = t.getAttribute("data-color-theme") || "",
                    i = t.classList.contains("common-tooltip-html"),
                    r = parseInt(t.getAttribute("data-tooltip-delay") || ""),
                    l = parseInt(t.getAttribute("data-tooltip-debounce") || "");
                let a = {
                    type: "none"
                };
                return e && (a = {
                    type: i ? "html" : "text",
                    data: e
                }), {
                    above: t.classList.contains("common-tooltip-above"),
                    below: t.classList.contains("common-tooltip-below"),
                    otl: t.classList.contains("common-tooltip-otl"),
                    otr: t.classList.contains("common-tooltip-otr"),
                    vertical: t.classList.contains("common-tooltip-vertical"),
                    hotkey: t.getAttribute("data-tooltip-hotkey"),
                    narrow: t.classList.contains("common-tooltip-narrow"),
                    wide: t.classList.contains("common-tooltip-wide"),
                    colorTheme: s,
                    tooltipDelay: r,
                    tooltipDebounce: l,
                    rect: o,
                    content: a,
                    target: t
                }
            }

            function K(t) {
                const e = (0, o.ensureNotNull)(F).cloneNode(!0),
                    n = X(e),
                    {
                        content: s
                    } = t;
                switch (s.type) {
                    case "element":
                        n.innerHTML = "", n.appendChild(s.data);
                        break;
                    case "html":
                        n.innerHTML = s.data;
                        break;
                    case "text":
                        if (t.hotkey) {
                            const t = (0,
                                o.ensureNotNull)(V).cloneNode(!0);
                            t.innerText = s.data, n.appendChild(t)
                        } else n.innerText = s.data
                }
                if (t.hotkey) {
                    const e = "none" !== s.type,
                        i = (0, o.ensureNotNull)(P).cloneNode(!0),
                        r = (0, h.hotKeyDeserialize)(t.hotkey),
                        l = r.keys.map(t => `<span class="${S}">${t}</span>`);
                    i.innerHTML = function(t, e) {
                        const n = /{\d}|{hotkey_\d}/gi;
                        return t.replace(n, t => {
                            const n = Number(t.match(/\d/));
                            return e[n]
                        })
                    }(r.text, l).replace(/\s\+\s/g, `<span class="${x}">+</span>`), n.classList.add(O), e && i.classList.add(M), n.appendChild(i)
                }
                return e.addEventListener("contextmenu", r.preventDefault), e
            }

            function R(t, e) {
                const n = e.rect;
                if (!n) return;
                ! function(t, e) {
                    const n = d.includes(e) ? c[e] : "";
                    t.classList.remove(...d.map(t => c[t]).filter(t => !!t)), n && !t.classList.contains(n) && t.classList.add(n)
                }(t, e.colorTheme || "default");
                const o = X(t),
                    s = t.querySelector(`.${y}`);
                e.addClass && t.classList.add(e.addClass), e.addBodyClass && o.classList.add(e.addBodyClass), o.classList.toggle(N, Boolean(e.wide)), o.classList.toggle(A, Boolean(e.noPadding)), o.classList.toggle(C, Boolean(e.narrow)), o.classList.toggle(b, !0), o.style.left = W(0), o.style.width = W(o.clientWidth + (Boolean(e.noPadding) ? 0 : 2));
                const r = document.body.clientWidth,
                    u = a.mobiletouch || a.touch || a.isAnyMobile,
                    h = a.isIOS || a.isAndroid || u && a.isMac ? window.innerHeight : document.body.clientHeight,
                    m = e.vertical,
                    w = e.extendMargin || m && n.w < 20 || !m && n.h < 20;
                t.classList.toggle(f, w), t.classList.toggle(_, m), t.classList.toggle(p, !m);
                const O = function(t) {
                        return t.querySelector(`.${L}`)
                    }(t),
                    M = t.offsetHeight;
                if (m) {
                    const a = 10,
                        c = h - 10,
                        d = 12,
                        u = a + d,
                        m = c - d,
                        p = (0, l.clamp)(n.y + n.h / 2, u, m) - M / 2,
                        f = p + M;
                    t.style.left = W(n.x + n.w), t.style.top = W(p), p < a ? o.style.top = s.style.top = W(a - p) : f > c && (o.style.top = s.style.top = W(c - f));
                    const {
                        right: _
                    } = (t.querySelector(":last-child") || o).getBoundingClientRect(), w = _ + 10 > r;
                    t.classList.toggle(g, w), t.classList.toggle(v, !w);
                    let y = w ? "after" : "before";
                    (0, i.isRtl)() ? (y = e.otr ? "after" : y, y = e.otl ? "before" : y) : (y = e.otr ? "before" : y, y = e.otl ? "after" : y), O.classList.toggle(k, "before" === y), O.classList.toggle(H, "after" === y), "after" === y && (t.style.left = "auto", t.style.right = W(r - n.x))
                } else {
                    const i = n.x - (o.offsetWidth - n.w) / 2,
                        l = r - t.offsetWidth - 20 <= 0 ? (r - t.offsetWidth) / 2 : 10,
                        a = r - l - t.offsetWidth,
                        c = Math.max(l, Math.min(i, a));
                    t.style.left = W(c);
                    const d = a < i;
                    t.classList.toggle(g, d), t.classList.toggle(v, !d);
                    const u = function(t, e, n, o) {
                        if (t.above) return U(e, o) ? "above" : "below";
                        if (t.below) return function(t, e, n) {
                            return n.y + n.h + e + 10 < t
                        }(e, n, o) ? "below" : "above";
                        return U(n, o) ? "above" : "below"
                    }(e, h, M, n);
                    "above" === u ? t.style.bottom = W(h - n.y) : t.style.top = W(n.y + n.h), O.classList.add("above" === u ? T : E);
                    const {
                        left: m
                    } = o.getBoundingClientRect();
                    let p = Math.trunc(n.x + n.w / 2 - (m + o.clientWidth / 2));
                    t.style.left = W(c + p), t.style.width = W(o.clientWidth + s.clientWidth), p = d ? Math.max(0, p) : Math.min(0, p), s.style.left = W(-p), o.style.left = W(-p)
                }
            }

            function J(t) {
                t.classList.toggle(m, !1)
            }

            function I(t) {
                t.classList.toggle(m, !0)
            }

            function W(t) {
                return `${Math.floor(t)}px`
            }
            const $ = `\n\t<div id="common-tooltip-wrapper" class="${"common-tooltip-Hp4KzOJw"}">\n\t\t<div class="${L}" >\n\t\t\t<div class="${w} js-tooltip-body"></div>\n\t\t</div>\n\t\t<div class="${y}"></div>\n\t</div>\n`,
                B = `\n\t<div class="${"common-tooltip__hotkey-block-Hp4KzOJw"}"></div>\n`,
                q = `\n\t<div class="${"common-tooltip__hotkey-text-Hp4KzOJw"}"></div>\n`,
                F = (0, s.parseHtmlElement)($),
                P = (0, s.parseHtmlElement)(B),
                V = (0, s.parseHtmlElement)(q);

            function X(t) {
                return t.querySelector(`.${w}`)
            }

            function U(t, e) {
                return 10 + t < e.y
            }
        },
        805712(t, e, n) {
            n.d(e, {
                hotKeyDeserialize: () => s
            });
            var o = n(452938);

            function s(t) {
                return JSON.parse((0, o.decodeHTMLEntities)(t))
            }
        },
        506695(t, e, n) {
            n.d(e, {
                empty: () => r,
                setTooltip: () => l
            });
            const o = "tooltip-root-element";
            let s;

            function i() {
                const t = document.getElementById(o);
                t ? s = t : (s = document.createElement("div"), s.id = o, document.body.appendChild(s))
            }

            function r() {
                s && (s.innerHTML = "")
            }

            function l(t) {
                r(), s || i(), s.appendChild(t)
            }
            "interactive" === document.readyState ? i() : document.addEventListener("DOMContentLoaded", i)
        },
        892862(t, e, n) {
            n.d(e, {
                clearSchedule: () => r,
                scheduleHide: () => a,
                scheduleRemove: () => l,
                scheduleRender: () => c
            });
            let o = 0,
                s = 0,
                i = 0;

            function r() {
                clearTimeout(o), clearTimeout(s), clearTimeout(i)
            }

            function l(t, e) {
                i = setTimeout(t, e)
            }

            function a(t, e) {
                s = setTimeout(t, e)
            }

            function c(t, e) {
                o = setTimeout(t, e)
            }
        },
        156824(t, e, n) {
            n.r(e), n.d(e, {
                hide: () => g,
                show: () => p,
                showOnElement: () => m,
                tempForceHide: () => b,
                tooltipClickHandler: () => v,
                updateTooltipText: () => f
            });
            var o = n(756067),
                s = n(826408),
                i = n(86854),
                r = n(892862),
                l = n(506695),
                a = n(989878);
            let c = !1,
                d = null,
                u = null;
            o.mobiletouch || (document.addEventListener("mouseover", _, !0), document.addEventListener("focus", function(t) {
                const e = t.target;
                if (!(e instanceof HTMLElement && e.closest('[data-tooltip-show-on-focus="true"]') && e.matches(":focus-visible"))) return;
                _(t, !0)
            }, {
                capture: !0
            }), document.addEventListener("active-descendant-focus", function(t) {
                t.target instanceof HTMLElement && _(t, !0)
            }, {
                capture: !0
            }));
            const h = new MutationObserver(() => {
                    if (d && d.options.target) {
                        let t;
                        t = "isConnected" in d.options.target ? d.options.target.isConnected : document.body.contains(d.options.target), t || g()
                    }
                }),
                m = (t, e = {}) => {
                    const {
                        content: n,
                        ...o
                    } = T(e), s = a.getDataFromTarget(t), i = Object.assign(s, o);
                    return "none" !== n.type && (i.content = n), !("none" === i.content.type && !i.hotkey) && (i.target = t, p(i), !0)
                },
                p = t => {
                    const e = T(t),
                        n = a.getTooltip(e);
                    if (d = {
                            options: e,
                            element: n
                        }, (0, l.setTooltip)(n), (0, r.clearSchedule)(), !c) return a.hideTooltip(n), void(0, r.scheduleRender)(() => L(n), function(t) {
                        return "number" != typeof t.tooltipDelay || isNaN(t.tooltipDelay) ? 500 : t.tooltipDelay
                    }(e));
                    const {
                        tooltipDebounce: o
                    } = t;
                    "number" != typeof o || isNaN(o) ? L(n) : (0, r.scheduleRender)(() => L(n), o)
                },
                f = t => a.updateTooltipTextFromTarget(t);

            function _(t, e) {
                if ("sourceCapabilities" in t && t.sourceCapabilities ? .firesTouchEvents) return;
                const n = function(t, e, n) {
                    const o = [];
                    for (; t && t !== e;) t.classList && t.classList.contains(n) && o.push(t), t = t.parentElement || E(t.parentNode);
                    return o
                }(t.target, t.currentTarget, "apply-common-tooltip");
                for (const o of n) {
                    if (t instanceof MouseEvent)
                        if ("buttons" in t) {
                            if (1 & t.buttons) continue
                        } else if (1 === t.which) continue;
                    const n = () => m(o);
                    if (n()) {
                        const t = t => s(null, !0),
                            s = (i, r = !1) => {
                                o.removeEventListener("common-tooltip-update", n), o.removeEventListener("mouseleave", s), o.removeEventListener("mousedown", s), document.removeEventListener("scroll", t, {
                                    capture: !0
                                }), e && (o.removeEventListener("blur", s), o.removeEventListener("active-descendant-blur", s)), u && (u.destroy(), u = null), g(r)
                            };
                        o.addEventListener("common-tooltip-update", n), o.addEventListener("mouseleave", s), o.addEventListener("mousedown", s), document.addEventListener("scroll", t, {
                            capture: !0
                        }), e && (o.addEventListener("blur", s), o.addEventListener("active-descendant-blur", s)), null === u && (u = (0, i.createGroup)({
                            desc: "Tooltip"
                        }), u.add({
                            desc: "Hide",
                            hotkey: 27,
                            handler: s
                        }));
                        break
                    }
                }
            }

            function v(t) {
                o.mobiletouch && (m(t.currentTarget, {
                    tooltipDelay: 0
                }), document.addEventListener("scroll", w), document.addEventListener("touchstart", w), window.addEventListener("orientationchange", w), window.screen.orientation ? .addEventListener("change", w))
            }

            function w() {
                document.removeEventListener("scroll", w), document.removeEventListener("touchstart", w), window.removeEventListener("orientationchange", w), window.screen.orientation ? .removeEventListener("change", w), g()
            }

            function y() {
                (0, l.empty)(), c = !1, d = null
            }
            const b = () => {
                    if ((0, r.clearSchedule)(), (0, s.ensureNotNull)(h).disconnect(), !d || !c) return;
                    const {
                        element: t
                    } = d;
                    a.hideTooltip(t), y()
                },
                g = (t, e) => {
                    if ((0, r.clearSchedule)(), (0, s.ensureNotNull)(h).disconnect(), !d) return;
                    if (!t && !c) return;
                    const {
                        element: n,
                        options: o
                    } = d, i = () => {
                        n.removeEventListener("mouseleave", i), a.hideTooltip(n), t ? y() : (0, r.scheduleRemove)(() => {
                            y()
                        }, 250), e ? .()
                    };
                    o.tooltipHideDelay ? (0, r.scheduleHide)(() => {
                        n.querySelector(":hover") ? n.addEventListener("mouseleave", i) : i()
                    }, o.tooltipHideDelay) : i()
                };

            function L(t) {
                const {
                    options: e
                } = (0, s.ensureNotNull)(d);
                if (a.setStyle(t, e), a.showTooltip(t), (0, s.ensureNotNull)(h).observe(document, {
                        childList: !0,
                        subtree: !0
                    }), c = !0, e.forceHideOnMove) {
                    const t = () => {
                        document.removeEventListener("mousemove", t), document.removeEventListener("touchmove", t), g()
                    };
                    document.addEventListener("mousemove", t), document.addEventListener("touchmove", t)
                }
            }

            function E(t) {
                return t && (t.nodeType === Node.ELEMENT_NODE ? t : null)
            }

            function T(t) {
                if (function(t) {
                        return "content" in t
                    }(t)) return t;
                const {
                    inner: e,
                    html: n,
                    text: o,
                    ...s
                } = t;
                let i = {
                    type: "none"
                };
                return e && (i = {
                    type: "element",
                    data: e
                }), o && (i = {
                    type: n ? "html" : "text",
                    data: o
                }), {
                    content: i,
                    ...s
                }
            }
        },
        70968(t, e, n) {
            n.d(e, {
                ARRAY_MAX_SIZE: () => s,
                LIST_MAX_SIZE: () => o
            });
            const o = 32,
                s = 32
        },
        708718(t, e, n) {
            function o(t, e, n) {
                return Math.min(Math.max(t, e), n)
            }
            n.d(e, {
                clamp: () => o
            })
        },
        680958(t, e, n) {
            n.d(e, {
                parseHtmlElement: () => s
            });
            const o = new WeakMap;

            function s(t, e) {
                const n = function(t, e) {
                        let n, s;
                        return n = null == e ? document.documentElement : 9 === e.nodeType ? e.documentElement : e, o && (s = o.get(n)), s || (s = n.ownerDocument.createRange(), s.selectNodeContents(n), o && o.set(n, s)), s.createContextualFragment(t)
                    }(t, e),
                    s = n.firstElementChild;
                return null !== s && n.removeChild(s), s
            }
        },
        461165(t, e, n) {
            n.d(e, {
                WatchedValue: () => h
            });
            var o = n(48580);
            var s = n(70968);
            const i = (0, o.getLogger)("Common.WatchedValue");

            function r(t) {
                i.logError(`${t&&(t.stack||t.message)}`)
            }

            function l(t) {
                return 0 === t.state
            }
            let a = 0,
                c = [];

            function d() {}
            class u {
                listeners() {
                    return this._listeners
                }
                liveCount() {
                    return this._listeners.length - this._dead
                }
                hasDead() {
                    return this._dead > 0
                }
                isSparse() {
                    return this._dead > this._listeners.length - this._dead
                }
                add(t) {
                    this._listeners.push(t), this._index(t)
                }
                removeCallback(t) {
                    const e = this._callbackIndex(),
                        n = e.get(t);
                    if (void 0 === n) return !1;
                    e.delete(t);
                    for (const t of n) this._kill(t, !0, !1);
                    return !0
                }
                removeSpawn(t, e) {
                    const n = this._bySpawn.get(t);
                    if (void 0 === n) return !1;
                    if (null === e) {
                        this._bySpawn.delete(t);
                        for (let t = 0; t < n.length; ++t) this._kill(n[t], !1, !0)
                    } else
                        for (let t = n.length; t--;) n[t].cb === e && this._kill(n[t], !0, !0);
                    return !0
                }
                remove(t) {
                    this._kill(t, !0, !0)
                }
                removeAll() {
                    for (let t = 0; t < this._listeners.length; ++t) 0 === this._listeners[t].state && (this._listeners[t].state = 1)
                }
                compactQueued() {
                    this._queued = !1, this._dead > 0 && this.compact()
                }
                compact() {
                    const t = this._listeners.filter(l);
                    return this._listeners = t, this._dead = 0, t
                }
                _index(t) {
                    t.owner !== this._root && function(t, e) {
                        const n = t.get(e.owner);
                        void 0 === n ? t.set(e.owner, [e]) : n.push(e)
                    }(this._bySpawn, t), null !== this._byCallback && p(this._byCallback, t)
                }
                _callbackIndex() {
                    if (null === this._byCallback) {
                        const t = new Map;
                        for (let e = 0; e < this._listeners.length; ++e) 0 === this._listeners[e].state && p(t, this._listeners[e]);
                        this._byCallback = t
                    }
                    return this._byCallback
                }
                _kill(t, e, n) {
                    0 === t.state && (t.state = 1, e && t.owner !== this._root && function(t, e) {
                        const n = t.get(e.owner);
                        if (void 0 === n) return;
                        const o = n.indexOf(e);
                        if (-1 === o) return;
                        1 === n.length ? t.delete(e.owner) : n.splice(o, 1)
                    }(this._bySpawn, t), n && null !== this._byCallback && function(t, e) {
                        const n = t.get(e.cb);
                        if (void 0 === n) return;
                        n.delete(e), 0 === n.size && t.delete(e.cb)
                    }(this._byCallback, t), 0 === a ? (t.cb = d, t.owner = this._root) : this._queued || (this._queued = !0, c.push(this)), this._dead++)
                }
                constructor(t, e) {
                    this._dead = 0, this._queued = !1, this._bySpawn = new Map, this._byCallback = null, this._listeners = t, this._root = e;
                    for (let e = 0; e < t.length; ++e) this._index(t[e])
                }
            }
            class h {
                destroy() {
                    this.unsubscribe()
                }
                value() {
                    return this._owner ? this._owner._value : this._value
                }
                setValue(t, e) {
                    const n = this._owner ? this._owner : this;
                    if (n.writeLock) return;
                    const o = n._value === t || Number.isNaN(n._value) && Number.isNaN(t);
                    if (!e && o && n.hasOwnProperty("_value")) return;
                    n._value = t;
                    let s = n._listeners;
                    !Array.isArray(s) && s.hasDead() && (n._compactOrToArray(s), s = n._listeners), a++;
                    try {
                        Array.isArray(s) ? n._callListeners(s.slice(), t) : n._callListeners(s.listeners(), t)
                    } finally {
                        0 === --a && 0 !== c.length && function() {
                            const t = c;
                            c = [];
                            for (let e = 0; e < t.length; ++e) t[e].compactQueued()
                        }()
                    }
                }
                deleteValue() {
                    this.setValue(void 0)
                }
                subscribe(t, e) {
                    if ("function" != typeof t) throw new TypeError("callback must be a function");
                    const n = !!e && !!e.once,
                        o = !!e && !!e.callWithLast,
                        i = this._owner ? this._owner : this;
                    if (o && i.hasOwnProperty("_value")) {
                        try {
                            t(i._value)
                        } catch (t) {
                            r(t)
                        }
                        if (n) return
                    }
                    const l = {
                            cb: t,
                            owner: this,
                            once: n,
                            state: 0
                        },
                        a = i._listeners;
                    if (Array.isArray(a)) return a.push(l), void(a.length > s.ARRAY_MAX_SIZE && (i._listeners = new u(a, i)));
                    a.add(l)
                }
                unsubscribe(t) {
                    const e = this._owner ? this._owner : this;
                    void 0 === t && (t = null);
                    const n = e._listeners;
                    if (Array.isArray(n))
                        for (let o = n.length; o--;) {
                            const s = n[o];
                            s.owner !== this && e !== this || s.cb !== t && null !== t || (s.state = 1, n.splice(o, 1))
                        } else {
                            if (e === this) return null === t ? (n.removeAll(), void(e._listeners = [])) : void(n.removeCallback(t) && e._afterRemove(n));
                            n.removeSpawn(this, t) && e._afterRemove(n)
                        }
                }
                readonly() {
                    if (this._readonlyInstance) return this._readonlyInstance;
                    const t = {
                        subscribe: this.subscribe.bind(this),
                        unsubscribe: this.unsubscribe.bind(this),
                        value: this.value.bind(this),
                        when: this.when.bind(this),
                        ownership: this.ownership.bind(this),
                        spawnOwnership: this.spawnOwnership.bind(this),
                        weakReference: this.weakReference.bind(this),
                        spawn: t => this.spawn(t).readonly(),
                        destroy: this.destroy.bind(this)
                    };
                    return this._readonlyInstance = t, t
                }
                spawn(t) {
                    return this._spawn(t)
                }
                when(t) {
                    ! function(t, e, n) {
                        if (e(t.value())) return void n();
                        const o = s => {
                            e(s) && (t.unsubscribe(o), n())
                        };
                        t.subscribe(o, {
                            callWithLast: !0
                        })
                    }(this, t => Boolean(t), () => {
                        try {
                            t(this.value())
                        } catch (t) {
                            r(t)
                        }
                    })
                }
                assertNoSubscriptions() {
                    0
                }
                ownership() {
                    return this
                }
                release() {
                    this.destroy()
                }
                spawnOwnership() {
                    return this._spawn()
                }
                weakReference() {
                    return this._spawn(void 0, !0)
                }
                _listenersCount() {
                    const t = (this._owner ? ? this)._listeners;
                    return Array.isArray(t) ? t.length : t.liveCount()
                }
                _removeOnceListener(t) {
                    const e = this._listeners;
                    if (Array.isArray(e)) {
                        t.state = 1;
                        const n = e.indexOf(t);
                        return void(-1 !== n && e.splice(n, 1))
                    }
                    e.remove(t), this._afterRemove(e)
                }
                _afterRemove(t) {
                    t.isSparse() && this._compactOrToArray(t)
                }
                _compactOrToArray(t) {
                    const e = t.compact();
                    e.length < s.ARRAY_MAX_SIZE >> 2 && (this._listeners = e)
                }
                _spawn(t, e) {
                    return new f(this._owner || this, t, e)
                }
                _callListeners(t, e) {
                    const n = t.length;
                    let o = m(t, 0, n, e);
                    for (; o < n;) this._removeOnceListener(t[o]), o = m(t, o, n, e)
                }
                constructor(...t) {
                    this._listeners = [], t.length > 0 ? this._value = t[0] : delete this._value
                }
            }

            function m(t, e, n, o) {
                for (let s = e; s < n; s++) {
                    const e = t[s];
                    if (e.once) {
                        if (0 === e.state) return s;
                        if (2 === e.state) continue;
                        e.state = 2
                    }
                    try {
                        e.cb(o)
                    } catch (t) {
                        r(t)
                    }
                }
                return n
            }

            function p(t, e) {
                const n = t.get(e.cb);
                void 0 === n ? t.set(e.cb, new Set([e])) : n.add(e)
            }
            class f extends h {
                destroy() {
                    const t = this._onDestroy;
                    this._onDestroy = void 0;
                    try {
                        t ? .()
                    } catch (t) {
                        r(t)
                    }
                    super.destroy()
                }
                readonly() {
                    return this._readonlySpawnInstance || (this._readonlySpawnInstance = { ...super.readonly(),
                        destroy: () => this.destroy(),
                        readonly() {
                            return this
                        }
                    }), this._readonlySpawnInstance
                }
                release() {
                    this._weakReference || super.release()
                }
                constructor(t, e, n) {
                    super(), delete this._listeners, this._owner = t, this._onDestroy = e, this._weakReference = !!n
                }
            }
        },
        292788(t, e, n) {
            n.d(e, {
                isNativeUIInteraction: () => i
            });
            var o = n(375349);

            function s(t) {
                if ("INPUT" === t.tagName) {
                    const e = t.type;
                    return "text" === e || "email" === e || "number" === e || "password" === e || "search" === e || "tel" === e || "url" === e
                }
                return "TEXTAREA" === t.tagName || t.isContentEditable
            }

            function i(t, e) {
                if (!e) return !1;
                const n = 255 & t;
                if (27 === n || n >>> 4 == 7) return !1;
                switch (t ^ n) {
                    case o.Modifiers.Alt:
                        return (38 === n || 40 === n) && "SELECT" === e.tagName || s(e);
                    case o.Modifiers.Alt + o.Modifiers.Shift:
                        return s(e);
                    case o.Modifiers.Mod:
                        if (67 === n || !o.isMacKeyboard && 45 === n) {
                            const t = e.ownerDocument && e.ownerDocument.getSelection();
                            if (t && !t.isCollapsed) return !0
                        }
                        return s(e);
                    case o.Modifiers.Mod + o.Modifiers.Shift:
                        return n >= 33 && n <= 40 && s(e);
                    case o.Modifiers.Shift:
                    case 0:
                        return 9 === n ? !(!e.ownerDocument || e === e.ownerDocument.body || e === e.ownerDocument.documentElement) : (! function(t) {
                            if ("BUTTON" === t.tagName) return !0;
                            if ("INPUT" === t.tagName) {
                                const e = t.type;
                                if ("submit" === e || "button" === e || "reset" === e || "checkbox" === e || "radio" === e) return !0
                            }
                            return !1
                        }(e) || 13 === n || 32 === n || 9 === n) && ("form" in e || e.isContentEditable)
                }
                return !1
            }
        }
    }
]);