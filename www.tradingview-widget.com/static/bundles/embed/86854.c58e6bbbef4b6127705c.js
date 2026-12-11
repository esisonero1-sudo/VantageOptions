"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [86854], {
        53229(e, t, s) {
            s.d(t, {
                ActionGroup: () => o
            });
            class r {
                destroy() {
                    this._group && (this._group.remove(this), this._group = null)
                }
                constructor(e, t) {
                    this._group = e;
                    const {
                        hotkey: s,
                        handler: r,
                        desc: o,
                        isDisabled: i,
                        element: n = null,
                        isRepeatAccepted: a = !1
                    } = t;
                    this.hotkey = s, this.handler = r, this.desc = o, this.element = n, this.isRepeatAccepted = a, this.isDisabled = i ? "function" == typeof i ? i : () => !0 : () => !1
                }
            }
            class o {
                add(e) {
                    let t = this._actions.get(e.hotkey);
                    t || (t = [], this._actions.set(e.hotkey, t));
                    const s = new r(this, e);
                    return t.push(s), s
                }
                remove(e) {
                    const t = this._actions.get(e.hotkey);
                    if (!t) return;
                    const s = t.findIndex(t => t === e);
                    s >= 0 && (1 === t.length ? this._actions.delete(e.hotkey) : t.splice(s, 1))
                }
                handleHotkey(e, t) {
                    const s = this._actions.get(e);
                    if (!s) return !1;
                    for (const r of s)
                        if ((!r.element || t.target && r.element.contains(t.target)) && !r.isDisabled(t)) return t.repeat && !r.isRepeatAccepted || (r.handler(t), this._callMatchedHotkeyHandler(e)), t.preventDefault(), !0;
                    return !1
                }
                promote() {
                    this._manager.promoteGroup(this)
                }
                destroy() {
                    for (const [, e] of this._actions)
                        for (const t of e) t.destroy();
                    this._actions.clear(), this._manager.unregisterGroup(this)
                }
                static setMatchedHotkeyHandler(e) {
                    o._matchedHotkeyHandler = e
                }
                _callMatchedHotkeyHandler(e) {
                    o._matchedHotkeyHandler && o._matchedHotkeyHandler(e)
                }
                constructor(e, t) {
                    this._actions = new Map, this._manager = e, this.order = t ? .order ? ? 0, this.modal = !(!t || !t.modal), this.alwaysEnabled = !(!t || !t.alwaysEnabled), t && (this.desc = t.desc), t && t.isDisabled ? "function" == typeof t.isDisabled ? this.isDisabled = t.isDisabled : this.isDisabled = () => !0 : this.isDisabled = () => !1, this._manager.registerGroup(this)
                }
            }
        },
        297056(e, t, s) {
            s.d(t, {
                ActionManager: () => d
            });
            var r = s(461165),
                o = s(375349),
                i = s(292788);
            class n {
                altOrOptionCode() {
                    return "AltLeft" === this.code || "AltRight" === this.code
                }
                controlOrMetaCode() {
                    return o.isMacKeyboard ? "MetaLeft" === this.code || "MetaRight" === this.code || "OSLeft" === this.code || "OSRight" === this.code : "ControlLeft" === this.code || "ControlRight" === this.code
                }
                constructor(e, t) {
                    this.modifiers = e, this.code = t
                }
            }
            class a extends r.WatchedValue {
                setValue(e, t) {
                    const s = this.value();
                    (t || void 0 === s || s.code !== e.code || s.modifiers !== e.modifiers) && super.setValue(e)
                }
            }
            class d {
                listen(e) {
                    e.addEventListener("keydown", this._keyDownListener), e.addEventListener("keyup", this._keyUpListener), e.addEventListener("blur", this._blurEvent), e.addEventListener("mousemove", this._mouseEvent)
                }
                unlisten(e) {
                    e.removeEventListener("keydown", this._keyDownListener), e.removeEventListener("keyup", this._keyUpListener), e.removeEventListener("blur", this._blurEvent), e.removeEventListener("mousemove", this._mouseEvent)
                }
                registerGroup(e) {
                    this._groups.push(e), this.sortGroups()
                }
                unregisterGroup(e) {
                    for (let t = this._groups.length; t--;) this._groups[t] === e && this._groups.splice(t, 1)
                }
                promoteGroup(e) {
                    const t = this._getModalOrderEpoch(),
                        s = h(e, t);
                    let r = this._groups.findIndex(e => h(e, t) === s),
                        o = 0;
                    for (; r < this._groups.length && h(this._groups[r], t) === s;) {
                        const i = this._groups[r];
                        i === e ? o = 1 : h(i, t) === s && (this._groups[r - o] = i), r++
                    }
                    this._groups[r - o] = e
                }
                setShortcutsEnabled(e, t) {
                    this._shortcutsEnabled = e, this._alwaysEnabledGroupsActive = e || !0 === t ? .keepAlwaysEnabled
                }
                areShortcutsEnabled() {
                    return this._shortcutsEnabled
                }
                pressedKeys() {
                    return this._pressedKeys.readonly()
                }
                keyboardPressedKeysState() {
                    return this._keyboardPressedKeysState.readonly()
                }
                sortGroups() {
                    const e = this._getModalOrderEpoch();
                    this._groups.sort((t, s) => h(s, e) - h(t, e))
                }
                _getMinOrder() {
                    return this._groups.reduce((e, t) => Math.min(e, t.order), 0)
                }
                _getModalOrderEpoch() {
                    return -2 * (Math.abs(this._getMinOrder()) - 1)
                }
                constructor() {
                    this._groups = [], this._shortcutsEnabled = !0, this._alwaysEnabledGroupsActive = !0, this._pressedKeys = new r.WatchedValue(0), this._keyboardPressedKeysState = new a(new n(0)), this._keyDownListener = e => {
                        if (e.defaultPrevented) return;
                        const t = (0, o.hashFromEvent)(e);
                        if (this._pressedKeys.setValue(t), this._keyboardPressedKeysState.setValue(new n((0, o.modifiersFromEvent)(e), e.code)), (this._shortcutsEnabled || this._alwaysEnabledGroupsActive) && !(0, i.isNativeUIInteraction)(t, e.target))
                            for (let s = this._groups.length; s-- > 0;) {
                                const r = this._groups[s];
                                if (!r.isDisabled())
                                    if (this._shortcutsEnabled || r.alwaysEnabled) {
                                        if (r.handleHotkey(t, e)) return;
                                        if (r.modal) return
                                    } else if (r.modal) return
                            }
                    }, this._keyUpListener = e => {
                        const t = (0, o.hashFromEvent)(e);
                        this._pressedKeys.setValue(t), this._keyboardPressedKeysState.setValue(new n((0, o.modifiersFromEvent)(e), ""))
                    }, this._blurEvent = () => {
                        this._pressedKeys.setValue(0), this._keyboardPressedKeysState.setValue(new n(0, ""))
                    }, this._mouseEvent = e => {
                        const t = (0, o.modifiersFromEvent)(e),
                            s = (this._pressedKeys.value() ? ? 0) & o.Hardcode.KeyCode;
                        this._pressedKeys.setValue(t | s)
                    }
                }
            }

            function h(e, t) {
                return e.order + (e.modal ? t : 0)
            }
        },
        86854(e, t, s) {
            s.d(t, {
                createGroup: () => n
            });
            var r = s(297056),
                o = s(53229);
            const i = new r.ActionManager;
            i.pressedKeys(), i.keyboardPressedKeysState();

            function n(e) {
                return new o.ActionGroup(i, e)
            }
        },
        375349(e, t, s) {
            s.d(t, {
                Hardcode: () => o,
                Modifiers: () => n,
                hashFromEvent: () => d,
                isMacKeyboard: () => i,
                modifiersFromEvent: () => a
            });
            var r = s(756067),
                o = function(e) {
                    return e[e.KeyCode = 255] = "KeyCode", e[e.Control = 256] = "Control", e[e.Alt = 512] = "Alt", e[e.Shift = 1024] = "Shift", e[e.Meta = 2048] = "Meta", e
                }({});
            const i = r.isMac || r.isIOS;
            var n = function(e) {
                return e[e.None = 0] = "None", e[e.Alt = 512] = "Alt", e[e.Shift = 1024] = "Shift", e[e.Mod = i ? 2048 : 256] = "Mod", e[e.Control = 256] = "Control", e[e.Meta = 2048] = "Meta", e
            }({});

            function a(e) {
                let t = 0;
                return e.shiftKey && (t += 1024), e.altKey && (t += 512), e.ctrlKey && (t += 256), e.metaKey && (t += 2048), t
            }

            function d(e) {
                return a(e) | e.keyCode
            }
            const h = {
                    9: "⇥",
                    13: "↵",
                    27: "Esc",
                    8: i ? "⌫" : "Backspace",
                    32: "Space",
                    35: "End",
                    36: "Home",
                    37: "←",
                    38: "↑",
                    39: "→",
                    40: "↓",
                    45: "Ins",
                    46: "Del",
                    188: ",",
                    190: "Dot",
                    191: "/"
                },
                l = {
                    9: "Tab",
                    13: "Enter",
                    19: "Pause",
                    20: "CapsLock",
                    27: "Escape",
                    8: "Backspace",
                    32: "Space",
                    44: "PrintScreen",
                    96: "0",
                    97: "1",
                    98: "2",
                    99: "3",
                    100: "4",
                    101: "5",
                    102: "6",
                    103: "7",
                    104: "8",
                    105: "9",
                    106: "*",
                    107: "Plus",
                    109: "-",
                    110: ".",
                    111: "/",
                    59: ";",
                    61: "=",
                    173: "-",
                    33: "PageUp",
                    34: "PageDown",
                    35: "End",
                    36: "Home",
                    37: "ArrowLeft",
                    38: "ArrowUp",
                    39: "ArrowRight",
                    40: "ArrowDown",
                    45: "Insert",
                    46: "Delete",
                    186: ";",
                    187: "=",
                    188: ",",
                    189: "-",
                    190: ".",
                    191: "/",
                    192: "`",
                    219: "[",
                    220: "\\",
                    221: "]",
                    222: "'"
                };
            for (let e = 1; e <= 16; e++) h[e + 111] = `F${e}`, l[e + 111] = `F${e}`
        }
    }
]);