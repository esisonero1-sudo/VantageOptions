function e(e) {
    let t = {};
    for (let n of e.attributes) t[n.name] = n.value;
    return t
}

function t() {
    if (window.TradingViewCustomWidgetSettings) return window.TradingViewCustomWidgetSettings;
    let t = document.querySelector(`tv-custom-settings`);
    return t ? e(t) : {}
}
export {
    t
};