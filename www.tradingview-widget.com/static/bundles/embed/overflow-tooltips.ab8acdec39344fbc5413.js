"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [96474], {
        803386(e, t, o) {
            o.r(t);
            var n = o(156824);

            function r(e, t = "x") {
                let o = !1;
                return "x" !== t && "both" !== t || (o = o || e.offsetWidth < e.scrollWidth), "y" !== t && "both" !== t || (o = o || e.offsetHeight < e.scrollHeight), o
            }

            function l(e, t = "x") {
                for (const o of Array.from(e.children))
                    if (o instanceof HTMLElement && (r(o, t) || l(o, t))) return !0;
                return !1
            }

            function i(e) {
                let t = "x";
                return e.matches(".apply-overflow-tooltip--direction_both") ? t = "both" : e.matches(".apply-overflow-tooltip--direction_y") && (t = "y"), t
            }

            function c(e) {
                const t = e.getAttribute("data-overflow-tooltip-html");
                if (t) return {
                    type: "html",
                    data: t
                };
                const o = e.getAttribute("data-overflow-tooltip-text");
                if (o) return {
                    type: "text",
                    data: o
                };
                if (e.matches ? .(".apply-overflow-tooltip--allow-text")) {
                    return {
                        type: "text",
                        data: e.textContent || ""
                    }
                }
                const n = Array.from(e.childNodes).reduce((e, t) => (t.nodeType === Node.TEXT_NODE && e.push(t.textContent || ""), e), []).join("").trim();
                return n ? {
                    type: "text",
                    data: n
                } : {
                    type: "none"
                }
            }

            function a(e, t) {
                let o = !1;
                const n = e.children;
                for (let e = 0; e < n.length; e++) {
                    const l = n[e];
                    if (l instanceof HTMLElement && r(l, t)) {
                        o = !0;
                        break
                    }
                }
                return o
            }

            function s(e) {
                const t = e.target;
                if (t instanceof HTMLElement && (t.matches(".apply-overflow-tooltip-focus") || t.querySelector(".apply-overflow-tooltip-focus"))) {
                    const e = t.matches(".apply-overflow-tooltip") ? t : t.querySelector(".apply-overflow-tooltip"),
                        o = i(e);
                    if (e.matches(".apply-overflow-tooltip--check-children-recursively")) {
                        if (!l(e, o)) return
                    } else if (e.matches(".apply-overflow-tooltip--check-children")) {
                        if (!a(e, o)) return
                    } else if (!r(e, o)) return;
                    (0, n.showOnElement)(t, {
                        content: c(e)
                    });
                    const s = () => {
                        (0, n.hide)(), t.removeEventListener("blur", s), t.removeEventListener("active-descendant-blur", s)
                    };
                    t.addEventListener("blur", s), t.addEventListener("active-descendant-blur", s)
                }
            }(0, o(741734).whenDocumentReady)(() => {
                document.addEventListener("mouseenter", e => {
                    const t = e.target;
                    if (t instanceof HTMLElement && t.matches(".apply-overflow-tooltip")) {
                        const e = i(t);
                        if (t.matches(".apply-overflow-tooltip--check-children-recursively")) {
                            if (!l(t, e)) return
                        } else if (t.matches(".apply-overflow-tooltip--check-children")) {
                            if (!a(t, e)) return
                        } else if (!r(t, e)) return;
                        (0, n.showOnElement)(t, {
                            content: c(t)
                        });
                        const o = () => {
                            (0, n.hide)(), ["mouseleave", "mousedown"].forEach(e => t.removeEventListener(e, o))
                        };
                        ["mouseleave", "mousedown"].forEach(e => t.addEventListener(e, o))
                    }
                }, !0), document.addEventListener("focus", s, !0), document.addEventListener("active-descendant-focus", s, !0)
            })
        }
    }
]);