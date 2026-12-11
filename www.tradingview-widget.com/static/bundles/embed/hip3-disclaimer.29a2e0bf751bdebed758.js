"use strict";
(self.webpackChunktradingview = self.webpackChunktradingview || []).push([
    [5979], {
        256709(e, s, t) {
            t.d(s, {
                Hip3Disclaimer: () => h
            });
            var o = t(608996),
                l = t(22651),
                n = t(441035),
                i = t(52113);

            function a(e) {
                null !== e && (0, o.isHip3Symbol)(e.typespecs) && (Boolean(n.getBool(i.ChartSettingsKey.Hip3DisclaimerAccepted)) || Promise.all([t.e(87007), t.e(4257), t.e(41524)]).then(t.bind(t, 729602)).then(e => e.showHip3DisclaimerDialog({
                    onAccept: () => n.setValue(i.ChartSettingsKey.Hip3DisclaimerAccepted, !0, {
                        forceFlush: !0
                    })
                })))
            }
            class h {
                destroy() {
                    this._modelWV.unsubscribe(this._onModelChanged), this._detachFromModel(), this._modelWV.release()
                }
                _detachFromModel() {
                    this._attachedModel ? .model().dataSourceCollectionChanged().unsubscribe(this, this._syncSymbolInfoSpawns), this._releaseSymbolInfoSpawns(), this._attachedModel = null
                }
                _releaseSymbolInfoSpawns() {
                    this._symbolInfoSpawns.forEach(e => e.release()), this._symbolInfoSpawns.length = 0
                }
                constructor(e) {
                    this._symbolInfoSpawns = [], this._attachedModel = null, this._onModelChanged = e => {
                        this._detachFromModel(), this._attachedModel = e, null !== e && (e.model().dataSourceCollectionChanged().subscribe(this, this._syncSymbolInfoSpawns), this._syncSymbolInfoSpawns())
                    }, this._syncSymbolInfoSpawns = () => {
                        if (this._releaseSymbolInfoSpawns(), null === this._attachedModel) return;
                        const e = this._attachedModel.model(),
                            s = new Set([e.mainSeries(), ...e.dataSources().filter(l.isCompareOrOverlayStudy)]);
                        for (const e of s) {
                            const s = e.symbolInfoWV().spawnOwnership();
                            s.subscribe(a), this._symbolInfoSpawns.push(s)
                        }
                    }, this._modelWV = e, this._modelWV.subscribe(this._onModelChanged, {
                        callWithLast: !0
                    })
                }
            }
        }
    }
]);