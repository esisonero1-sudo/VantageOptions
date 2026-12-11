function e(e, t) {
    if (e.length === 0) return t;
    if (t.length === 0) return e;
    if (e.at(-1).time < t[0].time) return [...e, ...t];
    if (t.at(-1).time < e[0].time) return [...t, ...e];
    let n = Array.from({
            length: e.length + t.length
        }),
        r = 0,
        i = 0,
        a = 0;
    for (; i < e.length && a < t.length;) {
        let o = e[i].time;
        if (o <= t[a].time)
            for (n[r++] = e[i++]; a < t.length && t[a].time === o;) a++;
        else n[r++] = t[a++]
    }
    for (; i < e.length;) n[r++] = e[i++];
    for (; a < t.length;) n[r++] = t[a++];
    return n.length = r, n
}

function t() {
    let e, t;
    return {
        promise: new Promise((n, r) => {
            e = n, t = r
        }),
        resolve: e,
        reject: t
    }
}
export {
    e as n, t
};