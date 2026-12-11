(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [77962], {
        878895(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            const o = {
                wrapper: "wrapper-stIRCvLu",
                hovered: "hovered-stIRCvLu",
                switchWrap: "switchWrap-stIRCvLu",
                withIcon: "withIcon-stIRCvLu",
                labelRow: "labelRow-stIRCvLu",
                label: "label-stIRCvLu",
                icon: "icon-stIRCvLu",
                label_disabled: "label_disabled-stIRCvLu",
                labelHint: "labelHint-stIRCvLu",
                labelOn: "labelOn-stIRCvLu",
                accessible: "accessible-stIRCvLu"
            }
        },
        976169(e, t, n) {
            "use strict";
            n.d(t, {
                default: () => o
            });
            const o = {
                button: "button-zm3YRUFG",
                pressed: "pressed-zm3YRUFG",
                hover: "hover-zm3YRUFG",
                clicked: "clicked-zm3YRUFG",
                isInteractive: "isInteractive-zm3YRUFG",
                accessible: "accessible-zm3YRUFG",
                isGrouped: "isGrouped-zm3YRUFG",
                isActive: "isActive-zm3YRUFG",
                isOpened: "isOpened-zm3YRUFG",
                isDisabled: "isDisabled-zm3YRUFG",
                text: "text-zm3YRUFG",
                icon: "icon-zm3YRUFG",
                endIcon: "endIcon-zm3YRUFG"
            }
        },
        12031(e, t, n) {
            "use strict";
            n.d(t, {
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
        625698(e, t, n) {
            "use strict";
            n.d(t, {
                defaultHintStateHandler: () => a
            });
            var o = n(441035);
            const a = {
                getHintState: (e, t) => {
                    if (!e || t) return !0;
                    const n = o.getBool(e);
                    return window.is_authenticated && (n || void 0 === n)
                },
                setHintState: e => {
                    e && o.setValue(e, !1, {
                        forceFlush: !0
                    })
                }
            }
        },
        914713(e, t, n) {
            "use strict";
            n.d(t, {
                createSnapshotImageUrls: () => i
            });
            var o = n(858497),
                a = n(227868);

            function i(e) {
                if (!e || !/[0-9a-zA-Z]{8}/.test(e)) return null;
                const t = (0, o.environment)();
                if ("battle" === t || "staging" === t) {
                    const t = e.charAt(0).toLowerCase(),
                        n = `${(0,a.getEnvValue)("AWS_S3_CDN")}/snapshots/${t}`;
                    return {
                        preview: `${n}/${e}_thumb.png`,
                        url: `${n}/${e}.png`
                    }
                } {
                    const t = `${window.location.protocol}//${window.location.host}`;
                    return {
                        preview: `${t}/x/${e}/s/`,
                        url: `${t}/x/${e}/`
                    }
                }
            }
        },
        671545(e, t, n) {
            "use strict";
            n.d(t, {
                convertImageNameToUrl: () => a
            });
            var o = n(858497);

            function a(e) {
                return (0, o.isProd)() ? "https://www.tradingview.com/x/" + e + "/" : window.location.protocol + "//" + window.location.host + "/x/" + e + "/"
            }
        },
        539273(e, t, n) {
            "use strict";
            n.d(t, {
                SYMPHONY_COMMUNICATION_CHANNEL_LOADER: () => o
            });
            const o = (0, n(881594).createServiceDescriptor)("symphony.communication-channel-loader")
        },
        795229(e, t, n) {
            "use strict";
            n.d(t, {
                useClientSnapshot: () => c
            });
            var o = n(779474),
                a = n(237547),
                i = n(896683),
                r = n(539273),
                s = n(178674),
                l = n(508956);

            function c(e) {
                const [t, n] = (0, o.useState)(!1);
                let c = null;
                const d = (0, o.useCallback)(async () => {
                        const t = e(),
                            n = t.then(e => new Promise(t => e.canvas.toBlob(e => {
                                null !== e && t(e)
                            })));
                        try {
                            await (0, a.writePromiseUsingApi)(n, "image/png"), l.emit("onClientScreenshotCopiedToClipboard")
                        } catch (e) {
                            const {
                                canvas: n
                            } = await t;
                            window.open() ? .document.write(`<img width="100%" src="${n.toDataURL()}"/>`)
                        }
                    }, [e]),
                    u = (0, o.useCallback)(async () => {
                        const t = await e(),
                            n = await
                        function(e) {
                            return new Promise(t => {
                                try {
                                    e.canvas.toBlob(e => {
                                        if (null === e) throw new Error("Unable to generate blob");
                                        t(URL.createObjectURL(e))
                                    })
                                } catch {
                                    t(e.canvas.toDataURL())
                                }
                            })
                        }(t);
                        n && (0, i.downloadFile)(`${t.name}.png`, n)
                    }, [e]);
                return c = (0, o.useCallback)(async () => {
                    n(!0);
                    const t = await e(),
                        o = await ((0, s.serviceOrNull)(r.SYMPHONY_COMMUNICATION_CHANNEL_LOADER) ? .() ? ? null);
                    o && await o.shareScreenshot(t), n(!1)
                }, [e]), {
                    copySnapshotToClipboard: d,
                    downloadSnapshot: u,
                    shareSymphony: c,
                    symphonyLoading: t
                }
            }
        },
        633194(e, t, n) {
            "use strict";
            n.d(t, {
                useServerSnapshot: () => x
            });
            var o, a = n(779474),
                i = n(862087),
                r = n(237547),
                s = n(828912),
                l = n(880912);

            function c(e = "about:blank", t = "snapshot_tweet") {
                const n = Math.round(screen.width / 2 - 275),
                    o = Math.round(screen.height / 2 - 210);
                return window.open(e, t, `scrollbars=yes,resizable=yes,toolbar=no,location=yes,\n\t\t\twidth=550,height=420,\n\t\t\tleft=${n},top=${o}`)
            }! function(e) {
                function t(e, t, n) {
                    return n ? t + " from cmegroup.com via @tradingview $" + e : `Check out my #${e} analysis on @TradingView: ${t}`
                }

                function n(e, n, o) {
                    return "https://twitter.com/intent/tweet?&text=" + encodeURIComponent(t(e, n, o))
                }
                e.getStatus = t, e.shareSnapshotInstantly = function(e, t, o) {
                    c(n(e, t, o))
                }, e.createTwitterHrefWithCustomText = function(e, t) {
                    const n = e.replace("{url}", t);
                    return `https://twitter.com/intent/tweet?text=${encodeURIComponent(n)}`
                }, e.createTwitterHrefBySymbol = n
            }(o || (o = {}));
            var d = n(727516),
                u = n(914713),
                h = n(53141),
                m = n(508956),
                v = n(897222),
                p = n(76295),
                f = n(349919),
                g = n(93738),
                b = n(756067);

            function w(e, t, o) {
                return (0, f.getTVD)() || (0, v.isOnMobileAppPage)("any") || "_self" === t || (0, p.isSymphonyEmbed)() ? function(e, t, n) {
                    return e.then(e => {
                        void 0 !== e && open(e, t, n)
                    }, () => {})
                }(e, t, o) : async function(e, t, o) {
                    const a = URL.createObjectURL(new Blob([`<!doctype html><html style="background-color:${getComputedStyle(document.documentElement).backgroundColor}"><head><meta charset="utf-8"><title>${g.t(null,void 0,n(436504))}</title></head><body style="background-color:${getComputedStyle(document.body).backgroundColor}"></body></html>`], {
                        type: "text/html"
                    }));
                    try {
                        b.isIOS && await new Promise(e => setTimeout(e));
                        const n = open(a, t, o);
                        if (!n) throw new Error("cound not open a new tab");
                        const i = await e.catch(() => {});
                        void 0 !== i ? n.location.replace(i) : n.close()
                    } finally {
                        URL.revokeObjectURL(a)
                    }
                }(e, t, o)
            }

            function x(e) {
                const [t, n] = (0, a.useState)(!1), [v, p] = (0, a.useState)(!1), [f, g] = (0, a.useState)(!1), [b, w] = (0, a.useState)(!1), x = (0, s.useIsMounted)();
                return {
                    takeSnapshot: (0, a.useCallback)(async (t = !1) => {
                        const o = e();
                        try {
                            if (t) p(!0), await C(o);
                            else {
                                n(!0);
                                const e = o.then(e => new Blob([e.imageUrl], {
                                    type: "text/plain"
                                }));
                                await (0, r.writePromiseUsingApi)(e, "text/plain"), m.emit("onServerScreenshotCopiedToClipboard")
                            }
                        } catch (e) {
                            await C(o)
                        } finally {
                            x.current && (p(!1), n(!1), (0, l.globalCloseMenu)())
                        }
                    }, [e]),
                    takeSnapshotEmbedCode: (0, a.useCallback)(async () => {
                        g(!0);
                        const t = e();
                        try {
                            const e = 720,
                                n = t.then(async t => {
                                    if (!t.symbol) throw new Error("Symbol not found in ServerSnapshotResult");
                                    const n = await (0, d.snapshoter)().getSnapshot(t.symbol, new Set(["description"])),
                                        o = "error" !== n.status ? n.values.description : t.symbol,
                                        a = t.imageUrl.match(/\/x\/([0-9a-zA-Z]{8})/) ? .[1] ? ? "",
                                        i = (0, u.createSnapshotImageUrls)(a) ? .url;
                                    return new Blob([`<img width="${e}" loading="lazy" src="${i}"/><p><a href="https://www.tradingview.com${(0,h.getSymbolPagePath)({shortName:t.symbol})}">${o} chart</a> by TradingView</p>`], {
                                        type: "text/plain"
                                    })
                                });
                            await (0, r.writePromiseUsingApi)(n, "text/plain"), m.emit("onServerScreenshotEmbedCodeCopiedToClipboard")
                        } catch (e) {
                            await C(t)
                        } finally {
                            x.current && (g(!1), (0, l.globalCloseMenu)())
                        }
                    }, [e]),
                    shareSnapshot: (0, a.useCallback)(async t => {
                        w(!0);
                        const n = c();
                        let a;
                        try {
                            a = await e()
                        } catch (e) {
                            return n.close(), void(x.current && w(!1))
                        }
                        if (t) n.location.href = o.createTwitterHrefWithCustomText(t, a.imageUrl);
                        else {
                            if (!a.symbol) return void w(!1); {
                                const e = "cme" === (0, i.embedWidgetCustomer)();
                                n.location.href = o.createTwitterHrefBySymbol(a.symbol, a.imageUrl, e)
                            }
                        }
                        x.current && (w(!1), (0, l.globalCloseMenu)())
                    }, [e]),
                    copyLinkLoading: t,
                    newTabLoading: v,
                    embedCodeLoading: f,
                    tweetLoading: b
                }
            }
            async function C(e) {
                return w(e.then(e => e.imageUrl))
            }
        },
        624642(e, t, n) {
            "use strict";
            n.d(t, {
                bindScreenshot: () => v
            });
            var o = n(413274),
                a = n(93738),
                i = n(779474),
                r = n(221896),
                s = n(102793),
                l = n(671545),
                c = n(768830),
                d = n(428329);
            const u = new c.DateTimeFormatter({
                    dateTimeSeparator: "_",
                    timeFormat: "%h-%m-%s"
                }),
                h = {
                    takeSnapshot: a.t(null, void 0, n(207371))
                },
                m = (0, s.registryContextType)();

            function v(e) {
                var t;
                return (t = class extends i.PureComponent {
                    render() {
                        const {
                            className: t,
                            id: n
                        } = this.props;
                        return (0, o.jsx)(e, {
                            id: n,
                            className: t,
                            tooltip: h.takeSnapshot,
                            serverSnapshot: this._serverSnapshot,
                            clientSnapshot: this._clientSnapshot,
                            snapshotUrl: this.context.snapshotUrl
                        })
                    }
                    constructor(e, t) {
                        super(e, t), this._clientSnapshot = async () => {
                            const e = this.context.chartWidgetCollection.activeChartWidget.value().model().mainSeries().actualSymbol();
                            return {
                                canvas: await this.context.chartWidgetCollection.clientSnapshot(),
                                name: `${(0,d.shortName)(e)}_${u.formatLocal(new Date)}`
                            }
                        }, this._serverSnapshot = async () => {
                            const e = this.context.chartWidgetCollection.activeChartWidget.value().model().mainSeries().actualSymbol(),
                                t = await this.context.chartWidgetCollection.takeScreenshot(),
                                n = (0, l.convertImageNameToUrl)(t);
                            return {
                                symbol: (0, d.shortName)(e),
                                imageUrl: n
                            }
                        }, (0, s.validateRegistry)(t, {
                            chartWidgetCollection: r.any.isRequired
                        })
                    }
                }).contextType = m, t
            }
        },
        770513(e, t, n) {
            "use strict";
            n.d(t, {
                MenuItemSolutionButton: () => l
            });
            var o = n(413274),
                a = (n(779474), n(136369)),
                i = n(258551),
                r = n(236390),
                s = n(93738);

            function l(e) {
                const {
                    solutionId: t
                } = e, [l, c] = (0, i.useRovingTabindexElement)(null), d = s.t(null, void 0, n(349501));
                return (0, o.jsx)(a.IconQuestionInformation, {
                    ref: l,
                    icon: a.IconQuestionInformationIcon.Question,
                    ariaLabel: d,
                    tooltip: d,
                    onClick: () => (0, r.showSupportDialog)({
                        solutionId: t
                    }),
                    tabIndex: c,
                    className: "apply-common-tooltip",
                    renderComponent: "button"
                })
            }
        },
        448232(e, t, n) {
            "use strict";
            n.d(t, {
                WorkspaceContainersSettingsKey: () => o
            });
            var o = function(e) {
                return e.AiCopilotAreaHint = "hint.aiCopilotArea", e.ChartButtonsInBurgerMenuHint = "hint.chartButtonsInBurgerMenu", e.ChartToolsLockMode = "ChartToolsLockMode", e.CustomIntervalsDefaults2and10MinutesMigration = "IntervalWidget.intervalsDefaults2and10MinutesMigration", e.IndicatorsMenuSavedTab = "IndicatorsWidget.menu.savedTab",
                    e.IntervalPickerEditHint = "hint.intervalPickerEdit", e.IntervalsMenuViewState = "IntervalWidget.menu.viewState", e.LineToolEmojiRecents = "linetoolemoji.recents", e.LineToolIconRecents = "linetoolicon.recenticons", e.LineToolStickersRecents = "linetoolsticker.recents", e.MagnetHint = "hint.magnet", e.MultiChartReplayModeHint = "hint.multiChartReplayMode", e.RecentStudyTemplates = "StudyTemplates.recent", e.TemplatesMenuViewState = "TemplatesWidget.menu.viewState", e.ToolButtonIconsLastCategory = "ToolButtonIcons.LastCategory", e
            }({})
        },
        185810(e, t, n) {
            "use strict";
            n.d(t, {
                focusFirstMenuItem: () => d,
                handleAccessibleMenuFocus: () => l,
                handleAccessibleMenuKeyDown: () => c,
                queryMenuElements: () => m
            });
            var o = n(653868),
                a = n(706360),
                i = n(375349),
                r = n(342126);
            const s = [37, 39, 38, 40];

            function l(e, t) {
                if (!e.target) return;
                const n = e.relatedTarget ? .getAttribute("aria-activedescendant");
                if (e.relatedTarget !== t.current) {
                    const e = n && document.getElementById(n);
                    if (!e || e !== t.current) return
                }
                d(e.target)
            }

            function c(e) {
                if (e.defaultPrevented) return;
                const t = (0, i.hashFromEvent)(e);
                if (!s.includes(t)) return;
                const n = document.activeElement;
                if (!(document.activeElement instanceof HTMLElement)) return;
                const r = m(e.currentTarget).sort(o.navigationOrderComparator);
                if (0 === r.length) return;
                const l = document.activeElement.closest('[data-role="menuitem"]') || document.activeElement.parentElement ? .querySelector('[data-role="menuitem"]');
                if (!(l instanceof HTMLElement)) return;
                const c = r.indexOf(l);
                if (-1 === c) return;
                const d = v(l),
                    p = d.indexOf(document.activeElement),
                    f = -1 !== p,
                    g = e => {
                        n && (0, a.becomeSecondaryElement)(n), (0, a.becomeMainElement)(e), e.focus()
                    };
                switch ((0, o.mapKeyCodeToDirection)(t)) {
                    case o.NavigationDirection.InlinePrev:
                        if (!d.length) return;
                        e.preventDefault(), g(0 === p ? r[c] : f ? u(d, p, -1) : d[d.length - 1]);
                        break;
                    case o.NavigationDirection.InlineNext:
                        if (!d.length) return;
                        e.preventDefault(), p === d.length - 1 ? g(r[c]) : g(f ? u(d, p, 1) : d[0]);
                        break;
                    case o.NavigationDirection.BlockPrev:
                        {
                            e.preventDefault();
                            const t = u(r, c, -1);
                            if (f) {
                                const e = h(t, p);
                                g(e || t);
                                break
                            }
                            g(t);
                            break
                        }
                    case o.NavigationDirection.BlockNext:
                        {
                            e.preventDefault();
                            const t = u(r, c, 1);
                            if (f) {
                                const e = h(t, p);
                                g(e || t);
                                break
                            }
                            g(t)
                        }
                }
            }

            function d(e) {
                const [t] = m(e);
                t && ((0, a.becomeMainElement)(t), t.focus())
            }

            function u(e, t, n) {
                return e[(t + e.length + n) % e.length]
            }

            function h(e, t) {
                const n = v(e);
                return n.length ? n[(t + n.length) % n.length] : null
            }

            function m(e) {
                return Array.from(e.querySelectorAll('[data-role="menuitem"]:not([disabled]):not([aria-disabled="true" i])')).filter((0, r.createScopedVisibleElementFilter)(e))
            }

            function v(e) {
                return Array.from(e.querySelectorAll('[tabindex]:not([disabled]):not([aria-disabled="true" i])')).filter((0, r.createScopedVisibleElementFilter)(e))
            }
        },
        713186(e, t, n) {
            "use strict";
            n.d(t, {
                AccessibleMenuItem: () => m
            });
            var o = n(413274),
                a = (n(779474), n(914487)),
                i = n.n(a),
                r = n(375349),
                s = n(258551),
                l = n(117746),
                c = n(820619);

            function d(e) {
                const {
                    trackEventObject: t,
                    trackRightClick: n,
                    trackMouseWheelClick: a,
                    onClick: i,
                    onContextMenu: r,
                    onMouseUp: s,
                    link: d,
                    ...u
                } = e;
                return (0, o.jsx)(c.PopupMenuItem, { ...u,
                    link: d,
                    onClick: function(e, n) {
                        t && (0, l.trackEvent)(t.category, t.event, t.label), i && i(e, n)
                    },
                    onContextMenu: function(e) {
                        t && n && (0, l.trackEvent)(t.category, t.event, `${t.label}_rightClick`), r && r(e)
                    },
                    onMouseUp: function(e) {
                        if (1 === e.button && d && t) {
                            let e = t.label;
                            a && (e += "_mouseWheelClick"), (0, l.trackEvent)(t.category, t.event, e)
                        }
                        s && s(e)
                    }
                })
            }
            const u = "accessible-DHqgybzh",
                h = "active-DHqgybzh";

            function m(e) {
                const {
                    className: t,
                    reference: n,
                    ...a
                } = e, [l, c] = (0, s.useRovingTabindexElement)(n ? ? null);
                return (0, o.jsx)(d, { ...a,
                    className: i()(u, e.isActive && h, t),
                    reference: l,
                    tabIndex: c,
                    onKeyDown: function(e) {
                        if (e.target !== e.currentTarget) return;
                        const t = (0, r.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), l.current instanceof HTMLElement && l.current.click())
                    },
                    "data-role": "menuitem",
                    "aria-disabled": e.isDisabled || e["aria-disabled"],
                    toolboxRole: "toolbar"
                })
            }
        },
        261877(e, t, n) {
            "use strict";
            n.d(t, {
                LabelWithLoader: () => l
            });
            var o = n(413274),
                a = (n(779474), n(914487)),
                i = n.n(a),
                r = n(128292);
            const s = "hidden-YUSo1mMH";

            function l(e) {
                const t = i()(e.isLoading && s),
                    n = i()(!e.isLoading && s);
                return (0, o.jsxs)("div", {
                    children: [(0, o.jsx)("span", {
                        className: t,
                        children: e.children
                    }), (0, o.jsx)("span", {
                        className: n,
                        children: (0, o.jsx)(r.Loader, {})
                    })]
                })
            }
        },
        448797(e, t, n) {
            "use strict";
            n.d(t, {
                MenuFavoriteButton: () => v
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(258551),
                l = n(495966),
                c = n(268856);
            const d = "button-us73hsSg",
                u = "active-us73hsSg",
                h = "favorite-us73hsSg",
                m = "filled-us73hsSg";

            function v(e) {
                const {
                    onClick: t,
                    isFilled: n,
                    isActive: i,
                    className: v,
                    colorType: p = "legacy",
                    ...f
                } = e, [g, b] = (0, s.useRovingTabindexElement)(null), w = n ? c.removeTitlesMap[c.RemoveTitleType.Remove] : c.removeTitlesMap[c.RemoveTitleType.Add];
                return (0, a.useLayoutEffect)(() => {
                    const e = g.current;
                    e instanceof HTMLElement && e.dispatchEvent(new CustomEvent("common-tooltip-update"))
                }, [w, g]), (0, o.jsx)("button", {
                    ref: g,
                    tabIndex: b,
                    onClick: t,
                    className: r()(d, i && u, v, "apply-common-tooltip"),
                    type: "button",
                    "aria-label": w,
                    "data-tooltip": w,
                    "data-qa-id": "preset-menu-favorite-button",
                    children: (0, o.jsx)(l.FavoriteButton, { ...f,
                        isFilled: n,
                        isActive: i,
                        title: "",
                        className: r()(h, "new" === p && n && m, i && u)
                    })
                })
            }
        },
        197697(e, t, n) {
            "use strict";
            n.d(t, {
                DEFAULT_MENU_ITEM_SWITCHER_THEME: () => h,
                MenuItemSwitcher: () => m
            });
            var o = n(413274),
                a = (n(779474), n(914487)),
                i = n.n(a),
                r = n(215980),
                s = n(867481),
                l = n(375349),
                c = n(258551),
                d = n(715639),
                u = n(878895);
            const h = u.default;

            function m(e) {
                const {
                    role: t,
                    checked: n,
                    onChange: a,
                    className: h,
                    id: m,
                    label: v,
                    labelDescription: p,
                    preventLabelHighlight: f,
                    value: g,
                    reference: b,
                    switchReference: w,
                    theme: x = u.default,
                    disabled: C,
                    switchRole: y,
                    icon: S
                } = e, [E, N] = (0, c.useRovingTabindexElement)(null), I = i()(x.label, n && !f && x.labelOn, C && u.default.label_disabled), L = i()(h, x.wrapper, n && x.wrapperWithOnLabel, p && x.wrapperWithDescription);
                return (0, o.jsxs)("label", {
                    role: t,
                    className: i()(L, S && x.withIcon, u.default.accessible),
                    htmlFor: m,
                    ref: b,
                    onKeyDown: function(e) {
                        if (e.target !== e.currentTarget) return;
                        const t = (0, l.hashFromEvent)(e);
                        13 !== t && 32 !== t || (e.preventDefault(), E.current instanceof HTMLElement && E.current.click())
                    },
                    tabIndex: N,
                    "data-role": "menuitem",
                    "aria-disabled": C || void 0,
                    "aria-selected": n,
                    children: [void 0 !== S && (0, o.jsx)(s.Icon, {
                        className: x.icon,
                        icon: S
                    }), (0, o.jsxs)("div", {
                        className: x.labelRow,
                        children: [(0, o.jsx)("div", {
                            className: I,
                            children: v
                        }), p && (0, o.jsx)("div", {
                            className: x.labelHint,
                            children: p
                        })]
                    }), (0, o.jsx)("div", {
                        className: u.default.switchWrap,
                        children: (0, o.jsx)(r.Switch, {
                            disabled: C,
                            className: x.switch,
                            reference: function(e) {
                                E(e), w ? .(e)
                            },
                            checked: n,
                            onChange: function(e) {
                                const t = e.target.checked;
                                void 0 !== a && a(t)
                            },
                            value: g,
                            tabIndex: -1,
                            id: m,
                            role: y,
                            ariaDisabled: !0,
                            ...(0, d.filterDataProps)(e)
                        })
                    })]
                })
            }
        },
        712948(e, t, n) {
            "use strict";
            n.d(t, {
                menuItemSwitcherMobileTheme: () => i
            });
            var o = n(631548),
                a = n(197697);
            const i = (0, o.mergeThemes)(a.DEFAULT_MENU_ITEM_SWITCHER_THEME, {
                wrapper: "wrapper-f15weZMl",
                labelRow: "labelRow-f15weZMl",
                label: "label-f15weZMl",
                labelHint: "labelHint-f15weZMl",
                labelOn: "labelOn-f15weZMl"
            })
        },
        102793(e, t, n) {
            "use strict";
            n.d(t, {
                RegistryProvider: () => c,
                registryContextType: () => u,
                useRegistry: () => d,
                validateRegistry: () => l
            });
            var o = n(413274),
                a = n(779474),
                i = n(221896),
                r = n.n(i);
            const s = a.createContext({});

            function l(e, t) {
                r().checkPropTypes(t, e, "context", "RegistryContext")
            }

            function c(e) {
                const {
                    validation: t,
                    value: n
                } = e;
                return l(n, t), (0, o.jsx)(s.Provider, {
                    value: n,
                    children: e.children
                })
            }

            function d(e) {
                const t = (0, a.useContext)(s);
                return l(t, e), t
            }

            function u() {
                return s
            }
        },
        854975(e, t, n) {
            "use strict";
            n.d(t, {
                DEFAULT_TOOL_WIDGET_BUTTON_THEME: () => c,
                ToolWidgetButton: () => d
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(867481),
                l = n(976169);
            const c = l.default,
                d = a.forwardRef((e, t) => {
                    const {
                        tag: n = "div",
                        icon: i,
                        endIcon: c,
                        isActive: d,
                        isOpened: u,
                        isDisabled: h,
                        isDisabledAppearance: m,
                        isDisableInteraction: v,
                        isGrouped: p,
                        isHovered: f,
                        isClicked: g,
                        onClick: b,
                        text: w,
                        textBeforeIcon: x,
                        title: C,
                        theme: y = l.default,
                        className: S,
                        forceInteractive: E,
                        "data-name": N,
                        "data-tooltip": I,
                        tooltipPosition: L,
                        children: M,
                        isPressed: k,
                        ...T
                    } = e, R = r()(S, y.button, {
                        "apply-common-tooltip": Boolean(C || I),
                        "common-tooltip-vertical": Boolean(I) && "vertical" === L,
                        [y.isActive]: d,
                        [y.isOpened]: u,
                        [y.isInteractive]: (E || Boolean(b)) && !h && !m,
                        [y.isDisabled]: Boolean(h || m),
                        [y.isGrouped]: p,
                        [y.hover]: f,
                        [y.clicked]: g,
                        [y.pressed]: k
                    }), B = i && ("string" == typeof i ? (0, o.jsx)(s.Icon, {
                        className: y.icon,
                        icon: i
                    }) : a.cloneElement(i, {
                        className: r()(y.icon, i.props.className)
                    }));
                    return "button" === n ? (0, o.jsxs)("button", { ...T,
                        ref: t,
                        type: "button",
                        className: r()(R, y.accessible),
                        disabled: h && !m || v,
                        onClick: b,
                        title: C,
                        "data-name": N,
                        "data-tooltip": I,
                        children: [x && w && (0, o.jsx)("div", {
                            className: r()("js-button-text", y.text),
                            children: w
                        }), B, !x && w && (0, o.jsx)("div", {
                            className: r()("js-button-text", y.text),
                            children: w
                        }), M]
                    }) : (0, o.jsxs)("div", { ...T,
                        ref: t,
                        "data-role": "button",
                        className: R,
                        onClick: h || v ? void 0 : b,
                        title: C,
                        "data-name": N,
                        "data-tooltip": I,
                        children: [x && w && (0, o.jsx)("div", {
                            className: r()("js-button-text", y.text),
                            children: w
                        }), B, !x && w && (0, o.jsx)("div", {
                            className: r()("js-button-text", y.text),
                            children: w
                        }), c && (0, o.jsx)(s.Icon, {
                            icon: c,
                            className: l.default.endIcon
                        }), M]
                    })
                })
        },
        167561(e, t, n) {
            "use strict";
            n.d(t, {
                ToolWidgetIconButton: () => c
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(854975);
            const l = "button-iLTBB5dO",
                c = a.forwardRef(function(e, t) {
                    const {
                        className: n,
                        id: a,
                        ...i
                    } = e;
                    return (0, o.jsx)(s.ToolWidgetButton, {
                        id: a,
                        "data-name": a,
                        ...i,
                        ref: t,
                        className: r()(n, l)
                    })
                })
        },
        791746(e, t, n) {
            "use strict";
            n.r(t), n.d(t, {
                ToolWidgetScreenshotContent: () => H
            });
            var o = n(413274),
                a = (n(779474), n(93738)),
                i = n(914487),
                r = n.n(i),
                s = n(953641),
                l = n(128292),
                c = n(375349),
                d = n(525634),
                u = n(76295),
                h = n(762304),
                m = n(820619),
                v = n(631548),
                p = n(22503),
                f = n(57909),
                g = n(713186),
                b = n(180255),
                w = n(795229),
                x = n(633194),
                C = n(261877),
                y = n(153855),
                S = n(477700),
                E = n.n(S),
                N = n(71913),
                I = n.n(N),
                L = n(628428),
                M = n.n(L),
                k = n(761576),
                T = n.n(k),
                R = n(569125),
                B = n.n(R),
                j = n(118868),
                A = n.n(j),
                P = n(147221),
                D = n.n(P);
            const U = {
                    "tablet-small-breakpoint": "(max-width: 440px)",
                    item: "item-MUBYtUUh",
                    withIcon: "withIcon-MUBYtUUh",
                    shortcut: "shortcut-MUBYtUUh",
                    loading: "loading-MUBYtUUh",
                    icon: "icon-MUBYtUUh"
                },
                F = (0, v.mergeThemes)(m.DEFAULT_POPUP_MENU_ITEM_THEME, U);

            function H(e) {
                const {
                    serverSnapshot: t,
                    clientSnapshot: i,
                    hideShortcuts: r,
                    sendEvent: s
                } = e, {
                    downloadSnapshot: l,
                    copySnapshotToClipboard: m,
                    shareSymphony: v,
                    symphonyLoading: f
                } = (0, w.useClientSnapshot)(i), {
                    takeSnapshot: g,
                    takeSnapshotEmbedCode: C,
                    shareSnapshot: S,
                    newTabLoading: N,
                    copyLinkLoading: L,
                    embedCodeLoading: k,
                    tweetLoading: R
                } = (0, x.useServerSnapshot)(t), j = a.t(null, {
                    context: "snapshot-toolbar-tool"
                }, n(667981)), P = [{
                    id: "save-chart-image",
                    title: a.t(null, {
                        context: "snapshot-toolbar-tool"
                    }, n(336993)),
                    icon: B(),
                    hotkeyHash: r ? void 0 : c.Modifiers.Mod + c.Modifiers.Alt + 83,
                    show: !0,
                    onClick: function() {
                        l(), s ? .("download")
                    }
                }, {
                    id: "copy-chart-image",
                    title: a.t(null, {
                        context: "snapshot-toolbar-tool"
                    }, n(124766)),
                    icon: T(),
                    hotkeyHash: r ? void 0 : c.Modifiers.Mod + c.Modifiers.Shift + 83,
                    show: !0,
                    onClick: function() {
                        m(), s ? .("copyImg")
                    }
                }, {
                    id: "copy-link-to-the-chart-image",
                    title: a.t(null, {
                        context: "snapshot-toolbar-tool"
                    }, n(422870)),
                    icon: A(),
                    loading: L,
                    dontClosePopup: !0,
                    hotkeyHash: r ? void 0 : c.Modifiers.Alt + 83,
                    show: Boolean(!(0, d.onWidget)()),
                    onClick: () => window.runOrSignIn(() => {
                        g(!1), s ? .("copyLink")
                    }, {
                        source: "Copy link to the chart image"
                    })
                }, {
                    id: "copy-snapshot_embed_code",
                    title: a.t(null, void 0, n(186125)),
                    icon: E(),
                    loading: k,
                    dontClosePopup: !0,
                    show: (0, y.isFeatureEnabled)("copy_snapshot_embed_code") && !(0, d.onWidget)() && !(0, u.isSymphonyEmbed)(),
                    onClick: () => window.runOrSignIn(() => {
                        C()
                    }, {
                        source: "Copy snapshot embed code"
                    })
                }, {
                    id: "open-image-in-new-tab",
                    title: a.t(null, void 0, n(148889)),
                    icon: D(),
                    loading: N,
                    dontClosePopup: !0,
                    show: Boolean(!(0, d.onWidget)() && !(0, u.isSymphonyEmbed)()),
                    onClick: () => window.runOrSignIn(() => {
                        g(!0), s ? .("openNewTab")
                    }, {
                        source: "Open image in new tab"
                    })
                }, {
                    id: "tweet-chart-image",
                    title: a.t(null, {
                        context: "snapshot-toolbar-tool"
                    }, n(932729)),
                    icon: M(),
                    loading: R,
                    dontClosePopup: !0,
                    show: Boolean(!(0, d.onWidget)() && !(0, u.isSymphonyEmbed)()),
                    onClick: () => window.runOrSignIn(() => {
                        S(), s ? .("tweetImg")
                    }, {
                        source: "Tweet chart image"
                    })
                }, {
                    id: "share-symphony-chart-image",
                    title: a.t(null, {
                        context: "snapshot-toolbar-tool"
                    }, n(585128)),
                    icon: I(),
                    loading: f,
                    dontClosePopup: !0,
                    show: (0, u.isSymphonyEmbed)(),
                    onClick: () => v ? .()
                }].filter(e => e.show).map(e => (0, o.jsx)(_, {
                    item: e
                }, e.id));
                return (0, h.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, o.jsx)(p.SectionListItem, {
                    title: j,
                    ariaLabel: j,
                    children: P
                }) : (0, o.jsxs)(o.Fragment, {
                    children: [(0,
                        o.jsx)(b.ToolWidgetMenuSummary, {
                        children: j
                    }), P]
                })
            }

            function _({
                item: e
            }) {
                const {
                    loading: t,
                    id: n,
                    title: a,
                    dontClosePopup: i,
                    hotkeyHash: d,
                    onClick: u,
                    icon: m
                } = e, v = void 0 !== d;
                return (0, h.isFeaturesetEnabled)("show_new_menu_items_in_chart_menus") ? (0, o.jsx)(f.MenuItem, {
                    role: "row",
                    ariaLevel: 2,
                    leftSlot: t ? void 0 : (0, o.jsx)(s.SvgIconListItemPart, {
                        iconSvg: m
                    }),
                    onClick: u,
                    dontClosePopup: i,
                    disabled: t,
                    title: (0, o.jsx)("span", {
                        role: "gridcell",
                        "aria-colspan": t ? 3 : v ? 1 : 2,
                        children: t ? (0, o.jsx)(l.Loader, {}) : a
                    }),
                    hotkey: t ? void 0 : d,
                    ariaLabel: a,
                    dataQaId: n,
                    "data-role": "menuitem"
                }) : (0, o.jsx)(g.AccessibleMenuItem, {
                    role: "row",
                    className: r()(t && U.loading),
                    shortcut: v ? (0, c.humanReadableHash)(d) : void 0,
                    icon: m,
                    isDisabled: t,
                    onClick: u,
                    dontClosePopup: i,
                    dataQaId: n,
                    label: void 0 !== t ? (0, o.jsx)(C.LabelWithLoader, {
                        isLoading: t,
                        children: a
                    }) : a,
                    theme: F
                })
            }
        },
        738316(e, t, n) {
            "use strict";
            n.d(t, {
                FavoriteIconButton: () => x
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(58752),
                l = n(359081),
                c = n(715639),
                d = n(93738),
                u = n(59975),
                h = n.n(u),
                m = n(230686),
                v = n.n(m);
            const p = {
                favoritesIconButtonToggled: "favoritesIconButtonToggled-YFXVJNEQ",
                primary: "primary-YFXVJNEQ",
                secondary: "secondary-YFXVJNEQ",
                tertiary: "tertiary-YFXVJNEQ"
            };
            const f = h(),
                g = v(),
                b = (0, a.forwardRef)((e, t) => {
                    const i = (0, a.useContext)(s.IconButtonVariantContext),
                        {
                            isFavorite: u,
                            onChangeIsFavorite: h,
                            shape: m,
                            variant: v = i.variant ? ? "primary",
                            tabIndex: b,
                            dataQaId: w,
                            role: x,
                            disabled: C,
                            ...y
                        } = e,
                        S = (0, c.filterCheckedDataProps)(y);
                    return (0, o.jsx)(l.ToggleableIconButton, {
                        toggledIcon: f,
                        untoggledIcon: g,
                        toggledColorClassName: r()(p.favoritesIconButtonToggled, p[v]),
                        isToggled: u,
                        onToggle: h,
                        untoggledTitle: d.t(null, void 0, n(99529)),
                        toggledTitle: d.t(null, void 0, n(694209)),
                        shape: m,
                        variant: v,
                        tabIndex: b,
                        dataQaId: w,
                        ref: t,
                        role: x,
                        disabled: C,
                        ...S
                    })
                });
            var w = n(258551);

            function x(e) {
                const {
                    isFavorite: t,
                    onClick: n
                } = e, [a, i] = (0, w.useRovingTabindexElement)(null);
                return (0, o.jsx)(b, {
                    ref: a,
                    role: "button",
                    tabIndex: i,
                    isFavorite: t,
                    onChangeIsFavorite: () => n(),
                    "data-qa-id": "preset-menu-favorite-button"
                })
            }
        },
        866127(e, t, n) {
            "use strict";
            n.d(t, {
                MenuSwitcherItem: () => r
            });
            var o = n(413274),
                a = (n(779474), n(975776)),
                i = n(57909);

            function r(e) {
                const {
                    value: t,
                    ...n
                } = e;
                return (0, o.jsx)(i.MenuItem, { ...n,
                    rightSlot: (0, o.jsx)("div", {
                        role: "gridcell",
                        children: (0, o.jsx)(a.SwitchView, {
                            checked: t
                        })
                    }),
                    ariaChecked: t,
                    dontClosePopup: !0
                })
            }
        },
        22503(e, t, n) {
            "use strict";
            n.d(t, {
                SectionListItem: () => s
            });
            var o = n(413274),
                a = n(779474),
                i = n(575702),
                r = n(715639);

            function s(e) {
                const {
                    id: t,
                    title: n,
                    children: s,
                    itemRole: l,
                    ariaLabel: c,
                    rightSlot: d,
                    rightSlotAriaLabelledby: u,
                    onClick: h,
                    onKeyDown: m,
                    isWrapped: v,
                    groupRole: p,
                    ariaLevel: f,
                    ...g
                } = e, b = (0, r.filterCheckedDataProps)(g), w = (0, a.useId)(), x = (0, a.useId)();
                return (0, o.jsxs)(o.Fragment, {
                    children: [(0, o.jsx)(i.TitleListItem, {
                        id: t,
                        title: n,
                        role: l,
                        rightSlot: d,
                        rightSlotAriaLabelledby: u,
                        ariaLabel: c,
                        variant: i.TitleListItemVariant.Secondary,
                        ariaControls: void 0 !== v ? x : void 0,
                        ariaLevel: f,
                        titleId: w,
                        wrapped: v,
                        onClick: h,
                        onKeyDown: m,
                        ...b
                    }), (0, o.jsx)("div", {
                        "aria-labelledby": w,
                        id: x,
                        "aria-hidden": void 0 !== v ? v : void 0,
                        role: p,
                        children: !v && s
                    })]
                })
            }
        },
        896683(e, t, n) {
            "use strict";
            n.d(t, {
                downloadFile: () => a,
                saveTextFile: () => i
            });
            var o = n(756067);

            function a(e, t) {
                const n = document.createElement("a");
                n.style.display = "none", n.href = t, n.download = e, n.click()
            }

            function i(e, t, n = "text/plain") {
                const i = new Blob([t], {
                    type: n
                });
                if (o.isIOS) {
                    const t = new FileReader;
                    return t.onload = () => {
                        t.result && a(e, t.result.toString())
                    }, void t.readAsDataURL(i)
                }
                const r = window.URL.createObjectURL(i);
                navigator.msSaveOrOpenBlob ? navigator.msSaveOrOpenBlob(i, e) : window.navigator.msSaveBlob ? window.navigator.msSaveBlob(i, e) : (a(e, r), window.URL.revokeObjectURL(r))
            }
        },
        706360(e, t, n) {
            "use strict";
            n.d(t, {
                RovingTabindexEvent: () => o,
                becomeMainElement: () => a,
                becomeSecondaryElement: () => i
            });
            var o = function(e) {
                return e.MainElement = "roving-tabindex:main-element", e.SecondaryElement = "roving-tabindex:secondary-element", e
            }({});

            function a(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:main-element"))
            }

            function i(e) {
                e.dispatchEvent(new CustomEvent("roving-tabindex:secondary-element"))
            }
        },
        653868(e, t, n) {
            "use strict";
            n.d(t, {
                NavigationDirection: () => c,
                mapKeyCodeToDirection: () => d,
                navigationOrderComparator: () => i,
                queryFocusableElements: () => s,
                queryTabbableElements: () => r,
                updateTabIndexes: () => l
            });
            var o = n(965735),
                a = n(342126);

            function i(e, t) {
                return e === t ? 0 : e.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
            }

            function r(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([tabindex="-1"]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([tabindex="-1"])')).filter((0, a.createScopedVisibleElementFilter)(e))
            }

            function s(e) {
                return Array.from(e.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i]):not([aria-disabled=""]), [tabindex]:not([disabled]):not([aria-disabled="true" i]):not([aria-disabled=""])')).filter((0, a.createScopedVisibleElementFilter)(e))
            }

            function l() {
                window.dispatchEvent(new CustomEvent("keyboard-navigation-activation", {
                    bubbles: !0
                }))
            }
            var c = function(e) {
                return e.BlockPrev = "blockPrev", e.BlockNext = "blockNext", e.InlinePrev = "inlinePrev", e.InlineNext = "inlineNext", e
            }({});

            function d(e) {
                const t = (0, o.isRtl)();
                switch (e) {
                    case 38:
                        return "blockPrev";
                    case 40:
                        return "blockNext";
                    case 37:
                        return t ? "inlineNext" : "inlinePrev";
                    case 39:
                        return t ? "inlinePrev" : "inlineNext";
                    default:
                        return null
                }
            }
        },
        63470(e, t, n) {
            "use strict";
            n.d(t, {
                BadgeNew: () => c
            });
            var o = n(413274),
                a = (n(779474), n(914487)),
                i = n.n(a),
                r = n(235832),
                s = n(944739);
            const l = "badgeNew-kYxEaKnM";

            function c(e) {
                const {
                    size: t,
                    className: n
                } = e;
                return (0, o.jsx)(r.Badge, {
                    size: t ? ? s.BadgeSize.XSmall,
                    className: i()(l, n),
                    children: "NEW"
                })
            }
        },
        268856(e, t, n) {
            "use strict";
            n.d(t, {
                RemoveTitleType: () => a,
                removeTitlesMap: () => i
            });
            var o = n(93738),
                a = function(e) {
                    return e.Add = "add", e.Remove = "remove", e
                }({});
            const i = {
                get add() {
                    return o.t(null, void 0, n(99529))
                },
                get remove() {
                    return o.t(null, void 0, n(694209))
                }
            }
        },
        495966(e, t, n) {
            "use strict";
            n.d(t, {
                FavoriteButton: () => b
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(867481),
                l = n(268856),
                c = n(267977),
                d = n(69643),
                u = n.n(d),
                h = n(826978),
                m = n.n(h);
            const v = "favorite-QwKWSUma",
                p = "focused-QwKWSUma",
                f = "active-QwKWSUma",
                g = "checked-QwKWSUma";

            function b(e) {
                const {
                    className: t,
                    isFilled: n,
                    isActive: i,
                    onClick: d,
                    title: h,
                    ...b
                } = e, [w, x] = (0, c.useActiveDescendant)(null), C = h ? ? (n ? l.removeTitlesMap[l.RemoveTitleType.Remove] : l.removeTitlesMap[l.RemoveTitleType.Add]);
                return (0, a.useLayoutEffect)(() => {
                    const e = w.current;
                    e instanceof HTMLElement && C && e.dispatchEvent(new CustomEvent("common-tooltip-update"))
                }, [C, w]), (0, o.jsx)(s.Icon, { ...b,
                    className: r()(v, "apply-common-tooltip", n && g, i && f, x && p, t),
                    onClick: d,
                    icon: n ? u() : m(),
                    title: C,
                    ariaLabel: C,
                    ref: w
                })
            }
        },
        87081(e, t, n) {
            "use strict";
            n.d(t, {
                HintReferenceable: () => m
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(580149),
                l = n(643084);
            const c = new class {
                acquire(e) {
                    return new Promise((t, n) => {
                        if (e.aborted) return void n(e.reason);
                        const o = {
                            signal: e,
                            grant: t
                        };
                        e.addEventListener("abort", () => {
                            if (this._holder === e) return this._holder = null, void this._letNextIn();
                            const t = this._waiting.indexOf(o); - 1 !== t && (this._waiting.splice(t, 1), n(e.reason))
                        }, {
                            once: !0
                        }), this._waiting.push(o), this._letNextIn()
                    })
                }
                _letNextIn() {
                    if (null !== this._holder) return;
                    const e = this._waiting.shift();
                    void 0 !== e && (this._holder = e.signal, e.grant())
                }
                constructor() {
                    this._waiting = [], this._holder = null
                }
            };
            const d = "placeHolder-VVNaJx2h",
                u = "hidden-VVNaJx2h",
                h = parseInt("20px"),
                m = a.forwardRef((e, t) => {
                    const {
                        showUntil: i,
                        theme: l,
                        placeHolderClassName: m,
                        smallPlaceHolderClassName: p,
                        settingsHintKey: f,
                        placement: g,
                        onClick: b,
                        reference: w,
                        buttonText: x,
                        closeButton: C,
                        hideButton: y,
                        onClose: S,
                        text: E,
                        title: N,
                        onAdditionalClick: I,
                        additionalButtonText: L,
                        additionalButtonClassName: M,
                        escapeWithReference: k,
                        overflowPadding: T,
                        boundariesElement: R,
                        hintStateHandler: B,
                        containerClassName: j,
                        hideWithReference: A = !1,
                        enableFlip: P = !0,
                        forceShowOnInit: D,
                        onOpenedStateChanged: U,
                        forceHide: F,
                        placeHolderStyle: H,
                        buttonSize: _,
                        saveHintStateByClick: W = !0,
                        saveHintStateByAdditionalClick: V = !0,
                        onButtonFocus: O,
                        buttonDataName: z,
                        isArrowHidden: Q = !1,
                        dataQaId: Z
                    } = e, G = (0, a.useRef)(null), [$, K] = (0, a.useState)(null), [Y, q] = (0, a.useState)(() => ! function(e) {
                        if ("closed" === e) return !1;
                        const [t, n, o] = e.split("-").map(Number);
                        return Date.now() >= new Date(t, n - 1, o + 1).getTime()
                    }(i) && B.getHintState(f, D)), [X, J] = (0, a.useState)(!1), [ee, te] = (0, a.useState)(Boolean(F)), ne = (0, a.useRef)(null), oe = function(e) {
                        const [t, n] = (0, a.useState)(null);
                        return (0, a.useEffect)(() => {
                            if (!e) return;
                            const t = new AbortController;
                            return c.acquire(t.signal).then(() => n(t.signal), () => {}), () => {
                                t.abort(), n(null)
                            }
                        }, [e]), t
                    }(Y), ae = Y && null !== oe, ie = Y && null === oe, re = (0, a.useRef)(null), se = (0, a.useRef)(null), le = (0, a.useRef)(null), ce = (0, a.useMemo)(() => ({
                        close(e = !1) {
                            q(!1), e && B.setHintState(f)
                        },
                        getPopperRef: () => ne,
                        getPlaceholderRef: () => se,
                        getButtonRef: () => le,
                        update: () => re.current ? .update()
                    }), [B]);
                    if ((0, a.useImperativeHandle)(t, () => ce, [ce]), (0, a.useEffect)(() => (Y && (G.current = n.e(62943).then(n.bind(n, 126703)), G.current.then(e => {
                            G.current && K(e)
                        })), () => {
                            G.current = null
                        }), []), (0, a.useEffect)(() => te(Boolean(F)), [F]), (0, a.useEffect)(() => {
                            ie || U ? .(ae)
                        }, [ae, ie]), ae && $) {
                        const {
                            Manager: e,
                            Reference: t,
                            Popper: n
                        } = $;
                        return (0, o.jsxs)(e, {
                            children: [(0, o.jsx)(t, {
                                children: e => (0, o.jsx)("div", {
                                    style: H,
                                    ref: (0, s.mergeRefs)([e.ref, se]),
                                    className: r()(d, m, X && p)
                                })
                            }), (0, o.jsx)(n, {
                                innerRef: ne,
                                placement: g,
                                strategy: "fixed",
                                modifiers: [{
                                    name: "offset",
                                    options: {
                                        offset: [0, Q ? 5 : h]
                                    }
                                }, {
                                    name: "preventOverflow",
                                    options: {
                                        rootBoundary: R || "viewport",
                                        altBoundary: k || !1,
                                        padding: T
                                    }
                                }, {
                                    name: "flip",
                                    enabled: P,
                                    options: {
                                        fallbackPlacements: ["left", "bottom"]
                                    }
                                }, {
                                    name: "hideWithReference",
                                    enabled: A,
                                    phase: "main",
                                    fn: e => {
                                        const {
                                            state: t
                                        } = e, n = Boolean(t.modifiersData.hide ? .isReferenceHidden);
                                        ee !== n && te(n)
                                    }
                                }],
                                children: e => (re.current = e, (0, o.jsx)(v, {
                                    setSmallSize: J,
                                    text: E,
                                    buttonText: x,
                                    reference: w,
                                    popperChildrenProps: ee ? { ...e,
                                        style: { ...e.style,
                                            pointerEvents: "none"
                                        }
                                    } : e,
                                    title: N,
                                    theme: l,
                                    arrowClassName: r()((Q || ee) && u),
                                    containerClassName: r()(j, ee && u),
                                    onClick: y ? void 0 : de,
                                    buttonSize: _,
                                    onAdditionalClick: ue,
                                    additionalButtonText: L,
                                    additionalButtonClassName: M,
                                    buttonReference: le,
                                    onButtonFocus: O,
                                    buttonDataName: z,
                                    dataQaId: Z,
                                    onClose: y ? de : C ? he : void 0
                                }))
                            })]
                        })
                    }
                    return null;

                    function de() {
                        ce.close(W), b && b()
                    }

                    function ue() {
                        ce.close(V), I && I()
                    }

                    function he() {
                        const {
                            saveHintStateByOnClose: t = !1
                        } = e;
                        ce.close(t), S && S()
                    }
                });

            function v(e) {
                const {
                    setSmallSize: t,
                    popperChildrenProps: n,
                    ...i
                } = e;
                return (0, a.useLayoutEffect)(() => {
                    t(n.placement && n.placement.startsWith("bottom"))
                }, [t, n]), (0, o.jsx)(l.HintWizard, { ...i,
                    popperChildrenProps: n
                })
            }
        },
        643084(e, t, n) {
            "use strict";
            n.d(t, {
                DEFAULT_HINT_THEME: () => h,
                HintWizard: () => m
            });
            var o = n(413274),
                a = (n(779474), n(93738)),
                i = n(914487),
                r = n.n(i),
                s = n(79221),
                l = n(158343),
                c = n(157101),
                d = n(813588);
            const u = {
                    glass: "glass-NV7dEVxh",
                    glassContent: "glassContent-NV7dEVxh",
                    wrapper: "wrapper-NV7dEVxh",
                    title: "title-NV7dEVxh",
                    additionalButton: "additionalButton-NV7dEVxh",
                    buttons: "buttons-NV7dEVxh",
                    text: "text-NV7dEVxh",
                    button: "button-NV7dEVxh"
                },
                h = u;

            function m(e) {
                const {
                    popperChildrenProps: t,
                    onClick: i,
                    reference: h,
                    text: m,
                    buttonText: v,
                    additionalButtonText: p,
                    onAdditionalClick: f,
                    title: g,
                    theme: b = u,
                    containerClassName: w,
                    arrowClassName: x,
                    additionalButtonClassName: C,
                    onClose: y,
                    buttonSize: S = l.ButtonSize.XSmall,
                    buttonReference: E,
                    onButtonFocus: N,
                    buttonDataName: I,
                    dataQaId: L
                } = e;
                return (0, o.jsx)(s.TooltipWizard, {
                    reference: h,
                    popperChildrenProps: t,
                    containerClassName: r()(b.glass, w),
                    contentClassName: b.glassContent,
                    arrowClassName: x,
                    onClose: y,
                    role: "hint",
                    dataQaId: (0, d.dataQaIds)("ui-lib-HintWizard", L),
                    children: (0, o.jsxs)("div", {
                        className: b.wrapper,
                        children: [g && (0, o.jsx)("div", {
                            className: b.title,
                            children: g
                        }), (0, o.jsx)("div", {
                            className: b.text,
                            children: m
                        }), (0, o.jsxs)("div", {
                            className: b.buttons,
                            children: [f && p && (0, o.jsx)(c.SquareButton, {
                                variant: l.ButtonVariant.Secondary,
                                color: l.ButtonColor.Gray,
                                className: r()(b.additionalButton, C),
                                size: S,
                                onClick: f,
                                children: p
                            }), i && (0, o.jsx)(c.SquareButton, {
                                "data-qa-id": I,
                                onFocus: N,
                                reference: E,
                                variant: l.ButtonVariant.Primary,
                                color: l.ButtonColor.Gray,
                                className: b.button,
                                size: S,
                                onClick: i,
                                children: v || a.t(null, void 0, n(402324))
                            })]
                        })]
                    })
                })
            }
        },
        267977(e, t, n) {
            "use strict";
            n.d(t, {
                useActiveDescendant: () => i
            });
            var o = n(779474),
                a = n(668806);

            function i(e, t = []) {
                const [n, i] = (0, o.useState)(!1), r = (0, a.useFunctionalRefObject)(e);
                return (0, o.useLayoutEffect)(() => {
                    const e = r.current;
                    if (null === e) return;
                    const t = e => {
                        switch (e.type) {
                            case "active-descendant-focus":
                                i(!0);
                                break;
                            case "active-descendant-blur":
                                i(!1)
                        }
                    };
                    return e.addEventListener("active-descendant-focus", t), e.addEventListener("active-descendant-blur", t), () => {
                        e.removeEventListener("active-descendant-focus", t), e.removeEventListener("active-descendant-blur", t)
                    }
                }, t), [r, n]
            }
        },
        258551(e, t, n) {
            "use strict";
            n.d(t, {
                useRovingTabindexElement: () => s
            });
            var o = n(779474),
                a = n(668806),
                i = n(706360),
                r = n(921261);

            function s(e, t = []) {
                const [n, s] = (0, o.useState)(!1), l = (0, a.useFunctionalRefObject)(e);
                return (0, r.useIsomorphicLayoutEffect)(() => {
                    const e = l.current;
                    if (null === e) return;
                    const t = e => {
                        switch (e.type) {
                            case i.RovingTabindexEvent.MainElement:
                                s(!0);
                                break;
                            case i.RovingTabindexEvent.SecondaryElement:
                                s(!1)
                        }
                    };
                    return e.addEventListener(i.RovingTabindexEvent.MainElement, t), e.addEventListener(i.RovingTabindexEvent.SecondaryElement, t), () => {
                        e.removeEventListener(i.RovingTabindexEvent.MainElement, t), e.removeEventListener(i.RovingTabindexEvent.SecondaryElement, t)
                    }
                }, t), [l, n ? 0 : -1]
            }
        },
        512350(e, t, n) {
            "use strict";
            n.d(t, {
                multilineLabelWithIconAndToolboxTheme: () => i
            });
            var o = n(631548),
                a = n(45537);
            const i = (0, o.mergeThemes)(a.default, {
                item: "item-fSaT_DEM",
                label: "label-fSaT_DEM",
                labelRow: "labelRow-fSaT_DEM",
                toolbox: "toolbox-fSaT_DEM"
            })
        },
        282880(e, t, n) {
            "use strict";
            n.d(t, {
                PopupMenuSeparator: () => u,
                SeparatorSize: () => d
            });
            var o = n(413274),
                a = (n(779474), n(914487)),
                i = n.n(a);
            const r = "separator-wsNyP9e2",
                s = "small-wsNyP9e2",
                l = "normal-wsNyP9e2",
                c = "large-wsNyP9e2";
            var d = function(e) {
                return e.Small = "small", e.Large = "large", e.Normal = "normal", e
            }({});

            function u(e) {
                const {
                    size: t = "normal",
                    className: n,
                    ariaHidden: a = !1
                } = e;
                return (0, o.jsx)("div", {
                    className: i()(r, "small" === t && s, "normal" === t && l, "large" === t && c, n),
                    role: "separator",
                    "aria-hidden": a
                })
            }
        },
        153825(e, t, n) {
            "use strict";
            n.d(t, {
                RemoveButton: () => p
            });
            var o = n(413274),
                a = n(93738),
                i = (n(779474), n(914487)),
                r = n.n(i),
                s = n(867481),
                l = n(267977),
                c = n(489059),
                d = n.n(c);
            const u = "button-WMpKKUCq",
                h = "focused-WMpKKUCq",
                m = "active-WMpKKUCq",
                v = "hidden-WMpKKUCq";

            function p(e) {
                const {
                    className: t,
                    isActive: i,
                    onClick: c,
                    onMouseDown: p,
                    title: f,
                    hidden: g,
                    "data-name": b = "remove-button",
                    icon: w,
                    dataQaId: x,
                    ...C
                } = e, [y, S] = (0, l.useActiveDescendant)(null);
                return (0, o.jsx)(s.Icon, { ...C,
                    "data-name": b,
                    "data-qa-id": x,
                    className: r()(u, "apply-common-tooltip", i && m, g && v, S && h, t),
                    icon: w || d(),
                    onClick: c,
                    onMouseDown: p,
                    title: f ? ? a.t(null, void 0, n(91126)),
                    ariaLabel: f ? ? a.t(null, void 0, n(91126)),
                    ref: y
                })
            }
        },
        79221(e, t, n) {
            "use strict";
            n.d(t, {
                TooltipWidget: () => S,
                TooltipWizard: () => y
            });
            var o = n(413274),
                a = n(779474),
                i = n(93738),
                r = n(914487),
                s = n.n(r),
                l = n(200923),
                c = n(158343),
                d = n(5151);
            const u = "container-MVhEgRXu",
                h = "content-MVhEgRXu",
                m = "arrowHolder-MVhEgRXu",
                v = "below-MVhEgRXu",
                p = "above-MVhEgRXu",
                f = "before-MVhEgRXu",
                g = "after-MVhEgRXu",
                b = "aboveFix-MVhEgRXu",
                w = "beforeRtlFix-MVhEgRXu",
                x = "afterLtrFix-MVhEgRXu",
                C = "closeButton-MVhEgRXu";
            class y extends a.PureComponent {
                render() {
                    const {
                        children: e,
                        popperChildrenProps: t,
                        onClose: n,
                        reference: a,
                        containerClassName: i,
                        contentClassName: r,
                        arrowClassName: l,
                        role: c,
                        dataQaId: u
                    } = this.props;
                    return (0, o.jsx)(d.Portal, {
                        children: (0, o.jsx)("div", {
                            ref: a,
                            children: (0, o.jsx)(S, {
                                reference: t.ref,
                                style: t.style,
                                arrowClassName: s()(m, this._getArrowDirectionClass(), l),
                                arrowReference: t.arrowProps.ref,
                                arrowStyle: t.arrowProps.style,
                                "data-placement": t.placement,
                                onClose: n,
                                containerClassName: i,
                                contentClassName: r,
                                role: c,
                                dataQaId: u,
                                children: e
                            })
                        })
                    })
                }
                _getArrowDirectionClass() {
                    const {
                        popperChildrenProps: e
                    } = this.props;
                    switch (e.placement) {
                        case "left":
                        case "left-start":
                            return s()(g, x);
                        case "top":
                            return s()(p, b);
                        case "bottom":
                        case "bottom-start":
                        case "bottom-end":
                            return v;
                        default:
                            return s()(f, w)
                    }
                }
            }

            function S(e) {
                const {
                    className: t,
                    containerClassName: a,
                    contentClassName: r,
                    reference: d,
                    style: m,
                    arrow: v = !0,
                    arrowClassName: p,
                    arrowReference: f,
                    onClose: g,
                    arrowStyle: b,
                    children: w,
                    role: x,
                    dataQaId: y,
                    ...S
                } = e;
                return (0, o.jsxs)("div", { ...S,
                    className: t,
                    ref: d,
                    style: m,
                    "data-role": x,
                    "data-qa-id": y,
                    children: [v && (0, o.jsx)("div", {
                        className: p,
                        ref: f,
                        style: b
                    }), (0, o.jsxs)("div", {
                        className: s()(u, a),
                        children: [(0, o.jsx)("div", {
                            className: s()(h, r),
                            children: w
                        }), g && (0, o.jsx)(l.CloseButton, {
                            className: C,
                            size: c.ButtonSize.XXSmall,
                            ariaLabel: i.t(null, {
                                context: "action"
                            }, n(127820)),
                            onClick: g
                        })]
                    })]
                })
            }
        },
        802603(e, t, n) {
            "use strict";
            n.d(t, {
                hoverMouseEventFilter: () => r,
                useAccurateHover: () => s,
                useHover: () => a,
                useHoverDeprecated: () => i
            });
            var o = n(779474);

            function a() {
                const [e, t] = (0, o.useState)(!1);
                return [e, {
                    onMouseEnter: function(e) {
                        t(!0)
                    },
                    onMouseLeave: function(e) {
                        t(!1)
                    }
                }]
            }

            function i() {
                const [e, t] = (0, o.useState)(!1);
                return [e, {
                    onMouseOver: function(e) {
                        r(e) && t(!0)
                    },
                    onMouseOut: function(e) {
                        r(e) && t(!1)
                    }
                }]
            }

            function r(e) {
                return !e.currentTarget.contains(e.relatedTarget)
            }

            function s(e) {
                const [t, n] = (0, o.useState)(!1);
                return (0, o.useEffect)(() => {
                    const t = t => {
                        if (null === e.current) return;
                        const o = e.current.contains(t.target);
                        n(o)
                    };
                    return document.addEventListener("mouseover", t), () => document.removeEventListener("mouseover", t)
                }, []), t
            }
        },
        828912(e, t, n) {
            "use strict";
            n.d(t, {
                useIsMounted: () => a
            });
            var o = n(779474);
            const a = () => {
                const e = (0, o.useRef)(!1);
                return (0, o.useEffect)(() => (e.current = !0, () => {
                    e.current = !1
                }), []), e
            }
        },
        136369(e, t, n) {
            "use strict";
            n.d(t, {
                IconQuestionInformation: () => S,
                IconQuestionInformationButton: () => E,
                IconQuestionInformationIcon: () => x,
                IconQuestionInformationIntent: () => w
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(867481),
                l = n(715639),
                c = n(785995),
                d = n.n(c),
                u = n(527219),
                h = n.n(u),
                m = n(673065),
                v = n.n(m),
                p = n(400046),
                f = n.n(p),
                g = n(12031);
            const b = "small";
            var w = function(e) {
                    return e.Default = "default", e.Danger = "danger", e.Warning = "warning", e.Success = "success", e.Neutral = "neutral", e.NeutralLight = "neutral-light", e
                }({}),
                x = function(e) {
                    return e.Info = "info", e.Question = "question", e.Check = "check", e.Exclamation = "exclamation", e
                }({});
            const C = {
                    info: h(),
                    question: d(),
                    check: v(),
                    exclamation: f()
                },
                y = a.forwardRef((e, t) => (0, o.jsx)("span", { ...e,
                    ref: t,
                    className: r()(e.className, g.default["no-active-state"])
                })),
                S = a.forwardRef((e, t) => {
                    const {
                        icon: n = "exclamation",
                        intent: a = "default",
                        ariaLabel: i,
                        tooltip: c,
                        className: d,
                        renderComponent: u = y,
                        tabIndex: h = 0,
                        size: m = b,
                        onFocus: v,
                        onBlur: p,
                        onClick: f,
                        ...w
                    } = e, x = C[n] ? ? n, S = u;
                    return (0, o.jsx)(S, {
                        className: r()(d, g.default.iconWrapper, g.default[a], g.default[m]),
                        title: c,
                        ref: t,
                        tabIndex: h,
                        onFocus: v,
                        onBlur: p,
                        onClick: f,
                        ...(0,
                            l.filterDataProps)(w),
                        children: (0, o.jsx)(s.Icon, {
                            "aria-hidden": !i,
                            "aria-label": i,
                            icon: x,
                            className: g.default.icon
                        })
                    })
                });

            function E(e) {
                const {
                    icon: t = "exclamation",
                    intent: n = "default",
                    size: a = b,
                    onClick: i,
                    onMouseEnter: l,
                    onMouseLeave: c,
                    onFocus: d,
                    onBlur: u,
                    reference: h,
                    ariaLabel: m
                } = e, v = C[t] ? ? t;
                return (0, o.jsx)("button", {
                    className: r()(g.default.iconWrapper, g.default[n], g.default[a]),
                    ref: h,
                    onClick: i,
                    onMouseEnter: l,
                    onMouseLeave: c,
                    onFocus: d,
                    onBlur: u,
                    "aria-label": m,
                    children: (0, o.jsx)(s.Icon, {
                        icon: v,
                        className: g.default.icon
                    })
                })
            }
        },
        215980(e, t, n) {
            "use strict";
            n.d(t, {
                Switch: () => u
            });
            var o = n(413274),
                a = n(779474),
                i = n(914487),
                r = n.n(i),
                s = n(975776),
                l = n(375349),
                c = n(144797);
            const d = {
                switcher: "switcher-l3DtKLsL",
                input: "input-l3DtKLsL",
                thumbWrapper: "thumbWrapper-l3DtKLsL",
                disabled: "disabled-l3DtKLsL",
                checked: "checked-l3DtKLsL"
            };

            function u(e) {
                const t = (0, a.useContext)(c.CustomBehaviourContext),
                    {
                        size: n,
                        intent: i = "default",
                        checked: u,
                        className: h,
                        enableActiveStateStyles: m = t.enableActiveStateStyles,
                        disabled: v,
                        onChange: p,
                        title: f,
                        id: g,
                        name: b,
                        value: w,
                        tabIndex: x,
                        role: C = "switch",
                        ariaDisabled: y,
                        reference: S,
                        ariaLabelledBy: E,
                        ariaLabel: N,
                        ...I
                    } = e;
                return (0, o.jsxs)("span", {
                    className: r()(h, d.switcher),
                    children: [(0, o.jsx)("input", { ...I,
                        type: "checkbox",
                        className: r()(d.input, m && d.activeStylesEnabled, u && d.checked, v && d.disabled),
                        role: C,
                        "aria-checked": u,
                        checked: u,
                        onKeyDown: e => {
                            13 === (0, l.hashFromEvent)(e) && e.currentTarget ? .click()
                        },
                        onChange: p,
                        disabled: v,
                        "aria-disabled": y,
                        tabIndex: x,
                        title: f,
                        id: g,
                        name: b,
                        value: w,
                        ref: S,
                        "aria-label": N,
                        "aria-labelledby": E
                    }), (0, o.jsx)("span", {
                        className: r()(d.thumbWrapper, d[i]),
                        children: (0, o.jsx)(s.SwitchView, {
                            checked: u,
                            size: n,
                            disabled: v
                        })
                    })]
                })
            }
        },
        696896(e, t, n) {
            "use strict";

            function o(...e) {
                return t => {
                    for (const n of e) void 0 !== n && n(t)
                }
            }
            n.d(t, {
                createSafeMulticastEventHandler: () => o
            })
        },
        69643(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M9 1l2.35 4.76 5.26.77-3.8 3.7.9 5.24L9 13l-4.7 2.47.9-5.23-3.8-3.71 5.25-.77L9 1z"/></svg>'
        },
        826978(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M9 2.13l1.903 3.855.116.236.26.038 4.255.618-3.079 3.001-.188.184.044.259.727 4.237-3.805-2L9 12.434l-.233.122-3.805 2.001.727-4.237.044-.26-.188-.183-3.079-3.001 4.255-.618.26-.038.116-.236L9 2.13z"/></svg>'
        },
        761576(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><g fill="none" fill-rule="evenodd" stroke="currentColor"><path d="M13.111 18.5H10.5a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-8.389z"/><path d="M18.5 20v1.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1H8"/></g></svg>'
        },
        183251(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M11.118 6a.5.5 0 0 0-.447.276L9.809 8H5.5A1.5 1.5 0 0 0 4 9.5v10A1.5 1.5 0 0 0 5.5 21h16a1.5 1.5 0 0 0 1.5-1.5v-10A1.5 1.5 0 0 0 21.5 8h-4.309l-.862-1.724A.5.5 0 0 0 15.882 6h-4.764zm-1.342-.17A1.5 1.5 0 0 1 11.118 5h4.764a1.5 1.5 0 0 1 1.342.83L17.809 7H21.5A2.5 2.5 0 0 1 24 9.5v10a2.5 2.5 0 0 1-2.5 2.5h-16A2.5 2.5 0 0 1 3 19.5v-10A2.5 2.5 0 0 1 5.5 7h3.691l.585-1.17z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5 18a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm0 1a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9z"/></svg>'
        },
        347973(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"><path stroke="currentColor" d="M8 9.5H6.5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V20m-8-1.5h11a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1z"/></svg>'
        },
        569125(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"><path stroke="currentColor" d="M6.5 16v4.5a1 1 0 001 1h14a1 1 0 001-1V16M14.5 5V17m-4-3.5l4 4l4-4"/></svg>'
        },
        118868(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M19 15l2.5-2.5c1-1 1.5-3.5-.5-5.5s-4.5-1.5-5.5-.5L13 9M10 12l-2.5 2.5c-1 1-1.5 3.5.5 5.5s4.5 1.5 5.5.5L16 18M17 11l-5 5"/></svg>'
        },
        489059(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"><path fill="currentColor" d="M9.707 9l4.647-4.646-.707-.708L9 8.293 4.354 3.646l-.708.708L8.293 9l-4.647 4.646.708.708L9 9.707l4.646 4.647.708-.707L9.707 9z"/></svg>'
        },
        59975(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path fill="currentColor" d="M9 1l2.35 4.76 5.26.77-3.8 3.7.9 5.24L9 13l-4.7 2.47.9-5.23-3.8-3.71 5.25-.77L9 1z"/></svg>'
        },
        230686(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none"><path stroke="currentColor" d="M9 2.13l1.903 3.855.116.236.26.038 4.255.618-3.079 3.001-.188.184.044.259.727 4.237-3.805-2L9 12.434l-.233.122-3.805 2.001.727-4.237.044-.26-.188-.183-3.079-3.001 4.255-.618.26-.038.116-.236L9 2.13z"/></svg>'
        },
        673065(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm4-9.97L11.9 6 8.3 9.82 6.1 7.46 4.99 8.5 8.32 12 13 7.03Z"/></svg>'
        },
        400046(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16ZM9 4c-.79 0-1.38.7-1.25 1.48l.67 4.03a.59.59 0 0 0 1.16 0l.67-4.03A1.27 1.27 0 0 0 9 4Zm0 8a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/></svg>'
        },
        527219(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm1-12a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM8.5 9.5H7V8h3v6H8.5V9.5Z"/></svg>'
        },
        785995(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18"><path fill="currentColor" fill-rule="evenodd" d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16Zm-1-4a1 1 0 1 0 2 0 1 1 0 0 0-2 0Zm2.83-3.52c-.49.43-.97.85-1.06 1.52H8.26c.08-1.18.74-1.69 1.32-2.13.49-.38.92-.71.92-1.37C10.5 6.67 9.82 6 9 6s-1.5.67-1.5 1.5V8H6v-.5a3 3 0 1 1 6 0c0 .96-.6 1.48-1.17 1.98Z"/></svg>'
        },
        147221(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M8.5 6A2.5 2.5 0 0 0 6 8.5v11A2.5 2.5 0 0 0 8.5 22h11a2.5 2.5 0 0 0 2.5-2.5v-3h-1v3c0 .83-.67 1.5-1.5 1.5h-11A1.5 1.5 0 0 1 7 19.5v-11C7 7.67 7.67 7 8.5 7h3V6h-3zm7 1h4.8l-7.49 7.48.71.7L21 7.72v4.79h1V6h-6.5v1z"/></svg>'
        },
        477700(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="#FFB71B" d="M27 18.12a1.05 1.05 0 1 1-2.1 0 1.05 1.05 0 0 1 2.1 0Z"/><path fill="#753CBE" d="M19.64 8c3.06 0 5.62 3.43 6.35 8.07a.16.16 0 0 1-.3.08c-.73-1.77-1.98-2.94-3.4-2.94-2.02 0-3.8 2.48-4 5.89-.26.56-2.36 1-4.29 1.07v-8.15C15.2 9.57 17.58 8 19.64 8Z"/><path fill="#FFB71B" d="M1 18.12a1.05 1.05 0 1 0 2.1 0 1.05 1.05 0 0 0-2.1 0Z"/><path fill="#E81D75" d="M8.36 8C5.3 8 2.74 11.43 2 16.07c0 .09.05.17.14.18.07.02.14-.02.17-.1.72-1.77 1.97-2.94 3.38-2.94 2.03 0 3.8 2.48 4 5.89.27.56 2.37 1 4.3 1.07v-8.15C12.8 9.57 10.42 8 8.36 8Z"/></svg>'
        },
        71913(e) {
            e.exports = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none"><path fill="#008EFF" fill-rule="evenodd" clip-rule="evenodd" d="M21.06 10.76V7.25c0-.72-.4-1.4-1.02-1.77A11.9 11.9 0 0 0 14 4c-3.07 0-5.1.93-6.04 1.48a2.06 2.06 0 0 0-1.02 1.77v5.28l11.18 3.23v2.36c0 .32-.2.54-.54.7L14 20.63l-3.6-1.8c-.32-.16-.52-.38-.52-.7v-1.77l-2.94-.88v2.65c0 1.45.83 2.69 2.16 3.33L14 24l4.88-2.54a3.69 3.69 0 0 0 2.18-3.34V13.7L9.88 10.47V7.78c.8-.38 2.16-.84 4.12-.84s3.32.46 4.12.84v2.1l2.94.88Z"/></svg>'
        }
    }
]);