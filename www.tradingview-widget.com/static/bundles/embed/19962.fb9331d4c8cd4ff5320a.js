(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [19962], {
        562229(t, e, o) {
            "use strict";
            o.d(e, {
                useEnsuredContext: () => i
            });
            var n = o(779474),
                r = o(826408);

            function i(t) {
                return (0, r.ensureNotNull)((0, n.useContext)(t))
            }
        },
        180189(t, e, o) {
            "use strict";
            o.d(e, {
                DrawerContext: () => c,
                DrawerManager: () => a
            });
            var n = o(413274),
                r = o(779474),
                i = o(917265);
            class a extends r.PureComponent {
                componentDidUpdate(t, e) {
                    !e.stack.length && this.state.stack.length && ((0, i.requestModalScrollLock)(window), this._isBodyFixed = !0), e.stack.length && !this.state.stack.length && this._isBodyFixed && ((0, i.releaseModalScrollLock)(window), this._isBodyFixed = !1)
                }
                componentWillUnmount() {
                    this.state.stack.length && this._isBodyFixed && (0, i.releaseModalScrollLock)(window)
                }
                render() {
                    return (0, n.jsx)(c.Provider, {
                        value: {
                            addDrawer: this._addDrawer,
                            removeDrawer: this._removeDrawer,
                            currentDrawer: this.state.stack.length ? this.state.stack[this.state.stack.length - 1] : null
                        },
                        children: this.props.children
                    })
                }
                constructor(t) {
                    super(t), this._isBodyFixed = !1, this._addDrawer = t => {
                        this.setState(e => ({
                            stack: [...e.stack, t]
                        }))
                    }, this._removeDrawer = t => {
                        this.setState(e => ({
                            stack: e.stack.filter(e => e !== t)
                        }))
                    }, this.state = {
                        stack: []
                    }
                }
            }
            const c = r.createContext(null)
        },
        712480(t, e, o) {
            "use strict";
            o.d(e, {
                Drawer: () => g,
                DrawerPosition: () => v
            });
            var n = o(413274),
                r = o(779474),
                i = o(914487),
                a = o.n(i),
                c = o(826408),
                s = o(5151),
                l = o(102352),
                u = o(180189),
                h = o(397745),
                m = o(875755);
            const d = {
                "default-drawer-min-top-distance": "100px",
                wrap: "wrap-iii118oN",
                positionBottom: "positionBottom-iii118oN",
                backdrop: "backdrop-iii118oN",
                motionFadeIn: "motionFadeIn-iii118oN",
                drawer: "drawer-iii118oN",
                positionLeft: "positionLeft-iii118oN",
                drawerSlideIn: "drawerSlideIn-iii118oN"
            };
            var v = function(t) {
                return t.Left = "Left", t.Bottom = "Bottom", t
            }({});

            function g(t) {
                const {
                    position: e = "Bottom",
                    onClose: o,
                    children: i,
                    reference: m,
                    className: v,
                    theme: g = d
                } = t, p = (0, c.ensureNotNull)((0, r.useContext)(u.DrawerContext)), [w] = (0, r.useState)(() => (0, l.randomHash)()), x = (0, r.useRef)(null), z = (0, r.useContext)(h.CloseDelegateContext);
                return (0, r.useLayoutEffect)(() => ((0, c.ensureNotNull)(x.current).focus({
                    preventScroll: !0
                }), z.subscribe(p, o), p.addDrawer(w), () => {
                    p.removeDrawer(w), z.unsubscribe(p, o)
                }), []), (0, n.jsx)(s.Portal, {
                    children: (0, n.jsxs)("div", {
                        ref: m,
                        className: a()(d.wrap, d[`position${e}`]),
                        children: [w === p.currentDrawer && (0, n.jsx)("div", {
                            className: d.backdrop,
                            onClick: o
                        }), (0, n.jsx)(f, {
                            className: a()(g.drawer, d[`position${e}`], v),
                            ref: x,
                            "data-name": t["data-name"],
                            "data-qa-id": t["data-qa-id"],
                            children: i
                        })]
                    })
                })
            }
            const f = (0, r.forwardRef)((t, e) => {
                const {
                    className: o,
                    ...r
                } = t;
                return (0, n.jsx)(m.TouchScrollContainer, {
                    className: a()(d.drawer, o),
                    tabIndex: -1,
                    ref: e,
                    ...r
                })
            })
        },
        488586(t, e, o) {
            "use strict";
            o.d(e, {
                EMPTY_EMOJI: () => n,
                MAX_RECENTLY_USED_COUNT: () => r
            });
            const n = "",
                r = 18
        },
        455641(t, e, o) {
            "use strict";
            o.d(e, {
                emojiGroups: () => R,
                isSupportedEmoji: () => F,
                localeCompareEmojiTitles: () => P,
                removeUnavailableEmoji: () => _,
                separateEmoji: () => O
            });
            var n = o(413274),
                r = (o(779474), o(93738)),
                i = o(663046),
                a = o(452938);
            if (79795 == o.j) var c = o(826408);
            var s = o(92161),
                l = o(372656),
                u = o.n(l),
                h = o(466703),
                m = o.n(h),
                d = o(832227),
                v = o.n(d),
                g = o(719727),
                f = o.n(g),
                p = o(474597),
                w = o.n(p),
                x = o(823071),
                z = o.n(x),
                j = o(554866),
                b = o.n(j),
                N = o(735753),
                M = o.n(N),
                E = o(613695),
                D = o.n(E);
            const C = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "☺️", "😊", "😇", "🙂", "🙃", "😉", "😌", "😍", "🥰", "😘", "😗", "😙", "😚", "😋", "😛", "😝", "😜", "🤪", "🤨", "🧐", "🤓", "😎", "🤩", "🥳", "😏", "😒", "😞", "😔", "😟", "😕", "🙁", "☹️", "😣", "😖", "😫", "😩", "🥺", "😢", "😭", "😤", "😠", "😡", "🤬", "🤯", "😳", "🥵", "🥶", "😱", "😨", "😰", "😥", "😓", "🤗", "🤔", "🤭", "🤫", "🤥", "😶", "😐", "😑", "😬", "🙄", "😯", "😦", "😧", "😮", "😲", "🥱", "😴", "🤤", "😪", "😵", "🤐", "🥴", "🤢", "🤮", "🤧", "😷", "🤒", "🤕", "🤑", "🤠", "😈", "👿", "👹", "👺", "🤡", "💩", "👻", "💀", "☠️", "👽", "👾", "🤖", "🎃", "😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾", "👋", "🤚", "🖐", "✋", "🖖", "👌", "🤏", "✌️", "🤞", "🤟", "🤘", "🤙", "👈", "👉", "👆", "🖕", "👇", "☝️", "👍", "👎", "✊", "👊", "🤛", "🤜", "👏", "🙌", "👐", "🤲", "🤝", "🙏", "✍️", "💅", "🤳", "💪", "🦾", "🦵", "🦿", "🦶", "👂", "🦻", "👃", "🧠", "🦷", "🦴", "👀", "👁", "👅", "👄", "💋", "🩸", "👶", "🧒", "👦", "👧", "🧑", "👱", "👨", "🧔", "👨‍🦰", "👨‍🦱", "👨‍🦳", "👨‍🦲", "👩", "👩‍🦰", "🧑‍🦰", "👩‍🦱", "🧑‍🦱", "👩‍🦳", "🧑‍🦳", "👩‍🦲", "🧑‍🦲", "👱‍♀️", "👱‍♂️", "🧓", "👴", "👵", "🙍", "🙍‍♂️", "🙍‍♀️", "🙎", "🙎‍♂️", "🙎‍♀️", "🙅", "🙅‍♂️", "🙅‍♀️", "🙆", "🙆‍♂️", "🙆‍♀️", "💁", "💁‍♂️", "💁‍♀️", "🙋", "🙋‍♂️", "🙋‍♀️", "🧏", "🧏‍♂️", "🧏‍♀️", "🙇", "🙇‍♂️", "🙇‍♀️", "🤦", "🤦‍♂️", "🤦‍♀️", "🤷", "🤷‍♂️", "🤷‍♀️", "🧑‍⚕️", "👨‍⚕️", "👩‍⚕️", "🧑‍🎓", "👨‍🎓", "👩‍🎓", "🧑‍🏫", "👨‍🏫", "👩‍🏫", "🧑‍⚖️", "👨‍⚖️", "👩‍⚖️", "🧑‍🌾", "👨‍🌾", "👩‍🌾", "🧑‍🍳", "👨‍🍳", "👩‍🍳", "🧑‍🔧", "👨‍🔧", "👩‍🔧", "🧑‍🏭", "👨‍🏭", "👩‍🏭", "🧑‍💼", "👨‍💼", "👩‍💼", "🧑‍🔬", "👨‍🔬", "👩‍🔬", "🧑‍💻", "👨‍💻", "👩‍💻", "🧑‍🎤", "👨‍🎤", "👩‍🎤", "🧑‍🎨", "👨‍🎨", "👩‍🎨", "🧑‍✈️", "👨‍✈️", "👩‍✈️", "🧑‍🚀", "👨‍🚀", "👩‍🚀", "🧑‍🚒", "👨‍🚒", "👩‍🚒", "👮", "👮‍♂️", "👮‍♀️", "🕵", "🕵️‍♂️", "🕵️‍♀️", "💂", "💂‍♂️", "💂‍♀️", "👷", "👷‍♂️", "👷‍♀️", "🤴", "👸", "👳", "👳‍♂️", "👳‍♀️", "👲", "🧕", "🤵", "👰", "🤰", "🤱", "👼", "🎅", "🤶", "🦸", "🦸‍♂️", "🦸‍♀️", "🦹", "🦹‍♂️", "🦹‍♀️", "🧙", "🧙‍♂️", "🧙‍♀️", "🧚", "🧚‍♂️", "🧚‍♀️", "🧛", "🧛‍♂️", "🧛‍♀️", "🧜", "🧜‍♂️", "🧜‍♀️", "🧝", "🧝‍♂️", "🧝‍♀️", "🧞", "🧞‍♂️", "🧞‍♀️", "🧟", "🧟‍♂️", "🧟‍♀️", "💆", "💆‍♂️", "💆‍♀️", "💇", "💇‍♂️", "💇‍♀️", "🚶", "🚶‍♂️", "🚶‍♀️", "🧍", "🧍‍♂️", "🧍‍♀️", "🧎", "🧎‍♂️", "🧎‍♀️", "🧑‍🦯", "👨‍🦯", "👩‍🦯", "🧑‍🦼", "👨‍🦼", "👩‍🦼", "🧑‍🦽", "👨‍🦽", "👩‍🦽", "🏃", "🏃‍♂️", "🏃‍♀️", "💃", "🕺", "🕴", "👯", "👯‍♂️", "👯‍♀️", "🧖", "🧖‍♂️", "🧖‍♀️", "🧑‍🤝‍🧑", "👭", "👫", "👬", "💏", "👨‍❤️‍💋‍👨", "👩‍❤️‍💋‍👩", "💑", "👨‍❤️‍👨", "👩‍❤️‍👩", "👪", "👨‍👩‍👦", "👨‍👩‍👧", "👨‍👩‍👧‍👦", "👨‍👩‍👦‍👦", "👨‍👩‍👧‍👧", "👨‍👨‍👦", "👨‍👨‍👧", "👨‍👨‍👧‍👦", "👨‍👨‍👦‍👦", "👨‍👨‍👧‍👧", "👩‍👩‍👦", "👩‍👩‍👧", "👩‍👩‍👧‍👦", "👩‍👩‍👦‍👦", "👩‍👩‍👧‍👧", "👨‍👦", "👨‍👦‍👦", "👨‍👧", "👨‍👧‍👦", "👨‍👧‍👧", "👩‍👦", "👩‍👦‍👦", "👩‍👧", "👩‍👧‍👦", "👩‍👧‍👧", "🗣", "👤", "👥", "👣"],
                y = ["🐶", "🐱", "🐭", "🐹", "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐽", "🐸", "🐵", "🙈", "🙉", "🙊", "🐒", "🐔", "🐧", "🐦", "🐤", "🐣", "🐥", "🦆", "🦅", "🦉", "🦇", "🐺", "🐗", "🐴", "🦄", "🐝", "🐛", "🦋", "🐌", "🐞", "🐜", "🦟", "🦗", "🕷", "🕸", "🦂", "🐢", "🐍", "🦎", "🦖", "🦕", "🐙", "🦑", "🦐", "🦞", "🦀", "🐡", "🐠", "🐟", "🐬", "🐳", "🐋", "🦈", "🐊", "🐅", "🐆", "🦓", "🦍", "🦧", "🐘", "🦛", "🦏", "🐪", "🐫", "🦒", "🦘", "🐃", "🐂", "🐄", "🐎", "🐖", "🐏", "🐑", "🦙", "🐐", "🦌", "🐕", "🐩", "🦮", "🐕‍🦺", "🐈", "🐓", "🦃", "🦚", "🦜", "🦢", "🦩", "🕊", "🐇", "🦝", "🦨", "🦡", "🦦", "🦥", "🐁", "🐀", "🐿", "🦔", "🐾", "🐉", "🐲", "🌵", "🎄", "🌲", "🌳", "🌴", "🌱", "🌿", "☘️", "🍀", "🎍", "🎋", "🍃", "🍂", "🍁", "🍄", "🐚", "🌾", "💐", "🌷", "🌹", "🥀", "🌺", "🌸", "🌼", "🌻", "🌞", "🌝", "🌛", "🌜", "🌚", "🌕", "🌖", "🌗", "🌘", "🌑", "🌒", "🌓", "🌔", "🌙", "🌎", "🌍", "🌏", "🪐", "💫", "⭐️", "🌟", "✨", "⚡️", "☄️", "💥", "🔥", "🌪", "🌈", "☀️", "🌤", "⛅️", "🌥", "☁️", "🌦", "🌧", "⛈", "🌩", "🌨", "❄️", "☃️", "⛄️", "🌬", "💨", "💧", "💦", "☔️", "🌊", "🌫"],
                A = ["🍏", "🍎", "🍐", "🍊", "🍋", "🍌", "🍉", "🍇", "🍓", "🍈", "🍒", "🍑", "🥭", "🍍", "🥥", "🥝", "🍅", "🍆", "🥑", "🥦", "🥬", "🥒", "🌶", "🌽", "🥕", "🧄", "🧅", "🥔", "🍠", "🥐", "🥯", "🍞", "🥖", "🥨", "🧀", "🥚", "🍳", "🧈", "🥞", "🧇", "🥓", "🥩", "🍗", "🍖", "🌭", "🍔", "🍟", "🍕", "🥪", "🥙", "🧆", "🌮", "🌯", "🥗", "🥘", "🥫", "🍝", "🍜", "🍲", "🍛", "🍣", "🍱", "🥟", "🦪", "🍤", "🍙", "🍚", "🍘", "🍥", "🥠", "🥮", "🍢", "🍡", "🍧", "🍨", "🍦", "🥧", "🧁", "🍰", "🎂", "🍮", "🍭", "🍬", "🍫", "🍿", "🍩", "🍪", "🌰", "🥜", "🍯", "🥛", "🍼", "☕️", "🍵", "🧃", "🥤", "🍶", "🍺", "🍻", "🥂", "🍷", "🥃", "🍸", "🍹", "🧉", "🍾", "🧊", "🥄", "🍴", "🍽", "🥣", "🥡", "🥢", "🧂"],
                L = ["⚽️", "🏀", "🏈", "⚾️", "🥎", "🎾", "🏐", "🏉", "🥏", "🎱", "🪀", "🏓", "🏸", "🏒", "🏑", "🥍", "🏏", "🥅", "⛳️", "🪁", "🏹", "🎣", "🤿", "🥊", "🥋", "🎽", "🛹", "🛷", "⛸", "🥌", "🎿", "⛷", "🏂", "🪂", "🏋️", "🏋️‍♂️", "🏋️‍♀️", "🤼", "🤼‍♂️", "🤼‍♀️", "🤸‍♀️", "🤸", "🤸‍♂️", "⛹️", "⛹️‍♂️", "⛹️‍♀️", "🤺", "🤾", "🤾‍♂️", "🤾‍♀️", "🏌️", "🏌️‍♂️", "🏌️‍♀️", "🏇", "🧘", "🧘‍♂️", "🧘‍♀️", "🏄", "🏄‍♂️", "🏄‍♀️", "🏊", "🏊‍♂️", "🏊‍♀️", "🤽", "🤽‍♂️", "🤽‍♀️", "🚣", "🚣‍♂️", "🚣‍♀️", "🧗", "🧗‍♂️", "🧗‍♀️", "🚵", "🚵‍♂️", "🚵‍♀️", "🚴", "🚴‍♂️", "🚴‍♀️", "🏆", "🥇", "🥈", "🥉", "🏅", "🎖", "🏵", "🎗", "🎫", "🎟", "🎪", "🤹", "🤹‍♂️", "🤹‍♀️", "🎭", "🎨", "🎬", "🎤", "🎧", "🎼", "🎹", "🥁", "🎷", "🎺", "🎸", "🪕", "🎻", "🎲", "🎯", "🎳", "🎮", "🎰", "🧩"],
                S = ["🚗", "🚕", "🚙", "🚌", "🚎", "🏎", "🚓", "🚑", "🚒", "🚐", "🚚", "🚛", "🚜", "🦯", "🦽", "🦼", "🛴", "🚲", "🛵", "🏍", "🛺", "🚨", "🚔", "🚍", "🚘", "🚖", "🚡", "🚠", "🚟", "🚃", "🚋", "🚞", "🚝", "🚄", "🚅", "🚈", "🚂", "🚆", "🚇", "🚊", "🚉", "✈️", "🛫", "🛬", "🛩", "💺", "🛰", "🚀", "🛸", "🚁", "🛶", "⛵️", "🚤", "🛥", "🛳", "⛴", "🚢", "⚓️", "⛽️", "🚧", "🚦", "🚥", "🚏", "🗺", "🗿", "🗽", "🗼", "🏰", "🏯", "🏟", "🎡", "🎢", "🎠", "⛲️", "⛱", "🏖", "🏝", "🏜", "🌋", "⛰", "🏔", "🗻", "🏕", "⛺️", "🏠", "🏡", "🏘", "🏚", "🏗", "🏭", "🏢", "🏬", "🏣", "🏤", "🏥", "🏦", "🏨", "🏪", "🏫", "🏩", "💒", "🏛", "⛪️", "🕌", "🕍", "🛕", "🕋", "⛩", "🛤", "🛣", "🗾", "🎑", "🏞", "🌅", "🌄", "🌠", "🎇", "🎆", "🌇", "🌆", "🏙", "🌃", "🌌", "🌉", "🌁"],
                B = ["⌚️", "📱", "📲", "💻", "⌨️", "🖥", "🖨", "🖱", "🖲", "🕹", "🗜", "💽", "💾", "💿", "📀", "📼", "📷", "📸", "📹", "🎥", "📽", "🎞", "📞", "☎️", "📟", "📠", "📺", "📻", "🎙", "🎚", "🎛", "🧭", "⏱", "⏲", "⏰", "🕰", "⌛️", "⏳", "📡", "🔋", "🔌", "💡", "🔦", "🕯", "🪔", "🧯", "🛢", "💸", "💵", "💴", "💶", "💷", "💰", "💳", "💎", "⚖️", "🧰", "🔧", "🔨", "⚒", "🛠", "⛏", "🔩", "⚙️", "🧱", "⛓", "🧲", "🔫", "💣", "🧨", "🪓", "🔪", "🗡", "⚔️", "🛡", "🚬", "⚰️", "⚱️", "🏺", "🔮", "📿", "🧿", "💈", "⚗️", "🔭", "🔬", "🕳", "🩹", "🩺", "💊", "💉", "🧬", "🦠", "🧫", "🧪", "🌡", "🧹", "🧺", "🧻", "🚽", "🚰", "🚿", "🛁", "🛀", "🧼", "🪒", "🧽", "🧴", "🛎", "🔑", "🗝", "🚪", "🪑", "🛋", "🛏", "🛌", "🧸", "🖼", "🛍", "🛒", "🎁", "🎈", "🎏", "🎀", "🎊", "🎉", "🎎", "🏮", "🎐", "🧧", "✉️", "📩", "📨", "📧", "💌", "📥", "📤", "📦", "🏷", "📪", "📫", "📬", "📭", "📮", "📯", "📜", "📃", "📄", "📑", "🧾", "📊", "📈", "📉", "🗒", "🗓", "📆", "📅", "🗑", "📇", "🗃", "🗳", "🗄", "📋", "📁", "📂", "🗂", "🗞", "📰", "📓", "📔", "📒", "📕", "📗", "📘", "📙", "📚", "📖", "🔖", "🧷", "🔗", "📎", "🖇", "📐", "📏", "🧮", "📌", "📍", "✂️", "🖊", "🖋", "✒️", "🖌", "🖍", "📝", "✏️", "🔍", "🔎", "🔏", "🔐", "🔒", "🔓", "🧳", "🌂", "☂️", "🧵", "🧶", "👓", "🕶", "🥽", "🥼", "🦺", "👔", "👕", "👖", "🧣", "🧤", "🧥", "🧦", "👗", "👘", "🥻", "🩱", "🩲", "🩳", "👙", "👚", "👛", "👜", "👝", "🎒", "👞", "👟", "🥾", "🥿", "👠", "👡", "🩰", "👢", "👑", "👒", "🎩", "🎓", "🧢", "⛑", "💄", "💍", "💼"],
                k = ["❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "🤎", "💔", "❣️", "💕", "💞", "💓", "💗", "💖", "💘", "💝", "💟", "☮️", "✝️", "☪️", "🕉", "☸️", "✡️", "🔯", "🕎", "☯️", "☦️", "🛐", "⛎", "♈️", "♉️", "♊️", "♋️", "♌️", "♍️", "♎️", "♏️", "♐️", "♑️", "♒️", "♓️", "🆔", "⚛️", "🉑", "☢️", "☣️", "📴", "📳", "🈶", "🈚️", "🈸", "🈺", "🈷️", "✴️", "🆚", "💮", "🉐", "㊙️", "㊗️", "🈴", "🈵", "🈹", "🈲", "🅰️", "🅱️", "🆎", "🆑", "🅾️", "🆘", "❌", "⭕️", "🛑", "⛔️", "📛", "🚫", "💯", "💢", "♨️", "🚷", "🚯", "🚳", "🚱", "🔞", "📵", "🚭", "❗️", "❕", "❓", "❔", "‼️", "⁉️", "🔅", "🔆", "〽️", "⚠️", "🚸", "🔱", "⚜️", "🔰", "♻️", "✅", "🈯️", "💹", "❇️", "✳️", "❎", "🌐", "💠", "Ⓜ️", "🌀", "💤", "🏧", "🚾", "♿️", "🅿️", "🈳", "🈂️", "🛂", "🛃", "🛄", "🛅", "🚹", "🚺", "🚼", "🚻", "🚮", "🎦", "📶", "🈁", "🔣", "ℹ️", "🔤", "🔡", "🔠", "🆖", "🆗", "🆙", "🆒", "🆕", "🆓", "0️⃣", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟", "🔢", "#️⃣", "*️⃣", "⏏️", "▶️", "⏸", "⏯", "⏹", "⏺", "⏭", "⏮", "⏩", "⏪", "⏫", "⏬", "◀️", "🔼", "🔽", "➡️", "⬅️", "⬆️", "⬇️", "↗️", "↘️", "↙️", "↖️", "↕️", "↔️", "↪️", "↩️", "⤴️", "⤵️", "🔀", "🔁", "🔂", "🔄", "🔃", "🎵", "🎶", "➕", "➖", "➗", "✖️", "♾", "💲", "💱", "™️", "©️", "®️", "〰️", "➰", "➿", "🔚", "🔙", "🔛", "🔝", "🔜", "✔️", "☑️", "🔘", "🔴", "🟠", "🟡", "🟢", "🔵", "🟣", "⚫️", "⚪️", "🟤", "🔺", "🔻", "🔸", "🔹", "🔶", "🔷", "🔳", "🔲", "▪️", "▫️", "◾️", "◽️", "◼️", "◻️", "🟥", "🟧", "🟨", "🟩", "🟦", "🟪", "⬛️", "⬜️", "🟫", "🔈", "🔇", "🔉", "🔊", "🔔", "🔕", "📣", "📢", "👁‍🗨", "💬", "💭", "🗯", "♠️", "♣️", "♥️", "♦️", "🃏", "🎴", "🀄️", "🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚", "🕛", "🕜", "🕝", "🕞", "🕟", "🕠", "🕡", "🕢", "🕣", "🕤", "🕥", "🕦", "🕧"],
                T = ["🏳️", "🏴", "🏁", "🚩", "🏳️‍🌈", "🏴‍☠️", "🇦🇫", "🇦🇽", "🇦🇱", "🇩🇿", "🇦🇸", "🇦🇩", "🇦🇴", "🇦🇮", "🇦🇶", "🇦🇬", "🇦🇷", "🇦🇲", "🇦🇼", "🇦🇺", "🇦🇹", "🇦🇿", "🇧🇸", "🇧🇭", "🇧🇩", "🇧🇧", "🇧🇾", "🇧🇪", "🇧🇿", "🇧🇯", "🇧🇲", "🇧🇹", "🇧🇴", "🇧🇦", "🇧🇼", "🇧🇷", "🇮🇴", "🇻🇬", "🇧🇳", "🇧🇬", "🇧🇫", "🇧🇮", "🇰🇭", "🇨🇲", "🇨🇦", "🇮🇨", "🇨🇻", "🇧🇶", "🇰🇾", "🇨🇫", "🇹🇩", "🇨🇱", "🇨🇳", "🇨🇽", "🇨🇨", "🇨🇴", "🇰🇲", "🇨🇬", "🇨🇩", "🇨🇰", "🇨🇷", "🇨🇮", "🇭🇷", "🇨🇺", "🇨🇼", "🇨🇾", "🇨🇿", "🇩🇰", "🇩🇯", "🇩🇲", "🇩🇴", "🇪🇨", "🇪🇬", "🇸🇻", "🇬🇶", "🇪🇷", "🇪🇪", "🇪🇹", "🇪🇺", "🇫🇰", "🇫🇴", "🇫🇯", "🇫🇮", "🇫🇷", "🇬🇫", "🇵🇫", "🇹🇫", "🇬🇦", "🇬🇲", "🇬🇪", "🇩🇪", "🇬🇭", "🇬🇮", "🇬🇷", "🇬🇱", "🇬🇩", "🇬🇵", "🇬🇺", "🇬🇹", "🇬🇬", "🇬🇳", "🇬🇼", "🇬🇾", "🇭🇹", "🇭🇳", "🇭🇰", "🇭🇺", "🇮🇸", "🇮🇳", "🇮🇩", "🇮🇷", "🇮🇶", "🇮🇪", "🇮🇲", "🇮🇱", "🇮🇹", "🇯🇲", "🇯🇵", "🎌", "🇯🇪", "🇯🇴", "🇰🇿", "🇰🇪", "🇰🇮", "🇽🇰", "🇰🇼", "🇰🇬", "🇱🇦", "🇱🇻", "🇱🇧", "🇱🇸", "🇱🇷", "🇱🇾", "🇱🇮", "🇱🇹", "🇱🇺", "🇲🇴", "🇲🇰", "🇲🇬", "🇲🇼", "🇲🇾", "🇲🇻", "🇲🇱", "🇲🇹", "🇲🇭", "🇲🇶", "🇲🇷", "🇲🇺", "🇾🇹", "🇲🇽", "🇫🇲", "🇲🇩", "🇲🇨", "🇲🇳", "🇲🇪", "🇲🇸", "🇲🇦", "🇲🇿", "🇲🇲", "🇳🇦", "🇳🇷", "🇳🇵", "🇳🇱", "🇳🇨", "🇳🇿", "🇳🇮", "🇳🇪", "🇳🇬", "🇳🇺", "🇳🇫", "🇰🇵", "🇲🇵", "🇳🇴", "🇴🇲", "🇵🇰", "🇵🇼", "🇵🇸", "🇵🇦", "🇵🇬", "🇵🇾", "🇵🇪", "🇵🇭", "🇵🇳", "🇵🇱", "🇵🇹", "🇵🇷", "🇶🇦", "🇷🇪", "🇷🇴", "🇷🇺", "🇷🇼", "🇼🇸", "🇸🇲", "🇸🇦", "🇸🇳", "🇷🇸", "🇸🇨", "🇸🇱", "🇸🇬", "🇸🇽", "🇸🇰", "🇸🇮", "🇬🇸", "🇸🇧", "🇸🇴", "🇿🇦", "🇰🇷", "🇸🇸", "🇪🇸", "🇱🇰", "🇧🇱", "🇸🇭", "🇰🇳", "🇱🇨", "🇵🇲", "🇻🇨", "🇸🇩", "🇸🇷", "🇸🇿", "🇸🇪", "🇨🇭", "🇸🇾", "🇹🇼", "🇹🇯", "🇹🇿", "🇹🇭", "🇹🇱", "🇹🇬", "🇹🇰", "🇹🇴", "🇹🇹", "🇹🇳", "🇹🇷", "🇹🇲", "🇹🇨", "🇹🇻", "🇻🇮", "🇺🇬", "🇺🇦", "🇦🇪", "🇬🇧", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "🏴󠁧󠁢󠁷󠁬󠁳󠁿", "🇺🇳", "🇺🇸", "🇺🇾", "🇺🇿", "🇻🇺", "🇻🇦", "🇻🇪", "🇻🇳", "🇼🇫", "🇪🇭", "🇾🇪", "🇿🇲", "🇿🇼"],
                I = [...C, ...y, ...A, ...L, ...S, ...B, ...k, ...T],
                H = new Set(I);

            function _(t) {
                return t.filter(t => H.has(t))
            }

            function F(t) {
                return H.has(t)
            }
            const O = (0, i.default)(t => {
                const e = (0, a.getFirstSegmentOrCodePointString)(t),
                    o = null !== e && F(e) ? e : "";
                return {
                    emoji: o,
                    emojiLessString: t.replace(o, "")
                }
            });

            function P(t, e, ...o) {
                const n = O((0, c.ensureNotNull)(t)).emojiLessString.trim(),
                    r = O((0, c.ensureNotNull)(e)).emojiLessString.trim();
                return n === r ? t.localeCompare(e, ...o) : n.localeCompare(r, ...o)
            }
            const R = () => [{
                title: r.t(null, {
                    context: "emoji_group"
                }, o(465456)),
                emojis: [],
                content: (0, n.jsx)(s.IconItem, {
                    icon: u()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(306070)),
                emojis: C,
                content: (0, n.jsx)(s.IconItem, {
                    icon: m()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(668449)),
                emojis: y,
                content: (0, n.jsx)(s.IconItem, {
                    icon: v()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(147500)),
                emojis: A,
                content: (0, n.jsx)(s.IconItem, {
                    icon: f()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(574715)),
                emojis: L,
                content: (0, n.jsx)(s.IconItem, {
                    icon: w()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(123138)),
                emojis: S,
                content: (0, n.jsx)(s.IconItem, {
                    icon: z()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(943393)),
                emojis: B,
                content: (0, n.jsx)(s.IconItem, {
                    icon: b()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(276609)),
                emojis: k,
                content: (0, n.jsx)(s.IconItem, {
                    icon: M()
                })
            }, {
                title: r.t(null, {
                    context: "emoji_group"
                }, o(174178)),
                emojis: T,
                content: (0, n.jsx)(s.IconItem, {
                    icon: D()
                })
            }]
        },
        395105(t, e, o) {
            "use strict";
            o.d(e, {
                EmojiItem: () => v
            });
            var n = o(413274),
                r = (o(779474), o(914487)),
                i = o.n(r),
                a = o(867481),
                c = o(93738),
                s = o(36952),
                l = o(488586);
            const u = "emoji-SiHia4jP",
                h = "clearButton-SiHia4jP";
            var m = o(889546),
                d = o.n(m);

            function v(t) {
                const {
                    emoji: e,
                    className: r
                } = t;
                if (e === l.EMPTY_EMOJI) return (0, n.jsx)(a.Icon, {
                    className: i()(r, h, "apply-common-tooltip"),
                    icon: d(),
                    title: c.t(null, void 0, o(754382))
                });
                const m = (0, s.getTwemojiUrl)(e, "png");
                return (0, n.jsx)("img", {
                    className: i()(r, u),
                    src: m,
                    decoding: "async",
                    width: "24",
                    height: "24",
                    alt: "",
                    draggable: !1,
                    onContextMenu: function(t) {
                        if (t.target instanceof Element && t.target.closest("a")) return;
                        t.preventDefault()
                    }
                })
            }
        },
        92161(t, e, o) {
            "use strict";
            o.d(e, {
                IconItem: () => s
            });
            var n = o(413274),
                r = (o(779474), o(914487)),
                i = o.n(r),
                a = o(867481);
            const c = "wrapper-ejo8DPjE";

            function s(t) {
                return (0, n.jsx)("div", {
                    className: i()(c, t.className),
                    children: (0, n.jsx)(a.Icon, {
                        icon: t.icon
                    })
                })
            }
        },
        256489(t, e, o) {
            "use strict";
            o.d(e, {
                useRowsNavigation: () => h
            });
            var n = o(779474),
                r = o(826408),
                i = o(653868),
                a = o(375349),
                c = o(706360),
                s = o(342126),
                l = o(921261);
            const u = [37, 39, 38, 40];

            function h(t) {
                const e = (0, n.useRef)(null);
                return (0, l.useIsomorphicLayoutEffect)(() => {
                    const t = (0, r.ensureNotNull)(e.current),
                        o = () => {
                            const o = (0, i.queryTabbableElements)(t).sort(i.navigationOrderComparator);
                            if (0 === o.length || o[0].parentElement && !v(o[0].parentElement, (0, r.ensureNotNull)(e.current))) {
                                const n = function(t) {
                                    const o = d(t).sort(i.navigationOrderComparator),
                                        n = o.find(t => v(t, (0, r.ensureNotNull)(e.current)));
                                    if (!n) return null;
                                    const a = Array.from(n.children);
                                    if (!a.length) return null;
                                    return a[0]
                                }(t);
                                if (null === n) return;
                                if ((0, c.becomeMainElement)(n), o.length > 0)
                                    for (const t of o)(0, c.becomeSecondaryElement)(t)
                            }
                        };
                    return window.addEventListener("keyboard-navigation-activation", o), o(), () => window.removeEventListener("keyboard-navigation-activation", o)
                }, []), [e, function(e) {
                    if (e.defaultPrevented) return;
                    const o = (0, a.hashFromEvent)(e);
                    if (!u.includes(o)) return;
                    const n = document.activeElement;
                    if (!(n instanceof HTMLElement)) return;
                    const r = e.currentTarget;
                    let c, l;
                    if (t) {
                        const t = n.parentElement;
                        c = t ? Array.from(t.children) : [], l = c.indexOf(n)
                    } else c = (h = r, Array.from(h.querySelectorAll('button:not(:disabled):not([aria-disabled="true" i])')).filter((0, s.createScopedVisibleElementFilter)(h))).sort(i.navigationOrderComparator), l = c.indexOf(n);
                    var h;
                    if (0 === c.length || -1 === l) return;
                    const v = (0, i.mapKeyCodeToDirection)(o);
                    switch (v) {
                        case i.NavigationDirection.InlinePrev:
                            if (e.preventDefault(), !t && 0 === l) break;
                            g(m(c, l, -1));
                            break;
                        case i.NavigationDirection.InlineNext:
                            if (e.preventDefault(), !t && l === c.length - 1) break;
                            g(m(c, l, 1));
                            break;
                        case i.NavigationDirection.BlockPrev:
                        case i.NavigationDirection.BlockNext:
                            (o => {
                                if (!document.activeElement) return;
                                const n = d(r),
                                    a = document.activeElement.parentElement;
                                if (!a) return;
                                const c = Array.from(a.children).indexOf(document.activeElement);
                                if (-1 === c) return;
                                const s = n[o === i.NavigationDirection.BlockNext ? n.indexOf(a) + 1 : n.indexOf(a) - 1];
                                if (!s) return;
                                e.preventDefault();
                                const l = Array.from(s.children);
                                l.length && (!t && c <= l.length - 1 ? g(l[c]) : g(l[0]))
                            })(v)
                    }
                }]
            }

            function m(t, e, o) {
                return t[(e + t.length + o) % t.length]
            }

            function d(t) {
                return Array.from(t.querySelectorAll('[data-role="row"]')).filter((0, s.createScopedVisibleElementFilter)(t))
            }

            function v(t, e) {
                const o = (0, r.ensureNotNull)(t.parentElement).offsetTop,
                    n = o + (0, r.ensureNotNull)(t.parentElement).clientHeight,
                    i = e.scrollTop,
                    a = i + e.clientHeight;
                return o >= i && n <= a
            }

            function g(t) {
                document.activeElement && (0, c.becomeSecondaryElement)(document.activeElement), (0, c.becomeMainElement)(t), t.focus()
            }
        },
        830268(t, e, o) {
            "use strict";
            o.d(e, {
                HorizontalAttachEdge: () => i,
                HorizontalDropDirection: () => c,
                VerticalAttachEdge: () => r,
                VerticalDropDirection: () => a,
                getPopupPositioner: () => l
            });
            var n = o(826408),
                r = function(t) {
                    return t[t.Top = 0] = "Top", t[t.Bottom = 1] = "Bottom", t[t.AutoStrict = 2] = "AutoStrict", t
                }({}),
                i = function(t) {
                    return t[t.Left = 0] = "Left", t[t.Right = 1] = "Right", t
                }({}),
                a = function(t) {
                    return t[t.FromTopToBottom = 0] = "FromTopToBottom", t[t.FromBottomToTop = 1] = "FromBottomToTop", t
                }({}),
                c = function(t) {
                    return t[t.FromLeftToRight = 0] = "FromLeftToRight", t[t.FromRightToLeft = 1] = "FromRightToLeft", t
                }({});
            const s = {
                verticalAttachEdge: 1,
                horizontalAttachEdge: 0,
                verticalDropDirection: 0,
                horizontalDropDirection: 0,
                verticalMargin: 0,
                horizontalMargin: 0,
                matchButtonAndListboxWidths: !1
            };

            function l(t, e) {
                return o => {
                    const {
                        contentWidth: r,
                        contentHeight: i,
                        availableHeight: a
                    } = o, c = (0, n.ensureNotNull)(t).getBoundingClientRect(), {
                        horizontalAttachEdge: l = s.horizontalAttachEdge,
                        horizontalDropDirection: u = s.horizontalDropDirection,
                        horizontalMargin: h = s.horizontalMargin,
                        verticalMargin: m = s.verticalMargin,
                        matchButtonAndListboxWidths: d = s.matchButtonAndListboxWidths
                    } = e;
                    let v = e.verticalAttachEdge ? ? s.verticalAttachEdge,
                        g = e.verticalDropDirection ? ? s.verticalDropDirection;
                    2 === v && (a < c.y + c.height + m + i ? (v = 0, g = 1) : (v = 1, g = 0));
                    const f = 0 === v ? -1 * m : m,
                        p = {
                            x: (1 === l ? c.right : c.left) - (1 === u ? r : 0) + h,
                            y: (0 === v ? c.top : c.bottom) - (1 === g ? i : 0) + f,
                            origin: {
                                x: c.left + c.width / 2,
                                y: c.top + c.height / 2
                            }
                        };
                    return d && (p.overrideWidth = c.width), p
                }
            }
        },
        875755(t, e, o) {
            "use strict";
            o.d(e, {
                TouchScrollContainer: () => u
            });
            var n = o(413274),
                r = o(779474),
                i = o(853336),
                a = o(826408),
                c = o(756067);
            const s = CSS.supports("overscroll-behavior", "none");
            let l = 0;
            const u = (0, r.forwardRef)((t, e) => {
                const {
                    children: o,
                    ...a
                } = t, u = (0, r.useRef)(null);
                return (0, r.useImperativeHandle)(e, () => u.current), (0, r.useLayoutEffect)(() => {
                    if (c.isIOS) return l++, null !== u.current && (s ? 1 === l && (document.body.style.overscrollBehavior = "none") : (0, i.disableBodyScroll)(u.current, {
                        allowTouchMove: h(u)
                    })), () => {
                        l--, null !== u.current && (s ? 0 === l && (document.body.style.overscrollBehavior = "") : (0, i.enableBodyScroll)(u.current))
                    }
                }, []), (0, n.jsx)("div", {
                    ref: u,
                    ...a,
                    children: o
                })
            });

            function h(t) {
                return e => {
                    const o = (0, a.ensureNotNull)(t.current),
                        n = document.activeElement;
                    return !o.contains(e) || null !== n && o.contains(n) && n.contains(e)
                }
            }
        },
        36952(t, e, o) {
            "use strict";
            o.d(e, {
                getTwemojiUrl: () => r
            });
            var n = o(260603);

            function r(t, e) {
                let o = "";
                return n.default.parse(t, t => (o = n.default.base + ("svg" === e ? `svg/${t}.svg` : `72x72/${t}.png`), !1)), o
            }
            n.default.base = "https://cdnjs.cloudflare.com/ajax/libs/twemoji/13.0.1/"
        },
        631548(t, e, o) {
            "use strict";

            function n(t, e, o = {}) {
                return Object.assign({}, t, function(t, e, o = {}) {
                    const n = Object.assign({}, e);
                    for (const r of Object.keys(e)) {
                        const i = o[r] || r;
                        i in t && (n[r] = [t[i], e[r]].join(" "))
                    }
                    return n
                }(t, e, o))
            }
            o.d(e, {
                mergeThemes: () => n
            })
        },
        840297(t, e, o) {
            "use strict";
            o.d(e, {
                MatchMedia: () => r
            });
            var n = o(779474);
            class r extends n.PureComponent {
                componentDidMount() {
                    this._subscribe(this.state.query)
                }
                componentDidUpdate(t, e) {
                    this.state.query !== e.query && (this._unsubscribe(e.query), this._subscribe(this.state.query))
                }
                componentWillUnmount() {
                    this._unsubscribe(this.state.query)
                }
                render() {
                    return this.props.children(this.state.query.matches)
                }
                static getDerivedStateFromProps(t, e) {
                    return t.rule !== e.query.media ? {
                        query: window.matchMedia(t.rule)
                    } : null
                }
                _subscribe(t) {
                    t.addEventListener("change", this._handleChange)
                }
                _unsubscribe(t) {
                    t.removeEventListener("change", this._handleChange)
                }
                constructor(t) {
                    super(t), this._handleChange = () => {
                        this.forceUpdate()
                    }, this.state = {
                        query: window.matchMedia(this.props.rule)
                    }
                }
            }
        },
        850423(t, e, o) {
            "use strict";
            o.d(e, {
                DialogBreakpoints: () => n
            });
            const n = {
                SmallHeight: "(max-height: 360px)",
                TabletSmall: "(max-width: 440px)",
                TabletNormal: "(max-width: 768px)"
            }
        },
        411921(t, e, o) {
            "use strict";
            o.d(e, {
                getLinearKeyboardNavigation: () => s
            });
            var n = o(201181),
                r = o(448907),
                i = o(342126),
                a = o(633965),
                c = o(375349);

            function s(t, e = {}) {
                const {
                    focusNext: o,
                    focusPrev: s,
                    focusFirst: l,
                    focusLast: u
                } = (0, n.getSelectorKeyboardNavigation)(t, e.allowNestedFocusable), h = { ...e.horizontal ? {
                        39: o,
                        37: s
                    } : {
                        40: o,
                        38: s
                    },
                    ...e.handleHomeEnd ? {
                        36: l,
                        35: u
                    } : {}
                };
                return {
                    onFocus: function(o) {
                        const n = o.currentTarget;
                        o.target === n && function(o) {
                            const n = (0, r.getSelectorTreeWalker)(o, t).nextNode();
                            n && (0, i.isHTMLOrSVGElement)(n) && n !== o && n.focus(e.focusOptions)
                        }(n)
                    },
                    onKeyDown: function(t) {
                        const o = (0, a.flipArrowsOnRtl)((0, c.hashFromEvent)(t), e.isRtl),
                            n = t.currentTarget,
                            r = t.target;
                        if (!(r instanceof Node)) return;
                        if (!n.contains(r)) return;
                        const i = h[o];
                        if (i) {
                            t.preventDefault();
                            const o = i ? .(n, e.focusOptions);
                            o && t.stopPropagation()
                        }
                    }
                }
            }
        },
        633965(t, e, o) {
            "use strict";
            o.d(e, {
                flipArrowsOnRtl: () => r
            });
            var n = o(375349);

            function r(t, e) {
                if (!e) return t;
                const o = t & n.Hardcode.KeyCode,
                    r = t & ~n.Hardcode.KeyCode;
                return 37 === o ? 39 + r : 39 === o ? 37 + r : t
            }
        },
        474597(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M13.98 6.02L14.5 6c2.18 0 4.16.8 5.66 2.14l-5.66 5.65-2.31-2.3a8.43 8.43 0 0 0 1.55-3.64 14.01 14.01 0 0 0 .24-1.83zm-1.01.12a8.45 8.45 0 0 0-4.13 2l2.64 2.63a7.59 7.59 0 0 0 1.28-3.12c.12-.59.18-1.12.2-1.51zm-4.83 2.7a8.45 8.45 0 0 0-2 4.13c.39-.03.92-.1 1.51-.21a7.59 7.59 0 0 0 3.12-1.28L8.14 8.84zm-2.12 5.14a8.48 8.48 0 0 0 2.12 6.18l5.65-5.66-2.3-2.31a8.43 8.43 0 0 1-3.64 1.55 14.03 14.03 0 0 1-1.83.24zm2.82 6.88a8.46 8.46 0 0 0 5.13 2.12v-.07A8.95 8.95 0 0 1 16.3 17l-1.8-1.8-5.66 5.65zM14.97 23c2-.1 3.8-.9 5.19-2.13L17 17.72a7.94 7.94 0 0 0-2.04 5.27zm5.9-2.83a8.46 8.46 0 0 0 2.11-5.13h-.02a10.62 10.62 0 0 0-5.2 2l3.1 3.13zm2.12-6.13c-.1-2-.9-3.8-2.13-5.19l-5.65 5.66 1.83 1.83a11.6 11.6 0 0 1 5.95-2.3zM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5z"/></svg>'
        },
        832227(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M4.54 3.2l.78-.59 5.49 4.5 1.43 1.07a5.28 5.28 0 0 1 2.19-2.3 9.19 9.19 0 0 1 1.88-.85h.04l.01-.01.14.48.42-.28v.01l.01.02a3.14 3.14 0 0 1 .16.26l.37.72c.2.45.4 1.02.5 1.64a2.13 2.13 0 0 1 1.89.46l.18.16.03.02.18.16c.22.16.42.27.81.25a5.9 5.9 0 0 0 2.2-.86l.66-.36.09.75a5.98 5.98 0 0 1-1.7 5.1 6.87 6.87 0 0 1-1.7 1.23 19.97 19.97 0 0 1 .48 2.48c.25 1.73.42 4.08.06 6.5A1.46 1.46 0 0 1 19.68 25h-7.71a1.5 1.5 0 0 1-1.4-2.06l1-2.47c-.18.02-.37.03-.58.03a3 3 0 0 1-1.53-.4 6.84 6.84 0 0 1-1.6.64c-1.08.27-2.55.29-3.72-.89a4.06 4.06 0 0 1-.96-3 5.1 5.1 0 0 1 2-3.74 98.5 98.5 0 0 0 2.7-2.24L4.55 3.2zM16.5 5.5l-.14-.48.35-.1.2.3-.41.28zm-7.87 6.06a57.48 57.48 0 0 1-2.19 1.82l.49.26c.65.37 1.48.9 1.97 1.56a5.78 5.78 0 0 1 1.14 4.07l.06.03c.19.1.49.2.9.2.68 0 .95-.11 1.03-.16v-.03l.97.19h-.5.5v.03a.75.75 0 0 1-.01.1.74.74 0 0 1-.09.21l-1.39 3.47a.5.5 0 0 0 .47.69h7.71c.24 0 .43-.17.47-.38a22 22 0 0 0-.06-6.22 24.4 24.4 0 0 0-.56-2.71 11.35 11.35 0 0 0-.94-1.52 7.1 7.1 0 0 0-2.31-2.22l-.62-.31.49-.5A3.03 3.03 0 0 0 17 8.6a1.2 1.2 0 0 0 .01-.1c0-.65-.22-1.33-.46-1.86-.1-.21-.18-.4-.26-.54a8.07 8.07 0 0 0-1.34.64c-.9.54-1.74 1.32-1.95 2.36v.03l-.02.03L12.5 9l.47.16v.02a2.97 2.97 0 0 1-.1.26 5.9 5.9 0 0 1-.31.62c-.27.46-.7 1.07-1.34 1.39-.63.31-1.38.3-1.9.23a5.83 5.83 0 0 1-.7-.12zm3.26-2.39L10.2 7.9l-.02-.01L6.3 4.7l2.57 5.88h.01c.14.04.34.08.57.11.47.06.97.05 1.34-.14.36-.18.68-.57.91-.99.08-.14.15-.27.2-.39zm8.32 4.68a5.47 5.47 0 0 0 1.37-1.02 4.88 4.88 0 0 0 1.46-3.53c-.8.39-1.41.58-1.92.61-.7.05-1.14-.18-1.49-.45a5.6 5.6 0 0 1-.22-.19l-.03-.03-.17-.13a1.4 1.4 0 0 0-.33-.22c-.18-.07-.44-.12-.93 0l-.1.4c-.1.3-.28.69-.58 1.09.87.59 1.6 1.46 2.14 2.2a14.92 14.92 0 0 1 .8 1.27zM9.05 19.19v-.09a4.78 4.78 0 0 0-.96-3.3 5.56 5.56 0 0 0-1.65-1.29c-.3-.17-.6-.3-.8-.4l-.05-.03a4.05 4.05 0 0 0-1.4 2.82 3.1 3.1 0 0 0 .66 2.25c.83.82 1.86.84 2.78.62a5.71 5.71 0 0 0 1.42-.58zm4.26-5.87c-.3.24-.74.54-1.18.66-.37.1-.81.1-1.12.08a6.95 6.95 0 0 1-.54-.06h-.05l.08-.5.08-.5.03.01a5.02 5.02 0 0 0 1.26 0c.24-.06.54-.25.83-.47a6.1 6.1 0 0 0 .42-.37l.02-.02.36.35.35.36h-.01l-.03.04a6.09 6.09 0 0 1-.5.42zM6 17h1v-1H6v1z"/></svg>'
        },
        613695(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28" fill="none"><path stroke="currentColor" d="M7.5 24v-5.5m0 0s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1v-6m-14 6v-6m0 0v-6s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1v6m-14 0s2.7-1.1 4.5-1c2.1.12 2.9 1.88 5 2 1.8.1 4.5-1 4.5-1"/></svg>'
        },
        719727(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M12.5 8h1.36l-.85-3.38.98-.24.9 3.62h7.64a1.34 1.34 0 0 1 .2.02c.13.02.31.07.5.16.18.09.38.24.53.46.15.24.24.52.24.86 0 .34-.09.62-.24.86a1.38 1.38 0 0 1-.79.56L22 24.54l-.03.46H6.5c-1 0-1.64-.68-1.99-1.23a4.4 4.4 0 0 1-.38-.78l-.01-.04c-.1-.03-.22-.07-.34-.13a1.36 1.36 0 0 1-.54-.46A1.51 1.51 0 0 1 3 21.5c0-.34.09-.62.24-.86.15-.22.35-.37.54-.46.1-.05.2-.09.28-.11a6.6 6.6 0 0 1 .96-2.34C5.92 16.35 7.56 15 10.5 15c.72 0 1.36.08 1.93.22l-.4-4.3a1.38 1.38 0 0 1-.8-.57A1.51 1.51 0 0 1 11 9.5c0-.34.09-.62.24-.86.15-.22.35-.37.54-.46a1.73 1.73 0 0 1 .7-.18h.02v.5V8zm.96 7.57a5.73 5.73 0 0 1 2.52 2.16 6.86 6.86 0 0 1 .95 2.34 1.38 1.38 0 0 1 .82.58c.16.23.25.51.25.85 0 .34-.09.62-.24.86-.15.22-.35.37-.54.46-.12.06-.24.1-.34.13l-.01.04a4.4 4.4 0 0 1-.54 1.01h4.7l.93-13h-8.91l.41 4.57zM14.5 9h8a.73.73 0 0 1 .28.07c.06.04.11.08.15.13.03.05.07.14.07.3 0 .16-.04.25-.07.3a.38.38 0 0 1-.15.13.73.73 0 0 1-.27.07H12.5a.73.73 0 0 1-.28-.07.38.38 0 0 1-.15-.13.52.52 0 0 1-.07-.3c0-.16.04-.25.07-.3.04-.05.09-.1.15-.13A.73.73 0 0 1 12.5 9h2.01zm1.4 11a5.8 5.8 0 0 0-.76-1.73C14.41 17.15 13.06 16 10.5 16c-2.56 0-3.91 1.15-4.64 2.27A5.86 5.86 0 0 0 5.1 20h10.78zM4.5 21a.72.72 0 0 0-.28.07.38.38 0 0 0-.15.13.52.52 0 0 0-.07.3c0 .16.04.25.07.3.04.05.09.1.15.13a.73.73 0 0 0 .27.07H16.5a.72.72 0 0 0 .28-.07.38.38 0 0 0 .15-.13.52.52 0 0 0 .07-.3.52.52 0 0 0-.07-.3.38.38 0 0 0-.15-.13.73.73 0 0 0-.27-.07H4.5zm.73 2l.13.23c.28.45.65.77 1.14.77h8c.5 0 .86-.32 1.14-.77.05-.07.1-.15.13-.23H5.23zM11 17v1h-1v-1h1zm-3 1h1v1H8v-1zm4 1v-1h1v1h-1z"/></svg>'
        },
        554866(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M9.5 21H9h.5zm8 0H17h.5zm-6-10H11v1h.5v-1zm4 1h.5v-1h-.5v1zm2 7.5h.5-.5zm.29-1.59A7.97 7.97 0 0 0 21 11.5h-1a6.97 6.97 0 0 1-2.79 5.59l.58.82zM21 11.5A7.5 7.5 0 0 0 13.5 4v1a6.5 6.5 0 0 1 6.5 6.5h1zM13.5 4A7.5 7.5 0 0 0 6 11.5h1A6.5 6.5 0 0 1 13.5 5V4zM6 11.5a7.98 7.98 0 0 0 3.21 6.41l.57-.82A6.98 6.98 0 0 1 7 11.5H6zM9 21a1 1 0 0 0 1 1v-1H9zm8 1a1 1 0 0 0 1-1h-1v1zm-6-.5V23h1v-1.5h-1zm0 1.5a1 1 0 0 0 1 1v-1h-1zm1 1h3v-1h-3v1zm3 0a1 1 0 0 0 1-1h-1v1zm1-1v-1.5h-1V23h1zm-3-11.5v6h1v-6h-1zM9.5 20h8v-1h-8v1zM9 17.5v2h1v-2H9zm0 2V21h1v-1.5H9zm9 1.5v-1.5h-1V21h1zm0-1.5v-2h-1v2h1zM9.5 18h4v-1h-4v1zm4 0h4v-1h-4v1zm-2-6h2v-1h-2v1zm2 0h2v-1h-2v1zM10 22h1.5v-1H10v1zm1.5 0h4v-1h-4v1zm4 0H17v-1h-1.5v1z"/></svg>'
        },
        372656(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M6 14.5C6 9.78 9.78 6 14.5 6c4.72 0 8.5 3.78 8.5 8.5 0 4.72-3.78 8.5-8.5 8.5A8.46 8.46 0 0 1 6 14.5zM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5zM14 16V9h1v6h4v1h-5z"/></svg>'
        },
        466703(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M6 14.5C6 9.78 9.78 6 14.5 6c4.72 0 8.5 3.78 8.5 8.5 0 4.72-3.78 8.5-8.5 8.5A8.46 8.46 0 0 1 6 14.5zM14.5 5A9.46 9.46 0 0 0 5 14.5c0 5.28 4.22 9.5 9.5 9.5s9.5-4.22 9.5-9.5S19.78 5 14.5 5zM12 12a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm4 1a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm-6 4l-.43.26v.01l.03.03a3.55 3.55 0 0 0 .3.4 5.7 5.7 0 0 0 9.22 0 5.42 5.42 0 0 0 .28-.4l.02-.03v-.01L19 17l-.43-.26v.02a2.45 2.45 0 0 1-.24.32c-.17.21-.43.5-.78.79a4.71 4.71 0 0 1-6.88-.8 4.32 4.32 0 0 1-.23-.31l-.01-.02L10 17z"/></svg>'
        },
        735753(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" fill-rule="evenodd" d="M5.6 15.43A6.19 6.19 0 0 1 14 6.36a6.19 6.19 0 0 1 8.4 9.08l-.03.02-7.3 7.31a1.5 1.5 0 0 1-2.13 0l-7.3-7.3-.03-.03m.71-.7v-.01a5.19 5.19 0 0 1 7.33-7.34v.01c.2.2.51.19.7 0a5.19 5.19 0 0 1 7.34 7.33l-.03.02-7.3 7.31a.5.5 0 0 1-.71 0l-7.3-7.3-.03-.02z"/></svg>'
        },
        823071(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M22.87 6.44c.09-.78-.53-1.4-1.3-1.31-1.43.15-3.43.48-5.42 1.2a11.8 11.8 0 0 0-5.23 3.44L9.86 11.9l6.24 6.24 2.13-1.06a11.8 11.8 0 0 0 3.44-5.23c.72-1.99 1.05-4 1.2-5.41zm-4.93 11.9l-1.72.86-.04.02h-.04l-2.2.67v.01a19.68 19.68 0 0 0-.13 3.33c.01.14.08.22.17.26.08.04.2.05.32-.03a18.83 18.83 0 0 0 2.79-2.26 8.18 8.18 0 0 0 .44-1.1c.16-.51.33-1.12.41-1.76zm-.44 3.16l.35.35-.01.02-.05.05a16.85 16.85 0 0 1-.83.76c-.54.47-1.3 1.08-2.1 1.61a1.3 1.3 0 0 1-2.05-.98 16.46 16.46 0 0 1 .09-3.08l-.16.05a1.5 1.5 0 0 1-1.53-.36l-3.13-3.13c-.4-.4-.54-1-.36-1.53l.05-.16-.36.04c-.7.06-1.62.11-2.54.06a1.3 1.3 0 0 1-1.13-.8c-.18-.42-.13-.94.17-1.35a87.55 87.55 0 0 1 2.15-2.8l.04-.04v-.02l.4.31-.22-.45.03-.01a5.93 5.93 0 0 1 .34-.16c.23-.1.55-.22.94-.35A9.77 9.77 0 0 1 10.26 9a12.9 12.9 0 0 1 5.55-3.61c2.09-.76 4.18-1.1 5.65-1.26 1.41-.15 2.56 1 2.4 2.41a24.04 24.04 0 0 1-1.25 5.65A12.9 12.9 0 0 1 19 17.74a9.77 9.77 0 0 1-.88 3.61 9.18 9.18 0 0 1-.16.34v.03h-.01l-.45-.22zm0 0l.45.22-.04.08-.06.05-.35-.35zm-11-11l-.4-.31.08-.09.1-.05.22.45zm3.16-.44a9.61 9.61 0 0 0-2.84.84l-.13.16a109.83 109.83 0 0 0-1.97 2.58.4.4 0 0 0-.06.38c.04.1.12.17.27.18a16.05 16.05 0 0 0 3.18-.15l.66-2.2.01-.03.02-.04.86-1.72zm5.4 8.45l-5.57-5.56-.51 1.7-.31.92a.5.5 0 0 0 .12.51l3.13 3.13a.5.5 0 0 0 .5.12l.92-.3h.02l1.7-.52zm-10.91.64l2-2 .7.7-2 2-.7-.7zm0 4l4-4 .7.7-4 4-.7-.7zm4 0l2-2 .7.7-2 2-.7-.7zM16 10.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0zM17.5 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"/></svg>'
        },
        889546(t) {
            t.exports = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="28" height="28"><path fill="currentColor" d="M7.332 6.548 21.42 20.704A9.962 9.962 0 0 0 24 14c0-5.523-4.477-10-10-10a9.961 9.961 0 0 0-6.668 2.548Zm13.381 14.864L6.621 7.252A9.962 9.962 0 0 0 4 14c0 5.523 4.477 10 10 10 2.584 0 4.938-.98 6.713-2.588ZM6.263 6.181A10.967 10.967 0 0 1 14 3c6.075 0 11 4.925 11 11 0 3.036-1.23 5.785-3.218 7.775A10.967 10.967 0 0 1 14 25C7.925 25 3 20.075 3 14c0-3.058 1.249-5.826 3.263-7.82Z"/></svg>'
        }
    }
]);