(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [42934, 71185], {
        45537(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                "tablet-small-breakpoint": "(max-width: 440px)",
                item: "item-Mi0_t5uN",
                hovered: "hovered-Mi0_t5uN",
                isDisabled: "isDisabled-Mi0_t5uN",
                isActive: "isActive-Mi0_t5uN",
                shortcut: "shortcut-Mi0_t5uN",
                toolbox: "toolbox-Mi0_t5uN",
                withIcon: "withIcon-Mi0_t5uN",
                "round-icon": "round-icon-Mi0_t5uN",
                icon: "icon-Mi0_t5uN",
                startSlot: "startSlot-Mi0_t5uN",
                labelRow: "labelRow-Mi0_t5uN",
                label: "label-Mi0_t5uN",
                showOnHover: "showOnHover-Mi0_t5uN",
                "disclosure-item-circle-logo": "disclosure-item-circle-logo-Mi0_t5uN",
                showOnFocus: "showOnFocus-Mi0_t5uN"
            }
        },
        193457(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                icon: "icon-I_BMSoWN",
                dropped: "dropped-I_BMSoWN"
            }
        },
        3873(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                button: "button-mLEhCrVw",
                iconOnly: "iconOnly-mLEhCrVw",
                withStartSlot: "withStartSlot-mLEhCrVw",
                withEndSlot: "withEndSlot-mLEhCrVw",
                startSlotWrap: "startSlotWrap-mLEhCrVw",
                endSlotWrap: "endSlotWrap-mLEhCrVw",
                xsmall: "xsmall-mLEhCrVw",
                small: "small-mLEhCrVw",
                medium: "medium-mLEhCrVw",
                large: "large-mLEhCrVw",
                xlarge: "xlarge-mLEhCrVw",
                content: "content-mLEhCrVw",
                link: "link-mLEhCrVw",
                blue: "blue-mLEhCrVw",
                primary: "primary-mLEhCrVw",
                secondary: "secondary-mLEhCrVw",
                gray: "gray-mLEhCrVw",
                green: "green-mLEhCrVw",
                red: "red-mLEhCrVw",
                black: "black-mLEhCrVw",
                slot: "slot-mLEhCrVw",
                stretch: "stretch-mLEhCrVw",
                grouped: "grouped-mLEhCrVw",
                adjustPosition: "adjustPosition-mLEhCrVw",
                firstRow: "firstRow-mLEhCrVw",
                firstCol: "firstCol-mLEhCrVw",
                "no-corner-top-left": "no-corner-top-left-mLEhCrVw",
                "no-corner-top-right": "no-corner-top-right-mLEhCrVw",
                "no-corner-bottom-right": "no-corner-bottom-right-mLEhCrVw",
                "no-corner-bottom-left": "no-corner-bottom-left-mLEhCrVw",
                textWrap: "textWrap-mLEhCrVw",
                multilineContent: "multilineContent-mLEhCrVw",
                primaryText: "primaryText-mLEhCrVw",
                secondaryText: "secondaryText-mLEhCrVw"
            }
        },
        799895(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                logo: "logo-VCNKubWq",
                hidden: "hidden-VCNKubWq",
                xxceptionallysmalldonotusebrv1023: "xxceptionallysmalldonotusebrv1023-VCNKubWq",
                xxxxsmall: "xxxxsmall-VCNKubWq",
                xxxsmall: "xxxsmall-VCNKubWq",
                xxsmall: "xxsmall-VCNKubWq",
                xsmall: "xsmall-VCNKubWq",
                small: "small-VCNKubWq",
                medium: "medium-VCNKubWq",
                large: "large-VCNKubWq",
                xlarge: "xlarge-VCNKubWq",
                xxlarge: "xxlarge-VCNKubWq",
                xxxlarge: "xxxlarge-VCNKubWq",
                skeleton: "skeleton-VCNKubWq",
                letter: "letter-VCNKubWq"
            }
        },
        187499(e, t, o) {
            "use strict";
            o.d(t, {
                default: () => i
            });
            const i = {
                wrapper: "wrapper-hct2yJvK",
                animated: "animated-hct2yJvK",
                pulsation: "pulsation-hct2yJvK"
            }
        },
        727516(e, t, o) {
            "use strict";
            o.r(t), o.d(t, {
                resolvePrimaryListingSymbol: () => l,
                resolveUnderlyingSymbol: () => a,
                snapshoter: () => r
            });
            var i = o(958409),
                n = o(44144);
            const s = new Set(["pro_name", "base_name", "short_name", "description", "type", "exchange", "typespecs", "listed_exchange", "last_price", "country_code", "provider_id", "symbol-primaryname", "logoid", "logo", "base-currency-logoid", "currency-logoid", "source-logoid", "update_mode", "update_mode_seconds", "pro_perm", "source", "source2", "pricescale", "minmov", "fractional", "visible-plots-set", "local_description", "language", "underlying-symbol", "documents"]),
                r = (0, i.default)(() => (0, n.createSnapshoter)({
                    name: "basic-symbol-quotes",
                    fields: [...s]
                }));
            async function a(e) {
                const t = await r().getSnapshot(e, new Set(["underlying-symbol"]));
                if ("error" === t.status) return null;
                const o = t.values["underlying-symbol"];
                return o || null
            }
            async function l(e) {
                const t = await r().getSnapshot(e, new Set(["symbol-primaryname"]));
                if ("error" === t.status) return null;
                const o = t.values["symbol-primaryname"];
                return o && o !== e ? o : null
            }
        },
        44144(e, t, o) {
            "use strict";
            o.d(t, {
                createSnapshoter: () => s
            });
            var i = o(75894),
                n = o(252451);

            function s(e) {
                return new i.QuoteSessionSnapshoter({ ...e,
                    api: (0, n.getChartApi)()
                })
            }
        },
        837474(e, t, o) {
            "use strict";
            o.d(t, {
                AbstractJsonStoreService: () => s,
                CommonJsonStoreService: () => r
            });
            var i = o(722938);
            const n = Symbol("NO_VALUE_SENTINEL");
            class s {
                get() {
                    const e = this._jsonKeyValueStore.getJSON(this.JSON_STORE_KEY, this.defaultStoreValue);
                    return this._deserialize(e)
                }
                set(e, t) {
                    const o = this._serialize(e);
                    this._jsonKeyValueStore.setJSON(this.JSON_STORE_KEY, o, t), this._crossTabEvents.emit(this.CROSSTAB_EVENT_NAME), this._onChange.fire(e)
                }
                hasValue() {
                    return this._jsonKeyValueStore.getJSON(this.JSON_STORE_KEY, n) !== n
                }
                getOnChange() {
                    return this._onChange
                }
                destroy() {
                    this._unsubscribe(), this._onChange.destroy(), delete this._onChange
                }
                _subscribe() {
                    this._crossTabEvents.on(this.CROSSTAB_EVENT_NAME, this._handleChange), this._jsonKeyValueStore.onSync.subscribe(this, this._handleChange)
                }
                _unsubscribe() {
                    this._crossTabEvents.off(this.CROSSTAB_EVENT_NAME, this._handleChange), this._jsonKeyValueStore.onSync.unsubscribe(this, this._handleChange)
                }
                constructor(e, t, o, n, s) {
                    this._onChange = new i.Delegate, this._handleChange = () => {
                        this._onChange.fire(this.get())
                    }, this._crossTabEvents = e, this._jsonKeyValueStore = t, this.CROSSTAB_EVENT_NAME = o, this.JSON_STORE_KEY = n, this.defaultStoreValue = this._serialize(s), this._subscribe()
                }
            }
            class r extends s {
                _serialize(e) {
                    return e
                }
                _deserialize(e) {
                    return e
                }
            }
        },
        835117(e, t, o) {
            "use strict";
            o.d(t, {
                useCustomColors: () => l
            });
            var i = o(779474),
                n = o(441035),
                s = o(508956);

            function r(e, t) {
                (0, i.useEffect)(() => (s.subscribe(e, t, null), () => {
                    s.unsubscribe(e, t, null)
                }), [e, t])
            }
            var a = o(141182);

            function l() {
                const [e, t] = (0, i.useState)((0, n.getJSON)("pickerCustomColors", []));
                r("add_new_custom_color", o => t(c(o, e))), r("remove_custom_color", o => t(h(o, e)));
                const o = (0, i.useCallback)(t => {
                        const o = t ? (0, a.parseRgb)(t) : null;
                        e.some(e => null !== e && null !== o && (0, a.areEqualRgb)((0, a.parseRgb)(e), o)) || (s.emit("add_new_custom_color", t), (0, n.setJSON)("pickerCustomColors", c(t, e)))
                    }, [e]),
                    l = (0, i.useCallback)(t => {
                        (t >= 0 || t < e.length) && (s.emit("remove_custom_color", t), (0, n.setJSON)("pickerCustomColors", h(t, e)))
                    }, [e]);
                return [e, o, l]
            }

            function c(e, t) {
                const o = t.slice();
                return o.push(e), o.length > 29 && o.shift(), o
            }

            function h(e, t) {
                return t.filter((t, o) => e !== o)
            }
        },
        414218(e, t, o) {
            "use strict";
            o.d(t, {
                FloatingToolbar: () => x
            });
            var i = o(880912),
                n = o(756067),
                s = o(289237),
                r = o(663188),
                a = o(461165),
                l = o(722938),
                c = o(946073);
            class h {
                load(e) {
                    return this._cache || (this._cache = new Promise(this._tryLoad.bind(this, e ? ? null))), this._cache
                }
                constructor() {
                    this._retries = 5, this._cache = null, this._tryLoad = (e, t) => {
                        this._retries = this._retries - 1;
                        this._startLoading(e).then(t, 0 !== this._retries ? o => {
                            (0, c.isAbortError)(o) || setTimeout(() => this._tryLoad(e, t), 3e3)
                        } : void 0)
                    }
                }
            }
            class d extends h {
                _startLoading() {
                    return Promise.all([o.e(94522), o.e(85652)]).then(o.bind(o, 748399)).then(e => e.HammerJS)
                }
            }
            var u = o(154992),
                p = o(708718),
                m = o(965735),
                g = o(601969);
            class _ {
                destroy() {
                    this._cleanup();
                    for (const e of this._backends) e.destroy()
                }
                updateOptions(e) {
                    (0, g.default)(this._options, e)
                }
                updateList() {
                    this._cleanup(), this._initBackends()
                }
                _initBackends() {
                    for (const e of this._backends) e.destroy();
                    const e = [];
                    this._getAllItems().forEach((t, o) => {
                        e.push(new u.PointerBackend({
                            handle: t,
                            onDragStart: () => this._handleDragStart(o),
                            onDragMove: this._handleDragMove,
                            onDragStop: this._handleDragStop,
                            distance: 5,
                            rootElement: window.document.documentElement
                        }))
                    }), this._backends = e
                }
                _cleanup() {
                    this._getAllItems().forEach(e => {
                        e.style.transform = ""
                    }), this._helper = null, this._items = []
                }
                _getAllItems() {
                    return this._items ? .length || (this._items = Array.from(this._options.source.children)), this._items
                }
                _updateIdleItemsStateAndPosition() {
                    if (null === this._helper) return;
                    const {
                        axis: e
                    } = this._options, {
                        draggableIndex: t
                    } = this._helper, o = this._getAllItems(), i = o[t].getBoundingClientRect(), n = i.top + i.height / 2, s = i.left + i.width / 2, r = "x" === e ? s : n, a = new Set;
                    o.forEach((o, n) => {
                        if (t === n) return;
                        const s = o.getBoundingClientRect(),
                            l = s.left + s.width / 2,
                            c = s.top + s.height / 2,
                            h = "x" === e ? l : c,
                            d = t > n,
                            u = (0, m.isRtl)();
                        let p;
                        if (p = d ? u && r >= h || !u && r <= h : u && r <= h || !u && r >= h, p) {
                            a.add(n);
                            const t = d ? u ? -1 : 1 : u ? 1 : -1;
                            switch (e) {
                                case "x":
                                    o.style.transform = `translateX(${t*i.width}px)`;
                                    break;
                                case "y":
                                    o.style.transform = `translateY(${t*i.height}px)`
                            }
                        } else o.style.transform = "", a.delete(n)
                    }), this._helper.movedIndexes = a
                }
                _applyNewItemsOrder() {
                    if (null === this._helper) return null;
                    const {
                        draggableIndex: e,
                        movedIndexes: t
                    } = this._helper, o = this._getAllItems(), i = o[e];
                    let n = null;
                    const s = [];
                    o.forEach((o, i) => {
                        if (i === e) return;
                        const n = e > i;
                        if (!t.has(i)) return void(s[i] = o);
                        s[n ? i + 1 : i - 1] = o
                    });
                    for (let e = 0; e < o.length; e++) {
                        void 0 === s[e] && (n = e, s[e] = i)
                    }
                    return t.size && s.forEach(e => {
                        this._options.source.appendChild(e)
                    }), n
                }
                constructor(e) {
                    this._items = [], this._backends = [], this._helper = null, this._handleDragStart = e => {
                        const t = this._getAllItems()[e];
                        if (!(t instanceof HTMLElement) || null !== this._helper) return;
                        t.style.zIndex = "10";
                        const o = this._options.source,
                            i = t.getBoundingClientRect(),
                            n = o.getBoundingClientRect();
                        this._helper = {
                            movedIndexes: new Set,
                            draggableIndex: e,
                            leftBorder: n.left + v(o, "padding-left") + v(o, "border-left-width") - i.left - 1,
                            rightBorder: n.right - v(o, "padding-right") - v(o, "border-right-width") - i.right + 1,
                            topBorder: n.top + v(o, "padding-top") + v(o, "border-top-width") - i.top - 1,
                            bottomBorder: n.bottom - v(o, "padding-bottom") - v(o, "border-bottom-width") - i.bottom + 1
                        }, this._options.start ? .(e)
                    }, this._handleDragMove = e => {
                        if (null === this._helper) return;
                        const {
                            topBorder: t,
                            bottomBorder: o,
                            leftBorder: i,
                            rightBorder: n,
                            draggableIndex: s
                        } = this._helper, r = this._getAllItems()[s], {
                            current: a,
                            initial: l
                        } = e.detail, {
                            axis: c
                        } = this._options, h = a.clientX - l.clientX, d = a.clientY - l.clientY;
                        if ("y" === c) {
                            const e = (0, p.clamp)(d, t, o);
                            r.style.transform = `translateY(${e}px)`
                        }
                        if ("x" === c) {
                            const e = (0, p.clamp)(h, i, n);
                            r.style.transform = `translateX(${e}px)`
                        }
                        this._updateIdleItemsStateAndPosition()
                    }, this._handleDragStop = () => {
                        if (null === this._helper) return;
                        this._getAllItems()[this._helper.draggableIndex].style.zIndex = "";
                        const e = this._applyNewItemsOrder();
                        this._cleanup(), this._initBackends(), null !== e && this._options.stop ? .(e)
                    }, this._options = e, this._initBackends()
                }
            }

            function v(e, t) {
                return parseInt(function(e, t) {
                    return getComputedStyle(e, null).getPropertyValue(t)
                }(e, t))
            }
            var b = o(680958),
                f = o(795907),
                C = o(213653);
            const w = `<div class="tv-floating-toolbar i-closed i-hidden"><div class="tv-floating-toolbar__widget-wrapper"><div class="tv-floating-toolbar__drag js-drag" aria-hidden="true">${o.n(C)()}</div><div class="tv-floating-toolbar__content js-content"></div><div class="${f.FLOATING_TOOLBAR_REACT_WIDGETS_CLASS}"></div></div></div>`;
            class x {
                destroy() {
                    this.hide(!0), x._toolbars.splice(x._toolbars.indexOf(this), 1), this._widget.removeEventListener("click", this._preventClickUntilAnimation, !0), document.body.contains(this._widget) && document.body.removeChild(this._widget), null !== this._draggable && this._draggable.destroy(), null !== this._sortable && this._sortable.destroy(), this._widget.innerHTML = "", this._responsiveResizeFunction = null
                }
                setResponsiveResizeFunc(e) {
                    this._responsiveResizeFunction = e
                }
                isVisible() {
                    return this._visibility.value()
                }
                visibility() {
                    return this._visibility.readonly()
                }
                isVertical() {
                    return this._isVertical
                }
                show(e) {
                    this.isVisible() || (document.body.contains(this._widget) || (this._init(), document.body.appendChild(this._widget)), this._setHiddingTimeout(null), window.addEventListener("resize", this._windowResizeListener), this.raise(), this._visibility.setValue(!0), this._showTimeStamp = performance.now(), this._widget.classList.contains("i-hidden") ? (this._widget.classList.remove("i-hidden"), setTimeout(() => {
                        this.isVisible() && (e ? .(), this._widget.classList.remove("i-closed"))
                    })) : (e ? .(), this._widget.classList.remove("i-closed")), this._onWindowResize())
                }
                hide(e = !1) {
                    if (!this.isVisible()) return;
                    const t = this._widget.classList.contains("i-closed");
                    if (this._widget.classList.add("i-closed"), this._visibility.setValue(!1), e || t) this._setHiddingTimeout(null), this._widget.classList.add("i-hidden");
                    else {
                        const e = setTimeout(() => {
                            this._setHiddingTimeout(null), this._widget.classList.add("i-hidden")
                        }, this.hideDuration());
                        this._setHiddingTimeout(e)
                    }
                    window.removeEventListener("resize", this._windowResizeListener)
                }
                raise() {
                    x._toolbars.length + x._startZIndex !== this._zIndex() && (x._toolbars.splice(x._toolbars.indexOf(this), 1), x._toolbars.push(this), x._updateAllZIndexes())
                }
                hideDuration() {
                    return .75 * s.dur
                }
                addWidget(e, t = {}) {
                    const o = this.widgetsCount();
                    if (void 0 === t.index && (t.index = o), t.index < 0 || t.index > o) throw new Error(`Index must be in [0, ${o}]`);
                    const i = document.createElement("div");
                    i.className = "tv-floating-toolbar__widget js-widget", i.appendChild(e);
                    const n = t.index === o ? null : this._content.childNodes.item(t.index);
                    this._content.insertBefore(i, n), this._onWindowResize(), this._sortable ? .updateList()
                }
                getReactWidgetContainer() {
                    return this._reactWidgetsContainer
                }
                onWidgetsReordered() {
                    return this._reorderedDelegate
                }
                onSortableStart() {
                    return this._startSortableDelegate
                }
                removeWidget(e) {
                    const t = this._findWrapperForWidget(e);
                    t && (this._content.removeChild(t), this._onWindowResize(), this._sortable ? .updateList())
                }
                widgetsCount() {
                    return this._content.childNodes.length
                }
                showWidget(e) {
                    const t = this._findWrapperForWidget(e);
                    t && t.classList.remove("i-hidden")
                }
                hideWidget(e) {
                    const t = this._findWrapperForWidget(e);
                    t && t.classList.add("i-hidden")
                }
                removeWidgets() {
                    for (; this._content.firstChild;) this._content.removeChild(this._content.firstChild);
                    this._onWindowResize()
                }
                onContextMenu(e) {
                    if (n.mobiletouch) {
                        (new d).load().then(t => {
                            const o = new t(this._widget);
                            o.get("press").set({
                                time: 500
                            }), o.on("press", t => {
                                this._preventWidgetTouchEndEvent(), e(t.srcEvent)
                            })
                        })
                    } else this._widget.addEventListener("contextmenu", e)
                }
                checkPosition() {
                    const e = this._getCorrectedWidgetRect(),
                        t = {
                            left: e.left,
                            top: e.top
                        };
                    this._correctPosition(t), e.left === t.left && e.top === t.top || (this._widget.style.left = t.left + "px", this._widget.style.top = t.top + "px")
                }
                _determineCurrentLayoutVertical(e) {
                    const t = this._isVertical ? e.height : e.width;
                    return window.innerWidth < t && window.innerWidth < window.innerHeight
                }
                _getWidget() {
                    return this._widget
                }
                _findWrapperForWidget(e) {
                    const t = this._content.getElementsByClassName("js-widget");
                    for (let o = 0; o < t.length; ++o) {
                        const i = t.item(o);
                        if (i.contains(e)) return i
                    }
                    return null
                }
                _onVerticalChanged(e, t) {}
                _correctPosition(e) {
                    const t = this._getCorrectedWidgetRect(),
                        o = this._getPositionFromSettings(),
                        i = window.innerWidth - t.right,
                        n = window.innerHeight - t.bottom;
                    i < 0 ? e.left = Math.max(0, window.innerWidth - t.width) : o.left > e.left && (e.left = Math.min(e.left + i, o.left)), n < 0 ? e.top = Math.max(0, window.innerHeight - t.height) : o.top > e.top && (e.top = Math.min(e.top + n, o.top))
                }
                _getCorrectedWidgetRect() {
                    const e = this._widget.getBoundingClientRect();
                    if (this._widget.classList.contains("i-closed")) {
                        const t = 1 / .925 - 1,
                            o = e.width * t,
                            i = e.height * t;
                        return {
                            bottom: e.bottom + i / 2,
                            height: e.height + i,
                            left: e.left - o / 2,
                            right: e.right + o / 2,
                            top: e.top - i / 2,
                            width: e.width + o
                        }
                    }
                    return e
                }
                _getPositionFromSettings() {
                    return r.sessionThenLocal.get(this._options.positionSettingsKey, this._options.defaultPosition, function(e) {
                        return null !== e && "object" == typeof e && "top" in e && "left" in e && "number" == typeof e.top && "number" == typeof e.left
                    })
                }
                _setHiddingTimeout(e) {
                    null !== this._hiddingTimeoutId && clearTimeout(this._hiddingTimeoutId), this._hiddingTimeoutId = e
                }
                _preventWidgetTouchEndEvent() {
                    const e = t => {
                        t.preventDefault(), this._widget.removeEventListener("touchend", e)
                    };
                    this._widget.addEventListener("touchend", e)
                }
                _updateLayoutType() {
                    this._widget.classList.toggle("i-vertical", this._isVertical)
                }
                _updateAxisOption() {
                    this._sortable && this._sortable.updateOptions({
                        axis: this._isVertical ? "y" : "x"
                    })
                }
                _onWindowResize() {
                    if ("auto" === (this._options.layout || "auto")) {
                        const e = this._isVertical,
                            t = this._getCorrectedWidgetRect();
                        this._isVertical = this._determineCurrentLayoutVertical(t), this._updateLayoutType(), e !== this._isVertical && (this._onVerticalChanged(this._isVertical, e), this._updateAxisOption())
                    }
                    this.checkPosition(), this._resizeResponsive()
                }
                _resizeResponsive() {
                    if (null === this._responsiveResizeFunction) return;
                    let e = this._options.layout || "auto";
                    "auto" === e && (e = this._isVertical ? "vertical" : "horizontal");
                    const t = "vertical" === e ? this._widget.clientHeight : this._widget.clientWidth,
                        o = ("vertical" === e ? window.innerHeight : window.innerWidth) - t;
                    this._responsiveResizeFunction(t, o, e)
                }
                _setZIndex(e) {
                    this._widget.style.zIndex = String(e)
                }
                _zIndex() {
                    return Number(this._widget.style.zIndex)
                }
                _loadPosition() {
                    const e = this._getPositionFromSettings();
                    this._widget.style.left = Math.round(e.left) + "px", this._widget.style.top = Math.round(e.top) + "px", this._onWindowResize()
                }
                _savePosition() {
                    const e = this._widget.getBoundingClientRect();
                    r.sessionThenLocal.set(this._options.positionSettingsKey, {
                        left: e.left,
                        top: e.top
                    })
                }
                _init() {
                    this._loadPosition(), this._draggable = new u.Draggable({
                        source: this._widget,
                        containment: "window",
                        handle: ".js-drag",
                        start: i.globalCloseMenu,
                        stop: this._savePosition.bind(this)
                    }), this._initSortable(), this._widget.addEventListener("pointerdown", this.raise.bind(this))
                }
                _initSortable() {
                    if (!this._options.allowSortable) return;
                    let e = -1;
                    this._sortable = new _({
                        source: this._content,
                        axis: this._isVertical ? "y" : "x",
                        start: t => {
                            (0, i.globalCloseMenu)(), e = t, this._startSortableDelegate.fire(e)
                        },
                        stop: t => {
                            this._reorderedDelegate.fire(e, t)
                        }
                    })
                }
                static _updateAllZIndexes() {
                    x._toolbars.forEach((e, t) => {
                        e._setZIndex(x._startZIndex + t)
                    })
                }
                constructor(e) {
                    this._widget = document.createElement("div"), this._isVertical = !1, this._hiddingTimeoutId = null, this._visibility = new a.WatchedValue(!1), this._windowResizeListener = this._onWindowResize.bind(this), this._reorderedDelegate = new l.Delegate, this._startSortableDelegate = new l.Delegate, this._responsiveResizeFunction = null, this._showTimeStamp = null, this._draggable = null, this._sortable = null, this._preventClickUntilAnimation = e => {
                            null !== this._showTimeStamp && performance.now() - this._showTimeStamp < this.hideDuration() && e.stopPropagation()
                        }, x._toolbars.push(this), this._options = e, this._widget = (0, b.parseHtmlElement)(w), this._content = this._widget.getElementsByClassName("js-content").item(0), this._reactWidgetsContainer = this._widget.getElementsByClassName(f.FLOATING_TOOLBAR_REACT_WIDGETS_CLASS).item(0), this._setZIndex(x._startZIndex + x._toolbars.length - 1), this._options.addClass && (this._widget.className += ` ${this._options.addClass}`), this._options["data-name"] && (this._widget.dataset.name = this._options["data-name"]), this._options.layout && "auto" !== this._options.layout && (this._isVertical = "vertical" === this._options.layout, this._updateLayoutType()),
                        this._widget.addEventListener("click", this._preventClickUntilAnimation, !0)
                }
            }
            x._startZIndex = 20, x._toolbars = []
        },
        434959(e, t, o) {
            "use strict";
            o.r(t), o.d(t, {
                LineToolPropertiesWidget: () => Bo
            });
            var i = o(413274),
                n = o(779474),
                s = o(214041),
                r = o(93738),
                a = o(762304),
                l = o(862249),
                c = o(122626),
                h = o(478243),
                d = o(826408),
                u = o(48580),
                p = o(729623),
                m = o(549089),
                g = o(372249),
                _ = o(914487),
                v = o.n(_),
                b = o(867481),
                f = o(396492),
                C = o(729284),
                w = o(820619),
                x = o(631548),
                T = o(830268),
                y = o(582631),
                S = o.n(y),
                L = o(311124),
                k = o.n(L),
                A = o(856053),
                E = o.n(A),
                M = o(500778),
                D = o.n(M),
                P = o(93715),
                B = o.n(P);
            const N = {
                    item: "item-eluatcVH",
                    withIcon: "withIcon-eluatcVH",
                    icon: "icon-eluatcVH",
                    labelRow: "labelRow-eluatcVH",
                    multiWidth: "multiWidth-eluatcVH",
                    buttonWrap: "buttonWrap-eluatcVH",
                    buttonLabel: "buttonLabel-eluatcVH"
                },
                I = (0, x.mergeThemes)(w.DEFAULT_POPUP_MENU_ITEM_THEME, N),
                j = [{
                    value: 1,
                    icon: S()
                }, {
                    value: 2,
                    icon: k()
                }, {
                    value: 3,
                    icon: E()
                }, {
                    value: 4,
                    icon: D()
                }];

            function F(e) {
                const {
                    multipleProperty: t,
                    title: o,
                    undoText: n,
                    propertyApplier: s,
                    isToolbarFixed: r,
                    className: a,
                    isSmallScreen: l
                } = e, c = (0, C.useProperty)((0, d.ensureDefined)(t)), h = "mixed" === c || !c, u = function(e) {
                    const t = j.find(t => t.value === e);
                    if (!t) return B();
                    return t.icon
                }(c);
                return (0, i.jsx)(f.ToolWidgetMenu, {
                    className: a,
                    arrow: !1,
                    tag: "button",
                    title: o,
                    "aria-label": o,
                    "data-name": e["data-name"],
                    menuDataName: `${e["data-name"]}-menu`,
                    verticalDropDirection: r ? T.VerticalDropDirection.FromBottomToTop : void 0,
                    horizontalDropDirection: r ? T.HorizontalDropDirection.FromRightToLeft : void 0,
                    horizontalAttachEdge: r ? T.HorizontalAttachEdge.Right : void 0,
                    verticalAttachEdge: r ? T.VerticalAttachEdge.Top : void 0,
                    content: (0, i.jsx)("div", {
                        children: h ? (0, i.jsx)("div", {
                            className: N.multiWidth,
                            children: (0, i.jsx)(b.Icon, {
                                icon: B()
                            })
                        }) : (0, i.jsxs)("div", {
                            className: N.buttonWrap,
                            children: [!l && (0, i.jsx)(b.Icon, {
                                icon: u
                            }), (0, i.jsx)("div", {
                                className: v()(!l && N.buttonLabel),
                                children: `${c}px`
                            })]
                        })
                    }),
                    children: j.map(({
                        value: e,
                        icon: t
                    }) => (0, i.jsx)(w.PopupMenuItem, {
                        theme: I,
                        label: `${e}px`,
                        icon: t,
                        isActive: e === c,
                        onClick: p,
                        onClickArg: e
                    }, e))
                });

                function p(e) {
                    e && t && (s.beginUndoMacro(n), t.setValue(e, void 0, {
                        applyValue: (e, t) => {
                            s.setProperty(e, t, n)
                        }
                    }), s.endUndoMacro())
                }
            }
            var R = o(141182),
                W = o(486770),
                V = o(835117),
                O = o(710226),
                z = o(820276);
            const H = "wrap-Rbut8f4r",
                U = "icon-Rbut8f4r",
                Z = "colorBg-Rbut8f4r",
                K = "color-Rbut8f4r",
                G = "multicolor-Rbut8f4r",
                q = "white-Rbut8f4r";

            function $(e) {
                const {
                    property: t,
                    icon: o,
                    propertyApplier: s,
                    title: r,
                    undoText: a,
                    isToolbarFixed: l,
                    className: c
                } = e, h = (0, C.useProperty)(t), u = (0, n.useRef)(null), p = h ? (0, R.parseRgba)(h)[3] : void 0, m = "" === h, g = String(y()).toLowerCase() === z.white, [_, w, x] = (0, V.useCustomColors)();
                return (0, i.jsx)(f.ToolWidgetMenu, {
                    className: c,
                    verticalDropDirection: l ? T.VerticalDropDirection.FromBottomToTop : void 0,
                    horizontalDropDirection: l ? T.HorizontalDropDirection.FromLeftToRight : void 0,
                    horizontalAttachEdge: l ? T.HorizontalAttachEdge.Left : void 0,
                    verticalAttachEdge: l ? T.VerticalAttachEdge.Top : void 0,
                    content: (0, i.jsxs)("div", {
                        className: H,
                        children: [(0, i.jsx)(b.Icon, {
                            className: U,
                            icon: o
                        }), (0, i.jsx)("div", {
                            className: Z,
                            children: (0, i.jsx)("div", {
                                className: v()(K, m && G, g && q),
                                style: m ? void 0 : {
                                    backgroundColor: h
                                }
                            })
                        })]
                    }),
                    arrow: !1,
                    tag: "button",
                    title: r,
                    "aria-label": r,
                    ref: u,
                    "data-name": e["data-name"],
                    menuDataName: `${e["data-name"]}-menu`,
                    children: (0, i.jsx)(O.ColorPicker, {
                        color: y(),
                        opacity: p,
                        onColorChange: function(e, t) {
                            const o = h ? (0, W.alphaToTransparency)((0, R.parseRgba)(h)[3]) : 0;
                            S((0, W.generateColor)(String(e), o, true)), t || (0, d.ensureNotNull)(u.current).close()
                        },
                        onOpacityChange: function(e) {
                            S((0, W.generateColor)(h, (0, W.alphaToTransparency)(e), !0))
                        },
                        selectOpacity: void 0 !== p,
                        selectCustom: !0,
                        customColors: _,
                        onAddColor: function(e) {
                            w(e), (0, d.ensureNotNull)(u.current).close()
                        },
                        onRemoveCustomColor: x
                    })
                });

                function y() {
                    return h ? (0, R.rgbToHexString)((0, R.parseRgb)(h)) : null
                }

                function S(e) {
                    s.setProperty(t, e, a)
                }
            }
            var X = o(722562);
            class Q extends X.Property {
                destroy() {
                    this._baseProperty.destroy(), super.destroy()
                }
                value() {
                    return this._baseProperty.value()
                }
                setValue(e) {
                    this._isProcess = !0, this._baseProperty.setValue(e, void 0, {
                        applyValue: (e, t) => this._propertyApplier.setProperty(e, t, this._undoText)
                    }), this._isProcess = !1, this._listenersMappers.forEach(e => {
                        e.method.call(e.obj, this, "")
                    })
                }
                subscribe(e, t) {
                    const o = o => {
                            this._isProcess || t.call(e, this, "")
                        },
                        i = {
                            obj: e,
                            method: t,
                            callback: o
                        };
                    this._listenersMappers.push(i), this._baseProperty.subscribe(e, o)
                }
                unsubscribe(e, t) {
                    const o = (0, d.ensureDefined)(this._listenersMappers.find(o => o.obj === e && o.method === t) ? .callback);
                    this._baseProperty.unsubscribe(e, o)
                }
                unsubscribeAll(e) {
                    this._baseProperty.unsubscribeAll(e)
                }
                constructor(e, t, o) {
                    super(), this._listenersMappers = [], this._isProcess = !1, this._baseProperty = e, this._propertyApplier = t, this._undoText = o
                }
            }
            var Y = o(460600),
                J = o(227474),
                ee = o(795907),
                te = o(850423);
            const oe = (0, n.createContext)(null),
                ie = oe.Provider;

            function ne() {
                return (0, d.ensureNotNull)((0, n.useContext)(oe))
            }
            const se = ee.FLOATING_TOOLBAR_REACT_WIDGETS_CLASS + "__button";

            function re(e) {
                return (0, i.jsx)(ie, {
                    value: e.menus,
                    children: (0, i.jsx)(ae, { ...e
                    })
                })
            }

            function ae(e) {
                const {
                    templateButton: t,
                    cancelButton: o,
                    propertyButtons: n,
                    commonButtons: s,
                    actionButtons: r,
                    isDrawingFinished: a,
                    isToolbarFixed: l,
                    buttonClassName: c,
                    hasSelection: h
                } = e;
                return h ? (0, i.jsx)(J.MatchMediaMap, {
                    rules: {
                        isSmallWidth: te.DialogBreakpoints.TabletSmall,
                        isSmallHeight: "(max-height: 440px)"
                    },
                    children: ({
                        isSmallWidth: e,
                        isSmallHeight: t
                    }) => (0, i.jsxs)(i.Fragment, {
                        children: [d(), a && (0, i.jsxs)(i.Fragment, {
                            children: [Boolean(r.length) && r.map((e, t) => e.render(`${e.title}_${t}`, {
                                className: v()(se, c)
                            })), Boolean(n.length) && n.map((o, i) => o.render(`${o.title}_${i}`, {
                                className: v()(se, c),
                                isSmallScreen: e || t,
                                isToolbarFixed: l
                            })), Boolean(s.length) && s.map((o, i) => {
                                const n = e || t;
                                return n ? o.showForSmallScreen ? o.render(`${o.title}`, {
                                    className: v()(se, c),
                                    isSmallScreen: n
                                }) : null : o.render(`${o.title}`, {
                                    className: v()(se, c)
                                })
                            })]
                        }), null !== o && o.render(`${o.title}`, {
                            className: v()(se, c),
                            isSmallScreen: e || t,
                            isToolbarFixed: l
                        })]
                    })
                }) : d();

                function d() {
                    return null === t ? null : (0, i.jsx)(t.component, { ...t.props,
                        isToolbarFixed: l,
                        isDrawingFinished: a,
                        className: v()(se, c)
                    })
                }
            }

            function le(e, t, o) {
                return {
                    title: t.title,
                    showForSmallScreen: o,
                    render: (o, i) => n.createElement(e, { ...t,
                        ...i,
                        key: o
                    })
                }
            }
            var ce = o(117746),
                he = o(167561),
                de = o(946942),
                ue = o.n(de);

            function pe(e) {
                const {
                    title: t,
                    onClick: o,
                    className: n
                } = e;
                return (0, i.jsx)(he.ToolWidgetIconButton, {
                    className: n,
                    icon: ue(),
                    tag: "button",
                    title: t,
                    "aria-label": t,
                    onClick: function() {
                        (0, ce.trackEvent)("GUI", "Context action on drawings", "Settings"), o()
                    },
                    "data-name": "settings"
                })
            }
            var me = o(697526);
            const ge = "button-SQkPoFIC";

            function _e(e) {
                const {
                    className: t,
                    ...o
                } = e;
                return (0, i.jsx)(me.ToolButton, {
                    tag: "button",
                    className: v()(t, ge),
                    tooltipPosition: "horizontal",
                    ...o
                })
            }
            var ve = o(618939),
                be = o.n(ve),
                fe = o(192132),
                Ce = o.n(fe);

            function we(e) {
                const {
                    frozen: t,
                    onToggle: n,
                    className: s
                } = e, a = (0, C.useProperty)(t), l = a ? {
                    tooltip: r.t(null, void 0, o(971160)),
                    icon: be()
                } : {
                    tooltip: r.t(null, void 0, o(829307)),
                    icon: Ce()
                };
                return (0, i.jsx)(_e, {
                    className: s,
                    isActive: Boolean(a),
                    onClick: function() {
                        (0, ce.trackEvent)("GUI", "Context action on drawings", "Lock"), n()
                    },
                    "data-name": Boolean(a) ? "unlock" : "lock",
                    ...l
                })
            }
            var xe = o(878540),
                Te = o(476265),
                ye = o.n(Te);

            function Se(e) {
                const {
                    className: t,
                    anchored: n,
                    createAction: s
                } = e, a = (0, C.useProperty)(n), l = (0, xe.usePromise)(s, e => e ? .destroy(), [s, a]);
                return l ? (0, i.jsx)(_e, {
                    className: t,
                    isActive: Boolean(a),
                    tooltip: r.t(null, void 0, o(104056)),
                    icon: ye(),
                    onClick: () => l.execute(),
                    "data-name": "toggle-anchor"
                }) : null
            }
            var Le = o(558979),
                ke = o.n(Le);

            function Ae(e) {
                const {
                    title: t,
                    onClick: o,
                    className: n
                } = e;
                return (0, i.jsx)(he.ToolWidgetIconButton, {
                    className: n,
                    icon: ke(),
                    tag: "button",
                    title: t,
                    "aria-label": t,
                    "data-name": "remove",
                    onClick: function() {
                        (0, ce.trackEvent)("GUI", "Context action on drawings", "Remove"), o()
                    }
                })
            }
            var Ee = o(482514),
                Me = o(617574),
                De = o.n(Me);

            function Pe(e) {
                const {
                    drawingModeOptions: t,
                    onAlign: n,
                    className: s
                } = e, a = (0, Ee.useWatchedValueReadonly)({
                    watchedValue: t.alignTo45Degrees()
                }), l = a ? {
                    tooltip: r.t(null, void 0, o(954208)),
                    icon: De()
                } : {
                    tooltip: r.t(null, void 0, o(336138)),
                    icon: De()
                };
                return (0, i.jsx)(_e, {
                    className: s,
                    isActive: Boolean(a),
                    onClick: function() {
                        (0, ce.trackEvent)("GUI", "Context action on drawings", "Align to 45 degrees");
                        const e = t.alignTo45Degrees().value();
                        t.setAlignTo45Degrees(!e), e || n()
                    },
                    "data-name": Boolean(a) ? "disable-align-to-45-degrees" : "enable-align-to-45-degrees",
                    ...l
                })
            }
            var Be = o(747181),
                Ne = o.n(Be);

            function Ie(e) {
                const {
                    title: t,
                    onClick: o,
                    className: n
                } = e;
                return (0, i.jsx)(he.ToolWidgetIconButton, {
                    className: n,
                    icon: Ne(),
                    tag: "button",
                    title: t,
                    "aria-label": t,
                    "data-name": "cancel-drawing",
                    onClick: function() {
                        (0, ce.trackEvent)("GUI", "Context action on drawings", "Cancel Drawing"), o()
                    }
                })
            }
            var je = o(756067),
                Fe = o(752033),
                Re = o(604146),
                We = o(592467),
                Ve = o.n(We);

            function Oe(e) {
                const {
                    title: t,
                    desktopActions: o,
                    mobileActions: s,
                    isSmallScreen: r,
                    className: a
                } = e, {
                    ActionsTable: l,
                    showMenu: c
                } = ne(), [h, d] = (0, n.useState)([]), u = (0, n.useRef)(null), p = (0, xe.usePromise)(s, void 0, [s]), m = (0, n.useCallback)(async () => {
                    r || d(await o())
                }, [r, o]), g = (0, n.useCallback)(e => {
                    r && null !== p && (window.matchMedia(te.DialogBreakpoints.TabletSmall).matches || !je.isAnyMobile ? c(p, ze(e), {
                        mode: je.isAnyMobile ? Re.ContextMenuMode.Drawer : Re.ContextMenuMode.Menu,
                        "data-name": "more-menu",
                        ...He(e)
                    }, {
                        menuName: "LineToolFloatingToolbarMoreMenu"
                    }, Ue(e)) : d(p))
                }, [r, p, c]);
                return (0, n.useEffect)(() => {
                    h.length && u.current ? .update()
                }, [h]), (0,
                    i.jsx)(f.ToolWidgetMenu, {
                    className: a,
                    ref: u,
                    arrow: !1,
                    onOpen: m,
                    onClick: g,
                    tag: "button",
                    orientation: r ? "none" : "horizontal",
                    title: t,
                    "aria-label": t,
                    content: (0, i.jsx)(b.Icon, {
                        icon: Ve()
                    }),
                    "data-name": "more",
                    menuDataName: "more-menu",
                    noMomentumBasedScroll: !0,
                    closeOnEsc: !0,
                    children: (0, i.jsx)(l, {
                        parentIsOpened: !0,
                        items: h
                    })
                })
            }

            function ze(e) {
                if (!(0, Fe.isKeyboardClick)(e)) return e;
                const {
                    left: t,
                    bottom: o
                } = e.currentTarget.getBoundingClientRect();
                return {
                    clientX: t,
                    clientY: o
                }
            }

            function He(e) {
                return (0, Fe.isKeyboardClick)(e) ? {
                    takeFocus: !0,
                    isKeyboardEvent: !0
                } : {}
            }

            function Ue(e) {
                if (!(0, Fe.isKeyboardClick)(e)) return;
                const t = e.currentTarget;
                return () => {
                    t instanceof HTMLElement && t.isConnected && t.focus({
                        preventScroll: !0
                    })
                }
            }
            var Ze = o(150139),
                Ke = o(79619),
                Ge = o(664935),
                qe = o(206495),
                $e = o.n(qe),
                Xe = o(391585),
                Qe = o.n(Xe),
                Ye = o(968930),
                Je = o.n(Ye),
                et = o(261561),
                tt = o.n(et);

            function ot(e) {
                const {
                    property: t,
                    propertyApplier: s,
                    title: a,
                    undoText: l,
                    isToolbarFixed: c,
                    className: h
                } = e, d = (0, C.useProperty)(t), {
                    ActionsTable: u
                } = ne(), p = (0, n.useMemo)(() => [new Ke.Action({
                    actionId: Ge.ChartActionId.ChartLineToolToolbarChangeLineStyleToSolid,
                    options: {
                        icon: $e(),
                        label: r.t(null, void 0, o(527912)),
                        active: Ze.LineStyle.Solid === d,
                        onExecute: () => s.setProperty(t, Ze.LineStyle.Solid, l)
                    }
                }), new Ke.Action({
                    actionId: Ge.ChartActionId.ChartLineToolToolbarChangeLineStyleToDashed,
                    options: {
                        icon: Qe(),
                        label: r.t(null, void 0, o(898847)),
                        active: Ze.LineStyle.Dashed === d,
                        onExecute: () => s.setProperty(t, Ze.LineStyle.Dashed, l)
                    }
                }), new Ke.Action({
                    actionId: Ge.ChartActionId.ChartLineToolToolbarChangeLineStyleToDotted,
                    options: {
                        icon: Je(),
                        label: r.t(null, void 0, o(533987)),
                        active: Ze.LineStyle.Dotted === d,
                        onExecute: () => s.setProperty(t, Ze.LineStyle.Dotted, l)
                    }
                })], [s, t, d]);
                return (0, i.jsx)(f.ToolWidgetMenu, {
                    className: h,
                    arrow: !1,
                    content: (0, i.jsx)(b.Icon, {
                        icon: it(d)
                    }),
                    tag: "button",
                    title: a,
                    "aria-label": a,
                    "data-name": e["data-name"],
                    menuDataName: `${e["data-name"]}-menu`,
                    verticalDropDirection: c ? T.VerticalDropDirection.FromBottomToTop : void 0,
                    horizontalDropDirection: c ? T.HorizontalDropDirection.FromRightToLeft : void 0,
                    horizontalAttachEdge: c ? T.HorizontalAttachEdge.Right : void 0,
                    verticalAttachEdge: c ? T.VerticalAttachEdge.Top : void 0,
                    children: (0, i.jsx)(u, {
                        items: p
                    })
                })
            }

            function it(e) {
                switch (e) {
                    case Ze.LineStyle.Solid:
                        return $e();
                    case Ze.LineStyle.Dashed:
                        return Qe();
                    case Ze.LineStyle.Dotted:
                        return Je();
                    case "mixed":
                        return tt();
                    default:
                        return ""
                }
            }
            const nt = [8, 10, 11, 12, 14, 16, 18, 20, 22, 24, 28, 32, 40];

            function st(e) {
                const {
                    property: t,
                    propertyApplier: o,
                    title: n,
                    undoText: s,
                    isToolbarFixed: r,
                    className: a
                } = e, l = (0, C.useProperty)(t), {
                    ActionsTable: c
                } = ne(), h = nt.map(e => new Ke.Action({
                    actionId: Ge.ChartActionId.ChartLineToolToolbarChangeFontSizeProperty,
                    options: {
                        label: e.toString(),
                        onExecute: () => o.setProperty(t, e, s),
                        active: e === l
                    }
                }));
                return (0, i.jsx)(f.ToolWidgetMenu, {
                    arrow: !1,
                    content: l,
                    className: a,
                    tag: "button",
                    title: n,
                    "aria-label": n,
                    verticalDropDirection: r ? T.VerticalDropDirection.FromBottomToTop : void 0,
                    horizontalDropDirection: r ? T.HorizontalDropDirection.FromRightToLeft : void 0,
                    horizontalAttachEdge: r ? T.HorizontalAttachEdge.Right : void 0,
                    verticalAttachEdge: r ? T.VerticalAttachEdge.Top : void 0,
                    "data-name": e["data-name"],
                    menuDataName: `${e["data-name"]}-menu`,
                    children: (0, i.jsx)(c, {
                        items: h
                    })
                })
            }
            var rt = o(414218),
                at = o(829512),
                lt = o(235976),
                ct = o(866095),
                ht = o(312306),
                dt = o.n(ht),
                ut = o(369924),
                pt = o.n(ut);

            function mt(e) {
                const {
                    className: t,
                    onAddAlert: n,
                    onEditAlert: s
                } = e, a = (0, Ee.useWatchedValueReadonly)({
                    watchedValue: e.hasAlert
                }), l = (0, Ee.useWatchedValueReadonly)({
                    watchedValue: e.alertStatus
                });
                if (!(0, Ee.useWatchedValueReadonly)({
                        watchedValue: e.alertCreationAvailable
                    }) && !a) return null;
                const c = a && l !== ct.AlertStatus.Idle ? {
                    tooltip: r.t(null, void 0, o(908030)),
                    icon: pt(),
                    onClick: s,
                    "data-name": "edit-alert"
                } : {
                    tooltip: r.t(null, void 0, o(628919)),
                    icon: dt(),
                    onClick: n,
                    "data-name": "add-alert"
                };
                return (0, i.jsx)(_e, {
                    className: t,
                    isActive: a,
                    ...c
                })
            }
            var gt = o(532234),
                _t = o(644996),
                vt = o(380133),
                bt = o(3835),
                ft = o(153855),
                Ct = o(613923),
                wt = o(40323),
                xt = o(970049),
                Tt = o(901159),
                yt = o.n(Tt);

            function St(e) {
                const {
                    model: t,
                    onRestore: s,
                    onSave: l,
                    isDrawingFinished: c,
                    isToolbarFixed: h,
                    className: d,
                    ...u
                } = e, {
                    ActionsTable: p
                } = ne(), [m, g] = (0, n.useState)(!1), [_, v] = (0, n.useState)(null), C = (0, n.useRef)(null), w = r.t(null, void 0, o(940531));
                (0, n.useEffect)(() => {
                    C.current ? .update()
                }, [m]);
                const x = (0, n.useMemo)(() => {
                        if (l) return () => {
                            t.showSaveDialog(e => {
                                t.saveTemplate(e, JSON.stringify(l()))
                            })
                        }
                    }, [t, l]),
                    y = (0, n.useMemo)(() => {
                        const e = [];
                        return c && x && e.push(new Ke.Action({
                            actionId: Ge.ChartActionId.ChartLineToolTemplatesSaveAs,
                            options: {
                                label: (0, xt.appendEllipsis)(r.t(null, void 0, o(391937))),
                                onExecute: x
                            }
                        })), e.push(new Ke.Action({
                            actionId: Ge.ChartActionId.ChartLineToolTemplatesApplyDefaults,
                            options: {
                                label: r.t(null, void 0, o(53918)),
                                onExecute: s
                            }
                        })), m ? e.push(new Ke.Loader(Ge.ChartActionId.ChartLineToolTemplatesApply)) : !m && _ ? .length && (e.push(new Ke.Separator), e.push(..._.map(e => new Ke.Action({
                            actionId: Ge.ChartActionId.ChartLineToolTemplatesApply,
                            options: {
                                label: e,
                                onExecute: () => function(e) {
                                    void 0 !== e && t.loadTemplate(e)
                                }(e),
                                showToolboxOnHover: !0,
                                onDelete: () => t.deleteAction(e)
                            }
                        })))), e
                    }, [x, s, _, t, c, m]);
                return (0, i.jsx)(f.ToolWidgetMenu, {
                    tag: "button",
                    title: w,
                    "aria-label": w,
                    content: (0, i.jsx)(b.Icon, {
                        icon: yt()
                    }),
                    onOpen: (0, a.isFeaturesetEnabled)("drawing_templates") ? function() {
                        g(!0), t.templatesLoaded().then(() => {
                            const e = t.getData();
                            void 0 !== e && (v(e), g(!1))
                        }), (0, ce.trackEvent)("GUI", "Context action on drawings", "Templates")
                    } : void 0,
                    arrow: !1,
                    className: d,
                    "data-name": "templates",
                    menuDataName: "templates-menu",
                    verticalDropDirection: h ? T.VerticalDropDirection.FromBottomToTop : void 0,
                    horizontalDropDirection: h ? T.HorizontalDropDirection.FromLeftToRight : void 0,
                    horizontalAttachEdge: h ? T.HorizontalAttachEdge.Left : void 0,
                    verticalAttachEdge: h ? T.VerticalAttachEdge.Top : void 0,
                    ref: C,
                    ...u,
                    children: (0, i.jsx)(p, {
                        items: y
                    })
                })
            }
            var Lt = o(447293),
                kt = o(903985),
                At = o.n(kt);

            function Et(e) {
                const {
                    title: t,
                    className: o,
                    createOrder: n
                } = e;
                return (0, i.jsx)(he.ToolWidgetIconButton, {
                    className: o,
                    icon: At(),
                    tag: "button",
                    title: t,
                    "aria-label": t,
                    "data-name": "createLimitOrder",
                    onClick: async function() {
                        (0, ce.trackEvent)("GUI", "Context action on drawings", "Create limit order"), await n()
                    }
                })
            }
            var Mt = o(329178),
                Dt = o(739643),
                Pt = o(942830),
                Bt = o(150487),
                Nt = o(9301),
                It = o.n(Nt);
            const jt = {
                    item: "item-Pm_WPzWo",
                    buttonWrap: "buttonWrap-Pm_WPzWo",
                    small: "small-Pm_WPzWo",
                    buttonLabel: "buttonLabel-Pm_WPzWo"
                },
                Ft = (0, x.mergeThemes)(w.DEFAULT_POPUP_MENU_ITEM_THEME, jt),
                Rt = [8, 12, 20, 32, 48, 64, 80, 96];

            function Wt(e) {
                const {
                    multipleProperty: t,
                    title: o,
                    undoText: n,
                    propertyApplier: s,
                    isToolbarFixed: r,
                    className: a,
                    isSmallScreen: l
                } = e, c = (0, C.useProperty)((0, d.ensureDefined)(t));
                return (0, i.jsx)(f.ToolWidgetMenu, {
                    className: a,
                    arrow: !1,
                    tag: "button",
                    title: o,
                    "aria-label": o,
                    "data-name": e["data-name"],
                    menuDataName: `${e["data-name"]}-menu`,
                    verticalDropDirection: r ? T.VerticalDropDirection.FromBottomToTop : void 0,
                    horizontalDropDirection: r ? T.HorizontalDropDirection.FromRightToLeft : void 0,
                    horizontalAttachEdge: r ? T.HorizontalAttachEdge.Right : void 0,
                    verticalAttachEdge: r ? T.VerticalAttachEdge.Top : void 0,
                    content: (0, i.jsxs)("div", {
                        className: v()(jt.buttonWrap, l && jt.small),
                        children: [(0, i.jsx)(b.Icon, {
                            icon: It()
                        }), !l && "mixed" !== c && (0, i.jsx)("div", {
                            className: jt.buttonLabel,
                            children: `${c}px`
                        })]
                    }),
                    children: Rt.map(e => (0, i.jsx)(w.PopupMenuItem, {
                        theme: Ft,
                        label: `${e}px`,
                        isActive: e === c,
                        onClick: h,
                        onClickArg: e
                    }, e))
                });

                function h(e) {
                    e && t && (s.beginUndoMacro(n), t.setValue(e, void 0, {
                        applyValue: (e, t) => {
                            s.setProperty(e, t, n)
                        }
                    }), s.endUndoMacro())
                }
            }

            function Vt(e) {
                const {
                    className: t,
                    actionId: o,
                    createAction: n
                } = e, s = (0, xe.usePromise)(n, e => e ? .destroy(), [n]);
                if (!s) return null;
                const {
                    label: r,
                    icon: a
                } = s.options();
                return (0, i.jsx)(_e, {
                    className: t,
                    tooltip: r,
                    icon: a,
                    onClick: () => s.execute(),
                    "data-name": `toggle-insert-cells-button-${o}`
                })
            }
            var Ot = o(375349),
                zt = o(284352),
                Ht = o(700732),
                Ut = o(341960),
                Zt = o(853844);
            async function Kt(e, t) {
                if (0 === t.length) return [];
                const {
                    createVisualOrderAction: i,
                    createChangeIntervalsVisibilitiesAction: n,
                    createActionToggleVisibilityDataSources: s,
                    createSyncDrawingActions: a
                } = await (0, Zt.actionsProviderModule)(), l = e.model(), c = t.filter(e => null !== l.paneForSource(e));
                if (0 === c.length) return [];
                const h = [i(e, c), n(e, c)],
                    d = function(e, t) {
                        const i = [],
                            n = Ot.isMacKeyboard ? " +" : "",
                            s = t.filter(e => e.cloneable());
                        s.length > 0 && i.push(new Ke.Action({
                            actionId: Ge.ChartActionId.ChartLineToolClone,
                            options: {
                                name: "clone",
                                icon: o(347973),
                                shortcutHint: Ot.humanReadableModifiers(Ot.Modifiers.Mod) + n + " Drag",
                                label: r.t(null, void 0, o(20582)),
                                onExecute: () => {
                                    e.model().cloneLineTools(s, !1), (0, ce.trackEvent)("GUI", "Context action on drawings", "Clone")
                                }
                            }
                        }));
                        const a = t.filter(e => e.copiable());
                        if (a.length > 0) {
                            const t = {
                                name: "copy",
                                label: r.t(null, void 0, o(129214)),
                                shortcutHint: Ot.humanReadableModifiers(Ot.Modifiers.Mod) + n + " C",
                                onExecute: () => {
                                    e.chartWidgetCollection().clipboard.uiRequestCopy(a)
                                }
                            };
                            i.push(new Ke.Action({
                                actionId: Ge.ChartActionId.ChartClipboardCopyLineTools,
                                options: t,
                                id: Ut.ActionUniqueId.Copy
                            }))
                        }
                        return i
                    }(e, c);
                if (d.length && h.push(new Ke.Separator, ...d), c.some(e => e.isSynchronizable())) {
                    const t = a(e, c);
                    t.length && h.push(new Ke.Separator, ...t)
                }
                if (1 === c.length && c[0].additionalActions) {
                    const t = await c[0].additionalActions(e.model(), Ht.ContextMenuOrigin.FloatingToolbarButton);
                    t.actions.length && (h.push(new Ke.Separator),
                        h.push(...t.actions))
                }
                return h.push(new Ke.Separator, s(e, c)), h
            }
            async function Gt(e, t, o, i) {
                const {
                    ActionsProvider: n
                } = await (0, Zt.actionsProviderModule)();
                return new n(e, t, void 0, null, e.options().externalServices.workspace).actionForLineTools(o, i)
            }

            function qt(e) {
                if (je.touch && !window.matchMedia("(pointer:fine)").matches) {
                    const t = e.filter(e => e.id !== Ut.ActionUniqueId.Copy);
                    if (t.length === e.length) return t;
                    const o = [];
                    return t.forEach(e => {
                        (e.type !== zt.MenuItemType.Separator || o.length > 0 && o[o.length - 1].type !== zt.MenuItemType.Separator) && o.push(e)
                    }), o
                }
                return e
            }
            var $t = o(821099),
                Xt = o.n($t),
                Qt = o(964129),
                Yt = o.n(Qt),
                Jt = o(594694),
                eo = o.n(Jt);
            const to = !(0, a.isFeaturesetEnabled)("widget") || window.is_authenticated,
                oo = (0, ft.isFeatureEnabled)("enable_step_by_step_hints_for_drawings"),
                io = new l.TranslatedString("change line tool(s) font size", r.t(null, void 0, o(669449))),
                no = new l.TranslatedString("change line tool(s) line style", r.t(null, void 0, o(668608))),
                so = new l.TranslatedString("change line tool(s) line width", r.t(null, void 0, o(613453))),
                ro = new l.TranslatedString("change line tool(s) color", r.t(null, void 0, o(440383))),
                ao = new l.TranslatedString("change line tool(s) background color", r.t(null, void 0, o(342149))),
                lo = new l.TranslatedString("change line tool(s) text color", r.t(null, void 0, o(922400))),
                co = new l.TranslatedString("line tool(s) line style", r.t(null, {
                    context: "line tool property name"
                }, o(372125))),
                ho = r.t(null, void 0, o(730586)),
                uo = r.t(null, void 0, o(53831)),
                po = r.t(null, void 0, o(91126)),
                mo = r.t(null, void 0, o(743563)),
                go = r.t(null, void 0, o(394947)),
                _o = r.t(null, void 0, o(931992)),
                vo = r.t(null, void 0, o(195484)),
                bo = r.t(null, void 0, o(599384)),
                fo = r.t(null, void 0, o(248310)),
                Co = r.t(null, void 0, o(259877)),
                wo = r.t(null, void 0, o(130548)),
                xo = r.t(null, void 0, o(100318)),
                To = r.t(null, void 0, o(921666)),
                yo = r.t(null, void 0, o(577717)),
                So = r.t(null, void 0, o(180216)),
                Lo = r.t(null, void 0, o(626594)),
                ko = r.t(null, void 0, o(593669)),
                Ao = r.t(null, void 0, o(530008)),
                Eo = r.t(null, void 0, o(548393)),
                Mo = r.t(null, void 0, o(735584)),
                Do = (0, u.getLogger)("Chart.LineToolPropertiesWidget"),
                Po = je.isAnyMobile || je.isIPad;
            class Bo {
                destroy() {
                    this._selectedLineTool.destroy(), this._isToolMovingOrEditingNow.destroy(), this._isToolCreatingNow.destroy(), this._selectedLineDataSourcesSourcesSpawn.destroy()
                }
                async refresh() {
                    await this._onSourceChanged()
                }
                hide() {
                    this._propertiesVisible = !1, this._toolbarVisible = !1, this._updateVisibility()
                }
                _createWidthsButton(e, t) {
                    if (this._lineWidthsProperty && (this._lineWidthsProperty.destroy(), this._lineWidthsProperty = null), this._lineWidthsProperty = this._createProperty(e, t, "linesWidths", so), !this._lineWidthsProperty) return !0;
                    let o = bo;
                    if (t) {
                        1 !== this._selectedLineDataSources().filter(e => e.properties().linesWidths).length && (o = fo)
                    }
                    return this._addPropertyButton(le(F, {
                        title: o,
                        property: this._lineWidthsProperty,
                        multipleProperty: this._lineWidthsProperty,
                        propertyApplier: this._propertyApplierImpl(),
                        "data-name": "line-tool-width",
                        undoText: so
                    })), !0
                }
                _createColorsButton(e, t) {
                    return this._lineColorsProperty && (this._lineColorsProperty.destroy(), this._lineColorsProperty = null),
                        this._lineColorsProperty = this._createProperty(e, t, "linesColors", ro), !this._lineColorsProperty || (this._addPropertyButton(le($, {
                            icon: Xt(),
                            title: Co,
                            property: this._lineColorsProperty,
                            propertyApplier: this._propertyApplierImpl(),
                            "data-name": "line-tool-color",
                            undoText: ro
                        })), !0)
                }
                _createBackgroundsButton(e, t) {
                    return this._backgroundsProperty && (this._backgroundsProperty.destroy(), this._backgroundsProperty = null), this._backgroundsProperty = this._createProperty(e, t, "backgroundsColors", ao), !this._backgroundsProperty || (this._addPropertyButton(le($, {
                        icon: Yt(),
                        title: wo,
                        property: this._backgroundsProperty,
                        propertyApplier: this._propertyApplierImpl(),
                        "data-name": "background-color",
                        undoText: ao
                    })), !0)
                }
                _createTextColorsButton(e, t) {
                    return this._textColorsProperty && (this._textColorsProperty.destroy(), this._textColorsProperty = null), this._textColorsProperty = this._createProperty(e, t, "textsColors", lo), !this._textColorsProperty || (this._addPropertyButton(le($, {
                        icon: eo(),
                        title: xo,
                        property: this._textColorsProperty,
                        propertyApplier: this._propertyApplierImpl(),
                        "data-name": "text-color",
                        undoText: lo
                    })), !0)
                }
                _createLineStyleButton(e, t) {
                    const o = this._selectedLineDataSources();
                    if (!o.length) return !1;
                    let i, n = this._propertyApplierImpl();
                    if (1 === o.length) {
                        if (i = o[0].properties().linesStyles || e, !i) return !1
                    } else {
                        const e = o.map(e => e.properties().linestyle || e.properties().lineStyle || e.properties().linesStyles).filter(h.notUndefined);
                        if (!e.length) return !1;
                        i = new m.CollectiblePropertyUndoWrapper(new g.LineToolCollectedProperty(e), co, this._propertyApplierImpl()), n = { ...n,
                            setProperty: (e, t) => e.setValue(t)
                        }
                    }
                    return this._addPropertyButton(le(ot, {
                        property: i,
                        title: _o,
                        propertyApplier: n,
                        "data-name": "style",
                        undoText: no
                    })), !0
                }
                _createHighlighterWidthsButton(e, t) {
                    if (this._highlighterWidthsProperty && (this._highlighterWidthsProperty.destroy(), this._highlighterWidthsProperty = null), this._highlighterWidthsProperty = this._createProperty(e, t, "widths", so) || null, !this._highlighterWidthsProperty) return !0;
                    const o = t && 1 !== this._selectedLineDataSources().filter(e => e.properties().widths).length ? fo : bo;
                    return this._addPropertyButton(le(Wt, {
                        title: o,
                        multipleProperty: this._highlighterWidthsProperty,
                        propertyApplier: this._propertyApplierImpl(),
                        "data-name": "highlighter-width",
                        undoText: so
                    })), !0
                }
                _createFontSizeButton(e, t) {
                    const [o] = this._selectedLineDataSources();
                    if (!o) return !1;
                    const i = o.properties().fontsize || e;
                    return this._addPropertyButton(le(st, {
                        property: i,
                        title: vo,
                        propertyApplier: this._propertyApplierImpl(),
                        "data-name": "font-size",
                        undoText: io
                    })), !0
                }
                async _onToolChanged(e, t) {
                    if (this._currentTool = e, await (0, Mt.ensureLineToolLoaded)(e), this._currentTool !== e) return;
                    if (this._isDrawingToolExcludingCustomUrlEventTool(e)) {
                        if (this._isDrawingFinished = !1, to) {
                            const o = t instanceof Lt.DefaultProperty ? t : (0, lt.setNewToolProperties)(e, "LineToolIcon" === e ? p.iconTool.value() : "LineToolEmoji" === e ? p.emojiTool.value() : void 0, this._chartWidgetCollection.activeChartWidget.value().model().model());
                            this._showPropertiesOf(e, o, t instanceof Lt.DefaultProperty), this._showTemplatesOf({
                                tool: e,
                                properties: o
                            }), this._toolbarVisible = !0
                        }
                        return this._createCancelButton(), void this._updateVisibility()
                    }
                    const o = this._selectedLineDataSources();
                    o.length ? (o.length > 1 && (this._isDrawingFinished = !0), await this._onSourceChanged(o)) : this.hide()
                }
                async _onSourceChanged(e = this._selectedLineDataSources()) {
                    try {
                        if (!e.length) return this._propertiesVisible = !1, this._toolbarVisible = !1, void this._clearProperties();
                        const t = e.reduce((e, t) => e.add(t.toolname), new Set);
                        if (await Promise.all([...t].map(async e => (0, Mt.ensureLineToolLoaded)(e))), e !== this._selectedLineDataSources()) return;
                        const o = this._activeChartWidget().model().lineBeingCreated();
                        if (null !== o && !(0, Dt.isLineDrawnWithPressedButton)(o.toolname) && e.includes(o) ? this._isDrawingFinished = !1 : e.length > 1 && (this._isDrawingFinished = !0), this._createActionCommonButtons(), this._createCommonButtons(), this._createCancelButton(), 1 === t.size ? this._showTemplatesOf({
                                sources: e
                            }) : this._templatesButton && this._clearTemplatesButton(), 1 === e.length) {
                            const [t] = e;
                            t.isAvailableInFloatingWidget() && this._activeChartWidget().model().model().dataSourceForId(t.id()) && (t.userEditEnabled() && ((0, Dt.isLineDrawnWithPressedButton)(t.toolname) || null === o) && (this._isDrawingFinished = !0), this._showPropertiesOf(t.toolname, t.properties(), !0), this._toolbarVisible = !0)
                        } else this._clearProperties(), this._createWidthsButton(void 0, !0), this._createHighlighterWidthsButton(void 0, !0), this._createLineStyleButton(void 0, !0), this._createColorsButton(void 0, !0), this._createBackgroundsButton(void 0, !0), this._createTextColorsButton(void 0, !0), this._propertiesVisible = !0
                    } finally {
                        this._updateVisibility()
                    }
                }
                _propertyApplierImpl() {
                    return this._propertyApplier || (this._propertyApplier = new Bt.PropertyApplierWithoutSavingChart(() => this._activeChartWidget().model())), this._propertyApplier
                }
                _clearProperties() {
                    this._clearPropertyButtons(), this._lineWidthsProperty && (this._lineWidthsProperty.destroy(), this._lineWidthsProperty = null), this._lineColorsProperty && (this._lineColorsProperty.destroy(), this._lineColorsProperty = null), this._textColorsProperty && (this._textColorsProperty.destroy(), this._textColorsProperty = null), this._backgroundsProperty && (this._backgroundsProperty.destroy(), this._backgroundsProperty = null), this._highlighterWidthsProperty && (this._highlighterWidthsProperty.destroy(), this._highlighterWidthsProperty = null)
                }
                _addPropertyButton(e) {
                    this._propertyButtons.push(e), this._renderFloatingToolbar()
                }
                _addCommonButton(e) {
                    this._commonButtons.push(e), this._renderFloatingToolbar()
                }
                _addActionCommonButton(e) {
                    this._actionCommonButtons.push(e), this._renderFloatingToolbar()
                }
                _addCancelButton(e) {
                    this._cancelButton = e, this._renderFloatingToolbar()
                }
                _addTemplatesButton(e) {
                    this._templatesButton = e
                }
                _renderFloatingToolbar() {
                    null !== this._floatingContainer && this._activeChartWidget() && this._activeChartWidget().hasModel() && (s.render((0, i.jsx)(re, {
                        templateButton: this._templatesButton,
                        cancelButton: this._cancelButton,
                        propertyButtons: this._propertyButtons,
                        commonButtons: this._commonButtons,
                        actionButtons: this._actionCommonButtons,
                        isDrawingFinished: this._isDrawingFinished,
                        hasSelection: this._activeChartWidget().model().selection().dataSources().length > 0,
                        menus: this._menus
                    }), this._floatingContainer), this._floatingToolbarRendered = !0)
                }
                _unmountFloatingToolbar() {
                    null !== this._floatingContainer && (s.unmountComponentAtNode(this._floatingContainer), this._floatingToolbarRendered = !1)
                }
                _clearTemplatesButton() {
                    this._templatesButton = null
                }
                _clearPropertyButtons() {
                    this._propertyButtons = []
                }
                _clearCommonButtons() {
                    this._commonButtons = []
                }
                _clearActionCommonButtons() {
                    this._actionCommonButtons = []
                }
                _clearCancelButtons() {
                    this._cancelButton = null
                }
                _isToolbarRendered() {
                    return this._floatingToolbarRendered
                }
                _createSettingsButton() {
                    const e = this._activeChartWidget();
                    this._addCommonButton(le(pe, {
                        title: ho,
                        onClick: async () => {
                            const t = e.model().selection().lineDataSources();
                            1 === t.length ? await e.showChartPropertiesForSource(t[0], void 0, {
                                onWidget: e.onWidget()
                            }) : t.length > 1 && await e.showChartPropertiesForSources({
                                sources: t
                            })
                        }
                    }))
                }
                _createLockButton() {
                    const e = this._activeChartWidget(),
                        [t] = e.model().selection().lineDataSources();
                    t && this._addCommonButton(le(we, {
                        title: "Lock",
                        frozen: t.properties().frozen,
                        onToggle: () => e.toggleLockSelectedObject()
                    }))
                }
                _createAnchorButton() {
                    const e = this._activeChartWidget(),
                        t = e.model().selection().lineDataSources(),
                        i = t.find(e => e.anchorable());
                    this._addCommonButton(le(Se, {
                        title: r.t(null, void 0, o(620534)),
                        anchored: i ? .properties().anchored ? ? new X.Property(!1),
                        createAction: () => Gt(e, this._actionsProviderServices, t, Ge.ChartActionId.ChartSelectedObjectToggleAnchored)
                    }))
                }
                _createAlignTo45DegreesButton() {
                    if (!je.isAnyMobile) return;
                    const e = this._activeChartWidget(),
                        [t] = e.model().selection().lineDataSources();
                    t && t.snapTo45DegreesAvailable() && this._addCommonButton(le(Pe, {
                        title: uo,
                        drawingModeOptions: this._drawingModeOptions,
                        onAlign: () => e.model().alignToolTo45Degrees(t, (0, d.ensureNotNull)(t.ownerSource()))
                    }, !0))
                }
                _createRemoveButton() {
                    if (Po && null !== this._currentTool && (0, Dt.isLineDrawnWithPressedButton)(this._currentTool)) return;
                    const e = this._activeChartWidget();
                    this._addCommonButton(le(Ae, {
                        title: po,
                        onClick: () => e.removeSelectedSources()
                    }, !0))
                }
                _createCancelButton() {
                    if (null !== this._cancelButton && this._clearCancelButtons(), !Po || null === this._currentTool) return;
                    if (!(0, Dt.isLineDrawnWithPressedButton)(this._currentTool)) return;
                    const e = this._activeChartWidget();
                    this._addCancelButton(le(Ie, {
                        title: mo,
                        onClick: () => e.resetDrawingState()
                    }, !0))
                }
                _createDotsButton() {
                    const e = this._activeChartWidget(),
                        t = e.model().selection().lineDataSources();
                    this._addCommonButton(le(Oe, {
                        title: go,
                        desktopActions: async () => qt(await Kt(e, t)),
                        mobileActions: async () => qt(await async function(e, t, o) {
                            const {
                                ActionsProvider: i
                            } = await (0, Zt.actionsProviderModule)(), n = new i(e, t, void 0, null, e.options().externalServices.workspace), s = o[0], r = s && e.model().paneForSource(s);
                            return r ? n.contextMenuActionsForSources(o, r) : []
                        }(e, this._actionsProviderServices, t))
                    }, !0))
                }
                _createAlertButton() {
                    if (this._selectedLineDataSources().length > 1) return;
                    const [e] = this._selectedLineDataSources(), t = this._activeChartWidget(), i = Ct.Interval.isTicks(t.resolutionWV().value());
                    if (!e || !(0,
                            Pt.isDataSource)(e) || !e.canHasAlert() || i) return;
                    const n = e.ownerSource();
                    if (!n ? .alertCreationAvailable().value()) return;
                    const s = this._alertEditorService;
                    s ? this._addCommonButton(le(mt, {
                        title: r.t(null, void 0, o(161735)),
                        hasAlert: e.hasAlert(),
                        alertStatus: e.alertStatus(),
                        alertCreationAvailable: e.alertCreationAvailable(),
                        onAddAlert: () => this._addAlert(t, s, e),
                        onEditAlert: () => this._editAlert(e)
                    })) : Do.logError("AlertEditorService is not available")
                }
                _createCreateOrderAction() {
                    const [e] = this._selectedLineDataSources();
                    if (!e.getOrderTemplate()) return;
                    const t = this._activeChartWidget();
                    this._addCommonButton(le(Et, {
                        title: r.t(null, {
                            context: "Create order from risk reward line tool"
                        }, o(59056)),
                        createOrder: () => {
                            const [e] = t.model().model().selection().lineDataSources();
                            return async function(e, t, o) {
                                const {
                                    createCreateOrderAction: i
                                } = await (0, Zt.actionsProviderModule)(), n = await i(e, o, t.trading);
                                n ? .execute()
                            }(t, this._actionsProviderServices, e)
                        }
                    }))
                }
                _createSourceActions() {
                    (0, a.isFeaturesetEnabled)("alerts") && this._createAlertButton(), this._createLockButton(), this._createAnchorButton()
                }
                _createActionCommonButtons() {
                    this._actionCommonButtons.length && this._clearActionCommonButtons(), this._addActionCommonButton(this._createActionCommonButton(Ge.ChartActionId.ChartSelectedObjectInsertColumnTable)), this._addActionCommonButton(this._createActionCommonButton(Ge.ChartActionId.ChartSelectedObjectInsertRowTable))
                }
                _createCommonButtons() {
                    this._commonButtons.length && this._clearCommonButtons(), this._createCreateOrderAction(), (0, a.isFeaturesetEnabled)("property_pages") && this._createSettingsButton(), this._createSourceActions(), this._createAlignTo45DegreesButton(), this._createRemoveButton(), this._createDotsButton()
                }
                _prepareProperties(e) {
                    const t = this._selectedLineDataSources().filter(t => t.properties()[e]);
                    if (!(t.filter(t => t.properties()[e].visible()).length < 1)) return t.map(t => t.properties()[e]).filter(h.notNull)
                }
                _createProperty(e, t, o, i) {
                    if (t) {
                        const e = this._prepareProperties(o);
                        return e ? this._isWidthProperty(e[0]) ? new Q(new g.MultipleLineWidthsProperty(e), this._propertyApplierImpl(), i) : new Y.CollectibleColorPropertyUndoWrapper(new g.MultipleLineColorsProperty(e), this._propertyApplierImpl(), i) : null
                    }
                    return e && e.visible() ? this._isWidthProperty(e) ? new g.MultipleLineWidthsProperty([e]) : new Y.CollectibleColorPropertyDirectWrapper(new g.MultipleLineColorsProperty([e])) : null
                }
                _shouldShowBackgroundProperty(e) {
                    return !e || !e.fillBackground || !!e.fillBackground.value()
                }
                _isDrawingToolExcludingCustomUrlEventTool(e) {
                    return Boolean(e ? .toLowerCase().includes("linetool")) && "LineToolTweet" !== e && "LineToolIdea" !== e && "LineToolImage" !== e
                }
                _updateVisibility() {
                    if (!this._canShowFloatingToolbars) return this._updateVisibilityTimeout && clearTimeout(this._updateVisibilityTimeout), void this._floatingToolbar.hide();
                    (this._isDrawingFinished || !(!to || oo && je.isAnyMobile)) && (this._toolbarVisible || this._propertiesVisible) ? this._show(): this._hide()
                }
                _show() {
                    this._updateVisibilityTimeout && clearTimeout(this._updateVisibilityTimeout), this._updateVisibilityTimeout = setTimeout(() => {
                        this._renderFloatingToolbar(),
                            this._floatingToolbar.show(), this._floatingToolbar.checkPosition()
                    }, 0)
                }
                _hide() {
                    this._updateVisibilityTimeout && clearTimeout(this._updateVisibilityTimeout), this._updateVisibilityTimeout = setTimeout(() => {
                        (0, lt.unsetNewToolProperties)(!0), this._floatingToolbar.hide(!0), this._isToolbarRendered() && this._unmountFloatingToolbar(), this._clearProperties(), this._clearCommonButtons(), this._clearActionCommonButtons(), this._clearCancelButtons(), this._clearTemplatesButton(), this._templatesList = void 0
                    }, 0), delete this._propertyApplier
                }
                _createActionCommonButton(e) {
                    const t = this._activeChartWidget();
                    return le(Vt, {
                        actionId: e,
                        createAction: () => Gt(t, this._actionsProviderServices, t.model().selection().lineDataSources(), e)
                    })
                }
                _addAlert(e, t, o) {
                    const i = e.model().model(),
                        n = gt.Alerts.Method.LinetoolToolbar,
                        s = gt.Alerts.Source.Chart;
                    t.trackAlertCreationAttempt(i.mainSeries().symbol(), n, s), (0, _t.runOrSignInWithWall)(bt.REGWALL_ALERT, () => {
                        t.invokeAlertEditor({
                            dataSourceHub: i,
                            drawing: o,
                            actionSource: "linetool_toolbar_add_alert",
                            method: n,
                            source: s,
                            onCreateSuccess: () => this._onAlertCreated(e)
                        })
                    }, {
                        source: "Alert add from line properties"
                    })
                }
                _onAlertCreated(e) {
                    const t = e.getSaveChartService();
                    if (!t) return;
                    null === this._chartWidgetCollection.metaInfo.id.value() && t.saveChartOrShowTitleDialog()
                }
                _editAlert(e) {
                    (0, vt.runOrSignIn)(() => {
                        e.editAlert("linetool_toolbar_edit_alert")
                    }, {
                        source: "Alert edit from line properties"
                    })
                }
                _activeChartWidget() {
                    return this._chartWidgetCollection.activeChartWidget.value()
                }
                _selectedLineDataSources() {
                    return this._selectedLineDataSourcesSourcesSpawn.value()
                }
                _showTemplatesOf(e) {
                    if (this._templatesButton && this._clearTemplatesButton(), !to) return;
                    const t = "sources" in e;
                    if (t && !e.sources.length) return;
                    const o = t ? e.sources[0].toolname : e.tool;
                    let i;
                    if (this._templatesList = new wt.LinetoolTemplatesList(o, async i => {
                            this._activeChartWidget().model().applyLineToolsTemplate({ ...e,
                                data: i
                            }), t ? await this._onSourceChanged(e.sources) : await this._onToolChanged(o, e.properties)
                        }, this._actionsProviderServices.saveLoad.backend), t && 1 === e.sources.length) {
                        const {
                            sources: [t]
                        } = e;
                        i = () => t.template()
                    }
                    this._addTemplatesButton({
                        component: St,
                        props: {
                            key: "Templates",
                            model: this._templatesList,
                            onSave: (0, a.isFeaturesetEnabled)("drawing_templates") ? i : void 0,
                            onRestore: async () => {
                                t ? this._activeChartWidget().model().restoreLineToolsFactoryDefaults(e.sources) : e.properties.restoreFactoryDefaults(), await this.refresh()
                            }
                        }
                    })
                }
                _showPropertiesOf(e, t, o) {
                    this._toolExceptionCases || (this._toolExceptionCases = this._createToolExceptionCases());
                    const i = this._toolExceptionCases[e] || this._getPossibleProperty(t);
                    if (this._clearProperties(), this._propertiesVisible = !1, i.length)
                        for (let e = 0; e < i.length; e++) {
                            const n = i[e];
                            let s = t;
                            const r = n.name.split(".");
                            for (let e = 0; e < r.length; ++e) s = s && s.child(r[e]);
                            const a = n.showIf;
                            if (void 0 === a || a(t)) {
                                if ("factory" in n && n.factory.call(this, s, o)) continue;
                                if (!s) continue;
                                const e = n;
                                this._propertiesVisible = !0, this._addPropertyButton(le($, {
                                    icon: e.icon,
                                    title: e.title,
                                    "data-name": e["data-name"],
                                    property: s,
                                    propertyApplier: this._propertyApplierImpl(),
                                    undoText: e.undoText
                                }))
                            }
                        }
                }
                _getPossibleProperty(e) {
                    const t = [],
                        o = this._defaultToolProperties();
                    for (let i = 0; i < o.length; i++) {
                        const n = o[i];
                        n.name in e && t.push(n)
                    }
                    return t
                }
                _defaultToolProperties() {
                    return [this._defaultLinesColorProperty(), {
                        name: "backgroundsColors",
                        showIf: this._shouldShowBackgroundProperty,
                        factory: this._createBackgroundsButton
                    }, {
                        name: "textsColors",
                        factory: this._createTextColorsButton
                    }, {
                        name: "linesWidths",
                        factory: this._createWidthsButton
                    }, {
                        name: "linesStyles",
                        factory: this._createLineStyleButton
                    }]
                }
                _defaultLinesColorProperty() {
                    return {
                        name: "linesColors",
                        factory: this._createColorsButton
                    }
                }
                _createToolExceptionCases() {
                    return {
                        LineToolBrush: this._brushPropertiesExceptionCase(),
                        LineToolBezierQuadro: this._bezierPropertiesExceptionCases(),
                        LineToolBezierCubic: this._bezierPropertiesExceptionCases(),
                        LineToolText: this._textPropertiesExceptionCases(),
                        LineToolTextAbsolute: this._textPropertiesExceptionCases(),
                        LineToolBalloon: this._textPropertiesExceptionCases(),
                        LineToolComment: this._textPropertiesExceptionCases(),
                        LineToolCallout: this._textPropertiesExceptionCases(),
                        LineToolPriceLabel: this._textPropertiesExceptionCases(),
                        LineToolDateRange: this._rangeExceptionCases(),
                        LineToolPriceRange: this._rangeExceptionCases(),
                        LineToolDateAndPriceRange: this._rangeExceptionCases(),
                        LineToolNote: this._notePropertiesExceptionCases(),
                        LineToolNoteAbsolute: this._notePropertiesExceptionCases(),
                        LineToolRiskRewardLong: this._riskPropertiesExceptionCases(),
                        LineToolRiskRewardShort: this._riskPropertiesExceptionCases(),
                        LineToolPath: this._pathExceptionCases(),
                        LineToolRegressionTrend: this._regressionToolExceptionCases(),
                        LineToolBarsPattern: [{
                            name: "color",
                            title: To,
                            icon: Yt(),
                            "data-name": "background-color",
                            undoText: ro
                        }],
                        LineToolProjection: [{
                            name: "color1",
                            title: Eo,
                            icon: Yt(),
                            "data-name": "background-color",
                            undoText: ao
                        }, {
                            name: "color2",
                            title: Mo,
                            icon: Yt(),
                            "data-name": "background-color",
                            undoText: ao
                        }, {
                            name: "linesWidths",
                            factory: this._createWidthsButton
                        }],
                        LineToolSignpost: [{
                            name: "linesColors",
                            factory: this._createBackgroundsButton,
                            showIf: e => e && e.childs().showImage.value()
                        }, {
                            name: "fontSize",
                            factory: this._createFontSizeButton
                        }],
                        LineToolHighlighter: this._highlighterPropertiesExceptionCase()
                    }
                }
                _brushPropertiesExceptionCase() {
                    return [this._defaultLinesColorProperty(), {
                        name: "backgroundsColors",
                        factory: this._createBackgroundsButton
                    }, {
                        name: "linesWidths",
                        factory: this._createWidthsButton
                    }]
                }
                _bezierPropertiesExceptionCases() {
                    return [this._defaultLinesColorProperty(), {
                        name: "backgroundsColors",
                        factory: this._createBackgroundsButton,
                        showIf: this._shouldShowBackgroundProperty
                    }, {
                        name: "linesWidths",
                        factory: this._createWidthsButton
                    }, {
                        name: "linesStyles",
                        factory: this._createLineStyleButton
                    }]
                }
                _textPropertiesExceptionCases() {
                    return [{
                        name: "color",
                        title: yo,
                        icon: eo(),
                        "data-name": "text-color",
                        undoText: lo
                    }, {
                        name: "backgroundColor",
                        title: So,
                        icon: Yt(),
                        "data-name": "background-color",
                        undoText: ao,
                        showIf: this._shouldShowBackgroundProperty
                    }, {
                        name: "fontsize",
                        factory: this._createFontSizeButton
                    }]
                }
                _rangeExceptionCases() {
                    return [{
                        name: "linecolor",
                        icon: Xt(),
                        title: To,
                        "data-name": "line-tool-color",
                        undoText: ro
                    }, {
                        name: "backgroundColor",
                        icon: Yt(),
                        title: So,
                        "data-name": "background-color",
                        undoText: ao,
                        showIf: this._shouldShowBackgroundProperty
                    }, {
                        name: "textsColors",
                        factory: this._createTextColorsButton
                    }, {
                        name: "linesWidths",
                        factory: this._createWidthsButton
                    }]
                }
                _notePropertiesExceptionCases() {
                    return [{
                        name: "markerColor",
                        title: Ao,
                        icon: Xt(),
                        "data-name": "line-tool-color",
                        undoText: ro
                    }, {
                        name: "textColor",
                        title: yo,
                        icon: eo(),
                        "data-name": "text-color",
                        undoText: lo
                    }, {
                        name: "fontSize",
                        factory: this._createFontSizeButton
                    }]
                }
                _riskPropertiesExceptionCases() {
                    return [{
                        name: "textcolor",
                        title: yo,
                        icon: eo(),
                        "data-name": "text-color",
                        undoText: lo
                    }, {
                        name: "profitBackground",
                        title: Lo,
                        icon: Yt(),
                        "data-name": "background-color",
                        undoText: ao
                    }, {
                        name: "stopBackground",
                        title: ko,
                        icon: Yt(),
                        "data-name": "background-color",
                        undoText: ao
                    }]
                }
                _pathExceptionCases() {
                    return [this._defaultLinesColorProperty(), {
                        name: "linesWidths",
                        factory: this._createWidthsButton
                    }, {
                        name: "lineStyle",
                        factory: this._createLineStyleButton
                    }]
                }
                _regressionToolExceptionCases() {
                    return [{
                        name: "linesWidths",
                        factory: this._createWidthsButton
                    }]
                }
                _highlighterPropertiesExceptionCase() {
                    return [this._defaultLinesColorProperty(), {
                        name: "widths",
                        factory: this._createHighlighterWidthsButton
                    }]
                }
                _isWidthProperty(e) {
                    return e instanceof g.LineToolWidthsProperty
                }
                _handleSourceEdit(e) {
                    p.isDirectionalMovementActive.value() || (e ? this._floatingToolbar.hide(!0) : this._floatingToolbarRendered && this._floatingToolbar.show())
                }
                _handleToolCreatingNowChange(e) {
                    e || this._isDrawingFinished || this.refresh()
                }
                constructor(e, t, o, i, n) {
                    this._currentTool = null, this._updateVisibilityTimeout = null, this._lineWidthsProperty = null, this._lineColorsProperty = null, this._textColorsProperty = null, this._backgroundsProperty = null, this._highlighterWidthsProperty = null, this._floatingContainer = null, this._isDrawingFinished = !0, this._floatingToolbarRendered = !1, this._toolbarVisible = !1, this._propertiesVisible = !1, this._canShowFloatingToolbars = !0, this._templatesButton = null, this._cancelButton = null, this._propertyButtons = [], this._commonButtons = [], this._actionCommonButtons = [], this._toolExceptionCases = null, this._layout = null, this._chartWidgetCollection = e, this._actionsProviderServices = t, this._drawingModeOptions = o, this._menus = i, this._alertEditorService = n, this._floatingToolbar = new rt.FloatingToolbar({
                        defaultPosition: {
                            top: at.HEADER_TOOLBAR_HEIGHT_EXPANDED + 15,
                            left: window.innerWidth / 2
                        },
                        positionSettingsKey: "properties_toolbar.position",
                        layout: "horizontal",
                        "data-name": "drawing-toolbar"
                    }), this._layout = t.workspace ? .pageLayout ? ? null, this._floatingContainer = this._floatingToolbar.getReactWidgetContainer(), this._selectedLineTool = (0, c.combine)((...e) => {
                        this._onToolChanged(p.tool.value())
                    }, p.tool.weakReference(), p.iconTool.weakReference(), p.emojiTool.weakReference()), this._layout && this._layout.canShowFloatingToolbars().subscribe(e => {
                        this._canShowFloatingToolbars = e, this._updateVisibility()
                    }, {
                        callWithLast: !0
                    }), this._selectedLineDataSourcesSourcesSpawn = (0, c.combine)(e => e.filter(lt.isLineTool), this._chartWidgetCollection.selectedSources.weakReference()), this._isToolMovingOrEditingNow = (0, c.combine)((e, t) => {
                        this._handleSourceEdit(e || t)
                    }, p.isToolMovingNow.weakReference(), p.isToolEditingNow.weakReference()), this._isToolCreatingNow = (0, c.combine)(e => {
                        this._handleToolCreatingNowChange(e)
                    }, p.isToolCreatingNow.weakReference()), this._selectedLineDataSourcesSourcesSpawn.subscribe(this._onSourceChanged.bind(this)), this._chartWidgetCollection.onAboutToBeDestroyed.subscribe(this, this.destroy, !0)
                }
            }
        },
        40323(e, t, o) {
            "use strict";
            o.d(t, {
                LinetoolTemplatesList: () => p
            });
            var i = o(762304),
                n = o(340226),
                s = o(93738),
                r = o(87059),
                a = o(146956),
                l = o(380133),
                c = o(270931),
                h = o(163e3),
                d = o(177384);
            const u = (0, i.isFeaturesetEnabled)("drawing_templates");
            class p {
                getData() {
                    return this._store.getState().templates[this._toolName]
                }
                templatesLoaded() {
                    return this._templatesDeferred
                }
                loadTemplate(e, t) {
                    this._store.dispatch((0, a.loadTemplate)(this._toolName, e, async e => {
                        await this._applyTemplate(e), t ? .()
                    }))
                }
                removeTemplate(e) {
                    this._store.dispatch((0, a.startRemoveTemplate)(this._toolName, e))
                }
                saveTemplate(e, t) {
                    this._store.dispatch((0, a.saveTemplate)(this._toolName, e, t))
                }
                deleteAction(e) {
                    (0, l.runOrSignIn)(() => {
                        const t = s.t(null, {
                            replace: {
                                name: e
                            }
                        }, o(850286));
                        (0, c.showConfirm)({
                            title: s.t(null, {
                                context: "Confirmation dialog title"
                            }, o(789382)),
                            text: t,
                            mainButtonIntent: n.ButtonIntent.Danger,
                            mainButtonText: s.t(null, {
                                context: "Button in a confirmation dialog"
                            }, o(577929)),
                            cancelButtonText: s.t(null, {
                                context: "Button in a confirmation dialog"
                            }, o(264739)),
                            onConfirm: t => {
                                this.removeTemplate(e), t.dialogClose()
                            }
                        })
                    }, {
                        source: "Delete line tool template"
                    })
                }
                showSaveDialog(e) {
                    (0, l.runOrSignIn)(() => {
                        (0, h.showRename)({
                            title: s.t(null, {
                                context: "dialog title"
                            }, o(338966)),
                            text: s.t(null, {
                                context: "input label"
                            }, o(171899)),
                            maxLength: 64,
                            source: this.getData() || [],
                            autocompleteFilter: d.autocompleteFilter,
                            onRename: t => {
                                if (-1 !== (this.getData() || []).indexOf(t.newValue)) {
                                    const i = s.t(null, {
                                        replace: {
                                            name: t.newValue
                                        }
                                    }, o(732299));
                                    (0, c.showConfirm)({
                                        text: i,
                                        onConfirm: o => {
                                            e(t.newValue), o.dialogClose(), t.dialogClose()
                                        },
                                        onClose: t.focusInput
                                    }, t.innerManager)
                                } else e(t.newValue), t.dialogClose()
                            }
                        })
                    }, {
                        source: "Save line tool template",
                        sourceMeta: "Chart"
                    })
                }
                async _loadData() {
                    return new Promise(e => {
                        this.getData() ? e() : this._store.dispatch((0, a.getTemplates)(this._toolName, e))
                    })
                }
                constructor(e, t, o) {
                    this._toolName = e, this._applyTemplate = t, this._store = (0, r.lineToolTemplatesStore)(o), this._templatesDeferred = u ? this._loadData() : Promise.resolve()
                }
            }
        },
        146956(e, t, o) {
            "use strict";
            o.d(t, {
                addTemplate: () => r,
                getTemplates: () => n,
                loadTemplate: () => h,
                removeTemplate: () => l,
                saveTemplate: () => c,
                setTemplates: () => s,
                startRemoveTemplate: () => a
            });
            var i = o(572518);

            function n(e, t) {
                return {
                    type: i.GET_TEMPLATES,
                    toolName: e,
                    callback: t
                }
            }

            function s(e, t) {
                return {
                    type: i.SET_TEMPLATES,
                    templates: t,
                    toolName: e
                }
            }

            function r(e, t) {
                return {
                    type: i.ADD_TEMPLATE,
                    templateName: t,
                    toolName: e
                }
            }

            function a(e, t) {
                return {
                    type: i.START_REMOVE_TEMPLATE,
                    templateName: t,
                    toolName: e
                }
            }

            function l(e, t) {
                return {
                    type: i.REMOVE_TEMPLATE,
                    templateName: t,
                    toolName: e
                }
            }

            function c(e, t, o) {
                return {
                    type: i.SAVE_TEMPLATE,
                    templateName: t,
                    toolName: e,
                    content: o
                }
            }

            function h(e, t, o) {
                return {
                    type: i.LOAD_TEMPLATE,
                    toolName: e,
                    templateName: t,
                    callback: o
                }
            }
        },
        572518(e, t, o) {
            "use strict";

            function i(e) {
                return "LINE_TOOL_TEMPLATE__" + e
            }
            o.d(t, {
                ADD_TEMPLATE: () => c,
                GET_TEMPLATES: () => n,
                LOAD_TEMPLATE: () => h,
                REMOVE_TEMPLATE: () => a,
                SAVE_TEMPLATE: () => l,
                SET_TEMPLATES: () => s,
                START_REMOVE_TEMPLATE: () => r
            });
            const n = i("GET_TEMPLATES"),
                s = i("SET_TEMPLATES"),
                r = i("START_REMOVE_TEMPLATE"),
                a = i("REMOVE_TEMPLATE"),
                l = i("SAVE_TEMPLATE"),
                c = i("ADD_TEMPLATE"),
                h = i("LOAD_TEMPLATE")
        },
        87059(e, t, o) {
            "use strict";
            o.d(t, {
                lineToolTemplatesStore: () => x
            });
            var i = o(700328),
                n = o(89448),
                s = o(614825),
                r = o(826408),
                a = o(572518),
                l = o(48580),
                c = o(146956);
            const h = (0, l.getLogger)("Chart.LineToolTemplatesList");

            function d(e, t) {
                return t
            }

            function u(e, t) {
                return t
            }

            function* p(e) {
                for (;;) {
                    const {
                        toolName: t,
                        templateName: o,
                        content: i
                    } = d(a.SAVE_TEMPLATE, yield(0, s.take)(a.SAVE_TEMPLATE));
                    try {
                        yield(0, s.call)(e.saveDrawingTemplate, t, o, i), yield(0, s.put)((0, c.addTemplate)(t, o))
                    } catch (e) {
                        h.logWarn(e)
                    }
                }
            }

            function* m(e) {
                for (;;) {
                    const {
                        toolName: t,
                        templateName: o
                    } = d(a.START_REMOVE_TEMPLATE, yield(0, s.take)(a.START_REMOVE_TEMPLATE));
                    try {
                        yield(0, s.call)(e.removeDrawingTemplate, t, o), yield(0, s.put)((0, c.removeTemplate)(t, o))
                    } catch (e) {
                        h.logWarn(e)
                    }
                }
            }

            function* g(e) {
                const t = new Map;
                for (;;) {
                    const {
                        toolName: e,
                        callback: i
                    } = d(a.GET_TEMPLATES, yield(0, s.take)(a.GET_TEMPLATES));
                    t.has(e) ? (0, r.ensureDefined)(t.get(e)).push(i) : (t.set(e, [i]), yield(0, s.fork)(o, e))
                }

                function* o(o) {
                    try {
                        const t = u(e.getDrawingTemplates, yield(0, s.call)(e.getDrawingTemplates, o));
                        yield(0, s.put)((0, c.setTemplates)(o, t))
                    } catch (e) {
                        h.logWarn(e)
                    }(0, r.ensureDefined)(t.get(o)).forEach(e => e ? .()), t.delete(o)
                }
            }

            function* _(e) {
                for (;;) {
                    const {
                        toolName: t,
                        templateName: o,
                        callback: i
                    } = d(a.LOAD_TEMPLATE, yield(0, s.take)(a.LOAD_TEMPLATE));
                    try {
                        const n = u(e.loadDrawingTemplate, yield(0, s.call)(e.loadDrawingTemplate, t, o));
                        i && i(n)
                    } catch (e) {
                        h.logWarn(e)
                    }
                }
            }

            function* v(e) {
                yield(0, s.all)([(0, s.call)(g, e), (0, s.call)(p, e), (0, s.call)(m, e), (0, s.call)(_, e)])
            }
            const b = {
                templates: {}
            };

            function f(e, t) {
                return e.localeCompare(t, void 0, {
                    numeric: !0
                })
            }

            function C(e = b, t) {
                switch (t.type) {
                    case a.ADD_TEMPLATE:
                        {
                            const {
                                toolName: o,
                                templateName: i
                            } = t;
                            if (!e.templates[o].includes(i)) {
                                const t = [...e.templates[o], i].sort(f);
                                return { ...e,
                                    templates: { ...e.templates,
                                        [o]: t
                                    }
                                }
                            }
                            return e
                        }
                    case a.SET_TEMPLATES:
                        {
                            const {
                                toolName: o,
                                templates: i
                            } = t;
                            return { ...e,
                                templates: { ...e.templates,
                                    [o]: [...i].sort(f)
                                }
                            }
                        }
                    case a.REMOVE_TEMPLATE:
                        {
                            const {
                                toolName: o,
                                templateName: i
                            } = t;
                            return { ...e,
                                templates: { ...e.templates,
                                    [o]: e.templates[o].filter(e => e !== i)
                                }
                            }
                        }
                    default:
                        return e
                }
            }
            const w = new WeakMap;

            function x(e) {
                let t = w.get(e);
                return void 0 === t && (t = function(e) {
                    const t = (0, n.default)(),
                        o = (0, i.createStore)(C, (0, i.applyMiddleware)(t));
                    return t.run(v, e), o
                }(e), w.set(e, t)), t
            }
        },
        460600(e, t, o) {
            "use strict";
            o.d(t, {
                CollectibleColorPropertyDirectWrapper: () => a,
                CollectibleColorPropertyUndoWrapper: () => r
            });
            var i = o(826408),
                n = o(722562);
            class s extends n.Property {
                destroy() {
                    this._baseProperty.destroy(), super.destroy()
                }
                value() {
                    const e = this._baseProperty.value();
                    return "mixed" === e ? "" : e
                }
                visible() {
                    return this._baseProperty.visible()
                }
                setValue(e) {
                    this._isProcess = !0, this._baseProperty.setValue("" === e ? "mixed" : e, void 0, {
                        applyValue: this._applyValue.bind(this)
                    }), this._isProcess = !1, this._listenersMappers.forEach(e => {
                        e.method.call(e.obj, this, "")
                    })
                }
                subscribe(e, t) {
                    const o = o => {
                            this._isProcess || t.call(e, this, "")
                        },
                        i = {
                            obj: e,
                            method: t,
                            callback: o
                        };
                    this._listenersMappers.push(i), this._baseProperty.subscribe(e, o)
                }
                unsubscribe(e, t) {
                    const o = (0, i.ensureDefined)(this._listenersMappers.find(o => o.obj === e && o.method === t) ? .callback);
                    this._baseProperty.unsubscribe(e, o)
                }
                unsubscribeAll(e) {
                    this._baseProperty.unsubscribeAll(e)
                }
                constructor(e) {
                    super(), this._listenersMappers = [], this._isProcess = !1, this._baseProperty = e
                }
            }
            class r extends s {
                _applyValue(e, t) {
                    this._propertyApplier.setProperty(e, t, this._undoText)
                }
                constructor(e, t, o) {
                    super(e), this._propertyApplier = t, this._undoText = o
                }
            }
            class a extends s {
                _applyValue(e, t) {
                    e.setValue(t)
                }
            }
        },
        549089(e, t, o) {
            "use strict";
            o.d(t, {
                CollectiblePropertyUndoWrapper: () => l
            });
            var i = o(826408),
                n = o(93738),
                s = o(862249),
                r = o(722562);
            const a = new s.TranslatedString("change {propertyName} property", n.t(null, void 0, o(103327)));
            class l extends r.Property {
                destroy() {
                    this._baseProperty.destroy(), super.destroy()
                }
                value() {
                    return this._baseProperty.value()
                }
                setValue(e, t) {
                    this._propertyApplier.beginUndoMacro(a.format({
                        propertyName: this._propertyName
                    })), this._isProcess = !0, this._baseProperty.setValue(e, void 0, this._valueApplier), this._isProcess = !1, this._propertyApplier.endUndoMacro(), this._listenersMappers.forEach(e => {
                        e.method.call(e.obj, this, "")
                    })
                }
                subscribe(e, t) {
                    const o = () => {
                        this._isProcess || t.call(e, this, "")
                    };
                    this._listenersMappers.push({
                        obj: e,
                        method: t,
                        callback: o
                    }), this._baseProperty.subscribe(e, o)
                }
                unsubscribe(e, t) {
                    const o = (0, i.ensureDefined)(this._listenersMappers.find(o => o.obj === e && o.method === t) ? .callback);
                    this._baseProperty.unsubscribe(e, o)
                }
                unsubscribeAll(e) {
                    this._baseProperty.unsubscribeAll(e)
                }
                constructor(e, t, o) {
                    super(), this._isProcess = !1, this._listenersMappers = [], this._valueApplier = {
                        applyValue: (e, t) => {
                            this._propertyApplier.setProperty(e, t, a)
                        }
                    }, this._baseProperty = e, this._propertyApplier = o, this._propertyName = t
                }
            }
        },
        700732(e, t, o) {
            "use strict";
            o.d(t, {
                ContextMenuOrigin: () => i
            });
            var i = function(e) {
                return e.FloatingToolbarButton = "FloatingToolbarButton", e.Default = "Default", e
            }({})
        },
        372249(e, t, o) {
            "use strict";
            o.d(t, {
                LineToolCollectedProperty: () => c,
                LineToolColorsProperty: () => d,
                LineToolWidthsProperty: () => h,
                MultipleLineColorsProperty: () => m,
                MultipleLineWidthsProperty: () => p
            });
            var i = o(48580),
                n = o(773400),
                s = o(551734);
            const r = (0, i.getLogger)("Chart.LineToolCollectedProperty");
            class a {
                applyValue(e, t) {
                    e.setValue(t)
                }
            }
            class l extends s.PropertyBase {
                visible() {
                    return !this._showIfProperty || this._showIfProperty ? .value()
                }
                value() {
                    if (0 === this._properties.length) return r.logError("Incorrect call, should not request value of 0 properties"), "mixed";
                    const e = this._properties[0].value();
                    return 1 === this._properties.length || this._properties.every(t => t.value() === e) ? e : "mixed"
                }
                setValueSilently(e) {
                    "mixed" !== e && this._properties.forEach(t => t.setValueSilently(e))
                }
                hasChild(e) {
                    const t = parseInt(e, 10);
                    return !isNaN(t) && t >= 0 && t < this._properties.length
                }
                childCount() {
                    return this._properties.length
                }
                childNames() {
                    return this._properties.map((e, t) => t.toString())
                }
                child(e) {
                    const t = parseInt(e, 10);
                    return !isNaN(t) && t >= 0 && t < this._properties.length ? this._properties[t] : void 0
                }
                destroy() {
                    this._properties.forEach(e => e.unsubscribeAll(this)), this._listeners.destroy()
                }
                storeStateIfUndefined() {
                    return !0
                }
                weakReference() {
                    return (0, n.weakReference)(this)
                }
                ownership() {
                    return (0, n.ownership)(this)
                }
                constructor(e, t) {
                    super(), this._properties = e, e.forEach((e, t) => e.subscribe(this, (e, o) => {
                        this._listeners.fire(this, `${t}.${o}`)
                    })), this._showIfProperty = t
                }
            }
            class c extends l {
                setValue(e, t, o) {
                    if ("mixed" === e) return;
                    const i = o ? ? new a;
                    this._properties.forEach(t => i.applyValue(t, e))
                }
            }
            class h extends c {}
            class d extends c {
                firstColor() {
                    return this._properties[0].value()
                }
            }
            class u extends l {
                setValue(e, t, o) {
                    if ("mixed" === e) return;
                    const i = o ? ? new a;
                    this._properties.forEach(t => t.setValue(e, void 0, i))
                }
            }
            class p extends u {}
            class m extends u {}
        },
        150487(e, t, o) {
            "use strict";
            o.d(t, {
                PropertyApplierWithoutSavingChart: () => n
            });
            var i = o(561733);
            class n {
                setProperty(e, t, o) {
                    this._undoModelSupplier().setProperty(e, t, o, i.lineToolsDoNotAffectChartInvalidation)
                }
                beginUndoMacro(e) {
                    return this._undoModelSupplier().beginUndoMacro(e)
                }
                endUndoMacro() {
                    this._undoModelSupplier().endUndoMacro()
                }
                setWatchedValue(e, t, o) {
                    this._undoModelSupplier().undoHistory().setWatchedValue(e, t, o, i.lineToolsDoNotAffectChartInvalidation)
                }
                constructor(e) {
                    this._undoModelSupplier = e
                }
            }
        },
        795907(e, t, o) {
            "use strict";
            o.d(t, {
                FLOATING_TOOLBAR_REACT_WIDGETS_CLASS: () => i
            });
            const i = "floating-toolbar-react-widgets"
        },
        534643(e, t, o) {
            "use strict";
            o.r(t), o.d(t, {
                DrawingToolbar: () => Ii
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(140897),
                l = o(756067),
                c = o(762304),
                h = o(261722),
                d = o(508956),
                u = o(722938),
                p = o(525634),
                m = o(897222),
                g = o(859512),
                _ = o(76295),
                v = o(153855);
            const b = {
                cursor: {
                    name: "cursor",
                    onlySelectable: !0
                },
                dot: {
                    name: "dot",
                    onlySelectable: !0
                },
                arrow_cursor: {
                    name: "arrow",
                    onlySelectable: !0
                },
                horizontal_cursor: {
                    name: "horizontal_cursor",
                    onlySelectable: !0
                },
                vertical_cursor: {
                    name: "vertical_cursor",
                    onlySelectable: !0
                },
                eraser: {
                    name: "eraser",
                    onlySelectable: !0
                },
                measure: {
                    name: "measure",
                    onlySelectable: !0
                },
                zoom: {
                    name: "zoom",
                    onlySelectable: !0
                },
                brush: {
                    name: "LineToolBrush"
                },
                highlighter: {
                    name: "LineToolHighlighter"
                },
                text: {
                    name: "LineToolText"
                },
                anchored_text: {
                    name: "LineToolTextAbsolute",
                    isAnchored: !0
                },
                note: {
                    name: "LineToolNote"
                },
                text_note: {
                    name: "LineToolTextNote"
                },
                anchored_note: {
                    name: "LineToolNoteAbsolute",
                    isAnchored: !0
                },
                signpost: {
                    name: "LineToolSignpost"
                },
                callout: {
                    name: "LineToolCallout"
                },
                balloon: {
                    name: "LineToolBalloon"
                },
                comment: {
                    name: "LineToolComment"
                },
                arrow_up: {
                    name: "LineToolArrowMarkUp"
                },
                arrow_down: {
                    name: "LineToolArrowMarkDown"
                },
                arrow_left: {
                    name: "LineToolArrowMarkLeft"
                },
                arrow_right: {
                    name: "LineToolArrowMarkRight"
                },
                price_label: {
                    name: "LineToolPriceLabel"
                },
                price_note: {
                    name: "LineToolPriceNote"
                },
                arrow_marker: {
                    name: "LineToolArrowMarker"
                },
                flag: {
                    name: "LineToolFlagMark"
                },
                image: {
                    name: "LineToolImage"
                },
                table: {
                    name: "LineToolTable"
                },
                vertical_line: {
                    name: "LineToolVertLine"
                },
                horizontal_line: {
                    name: "LineToolHorzLine"
                },
                cross_line: {
                    name: "LineToolCrossLine"
                },
                horizontal_ray: {
                    name: "LineToolHorzRay"
                },
                trend_line: {
                    name: "LineToolTrendLine"
                },
                info_line: {
                    name: "LineToolInfoLine"
                },
                trend_angle: {
                    name: "LineToolTrendAngle"
                },
                arrow: {
                    name: "LineToolArrow"
                },
                ray: {
                    name: "LineToolRay"
                },
                extended: {
                    name: "LineToolExtended"
                },
                parallel_channel: {
                    name: "LineToolParallelChannel"
                },
                disjoint_angle: {
                    name: "LineToolDisjointAngle"
                },
                flat_bottom: {
                    name: "LineToolFlatBottom"
                },
                anchored_vwap: {
                    name: "LineToolAnchoredVWAP"
                },
                pitchfork: {
                    name: "LineToolPitchfork"
                },
                schiff_pitchfork_modified: {
                    name: "LineToolSchiffPitchfork"
                },
                schiff_pitchfork: {
                    name: "LineToolSchiffPitchfork2"
                },
                inside_pitchfork: {
                    name: "LineToolInsidePitchfork"
                },
                pitchfan: {
                    name: "LineToolPitchfan"
                },
                gannbox: {
                    name: "LineToolGannSquare"
                },
                gannbox_square: {
                    name: "LineToolGannComplex"
                },
                gannbox_fixed: {
                    name: "LineToolGannFixed"
                },
                gannbox_fan: {
                    name: "LineToolGannFan"
                },
                fib_retracement: {
                    name: "LineToolFibRetracement"
                },
                fib_trend_ext: {
                    name: "LineToolTrendBasedFibExtension"
                },
                fib_speed_resist_fan: {
                    name: "LineToolFibSpeedResistanceFan"
                },
                fib_timezone: {
                    name: "LineToolFibTimeZone"
                },
                fib_trend_time: {
                    name: "LineToolTrendBasedFibTime"
                },
                fib_circles: {
                    name: "LineToolFibCircles"
                },
                fib_spiral: {
                    name: "LineToolFibSpiral"
                },
                fib_speed_resist_arcs: {
                    name: "LineToolFibSpeedResistanceArcs"
                },
                fib_wedge: {
                    name: "LineToolFibWedge"
                },
                fib_channel: {
                    name: "LineToolFibChannel"
                },
                xabcd_pattern: {
                    name: "LineTool5PointsPattern"
                },
                cypher_pattern: {
                    name: "LineToolCypherPattern"
                },
                abcd_pattern: {
                    name: "LineToolABCD"
                },
                triangle_pattern: {
                    name: "LineToolTrianglePattern"
                },
                "3divers_pattern": {
                    name: "LineToolThreeDrivers"
                },
                head_and_shoulders: {
                    name: "LineToolHeadAndShoulders"
                },
                elliott_impulse_wave: {
                    name: "LineToolElliottImpulse"
                },
                elliott_triangle_wave: {
                    name: "LineToolElliottTriangle"
                },
                elliott_triple_combo: {
                    name: "LineToolElliottTripleCombo"
                },
                elliott_correction: {
                    name: "LineToolElliottCorrection"
                },
                elliott_double_combo: {
                    name: "LineToolElliottDoubleCombo"
                },
                cyclic_lines: {
                    name: "LineToolCircleLines"
                },
                time_cycles: {
                    name: "LineToolTimeCycles"
                },
                sine_line: {
                    name: "LineToolSineLine"
                },
                long_position: {
                    name: "LineToolRiskRewardLong"
                },
                short_position: {
                    name: "LineToolRiskRewardShort"
                },
                forecast: {
                    name: "LineToolPrediction"
                },
                date_range: {
                    name: "LineToolDateRange"
                },
                price_range: {
                    name: "LineToolPriceRange"
                },
                date_and_price_range: {
                    name: "LineToolDateAndPriceRange"
                },
                bars_pattern: {
                    name: "LineToolBarsPattern"
                },
                ghost_feed: {
                    name: "LineToolGhostFeed"
                },
                projection: {
                    name: "LineToolProjection"
                },
                rectangle: {
                    name: "LineToolRectangle"
                },
                rotated_rectangle: {
                    name: "LineToolRotatedRectangle"
                },
                circle: {
                    name: "LineToolCircle"
                },
                ellipse: {
                    name: "LineToolEllipse"
                },
                triangle: {
                    name: "LineToolTriangle"
                },
                polyline: {
                    name: "LineToolPolyline"
                },
                path: {
                    name: "LineToolPath"
                },
                curve: {
                    name: "LineToolBezierQuadro"
                },
                double_curve: {
                    name: "LineToolBezierCubic"
                },
                arc: {
                    name: "LineToolArc"
                },
                icon: {
                    name: "LineToolIcon"
                },
                emoji: {
                    name: "LineToolEmoji"
                },
                sticker: {
                    name: "LineToolSticker"
                },
                regression_trend: {
                    name: "LineToolRegressionTrend"
                },
                fixed_range_volume_profile: {
                    name: "LineToolFixedRangeVolumeProfile"
                }
            };
            (0, v.isFeatureEnabled)("hide_tweet_drawingtool") || (b.tweet = {
                name: "LineToolTweet"
            }), delete b.arrow_left, delete b.arrow_right, (0, _.isSymphonyEmbed)() || (b.idea = {
                    name: "LineToolIdea"
                }),
                b.anchored_volume_profile = {
                    name: "LineToolAnchoredVolumeProfile"
                };
            const f = new Map(Object.entries(b).map(([e, t]) => [t.name, e]));
            class C {
                isToolEnabled(e) {
                    const t = this._findTool(e);
                    return !(!t || !t.grayed) || ("black" === this._drawingsAccess.type ? !t : !!t)
                }
                isToolGrayed(e) {
                    const t = this._findTool(e);
                    return Boolean(t && t.grayed)
                }
                _findTool(e) {
                    const t = this._accessListNames(e);
                    return this._drawingsAccess.tools.find(e => void 0 !== e.name && t.includes(e.name))
                }
                _accessListNames(e) {
                    if (!(e in g.lineToolsInfo)) return [e];
                    const t = [g.lineToolsInfo[e].localizedName],
                        o = f.get(e);
                    return void 0 !== o && t.push(o), t
                }
                constructor(e) {
                    this._drawingsAccess = e || {
                        tools: [],
                        type: "black"
                    }
                }
            }
            var w = o(251490),
                x = o(869099),
                T = o(828736),
                y = o(86854),
                S = o(880912),
                L = o(697526),
                k = o(258551);

            function A(e) {
                const [t, o] = (0, k.useRovingTabindexElement)(null);
                return (0, i.jsx)(L.ToolButton, { ...e,
                    ref: t,
                    tag: "button",
                    tabIndex: o
                })
            }

            function E(e) {
                const {
                    id: t,
                    action: o,
                    isTransparent: n,
                    toolName: s
                } = e;
                return (0, i.jsx)(A, {
                    id: t,
                    icon: g.lineToolsInfo[s].icon,
                    isTransparent: n,
                    onClick: o,
                    tooltip: g.lineToolsInfo[s].localizedName,
                    "data-name": s
                })
            }
            var M = o(93738),
                D = o(715639),
                P = o(834188),
                B = o(694805),
                N = o(482514),
                I = o(441035),
                j = o(448232),
                F = o(461165),
                R = o(250575),
                W = function(e) {
                    return e.Icons = "icons", e.Emojis = "emojis", e.Stickers = "stickers", e
                }({});
            const V = I.getValue(j.WorkspaceContainersSettingsKey.ToolButtonIconsLastCategory, "emojis"),
                O = new F.WatchedValue(V);

            function z() {
                const [e, t] = (0, R.useWatchedValue)(O);
                return [e, (0, n.useCallback)(e => {
                    t(e),
                        function(e) {
                            I.setValue(j.WorkspaceContainersSettingsKey.ToolButtonIconsLastCategory, e)
                        }(e)
                }, [t])]
            }
            var H = o(92161);
            const U = "wrapper-luNFAwee";

            function Z(e) {
                return (0, i.jsx)("div", {
                    className: U,
                    children: e.text
                })
            }
            var K = o(992456),
                G = o(336246),
                q = o.n(G),
                $ = o(59210),
                X = o.n($),
                Q = o(384941),
                Y = o.n(Q),
                J = o(346456),
                ee = o.n(J),
                te = o(564021),
                oe = o.n(te),
                ie = o(515576),
                ne = o.n(ie),
                se = o(613789),
                re = o.n(se);
            const ae = ["0xF087", "0xF088", "0xF164", "0xF165", "0xF0A4", "0xF0A5", "0xF007", "0xF0A6", "0xF0A7", "0xF118", "0xF11A", "0xF119", "0xF183"],
                le = ["0xF153", "0xF154", "0xF155", "0xF156", "0xF157", "0xF158", "0xF159", "0xF195", "0xF15A"],
                ce = ["0xF060", "0xF061", "0xF062", "0xF063", "0xF053", "0xF054", "0xF077", "0xF078", "0xF07D", "0xF07E", "0xF0A9", "0xF0AA", "0xF0AB", "0xF0D9", "0xF0DA", "0xF0D7", "0xF0D8", "0xF102", "0xF103", "0xF104", "0xF105", "0xF106", "0xF107", "0xF137", "0xF139", "0xF13A", "0xF112", "0xF064", "0xF148", "0xF149", "0xF177", "0xF178", "0xF175", "0xF176", "0xF01A", "0xF01B", "0xF065", "0xF066"],
                he = ["0xF11D", "0xF11E", "0xF024", "0xF004", "0xF005", "0xF006", "0xF046", "0xF00C", "0xF00D", "0xF011", "0xF012", "0xF021", "0xF01E", "0xF192", "0xF041", "0xF14A", "0xF055", "0xF056", "0xF057", "0xF059", "0xF058", "0xF05A", "0xF05B", "0xF05C", "0xF05D", "0xF05E", "0xF067", "0xF068", "0xF069", "0xF06A", "0xF071", "0xF06E", "0xF070", "0xF075", "0xF08A", "0xF0A3", "0xF0E5", "0xF110", "0xF111", "0xF123", "0xF124", "0xF10C", "0xF128", "0xF129", "0xF12A", "0xF140", "0xF113", "0xF17C", "0xF179"],
                de = ["0xF06C", "0xF185", "0xF186", "0xF188", "0xF0E7"],
                ue = ["0xF000", "0xF002", "0xF00E", "0xF015", "0xF017", "0xF030", "0xF013", "0xF043", "0xF06B", "0xF072", "0xF076", "0xF080", "0xF084", "0xF040", "0xF0A1", "0xF0A2", "0xF0D6", "0xF0E3", "0xF0EB", "0xF0F3", "0xF135", "0xF13D", "0xF2FE"],
                pe = [...ae, ...le, ...ce, ...he, ...de, ...ue].map(e => +e),
                me = new Set(pe);

            function ge(e) {
                return e.filter(e => me.has(e))
            }
            const _e = [{
                    title: M.t(null, {
                        context: "emoji_group"
                    }, o(465456)),
                    emojis: [],
                    content: (0, i.jsx)(H.IconItem, {
                        icon: oe()
                    })
                }, {
                    title: M.t(null, {
                        context: "emoji_group"
                    }, o(206443)),
                    emojis: ae,
                    content: (0, i.jsx)(H.IconItem, {
                        icon: ne()
                    })
                }, {
                    title: M.t(null, {
                        context: "emoji_group"
                    }, o(517546)),
                    emojis: he,
                    content: (0, i.jsx)(H.IconItem, {
                        icon: Y()
                    })
                }, {
                    title: M.t(null, {
                        context: "emoji_group"
                    }, o(88460)),
                    emojis: de,
                    content: (0, i.jsx)(H.IconItem, {
                        icon: re()
                    })
                }, {
                    title: M.t(null, {
                        context: "emoji_group"
                    }, o(569042)),
                    emojis: le,
                    content: (0, i.jsx)(H.IconItem, {
                        icon: X()
                    })
                }, {
                    title: M.t(null, {
                        context: "emoji_group"
                    }, o(943393)),
                    emojis: ue,
                    content: (0, i.jsx)(H.IconItem, {
                        icon: ee()
                    })
                }, {
                    title: M.t(null, {
                        context: "emoji_group"
                    }, o(399108)),
                    emojis: ce,
                    content: (0, i.jsx)(H.IconItem, {
                        icon: q()
                    })
                }],
                ve = {
                    [W.Icons]: K.drawingToolsIcons.heart,
                    [W.Emojis]: K.drawingToolsIcons.smile,
                    [W.Stickers]: K.drawingToolsIcons.sticker
                },
                be = [{
                    title: W.Emojis,
                    content: (0, i.jsx)(Z, {
                        text: M.t(null, void 0, o(908861))
                    })
                }, {
                    title: W.Stickers,
                    content: (0, i.jsx)(Z, {
                        text: M.t(null, void 0, o(923118))
                    })
                }, {
                    title: W.Icons,
                    content: (0, i.jsx)(Z, {
                        text: M.t(null, void 0, o(911444))
                    })
                }];
            var fe = o(867481),
                Ce = o(375349),
                we = o(737769);
            var xe = o(701412),
                Te = o(752033),
                ye = o(712480),
                Se = o(631548),
                Le = o(185810),
                ke = o(256713),
                Ae = o.n(ke);
            const Ee = {
                    dropdown: "dropdown-FuKse5bD",
                    buttonWrap: "buttonWrap-FuKse5bD",
                    control: "control-FuKse5bD",
                    arrow: "arrow-FuKse5bD",
                    arrowIcon: "arrowIcon-FuKse5bD",
                    isOpened: "isOpened-FuKse5bD",
                    hover: "hover-FuKse5bD",
                    isGrayed: "isGrayed-FuKse5bD",
                    newView: "newView-FuKse5bD",
                    desktop: "desktop-FuKse5bD",
                    accessible: "accessible-FuKse5bD",
                    menuCard: "menuCard-FuKse5bD"
                },
                Me = Ee,
                De = (0, n.forwardRef)((e, t) => {
                    const {
                        buttonIcon: o,
                        buttonTitle: s,
                        buttonHotKey: a,
                        dropdownTooltip: h,
                        children: d,
                        isActive: u,
                        isGrayed: p,
                        onClickWhenGrayed: m,
                        checkable: g,
                        isSmallTablet: _,
                        theme: v = Me,
                        onClickButton: b,
                        onArrowClick: f,
                        openDropdownByClick: C,
                        onMenuFocus: w = Le.handleAccessibleMenuFocus,
                        onMenuKeyDown: x = Le.handleAccessibleMenuKeyDown,
                        dataMenuQaId: T,
                        viewMode: y = "legacy",
                        ...S
                    } = e, A = "new" === y, E = (0, Se.mergeThemes)(xe.DEFAULT_MENU_THEME, {
                        menuBox: v.menuBox
                    }), [M, D] = (0, n.useState)(!1), [P, B] = (0, n.useState)(!1), N = (0, n.useRef)(null), I = (0, n.useRef)(null), j = (0, n.useRef)(null), F = (0, n.useRef)(0), R = (0, n.useRef)(0), [W, V] = (0, k.useRovingTabindexElement)(null), [O, z] = (0, k.useRovingTabindexElement)(null), H = (0, n.useRef)(null), U = function(e, t) {
                        const [o, i] = (0, n.useState)(null);
                        return (0, n.useLayoutEffect)(() => {
                            const t = e.current;
                            if (!t) return;
                            const o = new ResizeObserver(function(e) {
                                const t = e[0],
                                    o = t.contentBoxSize[0].inlineSize,
                                    n = t.borderBoxSize[0].inlineSize - o;
                                i(n > 0 ? n : null)
                            });
                            return o.observe(t), () => o.disconnect()
                        }, [t, e]), o
                    }(H, M);
                    return (0, n.useImperativeHandle)(t, () => ({
                        open: () => D(!0)
                    }), []), (0, i.jsxs)("div", { ...S,
                        className: r()(v.dropdown, {
                            [v.isGrayed]: p,
                            [v.isActive]: u,
                            [v.isOpened]: M
                        }),
                        onClick: p ? m : void 0,
                        onKeyDown: function(e) {
                            if (e.defaultPrevented || !(e.target instanceof Node)) return;
                            const t = (0, Ce.hashFromEvent)(e);
                            if (e.currentTarget.contains(e.target) || 27 !== t) return;
                            e.preventDefault(), Z(!1), P && O ? .current ? .focus()
                        },
                        ref: N,
                        children: [(0, i.jsxs)("div", {
                            ref: I,
                            className: v.control,
                            children: [(0, i.jsx)("div", { ... function() {
                                    if (!p) return l.mobiletouch ? g ? {
                                        onTouchStart: q,
                                        onTouchEnd: X,
                                        onTouchMove: $
                                    } : {
                                        onClick: G
                                    } : {
                                        onMouseDown: q,
                                        onMouseUp: Q
                                    };
                                    return {}
                                }(),
                                className: r()(v.buttonWrap, v.accessible),
                                children: (0, i.jsx)(L.ToolButton, {
                                    icon: o,
                                    isActive: u,
                                    isGrayed: p,
                                    isTransparent: !g,
                                    ref: W,
                                    tag: "button",
                                    tabIndex: V,
                                    onClick: function(e) {
                                        if (!(0, Te.isKeyboardClick)(e)) return;
                                        C ? Z(!0, !0) : b ? .()
                                    },
                                    tooltip: s,
                                    buttonHotKey: a,
                                    "data-tooltip-delay": 1500,
                                    tooltipPosition: "vertical"
                                })
                            }), !p && !l.mobiletouch && (0, i.jsx)("button", {
                                className: r()(v.arrow, h && "apply-common-tooltip common-tooltip-vertical", v.accessible),
                                onClick: function(e) {
                                    f ? .(), Z(void 0, (0, Te.isKeyboardClick)(e))
                                },
                                onKeyDown: function(e) {
                                    if (e.defaultPrevented || !(e.target instanceof Node)) return;
                                    const t = (0, Ce.hashFromEvent)(e);
                                    if (e.currentTarget.contains(e.target)) switch (t) {
                                        case 39:
                                            if (M) return;
                                            e.preventDefault(), Z(!0, !0);
                                            break;
                                        case 27:
                                            if (!M) return;
                                            e.preventDefault(), Z(!1)
                                    }
                                },
                                type: "button",
                                ref: O,
                                tabIndex: z,
                                "aria-pressed": u,
                                "aria-label": h,
                                "data-tooltip": h,
                                children: (0, i.jsx)(fe.Icon, {
                                    className: v.arrowIcon,
                                    icon: Ae()
                                })
                            })]
                        }), !p && (_ ? M && (0, i.jsx)(ye.Drawer, {
                            className: v.drawer,
                            onClose: K,
                            position: ye.DrawerPosition.Bottom,
                            "data-qa-id": T,
                            children: A ? (0, i.jsx)("div", {
                                className: Ee.newView,
                                children: d
                            }) : d
                        }) : (0, i.jsx)(i.Fragment, {
                            children: (0, i.jsx)(we.PopupMenu, {
                                theme: E,
                                className: (0, c.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? Ee.menuCard : void 0,
                                doNotCloseOn: function() {
                                    if (null === N.current) return [];
                                    return [N.current]
                                },
                                isOpened: M,
                                onClose: K,
                                position: function() {
                                    if (!I || !I.current) return {
                                        x: 0,
                                        y: 0
                                    };
                                    const e = I.current.getBoundingClientRect();
                                    return {
                                        x: e.left + e.width + 1,
                                        y: e.top - 6
                                    }
                                },
                                onKeyDown: x,
                                onFocus: e => w(e, O),
                                controller: j,
                                onOpen: function() {
                                    j.current ? .focus()
                                },
                                tabIndex: -1,
                                dataQaId: T,
                                role: A ? "treegrid" : void 0,
                                scrollWrapReference: A ? H : void 0,
                                children: A ? (0, i.jsx)("div", {
                                    className: r()(Ee.newView, !_ && Ee.desktop),
                                    style: null !== U ? {
                                        marginInlineEnd: -U + "px"
                                    } : void 0,
                                    children: d
                                }) : d
                            })
                        }))]
                    });

                    function Z(e, t = !1) {
                        const o = void 0 !== e ? e : !M;
                        D(o), B(!!o && t)
                    }

                    function K() {
                        Z(!1)
                    }

                    function G() {
                        b && b(), Z()
                    }

                    function q() {
                        if (l.mobiletouch && !g) !R.current && b && b();
                        else {
                            if (F.current) return clearTimeout(F.current), F.current = 0, void Z(!0);
                            F.current = setTimeout(() => {
                                F.current = 0, !R.current && b && b()
                            }, 175)
                        }
                        R.current = setTimeout(() => {
                            R.current = 0, Z(!0)
                        }, 300)
                    }

                    function $() {
                        clearTimeout(R.current), R.current = 0, clearTimeout(F.current), F.current = 0
                    }

                    function X(e) {
                        e.cancelable && e.preventDefault(), Q()
                    }

                    function Q() {
                        R.current && (clearTimeout(R.current), R.current = 0, M ? Z(!1) : g || M || l.mobiletouch || !u && !C ? !F.current && b && b() : Z(!0))
                    }
                });
            var Pe = o(333196),
                Be = o(593559);
            const Ne = "desktopSize-ZOf2ohAn",
                Ie = "smallSize-ZOf2ohAn",
                je = "tabs-ZOf2ohAn",
                Fe = "categories-ZOf2ohAn";

            function Re(e) {
                const {
                    tabs: t,
                    isSmallTablet: o,
                    maxHeight: s,
                    activeTab: a,
                    setActiveTab: l
                } = e, c = t[a], {
                    service: h,
                    ItemComponent: d,
                    RowComponent: u,
                    onEmojiSelect: p,
                    getEmojiSize: m
                } = c, g = m && m(o), [_, v] = (0, n.useState)(We(c));
                return (0, n.useLayoutEffect)(() => {
                    const e = {},
                        t = () => {
                            const e = We(c);
                            v(e)
                        };
                    return t(), h.getOnChange().subscribe(e, t), () => {
                        h.getOnChange().unsubscribeAll(e)
                    }
                }, [c]), (0, i.jsxs)("div", {
                    style: {
                        maxHeight: s
                    },
                    children: [(0, i.jsx)(Pe.EmojiList, {
                        className: r()(Ne, o && Ie),
                        emojis: _,
                        onSelect: function(e) {
                            p(e), (0, S.globalCloseMenu)()
                        },
                        ItemComponent: d,
                        RowComponent: u,
                        height: s,
                        category: a,
                        emojiSize: g
                    }), (0, i.jsx)(Be.GroupTabs, {
                        className: je,
                        tabClassName: Fe,
                        tabs: be,
                        activeTab: a,
                        onTabClick: function(e) {
                            l(e)
                        }
                    })]
                })
            }

            function We(e) {
                const {
                    icons: t,
                    service: o
                } = e, i = [...t], n = o.get();
                return i[0].emojis = n.map(e => String(e)), i.filter(e => e.emojis.length)
            }
            var Ve = o(951634),
                Oe = o(837474),
                ze = o(960048);
            class He extends Oe.CommonJsonStoreService {
                destroy() {
                    this._selected.unsubscribe(this._onChangeDrawingState), super.destroy()
                }
                _deserialize(e) {
                    const t = this._sanitizer(e);
                    return this._removeUnavailableRecents(e, t)
                }
                _removeUnavailableRecents(e, t) {
                    return Array.isArray(e) ? e.length > this._maxRecentCount && (t = e.slice(0, this._maxRecentCount)) : t = [], t
                }
                _promote(e) {
                    let t = [...this.get()];
                    const o = t.indexOf(e); - 1 !== o && t.splice(o, 1), t = [e, ...t.slice(0, this._maxRecentCount - 1)], this.set(t)
                }
                constructor(e, t, o, i, n = 18) {
                    super(ze.TVXWindowEvents, I, e, t, []), this._onChangeDrawingState = () => {
                        this._promote(this._selected.value())
                    }, this._sanitizer = o, this._selected = i, this._maxRecentCount = n, i.subscribe(this._onChangeDrawingState)
                }
            }

            function Ue(e) {
                return new He("RECENT_ICONS_CHANGED", j.WorkspaceContainersSettingsKey.LineToolIconRecents, ge, e.selectedIcon())
            }
            const Ze = "iconContainer-Yu10PcBf";

            function Ke(e) {
                const {
                    fallback: t,
                    ...o
                } = e;
                return (0, i.jsx)(n.Suspense, {
                    fallback: t ? ? null,
                    children: (0, i.jsx)(Ge, { ...o
                    })
                })
            }
            const Ge = n.lazy(async () => {
                    const {
                        getSvgContentForCharCode: e
                    } = await o.e(18304).then(o.bind(o, 921013));
                    return {
                        default: t => {
                            const {
                                charCode: o
                            } = t, n = e(o) ? ? void 0;
                            return (0, i.jsx)(fe.Icon, {
                                icon: n,
                                className: Ze
                            })
                        }
                    }
                }),
                qe = "item-V6Wj7oep";

            function $e(e) {
                const {
                    emoji: t,
                    className: o
                } = e;
                return (0, i.jsx)("div", {
                    className: r()(qe, o),
                    children: (0, i.jsx)(Ke, {
                        charCode: Number(t)
                    })
                })
            }
            var Xe = o(455641);

            function Qe(e) {
                return new He("RECENT_EMOJIS_CHANGED", j.WorkspaceContainersSettingsKey.LineToolEmojiRecents, Xe.removeUnavailableEmoji, e.selectedEmoji())
            }
            var Ye = function(e) {
                return e.Elon = "elon", e.Saylor = "saylor", e.Doge = "doge", e.Dislike = "dislike", e.Yolo = "yolo", e.Whale = "whale", e.Wagmi = "wagmi", e.Tendies = "tendies", e.Short = "short", e.Rugged = "rugged", e.Shill = "shill", e.Rekt = "rekt", e.Sell = "sell", e.PaperHands = "paper-hands", e.Og = "og", e.Fud = "fud", e.Gm = "gm", e.Ngmi = "ngmi", e.Moon = "moon", e.Love = "love", e.Lambo = "lambo", e.Ethereum = "ethereum", e.Look = "look", e.DiamondHand = "diamond-hand", e.Leap = "leap", e.Like = "like", e.Few = "few", e.Bitcoin = "bitcoin", e.BagHolder = "bag-holder", e.BuyTheDip = "buy-the-dip", e.Buy = "buy", e.Hodl = "hodl", e
            }({});
            const Je = [Ye.Elon, Ye.Saylor, Ye.Doge, Ye.Dislike, Ye.Yolo, Ye.Whale, Ye.Wagmi, Ye.Tendies, Ye.Short, Ye.Rugged, Ye.Shill, Ye.Rekt, Ye.Sell, Ye.PaperHands, Ye.Og, Ye.Fud, Ye.Gm, Ye.Ngmi, Ye.Moon, Ye.Love, Ye.Lambo, Ye.Ethereum, Ye.Look, Ye.DiamondHand, Ye.Leap, Ye.Like, Ye.Few, Ye.Bitcoin, Ye.BagHolder, Ye.BuyTheDip, Ye.Buy, Ye.Hodl];
            var et = o(372656),
                tt = o.n(et),
                ot = o(625653),
                it = o.n(ot);
            const nt = new Set(Je);

            function st(e) {
                return e.filter(e => nt.has(e))
            }
            const rt = [{
                title: M.t(null, {
                    context: "emoji_group"
                }, o(465456)),
                emojis: [],
                content: (0, i.jsx)(H.IconItem, {
                    icon: tt()
                })
            }, {
                title: "TradingView",
                emojis: Je,
                content: (0, i.jsx)(H.IconItem, {
                    icon: it()
                })
            }];

            function at(e) {
                return new He("RECENT_STICKERS_CHANGED", j.WorkspaceContainersSettingsKey.LineToolStickersRecents, st, e.selectedSticker(), 3)
            }
            var lt = o(562229),
                ct = o(234951);
            const ht = "sticker-JvSPVBir";

            function dt(e) {
                const {
                    emoji: t
                } = e, {
                    size: s
                } = (0, lt.useEnsuredContext)(ct.EmojiListContentContext), [r, a] = (0, n.useState)();
                return (0, n.useEffect)(() => {
                    o.e(79902).then(o.bind(o, 809961)).then(({
                        getSvgContentForSticker: e
                    }) => {
                        const o = e(t);
                        o && a(o)
                    })
                }, []), (0, i.jsx)(fe.Icon, {
                    className: ht,
                    icon: null !== r ? r : void 0,
                    style: {
                        width: `${s}px`,
                        height: `${s}px`
                    }
                })
            }
            var ut = o(75669);
            const pt = "stickerRow-czAUBjDJ";

            function mt(e) {
                return (0, i.jsx)(ut.EmojisRow, { ...e,
                    className: pt
                })
            }
            const gt = new WeakMap;

            function _t(e) {
                let t = gt.get(e);
                return void 0 === t && (t = function(e) {
                    return {
                        [W.Icons]: {
                            service: Ue(e),
                            toolName: "LineToolIcon",
                            ItemComponent: $e,
                            icons: _e,
                            onEmojiSelect: t => {
                                e.selectIcon(Number(t)), e.selectTool("LineToolIcon") && (0, Ve.trackDrawingToolSelected)("LineToolIcon", "Left panel")
                            }
                        },
                        [W.Emojis]: {
                            service: Qe(e),
                            toolName: "LineToolEmoji",
                            icons: (0, Xe.emojiGroups)(),
                            onEmojiSelect: t => {
                                e.selectEmoji(t), e.selectTool("LineToolEmoji") && (0, Ve.trackDrawingToolSelected)("LineToolEmoji", "Left panel")
                            }
                        },
                        [W.Stickers]: {
                            service: at(e),
                            toolName: "LineToolSticker",
                            ItemComponent: dt,
                            RowComponent: mt,
                            icons: rt,
                            onEmojiSelect: t => {
                                e.selectSticker(t), e.selectTool("LineToolSticker") && (0, Ve.trackDrawingToolSelected)("LineToolSticker", "Left panel")
                            },
                            getEmojiSize: e => e ? 78 : 112
                        }
                    }
                }(e), gt.set(e, t)), t
            }
            var vt = o(653868);
            const bt = "drawer-aVwfJ3di",
                ft = "menuBox-aVwfJ3di",
                Ct = {
                    icon: M.t(null, void 0, o(803066)),
                    dropdownTooltip: M.t(null, void 0, o(911444))
                },
                wt = (0, Se.mergeThemes)(Me, {
                    menuBox: ft,
                    drawer: bt
                }),
                xt = parseInt("100px");

            function Tt(e) {
                const {
                    drawingTools: t,
                    isGrayed: o,
                    isSmallTablet: n
                } = e, s = (0, D.filterDataProps)(e), [r, a] = z(), l = (0, N.useWatchedValueReadonly)({
                    watchedValue: t.activeTool()
                }), c = _t(t), {
                    toolName: h
                } = c[r];
                return (0, i.jsx)(De, {
                    theme: wt,
                    buttonIcon: ve[r],
                    buttonTitle: Ct.icon,
                    dropdownTooltip: Ct.dropdownTooltip,
                    isActive: l === h,
                    isGrayed: o,
                    isSmallTablet: n,
                    onClickButton: function() {
                        u()
                    },
                    onClickWhenGrayed: () => (0, d.emit)("onGrayedObjectClicked", {
                        type: "drawing",
                        name: g.lineToolsInfo[h].localizedName
                    }),
                    onArrowClick: function() {
                        u(B.ToolbarClickButtonOption.Menu)
                    },
                    openDropdownByClick: !0,
                    onMenuFocus: yt,
                    onMenuKeyDown: function(e) {
                        if (e.defaultPrevented) return;
                        const t = (0, Ce.hashFromEvent)(e);
                        9 !== t && t !== Ce.Modifiers.Shift + 9 || (0, vt.updateTabIndexes)()
                    },
                    dataMenuQaId: "emojipicker-menu",
                    ...s,
                    children: (0, i.jsx)(Re, {
                        tabs: c,
                        isSmallTablet: n,
                        maxHeight: n ? Math.min(679, window.innerHeight - xt) : 679,
                        activeTab: r,
                        setActiveTab: a
                    })
                });

                function u(e) {
                    (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.Icons, e)
                }
            }

            function yt(e) {
                if (!e.target) return;
                const t = e.currentTarget;
                e.target === t && ((0, vt.updateTabIndexes)(), setTimeout(() => {
                    if (document.activeElement !== t) return;
                    const [e] = (0, vt.queryTabbableElements)(t).sort(vt.navigationOrderComparator);
                    e && e.focus()
                }))
            }
            class St extends n.PureComponent {
                componentDidMount() {
                    this.props.value.subscribe(this._onChange)
                }
                componentWillUnmount() {
                    this.props.value.unsubscribe(this._onChange)
                }
                render() {
                    const {
                        toolName: e
                    } = this.props, {
                        isActive: t
                    } = this.state, o = g.lineToolsInfo[e];
                    return (0, i.jsx)(A, {
                        icon: t && o.iconActive ? o.iconActive : o.icon,
                        isActive: t,
                        onClick: this._handleClick,
                        tooltip: o.localizedName,
                        buttonHotKey: o.hotKey,
                        "data-name": e
                    })
                }
                constructor(e) {
                    super(e), this._handleClick = () => {
                        const e = !this.props.value.value();
                        this.props.setValue(e), this.props.onClick && this.props.onClick(e)
                    }, this._onChange = e => {
                        this.setState({
                            isActive: e
                        })
                    }, this.state = {
                        isActive: this.props.value.value()
                    }
                }
            }
            class Lt extends n.PureComponent {
                componentDidMount() {
                    this.props.activeDrawingTool.activeTool().subscribe(this._onChange)
                }
                componentWillUnmount() {
                    this.props.activeDrawingTool.activeTool().unsubscribe(this._onChange)
                }
                render() {
                    const {
                        toolName: e
                    } = this.props, {
                        isActive: t
                    } = this.state, o = g.lineToolsInfo[e];
                    return (0, i.jsx)(A, {
                        icon: g.lineToolsInfo[e].icon,
                        isActive: t,
                        isTransparent: !0,
                        onClick: this._handleClick,
                        tooltip: o.localizedName,
                        buttonHotKey: o.hotKey,
                        "data-name": e
                    })
                }
                constructor(e) {
                    super(e), this._handleClick = () => {
                        this.props.activeDrawingTool.selectTool(this.props.toolName) && (0, Ve.trackDrawingToolSelected)(this.props.toolName, "Left panel"), this.props.onClick ? .()
                    }, this._onChange = () => {
                        this.setState({
                            isActive: this.props.activeDrawingTool.activeTool().value() === this.props.toolName
                        })
                    }, this.state = {
                        isActive: this.props.activeDrawingTool.activeTool().value() === this.props.toolName
                    }
                }
            }
            var kt = o(117746);
            class At extends n.PureComponent {
                componentDidMount() {
                    this.props.chartViewport.canZoomOut().subscribe(this._syncUnzoomButton, {
                        callWithLast: !0
                    })
                }
                componentWillUnmount() {
                    this.props.chartViewport.canZoomOut().unsubscribe(this._syncUnzoomButton)
                }
                render() {
                    return this.state.isVisible ? (0, i.jsx)(E, {
                        action: this._handleClick,
                        isTransparent: !0,
                        toolName: "zoom-out"
                    }) : (0, i.jsx)("div", {})
                }
                constructor(e) {
                    super(e), this._handleClick = () => {
                        var e, t;
                        this.props.chartViewport.zoomOut(), e = B.ToolbarClickButton.ZoomOut, (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, e, t), (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, (0, a.capitalizeFirstLetter)(e))
                    }, this._syncUnzoomButton = e => {
                        this.setState({
                            isVisible: e
                        })
                    }, this.state = {
                        isVisible: e.chartViewport.canZoomOut().value()
                    }
                }
            }
            var Et = o(575702),
                Mt = o(514362),
                Dt = o(282880),
                Pt = o(512350),
                Bt = o(235976),
                Nt = o(448797),
                It = o(713186),
                jt = o(180255),
                Ft = o(63470),
                Rt = o(197697),
                Wt = o(712948),
                Vt = o(866127);
            const Ot = "switcherLabel-LZfRNO8t",
                zt = (0, Se.mergeThemes)(Wt.menuItemSwitcherMobileTheme, {
                    label: Ot
                }),
                Ht = (0, Se.mergeThemes)(Rt.DEFAULT_MENU_ITEM_SWITCHER_THEME, {
                    label: Ot
                });

            function Ut(e) {
                const {
                    watchedValue: t,
                    reactKey: o,
                    label: n,
                    isSmallTablet: s,
                    viewMode: r
                } = e, a = (0, N.useWatchedValueReadonly)({
                    watchedValue: t
                });
                return "new" === r ? (0, i.jsx)(Vt.MenuSwitcherItem, {
                    role: "row",
                    title: (0, i.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": 2,
                        children: n
                    }),
                    ariaLabel: "string" == typeof n ? n : void 0,
                    value: a,
                    onClick: () => l(!a),
                    "data-role": "menuitem"
                }, o) : (0, i.jsx)(Rt.MenuItemSwitcher, {
                    checked: a,
                    onChange: l,
                    label: n,
                    value: "valuesTooltipOnLongPress",
                    theme: s ? zt : Ht
                }, o);

                function l(e) {
                    t.setValue(e)
                }
            }
            var Zt = o(57909),
                Kt = o(738316),
                Gt = o(488915),
                qt = o(284586),
                $t = o(770513);
            const Xt = "title-ePx1IOKf";

            function Qt(e) {
                const {
                    name: t,
                    icon: o,
                    localizedName: s,
                    hotkeyHash: r,
                    isSelected: a,
                    isDisabled: l,
                    isFavorite: c,
                    showFavorite: h,
                    badgeSlot: d,
                    solutionId: u,
                    dontClosePopup: p,
                    onSelect: m,
                    onGrayedClick: g,
                    onClickFavorite: _
                } = e, v = (0, n.useCallback)(() => l ? g(t) : m(t), [l, g, m, t]), b = (0, n.useCallback)(() => _(t), [_, t]), f = u ? (0, i.jsx)(Gt.ContextAction, {
                    hideIfNoHover: !0,
                    role: "gridcell",
                    children: (0, i.jsx)($t.MenuItemSolutionButton, {
                        solutionId: u
                    })
                }, "solution") : null, C = 3 - ((f ? 1 : 0) + (h ? 1 : 0)), w = h ? (0, i.jsx)(Gt.ContextAction, {
                    hideIfNoHover: !c,
                    role: "gridcell",
                    children: (0, i.jsx)(Kt.FavoriteIconButton, {
                        isFavorite: c,
                        onClick: b
                    })
                }, "favorite") : null;
                return (0, i.jsx)(Zt.MenuItem, {
                    role: "row",
                    ariaSelected: a,
                    selected: a,
                    disabled: l,
                    dontClosePopup: p,
                    onClick: v,
                    leftSlot: (0, i.jsx)(fe.Icon, {
                        icon: o
                    }),
                    size: qt.ListItemSize.Large,
                    title: (0, i.jsxs)("span", {
                        role: "gridcell",
                        "aria-colspan": C,
                        className: Xt,
                        children: [s, d]
                    }),
                    ariaLabel: s,
                    hotkey: r,
                    rightSlot: [f, w],
                    "data-name": t,
                    "data-role": "menuitem"
                })
            }
            const Yt = "sectionTitle-Ye4Hl_W6",
                Jt = "newBadge-Ye4Hl_W6",
                eo = "label-Ye4Hl_W6";
            const to = new Set([]);
            class oo extends n.PureComponent {
                componentDidMount() {
                    const {
                        drawingTools: e
                    } = this.props;
                    e.activeTool().subscribe(this._onChangeDrawingState), e.favoriteToolsChanged().subscribe(null, this._onFavoritesChanged)
                }
                componentWillUnmount() {
                    const {
                        drawingTools: e
                    } = this.props;
                    e.activeTool().unsubscribe(this._onChangeDrawingState), e.favoriteToolsChanged().unsubscribe(null, this._onFavoritesChanged)
                }
                componentDidUpdate(e, t) {
                    e.lineTools !== this.props.lineTools && this.setState({
                        favState: this._composeFavState()
                    })
                }
                render() {
                    const {
                        current: e,
                        favState: t
                    } = this.state, o = this.state.isActive && !this.props.isActiveSuppressed;
                    if (!e) return (0, i.jsx)(n.Fragment, {});
                    const {
                        favoriting: s,
                        grayedTools: r,
                        lineTools: a,
                        dropdownTooltip: l,
                        isSmallTablet: c,
                        viewMode: h
                    } = this.props, d = this._showShortcuts(), u = g.lineToolsInfo[e], p = (0, D.filterDataProps)(this.props);
                    return (0, i.jsx)("span", {
                        children: (0, i.jsx)(De, {
                            buttonIcon: u.icon,
                            buttonTitle: u.localizedName,
                            buttonHotKey: u.hotKey,
                            dropdownTooltip: l,
                            isActive: o,
                            onClickButton: this._handleClickButton,
                            onArrowClick: this._handleArrowClick,
                            isSmallTablet: c,
                            viewMode: h,
                            ...p,
                            children: a.map((a, l) => {
                                if ("title" in a) return "new" === h ? (0, i.jsxs)(n.Fragment, {
                                    children: [l > 0 ? (0, i.jsx)(Mt.DividerListItem, {
                                        role: "separator"
                                    }) : null, a.title && (0, i.jsx)(Et.TitleListItem, {
                                        title: (0, i.jsx)("span", {
                                            role: "gridcell",
                                            "aria-colspan": 3,
                                            children: a.title
                                        }),
                                        ariaLabel: a.title,
                                        role: "row",
                                        variant: Et.TitleListItemVariant.Secondary
                                    })]
                                }, a.title ? ? `separator${l}`) : (0, i.jsxs)(n.Fragment, {
                                    children: [l > 0 ? (0, i.jsx)(Dt.PopupMenuSeparator, {}) : null, a.title && (0, i.jsx)(jt.ToolWidgetMenuSummary, {
                                        className: Yt,
                                        children: a.title
                                    })]
                                }, a.title ? ? `separator${l}`);
                                if ((0, w.isLineToolOption)(a)) return this._getLineToolOption(a);
                                const {
                                    name: u
                                } = a, p = g.lineToolsInfo[u] ? .selectHotkey ? .hash, {
                                    icon: m,
                                    localizedName: _,
                                    solutionId: v
                                } = g.lineToolsInfo[u], b = r[u];
                                return "new" === h ? (0, i.jsx)(Qt, {
                                    name: u,
                                    icon: m,
                                    localizedName: _,
                                    hotkeyHash: c ? void 0 : p,
                                    isSelected: !(!o || e !== u),
                                    isDisabled: !!b,
                                    isFavorite: !!t[u],
                                    showFavorite: s && !b,
                                    dontClosePopup: !!b,
                                    badgeSlot: to.has(u) ? (0, i.jsx)(Ft.BadgeNew, {
                                        className: Jt
                                    }) : void 0,
                                    solutionId: v,
                                    onSelect: this._handleClickItem,
                                    onGrayedClick: this._handleGrayedClick,
                                    onClickFavorite: this._handleClickFavorite
                                }, u) : (0, i.jsx)(It.AccessibleMenuItem, {
                                    "data-name": u,
                                    theme: c ? Pt.multilineLabelWithIconAndToolboxTheme : void 0,
                                    dontClosePopup: b,
                                    forceShowShortcuts: d,
                                    shortcut: !c && p ? (0, Ce.humanReadableHash)(p) : void 0,
                                    icon: m,
                                    isActive: o && e === u,
                                    appearAsDisabled: b,
                                    label: (0, i.jsxs)("div", {
                                        className: eo,
                                        children: [_, to.has(u) && (0, i.jsx)(Ft.BadgeNew, {
                                            className: Jt
                                        })]
                                    }),
                                    showToolboxOnFocus: !0,
                                    onClick: b ? this._handleGrayedClick : this._handleClickItem,
                                    onClickArg: u,
                                    showToolboxOnHover: !t[u],
                                    toolbox: s && !b ? (0, i.jsx)(Nt.MenuFavoriteButton, {
                                        isActive: o && e === u,
                                        isFilled: t[u],
                                        onClick: () => this._handleClickFavorite(u)
                                    }) : void 0
                                }, u)
                            })
                        })
                    })
                }
                _firstNonGrayedTool() {
                    const {
                        grayedTools: e,
                        lineTools: t
                    } = this.props;
                    return t.find(t => (0, w.isLineTool)(t) && !e[t.name]) ? .name
                }
                _showShortcuts() {
                    return this.props.lineTools.some(e => "hotkeyHash" in e)
                }
                _getLineToolOption(e) {
                    return (0, w.isLineToolFloatingTooltipSwitcherOption)(e) ? (0, i.jsxs)(n.Fragment, {
                        children: ["new" === this.props.viewMode ? (0, i.jsx)(Mt.DividerListItem, {
                            role: "separator"
                        }) : (0, i.jsx)(Dt.PopupMenuSeparator, {}), (0, i.jsx)(Ut, { ...e,
                            watchedValue: this.props.chartFloatingTooltipEnabled,
                            isSmallTablet: this.props.isSmallTablet,
                            viewMode: this.props.viewMode
                        })]
                    }, e.type) : null
                }
                _getActiveToolName() {
                    return this.props.lineTools.find(e => (0, w.isLineTool)(e) && e.name === this.props.drawingTools.activeTool().value()) ? .name
                }
                async _selectTool(e) {
                    await (0, Bt.initLineTool)(e), this.props.drawingTools.selectTool(e) && (0,
                        Ve.trackDrawingToolSelected)(e, "Left panel")
                }
                _composeFavState() {
                    const e = {};
                    return this.props.lineTools.forEach(t => {
                        (0, w.isLineTool)(t) && (e[t.name] = this.props.drawingTools.isFavoriteTool(t.name))
                    }), e
                }
                constructor(e) {
                    super(e), this._onChangeDrawingState = () => {
                        const e = this._getActiveToolName();
                        this.setState({
                            current: e || this.state.current,
                            isActive: !!e
                        })
                    }, this._handleClickButton = () => {
                        this._trackClick();
                        const {
                            current: e
                        } = this.state;
                        !l.isAnyMobile && e && this._selectTool(e)
                    }, this._handleClickItem = e => {
                        this._selectTool(e)
                    }, this._handleGrayedClick = e => {
                        (0, d.emit)("onGrayedObjectClicked", {
                            type: "drawing",
                            name: g.lineToolsInfo[e].localizedName
                        })
                    }, this._handleClickFavorite = e => {
                        const {
                            drawingTools: t
                        } = this.props;
                        this.state.favState && this.state.favState[e] ? t.removeFavoriteTool(e) : t.addFavoriteTool(e)
                    }, this._onFavoritesChanged = () => {
                        this.setState({
                            favState: this._composeFavState()
                        })
                    }, this._handleArrowClick = () => {
                        this._trackClick(B.ToolbarClickButtonOption.Menu)
                    }, this._trackClick = e => {
                        const {
                            trackLabel: t
                        } = this.props;
                        t && (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, t, e)
                    };
                    const t = this._getActiveToolName();
                    this.state = {
                        current: t || this._firstNonGrayedTool(),
                        favState: this._composeFavState(),
                        isActive: !!t
                    }
                }
            }
            var io = o(820619);
            const no = (0, Se.mergeThemes)(io.DEFAULT_POPUP_MENU_ITEM_THEME, {
                item: "item-l8a_JLtn",
                label: "label-l8a_JLtn"
            });
            var so = o(326080),
                ro = o(547725);
            const ao = "wrapper-KC9GRpsM",
                lo = !0;
            class co extends n.PureComponent {
                componentDidMount() {
                    this.props.chartObjectsRemover.removeAllLabels().subscribe(this._handleLabelsChanged, {
                        callWithLast: !0
                    })
                }
                componentWillUnmount() {
                    this.props.chartObjectsRemover.removeAllLabels().unsubscribe(this._handleLabelsChanged)
                }
                render() {
                    const e = this.props.isSmallTablet ? no : void 0,
                        t = this.props.isSmallTablet ? Wt.menuItemSwitcherMobileTheme : Rt.DEFAULT_MENU_ITEM_SWITCHER_THEME,
                        n = this.props.isSmallTablet && "legacy" === this.props.viewMode ? ao : void 0,
                        {
                            labels: s,
                            alwaysRemoveLockedDrawings: r
                        } = this.state,
                        {
                            drawings: a,
                            studies: l,
                            all: c
                        } = s;
                    return (0, i.jsx)(De, {
                        buttonIcon: g.lineToolsInfo[this.props.toolName].icon,
                        buttonTitle: M.t(null, void 0, o(636504)),
                        onClickButton: this._handleRemoveToolClick,
                        dropdownTooltip: M.t(null, void 0, o(27940)),
                        isSmallTablet: this.props.isSmallTablet,
                        "data-name": this.props.toolName,
                        onArrowClick: this._handleArrowClick,
                        openDropdownByClick: lo,
                        viewMode: this.props.viewMode,
                        children: "new" === this.props.viewMode ? (0, i.jsxs)(i.Fragment, {
                            children: [(0, i.jsx)(Zt.MenuItem, {
                                role: "row",
                                "data-name": "remove-drawing-tools",
                                title: (0, i.jsx)("span", {
                                    role: "gridcell",
                                    "aria-colspan": 3,
                                    children: a
                                }),
                                ariaLabel: a,
                                onClick: this._handleRemoveDrawings,
                                "data-role": "menuitem"
                            }), (0, i.jsx)(Zt.MenuItem, {
                                role: "row",
                                "data-name": "remove-studies",
                                title: (0, i.jsx)("span", {
                                    role: "gridcell",
                                    "aria-colspan": 3,
                                    children: l
                                }),
                                ariaLabel: l,
                                onClick: this._handleRemoveStudies,
                                "data-role": "menuitem"
                            }), (0, i.jsx)(Zt.MenuItem, {
                                role: "row",
                                "data-name": "remove-all",
                                title: (0, i.jsx)("span", {
                                    role: "gridcell",
                                    "aria-colspan": 3,
                                    children: c
                                }),
                                ariaLabel: c,
                                onClick: this._handleRemoveAll,
                                "data-role": "menuitem"
                            }), (0, i.jsx)(Mt.DividerListItem, {
                                role: "separator"
                            }), (0, i.jsx)(Vt.MenuSwitcherItem, {
                                role: "row",
                                title: (0, i.jsx)("span", {
                                    role: "gridcell",
                                    "aria-colspan": 2,
                                    children: M.t(null, void 0, o(81466))
                                }),
                                ariaLabel: M.t(null, void 0, o(81466)),
                                value: r,
                                onClick: this._handleAlwaysRemoveLockedDrawings,
                                "data-role": "menuitem"
                            })]
                        }) : (0, i.jsxs)(i.Fragment, {
                            children: [(0, i.jsx)(It.AccessibleMenuItem, {
                                "data-name": "remove-drawing-tools",
                                label: a,
                                onClick: this._handleRemoveDrawings,
                                theme: e
                            }), (0, i.jsx)(It.AccessibleMenuItem, {
                                "data-name": "remove-studies",
                                label: l,
                                onClick: this._handleRemoveStudies,
                                theme: e
                            }), (0, i.jsx)(It.AccessibleMenuItem, {
                                "data-name": "remove-all",
                                label: c,
                                onClick: this._handleRemoveAll,
                                theme: e
                            }), (0, i.jsx)(Dt.PopupMenuSeparator, {}), (0, i.jsx)(Rt.MenuItemSwitcher, {
                                checked: r,
                                onChange: this._handleAlwaysRemoveLockedDrawings,
                                label: M.t(null, void 0, o(81466)),
                                value: "alwaysRemoveLockedDrawingsSwitcher",
                                theme: t,
                                className: n
                            })]
                        })
                    })
                }
                _handleArrowClick() {
                    uo(B.ToolbarClickButtonOption.Menu)
                }
                constructor(e) {
                    super(e), this._handleRemoveToolClick = () => {
                        l.mobiletouch, uo()
                    }, this._handleRemoveDrawings = () => {
                        ho(kt.LabelList.RemoveDrawing), this.props.chartObjectsRemover.removeAllDrawings()
                    }, this._handleRemoveStudies = () => {
                        ho(kt.LabelList.RemoveIndicator), this.props.chartObjectsRemover.removeAllStudies()
                    }, this._handleRemoveAll = () => {
                        ho(kt.LabelList.RemoveAll), this.props.chartObjectsRemover.removeAll()
                    }, this._handleAlwaysRemoveLockedDrawings = () => {
                        const e = !so.deleteLockedLineToolsProperty.value();
                        so.deleteLockedLineToolsProperty.setValue(e), e && ro.doNotShowDeleteLockedLineConfirmProperty.setValue(!0), this.setState({
                            alwaysRemoveLockedDrawings: e
                        })
                    }, this._handleLabelsChanged = e => {
                        this.setState({
                            labels: e
                        })
                    }, this.state = {
                        labels: e.chartObjectsRemover.removeAllLabels().value(),
                        alwaysRemoveLockedDrawings: so.deleteLockedLineToolsProperty.value()
                    }
                }
            }

            function ho(e) {
                (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, e)
            }

            function uo(e) {
                (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.Remove, e)
            }
            var po = o(826408),
                mo = o(452853);
            const go = n.createContext({
                hideMode: mo.HideMode.Drawings,
                isActive: !1
            });

            function _o(e) {
                const {
                    hideMode: t,
                    hideOptions: o,
                    option: {
                        label: s,
                        dataName: r,
                        getBoxedValue: a
                    },
                    isSmallTablet: l,
                    viewMode: c,
                    onClick: h
                } = e, {
                    hideMode: d,
                    isActive: u
                } = (0, n.useContext)(go), p = a ? .();
                return t === mo.HideMode.All || p ? "new" === c ? (0, i.jsx)(Zt.MenuItem, {
                    role: "row",
                    ariaSelected: d === t && u,
                    selected: d === t && u,
                    onClick: m,
                    title: (0, i.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": 3,
                        children: s
                    }),
                    ariaLabel: s,
                    "data-name": r,
                    "data-role": "menuitem"
                }) : (0, i.jsx)(It.AccessibleMenuItem, {
                    label: s,
                    isActive: d === t && u,
                    onClick: m,
                    "data-name": r,
                    theme: l ? no : void 0
                }) : (0, i.jsx)(i.Fragment, {});

                function m() {
                    h(t, o.toggleHideMode(t))
                }
            }
            const vo = {
                [mo.HideMode.Drawings]: {
                    active: K.drawingToolsIcons.hideAllDrawingToolsActive,
                    inactive: K.drawingToolsIcons.hideAllDrawingTools
                },
                [mo.HideMode.Indicators]: {
                    active: K.drawingToolsIcons.hideAllIndicatorsActive,
                    inactive: K.drawingToolsIcons.hideAllIndicators
                },
                [mo.HideMode.Positions]: {
                    active: K.drawingToolsIcons.hideAllPositionsToolsActive,
                    inactive: K.drawingToolsIcons.hideAllPositionsTools
                },
                [mo.HideMode.All]: {
                    active: K.drawingToolsIcons.hideAllDrawingsActive,
                    inactive: K.drawingToolsIcons.hideAllDrawings
                }
            };

            function bo(e) {
                const {
                    hideOptions: t,
                    isSmallTablet: s,
                    viewMode: r
                } = e, [{
                    isActive: a,
                    hideMode: l
                }, c] = (0, n.useState)(() => ({
                    isActive: !1,
                    hideMode: t.getSavedHideMode()
                }));
                (0, n.useEffect)(() => (mo.hideStateChange.subscribe(null, c), () => {
                    mo.hideStateChange.unsubscribe(null, c)
                }), []);
                const h = g.lineToolsInfo.hideAllDrawings,
                    {
                        trackLabel: d,
                        tooltip: u,
                        dataName: p
                    } = (0, po.ensureDefined)(t.getHideOptions().get(l)),
                    m = vo[l][a ? "active" : "inactive"],
                    _ = a ? u.active : u.inactive;
                return (0, i.jsx)(De, {
                    buttonIcon: m,
                    buttonTitle: _,
                    buttonHotKey: h.hotKey,
                    dropdownTooltip: M.t(null, void 0, o(186099)),
                    onClickButton: function() {
                        t.toggleHideMode(l), fo(d, !a), Co(a ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off)
                    },
                    isSmallTablet: s,
                    isActive: a,
                    checkable: !0,
                    "data-name": "hide-all",
                    "data-type": p,
                    onArrowClick: function() {
                        Co(B.ToolbarClickButtonOption.Menu)
                    },
                    viewMode: r,
                    children: (0, i.jsx)(go.Provider, {
                        value: {
                            isActive: a,
                            hideMode: l
                        },
                        children: Array.from(t.getHideOptions()).map(([e, o]) => (0, i.jsx)(_o, {
                            hideMode: e,
                            hideOptions: t,
                            option: o,
                            isSmallTablet: s,
                            viewMode: r,
                            onClick: v
                        }, e))
                    })
                });

                function v(e, o) {
                    fo((0, po.ensureDefined)(t.getHideOptions().get(e)).trackLabel, o)
                }
            }

            function fo(e, t) {
                (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, `${e} ${t?"on":"off"}`)
            }

            function Co(e) {
                (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.HideDrawings, e)
            }
            var wo = o(555689);
            const xo = n.createContext({
                lockMode: wo.LockMode.Drawings,
                isActive: !1
            });

            function To(e) {
                const {
                    lockMode: t,
                    lockOptions: o,
                    option: {
                        label: s,
                        dataName: r,
                        getBoxedValue: a
                    },
                    isSmallTablet: l,
                    viewMode: c,
                    onClick: h
                } = e, {
                    lockMode: d,
                    isActive: u
                } = (0, n.useContext)(xo), p = a ? .();
                return t === wo.LockMode.All || p ? "new" === c ? (0, i.jsx)(Zt.MenuItem, {
                    role: "row",
                    ariaSelected: d === t && u,
                    selected: d === t && u,
                    onClick: m,
                    title: (0, i.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": 3,
                        children: s
                    }),
                    ariaLabel: s,
                    "data-name": r,
                    "data-role": "menuitem"
                }) : (0, i.jsx)(It.AccessibleMenuItem, {
                    label: s,
                    isActive: d === t && u,
                    onClick: m,
                    "data-name": r,
                    theme: l ? no : void 0
                }) : (0, i.jsx)(i.Fragment, {});

                function m() {
                    h(t, o.toggleLockMode(t))
                }
            }
            const yo = {
                [wo.LockMode.Drawings]: {
                    active: K.drawingToolsIcons.lockAllDrawingsActive,
                    inactive: K.drawingToolsIcons.lockAllDrawings
                },
                [wo.LockMode.Indicators]: {
                    active: K.drawingToolsIcons.lockAllIndicatorsActive,
                    inactive: K.drawingToolsIcons.lockAllIndicators
                },
                [wo.LockMode.All]: {
                    active: K.drawingToolsIcons.lockAllActive,
                    inactive: K.drawingToolsIcons.lockAll
                }
            };

            function So(e) {
                const {
                    lockOptions: t,
                    isSmallTablet: s,
                    viewMode: r
                } = e, [{
                    isActive: a,
                    lockMode: l
                }, c] = (0, n.useState)(() => ({
                    isActive: !1,
                    lockMode: t.getSavedLockMode()
                }));
                (0, n.useEffect)(() => (wo.lockStateChange.subscribe(null, c), () => {
                    wo.lockStateChange.unsubscribe(null, c)
                }), []);
                const h = g.lineToolsInfo.lockAllDrawings,
                    {
                        trackLabel: d,
                        tooltip: u,
                        dataName: p
                    } = (0, po.ensureDefined)(t.getLockOptions().get(l)),
                    m = yo[l][a ? "active" : "inactive"],
                    _ = a ? u.active : u.inactive;
                return (0, i.jsx)(De, {
                    buttonIcon: m,
                    buttonTitle: _,
                    buttonHotKey: h.hotKey,
                    dropdownTooltip: M.t(null, {
                        context: "Drawing toolbar dropdown tooltip"
                    }, o(33642)),
                    onClickButton: function() {
                        t.toggleLockMode(l), Lo(d, !a),
                            ko(a ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off)
                    },
                    isSmallTablet: s,
                    isActive: a,
                    checkable: !0,
                    "data-name": "lock-all",
                    "data-type": p,
                    onArrowClick: function() {
                        ko(B.ToolbarClickButtonOption.Menu)
                    },
                    viewMode: r,
                    children: (0, i.jsx)(xo.Provider, {
                        value: {
                            isActive: a,
                            lockMode: l
                        },
                        children: Array.from(t.getLockOptions()).map(([e, o]) => (0, i.jsx)(To, {
                            lockMode: e,
                            lockOptions: t,
                            option: o,
                            isSmallTablet: s,
                            viewMode: r,
                            onClick: v
                        }, e))
                    })
                });

                function v(e, o) {
                    Lo((0, po.ensureDefined)(t.getLockOptions().get(e)).trackLabel, o)
                }
            }

            function Lo(e, t) {
                (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, `${e} ${t?"on":"off"}`)
            }

            function ko(e) {
                (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.Lock, e)
            }
            let Ao = null;
            var Eo = o(635179),
                Mo = o.n(Eo);
            const Do = M.t(null, void 0, o(186132));
            class Po extends n.PureComponent {
                componentDidMount() {
                    const e = this._promise = (0, po.ensureNotNull)(Ao);
                    e.then(t => {
                        this._promise === e && (this._instance = t, this._instance.canBeShown().subscribe(this._bindedForceUpdate), this._instance.visibility().subscribe(this._bindedForceUpdate), this.forceUpdate())
                    })
                }
                componentWillUnmount() {
                    this._promise = null, null !== this._instance && (this._instance.canBeShown().unsubscribe(this._bindedForceUpdate), this._instance.visibility().unsubscribe(this._bindedForceUpdate), this._instance = null)
                }
                render() {
                    return null !== this._instance && this._instance.canBeShown().value() ? (0, i.jsx)(A, {
                        id: this.props.id,
                        icon: Mo(),
                        isActive: this._instance.isVisible(),
                        onClick: this._handleClick,
                        tooltip: Do
                    }) : null
                }
                _trackClick(e) {
                    (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.FavoriteToolbar, e ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off)
                }
                constructor(...e) {
                    super(...e), this._instance = null, this._promise = null, this._bindedForceUpdate = () => this.forceUpdate(), this._handleClick = () => {
                        null !== this._instance && (this._instance.isVisible() ? (this._instance.hideAndSaveSettingsValue(), this._trackClick(!1)) : (this._instance.showAndSaveSettingsValue(), this._trackClick(!0)))
                    }
                }
            }
            const Bo = { ...o(625698).defaultHintStateHandler,
                getHintState: e => !e || I.getBool(e, !0)
            };
            var No = o(87081),
                Io = o(643084);
            const jo = (0, Se.mergeThemes)(Io.DEFAULT_HINT_THEME, {
                wrapper: "wrapper-NcZCSN2p"
            });

            function Fo(e) {
                return (0, i.jsx)(No.HintReferenceable, {
                    theme: jo,
                    text: M.t(null, void 0, o(229045)),
                    placement: "auto",
                    settingsHintKey: j.WorkspaceContainersSettingsKey.MagnetHint,
                    showUntil: "2027-01-02",
                    buttonText: M.t(null, void 0, o(43812)),
                    placeHolderClassName: e.className,
                    hintStateHandler: Bo
                })
            }
            var Ro = o(484175);
            const Wo = "toolButtonMagnet-GvNddD3R",
                Vo = "toolButtonMagnet__menuItem-GvNddD3R",
                Oo = "toolButtonMagnet__hintPlaceholder-GvNddD3R",
                zo = "switcherLabel-GvNddD3R",
                Ho = {
                    [Ro.MagnetMode.WeakMagnet]: {
                        id: Ro.MagnetMode.WeakMagnet,
                        name: "weakMagnet",
                        icon: K.drawingToolsIcons.magnet,
                        localizedName: M.t(null, {
                            context: "Magnet mode option"
                        }, o(291694))
                    },
                    [Ro.MagnetMode.StrongMagnet]: {
                        id: Ro.MagnetMode.StrongMagnet,
                        name: "strongMagnet",
                        icon: K.drawingToolsIcons.strongMagnet,
                        localizedName: M.t(null, {
                            context: "Magnet mode option"
                        }, o(919855))
                    }
                },
                Uo = (0, Se.mergeThemes)(Wt.menuItemSwitcherMobileTheme, {
                    label: zo
                }),
                Zo = (0, Se.mergeThemes)(Rt.DEFAULT_MENU_ITEM_SWITCHER_THEME, {
                    label: zo
                });

            function Ko(e) {
                const {
                    magnet: t,
                    isSmallTablet: n,
                    viewMode: s
                } = e, r = (0, N.useWatchedValueReadonly)({
                    watchedValue: t.magnetEnabled()
                }), a = (0, N.useWatchedValueReadonly)({
                    watchedValue: t.magnetMode()
                }), l = (0, N.useWatchedValueReadonly)({
                    watchedValue: t.magnetSnapsToIndicators()
                });
                return (0, i.jsxs)("div", {
                    className: Wo,
                    children: [(0, i.jsxs)(De, {
                        "data-name": "magnet-button",
                        buttonIcon: Ho[a].icon,
                        buttonTitle: g.lineToolsInfo.magnet.localizedName,
                        dropdownTooltip: M.t(null, void 0, o(551937)),
                        isActive: r,
                        onClickButton: function() {
                            const e = !r;
                            (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, `${kt.LabelList.MagnetMode} ${e?"on":"off"}`), (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.MagnetMode, e ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off);
                            t.setMagnetEnabled(e)
                        },
                        buttonHotKey: g.lineToolsInfo.magnet.hotKey,
                        checkable: !0,
                        isSmallTablet: n,
                        onArrowClick: function() {
                            (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.MagnetMode, B.ToolbarClickButtonOption.Menu)
                        },
                        viewMode: s,
                        children: [Object.values(Ho).map(({
                            id: e,
                            name: t,
                            localizedName: o,
                            icon: l
                        }) => "new" === s ? (0, i.jsx)(Zt.MenuItem, {
                            role: "row",
                            ariaSelected: r && a === e,
                            selected: r && a === e,
                            size: qt.ListItemSize.Large,
                            leftSlot: (0, i.jsx)(fe.Icon, {
                                icon: l
                            }),
                            title: (0, i.jsx)("span", {
                                role: "gridcell",
                                "aria-colspan": 3,
                                children: o
                            }),
                            ariaLabel: o,
                            onClick: () => h(e),
                            "data-name": t,
                            "data-role": "menuitem"
                        }, e) : (0, i.jsx)(It.AccessibleMenuItem, {
                            className: n ? Vo : void 0,
                            "data-name": t,
                            icon: l,
                            isActive: r && a === e,
                            label: o,
                            onClick: h,
                            onClickArg: e
                        }, e)), "new" === s ? (0, i.jsxs)(i.Fragment, {
                            children: [(0, i.jsx)(Mt.DividerListItem, {
                                role: "separator"
                            }), (0, i.jsx)(Vt.MenuSwitcherItem, {
                                role: "row",
                                title: (0, i.jsx)("span", {
                                    role: "gridcell",
                                    "aria-colspan": 2,
                                    children: M.t(null, void 0, o(905793))
                                }),
                                ariaLabel: M.t(null, void 0, o(905793)),
                                value: l,
                                onClick: () => c(!l),
                                dontClosePopup: !0,
                                disabled: !r,
                                "data-role": "menuitem"
                            })]
                        }) : (0, i.jsxs)(i.Fragment, {
                            children: [(0, i.jsx)(Dt.PopupMenuSeparator, {}), (0, i.jsx)(Rt.MenuItemSwitcher, {
                                checked: l,
                                onChange: c,
                                label: M.t(null, void 0, o(905793)),
                                value: "snapToIndicatorsSwitcher",
                                theme: n ? Uo : Zo,
                                disabled: !r
                            }, "snap-to-indicators")]
                        })]
                    }), r && (0, i.jsx)(Fo, {
                        className: Oo
                    })]
                });

                function c(e) {
                    (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, `${kt.LabelList.MagnetSnaps} ${e?"on":"off"}`), (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.MagnetSnaps, e ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off), t.setMagnetSnapsToIndicators(e)
                }

                function h(e) {
                    void 0 !== e && ((0, kt.trackEvent)(kt.CategoryList.GUI, "Magnet mode", e === Ro.MagnetMode.WeakMagnet ? "Weak" : "Strong"), t.setMagnetMode(e))
                }
            }
            var Go = function(e) {
                    return e.Screenshot = "drawing-toolbar-screenshot", e.FavoriteDrawings = "drawing-toolbar-favorite-drawings", e.ObjectTree = "drawing-toolbar-object-tree", e
                }({}),
                qo = o(802603),
                $o = o(181281);
            var Xo = o(397745),
                Qo = o(357097),
                Yo = o(639902);
            const Jo = "wrapper-qQm0z1xH",
                ei = "hintPlaceholder-qQm0z1xH",
                ti = "ai-copilot-area";
            class oi extends n.PureComponent {
                componentDidMount() {
                    this._copilotArea ? .isAvailable().subscribe(this._onAvailabilityChanged, {
                        callWithLast: !0
                    }), this._copilotArea ? .canShowOnboardingHint().subscribe(this._onHintAllowedChanged, {
                        callWithLast: !0
                    }), this.props.chartWidgetCollection.activeChartWidget.subscribe(this._onActiveChartChanged, {
                        callWithLast: !0
                    })
                }
                componentDidUpdate(e, t) {
                    t.isActive !== this.state.isActive && this.props.onActiveChanged ? .(this.state.isActive)
                }
                componentWillUnmount() {
                    this.state.isActive && this.props.onActiveChanged ? .(!1), this._copilotArea ? .isAvailable().unsubscribe(this._onAvailabilityChanged), this._copilotArea ? .canShowOnboardingHint().unsubscribe(this._onHintAllowedChanged), this.props.chartWidgetCollection.activeChartWidget.unsubscribe(this._onActiveChartChanged), this._chartWidget ? .modelWV().unsubscribe(this._onModelChanged), this._mode ? .unsubscribe(this._onModeChanged), this._series ? .onIntervalChanged().unsubscribeAll(this)
                }
                render() {
                    const {
                        isAvailable: e,
                        interval: t
                    } = this.state;
                    return e && null !== t ? this._isIntervalSupported() ? (0, i.jsxs)("div", {
                        className: Jo,
                        onMouseEnter: this._handleIntent,
                        onFocus: this._handleIntent,
                        onPointerDown: this._handleIntent,
                        children: [(0, i.jsx)(A, {
                            icon: K.drawingToolsIcons[ti],
                            isActive: this.state.isActive,
                            isTransparent: !0,
                            onClick: this._handleClick,
                            tooltip: Yo.drawingToolsLocalizedNames[ti],
                            "data-name": ti
                        }), this.state.canShowHint && (0, i.jsx)(No.HintReferenceable, {
                            title: M.t(null, {
                                context: "Drawing toolbar onboarding hint title"
                            }, o(178181)),
                            text: M.t(null, {
                                context: "Drawing toolbar onboarding hint"
                            }, o(570299)),
                            buttonText: M.t(null, {
                                context: "hint_action"
                            }, o(66596)),
                            placement: "right",
                            placeHolderClassName: ei,
                            settingsHintKey: j.WorkspaceContainersSettingsKey.AiCopilotAreaHint,
                            showUntil: "2027-01-02",
                            hintStateHandler: Bo,
                            hideWithReference: !0,
                            onOpenedStateChanged: this._onHintOpenedChanged,
                            onClick: this._onHintClosed
                        })]
                    }) : (0, i.jsx)("div", {
                        className: Jo,
                        children: (0, i.jsx)(A, {
                            icon: K.drawingToolsIcons[ti],
                            isGrayed: !0,
                            isTransparent: !0,
                            tooltip: M.t(null, {
                                context: "Drawing toolbar tooltip"
                            }, o(28884)),
                            "data-name": ti
                        })
                    }) : null
                }
                _isIntervalSupported() {
                    const {
                        interval: e
                    } = this.state;
                    return null !== e && (this._copilotArea ? .supportsInterval(e) ? ? !1)
                }
                _onIntervalChanged(e) {
                    this.setState({
                        interval: e
                    }), this._copilotArea ? .supportsInterval(e) || this._chartWidget ? .chartRangeSelection() ? .cancel()
                }
                constructor(e) {
                    super(e), this._chartWidget = null, this._mode = null, this._series = null, this._handleClick = () => {
                        const e = this.props.chartWidgetCollection.activeChartWidget.value();
                        if (!e.hasModel()) return;
                        const t = e.chartRangeSelection();
                        null !== t && ("selecting" === t.mode().value() ? t.cancel() : t.start("toolbar"))
                    }, this._handleIntent = () => {
                        const e = this.props.chartWidgetCollection.activeChartWidget.value();
                        e.hasModel() && e.chartRangeSelection() ? .preload(), this._copilotArea ? .onIntent()
                    }, this._onHintOpenedChanged = e => {
                        e && this._copilotArea ? .onOnboardingHintShown ? .()
                    }, this._onHintClosed = () => {
                        this._copilotArea ? .onOnboardingHintClosed ? .()
                    }, this._onAvailabilityChanged = e => {
                        this.setState({
                            isAvailable: e
                        })
                    }, this._onHintAllowedChanged = e => {
                        this.setState({
                            canShowHint: e
                        })
                    }, this._onActiveChartChanged = e => {
                        this._chartWidget ? .modelWV().unsubscribe(this._onModelChanged), this._chartWidget = e, e.modelWV().subscribe(this._onModelChanged, {
                            callWithLast: !0
                        })
                    }, this._onModelChanged = e => {
                        this._series ? .onIntervalChanged().unsubscribeAll(this), this._series = null === e ? null : e.model().mainSeries(), this._series ? .onIntervalChanged().subscribe(this, this._onIntervalChanged), this.setState({
                            interval: this._series ? .interval() ? ? null
                        }), this._mode ? .unsubscribe(this._onModeChanged), this._mode = null === e ? null : this._chartWidget ? .chartRangeSelection() ? .mode() ? ? null, null === this._mode ? this.setState({
                            isActive: !1
                        }) : this._mode.subscribe(this._onModeChanged, {
                            callWithLast: !0
                        })
                    }, this._onModeChanged = e => {
                        this.setState({
                            isActive: "selecting" === e
                        })
                    }, this._copilotArea = e.chartWidgetCollection.activeChartWidget.value().options().externalServices.copilotArea ? ? null, this.state = {
                        isAvailable: !1,
                        interval: null,
                        isActive: !1,
                        canShowHint: !1
                    }
                }
            }
            var ii = o(624642),
                ni = o(791746),
                si = o(850423),
                ri = o(840297),
                ai = o(183251),
                li = o.n(ai);
            const ci = (0, ii.bindScreenshot)(function(e) {
                return (0, i.jsx)(ri.MatchMedia, {
                    rule: si.DialogBreakpoints.TabletSmall,
                    children: t => (0, i.jsx)(De, {
                        "data-name": e.id,
                        buttonTitle: e.tooltip,
                        buttonIcon: li(),
                        isSmallTablet: t,
                        openDropdownByClick: !0,
                        children: (0, i.jsx)(ni.ToolWidgetScreenshotContent, { ...e
                        })
                    })
                })
            });
            var hi = o(837883),
                di = o(668145),
                ui = o.n(di),
                pi = o(125276),
                mi = o.n(pi);
            const gi = "popupMenuItem-aLb11qBx",
                _i = {
                    [hi.DrawingSyncMode.Layout]: {
                        id: hi.DrawingSyncMode.Layout,
                        name: "layoutDrawingSync",
                        icon: ui(),
                        localizedName: M.t(null, void 0, o(566829)),
                        tooltip: M.t(null, void 0, o(355519))
                    },
                    [hi.DrawingSyncMode.Global]: {
                        id: hi.DrawingSyncMode.Global,
                        name: "globalDrawingSync",
                        icon: mi(),
                        localizedName: M.t(null, void 0, o(906871)),
                        tooltip: M.t(null, void 0, o(734472))
                    }
                };

            function vi(e) {
                const {
                    drawingsSync: t,
                    isSmallTablet: s = !1,
                    viewMode: r
                } = e, {
                    state: {
                        drawOnAllCharts: a,
                        drawOnAllChartsMode: l
                    },
                    toggleDrawingsSyncMode: c,
                    setDrawingsSyncMode: h
                } = function(e) {
                    const t = e.syncMode(),
                        o = e.drawOnAllCharts(),
                        [i, s] = (0, n.useState)(r());
                    return n.useEffect(() => {
                        function e() {
                            s(r())
                        }
                        return t.subscribe(e), o.subscribe(e), () => {
                            t.unsubscribe(e), o.unsubscribe(e)
                        }
                    }, []), n.useMemo(() => ({
                        state: i,
                        toggleDrawingsSyncMode: a,
                        setDrawingsSyncMode: l
                    }), [i]);

                    function r() {
                        return {
                            drawOnAllChartsMode: t.value(),
                            drawOnAllCharts: o.value()
                        }
                    }

                    function a() {
                        e.toggleSync(); {
                            const t = e.drawOnAllCharts().value();
                            (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, `${kt.LabelList.Sync} ${t?"on":"off"}`), (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, B.ToolbarClickButton.Sync, t ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off)
                        }
                    }

                    function l(t) {
                        void 0 !== t && (e.setSyncMode(t), (0, kt.trackEvent)(kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar, `${kt.LabelList.SyncMode} ${t}`))
                    }
                }(t), d = _i[l];
                return (0, i.jsx)(De, {
                    "data-name": "drawingSyncMode-button",
                    buttonIcon: d.icon,
                    buttonTitle: a ? d.tooltip : M.t(null, void 0, o(173108)),
                    onClickButton: c,
                    dropdownTooltip: M.t(null, void 0, o(432285)),
                    isSmallTablet: s,
                    isActive: a,
                    checkable: !0,
                    viewMode: r,
                    children: Object.values(_i).map(({
                        id: e,
                        name: t,
                        icon: o,
                        localizedName: n
                    }) => "new" === r ? (0, i.jsx)(Zt.MenuItem, {
                        role: "row",
                        ariaSelected: a && e === l,
                        selected: a && e === l,
                        leftSlot: (0, i.jsx)(fe.Icon, {
                            icon: o
                        }),
                        title: (0, i.jsx)("span", {
                            role: "gridcell",
                            "aria-colspan": 3,
                            children: n
                        }),
                        ariaLabel: n,
                        onClick: () => h(e),
                        "data-name": t,
                        "data-role": "menuitem"
                    }, e) : (0, i.jsx)(It.AccessibleMenuItem, {
                        "data-name": t,
                        icon: o,
                        isActive: a && e === l,
                        label: n,
                        onClick: h,
                        onClickArg: e,
                        className: s ? gi : void 0
                    }, e))
                })
            }
            var bi = o(204654);
            class fi extends n.PureComponent {
                componentDidMount() {
                    this.props.layout.subscribe(this._syncVisibleState)
                }
                componentWillUnmount() {
                    this.props.layout.unsubscribe(this._syncVisibleState)
                }
                render() {
                    return this.state.isVisible ? this.props.children : (0, i.jsx)("div", {})
                }
                _isMultipleLayout() {
                    return (0, bi.isMultipleLayout)(this.props.layout.value())
                }
                constructor(e) {
                    super(e), this._syncVisibleState = () => {
                        this.setState({
                            isVisible: this._isMultipleLayout()
                        })
                    }, this.state = {
                        isVisible: this._isMultipleLayout()
                    }
                }
            }
            var Ci = o(180189);
            const wi = {
                chartWidgetCollection: o(221896).any.isRequired
            };
            var xi = o(102793);
            const Ti = "drawingToolbar-yXa85odl",
                yi = "isHidden-yXa85odl",
                Si = "inner-yXa85odl",
                Li = "group-yXa85odl",
                ki = "lastGroup-yXa85odl",
                Ai = "fill-yXa85odl",
                Ei = !!window.user.is_pro || (0, c.isFeaturesetEnabled)("saveload_separate_drawings_storage"),
                Mi = ((0, c.isFeaturesetEnabled)("right_toolbar"), (0, c.isFeaturesetEnabled)("keep_object_tree_widget_in_right_toolbar"), (0, c.isFeaturesetEnabled)("saveload_separate_drawings_storage")),
                Di = (0, p.onWidget)(),
                Pi = new u.Delegate,
                Bi = kt.trackEvent.bind(null, kt.CategoryList.GUI, kt.EventList.ChartLeftToolbar),
                Ni = (e, t) => Bi(`${e} ${t?"on":"off"}`);
            class Ii extends n.PureComponent {
                componentDidMount() {
                    x.isDrawingToolbarVisible.subscribe(this._handleChangeVisibility), this.props.pageLayout ? .canShowFloatingToolbars().subscribe(this._handleCanShowFloatingToolbars, {
                        callWithLast: !0
                    }), S.globalCloseDelegate.subscribe(this, this._handleGlobalClose), this._tool = this.props.drawingToolsState.activeTool().spawn(), this._tool.subscribe(this._updateHotkeys.bind(this)), this._initHotkeys(), this.props.widgetbarSettled && (this.props.widgetbarSettled.subscribe(this, this._handleWidgetbarSettled), l.isAnyMobile && window.widgetbar ? .visible().subscribe(this._handleWidgetbarVisible))
                }
                componentWillUnmount() {
                    window.widgetbar ? .visible().unsubscribe(this._handleWidgetbarVisible), x.isDrawingToolbarVisible.unsubscribe(this._handleChangeVisibility), this.props.pageLayout ? .canShowFloatingToolbars().unsubscribe(this._handleCanShowFloatingToolbars), S.globalCloseDelegate.unsubscribe(this, this._handleGlobalClose), this._tool.destroy(), this._hotkeys.destroy()
                }
                componentDidUpdate(e, t) {
                    const {
                        isVisible: o,
                        widgetbarSettled: i
                    } = this.state;
                    o !== t.isVisible && (d.emit("toggle_sidebar", !o), (0, x.saveDrawingToolbarVisibility)(Boolean(o)), this._negotiateResizer()), t.widgetbarSettled !== i && i && l.isAnyMobile && window.widgetbar ? .visible().subscribe(this._handleWidgetbarVisible)
                }
                render() {
                    const {
                        bgColor: e,
                        chartWidgetCollection: t,
                        activeChartCommands: o,
                        drawingToolsState: n,
                        hideOptions: s,
                        lockOptions: a,
                        readOnly: h
                    } = this.props, {
                        isHovered: d,
                        isVisible: u,
                        canShowFloatingToolbars: p
                    } = this.state, g = {
                        backgroundColor: e && `#${e}`
                    };
                    const _ = () => !!this._features.tools && (!this.state.isWidgetbarVisible && l.isAnyMobile || (0, m.isOnMobileAppPage)("new")),
                        v = (0, c.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? "new" : "legacy";
                    return (0, i.jsx)(xi.RegistryProvider, {
                        validation: wi,
                        value: this._registry,
                        children: (0, i.jsx)(Xo.CloseDelegateContext.Provider, {
                            value: Pi,
                            children: (0, i.jsxs)(Ci.DrawerManager, {
                                children: [(0, i.jsx)(ri.MatchMedia, {
                                    rule: si.DialogBreakpoints.TabletSmall,
                                    children: e => (0, i.jsx)(Qo.Toolbar, {
                                        id: "drawing-toolbar",
                                        className: r()(Ti, {
                                            [yi]: !u
                                        }),
                                        style: g,
                                        onClick: this.props.onClick,
                                        onContextMenu: $o.preventDefaultForContextMenu,
                                        orientation: "vertical",
                                        children: (0, i.jsx)(T.VerticalScroll, {
                                            onScroll: this._handleGlobalClose,
                                            isVisibleFade: l.mobiletouch,
                                            isVisibleButtons: !l.mobiletouch && d,
                                            isVisibleScrollbar: !1,
                                            onMouseOver: this._handleMouseOver,
                                            onMouseOut: this._handleMouseOut,
                                            children: (0, i.jsxs)("div", {
                                                className: Si,
                                                children: [!h && (0, i.jsxs)("div", {
                                                    className: Li,
                                                    style: g,
                                                    children: [this._filteredLineTools.map(o => (0, i.jsx)(oo, {
                                                        "data-name": o.id,
                                                        chartWidgetCollection: t,
                                                        drawingTools: n,
                                                        favoriting: this._features.favoriting && !("linetool-group-cursors" === o.id && (0, m.isOnMobileAppPage)("any")),
                                                        grayedTools: this._grayedTools,
                                                        dropdownTooltip: o.title,
                                                        lineTools: o.items,
                                                        chartFloatingTooltipEnabled: this.props.chartFloatingTooltipEnabled,
                                                        isSmallTablet: e,
                                                        trackLabel: o.trackLabel,
                                                        viewMode: v,
                                                        isActiveSuppressed: "linetool-group-cursors" === o.id && this.state.isChartRangeActive
                                                    }, o.id)), this._toolsFilter.isToolEnabled("Font Icons") && (0, i.jsx)(Tt, {
                                                        drawingTools: n,
                                                        "data-name": "linetool-group-font-icons",
                                                        isGrayed: this._grayedTools["Font Icons"],
                                                        isSmallTablet: e
                                                    })]
                                                }), !h && (0, i.jsxs)("div", {
                                                    className: Li,
                                                    style: g,
                                                    children: [(0, i.jsx)(oi, {
                                                        chartWidgetCollection: t,
                                                        onActiveChanged: this._handleChartRangeActiveChanged
                                                    }), (0, i.jsx)(Lt, {
                                                        activeDrawingTool: n,
                                                        toolName: "measure",
                                                        onClick: this._handleMeasureClick
                                                    }), (0, i.jsx)(Lt, {
                                                        activeDrawingTool: n,
                                                        toolName: "zoom",
                                                        onClick: this._handleZoomInClick
                                                    }), (0, i.jsx)(At, {
                                                        chartViewport: o
                                                    })]
                                                }), !h && (0, i.jsxs)("div", {
                                                    className: Li,
                                                    style: g,
                                                    children: [(0, i.jsx)(Ko, {
                                                        magnet: n,
                                                        isSmallTablet: e,
                                                        viewMode: v
                                                    }), this._features.tools && (0, i.jsx)(St, {
                                                        value: n.stayInDrawingMode(),
                                                        setValue: this._setStayInDrawingMode,
                                                        toolName: "drawginmode",
                                                        onClick: this._handleDrawingClick
                                                    }), this._features.tools && (0, i.jsx)(So, {
                                                        lockOptions: a,
                                                        isSmallTablet: e,
                                                        viewMode: v
                                                    }), this._features.tools && (0, i.jsx)(bo, {
                                                        hideOptions: s,
                                                        isSmallTablet: e,
                                                        viewMode: v
                                                    }), this._features.tools && this._features.multicharts && (Ei ? (0, i.jsx)(vi, {
                                                        drawingsSync: n,
                                                        isSmallTablet: e,
                                                        viewMode: v
                                                    }) : (0, i.jsx)(i.Fragment, {
                                                        children: Mi ? (0, i.jsx)(St, {
                                                            value: n.drawOnAllCharts(),
                                                            setValue: this._setDrawOnAllCharts,
                                                            toolName: "SyncDrawing",
                                                            onClick: this._handleSyncClick
                                                        }) : (0, i.jsx)(fi, {
                                                            layout: t.layout,
                                                            children: (0, i.jsx)(St, {
                                                                value: n.drawOnAllCharts(),
                                                                setValue: this._setDrawOnAllCharts,
                                                                toolName: "SyncDrawing",
                                                                onClick: this._handleSyncClick
                                                            })
                                                        })
                                                    }))]
                                                }), !h && this._features.tools && (0, i.jsx)("div", {
                                                    className: Li,
                                                    style: g,
                                                    children: (0, i.jsx)(co, {
                                                        chartObjectsRemover: o,
                                                        isSmallTablet: e,
                                                        toolName: "removeAllDrawingTools",
                                                        viewMode: v
                                                    })
                                                }), (0, i.jsx)("div", {
                                                    className: Ai,
                                                    style: g
                                                }), !h && (this._features.tools || this.props.screenshotButton) && (0, i.jsxs)("div", {
                                                    className: r()(Li, ki),
                                                    style: g,
                                                    children: [this.props.screenshotButton && (0, i.jsx)(ci, {
                                                        id: Go.Screenshot
                                                    }), this._features.tools && this._features.favoriting && (0, i.jsx)(Po, {
                                                        id: Go.FavoriteDrawings
                                                    }), _() && (0, i.jsx)(E, {
                                                        id: Go.ObjectTree,
                                                        action: this._handleObjectsTreeClick,
                                                        toolName: "showObjectsTree"
                                                    })]
                                                })]
                                            })
                                        })
                                    })
                                }), void 0]
                            })
                        })
                    })
                }
                _negotiateResizer() {
                    this.props.resizerBridge.negotiateWidth(this.state.isVisible ? 52 : 0)
                }
                _handleGlobalClose() {
                    Pi.fire()
                }
                _updateHotkeys() {
                    this._hotkeys.promote()
                }
                _initHotkeys() {
                    this._hotkeys = y.createGroup({
                        desc: "Drawing Toolbar"
                    }), this._hotkeys.add({
                        desc: "Reset",
                        hotkey: 27,
                        handler: () => this._handleEsc(),
                        isDisabled: () => (0, h.toolIsCursor)(this._tool.value())
                    })
                }
                constructor(e) {
                    super(e), this._grayedTools = {}, this._handleChartRangeActiveChanged = e => {
                        this.setState({
                            isChartRangeActive: e
                        })
                    }, this._handleMeasureClick = () => {
                        ji(B.ToolbarClickButton.Measure)
                    }, this._handleZoomInClick = () => {
                        ji(B.ToolbarClickButton.ZoomIn)
                    }, this._handleDrawingClick = e => {
                        Ni(kt.LabelList.DrawingMode, e), ji(B.ToolbarClickButton.DrawingMode, e ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off)
                    }, this._handleSyncClick = e => {
                        Ni(kt.LabelList.Sync, e), ji(B.ToolbarClickButton.Sync, e ? B.ToolbarClickButtonOption.On : B.ToolbarClickButtonOption.Off)
                    }, this._handleObjectsTreeClick = () => {
                        this.props.objectsTreeOpener.showObjectsTree(), ji(B.ToolbarClickButton.ObjectTree)
                    }, this._handleMouseOver = e => {
                        (0, qo.hoverMouseEventFilter)(e) && this.setState({
                            isHovered: !0
                        })
                    }, this._handleMouseOut = e => {
                        (0, qo.hoverMouseEventFilter)(e) && this.setState({
                            isHovered: !1
                        })
                    }, this._handleChangeVisibility = e => {
                        this.setState({
                            isVisible: e
                        })
                    }, this._handleCanShowFloatingToolbars = e => {
                        this.setState({
                            canShowFloatingToolbars: e
                        })
                    }, this._setStayInDrawingMode = e => {
                        this.props.drawingToolsState.setStayInDrawingMode(e)
                    }, this._setDrawOnAllCharts = e => {
                        this.props.drawingToolsState.setDrawOnAllCharts(e)
                    }, this._handleEsc = () => {
                        this.props.drawingToolsState.resetToCursor()
                    }, this._handleWidgetbarSettled = e => {
                        this.setState({
                            isWidgetbarVisible: Boolean(window.widgetbar ? .visible().value()),
                            widgetbarSettled: e
                        })
                    }, this._handleWidgetbarVisible = e => {
                        this.setState({
                            isWidgetbarVisible: e
                        })
                    }, this._toolsFilter = new C(this.props.drawingsAccess), this._filteredLineTools = w.lineTools.reduce((e, t) => {
                        const {
                            id: o,
                            title: i,
                            trackLabel: n
                        } = t, s = e => (0, w.isLineToolOption)(e) || this._toolsFilter.isToolEnabled(e.name), r = [];
                        return (0, w.isLineToolsGroupWithSections)(t) ? t.sections.forEach(e => {
                            const t = e.items.filter(s);
                            t.length && r.push({
                                title: e.title
                            }, ...t)
                        }) : r.push(...t.items.filter(s)), r.length && e.push({
                            id: o,
                            title: i,
                            trackLabel: n,
                            items: r
                        }), e
                    }, []), this._filteredLineTools.forEach(e => {
                        e.items.forEach(e => {
                            "name" in e && (this._grayedTools[e.name] = this._toolsFilter.isToolGrayed(e.name))
                        })
                    }), this.state = {
                        isHovered: !1,
                        isVisible: x.isDrawingToolbarVisible.value(),
                        canShowFloatingToolbars: this.props.pageLayout ? .canShowFloatingToolbars().value() ? ? !0,
                        isWidgetbarVisible: Boolean(window.widgetbar ? .visible().value()),
                        widgetbarSettled: void 0 !== window.widgetbar,
                        isChartRangeActive: !1
                    }, this._features = {
                        favoriting: !this.props.readOnly && !Di && (0, c.isFeaturesetEnabled)("items_favoriting"),
                        multicharts: (0, c.isFeaturesetEnabled)("support_multicharts"),
                        tools: !Di || !1
                    }, this._registry = {
                        chartWidgetCollection: this.props.chartWidgetCollection
                    }, this._negotiateResizer()
                }
            }

            function ji(e, t) {
                (0, P.trackButtonClick)(B.ToolbarClickArea.LeftToolbar, e, t), Bi((0, a.capitalizeFirstLetter)(e))
            }
        },
        555689(e, t, o) {
            "use strict";
            o.d(t, {
                LockMode: () => n,
                lockStateChange: () => s
            });
            var i = o(722938),
                n = function(e) {
                    return e.Drawings = "drawings", e.Indicators = "indicators", e.All = "all", e
                }({});
            const s = new i.Delegate
        },
        756050(e, t, o) {
            "use strict";
            o.r(t), o.d(t, {
                LockOptions: () => c
            });
            var i = o(826408),
                n = o(93738),
                s = o(441035),
                r = o(448232),
                a = o(117746),
                l = o(555689);
            class c {
                getLockOptions() {
                    if (null !== this._lockOptionsCache) return this._lockOptionsCache;
                    const e = this._visibility,
                        t = {
                            label: n.t(null, {
                                context: "tools lock options"
                            }, o(811528)),
                            dataName: "lock-drawing-tools",
                            tooltip: {
                                active: n.t(null, {
                                    context: "tools lock options"
                                }, o(313367)),
                                inactive: n.t(null, {
                                    context: "tools lock options"
                                }, o(811528))
                            },
                            getBoxedValue: () => ({
                                value: () => e.drawingsLocked().value(),
                                setValue: t => e.setDrawingsLocked(t)
                            }),
                            trackLabel: a.LabelList.LockAllDrawing
                        },
                        i = {
                            label: n.t(null, {
                                context: "tools lock options"
                            }, o(965062)),
                            dataName: "lock-indicators",
                            tooltip: {
                                active: n.t(null, {
                                    context: "tools lock options"
                                }, o(86141)),
                                inactive: n.t(null, {
                                    context: "tools lock options"
                                }, o(965062))
                            },
                            getBoxedValue: () => ({
                                value: () => e.indicatorsLocked().value(),
                                setValue: t => e.setIndicatorsLocked(t)
                            }),
                            trackLabel: a.LabelList.LockIndicators
                        },
                        s = new Map([
                            [l.LockMode.Drawings, t],
                            [l.LockMode.Indicators, i]
                        ]);
                    this._lockOptionsCache = s, e.drawingsLocked().subscribe(this._createLockChangeHandler(l.LockMode.Drawings, t)), e.indicatorsLocked().subscribe(this._createLockChangeHandler(l.LockMode.Indicators, i));
                    const r = {
                        label: n.t(null, {
                            context: "tools lock options"
                        }, o(200175)),
                        dataName: "lock-all",
                        tooltip: {
                            active: n.t(null, {
                                context: "tools lock options"
                            }, o(998336)),
                            inactive: n.t(null, {
                                context: "tools lock options"
                            }, o(754142))
                        },
                        trackLabel: a.LabelList.LockAll
                    };
                    return s.set(l.LockMode.All, r), s
                }
                toggleLockMode(e) {
                    e ? s.setValue(r.WorkspaceContainersSettingsKey.ChartToolsLockMode, e) : e = this.getSavedLockMode();
                    const t = this._isAllLocked();
                    let o = !t;
                    return e === l.LockMode.All ? (this._iterateExistingLockOptions(e => {
                        e.setValue(o)
                    }), l.lockStateChange.fire({
                        lockMode: e,
                        isActive: o
                    }), o) : (this._iterateExistingLockOptions((i, n) => {
                        if (n === e) {
                            const e = !!t || !i.value();
                            i.setValue(e), o = e
                        } else i.setValue(!1)
                    }), l.lockStateChange.fire({
                        lockMode: e,
                        isActive: o
                    }), o)
                }
                getLockModeStateValue(e) {
                    if (e === l.LockMode.All) return this._isAllLocked();
                    const t = (0, i.ensureDefined)(this.getLockOptions().get(e));
                    return (0, i.ensureDefined)(t.getBoxedValue)().value()
                }
                getSavedLockMode() {
                    const e = s.getValue(r.WorkspaceContainersSettingsKey.ChartToolsLockMode, l.LockMode.All);
                    return this.getLockOptions().has(e) ? e : l.LockMode.All
                }
                _createLockChangeHandler(e, t) {
                    let o = !1;
                    return () => {
                        if (o) return;
                        o = !0;
                        const n = this.getSavedLockMode(),
                            s = this.getLockModeStateValue(e);
                        if (n === l.LockMode.All || n === e) {
                            if (n === l.LockMode.All)
                                for (const e of (0,
                                        i.ensureNotNull)(this._lockOptionsCache).values()) e !== t && e.getBoxedValue && e.getBoxedValue().setValue(s);
                            l.lockStateChange.fire({
                                lockMode: n,
                                isActive: s
                            })
                        }
                        o = !1
                    }
                }
                _isAllLocked() {
                    let e = !0;
                    return this._iterateExistingLockOptions(t => {
                        e = e && t.value()
                    }), e
                }
                _iterateExistingLockOptions(e) {
                    this.getLockOptions().forEach((t, o) => {
                        const i = t.getBoxedValue ? .();
                        i && e(i, o, t)
                    })
                }
                constructor(e) {
                    this._lockOptionsCache = null, this._visibility = e
                }
            }
        },
        829512(e, t, o) {
            "use strict";
            o.d(t, {
                HEADER_TOOLBAR_HEIGHT_COLLAPSED: () => n,
                HEADER_TOOLBAR_HEIGHT_EXPANDED: () => i
            });
            const i = parseInt("38px"),
                n = 3
        },
        163e3(e, t, o) {
            "use strict";
            async function i(e, t) {
                const i = await Promise.all([o.e(46445), o.e(97941), o.e(91335), o.e(20127), o.e(36771), o.e(3785), o.e(16703), o.e(95325), o.e(56259), o.e(57817), o.e(67708), o.e(27121), o.e(63082), o.e(96066), o.e(26369), o.e(45981), o.e(27611), o.e(25903), o.e(94079), o.e(47361), o.e(13075), o.e(92543), o.e(88913), o.e(91323), o.e(91951), o.e(71126), o.e(54692), o.e(56438), o.e(19962), o.e(12028), o.e(42706)]).then(o.bind(o, 751620));
                return i.showSimpleDialog(e, i.renameModule, t)
            }
            o.d(t, {
                showRename: () => i
            })
        },
        697526(e, t, o) {
            "use strict";
            o.d(t, {
                ToolButton: () => h
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(854975);
            const l = n.forwardRef((e, t) => {
                    const {
                        className: o,
                        ...n
                    } = e;
                    return (0, i.jsx)(a.ToolWidgetButton, {
                        ref: t,
                        className: o,
                        "aria-pressed": n.isActive,
                        isPressed: n.isActive,
                        ...n
                    })
                }),
                c = "button-lsC5SBAN",
                h = (0, n.forwardRef)((e, t) => {
                    const {
                        id: o,
                        className: n,
                        icon: s,
                        isActive: h,
                        isGrayed: d,
                        isTransparent: u,
                        onClick: p,
                        buttonHotKey: m,
                        tooltipPosition: g = "vertical",
                        tag: _,
                        tabIndex: v,
                        tooltip: b,
                        ...f
                    } = e, C = "button" === _, w = u ? a.ToolWidgetButton : l;
                    return (0, i.jsx)(w, {
                        "aria-label": C ? b : void 0,
                        ...f,
                        id: o,
                        ref: t,
                        className: r()(c, n),
                        tag: _,
                        isActive: h,
                        isDisabledAppearance: d,
                        icon: s,
                        onClick: p,
                        forceInteractive: !0,
                        tabIndex: v,
                        "data-tooltip": b,
                        tooltipPosition: g,
                        "data-tooltip-hotkey": m
                    })
                })
        },
        396492(e, t, o) {
            "use strict";
            o.d(t, {
                DEFAULT_TOOL_WIDGET_MENU_THEME: () => b,
                ToolWidgetMenu: () => f
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(375349),
                l = o(737769),
                c = o(420955),
                h = o(715639),
                d = o(180189),
                u = o(712480),
                p = o(830268),
                m = o(840297),
                g = o(762304),
                _ = o(752033);
            const v = {
                    button: "button-z2WPFNXn",
                    hover: "hover-z2WPFNXn",
                    clicked: "clicked-z2WPFNXn",
                    accessible: "accessible-z2WPFNXn",
                    arrow: "arrow-z2WPFNXn",
                    arrowWrap: "arrowWrap-z2WPFNXn",
                    isOpened: "isOpened-z2WPFNXn",
                    menuCard: "menuCard-z2WPFNXn"
                },
                b = v;
            class f extends n.PureComponent {
                render() {
                    const {
                        tag: e = "div",
                        id: t,
                        arrow: o,
                        content: n,
                        isDisabled: s,
                        isDrawer: a,
                        isShowTooltip: l,
                        title: d,
                        className: u,
                        hotKey: p,
                        theme: g,
                        drawerBreakpoint: _,
                        tabIndex: v,
                        isClicked: b
                    } = this.props, {
                        isOpened: f
                    } = this.state, w = r()(u, g.button, {
                        "apply-common-tooltip": l || !s,
                        [g.isDisabled]: s,
                        [g.isOpened]: f,
                        [g.clicked]: b
                    }), x = C(n) ? n({
                        isOpened: f
                    }) : n;
                    return "button" === e ? (0, i.jsxs)("button", {
                        type: "button",
                        id: t,
                        className: r()(w, g.accessible),
                        disabled: s,
                        onClick: this._handleClick,
                        title: d,
                        "data-tooltip-hotkey": p,
                        ref: this._handleWrapperRef,
                        onKeyDown: this._handleKeyDown,
                        tabIndex: v,
                        ...(0, h.filterDataProps)(this.props),
                        ...(0, h.filterAriaProps)(this.props),
                        children: [x, o && (0, i.jsx)("div", {
                            className: g.arrow,
                            children: (0, i.jsx)("div", {
                                className: g.arrowWrap,
                                children: (0, i.jsx)(c.ToolWidgetCaret, {
                                    dropped: f
                                })
                            })
                        }), this.state.isOpened && (_ ? (0, i.jsx)(m.MatchMedia, {
                            rule: _,
                            children: e => this._renderContent(e)
                        }) : this._renderContent(a))]
                    }) : (0, i.jsxs)("div", {
                        id: t,
                        className: w,
                        onClick: s ? void 0 : this._handleClick,
                        title: d,
                        "data-tooltip-hotkey": p,
                        ref: this._handleWrapperRef,
                        "data-role": "button",
                        tabIndex: v,
                        onKeyDown: this._handleKeyDown,
                        "aria-haspopup": this.props["aria-haspopup"],
                        ...(0, h.filterDataProps)(this.props),
                        children: [x, o && (0, i.jsx)("div", {
                            className: g.arrow,
                            children: (0, i.jsx)("div", {
                                className: g.arrowWrap,
                                children: (0, i.jsx)(c.ToolWidgetCaret, {
                                    dropped: f
                                })
                            })
                        }), this.state.isOpened && (_ ? (0, i.jsx)(m.MatchMedia, {
                            rule: _,
                            children: e => this._renderContent(e)
                        }) : this._renderContent(a))]
                    })
                }
                componentDidUpdate(e) {
                    !this.props.enableScrollCompensation && e.enableScrollCompensation && (this._destroyScrollCompensationObserver(), this.setState({
                        scrollCompensation: null
                    }))
                }
                componentWillUnmount() {
                    this._destroyScrollCompensationObserver()
                }
                close() {
                    this.props.menuReference ? .current ? .removeEventListener("popup-menu-close-event", this._onPopupCloseOnClick), this._handleToggleDropdown(!1)
                }
                focus() {
                    this._wrapperRef ? .focus()
                }
                update() {
                    null !== this._controller.current && this._controller.current.update()
                }
                _renderContent(e) {
                    const {
                        menuDataName: t,
                        minWidth: o,
                        menuClassName: n,
                        drawerClassName: s,
                        menuRole: a,
                        maxHeight: c,
                        drawerPosition: h = u.DrawerPosition.Bottom,
                        children: m,
                        noMomentumBasedScroll: _,
                        enableScrollCompensation: b
                    } = this.props, {
                        isOpened: f
                    } = this.state, w = {
                        horizontalMargin: this.props.horizontalMargin || 0,
                        verticalMargin: this.props.verticalMargin || 2,
                        verticalAttachEdge: this.props.verticalAttachEdge,
                        horizontalAttachEdge: this.props.horizontalAttachEdge,
                        verticalDropDirection: this.props.verticalDropDirection,
                        horizontalDropDirection: this.props.horizontalDropDirection,
                        matchButtonAndListboxWidths: this.props.matchButtonAndListboxWidths
                    }, x = Boolean(f && e && h), T = C(m) ? m({
                        isDrawer: x
                    }) : m;
                    return x ? (0, i.jsx)(d.DrawerManager, {
                        children: (0, i.jsx)(u.Drawer, {
                            className: s,
                            reference: this.props.drawerReference,
                            onClose: this._handleClose,
                            position: h,
                            "data-name": t,
                            children: T
                        })
                    }) : (0, i.jsx)(l.PopupMenu, {
                        reference: this.props.menuReference,
                        scrollWrapReference: b ? this._handleScrollWrapRef : void 0,
                        role: a,
                        controller: this._controller,
                        closeOnClickOutside: this.props.closeOnClickOutside,
                        doNotCloseOn: this,
                        isOpened: f,
                        minWidth: o,
                        onClose: this._handleClose,
                        position: (0, p.getPopupPositioner)(this._wrapperRef, w),
                        className: r()(n, (0, g.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") && v.menuCard),
                        maxHeight: c,
                        dataQaId: t,
                        tabIndex: "div" !== this.props.tag ? -1 : void 0,
                        onOpen: this._handleOpen,
                        onKeyDown: this.props.onMenuKeyDown,
                        onFocus: this._handleMenuFocus,
                        noMomentumBasedScroll: _,
                        children: b ? (0, i.jsx)("div", {
                            style: this.state.scrollCompensation ? {
                                marginInlineEnd: this.state.scrollCompensation
                            } : void 0,
                            children: T
                        }) : T
                    })
                }
                constructor(e) {
                    super(e), this._wrapperRef = null, this._scrollWrapRef = null, this._scrollCompensationObserver = null, this._controller = n.createRef(), this._onPopupCloseOnClick = e => {
                        "keyboard" === e.detail.clickType && this.focus()
                    }, this._handleMenuFocus = e => {
                        e.relatedTarget === this._wrapperRef && this.setState(e => ({ ...e,
                            isOpenedByButton: !0
                        })), this.props.onMenuFocus ? .(e)
                    }, this._handleWrapperRef = e => {
                        this._wrapperRef = e, this.props.reference && this.props.reference(e)
                    }, this._handleScrollWrapRef = e => {
                        this._scrollWrapRef = e, this._syncScrollCompensationObserver(), this._updateScrollCompensation()
                    }, this._syncScrollCompensationObserver = () => {
                        this._destroyScrollCompensationObserver(), this.props.enableScrollCompensation && null !== this._scrollWrapRef && (this._scrollCompensationObserver = new ResizeObserver(this._updateScrollCompensation), this._scrollCompensationObserver.observe(this._scrollWrapRef))
                    }, this._destroyScrollCompensationObserver = () => {
                        null !== this._scrollCompensationObserver && (this._scrollCompensationObserver.disconnect(), this._scrollCompensationObserver = null)
                    }, this._updateScrollCompensation = () => {
                        if (null === this._scrollWrapRef) return void this.setState({
                            scrollCompensation: null
                        });
                        const e = this._scrollWrapRef.offsetWidth - this._scrollWrapRef.clientWidth,
                            t = e > 0 ? -e + "px" : null;
                        this.setState({
                            scrollCompensation: t
                        })
                    }, this._handleOpen = () => {
                        "div" !== this.props.tag && (this.setState(e => ({ ...e,
                            isOpenedByButton: !1
                        })), this.props.menuReference ? .current ? .addEventListener("popup-menu-close-event", this._onPopupCloseOnClick), this._controller.current ? .focus())
                    }, this._handleClick = e => {
                        e.target instanceof Node && e.currentTarget.contains(e.target) && (this._handleToggleDropdown(void 0, (0, _.isKeyboardClick)(e)), this.props.onClick && this.props.onClick(e, !this.state.isOpened))
                    }, this._handleToggleDropdown = (e, t = !1) => {
                        const {
                            onClose: o,
                            onOpen: i
                        } = this.props, {
                            isOpened: n
                        } = this.state, s = "boolean" == typeof e ? e : !n;
                        this.setState({
                            isOpened: s,
                            shouldReturnFocus: !!s && t
                        }), s && i && i(), !s && o && o()
                    }, this._handleClose = () => {
                        this.close()
                    }, this._handleKeyDown = e => {
                        const {
                            orientation: t = "horizontal"
                        } = this.props;
                        if (e.defaultPrevented) return;
                        if (!(e.target instanceof Node)) return;
                        const o = (0, a.hashFromEvent)(e);
                        if (e.currentTarget.contains(e.target)) switch (o) {
                            case 40:
                                if ("div" === this.props.tag || "horizontal" !== t) return;
                                if (this.state.isOpened) return;
                                e.preventDefault(), this._handleToggleDropdown(!0, !0);
                                break;
                            case 27:
                                if (!this.state.isOpened || !this.props.closeOnEsc) return;
                                e.preventDefault(), e.stopPropagation(), this._handleToggleDropdown(!1)
                        } else {
                            if ("div" === this.props.tag) return;
                            switch (o) {
                                case 27:
                                    {
                                        e.preventDefault();
                                        const {
                                            shouldReturnFocus: t,
                                            isOpenedByButton: o
                                        } = this.state;this._handleToggleDropdown(!1),
                                        t && o && this._wrapperRef ? .focus();
                                        break
                                    }
                            }
                        }
                    }, this.state = {
                        isOpened: !1,
                        shouldReturnFocus: !1,
                        isOpenedByButton: !1,
                        scrollCompensation: null
                    }
                }
            }

            function C(e) {
                return "function" == typeof e
            }
            f.defaultProps = {
                arrow: !0,
                closeOnClickOutside: !0,
                theme: v
            }
        },
        357097(e, t, o) {
            "use strict";
            o.d(t, {
                Toolbar: () => u
            });
            var i = o(413274),
                n = o(779474),
                s = o(826408),
                r = o(696896),
                a = o(375349),
                l = o(653868),
                c = o(706360),
                h = o(668806),
                d = o(823034);
            const u = (0, n.forwardRef)(function(e, t) {
                const {
                    onKeyDown: o,
                    orientation: u,
                    blurOnEscKeydown: p = !0,
                    blurOnClick: m = !0,
                    ...g
                } = e, _ = (0, h.useFunctionalRefObject)(t);
                return (0, n.useLayoutEffect)(() => {
                    const e = (0, s.ensureNotNull)(_.current),
                        t = () => {
                            const t = (0,
                                l.queryTabbableElements)(e).sort(l.navigationOrderComparator);
                            if (0 === t.length) {
                                const [t] = (0, l.queryFocusableElements)(e).sort(l.navigationOrderComparator);
                                if (void 0 === t) return;
                                (0, c.becomeMainElement)(t)
                            }
                            if (t.length > 1) {
                                const [, ...e] = t;
                                for (const t of e)(0, c.becomeSecondaryElement)(t)
                            }
                        };
                    return window.addEventListener("keyboard-navigation-activation", t), () => window.removeEventListener("keyboard-navigation-activation", t)
                }, []), (0, i.jsx)("div", { ...d.MouseClickAutoBlurHandler.attributes(m),
                    ...g,
                    role: "toolbar",
                    "aria-orientation": u,
                    ref: _,
                    onKeyDown: (0, r.createSafeMulticastEventHandler)(function(e) {
                        if (e.defaultPrevented) return;
                        if (!(document.activeElement instanceof HTMLElement)) return;
                        const t = (0, a.hashFromEvent)(e);
                        if (p && 27 === t) return e.preventDefault(), void document.activeElement.blur();
                        if ("vertical" !== u && 37 !== t && 39 !== t) return;
                        if ("vertical" === u && 38 !== t && 40 !== t) return;
                        const o = e.currentTarget,
                            i = (0, l.queryFocusableElements)(o).sort(l.navigationOrderComparator);
                        if (0 === i.length) return;
                        const n = i.indexOf(document.activeElement);
                        if (-1 === n) return;
                        e.preventDefault();
                        const s = () => {
                                const e = (n + i.length - 1) % i.length;
                                (0, c.becomeSecondaryElement)(i[n]), (0, c.becomeMainElement)(i[e]), i[e].focus()
                            },
                            r = () => {
                                const e = (n + i.length + 1) % i.length;
                                (0, c.becomeSecondaryElement)(i[n]), (0, c.becomeMainElement)(i[e]), i[e].focus()
                            };
                        switch ((0, l.mapKeyCodeToDirection)(t)) {
                            case l.NavigationDirection.InlinePrev:
                                "vertical" !== u && s();
                                break;
                            case l.NavigationDirection.InlineNext:
                                "vertical" !== u && r();
                                break;
                            case l.NavigationDirection.BlockPrev:
                                "vertical" === u && s();
                                break;
                            case l.NavigationDirection.BlockNext:
                                "vertical" === u && r()
                        }
                    }, o),
                    "data-tooltip-show-on-focus": "true"
                })
            })
        },
        828736(e, t, o) {
            "use strict";
            o.d(t, {
                VerticalScroll: () => y
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(867481),
                l = o(710509),
                c = o(289237),
                h = o(14115);
            const d = "wrap-ZZBfTDg8",
                u = "scrollWrap-ZZBfTDg8",
                p = "noScrollBar-ZZBfTDg8",
                m = "content-ZZBfTDg8",
                g = "icon-ZZBfTDg8",
                _ = "scrollBot-ZZBfTDg8",
                v = "scrollTop-ZZBfTDg8",
                b = "isVisible-ZZBfTDg8",
                f = "iconWrap-ZZBfTDg8",
                C = "fadeBot-ZZBfTDg8",
                w = "fadeTop-ZZBfTDg8";
            var x = o(795886),
                T = o.n(x);
            class y extends n.PureComponent {
                componentDidMount() {
                    this._checkButtonsVisibility()
                }
                componentDidUpdate(e, t) {
                    t.heightWrap === this.state.heightWrap && t.heightContent === this.state.heightContent || this._handleScroll()
                }
                currentPosition() {
                    return this._scroll ? this._scroll.scrollTop : 0
                }
                isAtTop() {
                    return this.currentPosition() <= 1
                }
                isAtBot() {
                    return this.currentPosition() + this.state.heightWrap >= this.state.heightContent - 1
                }
                animateTo(e, t = c.dur) {
                    const o = this._scroll;
                    o && (0, l.doAnimate)({
                        onStep(e, t) {
                            o.scrollTop = t
                        },
                        from: o.scrollTop,
                        to: Math.round(e),
                        easing: c.easingFunc.easeInOutCubic,
                        duration: t
                    })
                }
                render() {
                    const {
                        children: e,
                        isVisibleScrollbar: t,
                        isVisibleFade: o,
                        isVisibleButtons: n,
                        onMouseOver: s,
                        onMouseOut: l
                    } = this.props, {
                        heightContent: c,
                        heightWrap: x,
                        isVisibleBotButton: y,
                        isVisibleTopButton: S
                    } = this.state;
                    return (0, i.jsx)(h.Measure, {
                        onResize: this._handleResizeWrap,
                        children: L => (0, i.jsxs)("div", {
                            className: d,
                            onMouseOver: s,
                            onMouseOut: l,
                            ref: L,
                            children: [(0, i.jsx)("div", {
                                className: r()(u, {
                                    [p]: !t
                                }),
                                onScroll: this._handleScroll,
                                ref: e => this._scroll = e,
                                children: (0, i.jsx)(h.Measure, {
                                    onResize: this._handleResizeContent,
                                    children: t => (0, i.jsx)("div", {
                                        className: m,
                                        ref: t,
                                        children: e
                                    })
                                })
                            }), o && (0, i.jsx)("div", {
                                className: r()(w, {
                                    [b]: S && c > x
                                })
                            }), o && (0, i.jsx)("div", {
                                className: r()(C, {
                                    [b]: y && c > x
                                })
                            }), n && (0, i.jsx)("div", {
                                className: r()(v, {
                                    [b]: S && c > x
                                }),
                                onClick: this._handleScrollTop,
                                children: (0, i.jsx)("div", {
                                    className: f,
                                    children: (0, i.jsx)(a.Icon, {
                                        icon: T(),
                                        className: g
                                    })
                                })
                            }), n && (0, i.jsx)("div", {
                                className: r()(_, {
                                    [b]: y && c > x
                                }),
                                onClick: this._handleScrollBot,
                                children: (0, i.jsx)("div", {
                                    className: f,
                                    children: (0, i.jsx)(a.Icon, {
                                        icon: T(),
                                        className: g
                                    })
                                })
                            })]
                        })
                    })
                }
                constructor(e) {
                    super(e), this._scroll = null, this._handleScrollTop = () => {
                        this.animateTo(Math.max(0, this.currentPosition() - (this.state.heightWrap - 50)))
                    }, this._handleScrollBot = () => {
                        this.animateTo(Math.min((this.state.heightContent || 0) - (this.state.heightWrap || 0), this.currentPosition() + (this.state.heightWrap - 50)))
                    }, this._handleResizeWrap = ([e]) => {
                        this.setState({
                            heightWrap: e.contentRect.height
                        })
                    }, this._handleResizeContent = ([e]) => {
                        this.setState({
                            heightContent: e.contentRect.height
                        })
                    }, this._handleScroll = () => {
                        const {
                            onScroll: e
                        } = this.props;
                        e && e(this.currentPosition(), this.isAtTop(), this.isAtBot()), this._checkButtonsVisibility()
                    }, this._checkButtonsVisibility = () => {
                        const {
                            isVisibleTopButton: e,
                            isVisibleBotButton: t
                        } = this.state, o = this.isAtTop(), i = this.isAtBot();
                        o || e ? o && e && this.setState({
                            isVisibleTopButton: !1
                        }) : this.setState({
                            isVisibleTopButton: !0
                        }), i || t ? i && t && this.setState({
                            isVisibleBotButton: !1
                        }) : this.setState({
                            isVisibleBotButton: !0
                        })
                    }, this.state = {
                        heightContent: 0,
                        heightWrap: 0,
                        isVisibleBotButton: !1,
                        isVisibleTopButton: !1
                    }
                }
            }
            y.defaultProps = {
                isVisibleScrollbar: !0
            }
        },
        878540(e, t, o) {
            "use strict";
            o.d(t, {
                usePromise: () => s
            });
            var i = o(779474),
                n = o(946073);

            function s(e, t, o) {
                const [s, r] = (0, i.useState)(null);
                return (0, i.useEffect)(() => {
                    const o = new AbortController;
                    let i = null;
                    return (0, n.respectAbort)(o.signal, e()).then(e => r(() => i = e)).catch(n.skipAbortError), () => {
                        o.abort(), i && t && t(i)
                    }
                }, o ? [...o] : void 0), s
            }
        },
        729284(e, t, o) {
            "use strict";
            o.d(t, {
                useProperty: () => n
            });
            var i = o(779474);
            const n = e => {
                const [t, o] = (0, i.useState)(e.value());
                return (0, i.useEffect)(() => {
                    const t = e => {
                        o(e.value())
                    };
                    t(e);
                    const i = {};
                    return e.subscribe(i, t), () => e.unsubscribe(i, t)
                }, [e]), t
            }
        },
        482514(e, t, o) {
            "use strict";
            o.d(t, {
                useWatchedValueReadonly: () => s
            });
            var i = o(779474),
                n = o(921261);
            const s = (e, t = !1, o = []) => {
                const s = "watchedValue" in e ? e.watchedValue : void 0,
                    r = "defaultValue" in e ? e.defaultValue : e.watchedValue.value(),
                    [a, l] = (0, i.useState)(s ? s.value() : r);
                return (t ? n.useIsomorphicLayoutEffect : i.useEffect)(() => {
                    if (s) {
                        l(s.value());
                        const e = e => l(e);
                        return s.subscribe(e), () => s.unsubscribe(e)
                    }
                    return () => {}
                }, [s, ...o]), a
            }
        },
        250575(e, t, o) {
            "use strict";
            o.d(t, {
                useWatchedValue: () => n
            });
            var i = o(779474);
            const n = (e, t = []) => {
                const [o, n] = (0, i.useState)(e.value());
                return (0, i.useEffect)(() => {
                    const t = e => n(e);
                    return e.subscribe(t), () => e.unsubscribe(t)
                }, [e, ...t]), [o, t => e.setValue(t)]
            }
        },
        177384(e, t, o) {
            "use strict";

            function i(e, t) {
                return "" === e || -1 !== t.toLowerCase().indexOf(e.toLowerCase())
            }
            o.d(t, {
                autocompleteFilter: () => i
            })
        },
        710226(e, t, o) {
            "use strict";
            o.d(t, {
                ColorPicker: () => _e
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(93738),
                l = o(256489),
                c = o(296023),
                h = o(141182),
                d = o(826408),
                u = o(756067),
                p = o(737769),
                m = o(820619),
                g = o(820276),
                _ = o(258551),
                v = o(558979),
                b = o.n(v);
            const f = "swatches-eiCk7Q2h",
                C = "swatch-eiCk7Q2h",
                w = "hover-eiCk7Q2h",
                x = "empty-eiCk7Q2h",
                T = "white-eiCk7Q2h",
                y = "selected-eiCk7Q2h",
                S = "contextItem-eiCk7Q2h",
                L = "row-eiCk7Q2h";

            function k(e) {
                const {
                    color: t,
                    selected: s,
                    label: l,
                    onSelect: c,
                    onSwatchRemove: h
                } = e, [v, f] = (0, n.useState)(!1), [L, k] = (0, _.useRovingTabindexElement)(null), A = Boolean(h) && !u.isAnyMobile;
                return (0, i.jsxs)(n.Fragment, {
                    children: [(0, i.jsx)("button", {
                        ref: L,
                        style: t ? {
                            color: t
                        } : void 0,
                        className: r()(C, v && w, s && y, !t && x, String(t).toLowerCase() === g.white && T),
                        onClick: function() {
                            c(t)
                        },
                        onContextMenu: A ? E : void 0,
                        tabIndex: k,
                        "aria-label": l,
                        "aria-pressed": Boolean(s),
                        "data-role": "swatch"
                    }), A && (0, i.jsx)(p.PopupMenu, {
                        isOpened: v,
                        onClose: E,
                        position: function() {
                            const e = (0, d.ensureNotNull)(L.current).getBoundingClientRect();
                            return {
                                x: e.left,
                                y: e.top + e.height + 4
                            }
                        },
                        onClickOutside: E,
                        children: (0, i.jsx)(m.PopupMenuItem, {
                            className: S,
                            label: a.t(null, void 0, o(82153)),
                            icon: b(),
                            onClick: function() {
                                E(), (0, d.ensureDefined)(h)()
                            },
                            dontClosePopup: !0
                        })
                    })]
                });

                function E() {
                    f(!v)
                }
            }

            function A(e) {
                const {
                    colors: t,
                    labels: o,
                    color: n,
                    children: s,
                    onSelect: r,
                    onRemoveCustomColor: a
                } = e;
                if (!t) return null;
                const l = n ? (0, h.parseRgb)(String(n)) : void 0,
                    d = (0, c.default)(t, 10);
                return (0, i.jsxs)("div", {
                    className: f,
                    children: [d.map((e, t) => (0, i.jsx)("div", {
                        className: L,
                        "data-role": "row",
                        children: e.map((e, n) => (0, i.jsx)(k, {
                            color: e,
                            label: E(e, 10 * t + n, o),
                            selected: l && (0, h.areEqualRgb)(l, (0, h.parseRgb)(String(e))),
                            onSelect: u,
                            onSwatchRemove: a ? () => function(e, t) {
                                const o = 10 * e + t;
                                a ? .(o)
                            }(t, n) : void 0
                        }, String(e) + n))
                    }, t)), s]
                });

                function u(e) {
                    r && r(e)
                }
            }

            function E(e, t, o) {
                return e ? o ? .[t] ? ? (0, g.getCustomColorLabel)(e, t + 1) : (0, g.getEmptySwatchLabel)()
            }
            var M = o(974555),
                D = o(850967),
                P = o(340226);

            function B(e) {
                const t = `Invalid RGB color: ${e}`;
                if (null === e) throw new Error(t);
                const o = e.match(/^#?([a-f0-9]{2})([a-f0-9]{2})([a-f0-9]{2})$/i);
                if (null === o) throw new Error(t);
                const [, i, n, s] = o;
                if (!i || !n || !s) throw new Error(t);
                const r = parseInt(i, 16) / 255,
                    a = parseInt(n, 16) / 255,
                    l = parseInt(s, 16) / 255,
                    c = Math.max(r, a, l),
                    h = Math.min(r, a, l);
                let d;
                const u = c,
                    p = c - h,
                    m = 0 === c ? 0 : p / c;
                if (c === h) d = 0;
                else {
                    switch (c) {
                        case r:
                            d = (a - l) / p + (a < l ? 6 : 0);
                            break;
                        case a:
                            d = (l - r) / p + 2;
                            break;
                        case l:
                            d = (r - a) / p + 4;
                            break;
                        default:
                            d = 0
                    }
                    d /= 6
                }
                return {
                    h: d,
                    s: m,
                    v: u
                }
            }
            var N = o(587168),
                I = o(375349),
                j = o(708718);
            const F = "saturation-U2tJ4QZS",
                R = "pointer-U2tJ4QZS",
                W = "accessible-U2tJ4QZS",
                V = [37, 39, 38, 40],
                O = .01;
            class z extends n.PureComponent {
                render() {
                    const {
                        className: e,
                        hsv: {
                            h: t,
                            s: o,
                            v: n
                        }
                    } = this.props, s = `hsl(${360*t}, 100%, 50%)`;
                    return (0, i.jsx)("div", {
                        tabIndex: 0,
                        className: r()(W, e),
                        onKeyDown: this._handleKeyDown,
                        children: (0, i.jsx)("div", {
                            className: F,
                            style: {
                                backgroundColor: s
                            },
                            ref: this._refContainer,
                            onMouseDown: this._mouseDown,
                            onTouchStart: this._handleTouch,
                            onTouchMove: this._handleTouch,
                            children: (0, i.jsx)("div", {
                                className: R,
                                style: {
                                    left: 100 * o + "%",
                                    top: 100 * (1 - n) + "%"
                                }
                            })
                        })
                    })
                }
                constructor(...e) {
                    super(...e), this._container = null, this._refContainer = e => {
                        this._container = e
                    }, this._handlePosition = e => {
                        const {
                            hsv: {
                                h: t
                            },
                            onChange: o
                        } = this.props;
                        if (!o) return;
                        const i = (0, d.ensureNotNull)(this._container).getBoundingClientRect(),
                            n = e.clientX - i.left,
                            s = e.clientY - i.top;
                        o({
                            h: t,
                            s: (0, j.clamp)(n / i.width, 0, 1),
                            v: (0, j.clamp)(1 - s / i.height, 0, 1)
                        })
                    }, this._handleKeyDown = e => {
                        const {
                            hsv: {
                                h: t,
                                s: o,
                                v: i
                            },
                            onChange: n
                        } = this.props, s = (0, I.hashFromEvent)(e);
                        if (!n || !V.includes(s)) return;
                        if (37 === s || 39 === s) {
                            return void n({
                                h: t,
                                s: (0, j.clamp)(37 === s ? o - O : o + O, 0, 1),
                                v: i
                            })
                        }
                        n({
                            h: t,
                            s: o,
                            v: (0, j.clamp)(40 === s ? i - O : i + O, 0, 1)
                        })
                    }, this._mouseDown = e => {
                        window.addEventListener("mouseup", this._mouseUp), window.addEventListener("mousemove", this._mouseMove)
                    }, this._mouseUp = e => {
                        window.removeEventListener("mousemove", this._mouseMove), window.removeEventListener("mouseup", this._mouseUp), this._handlePosition(e)
                    }, this._mouseMove = (0, N.default)(this._handlePosition, 100), this._handleTouch = e => {
                        this._handlePosition(e.nativeEvent.touches[0])
                    }
                }
            }
            const H = "hue-YzYamfXq",
                U = "pointer-YzYamfXq",
                Z = "accessible-YzYamfXq",
                K = "pointerContainer-YzYamfXq";
            class G extends n.PureComponent {
                render() {
                    const {
                        className: e,
                        hsv: {
                            h: t
                        }
                    } = this.props;
                    return (0, i.jsx)("div", {
                        className: r()(H, Z, e),
                        tabIndex: 0,
                        onKeyDown: this._handleKeyDown,
                        children: (0, i.jsx)("div", {
                            className: K,
                            ref: this._refContainer,
                            onMouseDown: this._mouseDown,
                            onTouchStart: this._handleTouch,
                            onTouchMove: this._handleTouch,
                            children: (0, i.jsx)("div", {
                                className: U,
                                style: {
                                    top: 100 * t + "%"
                                }
                            })
                        })
                    })
                }
                constructor(...e) {
                    super(...e), this._container = null, this._refContainer = e => {
                        this._container = e
                    }, this._handlePosition = e => {
                        const {
                            hsv: {
                                s: t,
                                v: o
                            },
                            onChange: i
                        } = this.props;
                        if (!i) return;
                        const n = (0, d.ensureNotNull)(this._container).getBoundingClientRect(),
                            s = e.clientY - n.top;
                        i({
                            h: (0, j.clamp)(s / n.height, 0, 1),
                            s: t,
                            v: o
                        })
                    }, this._handleKeyDown = e => {
                        const {
                            hsv: {
                                h: t,
                                s: o,
                                v: i
                            },
                            onChange: n
                        } = this.props, s = (0, I.hashFromEvent)(e);
                        if (!n || 38 !== s && 40 !== s) return;
                        n({
                            h: (0, j.clamp)(38 === s ? t - .01 : t + .01, 0, 1),
                            s: o,
                            v: i
                        })
                    }, this._mouseDown = e => {
                        window.addEventListener("mouseup", this._mouseUp), window.addEventListener("mousemove", this._mouseMove)
                    }, this._mouseUp = e => {
                        window.removeEventListener("mousemove", this._mouseMove), window.removeEventListener("mouseup", this._mouseUp), this._handlePosition(e)
                    }, this._mouseMove = (0, N.default)(this._handlePosition, 100), this._handleTouch = e => {
                        this._handlePosition(e.nativeEvent.touches[0])
                    }
                }
            }
            const q = "container-SYCRNWvr",
                $ = "form-SYCRNWvr",
                X = "swatch-SYCRNWvr",
                Q = "white-SYCRNWvr",
                Y = "inputWrap-SYCRNWvr",
                J = "inputHash-SYCRNWvr",
                ee = "input-SYCRNWvr",
                te = "buttonWrap-SYCRNWvr",
                oe = "hueSaturationWrap-SYCRNWvr",
                ie = "saturation-SYCRNWvr",
                ne = "hue-SYCRNWvr",
                se = "#000000",
                re = a.t(null, {
                    context: "Color Picker"
                }, o(803478));
            class ae extends n.PureComponent {
                componentDidMount() {
                    u.isAnyMobile || this._inputRef.current ? .focus()
                }
                render() {
                    const {
                        color: e,
                        hsv: t,
                        inputColor: o
                    } = this.state;
                    return (0, i.jsxs)("div", {
                        className: q,
                        children: [(0, i.jsxs)("div", {
                            className: $,
                            children: [(0, i.jsx)("div", {
                                className: r()(X, String(e).toLowerCase() === g.white && Q),
                                style: {
                                    backgroundColor: e
                                }
                            }), (0, i.jsxs)("div", {
                                className: Y,
                                children: [(0, i.jsx)("span", {
                                    className: J,
                                    children: "#"
                                }), (0, i.jsx)("input", {
                                    ref: this._inputRef,
                                    type: "text",
                                    className: ee,
                                    value: o,
                                    onChange: this._handleInput
                                })]
                            }), (0, i.jsx)("div", {
                                className: te,
                                children: (0, i.jsx)(D.Button, {
                                    size: P.ButtonSize.Small,
                                    onClick: this._handleAddColor,
                                    children: re
                                })
                            })]
                        }), (0, i.jsxs)("div", {
                            className: oe,
                            children: [(0, i.jsx)(z, {
                                className: ie,
                                hsv: t,
                                onChange: this._handleHSV
                            }), (0, i.jsx)(G, {
                                className: ne,
                                hsv: t,
                                onChange: this._handleHSV
                            })]
                        })]
                    })
                }
                constructor(e) {
                    super(e), this._inputRef = n.createRef(), this._handleHSV = e => {
                        const t = function(e) {
                            const {
                                h: t,
                                s: o,
                                v: i
                            } = e;
                            let n, s, r;
                            const a = Math.floor(6 * t),
                                l = 6 * t - a,
                                c = i * (1 - o),
                                h = i * (1 - l * o),
                                d = i * (1 - (1 - l) * o);
                            switch (a % 6) {
                                case 0:
                                    n = i, s = d, r = c;
                                    break;
                                case 1:
                                    n = h, s = i, r = c;
                                    break;
                                case 2:
                                    n = c, s = i, r = d;
                                    break;
                                case 3:
                                    n = c, s = h, r = i;
                                    break;
                                case 4:
                                    n = d, s = c, r = i;
                                    break;
                                case 5:
                                    n = i, s = c, r = h;
                                    break;
                                default:
                                    n = 0, s = 0, r = 0
                            }
                            return "#" + [255 * n, 255 * s, 255 * r].map(e => ("0" + Math.round(e).toString(16)).replace(/.+?([a-f0-9]{2})$/i, "$1")).join("")
                        }(e) || se;
                        this.setState({
                            color: t,
                            inputColor: le(t),
                            hsv: e
                        }), this.props.onSelect(t)
                    }, this._handleInput = e => {
                        const t = le(e.currentTarget.value);
                        try {
                            const e = B(t),
                                o = `#${t}`;
                            this.setState({
                                color: o,
                                inputColor: t,
                                hsv: e
                            }), this.props.onSelect(o)
                        } catch (e) {
                            this.setState({
                                inputColor: t
                            })
                        }
                    }, this._handleAddColor = () => this.props.onAdd(this.state.color);
                    const t = e.color || se;
                    this.state = {
                        color: t,
                        inputColor: le(t),
                        hsv: B(t)
                    }
                }
            }

            function le(e) {
                return e.replace(/^#/, "")
            }
            const ce = "container-hxTZb5k0",
                he = "sectionTitle-hxTZb5k0",
                de = "separator-hxTZb5k0",
                ue = "customButton-hxTZb5k0",
                pe = "accessible-hxTZb5k0",
                me = a.t(null, {
                    context: "Color Picker"
                }, o(206114)),
                ge = a.t(null, {
                    context: "Color Picker"
                }, o(77309));

            function _e(e) {
                const {
                    color: t,
                    opacity: o,
                    selectCustom: s,
                    selectOpacity: a,
                    customColors: c,
                    onRemoveCustomColor: h,
                    onToggleCustom: d,
                    onOpacityChange: u,
                    menu: p
                } = e, [m, _] = (0, n.useState)(!1), v = "number" == typeof o ? o : 1, [b, f] = (0, l.useRowsNavigation)(), C = g.getBasicLabels(), w = g.getExtendedLabels();
                return (0, n.useLayoutEffect)(() => {
                    p && p.update()
                }, [a, p]), m ? (0, i.jsx)(ae, {
                    color: t,
                    onSelect: x,
                    onAdd: function(t) {
                        _(!1), d ? .(!1);
                        const {
                            onAddColor: o
                        } = e;
                        o && o(t)
                    }
                }) : (0, i.jsxs)("div", {
                    className: ce,
                    children: [(0, i.jsxs)("div", {
                        ref: b,
                        onKeyDown: f,
                        children: [(0, i.jsx)(A, {
                            colors: g.basic,
                            labels: C,
                            color: t,
                            onSelect: x
                        }), (0, i.jsx)(A, {
                            colors: g.extended,
                            labels: w,
                            color: t,
                            onSelect: x
                        }), (0, i.jsx)("div", {
                            className: de
                        }), (0, i.jsx)(A, {
                            colors: c,
                            color: t,
                            onSelect: x,
                            onRemoveCustomColor: h,
                            children: s && (0, i.jsx)(i.Fragment, {
                                children: c ? .length ? (0, i.jsx)("button", {
                                    title: me,
                                    "aria-label": me,
                                    onClick: T,
                                    className: r()(ue, pe, "apply-common-tooltip"),
                                    tabIndex: -1
                                }) : (0, i.jsx)("div", {
                                    "data-role": "row",
                                    children: (0, i.jsx)("button", {
                                        title: me,
                                        "aria-label": me,
                                        onClick: T,
                                        className: r()(ue, pe, "apply-common-tooltip"),
                                        tabIndex: -1
                                    })
                                })
                            })
                        })]
                    }), a && (0, i.jsxs)(n.Fragment, {
                        children: [(0, i.jsx)("div", {
                            className: he,
                            children: ge
                        }), (0, i.jsx)(M.Opacity, {
                            color: t,
                            opacity: v,
                            onChange: function(e) {
                                u && u(e)
                            }
                        })]
                    })]
                });

                function x(t) {
                    const {
                        onColorChange: o
                    } = e;
                    o && o(t, m)
                }

                function T(e) {
                    _(!0), d ? .(!0)
                }
            }
        },
        974555(e, t, o) {
            "use strict";
            o.d(t, {
                Opacity: () => C
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(826408),
                l = o(708718),
                c = o(375349);
            const h = "opacity-HrZVgU1R",
                d = "opacitySlider-HrZVgU1R",
                u = "opacitySliderGradient-HrZVgU1R",
                p = "pointer-HrZVgU1R",
                m = "dragged-HrZVgU1R",
                g = "opacityPointerWrap-HrZVgU1R",
                _ = "opacityInputWrap-HrZVgU1R",
                v = "opacityInput-HrZVgU1R",
                b = "opacityInputPercent-HrZVgU1R",
                f = "accessible-HrZVgU1R";
            class C extends n.PureComponent {
                componentWillUnmount() {
                    null !== this._raf && (cancelAnimationFrame(this._raf), this._raf = null), this._dragUnsubscribe()
                }
                render() {
                    const {
                        color: e,
                        opacity: t,
                        hideInput: o,
                        disabled: n
                    } = this.props, {
                        inputOpacity: s,
                        isPointerDragged: a
                    } = this.state, l = {
                        color: e || void 0
                    };
                    return (0, i.jsxs)("div", {
                        className: h,
                        children: [(0, i.jsxs)("div", {
                            className: r()(d, f),
                            style: l,
                            tabIndex: n ? -1 : 0,
                            ref: this._refContainer,
                            onMouseDown: this._onSliderClick,
                            onTouchStart: this._onTouchStart,
                            onTouchMove: this._handleTouch,
                            onTouchEnd: this._handleTouchEnd,
                            onKeyDown: this._handleKeyDown,
                            "aria-disabled": n,
                            children: [(0, i.jsx)("div", {
                                className: u,
                                style: {
                                    backgroundImage: `linear-gradient(90deg, transparent, ${e})`
                                }
                            }), (0, i.jsx)("div", {
                                className: g,
                                children: (0, i.jsx)("div", {
                                    className: r()(p, a && m),
                                    style: {
                                        left: 100 * t + "%"
                                    },
                                    ref: this._refPointer
                                })
                            })]
                        }), !o && (0, i.jsxs)("div", {
                            className: _,
                            children: [(0, i.jsx)("input", {
                                type: "text",
                                className: v,
                                value: s,
                                onChange: this._handleInput
                            }), (0, i.jsx)("span", {
                                className: b,
                                children: "%"
                            })]
                        })]
                    })
                }
                _dragSubscribe() {
                    const e = (0, a.ensureNotNull)(this._container).ownerDocument;
                    e && (e.addEventListener("mouseup", this._mouseUp), e.addEventListener("mousemove", this._mouseMove))
                }
                _dragUnsubscribe() {
                    const e = (0, a.ensureNotNull)(this._container).ownerDocument;
                    e && (e.removeEventListener("mousemove", this._mouseMove), e.removeEventListener("mouseup", this._mouseUp))
                }
                _changeOpacity(e) {
                    this.setState({
                        inputOpacity: e.toString()
                    }), this.props.onChange(e / 100)
                }
                constructor(e) {
                    super(e), this._container = null, this._pointer = null, this._raf = null, this._refContainer = e => {
                        this._container = e
                    }, this._refPointer = e => {
                        this._pointer = e
                    }, this._handlePosition = e => {
                        null === this._raf && (this._raf = requestAnimationFrame(() => {
                            const t = (0, a.ensureNotNull)(this._container),
                                o = (0, a.ensureNotNull)(this._pointer),
                                i = t.getBoundingClientRect(),
                                n = o.offsetWidth,
                                s = e.clientX - n / 2 - i.left,
                                r = (0, l.clamp)(s / (i.width - n), 0, 1);
                            this.setState({
                                inputOpacity: Math.round(100 * r).toString()
                            }), this.props.onChange(r), this._raf = null
                        }))
                    }, this._onSliderClick = e => {
                        this._handlePosition(e.nativeEvent), this._dragSubscribe()
                    }, this._mouseUp = e => {
                        this.setState({
                            isPointerDragged: !1
                        }), this._dragUnsubscribe(), this._handlePosition(e)
                    }, this._mouseMove = e => {
                        this.setState({
                            isPointerDragged: !0
                        }), this._handlePosition(e)
                    }, this._onTouchStart = e => {
                        this._handlePosition(e.nativeEvent.touches[0])
                    }, this._handleTouch = e => {
                        this.setState({
                            isPointerDragged: !0
                        }), this._handlePosition(e.nativeEvent.touches[0])
                    }, this._handleTouchEnd = () => {
                        this.setState({
                            isPointerDragged: !1
                        })
                    }, this._handleInput = e => {
                        const t = e.currentTarget.value,
                            o = Number(t) / 100;
                        this.setState({
                            inputOpacity: t
                        }), Number.isNaN(o) || o > 1 || this.props.onChange(o)
                    }, this._handleKeyDown = e => {
                        const t = (0, c.hashFromEvent)(e);
                        if (37 !== t && 39 !== t) return;
                        e.preventDefault();
                        const o = Number(this.state.inputOpacity);
                        37 === t && 0 !== o && this._changeOpacity(o - 1), 39 === t && 100 !== o && this._changeOpacity(o + 1)
                    }, this.state = {
                        inputOpacity: Math.round(100 * e.opacity).toString(),
                        isPointerDragged: !1
                    }
                }
            }
        },
        820276(e, t, o) {
            "use strict";
            o.d(t, {
                basic: () => c,
                extended: () => u,
                getBasicLabels: () => f,
                getCustomColorLabel: () => x,
                getEmptySwatchLabel: () => w,
                getExtendedLabels: () => C,
                white: () => s
            });
            var i = o(93738),
                n = o(953716);
            const s = n.colorsPalette["color-white"],
                r = ["ripe-red", "tan-orange", "banana-yellow", "iguana-green", "minty-green", "sky-blue", "tv-blue", "deep-blue", "grapes-purple", "berry-pink"],
                a = [200, 300, 400, 500, 600, 700, 800, 900],
                l = a.map(e => `color-cold-gray-${e}`);
            l.unshift("color-white"), l.push("color-black"), r.forEach(e => {
                l.push(`color-${e}-500`)
            });
            const c = l.map(e => n.colorsPalette[e]),
                h = [100, 200, 300, 400, 700, 900],
                d = [];
            h.forEach(e => {
                r.forEach(t => {
                    d.push(`color-${t}-${e}`)
                })
            });
            const u = d.map(e => n.colorsPalette[e]);

            function p(e) {
                return e / 100
            }
            const m = {
                "ripe-red": () => i.t(null, {
                    context: "Color Picker"
                }, o(33916)),
                "tan-orange": () => i.t(null, {
                    context: "Color Picker"
                }, o(910793)),
                "banana-yellow": () => i.t(null, {
                    context: "Color Picker"
                }, o(874549)),
                "iguana-green": () => i.t(null, {
                    context: "Color Picker"
                }, o(557823)),
                "minty-green": () => i.t(null, {
                    context: "Color Picker"
                }, o(808585)),
                "sky-blue": () => i.t(null, {
                    context: "Color Picker"
                }, o(168526)),
                "tv-blue": () => i.t(null, {
                    context: "Color Picker"
                }, o(679579)),
                "deep-blue": () => i.t(null, {
                    context: "Color Picker"
                }, o(857517)),
                "grapes-purple": () => i.t(null, {
                    context: "Color Picker"
                }, o(421049)),
                "berry-pink": () => i.t(null, {
                    context: "Color Picker"
                }, o(407114))
            };

            function g() {
                return r.map(e => m[e]())
            }

            function _(e, t) {
                return i.t(null, {
                    context: "Color Picker",
                    replace: {
                        colorName: e,
                        shade: String(t)
                    }
                }, o(24879))
            }
            let v = null,
                b = null;

            function f() {
                return v ? ? = function() {
                    const e = [i.t(null, {
                            context: "Color Picker"
                        }, o(509673))],
                        t = i.t(null, {
                            context: "Color Picker"
                        }, o(277954));
                    return a.forEach(o => {
                        e.push(_(t, p(o)))
                    }), e.push(i.t(null, {
                        context: "Color Picker"
                    }, o(946451))), e.concat(g())
                }(), v
            }

            function C() {
                return b ? ? = function() {
                    const e = g(),
                        t = [];
                    return h.forEach(o => {
                        e.forEach(e => {
                            t.push(_(e, p(o)))
                        })
                    }), t
                }(), b
            }

            function w() {
                return i.t(null, {
                    context: "Color Picker"
                }, o(419886))
            }

            function x(e, t) {
                return i.t(null, {
                    context: "Color Picker",
                    replace: {
                        position: String(t),
                        color: String(e)
                    }
                }, o(355663))
            }
        },
        154992(e, t, o) {
            "use strict";
            o.d(t, {
                Draggable: () => s,
                PointerBackend: () => r
            });
            var i = o(826408),
                n = o(117429);
            class s {
                destroy() {
                    const e = this._source;
                    e.classList.remove("ui-draggable"), e.classList.remove("ui-draggable-dragging");
                    this._handle.classList.remove("ui-draggable-handle"), this._backend.destroy(), null !== this._helper && (this._helper.raf && cancelAnimationFrame(this._helper.raf), this._helper = null)
                }
                constructor(e) {
                    this._helper = null, this._handleDragStart = e => {
                        if (null !== this._helper) return;
                        const t = this._source;
                        t.classList.add("ui-draggable-dragging");
                        const [o, i] = [(0, n.outerWidth)(t), (0, n.outerHeight)(t)];
                        this._helper = {
                            startTop: parseFloat(t.style.top) || 0,
                            startLeft: parseFloat(t.style.left) || 0,
                            nextTop: null,
                            nextLeft: null,
                            raf: null,
                            size: [o, i],
                            containment: this._containment instanceof HTMLElement ? [parseInt(getComputedStyle(this._containment).borderLeftWidth) + parseInt(getComputedStyle(this._containment).paddingLeft), parseInt(getComputedStyle(this._containment).borderTopWidth) + parseInt(getComputedStyle(this._containment).paddingTop), this._containment.offsetWidth - parseInt(getComputedStyle(this._containment).borderRightWidth) - parseInt(getComputedStyle(this._containment).paddingRight) - parseInt(getComputedStyle(t).marginLeft) - parseInt(getComputedStyle(t).marginRight) - o, this._containment.offsetHeight - parseInt(getComputedStyle(this._containment).borderBottomWidth) - parseInt(getComputedStyle(this._containment).paddingBottom) - parseInt(getComputedStyle(t).marginTop) - parseInt(getComputedStyle(t).marginBottom) - i] : "window" === this._containment ? [window.scrollX, window.scrollY, window.scrollX + document.documentElement.offsetWidth - o, window.scrollY + document.documentElement.offsetHeight - i] : null
                        }, this._start ? .()
                    }, this._handleDragMove = e => {
                        if (null === this._helper) return;
                        const {
                            current: t,
                            initial: o
                        } = e.detail, i = this._source, n = this._helper.nextTop, s = this._helper.nextLeft, r = "y" === this._axis || !1 === this._axis || 0 !== t.movementY;
                        if (r) {
                            const e = this._helper.startTop;
                            isFinite(e) && (this._helper.nextTop = t.clientY - o.clientY + e)
                        }
                        const a = "x" === this._axis || !1 === this._axis || 0 !== t.movementY;
                        if (a) {
                            const e = this._helper.startLeft;
                            isFinite(e) && (this._helper.nextLeft = t.clientX - o.clientX + e)
                        }
                        if (null !== this._helper.containment) {
                            const [e, t, o, i] = this._helper.containment;
                            r && this._helper.nextTop && (this._helper.nextTop = Math.min(this._helper.nextTop, i), this._helper.nextTop = Math.max(this._helper.nextTop, t)), a && this._helper.nextLeft && (this._helper.nextLeft = Math.min(this._helper.nextLeft, o), this._helper.nextLeft = Math.max(this._helper.nextLeft, e))
                        }
                        null !== this._helper.raf || n === this._helper.nextTop && s === this._helper.nextLeft || (this._helper.raf = requestAnimationFrame(() => {
                            null !== this._helper && (null !== this._helper.nextTop && (i.style.top = this._helper.nextTop + "px", this._helper.nextTop = null), null !== this._helper.nextLeft && (i.style.left = this._helper.nextLeft + "px", this._helper.nextLeft = null), this._helper.raf = null)
                        })), this._drag ? .()
                    }, this._handleDragStop = e => {
                        if (null === this._helper) return;
                        this._source.classList.remove("ui-draggable-dragging"), this._helper = null, this._stop ? .()
                    };
                    const t = this._source = e.source;
                    t.classList.add("ui-draggable");
                    const o = this._handle = (e.handle ? t.querySelector(e.handle) : null) ? ? t;
                    o.classList.add("ui-draggable-handle"), this._start = e.start, this._stop = e.stop, this._drag = e.drag, this._backend = new r({
                        handle: o,
                        onDragStart: this._handleDragStart,
                        onDragMove: this._handleDragMove,
                        onDragStop: this._handleDragStop
                    }), this._axis = e.axis ? ? !1, this._containment = e.containment
                }
            }
            class r {
                destroy() {
                    const e = this._handle;
                    e.style.touchAction = "", e.removeEventListener("pointerdown", this._handlePointerDown), e.removeEventListener("pointermove", this._handlePointerMove), e.removeEventListener("pointerup", this._handlePointerUp), e.removeEventListener("pointercancel", this._handlePointerUp), e.removeEventListener("lostpointercapture", this._handlePointerUp),
                        null !== this._initial && (e.releasePointerCapture(this._initial.pointerId), this._initial = null), this._pointerStarted = !1
                }
                _pointerStart() {
                    if (!this._initial) return;
                    const e = this._getEventTarget();
                    this._dispatchEvent(this._createEvent("pointer-drag-start", this._initial)) ? (this._pointerStarted = !0, e.setPointerCapture(this._initial.pointerId)) : this._initial = null
                }
                _pointerDrag(e) {
                    e.preventDefault(), this._dispatchEvent(this._createEvent("pointer-drag-move", e))
                }
                _pointerDistanceMet(e) {
                    return !this._initial || !this._distance || Math.max(Math.abs(this._initial.clientX - e.clientX), Math.abs(this._initial.clientY - e.clientY)) >= this._distance
                }
                _getEventTarget() {
                    return this._rootElement ? ? this._handle
                }
                _dispatchEvent(e) {
                    switch (e.type) {
                        case "pointer-drag-start":
                            this._onDragStart(e);
                            break;
                        case "pointer-drag-move":
                            this._onDragMove(e);
                            break;
                        case "pointer-drag-stop":
                            this._onDragStop(e)
                    }
                    return !e.defaultPrevented
                }
                _createEvent(e, t) {
                    return (0, i.assert)(null !== this._initial), new CustomEvent(e, {
                        bubbles: !0,
                        cancelable: !0,
                        detail: {
                            backend: this,
                            initial: this._initial,
                            current: t
                        }
                    })
                }
                constructor(e) {
                    this._pointerStarted = !1, this._initial = null, this._handlePointerDown = e => {
                        if (null !== this._initial || 0 !== e.button) return;
                        const t = this._handle.ownerDocument.defaultView;
                        if (!(null !== t && e.target instanceof t.Element && this._handle.contains(e.target))) return;
                        if (this._initial = e, !this._distance && (this._pointerStart(), !this._pointerStarted)) return;
                        e.preventDefault();
                        const o = this._getEventTarget();
                        o.addEventListener("pointermove", this._handlePointerMove), o.addEventListener("pointerup", this._handlePointerUp), o.addEventListener("pointercancel", this._handlePointerUp), o.addEventListener("lostpointercapture", this._handleLostPointerCapture)
                    }, this._handleLostPointerCapture = e => {
                        this._getEventTarget() === e.target && this._handlePointerUp(e)
                    }, this._handlePointerMove = e => {
                        if (null !== this._initial && this._initial.pointerId === e.pointerId)
                            if (this._pointerStarted) this._pointerDrag(e);
                            else if (this._pointerDistanceMet(e)) {
                            if (this._pointerStart(), this._pointerStarted) return void this._pointerDrag(e);
                            this._handlePointerUp(e)
                        }
                    }, this._handlePointerUp = e => {
                        if (null === this._initial || this._initial.pointerId !== e.pointerId) return;
                        e.preventDefault();
                        const t = this._getEventTarget();
                        t.removeEventListener("pointermove", this._handlePointerMove), t.removeEventListener("pointerup", this._handlePointerUp), t.removeEventListener("pointercancel", this._handlePointerUp), t.removeEventListener("lostpointercapture", this._handlePointerUp), this._pointerStarted && (this._pointerStarted = !1, t.releasePointerCapture(this._initial.pointerId), this._dispatchEvent(this._createEvent("pointer-drag-stop", e))), this._initial = null
                    };
                    const t = this._handle = e.handle;
                    this._onDragStart = e.onDragStart, this._onDragMove = e.onDragMove, this._onDragStop = e.onDragStop, this._distance = e.distance ? ? 0, this._rootElement = e.rootElement, t.style.touchAction = "none", t.addEventListener("pointerdown", this._handlePointerDown)
                }
            }
        },
        234951(e, t, o) {
            "use strict";
            o.d(t, {
                EmojiListContent: () => g,
                EmojiListContentContext: () => m
            });
            var i = o(413274),
                n = o(779474),
                s = o(271126),
                r = o(914487),
                a = o.n(r);
            const l = "wrapper-WYhiuGIZ";

            function c(e) {
                const {
                    title: t,
                    className: o
                } = e;
                return (0, i.jsx)("div", {
                    className: a()(l, o),
                    children: t
                })
            }
            var h = o(75669),
                d = o(562229),
                u = o(965735);
            const p = "list-IZcGqlx9",
                m = n.createContext(null);

            function g(e) {
                const {
                    listRef: t,
                    outerRef: o,
                    emojiGroups: r,
                    emojiSize: a,
                    onSelect: l,
                    onContentRendered: c,
                    ItemComponent: h,
                    RowComponent: d,
                    height: g
                } = e;
                (0, n.useEffect)(() => t.current ? .resetAfterIndex(0, !0), [r]);
                const v = (0, n.useCallback)(e => "title" === r[e].type ? 30 : a, [r, a]),
                    b = (0, n.useCallback)(({
                        visibleStartIndex: e
                    }) => {
                        const {
                            relatedTitle: t
                        } = r[e];
                        c(t)
                    }, [r, c]),
                    f = Math.min(g - 102, window.innerHeight - 102);
                return (0, i.jsx)(m.Provider, {
                    value: (0, n.useMemo)(() => ({
                        size: a,
                        onSelect: l,
                        ItemComponent: h,
                        RowComponent: d
                    }), [a, l, h, d]),
                    children: (0, i.jsx)(s.VariableSizeList, {
                        direction: (0, u.isRtl)() ? "rtl" : "ltr",
                        className: p,
                        ref: t,
                        outerRef: o,
                        width: "100%",
                        height: f,
                        itemData: r,
                        itemCount: r.length,
                        children: _,
                        onItemsRendered: b,
                        itemSize: v
                    })
                })
            }
            const _ = n.memo(e => {
                const {
                    style: t,
                    index: o,
                    data: n
                } = e, s = n[o], {
                    size: r,
                    onSelect: a,
                    ItemComponent: l,
                    RowComponent: u = h.EmojisRow
                } = (0, d.useEnsuredContext)(m);
                return "title" === s.type ? (0, i.jsx)("div", {
                    style: t,
                    children: (0, i.jsx)(c, {
                        title: s.relatedTitle
                    })
                }) : (0, i.jsx)("div", {
                    style: t,
                    children: (0, i.jsx)(u, {
                        emojis: s.content,
                        itemSize: r,
                        onEmojiClick: a,
                        ItemComponent: l
                    })
                })
            })
        },
        333196(e, t, o) {
            "use strict";
            o.d(t, {
                EmojiList: () => m
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(814224),
                l = o(593559),
                c = o(234951);
            var h = o(756067),
                d = o(256489);
            const u = "wrapper-JQGcP5kz",
                p = 38;

            function m(e) {
                const {
                    className: t,
                    emojis: o,
                    onSelect: s,
                    ItemComponent: m,
                    RowComponent: g,
                    height: _,
                    category: v,
                    emojiSize: b = p
                } = e, f = (0, n.useRef)(null), C = (0, n.useRef)(!1), [w, x] = (0, d.useRowsNavigation)(), [T, y] = (0, n.useState)(0), S = (0, n.useMemo)(() => function(e, t) {
                    if (0 === t) return [];
                    const o = [];
                    return e.forEach(({
                        title: e,
                        emojis: i
                    }) => {
                        o.push({
                            type: "title",
                            relatedTitle: e,
                            content: [e]
                        });
                        let n = [];
                        for (const s of i) n.length < t ? n.push(s) : (o.push({
                            type: "emojiRow",
                            relatedTitle: e,
                            content: n
                        }), n = [s]);
                        n.length && o.push({
                            type: "emojiRow",
                            relatedTitle: e,
                            content: n
                        })
                    }), o
                }(o, T), [o, T]), L = (0, a.useResizeObserver)(function(e) {
                    const [t] = e, {
                        width: o
                    } = t.contentRect, i = Math.floor((o - 12) / b);
                    y(i)
                }, [b]);
                (0, n.useEffect)(() => {
                    S.length && M(0)
                }, [v]);
                const [k, A] = (0, n.useState)(S[0] ? .relatedTitle || ""), E = (0, n.useCallback)(e => {
                    C.current || A(e)
                }, []);
                return (0, i.jsxs)("div", {
                    className: r()(u, t),
                    children: [(0, i.jsx)(l.GroupTabs, {
                        tabs: o,
                        activeTab: k,
                        onTabClick: function(e) {
                            A(e);
                            M(function(e) {
                                return S.findIndex(({
                                    relatedTitle: t,
                                    type: o
                                }) => "title" === o && t === e)
                            }(e))
                        }
                    }), (0, i.jsx)("div", {
                        ref: L,
                        onKeyDown: x,
                        children: (0, i.jsx)(c.EmojiListContent, {
                            listRef: f,
                            outerRef: w,
                            emojiGroups: S,
                            emojiSize: b,
                            onSelect: s,
                            onContentRendered: E,
                            ItemComponent: m,
                            RowComponent: g,
                            height: _
                        })
                    })]
                });

                function M(e) {
                    h.isIOS && w.current && (w.current.style.overflow = "hidden"), C.current = !0, f.current ? .scrollToItem(e, "start"), requestAnimationFrame(() => {
                        f.current ? .scrollToItem(e, "start"), h.isIOS && w.current && (w.current.style.overflow = "auto"), C.current = !1
                    })
                }
            }
        },
        75669(e, t, o) {
            "use strict";
            o.d(t, {
                EmojisRow: () => h
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(483690);
            const l = "wrapper-a2eF8n_z",
                c = "emojiItem-a2eF8n_z";
            const h = n.memo(e => {
                const {
                    emojis: t,
                    itemSize: o,
                    onEmojiClick: n,
                    ItemComponent: s,
                    className: h
                } = e;
                return (0, i.jsx)("div", {
                    "data-role": "row",
                    className: r()(l, h),
                    children: t.map(e => (0, i.jsx)(a.EmojiWrap, {
                        className: c,
                        emoji: e,
                        size: o,
                        onClick: n,
                        ItemComponent: s
                    }, e))
                })
            })
        },
        593559(e, t, o) {
            "use strict";
            o.d(t, {
                GroupTabs: () => m
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                s = o.n(n),
                r = o(965735),
                a = o(582370),
                l = o(534096);
            const c = "wrapper-TYf8cxx2",
                h = "isActive-TYf8cxx2",
                d = "button-TYf8cxx2";
            const u = "wrapper-RS4LOoeH",
                p = (0, l.WithToolbarPart)(function(e) {
                    const {
                        tab: t,
                        isActive: o,
                        onTabClick: n,
                        children: r,
                        className: a,
                        ...l
                    } = e;
                    return (0, i.jsx)("button", { ...l,
                        onClick: function() {
                            n(t)
                        },
                        className: s()(c, o && h, d, a),
                        type: "button",
                        "aria-pressed": o,
                        children: r
                    })
                });

            function m(e) {
                const {
                    activeTab: t,
                    tabs: o,
                    onTabClick: n,
                    className: l,
                    tabClassName: c
                } = e;
                return (0, i.jsx)(a.Toolbar, {
                    orientation: "horizontal",
                    isRtl: (0, r.isRtl)(),
                    className: s()(u, l),
                    children: o.map(({
                        title: e,
                        content: o
                    }) => (0, i.jsx)(p, {
                        tab: e,
                        className: c,
                        isActive: t === e,
                        onTabClick: n,
                        children: o
                    }, e))
                })
            }
        },
        483690(e, t, o) {
            "use strict";
            o.d(t, {
                EmojiWrap: () => d
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                s = o.n(n),
                r = o(395105),
                a = o(258551);
            const l = "wrapper-TK59FgB_",
                c = "button-TK59FgB_",
                h = 34;

            function d(e) {
                const {
                    className: t,
                    emoji: o,
                    size: n = h,
                    onClick: d,
                    ItemComponent: u = r.EmojiItem
                } = e, [p, m] = (0, a.useRovingTabindexElement)(null);
                return (0, i.jsx)("button", {
                    ref: p,
                    tabIndex: m,
                    onClick: function() {
                        d(o)
                    },
                    style: {
                        width: n,
                        height: n
                    },
                    className: s()(c, l, t),
                    type: "button",
                    children: (0, i.jsx)(u, {
                        emoji: o
                    })
                })
            }
        },
        227474(e, t, o) {
            "use strict";
            o.d(t, {
                MatchMediaMap: () => r
            });
            var i = o(779474),
                n = o(671011),
                s = o.n(n);
            class r extends i.Component {
                shouldComponentUpdate(e, t) {
                    return !s()(e, this.props) || (!s()(t.rules, this.state.rules) || !s()(t.matches, this.state.matches))
                }
                componentDidMount() {
                    this._migrate(null, this.state.queries)
                }
                componentDidUpdate(e, t) {
                    s()(e.rules, this.props.rules) || this._migrate(t.queries, this.state.queries)
                }
                componentWillUnmount() {
                    this._migrate(this.state.queries, null)
                }
                render() {
                    return this.props.children(this.state.matches)
                }
                static getDerivedStateFromProps(e, t) {
                    if (s()(e.rules, t.rules)) return null;
                    const {
                        rules: o
                    } = e;
                    return a(o)
                }
                _migrate(e, t) {
                    null !== e && l(e, (e, t) => {
                        t.removeEventListener("change", this._handleMediaChange)
                    }), null !== t && l(t, (e, t) => {
                        t.addEventListener("change", this._handleMediaChange)
                    })
                }
                constructor(e) {
                    super(e), this._handleMediaChange = () => {
                        const e = l(this.state.queries, (e, t) => t.matches);
                        let t = !1;
                        for (const o in e)
                            if (e.hasOwnProperty(o) && this.state.matches[o] !== e[o]) {
                                t = !0;
                                break
                            }
                        t && this.setState({
                            matches: e
                        })
                    };
                    const {
                        rules: t
                    } = this.props;
                    this.state = a(t)
                }
            }

            function a(e) {
                const t = l(e, (e, t) => window.matchMedia(t));
                return {
                    queries: t,
                    matches: l(t, (e, t) => t.matches),
                    rules: { ...e
                    }
                }
            }

            function l(e, t) {
                const o = {};
                for (const i in e) e.hasOwnProperty(i) && (o[i] = t(i, e[i]));
                return o
            }
        },
        14115(e, t, o) {
            "use strict";
            o.d(t, {
                Measure: () => n
            });
            o(779474);
            var i = o(814224);

            function n(e) {
                const {
                    children: t,
                    onResize: o
                } = e;
                return t((0, i.useResizeObserver)(o || (() => {}), [null === o]))
            }
        },
        820619(e, t, o) {
            "use strict";
            o.d(t, {
                DEFAULT_POPUP_MENU_ITEM_THEME: () => u,
                PopupMenuItem: () => m
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(950505),
                l = o(691266),
                c = o(752033),
                h = o(880912),
                d = o(45537);
            const u = d.default;

            function p(e) {
                e.stopPropagation()
            }

            function m(e) {
                const {
                    id: t,
                    role: o,
                    className: s,
                    title: u,
                    labelRowClassName: m,
                    labelClassName: g,
                    toolboxClassName: _,
                    shortcut: v,
                    forceShowShortcuts: b,
                    icon: f,
                    iconClassname: C,
                    isActive: w,
                    isDisabled: x,
                    isHovered: T,
                    appearAsDisabled: y,
                    label: S,
                    link: L,
                    showToolboxOnHover: k,
                    showToolboxOnFocus: A,
                    target: E,
                    rel: M,
                    toolbox: D,
                    toolboxRole: P,
                    reference: B,
                    onMouseOut: N,
                    onMouseOver: I,
                    onKeyDown: j,
                    suppressToolboxClick: F = !0,
                    theme: R = d.default,
                    tabIndex: W,
                    tagName: V,
                    renderComponent: O,
                    roundedIcon: z,
                    iconAriaProps: H,
                    circleLogo: U,
                    dontClosePopup: Z,
                    onClick: K,
                    onClickArg: G,
                    onContextMenu: q,
                    onMouseUp: $,
                    startSlot: X,
                    dataQaId: Q,
                    ...Y
                } = e, J = (0, n.useRef)(null), ee = (0, n.useMemo)(() => function(e) {
                    function t(t) {
                        const {
                            reference: o,
                            ...n
                        } = t, s = e ? ? (n.href ? "a" : "div"), r = "a" === s ? n : function(e) {
                            const {
                                download: t,
                                href: o,
                                hrefLang: i,
                                media: n,
                                ping: s,
                                rel: r,
                                target: a,
                                type: l,
                                referrerPolicy: c,
                                ...h
                            } = e;
                            return h
                        }(n);
                        return (0, i.jsx)(s, { ...r,
                            ref: o
                        })
                    }
                    return t.displayName = `DefaultComponent(${e})`, t
                }(V), [V]), te = O ? ? ee;
                return (0, i.jsxs)(te, { ...Y,
                    id: t,
                    role: o,
                    className: r()(s, R.item, f && R.withIcon, {
                        [R.isActive]: w,
                        [R.isDisabled]: x || y,
                        [R.hovered]: T
                    }),
                    title: u,
                    href: L,
                    target: E,
                    rel: M,
                    reference: function(e) {
                        J.current = e, "function" == typeof B && B(e);
                        "object" == typeof B && (B.current = e)
                    },
                    onClick: function(e) {
                        if (x) return;
                        K && K(G, e);
                        Z || (e.currentTarget.dispatchEvent(new CustomEvent("popup-menu-close-event", {
                            bubbles: !0,
                            detail: {
                                clickType: (0, c.isKeyboardClick)(e) ? "keyboard" : "mouse"
                            }
                        })), (0, h.globalCloseMenu)())
                    },
                    onContextMenu: q,
                    onMouseUp: $,
                    onMouseOver: I,
                    onMouseOut: N,
                    onKeyDown: j,
                    tabIndex: W,
                    "data-qa-id": Q,
                    children: [U && (0, i.jsx)(a.CircleLogo, { ...H,
                        className: d.default["disclosure-item-circle-logo"],
                        size: l.CircleLogoSize.XXXSmall,
                        logoUrl: U.logoUrl,
                        placeholderLetter: "placeholderLetter" in U ? U.placeholderLetter : void 0
                    }), X && (0, i.jsx)("span", {
                        className: R.startSlot,
                        children: X
                    }), f && (0, i.jsx)("span", {
                        "aria-label": H && H["aria-label"],
                        "aria-hidden": H && Boolean(H["aria-hidden"]),
                        className: r()(R.icon, z && d.default["round-icon"], C),
                        dangerouslySetInnerHTML: {
                            __html: f
                        }
                    }), (0, i.jsx)("span", {
                        className: r()(R.labelRow, m),
                        children: (0, i.jsx)("span", {
                            className: r()(R.label, g),
                            children: S
                        })
                    }), (void 0 !== v || b) && (0, i.jsx)("span", {
                        className: R.shortcut,
                        children: (oe = v, oe && oe.split("+").join(" + "))
                    }), void 0 !== D && (0, i.jsx)("span", {
                        role: P,
                        onClick: F ? p : void 0,
                        className: r()(_, R.toolbox, {
                            [R.showOnHover]: k,
                            [R.showOnFocus]: A
                        }),
                        children: D
                    })]
                });
                var oe
            }
        },
        737769(e, t, o) {
            "use strict";
            o.d(t, {
                PopupMenu: () => p
            });
            var i = o(413274),
                n = o(779474),
                s = o(214041),
                r = o(928132),
                a = o(5151),
                l = o(750644),
                c = o(661736),
                h = o(701412),
                d = o(397745);
            const u = n.createContext(void 0);

            function p(e) {
                const {
                    controller: t,
                    children: o,
                    isOpened: p,
                    closeOnClickOutside: m = !0,
                    doNotCloseOn: g,
                    onClickOutside: _,
                    onClose: v,
                    onKeyboardClose: b,
                    dataQaId: f = "popup-menu-container",
                    closeOnScrollOutsideOffset: C,
                    ...w
                } = e, x = (0, n.useContext)(d.CloseDelegateContext), T = n.useContext(c.MenuWidthContext), y = (0, n.useContext)(u), S = (0, l.useOutsideEvent)({
                    handler: function(e) {
                        _ && _(e);
                        if (!m) return;
                        const t = (0,
                            r.default)(g) ? g() : null == g ? [] : [g];
                        if (t.length > 0 && e.target instanceof Node)
                            for (const o of t) {
                                const t = s.findDOMNode(o);
                                if (t instanceof Node && t.contains(e.target)) return
                            }
                        v()
                    },
                    mouseDown: !0,
                    touchStart: !0
                });
                return p ? (0, i.jsx)(a.Portal, {
                    top: "0",
                    left: "0",
                    right: "0",
                    bottom: "0",
                    pointerEvents: "none",
                    children: (0, i.jsx)("span", {
                        ref: S,
                        style: {
                            pointerEvents: "auto"
                        },
                        children: (0, i.jsx)(h.Menu, { ...w,
                            onClose: v,
                            onKeyboardClose: b,
                            onScroll: function(t) {
                                const {
                                    onScroll: o
                                } = e;
                                o && o(t)
                            },
                            customCloseDelegate: x,
                            customRemeasureDelegate: y,
                            ref: t,
                            dataQaId: f,
                            limitMaxWidth: T.setMenuMaxWidth,
                            "data-tooltip-show-on-focus": "true",
                            closeOnScrollOutsideOffset: C,
                            children: o
                        })
                    })
                }) : null
            }
        },
        420955(e, t, o) {
            "use strict";
            o.d(t, {
                ToolWidgetCaret: () => h
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                s = o.n(n),
                r = o(867481),
                a = o(193457),
                l = o(67291),
                c = o.n(l);

            function h(e) {
                const {
                    dropped: t,
                    className: o
                } = e;
                return (0, i.jsx)(r.Icon, {
                    className: s()(o, a.default.icon, {
                        [a.default.dropped]: t
                    }),
                    icon: c()
                })
            }
        },
        180255(e, t, o) {
            "use strict";
            o.d(t, {
                ToolWidgetMenuSummary: () => a
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                s = o.n(n);
            const r = "title-nfkGm7NG";

            function a(e) {
                return (0, i.jsx)("div", {
                    className: s()(e.className, r),
                    children: e.children
                })
            }
        },
        235832(e, t, o) {
            "use strict";
            o.d(t, {
                Badge: () => l
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                s = o.n(n);
            const r = {
                badge: "badge-x4UVZabM",
                hasChildren: "hasChildren-x4UVZabM",
                content: "content-x4UVZabM",
                slot: "slot-x4UVZabM",
                xsmall: "xsmall-x4UVZabM",
                small: "small-x4UVZabM",
                medium: "medium-x4UVZabM",
                large: "large-x4UVZabM",
                xlarge: "xlarge-x4UVZabM",
                xxlarge: "xxlarge-x4UVZabM"
            };

            function a({
                href: e,
                onClick: t,
                reference: o,
                ...n
            }) {
                return e ? (0, i.jsx)("a", {
                    href: e,
                    onClick: t,
                    target: "_blank",
                    ref: o,
                    ...n
                }) : t ? (0, i.jsx)("button", {
                    onClick: t,
                    ref: o,
                    ...n
                }) : (0, i.jsx)("span", {
                    ref: o,
                    ...n
                })
            }

            function l({
                className: e,
                size: t,
                leftSlot: o,
                rightSlot: n,
                children: l,
                ...c
            }) {
                const h = s()(e, r.badge, t && r[t], l && r.hasChildren);
                return (0, i.jsxs)(a, {
                    className: h,
                    ...c,
                    children: [o && (0, i.jsx)("div", {
                        className: r.slot,
                        children: o
                    }), l && (0, i.jsx)("span", {
                        className: r.content,
                        children: l
                    }), n && (0, i.jsx)("div", {
                        className: r.slot,
                        children: n
                    })]
                })
            }
        },
        944739(e, t, o) {
            "use strict";
            o.d(t, {
                BadgeSize: () => i
            });
            var i = function(e) {
                return e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e
            }({})
        },
        850967(e, t, o) {
            "use strict";
            o.d(t, {
                Button: () => a
            });
            var i = o(413274),
                n = (o(779474), o(157101)),
                s = o(340226);

            function r(e) {
                const {
                    intent: t,
                    size: o,
                    appearance: i,
                    useFullWidth: n,
                    icon: r,
                    ...a
                } = e;
                return { ...a,
                    color: (0, s.getColorByIntent)(t),
                    size: (0, s.convertSize)(o),
                    variant: (0, s.getVariantByAppearance)(i),
                    stretch: n
                }
            }

            function a(e) {
                return (0, i.jsx)(n.SquareButton, { ...r(e)
                })
            }
        },
        200923(e, t, o) {
            "use strict";
            o.d(t, {
                CloseButton: () => l
            });
            var i = o(413274),
                n = o(779474),
                s = o(425179),
                r = o(915090),
                a = o.n(r);
            const l = n.forwardRef((e, t) => (0, i.jsx)(s.NavButton, { ...e,
                ref: t,
                icon: a()
            }))
        },
        359081(e, t, o) {
            "use strict";
            o.d(t, {
                ToggleableIconButton: () => a
            });
            var i = o(413274),
                n = o(779474),
                s = o(715639),
                r = o(143440);
            const a = (0, n.forwardRef)((e, t) => {
                const {
                    onToggle: o,
                    isToggled: n,
                    toggledTitle: a,
                    toggledIcon: l,
                    toggledColorClassName: c,
                    untoggledTitle: h,
                    untoggledIcon: d,
                    untoggledColorClassName: u,
                    variant: p,
                    shape: m,
                    dataQaId: g,
                    tabIndex: _,
                    role: v,
                    disabled: b,
                    ...f
                } = e, C = (0, s.filterCheckedDataProps)(f);
                let w, x, T;
                return n ? (T = a, w = l, x = c) : (T = h, w = d, x = u), (0, i.jsx)(r.ClickableIconButton, {
                    title: T,
                    icon: w,
                    onClick: () => o(!n),
                    colorClassName: x,
                    variant: p,
                    shape: m,
                    ref: t,
                    dataQaId: g,
                    tabIndex: _,
                    role: v,
                    disabled: b,
                    ...C
                })
            })
        },
        425179(e, t, o) {
            "use strict";
            o.d(t, {
                NavButton: () => g
            });
            var i = o(413274),
                n = o(779474),
                s = o(914487),
                r = o.n(s),
                a = o(865308),
                l = o(158343);
            const c = {
                    navButton: "navButton-hbSJVxkQ",
                    link: "link-hbSJVxkQ",
                    preservePaddings: "preservePaddings-hbSJVxkQ",
                    background: "background-hbSJVxkQ",
                    quietPrimary: "quietPrimary-hbSJVxkQ",
                    lightGray: "lightGray-hbSJVxkQ",
                    blendMode: "blendMode-hbSJVxkQ",
                    gray: "gray-hbSJVxkQ",
                    primary: "primary-hbSJVxkQ",
                    icon: "icon-hbSJVxkQ",
                    flipIcon: "flipIcon-hbSJVxkQ",
                    large: "large-hbSJVxkQ",
                    medium: "medium-hbSJVxkQ",
                    small: "small-hbSJVxkQ",
                    xsmall: "xsmall-hbSJVxkQ",
                    xxsmall: "xxsmall-hbSJVxkQ",
                    visuallyHidden: "visuallyHidden-hbSJVxkQ"
                },
                h = {
                    "--ui-lib-private-navButton-blendMixLight": "color-burn",
                    "--ui-lib-private-navButton-blendMixDark": "color-dodge"
                },
                d = {
                    [l.ButtonVariant.QuietPrimary]: c.quietPrimary,
                    [l.ButtonVariant.Primary]: c.primary
                },
                u = {
                    [l.ButtonColor.LightGray]: c.lightGray,
                    [l.ButtonColor.Gray]: c.gray
                };

            function p(e) {
                const {
                    size: t = l.ButtonSize.Large,
                    variant: o = l.ButtonVariant.QuietPrimary,
                    color: i = l.ButtonColor.LightGray,
                    preservePaddings: n,
                    isLink: s,
                    flipIconOnRtl: a,
                    blendMode: h,
                    className: p
                } = e;
                return r()(c.navButton, c[t], d[o], u[i], n && c.preservePaddings, a && c.flipIcon, h && c.blendMode, s && c.link, p)
            }

            function m(e) {
                const {
                    children: t,
                    icon: o,
                    blendMode: n
                } = e;
                return (0, i.jsxs)(i.Fragment, {
                    children: [(0, i.jsx)("span", {
                        className: c.background,
                        style: n ? h : void 0
                    }), (0, i.jsx)(a.ScalableIcon, {
                        icon: o,
                        className: c.icon
                    }), t && (0, i.jsx)("span", {
                        className: c.visuallyHidden,
                        children: t
                    })]
                })
            }
            const g = (0, n.forwardRef)((e, t) => {
                const {
                    icon: o,
                    type: n = "button",
                    preservePaddings: s,
                    flipIconOnRtl: r,
                    size: a,
                    variant: l,
                    color: c,
                    blendMode: h,
                    ariaLabel: d,
                    ...u
                } = e;
                return (0, i.jsx)("button", { ...u,
                    className: p({ ...e,
                        children: d
                    }),
                    ref: t,
                    type: n,
                    children: (0, i.jsx)(m, {
                        icon: o,
                        blendMode: h,
                        children: d
                    })
                })
            });
            g.displayName = "NavButton"
        },
        637314(e, t, o) {
            "use strict";
            o.d(t, {
                SquareButtonContent: () => p,
                getSquareButtonClasses: () => d
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                s = o.n(n),
                r = o(22750),
                a = o(598230),
                l = o(158343),
                c = o(3873);
            const h = "apply-overflow-tooltip apply-overflow-tooltip--check-children-recursively apply-overflow-tooltip--allow-text apply-common-tooltip";

            function d(e) {
                const {
                    size: t = l.ButtonSize.Medium,
                    variant: o = l.ButtonVariant.Primary,
                    color: i = l.ButtonColor.Black,
                    stretch: n = !1,
                    startSlot: d,
                    endSlot: u,
                    iconOnly: p = !1,
                    className: m,
                    isGrouped: g,
                    cellState: _,
                    disablePositionAdjustment: v = !1,
                    primaryText: b,
                    secondaryText: f,
                    isAnchor: C = !1
                } = e, w = function(e) {
                    let t = "";
                    return 0 !== e && (e & a.ControlRemoveRoundBorder.TopLeft && (t = s()(t, c.default["no-corner-top-left"])), e & a.ControlRemoveRoundBorder.TopRight && (t = s()(t, c.default["no-corner-top-right"])),
                        e & a.ControlRemoveRoundBorder.BottomRight && (t = s()(t, c.default["no-corner-bottom-right"])), e & a.ControlRemoveRoundBorder.BottomLeft && (t = s()(t, c.default["no-corner-bottom-left"]))), t
                }((0, r.getGroupCellRemoveRoundBorders)(_)), x = p && (d || u);
                return s()(m, c.default.button, c.default[t], c.default[i], c.default[o], n && c.default.stretch, d && c.default.withStartIcon, u && c.default.withEndIcon, x && c.default.iconOnly, w, g && c.default.grouped, g && !v && c.default.adjustPosition, g && _.isTop && c.default.firstRow, g && _.isLeft && c.default.firstCol, b && f && c.default.multilineContent, C && c.default.link, h)
            }

            function u(e) {
                return e.primaryText && e.secondaryText && (0, i.jsxs)("div", {
                    className: s()(c.default.textWrap, h),
                    children: [(0, i.jsxs)("span", {
                        className: c.default.primaryText,
                        children: [" ", e.primaryText, " "]
                    }), "string" == typeof e.secondaryText ? (0, i.jsxs)("span", {
                        className: c.default.secondaryText,
                        children: [" ", e.secondaryText, " "]
                    }) : (0, i.jsxs)("span", {
                        className: c.default.secondaryText,
                        children: [(0, i.jsx)("span", {
                            children: e.secondaryText.firstLine
                        }), (0, i.jsx)("span", {
                            children: e.secondaryText.secondLine
                        })]
                    })]
                })
            }

            function p(e) {
                const {
                    startSlot: t,
                    iconOnly: o,
                    children: n,
                    endSlot: r,
                    primaryText: a,
                    secondaryText: l
                } = e;
                if (t && r && o) return (0, i.jsx)("span", {
                    className: s()(c.default.slot, c.default.startSlotWrap),
                    children: t
                });
                const h = o && (t ? ? r),
                    d = !t && !r && !o && !n && a && l;
                return (0, i.jsxs)(i.Fragment, {
                    children: [t && (0, i.jsx)("span", {
                        className: s()(c.default.slot, c.default.startSlotWrap),
                        children: t
                    }), n && !h && (0, i.jsx)("span", {
                        className: c.default.content,
                        children: n
                    }), r && (0, i.jsx)("span", {
                        className: s()(c.default.slot, c.default.endSlotWrap),
                        children: r
                    }), d && !h && u(e)]
                })
            }
        },
        157101(e, t, o) {
            "use strict";
            o.d(t, {
                SquareButton: () => d
            });
            var i = o(413274),
                n = o(779474),
                s = o(190276),
                r = o(357228),
                a = o(715639);

            function l(e, t) {
                return o => {
                    if (t) return o.preventDefault(), void o.stopPropagation();
                    e ? .(o)
                }
            }
            var c = o(637314);

            function h(e) {
                const {
                    className: t,
                    color: o,
                    variant: i,
                    size: n,
                    stretch: s,
                    iconOnly: r,
                    startSlot: l,
                    endSlot: c,
                    primaryText: h,
                    secondaryText: d,
                    ...u
                } = e;
                return { ...u,
                    ...(0, a.filterDataProps)(e),
                    ...(0, a.filterAriaProps)(e)
                }
            }

            function d(e) {
                const {
                    reference: t,
                    tooltipText: o,
                    disabled: a,
                    onClick: d,
                    onMouseOver: u,
                    onMouseOut: p,
                    onMouseDown: m,
                    onMouseEnter: g,
                    ariaDisabled: _,
                    ...v
                } = e, {
                    isGrouped: b,
                    cellState: f,
                    disablePositionAdjustment: C
                } = (0, n.useContext)(r.ControlGroupContext), w = (0, c.getSquareButtonClasses)({ ...v,
                    isGrouped: b,
                    cellState: f,
                    disablePositionAdjustment: C
                }), x = o ? ? (e.primaryText ? [e.primaryText, e.secondaryText].join(" ") : (0, s.getTextForTooltip)(e.children));
                return (0, i.jsx)("button", { ...h(v),
                    "aria-disabled": a || _,
                    tabIndex: e.tabIndex ? ? (a ? -1 : 0),
                    className: w,
                    ref: t,
                    onClick: l(d, a),
                    onMouseDown: l(m, a),
                    onMouseOver: l(u, a),
                    onMouseOut: l(p, a),
                    onMouseEnter: l(g, a),
                    "data-overflow-tooltip-text": x,
                    children: (0, i.jsx)(c.SquareButtonContent, { ...v
                    })
                })
            }
        },
        950505(e, t, o) {
            "use strict";
            o.d(t, {
                CircleLogo: () => l,
                hiddenCircleLogoClass: () => a
            });
            var i = o(413274),
                n = o(779474),
                s = o(691266),
                r = o(743694);
            const a = o(799895).default.hidden;

            function l(e) {
                const t = (0, r.isCircleLogoWithUrlProps)(e),
                    [o, a] = (0, n.useState)(s.CircleLogoLifeCycle.Pre),
                    l = (0, n.useRef)(null),
                    c = (0,
                        r.getStyleClasses)(e.size, o, e.className),
                    h = e.alt ? ? e.title ? ? "",
                    d = t ? h[0] : e.placeholderLetter;
                return (0, n.useEffect)(() => a(l.current ? .complete ? ? !t ? s.CircleLogoLifeCycle.Complete : s.CircleLogoLifeCycle.Loading), [t]), t && o !== s.CircleLogoLifeCycle.Error ? (0, i.jsx)("img", {
                    ref: l,
                    className: c,
                    crossOrigin: "",
                    src: e.logoUrl,
                    alt: h,
                    title: e.title,
                    loading: e.loading,
                    onLoad: () => a(s.CircleLogoLifeCycle.Complete),
                    onError: () => a(s.CircleLogoLifeCycle.Error),
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"]
                }) : (0, i.jsx)("span", {
                    className: c,
                    title: e.title,
                    "aria-label": e["aria-label"],
                    "aria-hidden": e["aria-hidden"],
                    children: d
                })
            }
        },
        691266(e, t, o) {
            "use strict";
            o.d(t, {
                CircleLogoLifeCycle: () => n,
                CircleLogoSize: () => i
            });
            var i = function(e) {
                    return e.XXCeptionallySmallDoNotUse_BRV1023 = "xxceptionallysmalldonotusebrv1023", e.XXXXSmall = "xxxxsmall", e.XXXSmall = "xxxsmall", e.XXSmall = "xxsmall", e.XSmall = "xsmall", e.Small = "small", e.Medium = "medium", e.Large = "large", e.XLarge = "xlarge", e.XXLarge = "xxlarge", e.XXXLarge = "xxxlarge", e
                }({}),
                n = function(e) {
                    return e[e.Pre = 0] = "Pre", e[e.Loading = 1] = "Loading", e[e.Complete = 2] = "Complete", e[e.Error = 3] = "Error", e
                }({})
        },
        743694(e, t, o) {
            "use strict";
            o.d(t, {
                getStyleClasses: () => l,
                isCircleLogoWithUrlProps: () => c
            });
            var i = o(914487),
                n = o.n(i),
                s = o(689755),
                r = o(691266),
                a = o(799895);

            function l(e, t = r.CircleLogoLifeCycle.Complete, o) {
                return n()(a.default.logo, a.default[e], o, t === r.CircleLogoLifeCycle.Pre || t === r.CircleLogoLifeCycle.Loading ? n()(s.skeletonTheme.wrapper, a.default.skeleton) : a.default.letter, t === r.CircleLogoLifeCycle.Loading && s.skeletonTheme.animated)
            }

            function c(e) {
                return "logoUrl" in e && null !== e.logoUrl && void 0 !== e.logoUrl && 0 !== e.logoUrl.length
            }
        },
        357228(e, t, o) {
            "use strict";
            o.d(t, {
                ControlGroupContext: () => i
            });
            const i = o(779474).createContext({
                isGrouped: !1,
                cellState: {
                    isTop: !0,
                    isRight: !0,
                    isBottom: !0,
                    isLeft: !0
                }
            })
        },
        22750(e, t, o) {
            "use strict";
            o.d(t, {
                getGroupCellRemoveRoundBorders: () => n
            });
            var i = o(598230);

            function n(e) {
                let t = 0;
                return e.isTop && e.isLeft || (t += i.ControlRemoveRoundBorder.TopLeft), e.isTop && e.isRight || (t += i.ControlRemoveRoundBorder.TopRight), e.isBottom && e.isLeft || (t += i.ControlRemoveRoundBorder.BottomLeft), e.isBottom && e.isRight || (t += i.ControlRemoveRoundBorder.BottomRight), t
            }
        },
        144797(e, t, o) {
            "use strict";
            o.d(t, {
                CustomBehaviourContext: () => i
            });
            const i = (0, o(779474).createContext)({
                enableActiveStateStyles: !0
            });
            i.displayName = "CustomBehaviourContext"
        },
        55417(e, t, o) {
            "use strict";
            o.d(t, {
                useFocus: () => n
            });
            var i = o(779474);

            function n(e, t) {
                const [o, n] = (0, i.useState)(!1);
                (0, i.useEffect)(() => {
                    t && o && n(!1)
                }, [t, o]);
                const s = {
                    onFocus: (0, i.useCallback)(function(t) {
                        void 0 !== e && e.current !== t.target || n(!0)
                    }, [e]),
                    onBlur: (0, i.useCallback)(function(t) {
                        void 0 !== e && e.current !== t.target || n(!1)
                    }, [e])
                };
                return [o, s]
            }
        },
        814224(e, t, o) {
            "use strict";
            o.d(t, {
                useResizeObserver: () => r
            });
            var i = o(779474),
                n = o(921261),
                s = o(668806);

            function r(e, t = []) {
                const {
                    callback: o,
                    ref: r = null
                } = function(e) {
                    return "function" == typeof e ? {
                        callback: e
                    } : e
                }(e), a = (0, i.useRef)(null), l = (0, i.useRef)(o);
                l.current = o;
                const c = (0, s.useFunctionalRefObject)(r),
                    h = (0, i.useCallback)(e => {
                        c(e), null !== a.current && (a.current.disconnect(),
                            null !== e && a.current.observe(e))
                    }, [c, a]);
                return (0, n.useIsomorphicLayoutEffect)(() => (a.current = new ResizeObserver((e, t) => {
                    l.current(e, t)
                }), c.current && h(c.current), () => {
                    a.current ? .disconnect()
                }), [c, ...t]), h
            }
        },
        865308(e, t, o) {
            "use strict";
            o.d(t, {
                ScalableIcon: () => c
            });
            var i = o(413274),
                n = o(914487),
                s = o.n(n),
                r = o(779474),
                a = o(286499);
            const l = "scalableIcon-cj1bASf7",
                c = r.forwardRef((e, t) => {
                    const {
                        className: o,
                        ...n
                    } = e;
                    return (0, i.jsx)(a.CommonIcon, { ...n,
                        className: s()(o, l),
                        ref: t
                    })
                })
        },
        661736(e, t, o) {
            "use strict";
            o.d(t, {
                MenuWidthContext: () => i
            });
            const i = o(779474).createContext({
                setMenuMaxWidth: !1
            })
        },
        689755(e, t, o) {
            "use strict";
            o.d(t, {
                skeletonTheme: () => i
            });
            const i = o(187499).default
        },
        975776(e, t, o) {
            "use strict";
            o.d(t, {
                SwitchView: () => a
            });
            var i = o(413274),
                n = (o(779474), o(914487)),
                s = o.n(n);
            const r = {
                small: "small-tWDICTay",
                medium: "medium-tWDICTay",
                large: "large-tWDICTay",
                switchView: "switchView-tWDICTay",
                checked: "checked-tWDICTay",
                disabled: "disabled-tWDICTay",
                track: "track-tWDICTay",
                thumb: "thumb-tWDICTay"
            };

            function a(e) {
                const {
                    size: t = "small",
                    checked: o,
                    disabled: n
                } = e;
                return (0, i.jsxs)("span", {
                    className: s()(r.switchView, r[t], n && r.disabled, o && r.checked),
                    children: [(0, i.jsx)("span", {
                        className: r.track
                    }), (0, i.jsx)("span", {
                        className: r.thumb
                    })]
                })
            }
        },
        383067(e, t, o) {
            "use strict";
            o.d(t, {
                ToolbarContext: () => i
            });
            const i = (0, o(779474).createContext)({})
        },
        582370(e, t, o) {
            "use strict";
            o.d(t, {
                Toolbar: () => c
            });
            var i = o(413274),
                n = o(779474),
                s = o(383067),
                r = o(411921),
                a = o(55417);
            var l = o(715639);

            function c(e) {
                const t = (0, n.useId)(),
                    {
                        orientation: o,
                        isRtl: c,
                        children: h,
                        focusOptions: d,
                        className: u,
                        handleHomeEndKeys: p = !1,
                        ariaLabelledBy: m,
                        ariaLabel: g,
                        id: _ = t,
                        tabIndex: v,
                        dataQaId: b,
                        ...f
                    } = e,
                    C = (0, l.filterCheckedDataProps)(f),
                    w = (e => `[data-focus-manager="${CSS.escape(e)}"]`)(_),
                    {
                        onBlur: x,
                        onFocus: T,
                        onKeyDown: y,
                        tabIndex: S
                    } = function(e, t, o = {}) {
                        const {
                            onFocus: i,
                            onKeyDown: s
                        } = (0, n.useMemo)(() => (0, r.getLinearKeyboardNavigation)(e, {
                            horizontal: t,
                            ...o
                        }), [e, t, o]), [l, c] = (0, a.useFocus)();
                        return {
                            tabIndex: l ? -1 : 0,
                            onFocus: (0, n.useCallback)(e => {
                                i(e), c.onFocus(e)
                            }, [c, i]),
                            onBlur: c.onBlur,
                            onKeyDown: s
                        }
                    }(w, "horizontal" === o, {
                        focusOptions: d,
                        handleHomeEnd: p,
                        isRtl: c
                    }),
                    L = (0, n.useMemo)(() => ({
                        "data-focus-manager": _,
                        tabIndex: -1
                    }), [_]);
                return (0, i.jsx)("div", {
                    role: "toolbar",
                    "aria-orientation": o,
                    tabIndex: v ? ? S,
                    onKeyDown: y,
                    onFocus: T,
                    onBlur: x,
                    className: u,
                    "aria-labelledby": m,
                    "aria-label": g,
                    id: _,
                    "data-qa-id": b,
                    ...C,
                    children: (0, i.jsx)(s.ToolbarContext.Provider, {
                        value: L,
                        children: h
                    })
                })
            }
        },
        534096(e, t, o) {
            "use strict";
            o.d(t, {
                WithToolbarPart: () => r
            });
            var i = o(413274),
                n = o(779474),
                s = o(383067);

            function r(e) {
                return t => {
                    const o = (0, n.useContext)(s.ToolbarContext);
                    return (0, i.jsx)(e, { ...t,
                        ...o
                    })
                }
            }
        },
        117429(e, t, o) {
            "use strict";

            function i(e) {
                const {
                    paddingTop: t,
                    paddingBottom: o
                } = window.getComputedStyle(e);
                return [t, o].reduce((e, t) => e - Number((t || "").replace("px", "")), e.clientHeight)
            }

            function n(e, t = !1) {
                const o = getComputedStyle(e),
                    i = [o.height];
                return "border-box" !== o.boxSizing && i.push(o.paddingTop, o.paddingBottom, o.borderTopWidth, o.borderBottomWidth), t && i.push(o.marginTop, o.marginBottom), i.reduce((e, t) => e + (parseFloat(t) || 0), 0)
            }

            function s(e, t = !1) {
                const o = getComputedStyle(e),
                    i = [o.width];
                return "border-box" !== o.boxSizing && i.push(o.paddingLeft, o.paddingRight, o.borderLeftWidth, o.borderRightWidth), t && i.push(o.marginLeft, o.marginRight), i.reduce((e, t) => e + (parseFloat(t) || 0), 0)
            }
            o.d(t, {
                contentHeight: () => i,
                outerHeight: () => n,
                outerWidth: () => s
            })
        },
        190276(e, t, o) {
            "use strict";
            o.d(t, {
                getTextForTooltip: () => r
            });
            var i = o(779474);
            const n = e => (0, i.isValidElement)(e) && Boolean(e.props.children),
                s = (e, t = !0) => null == e || "boolean" == typeof e || "{}" === JSON.stringify(e) ? "" : e.toString() + (t ? " " : ""),
                r = e => Array.isArray(e) || (0, i.isValidElement)(e) ? i.Children.toArray(e).reduce((e, t) => {
                    let o = "";
                    return o = (0, i.isValidElement)(t) && n(t) ? r(t.props.children) : (0, i.isValidElement)(t) && !n(t) ? "" : s(t), e.concat(o)
                }, "").trim() : s(e, !1)
        },
        580149(e, t, o) {
            "use strict";

            function i(e) {
                return t => {
                    e.forEach(e => {
                        "function" == typeof e ? e(t) : null != e && (e.current = t)
                    })
                }
            }

            function n(e) {
                return i([e])
            }
            o.d(t, {
                isomorphicRef: () => n,
                mergeRefs: () => i
            })
        },
        75894(e, t, o) {
            "use strict";
            o.d(t, {
                QuoteSessionSnapshoter: () => d
            });
            var i = o(722938),
                n = o(102352),
                s = o(946073),
                r = o(826408),
                a = o(77564),
                l = o(663472),
                c = o(567146);
            const h = new Map([
                ["change", "ch"],
                ["last_price", "lp"],
                ["change_percent", "chp"],
                ["update_mode_seconds", null]
            ]);
            new Map([
                ["ch", "change"],
                ["lp", "last_price"],
                ["chp", "change_percent"]
            ]);
            class d {
                getSnapshotSync(e, t) {
                    const o = d.cache.get(e);
                    return o && this._isSnapshotReady(o, {
                        fields: t,
                        timestamp: null
                    }) ? o : null
                }
                getSnapshotsForAllSync(e, t) {
                    return e.map(e => this.getSnapshotSync(e, t))
                }
                getSnapshot(e, t, o) {
                    const i = o ? .signal ? ? null,
                        n = o ? .freshness,
                        a = void 0 !== n ? Date.now() - n : null;
                    return new Promise((o, n) => {
                        if (i && i.aborted) throw (0, s.createAbortError)();
                        const l = () => {
                                this._onSymbolData.unsubscribe(this, c), n((0, s.createAbortError)())
                            },
                            c = (n = e) => {
                                if (n !== e) return;
                                const s = d.cache.get(e);
                                s && this._isSnapshotReady(s, {
                                    timestamp: a,
                                    symbol: e,
                                    fields: t
                                }) && (this._onSymbolData.unsubscribe(this, c), i ? .removeEventListener("abort", l), o(s))
                            };
                        if (!(() => {
                                const i = d.cache.get(e);
                                if (!i) return !1;
                                const n = (0, r.ensureNotNull)(d.cache.getTimes(e));
                                return !!this._isSnapshotReady(i, {
                                    fields: t,
                                    symbol: e,
                                    timestamp: a,
                                    times: n
                                }) && (o(i), !0)
                            })() && (i ? .addEventListener("abort", l, {
                                once: !0
                            }), this._onSymbolData.subscribe(this, c), !this._incomplete.has(e))) {
                            if (this._updatedFields.set(e, new Set), this._incomplete.add(e), !this._connected) return;
                            if (null === this._batcher) {
                                const t = this._batcher = {
                                    symbols: new Set([e]),
                                    promise: Promise.resolve().then(() => {
                                        this._batcher === t && (this._session.quoteAddSymbols([...t.symbols]), this._batcher = null)
                                    })
                                }
                            } else this._batcher.symbols.add(e)
                        }
                    })
                }
                getSnapshotsForAll(e, t, o) {
                    return Promise.all(e.map(e => this.getSnapshot(e, t, o)))
                }
                static relax(e) {
                    return e
                }
                static isSuccess(e) {
                    return "error" !== e.status
                }
                static hasAllFields(e, t) {
                    for (const o of Array.from(t))
                        if (!e.hasOwnProperty(o)) return !1;
                    return !0
                }
                _isSnapshotReady(e, t) {
                    const {
                        fields: o,
                        timestamp: i,
                        times: n,
                        symbol: s
                    } = t;
                    return "error" === e.status || (null !== i && n ? this._isAllFieldsUpToDate(e, n, o, i) : null !== i && s ? this._isAllFieldsUpdated(e, s, o) : this._hasAllFields(e, o))
                }
                _isAllFieldsUpdated(e, t, o) {
                    if ("error" === e.status) return !0;
                    const i = this._updatedFields.get(t);
                    if (!i || !i.size) return !1;
                    for (const e of Array.from(o))
                        if (!i.has(e)) return !1;
                    return !0
                }
                _hasAllFields(e, t) {
                    return d.hasAllFields(e.values, Array.from(t))
                }
                _isAllFieldsUpToDate(e, t, o, i) {
                    if ("error" === e.status) return !0;
                    if (!t) return !1;
                    for (const e of Array.from(o)) {
                        const o = t.get(e);
                        if (!t.has(e) || void 0 === o) return !1;
                        if (o < i) return !1
                    }
                    return !0
                }
                _handleConnected() {
                    if (this._fields.size > 0) {
                        const e = [...this._fields].flatMap(e => {
                            const t = h.get(e);
                            return null !== t ? t ? ? e : []
                        });
                        this._session.quoteSetFields(e)
                    }
                    this._incomplete.size > 0 && this._session.quoteAddSymbols([...this._incomplete])
                }
                _handleCompleteData(e) {
                    const t = d.cache.get(e) ? ? {
                        symbolname: e,
                        status: "ok",
                        values: {}
                    };
                    d.cache.update(t, this._fields, !0), this._updatedFields.set(e, this._fields), this._session.quoteRemoveSymbols([e]), this._incomplete.delete(e), this._onSymbolData.fire(e)
                }
                _handleSymbolData(e) {
                    (0, a.normalizeUpdateMode)(e.values), d.cache.update(e, this._fields, !1);
                    const t = e.symbolname,
                        o = (0, r.ensureDefined)(this._updatedFields.get(t)),
                        i = new Set(o);
                    for (const t of this._fields) e.values.hasOwnProperty(t) && i.add(t);
                    this._updatedFields.set(t, i), "error" === e.status ? this._handleCompleteData(t) : this._onSymbolData.fire(t)
                }
                constructor(e) {
                    if (this._onSymbolData = new i.Delegate, this._incomplete = new Set, this._updatedFields = new Map, this._connected = !1, this._batcher = null, this._handler = e => {
                            switch (e.method) {
                                case "connected":
                                    this._connected || (this._connected = !0, this._handleConnected());
                                    break;
                                case "quote_symbol_data":
                                    this._connected && this._handleSymbolData(e.params[0]);
                                    break;
                                case "quote_completed":
                                    this._connected && this._handleCompleteData(e.params[0]);
                                    break;
                                case "disconnected":
                                    this._connected && (this._connected = !1, this._batcher = null)
                            }
                        }, 0 === e.fields.length) throw new Error('Support for empty "fields" array is not implemented');
                    const {
                        provider: t = l.QuoteSession
                    } = e;
                    this._fields = new Set(e.fields), this._session = new t(e.api, ["snapshoter", e.name, (0, n.randomHash)()].filter(Boolean).join("_")), this._session.connect(this._handler)
                }
            }
            d.cache = c.QUOTE_FIELDS_CACHE
        },
        964129(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" width="20" height="20" fill="none"><path stroke="currentColor" d="M13.5 6.5l-3-3-7 7 7.59 7.59a2 2 0 0 0 2.82 0l4.18-4.18a2 2 0 0 0 0-2.82L13.5 6.5zm0 0v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v6"/><path fill="currentColor" d="M0 16.5C0 15 2.5 12 2.5 12S5 15 5 16.5 4 19 2.5 19 0 18 0 16.5z"/><circle fill="currentColor" cx="9.5" cy="9.5" r="1.5"/></svg>'
        },
        213653(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 12" width="8" height="12" fill="currentColor"><rect width="2" height="2" rx="1"/><rect width="2" height="2" rx="1" y="5"/><rect width="2" height="2" rx="1" y="10"/><rect width="2" height="2" rx="1" x="6"/><rect width="2" height="2" rx="1" x="6" y="5"/><rect width="2" height="2" rx="1" x="6" y="10"/></svg>'
        },
        594694(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 13 15" width="13" height="15" fill="none"><path stroke="currentColor" d="M4 14.5h2.5m2.5 0H6.5m0 0V.5m0 0h-5a1 1 0 0 0-1 1V4m6-3.5h5a1 1 0 0 1 1 1V4"/></svg>'
        },
        476265(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M17.5 7A3 3 0 0 1 15 9.96V14h5v1h-5v7.98a6.97 6.97 0 0 0 3.57-1.32A4.5 4.5 0 0 0 20.5 18h1a5.5 5.5 0 0 1-2.32 4.46A7.98 7.98 0 0 1 14.5 24c-1.6 0-3.33-.53-4.68-1.54A5.5 5.5 0 0 1 7.5 18h1c0 1.56.78 2.8 1.93 3.66A6.97 6.97 0 0 0 14 22.98V15H9v-1h5V9.96A3 3 0 1 1 17.5 7Zm-3 2a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>'
        },
        9301(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M11.68 9.74a95.6 95.6 0 0 0-5.76 7.56l-.84-.56c.51-.76 3.05-4.4 5.84-7.65a33.25 33.25 0 0 1 4.16-4.22c.66-.52 1.3-.94 1.89-1.17.59-.23 1.22-.3 1.76 0 .6.33.75.99.75 1.61a8.7 8.7 0 0 1-.42 2.3 56.38 56.38 0 0 1-2.33 5.98l-.42.97c-.78 1.78-1.52 3.48-2 4.86-.3.81-.49 1.48-.55 1.96a1.57 1.57 0 0 0 .01.57c.06.02.17.04.42-.08.28-.13.62-.38 1.02-.75.8-.73 1.71-1.82 2.66-2.94l.07-.08c.9-1.08 1.84-2.2 2.67-2.98.43-.4.85-.74 1.26-.95.4-.2.9-.33 1.35-.1.47.24.63.68.65 1.1.02.41-.1.88-.24 1.34-.14.47-.34 1-.55 1.53l-.02.05-.59 1.59c-.37 1.12-.57 2.12-.39 2.88.09.36.26.66.55.9.3.24.76.45 1.45.57l-.16.98c-.81-.13-1.45-.4-1.92-.78a2.6 2.6 0 0 1-.9-1.44c-.25-1.05.05-2.3.43-3.43.18-.55.4-1.1.6-1.62l.02-.06c.2-.54.4-1.03.53-1.46.14-.45.2-.78.2-1-.02-.2-.07-.24-.1-.25-.04-.02-.16-.05-.45.1-.29.14-.63.4-1.03.78-.8.74-1.7 1.82-2.62 2.92l-.05.05a34.79 34.79 0 0 1-2.74 3.04c-.43.39-.86.72-1.27.92-.41.19-.9.29-1.36.02a1.04 1.04 0 0 1-.48-.7 2.52 2.52 0 0 1-.01-.84c.07-.6.3-1.35.59-2.18.5-1.4 1.26-3.15 2.04-4.93l.41-.96c.92-2.11 1.8-4.2 2.29-5.87.24-.83.37-1.51.38-2.01 0-.52-.14-.68-.23-.74-.17-.1-.45-.12-.92.06-.46.18-1 .53-1.63 1.02a32.32 32.32 0 0 0-4.02 4.09Zm2.1 12.21Z"/></svg>'
        },
        582631(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 1" width="18" height="1"><rect width="18" height="1" fill="currentColor" rx=".5"/></svg>'
        },
        311124(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 2" width="18" height="2"><rect width="18" height="2" fill="currentColor" rx="1"/></svg>'
        },
        856053(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 3" width="18" height="3"><rect width="18" height="3" fill="currentColor" rx="1.5"/></svg>'
        },
        500778(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 4" width="18" height="4"><rect width="18" height="4" fill="currentColor" rx="2"/></svg>'
        },
        93715(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="currentColor"><rect width="18" height="2" rx="1" x="5" y="14"/><rect width="18" height="1" rx=".5" x="5" y="20"/><rect width="18" height="3" rx="1.5" x="5" y="7"/></svg>'
        },
        901159(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none" stroke="currentColor"><path stroke-linecap="round" d="M15.5 18.5h6m-3 3v-6"/><rect width="6" height="6" rx="1.5" x="6.5" y="6.5"/><rect width="6" height="6" rx="1.5" x="15.5" y="6.5"/><rect width="6" height="6" rx="1.5" x="6.5" y="15.5"/></svg>'
        },
        625653(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72" width="28" height="28"><path fill="#fff" d="M58.66 60.95a30 30 0 0 1-43.58-11.71q-1.3-.66-2.55-1.43a41 41 0 0 1-4.65-3.38 60 60 0 0 1-4.96-4.41A22 22 0 0 1 .2 36.37c-.46-.7-.04-1.27.47-1.72l.95-.8q.9-.78 1.8-1.58c.4-.37.62-.6.9-.92l.4-.45c.4-.43.34-.83-.06-1.24-.52-.53-.82-.9-1.13-1.25-.3-.36-.61-.72-1.14-1.26-.48-.48-.6-.9-.05-1.46.59-.63 1.34-1.39 2.11-2.16.97-.96 1.96-1.95 2.68-2.75.64-.7.72-.67 1.36.1.6.72 1 1.3 1.4 1.85a25 25 0 0 0 1.81 2.32c.58.67.87 1.02 1.82.64l.36-.15q.34-.9.73-1.78-.11-.34-.24-.81a30 30 0 0 0-.76-2.47c-.18-.52-.38-1.07-.62-1.88l-.19-.61c-.26-.99-.23-1.09.65-1.39.86-.3 2.03-.66 3.19-1.03 1.07-.34 2.13-.67 2.92-.94.51-.17.8.02.98.4a30 30 0 1 1 38.12 45.92M12.02 34.93l-.4.22-.53.3q-.8.47-.13 1.14.51.52 1.08.96a30 30 0 0 1-.02-2.62"/><path fill="#2962FF" d="M42 64c5.53 0 10.95-1.61 15.55-4.63s8.2-7.32 10.32-12.34a27 27 0 0 0 1.6-15.9 27.4 27.4 0 0 0-7.67-14.07 28 28 0 0 0-14.34-7.53 28.5 28.5 0 0 0-16.18 1.56 28 28 0 0 0-12.56 10.13 27.15 27.15 0 0 0 3.48 34.72A28.3 28.3 0 0 0 42 64"/><path fill="#FF5200" d="M27.83 30.91c-.54.03-1.47 0-2.38.14-1.76.28-3.54.58-5.27 1.03-1.25.32-2.46.85-3.64 1.37-1.42.61-2.8 1.31-4.19 2q-.74.38-.12.94.6.54 1.28.98c1.81 1.1 3.67 2.14 5.47 3.3 2.07 1.32 4.38 2.05 6.7 2.73 2.61.78 5.35.58 8.03.26 3.03-.37 6.06-.88 8.91-2.01 1.62-.65 3.15-1.51 4.69-2.34.66-.34.65-.58.06-1.01-1.19-.88-2.37-1.78-3.6-2.58-2.8-1.8-5.74-3.3-9.04-4.07-2.15-.5-4.3-.85-6.9-.73zM32.73 16v5.98l-.01 2.22c0 .58.24.94.85 1q.44.03.87.08c2.09.23 2.35.08 2.99-1.95q.84-2.77 1.66-5.53c.23-.77.37-.81 1.13-.54q2.21.8 4.44 1.57c.57.2.77.41.52 1.06-.73 2-1.39 4.03-2.07 6.04l-.16.59c-.3 1.37-.27 1.43 1.03 1.9q.29.1.56.23c.38.2.68.18 1.03-.13 1.75-1.5 3.55-2.95 5.28-4.48.55-.5 1.17-.42 1.61-.03q1.4 1.25 2.72 2.6.7.76-.03 1.57a192 192 0 0 1-3.52 3.81c-.34.37-.33.67 0 .98q1.62 1.58 3.3 3.15 1.22 1.15 2.46 2.28c.78.74.83 1.14.04 1.89-1.08 1.01-2.14 2.09-3.38 2.87a67 67 0 0 1-7.48 4.27 26 26 0 0 1-9.2 2.39c-3.4.23-6.8.28-10.17-.11a48 48 0 0 1-7.25-1.41 30 30 0 0 1-6.26-2.6 39 39 0 0 1-4.34-2.81 54 54 0 0 1-4.63-3.65c-.97-.88-1.75-1.98-2.53-3.03-.44-.58-.04-1.06.44-1.43.85-.66 1.73-1.29 2.56-1.97.54-.44 1.02-.94 1.53-1.43.37-.36.31-.69-.06-1.03l-2.93-2.67c-.44-.4-.55-.74-.05-1.21 1.24-1.17 2.44-2.4 3.65-3.59.6-.58.68-.55 1.27.09q1.79 1.96 3.64 3.86c.65.67 1.4.87 2.38.52 1.78-.64 1.85-.6 1.31-2.39-.48-1.6-1.06-3.18-1.6-4.78q-.1-.25-.18-.5c-.24-.82-.22-.9.6-1.15q2.32-.69 4.64-1.36c.61-.18.87.12 1.05.63q.8 2.6 1.64 5.2.22.74.63 1.4c.53.8 1.39.78 2.24.75 1.48-.05 1.68-.2 1.68-1.66q0-3.17-.1-6.33c-.03-1.04-.06-1.1 1-1.13 1.73-.05 3.46-.01 5.21-.01"/><path fill="#FDD600" d="m34.25 33.43.13-.26c-.4-.39-.74-.92-1.22-1.15a8 8 0 0 0-5.53-.64c-1.58.4-2.61 1.54-3.34 2.85-.8 1.44-1.08 3.05-.08 4.53.44.64 1.11 1.15 1.74 1.63a5.67 5.67 0 0 0 8.59-2.14c.32-.7.21-.95-.54-1.19q-1.2-.36-2.39-.73c-.52-.17-1.06-.34-1.06-1.04 0-.65.43-.92 1-1.07zm-6.31-3.4a24 24 0 0 1 6.94.73c3.3.77 6.25 2.24 9.06 4.05 1.25.8 2.43 1.7 3.62 2.56.59.43.6.67-.06 1.02-1.55.82-3.08 1.68-4.7 2.32a36 36 0 0 1-8.95 2c-2.7.33-5.44.52-8.07-.25-2.32-.68-4.64-1.4-6.73-2.73-1.8-1.14-3.66-2.17-5.48-3.28a10 10 0 0 1-1.29-.97c-.41-.36-.37-.7.13-.94q2.09-1.06 4.2-2a26 26 0 0 1 3.66-1.36c1.74-.44 3.51-.74 5.29-1.02.9-.15 1.84-.11 2.38-.14"/><path fill="#1D1D1B" d="M33.55 34.2q-1.33.39-2.66.75c-.57.15-1 .4-1 1.04 0 .66.54.84 1.05 1q1.19.34 2.36.7c.74.23.85.46.53 1.13a5.65 5.65 0 0 1-6.21 3.06c-.82-.16-1.6-.5-2.26-1a7 7 0 0 1-1.72-1.56c-1-1.43-.72-2.97.07-4.35a5.3 5.3 0 0 1 3.3-2.75 8 8 0 0 1 5.45.62c.48.22.82.73 1.2 1.11z"/></svg>'
        },
        336246(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M4.31 14.5a1.07 1.07 0 0 1 0-1.5L13 4.3c.42-.41 1.1-.41 1.52 0l.99 1c.42.42.41 1.11-.02 1.53l-5.38 5.12h12.83c.6 0 1.07.48 1.07 1.07v1.43c0 .6-.48 1.07-1.07 1.07H10.1l5.38 5.13c.44.41.45 1.1.02 1.53l-1 .99c-.41.42-1.1.42-1.5 0L4.3 14.5Zm7.97 9.38-8.67-8.67c-.81-.8-.82-2.12 0-2.93l8.68-8.67c.8-.81 2.12-.82 2.92 0l1 .99c.82.82.8 2.16-.04 2.96l-3.57 3.4h10.33c1.14 0 2.07.93 2.07 2.07v1.43c0 1.15-.93 2.07-2.07 2.07H12.6l3.57 3.4c.84.8.86 2.14.03 2.97l-.99.99c-.8.8-2.12.8-2.93 0Z"/></svg>'
        },
        59210(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M4.87 4.52a.5.5 0 0 1 .61.35L6.91 10h5.47l1.03-4.67c.14-.63 1.04-.63 1.18 0L15.62 10h5.47l1.43-5.13a.5.5 0 0 1 .96.26L22.13 10H25a.5.5 0 0 1 0 1h-3.15l-.83 3H25a.5.5 0 0 1 0 1h-4.26l-2.15 7.75c-.17.6-1.03.58-1.16-.03L15.7 15h-3.42l-1.72 7.72c-.13.6-1 .63-1.16.03L7.26 15H3a.5.5 0 1 1 0-1h3.98l-.83-3H3a.5.5 0 1 1 0-1h2.87L4.52 5.13a.5.5 0 0 1 .35-.61ZM7.19 11l.83 3h3.47l.66-3H7.2Zm5.99 0-.67 3h2.98l-.67-3h-1.64Zm1.42-1L14 7.3l-.6 2.7h1.2Zm1.25 1 .66 3h3.47l.83-3h-4.96Zm3.85 4h-2.97l1.32 5.94L19.7 15Zm-8.43 0H8.3l1.65 5.94L11.27 15Z"/></svg>'
        },
        384941(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M7.5 24v-5.5m0 0s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1v-6m-14 6v-6m0 0v-6s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1v6m-14 0s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1"/></svg>'
        },
        613789(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M14.08 3.73c.1.16.1.37 0 .54a9.4 9.4 0 0 0 3.35 13.26 9.9 9.9 0 0 0 6.49 1.18.5.5 0 0 1 .5.76 10.67 10.67 0 0 1-3.83 3.64 10.91 10.91 0 0 1-14.28-3.3A10.44 10.44 0 0 1 8.69 5.56a10.86 10.86 0 0 1 4.9-2.06.5.5 0 0 1 .49.22Zm8.3 15.61v.5c-1.91 0-3.8-.5-5.45-1.44a10.64 10.64 0 0 1-3.95-3.97 10.4 10.4 0 0 1-.3-9.72 9.6 9.6 0 0 0-6.37 5.39 9.39 9.39 0 0 0 .83 9.14 9.7 9.7 0 0 0 3.6 3.17 9.92 9.92 0 0 0 12.21-2.59c-.19.02-.38.02-.57.02v-.5Z"/></svg>'
        },
        346456(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M6 11.69C6 7.46 9.56 4 14 4c4.44 0 8 3.46 8 7.69 0 2.63-1.2 4.93-3.25 6.31H14.5v-5H18v-1h-8v1h3.5v5H9.14A8.06 8.06 0 0 1 6 11.69Zm2 6.67a9.1 9.1 0 0 1-3-6.67C5 6.87 9.05 3 14 3s9 3.87 9 8.69a8.51 8.51 0 0 1-3 6.62V22h-2v3h-8v-3H8v-3.64ZM11 22v2h6v-2h-6Zm-2-1v-2h10v2H9Z"/></svg>'
        },
        564021(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M6 14.5C6 9.78 9.78 6 14.5 6c4.72 0 8.5 3.78 8.5 8.5 0 4.72-3.78 8.5-8.5 8.5A8.46 8.46 0 0 1 6 14.5ZM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5ZM14 16V9h1v6h4v1h-5Z"/></svg>'
        },
        515576(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M6 14.5C6 9.78 9.78 6 14.5 6c4.72 0 8.5 3.78 8.5 8.5 0 4.72-3.78 8.5-8.5 8.5A8.46 8.46 0 0 1 6 14.5ZM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5ZM12 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm4 1a1 1 0 1 1 2 0 1 1 0 0 1-2 0Zm-6 4-.43.26v.01l.03.03a3.55 3.55 0 0 0 .3.4 5.7 5.7 0 0 0 9.22 0 5.42 5.42 0 0 0 .28-.4l.02-.03v-.01L19 17l-.43-.26v.02a2.45 2.45 0 0 1-.24.32c-.17.21-.43.5-.78.79a4.71 4.71 0 0 1-6.88-.8 4.32 4.32 0 0 1-.23-.31l-.01-.02L10 17Z"/></svg>'
        },
        795886(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 10" width="20" height="10"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M2 1l8 8 8-8"/></svg>'
        },
        592467(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"><path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d="M7.5 13a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM5 14.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0zm9.5-1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM12 14.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0zm9.5-1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM19 14.5a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0z"/></svg>'
        },
        903985(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M22 6H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h10v1H6a2 2 0 0 1-2-2V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v8h-1V7a1 1 0 0 0-1-1m-6 6.77-3.41-2.48-.6.81 4 2.9 4-2.9-.58-.8zm-4 2.47L8.59 17.7l-.6-.8L12 14 16 16.9l-.59.81zM21 17v3h-3v1h3v3h1v-3h3v-1h-3v-3z"/></svg>'
        },
        125276(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M12.65 5.1a9.07 9.07 0 0 1 2.7 0 12.44 12.44 0 0 1 2.13 4.61c-1.06.2-2.24.29-3.48.29a18.6 18.6 0 0 1-3.48-.3 12.44 12.44 0 0 1 2.13-4.6Zm-.53-.92a10 10 0 0 0 0 19.65 10.05 10.05 0 0 0 3.76 0 10 10 0 0 0 0-19.65 10.05 10.05 0 0 0-3.76 0Zm4.68 1.26a14.4 14.4 0 0 1 1.66 4.05 7.06 7.06 0 0 0 2.5-1.2 9.01 9.01 0 0 0-4.16-2.85Zm4.75 3.66a8.12 8.12 0 0 1-2.88 1.37 18.93 18.93 0 0 1 0 7.06c1.1.3 2.08.74 2.88 1.37a8.96 8.96 0 0 0 0-9.8Zm-.59 10.6a7.05 7.05 0 0 0-2.5-1.19 14.1 14.1 0 0 1-1.65 4.04 9.01 9.01 0 0 0 4.15-2.85Zm-5.61 3.2a12.27 12.27 0 0 0 2.14-4.61c-1.07-.2-2.25-.29-3.49-.29-1.25 0-2.42.09-3.49.3a12.27 12.27 0 0 0 2.14 4.6 9.06 9.06 0 0 0 2.7 0Zm-4.16-.35a14.1 14.1 0 0 1-1.65-4.03c-.96.27-1.8.66-2.5 1.19a9.01 9.01 0 0 0 4.15 2.84ZM6.45 18.9a8.57 8.57 0 0 1 2.87-1.35 19.19 19.19 0 0 1 .01-7.1A8.58 8.58 0 0 1 6.45 9.1a8.96 8.96 0 0 0 0 9.8Zm.6-10.6a9.01 9.01 0 0 1 4.15-2.86 14.38 14.38 0 0 0-1.65 4.04 7.54 7.54 0 0 1-2.5-1.19ZM10 14c0-1.15.1-2.27.3-3.32 1.17.23 2.42.32 3.7.32 1.27 0 2.53-.09 3.7-.3a17.93 17.93 0 0 1 0 6.61A20 20 0 0 0 14 17c-1.29 0-2.54.09-3.7.32A18.2 18.2 0 0 1 10 14Z"/></svg>'
        },
        668145(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M15.08 5.75a5.07 5.07 0 0 1 7.17 7.17l-3.23 3.23-.7-.7 3.22-3.24a4.07 4.07 0 1 0-5.75-5.75l-3.23 3.23-.7-.71 3.22-3.23Zm-9.33 9.33a5.07 5.07 0 1 0 7.17 7.17l3.23-3.23-.7-.7-3.24 3.22a4.07 4.07 0 1 1-5.75-5.75l3.23-3.23-.71-.7-3.23 3.22Zm10.77-4.3-5.74 5.74.7.7 5.75-5.74-.71-.7Z"/></svg>'
        },
        618939(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M14 6a3 3 0 0 0-3 3v3h6V9a3 3 0 0 0-3-3zm4 6V9a4 4 0 0 0-8 0v3H8.5A2.5 2.5 0 0 0 6 14.5v7A2.5 2.5 0 0 0 8.5 24h11a2.5 2.5 0 0 0 2.5-2.5v-7a2.5 2.5 0 0 0-2.5-2.5H18zm-5 5a1 1 0 1 1 2 0v2a1 1 0 1 1-2 0v-2zm-6-2.5c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v7c0 .83-.67 1.5-1.5 1.5h-11A1.5 1.5 0 0 1 7 21.5v-7z"/></svg>'
        },
        192132(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M14 6a3 3 0 0 0-3 3v3h8.5a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 6 21.5v-7A2.5 2.5 0 0 1 8.5 12H10V9a4 4 0 0 1 8 0h-1a3 3 0 0 0-3-3zm-1 11a1 1 0 1 1 2 0v2a1 1 0 1 1-2 0v-2zm-6-2.5c0-.83.67-1.5 1.5-1.5h11c.83 0 1.5.67 1.5 1.5v7c0 .83-.67 1.5-1.5 1.5h-11A1.5 1.5 0 0 1 7 21.5v-7z"/></svg>'
        },
        391585(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path fill="currentColor" d="M4 13h5v1H4v-1zM12 13h5v1h-5v-1zM20 13h5v1h-5v-1z"/></svg>'
        },
        968930(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M3 13h2v2H3v-2Zm5 0h2v2H8v-2Zm7 0h-2v2h2v-2Zm3 0h2v2h-2v-2Zm7 0h-2v2h2v-2Z"/></svg>'
        },
        261561(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M23 8H5V7h18v1ZM9 14H5v-1h4v1Zm3 0h4v-1h-4v1Zm11 0h-4v-1h4v1ZM7 19H5v2h2v-2Zm2 0h2v2H9v-2Zm6 0h-2v2h2v-2Zm2 0h2v2h-2v-2Zm6 0h-2v2h2v-2Z"/></svg>'
        },
        206495(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path stroke="currentColor" d="M4 13.5h20"/></svg>'
        },
        67291(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 8" width="16" height="8"><path fill="currentColor" d="M0 1.475l7.396 6.04.596.485.593-.49L16 1.39 14.807 0 7.393 6.122 8.58 6.12 1.186.08z"/></svg>'
        },
        821099(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16"><path fill="currentColor" d="M10.62.72a2.47 2.47 0 0 1 3.5 0l1.16 1.16c.96.97.96 2.54 0 3.5l-.58.58-8.9 8.9-1 1-.14.14H0v-4.65l.14-.15 1-1 8.9-8.9.58-.58Zm2.8.7a1.48 1.48 0 0 0-2.1 0l-.23.23 3.26 3.26.23-.23c.58-.58.58-1.52 0-2.1l-1.16-1.16Zm.23 4.2-3.26-3.27-8.2 8.2 3.25 3.27 8.2-8.2Zm-8.9 8.9-3.27-3.26-.5.5V15h3.27l.5-.5Z"/></svg>'
        },
        617574(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M12.56 16.15 6.71 22h8.28a9.46 9.46 0 0 0-2.43-5.85Zm.71-.71 8.08-8.09-.7-.7-15.5 15.5-.86.85H24v-1h-8.01a10.46 10.46 0 0 0-2.72-6.56Z"/></svg>'
        },
        369924(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M20.1 4 25 9.32l-.73.68-4.9-5.32.73-.68ZM7.9 4 3 9.32l.73.68 4.91-5.32L7.91 4ZM14 15v-5h1v6h-4v-1h3Z"/><path fill="currentColor" d="M5 15a9 9 0 1 1 18 0 9 9 0 0 1-18 0Zm9-8a8 8 0 1 0 0 16 8 8 0 0 0 0-16Z"/></svg>'
        },
        747181(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M21.35 7.35a.5.5 0 0 0-.7-.7L14 13.29 7.35 6.65a.5.5 0 1 0-.7.7L13.29 14l-6.64 6.65a.5.5 0 0 0 .7.7L14 14.71l6.65 6.64a.5.5 0 0 0 .7-.7L14.71 14l6.64-6.65z"/></svg>'
        },
        635179(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path fill="currentColor" fill-rule="evenodd" d="m17.13 9.74 7.37.9-5.44 5.06L20.4 23 14 19.38 7.6 23l1.34-7.3-5.44-5.06 7.37-.9L14 3l3.13 6.74Zm5.11 1.63-4.26 3.97 1.04 5.74L14 18.24l-5.02 2.84 1.04-5.74-4.26-3.97 5.79-.7L14 5.37l2.45 5.3 5.8.7Z"/></svg>'
        },
        915090(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14"><path stroke="currentColor" stroke-width="1.2" d="m1.5 1.5 11 11m0-11-11 11" vector-effect="non-scaling-stroke"/></svg>'
        },
        628428(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M19.75 5h3.07l-6.7 7.62L24 23h-6.17l-4.84-6.3L7.46 23H4.4l7.17-8.16L4 5h6.33l4.37 5.75L19.75 5Zm-1.24 16h1.7L9.54 7H7.7l10.8 14Z"/></svg>'
        }
    }
]);