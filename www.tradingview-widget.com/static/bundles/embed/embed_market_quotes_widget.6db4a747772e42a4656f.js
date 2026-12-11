"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [60958], {
        488975(e, t, i) {
            i(905731), i(763582);
            var s = i(200919),
                n = i(255151),
                o = i(286061),
                r = i(584590),
                l = i(93738),
                a = i(53141);
            class d {
                getElement(e) {
                    const t = this._element.cloneNode(!0);
                    return this._customizer ? this._customizer(t, e) : t
                }
                constructor(e, t) {
                    this._customizer = t;
                    const i = document.createElement("tr");
                    i.innerHTML = e, this._element = i.children[0]
                }
            }
            var c = i(929035),
                u = i(961774),
                m = i(762473),
                _ = i(691266);
            const h = l.t(null, void 0, i(788444));
            var g = i(196472),
                p = i(822866);
            class w {
                enable() {
                    document.addEventListener("click", this._onClick, !0), document.addEventListener("keydown", this._onKeydown, !0), this.originalOpen = window.open;
                    const e = this;
                    window.open = function(t, i, s) {
                        const n = e._toHref(t),
                            o = e._info(n, "window.open", i ? ? null, null);
                        return e.handler(o) ? null : e.originalOpen.call(window, n, i, s)
                    }
                }
                _handleAnchorEvent(e, t) {
                    const i = this._toHref(t.href),
                        s = this._info(i, "link", t.target || null, t.rel || null);
                    this.handler(s) && e.preventDefault()
                }
                _findAnchor(e) {
                    for (; e;) {
                        if (e instanceof HTMLAnchorElement && e.href) return e;
                        e = e.parentElement
                    }
                    return null
                }
                _bypassClick(e, t) {
                    return !!(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) || this._bypassCommon(t)
                }
                _bypassEnter(e) {
                    return this._bypassCommon(e)
                }
                _bypassCommon(e) {
                    if (e.hasAttribute("download")) return !0;
                    const t = e.getAttribute("href") || "";
                    return !!/^(mailto:|tel:|javascript:)/i.test(t) || !!e.hasAttribute("data-no-intercept")
                }
                _toHref(e) {
                    if (!e) return new URL("about:blank", window.location.href).href;
                    return ("string" == typeof e ? new URL(e, window.location.href) : new URL(e.toString(), window.location.href)).href
                }
                _info(e, t, i, s) {
                    return {
                        href: e,
                        source: t,
                        target: i,
                        rel: s,
                        isHashChange: this._isHashChange(e)
                    }
                }
                _isHashChange(e) {
                    try {
                        const t = new URL(e),
                            i = new URL(window.location.href);
                        return t.origin === i.origin && t.pathname === i.pathname && t.search === i.search && t.hash !== i.hash
                    } catch {
                        return !1
                    }
                }
                constructor(e) {
                    if (this._onClick = e => {
                            if (e.defaultPrevented || 0 !== e.button) return;
                            const t = this._findAnchor(e.target);
                            t && !this._bypassClick(e, t) && this._handleAnchorEvent(e, t)
                        }, this._onKeydown = e => {
                            if (e.defaultPrevented || "Enter" !== e.key) return;
                            const t = document.activeElement instanceof HTMLAnchorElement ? document.activeElement : null;
                            t && t.href && !this._bypassEnter(t) && this._handleAnchorEvent(e, t)
                        }, "function" != typeof e) throw new Error("NavigationInterceptor requires a handler");
                    this.handler = e
                }
            }
            const v = /^(\/symbols\/)([\w\d-]*)\//;
            const f = e => {
                    if (e.isHashChange) return !1;
                    const t = new URL(e.href);
                    if (function(e) {
                            return Boolean(e.pathname.toLowerCase().match(v))
                        }(t)) {
                        const e = (i = t.pathname, (i.match(v) ? .[2] ? ? "").replace("-", ":"));
                        return window.parent ? .postMessage({
                            type: "tv-widget-symbol-navigation",
                            symbol: e,
                            isTradingViewWidget: !0
                        }, "*"), !0
                    }
                    var i;
                    return !1
                },
                k = document.querySelector("#widget-market-quotes-container"),
                y = (0, o.extractWidgetSettingsFromInitData)(),
                b = (0, n.filterUtmInfo)(y);
            try {
                (0, p.trackWidgetLoadMetaInfo)({
                    widget_id: s.WidgetId.MarketQuotes,
                    symbols: JSON.stringify(function(e) {
                        const t = [];
                        for (const i of e)
                            for (const e of i.symbols) e.name && t.push(e.name);
                        return t
                    }(y.symbolsGroups)),
                    customer: y.customer
                })
            } catch {}
            try {
                if (y.linkCapturingAllowed && y.symbolLinkCapturing) {
                    new w(f).enable()
                }
            } catch {}
            const q = (0, r.createEmbedWidgetWrapper)(k, s.WidgetId.MarketQuotes, b, {
                locale: y.locale || "en",
                isWhiteLabel: y.whitelabel
            });
            q.parentElement.style.height = "100%", window.marketQuotesWidget = new class {
                _appendGroupWithSymbols(e, t, i = !1) {
                    if (!i) {
                        const i = this._widgetGroup.getElement(t);
                        e.appendChild(i)
                    }
                    t.symbols.forEach(t => {
                        t.makeUrl = this._makeUrl;
                        const i = this._widgetRow.getElement(t);
                        this._testMode || this._createQuoteTicker(t.name, i, {
                            quoteSession: this._quoteSession,
                            permissionDeniedHook(e, t) {
                                ! function(e) {
                                    if (e.getElementsByClassName("js-exclamationed-symbol").length) return;
                                    const t = document.createElement("span");
                                    t.classList.add("market-quotes-widget__symbol-exclamation-mark", "js-exclamationed-symbol", "apply-common-tooltip"), t.setAttribute("title", h);
                                    const i = e.getElementsByClassName("market-quotes-widget__field--name-row-cell").item(0);
                                    if (!i) return;
                                    i.appendChild(t)
                                }(i)
                            }
                        }).setStateHook(this._settings.showSymbolLogo ? (0, m.getLogoUrlsHook)(e => {
                            this._renderSymbolLogo(e, i, t)
                        }) : void 0), e.appendChild(i)
                    })
                }
                _initWidget() {
                    const {
                        isTransparent: e,
                        symbolsGroups: t
                    } = this._settings, i = document.createElement("div");
                    i.classList.add("market-quotes-widget");
                    const s = this._widgetHeader.getElement(null);
                    i.appendChild(s);
                    const n = document.createElement("div");
                    return n.classList.add("market-quotes-widget__symbols"), i.classList.toggle("market-quotes-widget--transparent", e), 1 === t.length ? this._appendGroupWithSymbols(n, t[0], !0) : t.forEach(e => {
                        this._appendGroupWithSymbols(n, e)
                    }), i.appendChild(n), i
                }
                _setHeaderTemplate() {
                    this._widgetHeader = new d(`\n\t\t<div class="market-quotes-widget__header">\n\t\t\t<div class="market-quotes-widget__row market-quotes-widget__row--header">\n\t\t\t\t<div class="market-quotes-widget__shrink">\n\t\t\t\t\t<div class="market-quotes-widget__shrink--wrap">\n\t\t\t\t\t\t<div class="market-quotes-widget__shrink--shadow"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t\t<div class="js-symbol-short-name market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--name-width market-quotes-widget__field--name-header-align">${l.t(null,void 0,i(734993))}</div>\n\t\t\t\t<div class="market-quotes-widget__filling"></div>\n\t\t\t\t<div class="market-quotes-widget__field--block">\n\t\t\t\t\t<div class="js-symbol-last market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--last">${l.t(null,void 0,i(310869))}</div>\n\t\t\t\t\t<div class="js-symbol-change market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--change">${l.t(null,void 0,i(673487))}</div>\n\t\t\t\t\t<div class="js-symbol-change-pt market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--change-pt">${l.t(null,void 0,i(922949))}</div>\n\t\t\t\t\t<div class="js-symbol-open market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--open">${l.t(null,void 0,i(97781))}</div>\n\t\t\t\t\t<div class="js-symbol-high market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--high">${l.t(null,void 0,i(845563))}</div>\n\t\t\t\t\t<div class="js-symbol-low market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--low">${l.t(null,void 0,i(888678))}</div>\n\t\t\t\t\t<div class="js-symbol-prev-close market-quotes-widget__field market-quotes-widget__field--header-text market-quotes-widget__field--close">${l.t(null,void 0,i(832123))}</div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t</div>\n\t\t`)
                }
                _setGroupTemplate() {
                    this._widgetGroup = new d('<div class="market-quotes-widget__row market-quotes-widget__row--group">\n\t\t\t\t<div class="market-quotes-widget__row-title"></div>\n\t\t\t</div>', (e, t) => (e.firstElementChild.innerText = t.name, e))
                }
                _setRowTemplate() {
                    this._widgetRow = new d(`\n\t\t\t<div class="market-quotes-widget__row market-quotes-widget__row--symbol">\n\t\t\t\t<div class="market-quotes-widget__shrink">\n\t\t\t\t\t<div class="market-quotes-widget__shrink--wrap">\n\t\t\t\t\t\t<div class="market-quotes-widget__shrink--shadow"></div>\n\t\t\t\t\t</div>\n\t\t\t\t</div>\n\t\t\t\t<div class="market-quotes-widget__field--name-width market-quotes-widget__field--name-row-cell">\n\t\t\t\t\t<div class='market-quotes-widget__field--icon-wrapper js-header-icon'>\n\t\t\t\t\t\t${this._settings.showSymbolLogo?(0,u.getCircleLogoAnyHtml)({logoUrls:[],size:_.CircleLogoSize.XXXSmall,className:"market-quotes-widget__field--icon"
}):""}\n\t\t\t\t\t</div>\n\t\t\t\t\t<a href="" class="js-symbol-short-name" target="_blank"></a>\n\t\t\t\t</div>\n\t\t\t\t<div class="market-quotes-widget__filling"></div>\n\t\t\t\t<div class="market-quotes-widget__field--block">\n\t\t\t\t\t<div class="market-quotes-widget__field market-quotes-widget__field--last market-quotes-widget__field--row-cell"><div class="js-symbol-last market-quotes-widget__ellipsis-value"></div><div><div class="js-data-mode"></div></div></div>\n\t\t\t\t\t<div class="market-quotes-widget__field market-quotes-widget__field--change market-quotes-widget__field--row-cell"><div class="js-symbol-change market-quotes-widget__ellipsis-value"></div></div>\n\t\t\t\t\t<div class="js-symbol-change-pt market-quotes-widget__field market-quotes-widget__field--change-pt market-quotes-widget__field--row-cell"></div>\n\t\t\t\t\t<div class="market-quotes-widget__field market-quotes-widget__field--open market-quotes-widget__field--row-cell"><div class="js-symbol-open market-quotes-widget__ellipsis-value"></div></div>\n\t\t\t\t\t<div class="market-quotes-widget__field market-quotes-widget__field--high market-quotes-widget__field--row-cell"><div class="js-symbol-high market-quotes-widget__ellipsis-value"></div></div>\n\t\t\t\t\t<div class="market-quotes-widget__field market-quotes-widget__field--low market-quotes-widget__field--row-cell"><div class="js-symbol-low market-quotes-widget__ellipsis-value"></div></div>\n\t\t\t\t\t<div class="market-quotes-widget__field market-quotes-widget__field--close market-quotes-widget__field--row-cell"><div class="js-symbol-prev-close market-quotes-widget__ellipsis-value"></div></div>\n\t\t\t\t</div>\n\t\t\t</div>\n\t\t\t`, (e, t) => {
                        const i = e.querySelector(".js-symbol-short-name");
                        return t.displayName && (i.classList.remove("js-symbol-short-name"), i.textContent = t.displayName), t.makeUrl && (/:/.test(t.name) ? i.href = t.makeUrl({
                            proName: t.name
                        }) : i.href = t.makeUrl({
                            shortName: t.name
                        })), e
                    })
                }
                _renderSymbolLogo(e, t, i) {
                    const s = t.querySelector(".js-header-icon");
                    if (s) {
                        const {
                            name: t,
                            displayName: n
                        } = i, o = 0 === e.length ? (n || t && t.split(":")[1] || " ")[0] : void 0, r = (0, u.getCircleLogoAnyHtml)({
                            logoUrls: e,
                            size: _.CircleLogoSize.XXXSmall,
                            className: "market-quotes-widget__field--icon",
                            placeholderLetter: o
                        });
                        s.innerHTML = r
                    }
                }
                constructor(e, t, i, s) {
                    this._settings = t, this._createQuoteTicker = i, this._testMode = s || !1, this._testMode || (this._quoteSession = (0, c.getQuoteSessionInstance)("simpleDetailed")), this._setHeaderTemplate(), this._setGroupTemplate(), this._setRowTemplate(), t.largeChartUrl ? this._makeUrl = e => (0, a.makeTemplateSymbolUrl)(t.largeChartUrl, e) : this._makeUrl = e => (0, a.makeSymbolPageUrl)(e, (0, n.filterUtmInfo)(t)), e.appendChild(this._initWidget()), t.isTransparent ? e.style.setProperty("--widget-bg-color", "transparent") : t.backgroundColor && e.style.setProperty("--widget-bg-color", t.backgroundColor)
                }
            }(q, y, g.createQuoteTicker)
        },
        31591(e, t, i) {
            i.d(t, {
                TokenType: () => o,
                tokenize: () => a
            });
            var s = i(937604),
                n = i(153855),
                o = function(e) {
                    return e.Symbol = "symbol", e.IncompleteSymbol = "incompleteSymbol", e.Number = "number",
                        e.IncompleteNumber = "incompleteNumber", e.SeparatorPrefix = "separatorPrefix", e.OpenBrace = "openBrace", e.CloseBrace = "closeBrace", e.Plus = "plus", e.Minus = "minus", e.Multiply = "multiply", e.Divide = "divide", e.Power = "power", e.Whitespace = "whitespace", e.Unparsed = "unparsed", e
                }({});
            const r = /(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0370-\u1FFF_\u2E80-\uFFFF])(?:[^-+\/*^\s]'|[a-zA-Z0-9_\u0020\u0370-\u1FFF_\u2E80-\uFFFF_!|:.&])*|'.+?'/,
                l = (e = (0, n.isFeatureEnabled)("allow_trailing_whitespace_in_number_token")) => ({
                    number: e ? /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))(?:\s*(?=\s*$))?|\.\d+(?:\s*(?=\s*$))?/ : /\d+(?:\.\d*|(?![a-zA-Z0-9_!:.&]))|\.\d+/,
                    incompleteNumber: /\./,
                    symbol: r,
                    incompleteSymbol: /'[^']*/,
                    separatorPrefix: s.SEPARATOR_PREFIX,
                    openBrace: "(",
                    closeBrace: ")",
                    plus: "+",
                    minus: "-",
                    multiply: "*",
                    divide: "/",
                    power: "^",
                    whitespace: /[\0-\x20\s]+/,
                    unparsed: null
                });

            function a(e, t = l()) {
                if (!e) return [];
                const i = [],
                    s = Object.keys(t);
                let n;
                const o = ((e = l()) => new RegExp(Object.values(e).map(e => {
                    return null === e ? "" : `(${"string"==typeof e?(t=e,t.replace(/[\^$()[\]{}*+?|\\]/g,"\\$&")):e.source})`;
                    var t
                }).filter(e => "" !== e).concat(".").join("|"), "g"))(t);
                for (; n = o.exec(e);) {
                    let e = !1;
                    for (let t = s.length; t--;)
                        if (n[t + 1]) {
                            s[t] && i.push({
                                value: n[t + 1],
                                type: s[t],
                                precedence: 0,
                                offset: n.index
                            }), e = !0;
                            break
                        }
                    e || i.push({
                        value: n[0],
                        type: "unparsed",
                        precedence: 0,
                        offset: n.index
                    })
                }
                return i
            }
        },
        156824(e, t, i) {
            var s = i(756067),
                n = i(826408),
                o = i(86854),
                r = i(892862),
                l = i(506695),
                a = i(989878);
            let d = !1,
                c = null,
                u = null;
            s.mobiletouch || (document.addEventListener("mouseover", g, !0), document.addEventListener("focus", function(e) {
                const t = e.target;
                if (!(t instanceof HTMLElement && t.closest('[data-tooltip-show-on-focus="true"]') && t.matches(":focus-visible"))) return;
                g(e, !0)
            }, {
                capture: !0
            }), document.addEventListener("active-descendant-focus", function(e) {
                e.target instanceof HTMLElement && g(e, !0)
            }, {
                capture: !0
            }));
            const m = new MutationObserver(() => {
                    if (c && c.options.target) {
                        let e;
                        e = "isConnected" in c.options.target ? c.options.target.isConnected : document.body.contains(c.options.target), e || w()
                    }
                }),
                _ = (e, t = {}) => {
                    const {
                        content: i,
                        ...s
                    } = k(t), n = a.getDataFromTarget(e), o = Object.assign(n, s);
                    return "none" !== i.type && (o.content = i), !("none" === o.content.type && !o.hotkey) && (o.target = e, h(o), !0)
                },
                h = e => {
                    const t = k(e),
                        i = a.getTooltip(t);
                    if (c = {
                            options: t,
                            element: i
                        }, (0, l.setTooltip)(i), (0, r.clearSchedule)(), !d) return a.hideTooltip(i), void(0, r.scheduleRender)(() => v(i), function(e) {
                        return "number" != typeof e.tooltipDelay || isNaN(e.tooltipDelay) ? 500 : e.tooltipDelay
                    }(t));
                    const {
                        tooltipDebounce: s
                    } = e;
                    "number" != typeof s || isNaN(s) ? v(i) : (0, r.scheduleRender)(() => v(i), s)
                };

            function g(e, t) {
                if ("sourceCapabilities" in e && e.sourceCapabilities ? .firesTouchEvents) return;
                const i = function(e, t, i) {
                    const s = [];
                    for (; e && e !== t;) e.classList && e.classList.contains(i) && s.push(e), e = e.parentElement || f(e.parentNode);
                    return s
                }(e.target, e.currentTarget, "apply-common-tooltip");
                for (const s of i) {
                    if (e instanceof MouseEvent)
                        if ("buttons" in e) {
                            if (1 & e.buttons) continue
                        } else if (1 === e.which) continue;
                    const i = () => _(s);
                    if (i()) {
                        const e = e => n(null, !0),
                            n = (o, r = !1) => {
                                s.removeEventListener("common-tooltip-update", i),
                                    s.removeEventListener("mouseleave", n), s.removeEventListener("mousedown", n), document.removeEventListener("scroll", e, {
                                        capture: !0
                                    }), t && (s.removeEventListener("blur", n), s.removeEventListener("active-descendant-blur", n)), u && (u.destroy(), u = null), w(r)
                            };
                        s.addEventListener("common-tooltip-update", i), s.addEventListener("mouseleave", n), s.addEventListener("mousedown", n), document.addEventListener("scroll", e, {
                            capture: !0
                        }), t && (s.addEventListener("blur", n), s.addEventListener("active-descendant-blur", n)), null === u && (u = (0, o.createGroup)({
                            desc: "Tooltip"
                        }), u.add({
                            desc: "Hide",
                            hotkey: 27,
                            handler: n
                        }));
                        break
                    }
                }
            }

            function p() {
                (0, l.empty)(), d = !1, c = null
            }
            const w = (e, t) => {
                if ((0, r.clearSchedule)(), (0, n.ensureNotNull)(m).disconnect(), !c) return;
                if (!e && !d) return;
                const {
                    element: i,
                    options: s
                } = c, o = () => {
                    i.removeEventListener("mouseleave", o), a.hideTooltip(i), e ? p() : (0, r.scheduleRemove)(() => {
                        p()
                    }, 250), t ? .()
                };
                s.tooltipHideDelay ? (0, r.scheduleHide)(() => {
                    i.querySelector(":hover") ? i.addEventListener("mouseleave", o) : o()
                }, s.tooltipHideDelay) : o()
            };

            function v(e) {
                const {
                    options: t
                } = (0, n.ensureNotNull)(c);
                if (a.setStyle(e, t), a.showTooltip(e), (0, n.ensureNotNull)(m).observe(document, {
                        childList: !0,
                        subtree: !0
                    }), d = !0, t.forceHideOnMove) {
                    const e = () => {
                        document.removeEventListener("mousemove", e), document.removeEventListener("touchmove", e), w()
                    };
                    document.addEventListener("mousemove", e), document.addEventListener("touchmove", e)
                }
            }

            function f(e) {
                return e && (e.nodeType === Node.ELEMENT_NODE ? e : null)
            }

            function k(e) {
                if (function(e) {
                        return "content" in e
                    }(e)) return e;
                const {
                    inner: t,
                    html: i,
                    text: s,
                    ...n
                } = e;
                let o = {
                    type: "none"
                };
                return t && (o = {
                    type: "element",
                    data: t
                }), s && (o = {
                    type: i ? "html" : "text",
                    data: s
                }), {
                    content: o,
                    ...n
                }
            }
        },
        965735(e, t, i) {
            i.d(t, {
                forceLTRStr: () => c,
                isRtl: () => o,
                setDocumentDirGetter: () => n,
                stripLTRMarks: () => d
            });
            i(320403);
            let s = () => null;

            function n(e) {
                s = e
            }
            const o = () => "rtl" === function() {
                    const e = s();
                    if (null === e) throw new Error("Document direction getter is not set, call setDocumentDirGetter to set it");
                    return e
                }(),
                r = "‪",
                l = "‬",
                a = new RegExp("‎|‏|‪|‫|‬", "g");

            function d(e) {
                return "" !== e && o() && null != e ? e.replace(a, "") : e
            }

            function c(e) {
                return "" !== e && o() && null != e ? r + e + l : e
            }
        }
    },
    e => {
        e.O(0, [58667, 43159, 71755, 69839, 23799, 43881, 9589, 96381, 62870, 94842, 8490, 69169, 80814, 22426, 7477, 40107, 86854, 50864, 24779, 89823, 18379, 37056, 28295, 95160, 44794, 97532], () => {
            return t = 488975, e(e.s = t);
            var t
        });
        e.O()
    }
]);